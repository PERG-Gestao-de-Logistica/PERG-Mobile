export interface LerParadaAppDto {
    id: string;
    sequencia: number;
    status: number | string;
    chegadaPrevista?: string | null;
    numeroPedido: number;
    clienteNome: string;
    clienteTelefone?: string | null;
    endereco: string;
    complemento?: string | null;
    referencia?: string | null;
    latitude?: number | null;
    longitude?: number | null;
    volumes: number;
    observacoes?: string | null;
    janelaInicio?: string | null;
    janelaFim?: string | null;
}

export interface LerRotaAppDto {
    id: string;
    codigo: string;
    status: number | string;
    nomeLoja: string;
    enderecoColeta: string;
    coletaLatitude?: number | null;
    coletaLongitude?: number | null;
    coletaPrevistaEm?: string | null;
    valorEntregador?: number | null;
    distanciaPrevistaM?: number | null;
    duracaoPrevistaS?: number | null;
    trajeto?: string | null;
    paradas: LerParadaAppDto[];
}

export interface RotaRouteParams {
    rotaId?: string;
}