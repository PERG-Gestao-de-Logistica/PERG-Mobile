import { api } from './api';
import {
    LerJornadaDto,
    LerRotaAppDto,
    RespostaJornadaDto,
    RespostaRotaDto,
} from '../@types/execucao';

export const homeService = {
    obterJornada: async () => {
        const { data } = await api.get<LerJornadaDto | null>('/app/jornada');
        return data;
    },

    iniciarJornada: async () => {
        const { data } = await api.post<RespostaJornadaDto>('/app/jornada/iniciar');
        return data;
    },

    encerrarJornada: async () => {
        const { data } = await api.post<RespostaJornadaDto>('/app/jornada/encerrar');
        return data;
    },

    listarMinhasRotas: async () => {
        const { data } = await api.get<LerRotaAppDto[]>('/app/rotas');
        return data;
    },

    iniciarRota: async (id: string) => {
        const { data } = await api.post<RespostaRotaDto>(`/app/rotas/${id}/iniciar`);
        return data;
    },
};