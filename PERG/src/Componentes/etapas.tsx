import { StyleSheet, View } from "react-native";

type Props = {
  total: number;  // quantas etapas existem (ex.: 2)
  atual: number;  // etapa em que a pessoa está (começa em 1)
};

export default function Etapas({ total, atual }: Props) {
  return (
    <View style={styles.linha}>
      {/* cria um array com o tamanho de "total" e desenha uma barrinha para cada posição */}
      {Array.from({ length: total }).map((_, index) => (
        <View
          key={index}
          style={[
            styles.barra,
            // se a barra é da etapa atual ou de uma anterior, fica colorida; senão, cinza claro
            index < atual ? styles.ativa : styles.inativa,
          ]}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  linha: {
    flexDirection: "row",   // deixa as barras lado a lado
    justifyContent: "center",
    gap: 6,                 // espaço entre as barras
  },
  barra: {
    width: 32,
    height: 5,
    borderRadius: 3,        // deixa as pontas arredondadas
  },
  ativa: {
    backgroundColor: "#03BFB5",  // troque pela cor principal do seu theme.ts
  },
  inativa: {
    backgroundColor: "#949398",  // troque por um cinza claro do seu theme.ts
  },
});