// src/hooks/useHome.ts
import { useState, useEffect, useCallback } from 'react';
import { Alert } from 'react-native';
import { homeService } from '../services/homeService';
import { LerJornadaDto, LerRotaAppDto } from '../@types/execucao';
import { useFocusEffect } from '@react-navigation/native';

    export function useHome() {
    const [jornada, setJornada] = useState<LerJornadaDto | null>(null);
    const [rotas, setRotas] = useState<LerRotaAppDto[]>([]);
    const [carregando, setCarregando] = useState(true);
    const [iniciandoRotaId, setIniciandoRotaId] = useState<string | null>(null);
    const expedienteAtivo = Boolean(jornada && !jornada.encerradaEm);

    const carregarHome = useCallback(async () => {
        try {
            setCarregando(true);
            const dadosJornada = await homeService.obterJornada();
            setJornada(dadosJornada);

            const ativo = Boolean(dadosJornada && !dadosJornada.encerradaEm);

            if (ativo) {
                const dadosRotas = await homeService.listarMinhasRotas();
                setRotas(dadosRotas || []);
            } else {
                setRotas([]);
            }
        } catch (error: any) {
            Alert.alert('Erro', error.response?.data?.mensagem || error.message || 'Falha ao buscar dados da Home.');
        } finally {
            setCarregando(false);
        }
    }, []);

    useFocusEffect(
        useCallback(() => {
            carregarHome();  
        }, [carregarHome])
    );

    async function alternarJornada(): Promise<boolean> {
        try {
            if (!expedienteAtivo) {
                const res = await homeService.iniciarJornada();
                setJornada(res.jornada);

                setCarregando(true);
                const novasRotas = await homeService.listarMinhasRotas();
                setRotas(novasRotas || []);

                return true;
            } else {
                const res = await homeService.encerrarJornada();
                setJornada(res.jornada);
                setRotas([]);

                return false;
            }
        } catch (error: any) {
            Alert.alert('Atenção', error.message);
            return expedienteAtivo;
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