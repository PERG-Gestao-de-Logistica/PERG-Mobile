export type TipoVeiculo = number | string;
export type StatusRota = number | string;
export type StatusParada = number | string;
export type TipoComprovante = number | string;
export type TipoOcorrencia = number | string;
export type TipoLancamento = number | string;

export interface LerJornadaDto {
    id: string;
    iniciadaEm: string;
    encerradaEm: string | null;
    veiculoTipo: TipoVeiculo | null;
}

export interface LerParadaAppDto {
    id: string;
    sequencia: number;
    status: StatusParada;
    chegadaPrevista: string | null;
    numeroPedido: number;
    clienteNome: string;
    clienteTelefone: string | null;
    endereco: string;
    complemento: string | null;
    referencia: string | null;
    latitude: number | null;
    longitude: number | null;
    volumes: number;
    observacoes: string | null;
    janelaInicio: string | null;
    janelaFim: string | null;
}

export interface LerRotaAppDto {
    id: string;
    codigo: string;
    status: StatusRota;
    nomeLoja: string;
    enderecoColeta: string;
    coletaLatitude: number | null;
    coletaLongitude: number | null;
    coletaPrevistaEm: string | null;
    valorEntregador: number | null;
    distanciaPrevistaM: number | null;
    duracaoPrevistaS: number | null;
    trajeto: string | null;
    paradas: LerParadaAppDto[];
}

export interface ConcluirEntregaDto {
    tipoComprovante: TipoComprovante;
    pin?: string | null;
    comprovanteChave?: string | null;
    recebedorNome?: string | null;
    latitude?: number | null;
    longitude?: number | null;
}

export interface RegistrarOcorrenciaDto {
    tipo: TipoOcorrencia;
    descricao?: string | null;
    fotoChave?: string | null;
    latitude?: number | null;
    longitude?: number | null;
}

export interface LerLancamentoDto {
    tipo: TipoLancamento;
    valor: number;
    descricao: string | null;
    criadoEm: string;
}

export interface LerCarteiraDto {
    saldo: number;
    lancamentos: LerLancamentoDto[];
}

export interface RespostaJornadaDto {
    mensagem: string;
    jornada: LerJornadaDto;
}

export interface RespostaRotaDto {
    mensagem: string;
    rota: LerRotaAppDto;
}