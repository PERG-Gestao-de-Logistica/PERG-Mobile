import { Colors, Font, baseBtn } from "../../constants/theme"
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    btn: {
        ...baseBtn,
        backgroundColor: Colors.destaque,
        color: Colors.primario,
    },

    textoBotao: {
        fontSize: 30,
        color: Colors.primario,
        fontFamily: Font.destaque
    },


    areaBaixo: {
        marginTop: "auto",
        paddingBottom: 24,

    },
    textoVoltar: {
        fontSize: 20,
        color: Colors.primario,
        fontFamily: Font.destaque,
        marginTop: 10,

    },

    botaoPequeno: {
        justifyContent: "center",
        alignItems: "center",
    },

    titulo: {
        fontFamily: Font.destaque,
        fontSize: 35,
        marginTop: 25,
    },

    

    instrucao: {
        fontFamily: Font.texto,
        fontSize: 25,
        marginTop: 10,
        marginBottom: 25,
    },

    instrucao2: {
        fontFamily: Font.texto,
        fontSize: 20,
        marginTop: 5,
        marginBottom: 25,
    },

    confirmarCodigo: {
        justifyContent: "center",
        alignItems: "center",
        marginTop: 20,
    },

    confirmarCodigo2: {
        marginVertical: 20,
    },

    imputSenhas: {
        marginTop: 20,
        gap: 15,
    },

})