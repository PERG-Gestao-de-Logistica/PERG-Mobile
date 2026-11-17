import { Colors, Font, baseBtn } from "../../constants/theme"
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({

    container: {
        flex: 1,
    },

    btn: {
        ...baseBtn,
        backgroundColor: Colors.verdeDestaque,
        color: Colors.verdeEscuro
    },

    textoBotao: {
        fontSize: 29,
        color: Colors.verdeEscuro,
        fontFamily: Font.destaque
    },

    areaLogin: {
        margin: 20,
        flexDirection: "column",
        gap: 15,

    },

    textoBotao2: {
        fontSize: 19,
        color: Colors.verdeEscuro,
        fontFamily: Font.destaque,
        marginVertical: 20,
    },

    esqueciCadastro: {
        flexDirection: "row",
        justifyContent: "space-between",
        gap: 10
    },
    imgLogin2: {

        width: 350,
        height: 400
    },
    imgLogin1: {

        width: 270,
        height: 100
    },

    imagens: {
        flexDirection: "column",
        alignItems: "center",
        marginTop: 30,
    },
})




