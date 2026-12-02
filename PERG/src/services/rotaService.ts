import { api } from './api';
import { LerRotaAppDto } from '../@types/rota';
import { ConcluirEntregaDto } from '../@types/comprovante';
import { RegistrarOcorrenciaDto } from '../@types/ocorrencia';
import { historicoLocal } from '../utils/historicoLocal';

const cacheDistanciaPorParada = new Map<string, { rotaId?: string; distanciaMetros: number }>();

function calcularDistanciaHaversineMetros(
    lat1?: number | null,
    lon1?: number | null,
    lat2?: number | null,
    lon2?: number | null
): number {
    if (lat1 == null || lon1 == null || lat2 == null || lon2 == null) return 0;
    const R = 6371000;
    const toRad = (v: number) => (v * Math.PI) / 180;
    const dLat = toRad(lat2 - lat1);
    const dLon = toRad(lon2 - lon1);
    const a =
        Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) *
        Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return Math.round(R * c * 1.3); 
}

function extrairDistanciaRotaMetros(rota: any): number {
    if (!rota) return 0;

    if (Number(rota.distanciaPrevistaM) > 0) return Number(rota.distanciaPrevistaM);
    if (Number(rota.distanciaMetros) > 0) return Number(rota.distanciaMetros);
    if (Number(rota.distanciaPrevistaKm) > 0) return Number(rota.distanciaPrevistaKm) * 1000;
    if (Number(rota.distanciaKm) > 0) return Number(rota.distanciaKm) * 1000;

    const paradas = Array.isArray(rota.paradas) ? rota.paradas : [];
    let total = 0;
    let latAnterior = rota.origemLatitude ?? rota.lojaLatitude ?? null;
    let lonAnterior = rota.origemLongitude ?? rota.lojaLongitude ?? null;

    for (const p of paradas) {
        if (Number(p.distanciaMetros) > 0) {
            total += Number(p.distanciaMetros);
        } else if (latAnterior != null && lonAnterior != null) {
            total += calcularDistanciaHaversineMetros(
                latAnterior,
                lonAnterior,
                p.latitude,
                p.longitude
            );
        }
        if (p.latitude != null && p.longitude != null) {
            latAnterior = p.latitude;
            lonAnterior = p.longitude;
        }
    }

    return total;
}

function atualizarCacheRotas(rotas: any[]) {
    for (const rota of rotas || []) {
        const paradas = Array.isArray(rota?.paradas) ? rota.paradas : [];
        const qtdParadas = Math.max(paradas.length, 1);
        const distanciaTotal = extrairDistanciaRotaMetros(rota);
        const distMediaParada = distanciaTotal / qtdParadas;

        for (const parada of paradas) {
            if (!parada?.id) continue;
            const distParada =
                Number(parada.distanciaMetros) > 0
                    ? Number(parada.distanciaMetros)
                    : distMediaParada;

            cacheDistanciaPorParada.set(parada.id, {
                rotaId: rota.id,
                distanciaMetros: distParada,
            });
        }
    }
}

async function registrarNoHistoricoLocal(
    paradaId: string,
    status: 'Entregue' | 'Ocorrencia',
    dadosPreCaptura?: { rotaId?: string; distanciaMetros: number }
) {
    let rotaId = dadosPreCaptura?.rotaId;
    let distanciaMetros = dadosPreCaptura?.distanciaMetros ?? 0;

    if (distanciaMetros <= 0) {
        try {
            const { data: rotas } = await api.get<any[]>('/app/rotas');
            atualizarCacheRotas(rotas);
            const doCache = cacheDistanciaPorParada.get(paradaId);
            if (doCache) {
                rotaId = rotaId || doCache.rotaId;
                distanciaMetros = doCache.distanciaMetros;
            }
        } catch {
        }
    }

    await historicoLocal.registrar({
        paradaId,
        rotaId,
        status,
        concluidaEm: new Date().toISOString(),
        distanciaMetros,
    });
}

export const rotaService = {
    listarMinhasRotas: async () => {
        const { data } = await api.get<LerRotaAppDto[]>('/app/rotas');
        atualizarCacheRotas(data as any[]);
        return data;
    },

    iniciarRota: async (rotaId: string) => {
        const { data } = await api.post<{ mensagem: string; rota: LerRotaAppDto }>(
            `/app/rotas/${rotaId}/iniciar`
        );
        if (data?.rota) {
            atualizarCacheRotas([data.rota]);
        }
        return data;
    },

    marcarACaminho: async (paradaId: string) => {
        const { data } = await api.post<{ mensagem: string }>(
            `/app/paradas/${paradaId}/a-caminho`
        );
        return data;
    },

    concluirEntrega: async (paradaId: string, dto: ConcluirEntregaDto) => {
        if (!cacheDistanciaPorParada.has(paradaId)) {
            try {
                const { data: rotas } = await api.get<any[]>('/app/rotas');
                atualizarCacheRotas(rotas);
            } catch {
            }
        }
        const dadosPreCaptura = cacheDistanciaPorParada.get(paradaId);

        const { data } = await api.post<{ mensagem: string }>(
            `/app/paradas/${paradaId}/entregar`,
            dto
        );
        await registrarNoHistoricoLocal(paradaId, 'Entregue', dadosPreCaptura);
        return data;
    },

    registrarOcorrencia: async (paradaId: string, dto: RegistrarOcorrenciaDto) => {
        if (!cacheDistanciaPorParada.has(paradaId)) {
            try {
                const { data: rotas } = await api.get<any[]>('/app/rotas');
                atualizarCacheRotas(rotas);
            } catch {
            }
        }
        const dadosPreCaptura = cacheDistanciaPorParada.get(paradaId);

        const { data } = await api.post<{ mensagem: string }>(
            `/app/paradas/${paradaId}/ocorrencia`,
            dto
        );
        await registrarNoHistoricoLocal(paradaId, 'Ocorrencia', dadosPreCaptura);
        return data;
    },
};