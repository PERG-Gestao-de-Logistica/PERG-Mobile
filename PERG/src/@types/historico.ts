import { DiaEntrega } from '../components/GraficoSemanal/GraficoSemanal';

export interface LerLancamentoDto {
    tipo: number | string;
    valor: number;
    descricao?: string | null;
    criadoEm: string;
}

export interface LerCarteiraDto {
    saldo: number;
    lancamentos: LerLancamentoDto[];
}

export interface AtualizarChavePixDto {
    chavePix: string;
}

export interface SolicitarSaqueDto {
    valor: number;
    chavePix?: string;
}

export interface LerSaqueDto {
    id: string;
    valor: number;
    status: number | string;
    criadoEm: string;
}

export interface KpisJornada {
    entregasHoje: number;
    taxaSucesso: number; 
    kmRodados: number;
}

export interface ResumoHistorico {
    saldoDisponivel: number;
    kpis: KpisJornada;
    semana: DiaEntrega[];
}