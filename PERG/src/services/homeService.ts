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
        try {
            const { data } = await api.post<RespostaJornadaDto>('/app/jornada/encerrar', {});
            return data;
        } catch (error: any) {
            const dados = error?.response?.data;
            const mensagem =
                (typeof dados === 'string' && dados.trim()) ||
                dados?.mensagem ||
                dados?.message ||
                dados?.detail ||
                dados?.title ||
                (dados?.errors && Object.values(dados.errors).flat().join('\n')) ||
                'Não foi possível encerrar o expediente. Verifique se há rotas ou entregas em aberto.';

            throw new Error(mensagem);
        }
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