import { Colors, Font, baseBtn } from "../../constants/theme"
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    btn: {
        ...baseBtn,
        backgroundColor: Colors.destaque,
        color: Colors.primario

    },

    textoBotao: {
        fontSize: 30,
        color: Colors.primario,
        fontFamily: Font.destaque
    },
    areaLogin: {
        margin: 20,
    },
    textoBotao2: {
        fontSize: 20,
        color: Colors.primario,
        fontFamily: Font.destaque,
        marginVertical: 20,
    },
    esqueciCadastro: {
        flexDirection: "row",
justifyContent: "space-between",
gap: 10
    },
})