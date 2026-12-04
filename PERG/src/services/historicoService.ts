import { api } from './api';
import {
    AtualizarChavePixDto,
    LerCarteiraDto,
    LerSaqueDto,
    SolicitarSaqueDto,
} from '../@types/historico';

export const historicoService = {
    obterCarteira: async () => {
        const { data } = await api.get<LerCarteiraDto>('/app/carteira');
        return data;
    },

    atualizarChavePix: async (dto: AtualizarChavePixDto) => {
        const { data } = await api.put<{ mensagem: string; chavePix: string }>(
            '/app/carteira/chave-pix',
            dto
        );
        return data;
    },

    listarSaques: async () => {
        const { data } = await api.get<LerSaqueDto[]>('/app/carteira/saques');
        return data;
    },
    
    solicitarSaque: async (dto: SolicitarSaqueDto) => {
        const { data } = await api.post<{ mensagem: string; saque: LerSaqueDto }>(
            '/app/carteira/saques',
            dto
        );
        return data;
    },
};