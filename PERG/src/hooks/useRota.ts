import { useCallback, useEffect, useState } from 'react';
import { Alert } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { LerParadaAppDto, LerRotaDetalheDto } from '../@types/rota';
import { rotaService } from '../services/rotaService';

export function useRota(rotaIdParam?: string) {
    const [rota, setRota] = useState<LerRotaDetalheDto | null>(null);
    const [paradas, setParadas] = useState<LerParadaAppDto[]>([]);
    const [paradaSelecionada, setParadaSelecionada] = useState<LerParadaAppDto | null>(null);
    const [carregando, setCarregando] = useState(true);
    const [processando, setProcessando] = useState(false);

    const carregarRota = useCallback(
        async (silencioso = false) => {
            try {
                if (!silencioso) setCarregando(true);
                const lista = await rotaService.listarMinhasRotas();

                const rotasAtivas = (lista || []).filter((r: any) => {
                    const status = r?.status?.toString().toLowerCase() ?? '';
                    return (
                        status !== 'concluida' &&
                        status !== 'concluído' &&
                        status !== 'finalizada' &&
                        status !== 'entregue' &&
                        status !== 'cancelada'
                    );
                });

                const rotaAtual = rotaIdParam
                    ? rotasAtivas.find((r) => r.id === rotaIdParam) || rotasAtivas[0]
                    : rotasAtivas[0];

                if (rotaAtual) {
                    setRota(rotaAtual);
                    const ordenadas = [...(rotaAtual.paradas || [])].sort(
                        (a, b) => a.sequencia - b.sequencia
                    );
                    setParadas(ordenadas);

                    if (ordenadas.length > 0) {
                        const proximaPendente =
                            ordenadas.find((p: any) => {
                                const st = p?.status?.toString().toLowerCase() ?? '';
                                return (
                                    st !== 'entregue' &&
                                    st !== 'concluida' &&
                                    st !== 'finalizada' &&
                                    st !== 'ocorrencia'
                                );
                            }) || ordenadas[0];

                        setParadaSelecionada((prev) =>
                            prev && ordenadas.some((p) => p.id === prev.id)
                                ? ordenadas.find((p) => p.id === prev.id) || proximaPendente
                                : proximaPendente
                        );
                    } else {
                        setParadaSelecionada(null);
                    }
                } else {
                    setRota(null);
                    setParadas([]);
                    setParadaSelecionada(null);
                }
            } catch (error: any) {
                if (!silencioso) {
                    const msg =
                        error.response?.data?.mensagem ||
                        error.message ||
                        'Não foi possível carregar os dados da rota.';
                    Alert.alert('Atenção', msg);
                }
            } finally {
                if (!silencioso) setCarregando(false);
            }
        },
        [rotaIdParam]
    );

    useEffect(() => {
        carregarRota();
    }, [carregarRota]);

    useFocusEffect(
        useCallback(() => {
            carregarRota(true);
        }, [carregarRota])
    );

    async function handleIniciarRota() {
        if (!rota) return false;
        try {
            setProcessando(true);
            const res = await rotaService.iniciarRota(rota.id);
            Alert.alert('Sucesso', res.mensagem);
            await carregarRota(true);
            return true;
        } catch (error: any) {
            const msg =
                error.response?.data?.mensagem ||
                error.message ||
                'Erro ao iniciar a rota.';
            Alert.alert('Atenção', msg);
            return false;
        } finally {
            setProcessando(false);
        }
    }

    async function handleMarcarACaminho(paradaId: string) {
        try {
            setProcessando(true);
            const res = await rotaService.marcarACaminho(paradaId);
            Alert.alert('Aviso enviado', res.mensagem);
            await carregarRota(true);
        } catch (error: any) {
            const msg =
                error.response?.data?.mensagem ||
                error.message ||
                'Erro ao marcar parada como a caminho.';
            Alert.alert('Atenção', msg);
        } finally {
            setProcessando(false);
        }
    }

    return {
        rota,
        paradas,
        paradaSelecionada,
        setParadaSelecionada,
        carregando,
        processando,
        recarregar: carregarRota,
        handleIniciarRota,
        handleMarcarACaminho,
    };
}