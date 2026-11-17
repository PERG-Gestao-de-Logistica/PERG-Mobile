export interface PosicaoDto {
    latitude: number;
    longitude: number;
    registradaEm: string; 
    precisaoM?: number | null;
    velocidadeKmh?: number | null;
}

export interface EnviarPosicoesDto {
    posicoes: PosicaoDto[];
}

export interface RespostaEnvioPosicoesDto {
    gravadas: number;
}