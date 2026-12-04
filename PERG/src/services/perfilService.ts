import { api } from './api';
import { LerEntregadorDto, LerMinhasAvaliacoesDto } from '../@types/perfil';

export const perfilService = {
    obterMeuPerfil: async () => {
        const { data } = await api.get<LerEntregadorDto>('/app/entregadores/eu');
        return data;
    },

    obterMinhasAvaliacoes: async () => {
        const { data } = await api.get<LerMinhasAvaliacoesDto>('/app/avaliacoes');
        return data;
    },
};