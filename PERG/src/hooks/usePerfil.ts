import { useState, useCallback } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import { api } from '../services/api';


export type Perfil = {
    id: string;
    nome: string;
    telefone: string;
    email: string;
    status: string;
    telefoneConfirmado: boolean;
    veiculoTipo: string;
    veiculoPlaca: string;
};

export function usePerfil() {
    const [perfil, setPerfil] = useState<Perfil | null>(null);

    
    useFocusEffect(
        useCallback(() => {
            async function carregar() {
                try {
                    const { data } = await api.get<Perfil>('/app/entregadores/eu');
                    setPerfil(data);
                } catch (erro: any) {
                    console.log("PERFIL FALHOU:", erro.config?.url, erro.response?.status, erro.response?.data?.mensagem);
                    setPerfil(null); 
                }
            }
            carregar();
        }, [])
    );

    return { perfil };
}