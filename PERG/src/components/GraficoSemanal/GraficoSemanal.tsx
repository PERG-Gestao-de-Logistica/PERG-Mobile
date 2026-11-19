import React from 'react';
import { View, Text } from 'react-native';
import { styles } from '../GraficoSemanal/GraficoSemanal.styles';

export interface DiaEntrega {
  dia: string;
  entregas: number;
  atual: boolean;
}

interface GraficoSemanalProps {
  dados: DiaEntrega[];
  metaDiaria: number;
}

export default function GraficoSemanal({ dados, metaDiaria }: GraficoSemanalProps) {
  return (
    <View style={styles.card}>
      {dados.map((item, index) => {
        const percentual = Math.min((item.entregas / metaDiaria) * 100, 100);
        const alturaProporcional = `${percentual}%`;

        return (
          <View key={index} style={styles.coluna}>
            <View style={styles.areaGrafico}>
              <View
                style={[
                  styles.barra,
                  item.entregas > 0 && { height: alturaProporcional },
                  item.entregas === 0 && styles.barraVazia,
                  item.atual && styles.barraAtual,
                ]}
              />
            </View>
            <Text style={styles.textoDia}>{item.dia}</Text>
          </View>
        );
      })}
    </View>
  );
}