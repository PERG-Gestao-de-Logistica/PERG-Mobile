import { StyleSheet } from "react-native";
import { BotaoVerde, Colors, Margem, TextoBotaoVerde, Titulo } from "../../constants/theme";

export const styles = StyleSheet.create({
    safeArea: {
        backgroundColor: Colors.fundoClaro,
        flex: 1
    },

    container: {
        ...Margem,
        paddingTop: 90,
        alignItems: 'center',
        gap: 90
    },

    titulo: {
        ...Titulo,
        fontSize: 35
    },

    imagem: {
        width: '70%',
        height: '50%'
    },

    botao: {
        ...BotaoVerde,
        width: '95%',
        height: 60,
        alignSelf: 'center',
        marginTop: 50
    },

    textoAcao: {
        ...TextoBotaoVerde,
        fontSize: 26,
        alignSelf: 'center'
    }
})