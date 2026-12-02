import { useState } from 'react';
import { Alert } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import * as Location from 'expo-location';
import { ImagemUpload } from '../@types/comprovante';
import { rotaService } from '../services/rotaService';

export function useComprovante(paradaId?: string) {
    const [imagem, setImagem] = useState<ImagemUpload | null>(null);
    const [pin, setPin] = useState('');
    const [enviando, setEnviando] = useState(false);

    async function tirarFoto() {
        const { granted } = await ImagePicker.requestCameraPermissionsAsync();
        if (!granted) {
            Alert.alert('Permissão necessária', 'Permita o acesso à câmera para tirar fotos.');
            return;
        }

        const resultado = await ImagePicker.launchCameraAsync({
            allowsEditing: true,
            quality: 0.7,
        });

        if (!resultado.canceled && resultado.assets[0]) {
            const foto = resultado.assets[0];
            setImagem({
                uri: foto.uri,
                name: foto.fileName || `foto_${Date.now()}.jpg`,
                mimeType: foto.mimeType || 'image/jpeg',
            });
        }
    }

    async function escolherDaGaleria() {
        const { granted } = await ImagePicker.requestMediaLibraryPermissionsAsync();
        if (!granted) {
            Alert.alert('Permissão necessária', 'Permita o acesso à galeria.');
            return;
        }

        const resultado = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ['images'],
            allowsEditing: true,
            quality: 0.7,
        });

        if (!resultado.canceled && resultado.assets[0]) {
            const foto = resultado.assets[0];
            setImagem({
                uri: foto.uri,
                name: foto.fileName || `foto_${Date.now()}.jpg`,
                mimeType: foto.mimeType || 'image/jpeg',
            });
        }
    }

    function selecionarOpcaoImagem() {
        Alert.alert('Selecionar Foto', 'De onde você quer obter a foto?', [
            { text: 'Câmera', onPress: tirarFoto },
            { text: 'Galeria', onPress: escolherDaGaleria },
            { text: 'Cancelar', style: 'cancel' },
        ]);
    }

    async function confirmarEntrega(): Promise<boolean> {
        if (!paradaId) {
            Alert.alert('Erro', 'Parada não identificada.');
            return false;
        }

        if (!imagem) {
            Alert.alert(
                'Foto obrigatória',
                'Tire ou selecione uma foto do comprovante antes de finalizar a entrega.'
            );
            return false;
        }

        if (!pin.trim()) {
            Alert.alert('Atenção', 'Informe o código PIN fornecido pelo cliente.');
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

            await rotaService.concluirEntrega(paradaId, {
                tipoComprovante: 1,
                pin: pin.trim(),
                comprovanteChave: imagem.name,
                recebedorNome: `PIN ${pin.trim()}`,
                latitude,
                longitude,
            });

            return true;
        } catch (error: any) {
            const msg =
                error.response?.data?.mensagem ||
                error.message ||
                'Não foi possível confirmar a entrega.';
            Alert.alert('Atenção', msg);
            return false;
        } finally {
            setEnviando(false);
        }
    }

    const podeConfirmar = Boolean(imagem && pin.trim().length > 0 && !enviando);

    return {
        imagem,
        pin,
        setPin,
        enviando,
        podeConfirmar,
        selecionarOpcaoImagem,
        confirmarEntrega,
    };
}