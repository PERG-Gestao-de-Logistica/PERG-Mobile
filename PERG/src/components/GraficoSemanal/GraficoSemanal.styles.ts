import { StyleSheet } from "react-native";
import { Colors, Sombra, Titulo } from "../../constants/theme";

export const styles = StyleSheet.create({
    card: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        paddingVertical: 20,
        paddingHorizontal: 10,
        ...Sombra,
    },

    coluna: {
        alignItems: 'center',
        width: 30,
    },

    areaGrafico: {
        height: 80,
        justifyContent: 'flex-end',
        alignItems: 'center',
        marginBottom: 8,
        width: '100%',
    },

    barra: {
        width: 20,
        backgroundColor: Colors.verdeDestaque,
        borderRadius: 20,
    },

    barraAtual: {
        backgroundColor: Colors.verdeEscuro,
        width: 20,
        borderRadius: 20,
    },

    barraVazia: {
        backgroundColor: Colors.cinza,
        height: 4,
    },

    textoDia: {
        ...Titulo,
        fontSize: 14,
        color: Colors.preto,
    },

})