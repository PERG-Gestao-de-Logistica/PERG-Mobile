import { StyleSheet, View } from "react-native";

type Props = {
  total: number;  // Quantas etapas existem 
  atual: number;  // Etapa em que a pessoa está 
};

export default function Etapas({ total, atual }: Props) {
  return (
    <View style={styles.linha}>
      {Array.from({ length: total }).map((_, index) => (
        <View
          key={index}
          style={[
            styles.barra,
            index < atual ? styles.ativa : styles.inativa,
          ]}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  linha: {
    flexDirection: "row",   
    justifyContent: "center",
    gap: 6,                 
  },
  barra: {
    width: 32,
    height: 5,
    borderRadius: 3,       
  },
  ativa: {
    backgroundColor: "#03BFB5",  
  },
  inativa: {
    backgroundColor: "#949398",  
  },
});