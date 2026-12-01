import { api } from './api';
import * as ImagePicker from 'expo-image-picker';

export const documentoService = {
    enviar: async (
        tipo: string,
        foto: ImagePicker.ImagePickerAsset,
        extras: Record<string, string> = {}

        
    ) => {
        
        const formulario = new FormData();
        formulario.append('Arquivo', { uri: foto.uri, name: tipo + '.jpg', type: 'image/jpeg' } as any);
        formulario.append('Tipo', tipo);
        Object.entries(extras).forEach(([chave, valor]) => formulario.append(chave, valor));

        const { data } = await api.post('/app/documentos', formulario, {
            headers: { 'Content-Type': 'multipart/form-data' },
            timeout: 30000,
        });
        return data;
    },

    enviarFotoPerfil: async (foto: ImagePicker.ImagePickerAsset) => {
        const formulario = new FormData();
        formulario.append('Arquivo', { uri: foto.uri, name: 'perfil.jpg', type: 'image/jpeg' } as any);

        const { data } = await api.put('/app/entregadores/eu/foto', formulario, {
            headers: { 'Content-Type': 'multipart/form-data' },
            timeout: 30000,
        });
        return data;
    },
};