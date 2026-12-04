<<<<<<< HEAD
import { useCallback, useEffect, useState } from 'react';
import { Alert } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { EstatisticasPerfil, LerEntregadorDto } from '../@types/perfil';
import { perfilService } from '../services/perfilService';
import { rotaService } from '../services/rotaService';
import { historicoService } from '../services/historicoService';
import { historicoLocal } from '../utils/historicoLocal';

export function usePerfil() {
    const [perfil, setPerfil] = useState<LerEntregadorDto | null>(null);
    const [estatisticas, setEstatisticas] = useState<EstatisticasPerfil>({
        notaMedia: '5,0',
        taxaSucesso: 100,
        totalEntregas: 0,
    });
    const [carregando, setCarregando] = useState(true);

    const carregarPerfil = useCallback(async (silencioso = false) => {
        try {
            if (!silencioso) setCarregando(true);

            const [dadosPerfil, dadosAvaliacoes, rotas, locais, carteira] = await Promise.all([
                perfilService.obterMeuPerfil(),
                perfilService.obterMinhasAvaliacoes().catch(() => ({
                    notaMedia: 5.0,
                    totalAvaliacoes: 0,
                })),
                rotaService.listarMinhasRotas().catch(() => []),
                historicoLocal.listar(),
                historicoService.obterCarteira().catch(() => null),
            ]);

            setPerfil({
                ...dadosPerfil,
                chavePix: dadosPerfil.chavePix ?? carteira?.chavePix ?? null,
            });

            const paradasUnificadas = new Map<string, { entregue: boolean; finalizada: boolean }>();

            for (const item of locais) {
                paradasUnificadas.set(item.paradaId, {
                    entregue: item.status === 'Entregue',
                    finalizada: true,
                });
            }

            for (const rota of rotas) {
                for (const parada of rota.paradas || []) {
                    const statusNum = Number(parada.status);
                    const statusStr = String(parada.status).toLowerCase();
                    const entregue = statusNum === 3 || statusStr.includes('entregue');
                    const finalizada =
                        entregue || statusNum === 4 || statusStr.includes('ocorrencia');

                    if (finalizada) {
                        paradasUnificadas.set(parada.id, {
                            entregue,
                            finalizada: true,
                        });
                    }
                }
            }

            let totalEntregues = 0;
            let totalFinalizadas = 0;

            for (const item of paradasUnificadas.values()) {
                if (item.entregue) totalEntregues++;
                if (item.finalizada) totalFinalizadas++;
            }

            const taxaSucesso =
                totalFinalizadas > 0
                    ? Math.round((totalEntregues / totalFinalizadas) * 100)
                    : 100;

            const notaFormatada = (dadosAvaliacoes.notaMedia ?? 5.0)
                .toFixed(1)
                .replace('.', ',');

            setEstatisticas({
                notaMedia: notaFormatada,
                taxaSucesso,
                totalEntregas: totalEntregues,
            });
        } catch (error: any) {
            if (!silencioso) {
                const msg =
                    error.response?.data?.mensagem ||
                    error.message ||
                    'Não foi possível carregar os dados do perfil.';
                Alert.alert('Atenção', msg);
            }
        } finally {
            if (!silencioso) setCarregando(false);
        }
    }, []);

    useEffect(() => {
        carregarPerfil();
    }, [carregarPerfil]);

    useFocusEffect(
        useCallback(() => {
            carregarPerfil(true);
        }, [carregarPerfil])
    );

    function obterIniciais(nome?: string): string {
        if (!nome) return '--';
        const partes = nome.trim().split(/\s+/);
        if (partes.length === 1) return partes[0].substring(0, 2).toUpperCase();
        return `${partes[0][0]}${partes[partes.length - 1][0]}`.toUpperCase();
    }

    async function handleSair(onLogout: () => void) {
        try {
            await AsyncStorage.multiRemove(['@perg:token', 'token', '@token']);
        } catch {
        }
        onLogout();
    }

    return {
        perfil,
        estatisticas,
        carregando,
        obterIniciais,
        handleSair,
        recarregar: carregarPerfil,
    };
=======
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
>>>>>>> 3e9d0d50f781b5812a287d333ed36a39a9826976
}