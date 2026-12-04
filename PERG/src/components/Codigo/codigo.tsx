import { StyleSheet, Text, TextInput, View } from "react-native";
import { Colors, Font, baseCaixaCodigo } from "../../constants/theme";

type Props = {
  valor: string;
  aoMudar: (v: string) => void;
  tamanho?: number;
};

export default function Codigo({ valor, aoMudar, tamanho = 6 }: Props) {
  return (
    <View style={styles.linha}>
      {Array.from({ length: tamanho }).map((_, i) => (
        <View
          key={i}
          style={[styles.caixa, i === valor.length && styles.caixaAtiva]}
        >
          <Text style={styles.numero}>{valor[i] ?? ""}</Text>
        </View>
      ))}

      <TextInput style={styles.inputOculto} value={valor} onChangeText={(texto) => aoMudar(texto.replace(/\D/g, ""))}
        keyboardType="number-pad" maxLength={tamanho} caretHidden/>
    </View>
  );
}

const styles = StyleSheet.create({
  linha: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 8,
  },
  caixa: {
    ...baseCaixaCodigo,
  },
  caixaAtiva: {
    borderColor: Colors.superficie,
  },
  numero: {
    fontSize: 24,
    fontFamily: Font.texto,
    color: Colors.verdeEscuro,
  },
  inputOculto: {
    ...StyleSheet.absoluteFillObject,
    opacity: 0,
  },
});