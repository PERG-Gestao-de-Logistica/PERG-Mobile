import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = '@perg:entregas_historico_v1';

export interface RegistroEntregaLocal {
  paradaId: string;
  rotaId?: string;
  status: 'Entregue' | 'Ocorrencia';
  concluidaEm: string;
  distanciaMetros: number;
}

export const historicoLocal = {
  listar: async (): Promise<RegistroEntregaLocal[]> => {
    try {
      const raw = await AsyncStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  },

  registrar: async (item: RegistroEntregaLocal): Promise<void> => {
    try {
      const atual = await historicoLocal.listar();
      const filtrado = atual.filter((r) => r.paradaId !== item.paradaId);
      filtrado.push(item);
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(filtrado));
    } catch {
    }
  },
};