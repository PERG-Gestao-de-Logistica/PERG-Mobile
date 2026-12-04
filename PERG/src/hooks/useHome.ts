import { useState, useEffect, useCallback } from 'react';
import { Alert } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { homeService } from '../services/homeService';
import { LerJornadaDto, LerRotaAppDto } from '../@types/execucao';
import { useFocusEffect } from '@react-navigation/native';

<<<<<<< HEAD
function filtrarRotasAtivas(lista: LerRotaAppDto[] | null | undefined): LerRotaAppDto[] {
    if (!Array.isArray(lista)) return [];

    return lista.filter((r: any) => {
        const status = r?.status?.toString().toLowerCase() ?? '';

        if (
            status === 'proposta' ||
            status === 'ofertada' ||
            status === 'pendenteaceite' ||
            status === 'pendente_aceite'
        ) {
            return false;
        }

        const rotaFinalizada =
            status === 'concluida' ||
            status === 'concluído' ||
            status === 'finalizada' ||
            status === 'entregue' ||
            status === 'cancelada';

        if (rotaFinalizada) return false;

        if (Array.isArray(r?.paradas) && r.paradas.length > 0) {
            const todasParadasFinalizadas = r.paradas.every((p: any) => {
                const stParada = p?.status?.toString().toLowerCase() ?? '';
                return (
                    stParada === 'entregue' ||
                    stParada === 'concluida' ||
                    stParada === 'finalizada'
                );
            });
            if (todasParadasFinalizadas) return false;
        }

        return true;
    });
}

export function useHome() {
=======
    export function useHome() {
>>>>>>> 3e9d0d50f781b5812a287d333ed36a39a9826976
    const [jornada, setJornada] = useState<LerJornadaDto | null>(null);
    const [rotas, setRotas] = useState<LerRotaAppDto[]>([]);
    const [carregando, setCarregando] = useState(true);
    const [iniciandoRotaId, setIniciandoRotaId] = useState<string | null>(null);
<<<<<<< HEAD

    const expedienteAtivo = Boolean(
        jornada && !(jornada as any).encerradaEm && !(jornada as any).dataFim
    );
=======
    const expedienteAtivo = Boolean(jornada && !jornada.encerradaEm);
>>>>>>> 3e9d0d50f781b5812a287d333ed36a39a9826976

    const carregarHome = useCallback(async (silencioso = false) => {
        try {
            if (!silencioso) setCarregando(true);
            const dadosJornada = await homeService.obterJornada();
            setJornada(dadosJornada);

            const ativo = Boolean(
                dadosJornada &&
                    !(dadosJornada as any).encerradaEm &&
                    !(dadosJornada as any).dataFim
            );

            if (ativo) {
                const dadosRotas = await homeService.listarMinhasRotas();
                setRotas(filtrarRotasAtivas(dadosRotas));
            } else {
                setRotas([]);
            }
        } catch (error: any) {
<<<<<<< HEAD
            if (!silencioso) {
                const msg =
                    error?.response?.data?.mensagem ||
                    error?.message ||
                    'Falha ao buscar dados da Home.';
                Alert.alert('Erro', msg);
            }
=======
            Alert.alert('Erro', error.response?.data?.mensagem || error.message || 'Falha ao buscar dados da Home.');
>>>>>>> 3e9d0d50f781b5812a287d333ed36a39a9826976
        } finally {
            if (!silencioso) setCarregando(false);
        }
    }, []);

    useFocusEffect(
        useCallback(() => {
            carregarHome();  
        }, [carregarHome])
    );

    useFocusEffect(
        useCallback(() => {
            carregarHome(true);
        }, [carregarHome])
    );

    async function alternarJornada(): Promise<boolean> {
        try {
            if (!expedienteAtivo) {
                const res = await homeService.iniciarJornada();
                const jornadaAtualizada = res?.jornada ?? res;
                setJornada(jornadaAtualizada);

                setCarregando(true);
                const novasRotas = await homeService.listarMinhasRotas();
                setRotas(filtrarRotasAtivas(novasRotas));

                return true;
            } else {
                const res = await homeService.encerrarJornada();
                const jornadaAtualizada = res?.jornada ?? res;

                if (jornadaAtualizada && typeof jornadaAtualizada === 'object') {
                    setJornada(jornadaAtualizada);
                } else {
                    setJornada(null);
                }
                setRotas([]);

                return false;
            }
        } catch (error: any) {
            const msg =
                error?.response?.data?.mensagem ||
                error?.response?.data?.message ||
                error?.message ||
                'Não foi possível alterar o expediente.';
            Alert.alert('Atenção', msg);
            return expedienteAtivo;
        } finally {
            setCarregando(false);
        }
    }

    async function iniciarRota(id: string): Promise<LerRotaAppDto | null> {
        try {
            setIniciandoRotaId(id);
            const res = await homeService.iniciarRota(id);
            const rotaAtualizada = res?.rota ?? res;
            await carregarHome(true);
            return rotaAtualizada;
        } catch (error: any) {
            const msg =
                error?.response?.data?.mensagem ||
                error?.message ||
                'Não foi possível iniciar a rota.';
            Alert.alert('Atenção', msg);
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