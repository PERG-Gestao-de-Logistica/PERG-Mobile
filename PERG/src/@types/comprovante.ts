export interface ImagemUpload {
    uri: string;
    name: string;
    mimeType: string;
}

export interface ConcluirEntregaDto {
    tipoComprovante: number; 
    pin?: string | null;
    comprovanteChave?: string | null;
    recebedorNome?: string | null;
    latitude?: number | null;
    longitude?: number | null;
}

export interface ComprovanteRouteParams {
    paradaId: string;
    pedidoNumero?: number;
    clienteNome?: string;
}