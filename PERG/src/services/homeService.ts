import { api } from './api';
import {
    LerJornadaDto,
    LerRotaAppDto,
    RespostaJornadaDto,
    RespostaRotaDto,
} from '../@types/execucao';

export const homeService = {
    obterJornada: () => {
        return api<LerJornadaDto | null>('/app/jornada');
    },

    iniciarJornada: () => {
        return api<RespostaJornadaDto>('/app/jornada/iniciar', {
            method: 'POST',
        });
    },

    encerrarJornada: () => {
        return api<RespostaJornadaDto>('/app/jornada/encerrar', {
            method: 'POST',
        });
    },

    listarMinhasRotas: () => {
        return api<LerRotaAppDto[]>('/app/rotas');
    },

    iniciarRota: (id: string) => {
        return api<RespostaRotaDto>(`/app/rotas/${id}/iniciar`, {
            method: 'POST',
        });
    },
};