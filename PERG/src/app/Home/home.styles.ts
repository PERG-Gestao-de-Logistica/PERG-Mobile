import { StyleSheet } from 'react-native';
import { BotaoVerde, Colors, Margem, Sombra, Texto, TextoBotaoVerde, Titulo } from '../../constants/theme';

export const styles = StyleSheet.create({

    safeArea: {
        backgroundColor: Colors.fundoClaro
    },

    container: {
        ...Margem,
        paddingTop: 20,
    },

    cabecalho: {
        flexDirection: 'row',
        justifyContent: 'space-between'
    },

    textoCabecalho: {
        gap: 5
    },

    data: {
        ...Texto,
        fontSize: 30
    },

    nome: {
        ...Titulo,
        fontSize: 40
    },

    avatarPerfil: {
        ...BotaoVerde,
        width: 70,
        height: 70,
        justifyContent: 'center',
        alignItems: 'center'
    },

    textoPerfil: {
        ...TextoBotaoVerde,
        fontSize: 20
    },

    expediente: {
        ...Sombra,
        marginTop: 15,
        marginBottom: 15,
        flexDirection: 'row'
    },

    tituloExpediente: {
        ...Titulo,
        fontSize: 25
    },

    textoExpediente: {
        ...Texto,
        fontSize: 15
    },

    trilhoExpediente: {
        width: 90,
        height: 50,
        ...BotaoVerde,
        justifyContent: 'center',
        alignSelf: 'flex-end',
        marginLeft: 20,
        padding: 4,
        overflow: 'hidden',
    },

    botaoExpediente: {
        width: 40,
        height: 40,
        ...BotaoVerde,
        alignItems: 'center',
        justifyContent: 'center',
    },

    iconeCaminhao: {
        width: 20,
        height: 20,
        resizeMode: 'contain',
    },

    data: {

    },

    data: {

    },

    data: {

    },
})