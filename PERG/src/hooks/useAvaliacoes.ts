import { useState, useCallback } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import { api } from '../services/api';

// os campos que a rota devolve (vistos no Swagger)
export type Avaliacoes = {
    notaMedia: number;
    total: number;
};

export function useAvaliacoes() {
    const [avaliacao, setAvaliacao] = useState<Avaliacoes | null>(null);

    useFocusEffect(
        useCallback(() => {
            async function carregar() {
                try {
                    const { data } = await api.get<Avaliacoes>('/app/avaliacoes');
                    setAvaliacao(data);
                } catch (erro: any) {
                    console.log("AVALIACAO FALHOU:", erro.config?.url, erro.response?.status);
                    setAvaliacao(null);
                }
            }
            carregar();
        }, [])
    );

    return { avaliacao };
}