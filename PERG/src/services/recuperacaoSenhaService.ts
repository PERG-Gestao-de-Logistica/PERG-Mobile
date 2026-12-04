import { api } from './api';

export const recuperacaoSenhaService = {
    solicitarCodigo: async (login: string) => {
        const { data } = await api.post<{ mensagem: string }>('/app/entregadores/esqueci-senha', { login });
        return data;
    },

    redefinirSenha: async (login: string, codigo: string, novaSenha: string) => {
        const { data } = await api.post<{ mensagem: string }>('/app/entregadores/redefinir-senha', {
            login,
            codigo,
            novaSenha,
        });
        return data;
    },
};
