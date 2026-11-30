import { useState, useCallback } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import { api } from '../services/api';

export type Documento = {
    tipo: string;
    status: string;
    categoria: string | null;
    validade: string | null;
    vencido: boolean;
    motivoRejeicao: string | null;
};

export type Perfil = {
    id: string;
    nome: string;
    telefone: string;
    email: string;
    status: string;
    veiculo: {
        tipo: string;
        placa: string;
        modelo: string;
        verificado: boolean;
    };
    totalEntregas: number;
    totalFalhas: number;
    taxaSucesso: number;
    notaMedia: number;
    totalAvaliacoes: number;
    documentos: Documento[];
};

export function usePerfil() {
    const [perfil, setPerfil] = useState<Perfil | null>(null);

    useFocusEffect(
        useCallback(() => {
            async function carregar() {
                try {
                    const { data } = await api.get<Perfil>('/app/entregadores/eu/perfil');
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