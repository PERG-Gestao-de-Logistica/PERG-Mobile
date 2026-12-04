export interface LerEntregadorDto {
    id: string;
    nome: string;
    cpf?: string;
    email?: string;
    celular?: string;
    status?: number | string;
    cnhNumero?: string | null;
    cnhCategoria?: string | null;
    cnhValidade?: string | null;
    veiculoTipo?: number | string | null;
    veiculoModelo?: string | null;
    veiculoPlaca?: string | null;
    capacidadeKg?: number | null;
    capacidadeVolumes?: number | null;
    chavePix?: string | null;
    empresaNome?: string | null;
    tipoVinculo?: string | null;
}

export interface LerMinhasAvaliacoesDto {
    notaMedia: number;
    totalAvaliacoes: number;
}

export interface EstatisticasPerfil {
    notaMedia: string; 
    taxaSucesso: number; 
    totalEntregas: number; 
}