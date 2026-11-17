export interface RegistrarOcorrenciaDto {
    tipo: number;
    descricao?: string | null;
    fotoChave?: string | null;
    latitude?: number | null;
    longitude?: number | null;
}

export interface OcorrenciaRouteParams {
    paradaId: string;
    pedidoNumero?: number;
    clienteNome?: string;
}