// src/hooks/useHome.ts
import { useState, useEffect, useCallback } from 'react';
import { Alert } from 'react-native';
import { homeService } from '../services/homeService';
import { LerJornadaDto, LerRotaAppDto } from '../@types/execucao';

export function useHome() {
    const [jornada, setJornada] = useState<LerJornadaDto | null>(null);
    const [rotas, setRotas] = useState<LerRotaAppDto[]>([]);
    const [carregando, setCarregando] = useState(true);
    const [iniciandoRotaId, setIniciandoRotaId] = useState<string | null>(null);

    // No seu LerJornadaDto, a jornada está ativa se existir e encerradaEm for null
    const expedienteAtivo = Boolean(jornada && !jornada.encerradaEm);

    const carregarHome = useCallback(async () => {
        try {
            setCarregando(true);
            // 1. Verifica primeiro se o entregador já está em jornada
            const dadosJornada = await homeService.obterJornada();
            setJornada(dadosJornada);

            const ativo = Boolean(dadosJornada && !dadosJornada.encerradaEm);

            // 2. Só busca as rotas na API se o expediente estiver ativo
            if (ativo) {
                const dadosRotas = await homeService.listarMinhasRotas();
                setRotas(dadosRotas || []);
            } else {
                setRotas([]);
            }
        } catch (error: any) {
            Alert.alert('Erro', error.message || 'Falha ao buscar dados da Home.');
        } finally {
            setCarregando(false);
        }
    }, []);

    useEffect(() => {
        carregarHome();
    }, [carregarHome]);

    async function alternarJornada(): Promise<boolean> {
        try {
            if (!expedienteAtivo) {
                // Inicia a jornada no C#
                const res = await homeService.iniciarJornada();
                setJornada(res.jornada);

                // Busca as rotas disponíveis assim que entra em expediente
                setCarregando(true);
                const novasRotas = await homeService.listarMinhasRotas();
                setRotas(novasRotas || []);

                return true;
            } else {
                // Encerra a jornada no C# e limpa a lista de rotas da tela
                const res = await homeService.encerrarJornada();
                setJornada(res.jornada);
                setRotas([]);

                return false;
            }
        } catch (error: any) {
            Alert.alert('Atenção', error.message);
            return expedienteAtivo; // Mantém o estado anterior se der DomainException
        } finally {
            setCarregando(false);
        }
    }

    async function iniciarRota(id: string): Promise<LerRotaAppDto | null> {
        try {
            setIniciandoRotaId(id);
            const res = await homeService.iniciarRota(id);
            return res.rota;
        } catch (error: any) {
            Alert.alert('Atenção', error.message);
            return null;
        } finally {
            setIniciandoRotaId(null);
        }
    }

    return {
        jornada,
        rotas,
        carregando,
        expedienteAtivo,
        iniciandoRotaId,
        carregarHome,
        alternarJornada,
        iniciarRota,
    };
}