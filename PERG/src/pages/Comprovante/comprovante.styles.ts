import { StyleSheet } from "react-native";
import { BotaoVerde, Colors, Margem, Texto, TextoBotaoVerde, Titulo } from "../../constants/theme";

export const styles = StyleSheet.create({
    safeArea: {
        backgroundColor: Colors.fundoClaro,
        flex: 1
    },

    container: {
        ...Margem,
        paddingTop: 20,
    },

    topo: {
        flexDirection: 'row',
        gap: 20,
        justifyContent: 'flex-start',
        alignItems: 'center',
        marginBottom: 30
    },

    botaoVoltar: {
        justifyContent: 'center',
        alignItems: 'center'
    },

    tituloTopo: {
        ...Titulo,
        fontSize: 30
    },

    corpo: {
        
    },

    textoCorpo: {
        ...Texto,
        fontSize: 20,
        marginBottom: 20
    },

    areaCamera: {
        backgroundColor: '#C7E2E3',
        width: '75%',
        height: 130,
        borderRadius: 20,
        alignSelf: 'center',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 20
    },

    iconeCamera: {
        width: 48,
        height: 48
    },

    areaInput: {

    },

    input: {
        backgroundColor: '#C7E2E3',
        color: Colors.cinza,
        borderRadius: 20,
        width: '100%',
        height: 50,
        alignSelf: 'center',
        fontSize: 19,
        padding: 15,
        ...Texto
    },

    botaoConfirmar: {
        ...BotaoVerde,
        width: '100%',
        height: 60, 
        alignSelf: 'center',
        marginTop: 330
    },

    textoAcao: {
        ...TextoBotaoVerde,
        fontSize: 26,
        alignSelf: 'center'
    }
})