import { useCallback, useEffect, useState } from 'react';
import { Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { EstatisticasPerfil, LerEntregadorDto } from '../@types/perfil';
import { perfilService } from '../services/perfilService';
import { rotaService } from '../services/rotaService';

export function usePerfil() {
    const [perfil, setPerfil] = useState<LerEntregadorDto | null>(null);
    const [estatisticas, setEstatisticas] = useState<EstatisticasPerfil>({
        notaMedia: '5,0',
        taxaSucesso: 100,
        totalEntregas: 0,
    });
    const [carregando, setCarregando] = useState(true);

    const carregarPerfil = useCallback(async () => {
        try {
            setCarregando(true);

            const [dadosPerfil, dadosAvaliacoes, rotas] = await Promise.all([
                perfilService.obterMeuPerfil(),
                perfilService.obterMinhasAvaliacoes().catch(() => ({
                    notaMedia: 5.0,
                    totalAvaliacoes: 0,
                })),
                rotaService.listarMinhasRotas().catch(() => []),
            ]);

            setPerfil(dadosPerfil);

            let totalEntregues = 0;
            let totalFinalizadas = 0;

            for (const rota of rotas) {
                for (const parada of rota.paradas || []) {
                    const statusNum = Number(parada.status);
                    const statusStr = String(parada.status).toLowerCase();
                    const entregue = statusNum === 3 || statusStr.includes('entregue');
                    const finalizada =
                        entregue || statusNum === 4 || statusStr.includes('ocorrencia');

                    if (entregue) totalEntregues++;
                    if (finalizada) totalFinalizadas++;
                }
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
            const msg =
                error.response?.data?.mensagem ||
                error.message ||
                'Não foi possível carregar os dados do perfil.';
            Alert.alert('Atenção', msg);
        } finally {
            setCarregando(false);
        }
    }, []);

    useEffect(() => {
        carregarPerfil();
    }, [carregarPerfil]);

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
}