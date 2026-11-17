// src/hooks/useRastreamentoGps.ts
import { useEffect, useRef, useState } from 'react';
import * as Location from 'expo-location';
import { PosicaoDto } from '../@types/posicao';
import { posicaoService } from '../services/posicaoService';

interface UseRastreamentoGpsProps {
    ativo: boolean;
    intervaloEnvioMs?: number; 
}

export function useRastreamentoGps({
    ativo,
    intervaloEnvioMs = 15000,
}: UseRastreamentoGpsProps) {
    const [localizacaoAtual, setLocalizacaoAtual] = useState<{
        latitude: number;
        longitude: number;
    } | null>(null);
    const [permissaoNegada, setPermissaoNegada] = useState(false);

    const bufferRef = useRef<PosicaoDto[]>([]);

    useEffect(() => {
        if (!ativo) return;

        let watcher: Location.LocationSubscription | null = null;
        let cancelado = false;

        async function iniciarColeta() {
            const { status } = await Location.requestForegroundPermissionsAsync();
            if (status !== 'granted') {
                if (!cancelado) setPermissaoNegada(true);
                return;
            }

            if (!cancelado) setPermissaoNegada(false);

            const inicial = await Location.getCurrentPositionAsync({
                accuracy: Location.Accuracy.High,
            });

            if (!cancelado) {
                setLocalizacaoAtual({
                    latitude: inicial.coords.latitude,
                    longitude: inicial.coords.longitude,
                });
                adicionarAoBuffer(inicial);
            }

            watcher = await Location.watchPositionAsync(
                {
                    accuracy: Location.Accuracy.High,
                    timeInterval: 5000,
                    distanceInterval: 10,
                },
                (loc) => {
                    setLocalizacaoAtual({
                        latitude: loc.coords.latitude,
                        longitude: loc.coords.longitude,
                    });
                    adicionarAoBuffer(loc);
                }
            );
        }

        function adicionarAoBuffer(loc: Location.LocationObject) {
            const velocidadeKmh =
                loc.coords.speed != null && loc.coords.speed >= 0
                    ? Number((loc.coords.speed * 3.6).toFixed(2))
                    : null;

            bufferRef.current.push({
                latitude: Number(loc.coords.latitude.toFixed(6)),
                longitude: Number(loc.coords.longitude.toFixed(6)),
                registradaEm: new Date(loc.timestamp).toISOString(),
                precisaoM:
                    loc.coords.accuracy != null
                        ? Number(loc.coords.accuracy.toFixed(2))
                        : null,
                velocidadeKmh,
            });
        }

        iniciarColeta();

        const timer = setInterval(async () => {
            if (bufferRef.current.length === 0) return;

            const loteParaEnviar = [...bufferRef.current];
            bufferRef.current = [];

            try {
                await posicaoService.enviarPosicoes({ posicoes: loteParaEnviar });
            } catch {
                bufferRef.current = [...loteParaEnviar, ...bufferRef.current];
            }
        }, intervaloEnvioMs);

        return () => {
            cancelado = true;
            if (watcher) watcher.remove();
            clearInterval(timer);
        };
    }, [ativo, intervaloEnvioMs]);

    return {
        localizacaoAtual,
        permissaoNegada,
    };
}