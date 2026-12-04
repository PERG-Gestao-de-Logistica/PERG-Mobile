import { api } from './api';
import { EnviarPosicoesDto, RespostaEnvioPosicoesDto } from '../@types/posicao';

export const posicaoService = {
    enviarPosicoes: async (dto: EnviarPosicoesDto) => {
        const { data } = await api.post<RespostaEnvioPosicoesDto>('/app/posicoes', dto);
        return data;
    },
};