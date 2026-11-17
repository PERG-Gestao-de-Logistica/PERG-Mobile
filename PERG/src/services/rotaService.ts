import { api } from './api';
import { LerRotaAppDto } from '../@types/rota';
import { ConcluirEntregaDto } from '../@types/comprovante';
import { RegistrarOcorrenciaDto } from '../@types/ocorrencia';

export const rotaService = {
    listarMinhasRotas: async () => {
        const { data } = await api.get<LerRotaAppDto[]>('/app/rotas');
        return data;
    },

    iniciarRota: async (rotaId: string) => {
        const { data } = await api.post<{ mensagem: string; rota: LerRotaAppDto }>(
            `/app/rotas/${rotaId}/iniciar`
        );
        return data;
    },

    marcarACaminho: async (paradaId: string) => {
        const { data } = await api.post<{ mensagem: string }>(
            `/app/paradas/${paradaId}/a-caminho`
        );
        return data;
    },

    concluirEntrega: async (paradaId: string, dto: ConcluirEntregaDto) => {
        const { data } = await api.post<{ mensagem: string }>(
            `/app/paradas/${paradaId}/entregar`,
            dto
        );
        return data;
    },

    registrarOcorrencia: async (paradaId: string, dto: RegistrarOcorrenciaDto) => {
        const { data } = await api.post<{ mensagem: string }>(
            `/app/paradas/${paradaId}/ocorrencia`,
            dto
        );
        return data;
    },
};