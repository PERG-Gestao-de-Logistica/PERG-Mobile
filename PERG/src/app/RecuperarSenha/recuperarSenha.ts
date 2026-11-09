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
        marginTop: "auto",   // empurra esta View para o fim da tela
        paddingBottom: 24,
        flex: 1,
    },

})