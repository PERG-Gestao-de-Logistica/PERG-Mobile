import { useCallback, useEffect, useState } from 'react';
import { Alert } from 'react-native';
import { LerParadaAppDto, LerRotaDetalheDto } from '../@types/rota';
import { rotaService } from '../services/rotaService';

export function useRota(rotaIdParam?: string) {
    const [rota, setRota] = useState<LerRotaDetalheDto | null>(null);
    const [paradas, setParadas] = useState<LerParadaAppDto[]>([]);
    const [paradaSelecionada, setParadaSelecionada] = useState<LerParadaAppDto | null>(null);
    const [carregando, setCarregando] = useState(true);
    const [processando, setProcessando] = useState(false);

    const carregarRota = useCallback(async () => {
        try {
            setCarregando(true);
            const lista = await rotaService.listarMinhasRotas();

            const rotaAtual = rotaIdParam
                ? lista.find((r) => r.id === rotaIdParam) || lista[0]
                : lista[0];

            if (rotaAtual) {
                setRota(rotaAtual);
                const ordenadas = [...(rotaAtual.paradas || [])].sort(
                    (a, b) => a.sequencia - b.sequencia
                );
                setParadas(ordenadas);
                if (ordenadas.length > 0) {
                    setParadaSelecionada((prev) =>
                        prev ? ordenadas.find((p) => p.id === prev.id) || ordenadas[0] : ordenadas[0]
                    );
                }
            } else {
                setRota(null);
                setParadas([]);
            }
        } catch (error: any) {
            const msg =
                error.response?.data?.mensagem ||
                error.message ||
                'Não foi possível carregar os dados da rota.';
            Alert.alert('Atenção', msg);
        } finally {
            setCarregando(false);
        }
    }, [rotaIdParam]);

    useEffect(() => {
        carregarRota();
    }, [carregarRota]);

    async function handleIniciarRota() {
        if (!rota) return false;
        try {
            setProcessando(true);
            const res = await rotaService.iniciarRota(rota.id);
            Alert.alert('Sucesso', res.mensagem);
            await carregarRota();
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
            await carregarRota();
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