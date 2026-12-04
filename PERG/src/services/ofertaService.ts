import { api } from "./api";

export interface LerOfertaDto {
  id: string;
  rotaId: string;
  codigoRota?: string;
  nomeLoja?: string;
  enderecoColeta?: string;
  regiao?: string;
  tipoVeiculo?: string;
  quantidadeEntregas?: number;
  bairros?: string[];
  distanciaPrevistaM?: number;
  duracaoPrevistaS?: number;
  valorEntregador: number;
  expiraEm?: string;
  status?: string;
}

export const ofertaService = {
  listar: async (): Promise<LerOfertaDto[]> => {
    const { data } = await api.get<LerOfertaDto[]>('/app/ofertas');
    return data;
  },

  aceitar: async (ofertaId: string): Promise<{ mensagem: string }> => {
    const { data } = await api.post<{ mensagem: string }>(`/app/ofertas/${ofertaId}/aceitar`, {});
    return data;
  },

  recusar: async (ofertaId: string): Promise<{ mensagem: string }> => {
    const { data } = await api.post<{ mensagem: string }>(`/app/ofertas/${ofertaId}/recusar`, {});
    return data;
  },
};