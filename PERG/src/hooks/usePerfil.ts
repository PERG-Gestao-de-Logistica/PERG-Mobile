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

export type VeiculoPerfil = {
    tipo: string;
    placa: string | null;
    modelo: string | null;
    verificado: boolean;
};

export type Perfil = {
    id: string;
    nome: string;
    telefone: string;
    email: string;
    status: string;
    veiculo: VeiculoPerfil | null;
    totalEntregas: number;
    totalFalhas: number;
    taxaSucesso: number | null;
    notaMedia: number | null;
    totalAvaliacoes: number;
    documentos: Documento[];
    // A API de perfil não devolve a chave hoje; o campo fica opcional para quando devolver.
    chavePix?: string | null;
};

export function usePerfil() {
    const [perfil, setPerfil] = useState<Perfil | null>(null);

    useFocusEffect(
        useCallback(() => {
            async function carregar() {
                try {
                    const { data } = await api.get<Perfil>('/app/entregadores/eu/perfil');
                    setPerfil({
                        ...data,
                        veiculo: data.veiculo ?? null,
                        taxaSucesso: data.taxaSucesso ?? null,
                        notaMedia: data.notaMedia ?? null,
                        documentos: data.documentos ?? [],
                    });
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