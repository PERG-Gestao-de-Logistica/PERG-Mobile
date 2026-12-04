// src/hooks/useOcorrencia.ts
import { useState } from 'react';
import { Alert } from 'react-native';
import * as Location from 'expo-location';
import { rotaService } from '../services/rotaService';

export function useOcorrencia(paradaId?: string) {
    const [tipoSelecionado, setTipoSelecionado] = useState<number>(1);
    const [descricao, setDescricao] = useState('');
    const [enviando, setEnviando] = useState(false);

    async function enviarOcorrencia(): Promise<boolean> {
        if (!paradaId) {
            Alert.alert('Erro', 'Parada não identificada.');
            return false;
        }

        try {
            setEnviando(true);

            let latitude: number | null = null;
            let longitude: number | null = null;
            const { status } = await Location.requestForegroundPermissionsAsync();
            if (status === 'granted') {
                const pos = await Location.getCurrentPositionAsync({
                    accuracy: Location.Accuracy.Balanced,
                });
                latitude = Number(pos.coords.latitude.toFixed(6));
                longitude = Number(pos.coords.longitude.toFixed(6));
            }

            const res = await rotaService.registrarOcorrencia(paradaId, {
                tipo: tipoSelecionado,
                descricao: descricao.trim() || null,
                latitude,
                longitude,
            });

            Alert.alert('Ocorrência registrada', res.mensagem);
            return true;
        } catch (error: any) {
            const msg =
                error.response?.data?.mensagem ||
                error.message ||
                'Não foi possível registrar a ocorrência.';
            Alert.alert('Atenção', msg);
            return false;
        } finally {
            setEnviando(false);
        }
    }

    return {
        tipoSelecionado,
        setTipoSelecionado,
        descricao,
        setDescricao,
        enviando,
        enviarOcorrencia,
    };
}