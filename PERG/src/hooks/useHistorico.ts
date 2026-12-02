import { useCallback, useEffect, useState } from 'react';
import { Alert } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { historicoService } from '../services/historicoService';
import { rotaService } from '../services/rotaService';
import { historicoLocal } from '../utils/historicoLocal';
import { KpisJornada } from '../@types/historico';
import { DiaEntrega } from '../components/GraficoSemanal/GraficoSemanal';

const DIAS_SEMANA_LABELS = ['S', 'T', 'Q', 'Q', 'S', 'S'];

function parseDataLocal(valor?: string | null): Date | null {
    if (!valor) return null;
    if (/^\d{4}-\d{2}-\d{2}$/.test(valor)) {
        const [ano, mes, dia] = valor.split('-').map(Number);
        return new Date(ano, mes - 1, dia, 12, 0, 0);
    }
    const d = new Date(valor);
    return isNaN(d.getTime()) ? null : d;
}

function mesmoDia(a: Date | null, b: Date): boolean {
    if (!a) return false;
    return (
        a.getDate() === b.getDate() &&
        a.getMonth() === b.getMonth() &&
        a.getFullYear() === b.getFullYear()
    );
}

export function useHistorico() {
    const [saldo, setSaldo] = useState<number>(0);
    const [kpis, setKpis] = useState<KpisJornada>({
        entregasHoje: 0,
        taxaSucesso: 0,
        kmRodados: 0,
    });
    const [semana, setSemana] = useState<DiaEntrega[]>([
        { dia: 'S', entregas: 0, atual: false },
        { dia: 'T', entregas: 0, atual: false },
        { dia: 'Q', entregas: 0, atual: false },
        { dia: 'Q', entregas: 0, atual: false },
        { dia: 'S', entregas: 0, atual: false },
        { dia: 'S', entregas: 0, atual: false },
    ]);

    const [carregando, setCarregando] = useState(true);
    const [processandoSaque, setProcessandoSaque] = useState(false);

    const [chavePix, setChavePix] = useState('');
    const [valorSaqueTexto, setValorSaqueTexto] = useState('');

    const carregarDados = useCallback(async (silencioso = false) => {
        try {
            if (!silencioso) setCarregando(true);

            const [carteira, rotas, locais] = await Promise.all([
                historicoService.obterCarteira(),
                rotaService.listarMinhasRotas(),
                historicoLocal.listar(),
            ]);

            setSaldo(carteira.saldo ?? 0);

            const hoje = new Date();
            const diaSemanaHoje = hoje.getDay();

            const diffSegunda = diaSemanaHoje === 0 ? -6 : 1 - diaSemanaHoje;
            const inicioSemana = new Date(hoje);
            inicioSemana.setDate(hoje.getDate() + diffSegunda);
            inicioSemana.setHours(0, 0, 0, 0);

            const paradasUnificadas = new Map<
                string,
                { entregue: boolean; finalizada: boolean; data: Date | null; distanciaMetros: number }
            >();

            for (const item of locais) {
                paradasUnificadas.set(item.paradaId, {
                    entregue: item.status === 'Entregue',
                    finalizada: true,
                    data: parseDataLocal(item.concluidaEm),
                    distanciaMetros: Number(item.distanciaMetros) || 0,
                });
            }

            for (const rota of (Array.isArray(rotas) ? rotas : []) as any[]) {
                const paradas = Array.isArray(rota?.paradas) ? rota.paradas : [];
                const qtdParadas = Math.max(paradas.length, 1);
                const distPorParada = (Number(rota?.distanciaPrevistaM) || 0) / qtdParadas;

                const dataRota = parseDataLocal(
                    rota?.concluidaEm ||
                    rota?.atualizadoEm ||
                    rota?.coletaPrevistaEm ||
                    paradas[0]?.chegadaPrevista
                );

                for (const parada of paradas) {
                    const statusNum = Number(parada?.status);
                    const statusStr = String(parada?.status ?? '').toLowerCase();
                    const entregue = statusNum === 3 || statusStr.includes('entregue');
                    const finalizada =
                        entregue || statusNum === 4 || statusStr.includes('ocorrencia');

                    if (!finalizada) continue;

                    const existente = paradasUnificadas.get(parada.id);
                    const dataParada =
                        parseDataLocal(parada?.entregueEm || parada?.atualizadoEm) ||
                        existente?.data ||
                        dataRota;

                    paradasUnificadas.set(parada.id, {
                        entregue,
                        finalizada: true,
                        data: dataParada,
                        distanciaMetros:
                            existente?.distanciaMetros && existente.distanciaMetros > 0
                                ? existente.distanciaMetros
                                : distPorParada,
                    });
                }
            }

            const contagemDias = [0, 0, 0, 0, 0, 0];
            let entregasHoje = 0;
            let tentativasHoje = 0;
            let distanciaHojeMetros = 0;

            for (const item of paradasUnificadas.values()) {
                const ehHoje = mesmoDia(item.data, hoje);

                if (ehHoje) {
                    if (item.entregue) entregasHoje++;
                    if (item.finalizada) {
                        tentativasHoje++;
                        distanciaHojeMetros += item.distanciaMetros;
                    }
                }

                if (item.entregue && item.data && item.data >= inicioSemana) {
                    const idx = item.data.getDay() - 1;
                    if (idx >= 0 && idx < 6) {
                        contagemDias[idx]++;
                    }
                }
            }

            const taxaSucesso =
                tentativasHoje > 0 ? Math.round((entregasHoje / tentativasHoje) * 100) : 100;

            const kmBruto = distanciaHojeMetros / 1000;
            const kmFormatado =
                kmBruto === 0
                    ? 0
                    : kmBruto < 10
                        ? Number(kmBruto.toFixed(1))
                        : Math.round(kmBruto);

            setKpis({
                entregasHoje,
                taxaSucesso,
                kmRodados: kmFormatado,
            });

            setSemana(
                DIAS_SEMANA_LABELS.map((letra, index) => ({
                    dia: letra,
                    entregas: contagemDias[index],
                    atual: index === diaSemanaHoje - 1,
                }))
            );
        } catch (error: any) {
            if (!silencioso) {
                const msg =
                    error?.response?.data?.mensagem ||
                    error?.message ||
                    'Não foi possível carregar os dados da carteira.';
                Alert.alert('Atenção', msg);
            }
        } finally {
            if (!silencioso) setCarregando(false);
        }
    }, []);

    useEffect(() => {
        carregarDados();
    }, [carregarDados]);

    useFocusEffect(
        useCallback(() => {
            carregarDados(true);
        }, [carregarDados])
    );

    async function handleConfirmarSaque(): Promise<boolean> {
        const valorNumerico = parseFloat(valorSaqueTexto.replace(',', '.'));

        if (!chavePix.trim()) {
            Alert.alert('Atenção', 'Informe sua chave Pix.');
            return false;
        }

        if (isNaN(valorNumerico) || valorNumerico <= 0) {
            Alert.alert('Atenção', 'Informe um valor válido para saque.');
            return false;
        }

        if (valorNumerico > saldo) {
            Alert.alert('Saldo insuficiente', 'O valor solicitado é maior que o saldo disponível.');
            return false;
        }

        try {
            setProcessandoSaque(true);

            await historicoService.atualizarChavePix({ chavePix: chavePix.trim() });
            const res = await historicoService.solicitarSaque({
                valor: valorNumerico,
                chavePix: chavePix.trim(),
            });

            Alert.alert('Sucesso', res.mensagem);
            setValorSaqueTexto('');
            await carregarDados(true);
            return true;
        } catch (error: any) {
            const msg =
                error?.response?.data?.mensagem ||
                error?.message ||
                'Não foi possível concluir a solicitação de saque.';
            Alert.alert('Atenção', msg);
            return false;
        } finally {
            setProcessandoSaque(false);
        }
    }

    return {
        saldo,
        kpis,
        semana,
        carregando,
        processandoSaque,
        chavePix,
        setChavePix,
        valorSaqueTexto,
        setValorSaqueTexto,
        handleConfirmarSaque,
        recarregar: carregarDados,
    };
}