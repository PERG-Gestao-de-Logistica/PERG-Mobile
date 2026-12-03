import { api } from './api';
import * as ImagePicker from 'expo-image-picker';

type ExtraDocumento = string | number | boolean | null | undefined;

function paraFormulario(foto: ImagePicker.ImagePickerAsset, nomePadrao: string) {
    const tipoConteudo = foto.mimeType ?? 'image/jpeg';
    const extensao = tipoConteudo.split('/')[1] ?? 'jpg';
    const nome = foto.fileName ?? `${nomePadrao}.${extensao}`;

    return { uri: foto.uri, name: nome, type: tipoConteudo } as any;
}

export const documentoService = {
    // POST /app/documentos (multipart). Exige o token do entregador, inclusive em análise.
    enviar: async (
        tipo: 'Cnh' | 'Crlv' | 'Selfie' | 'DocumentoIdentidade',
        foto: ImagePicker.ImagePickerAsset,
        extras: Record<string, ExtraDocumento> = {}
    ) => {
        const formulario = new FormData();
        formulario.append('Arquivo', paraFormulario(foto, tipo));
        formulario.append('Tipo', tipo);

        Object.entries(extras).forEach(([chave, valor]) => {
            if (valor !== null && valor !== undefined && valor !== '') {
                formulario.append(chave, String(valor));
            }
        });

        // Sem Content-Type manual: o React Native monta o multipart e o boundary sozinho.
        const { data } = await api.post('/app/documentos', formulario, { timeout: 30000 });
        return data;
    },

    enviarFotoPerfil: async (foto: ImagePicker.ImagePickerAsset) => {
        const formulario = new FormData();
        formulario.append('Arquivo', paraFormulario(foto, 'perfil'));

        const { data } = await api.put('/app/entregadores/eu/foto', formulario, { timeout: 30000 });
        return data;
    },
};
