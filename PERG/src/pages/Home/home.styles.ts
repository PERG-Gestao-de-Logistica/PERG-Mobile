import { StyleSheet } from 'react-native';
import { BotaoVerde, Colors, Margem, Sombra, Texto, TextoBotaoVerde, Titulo } from '../../constants/theme';

export const styles = StyleSheet.create({

    safeArea: {
        backgroundColor: Colors.fundoClaro,
        flex: 1,
        paddingBottom: 90
    },

    container: {
        ...Margem,
        paddingTop: 20,
    },

    scrollContent: {
        paddingBottom: 26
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
        fontSize: 20
    },

    nome: {
        ...Titulo,
        fontSize: 30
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
        flexDirection: 'row',
        alignItems: 'center', 
        justifyContent: 'space-between',
        paddingHorizontal: 16,
        paddingVertical: 14
    },

   conteudoExpediente: {
        flex: 1,
        paddingRight: 12,
    },

    tituloExpediente: {
        ...Titulo,
        fontSize: 23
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
        alignItems: 'flex-start',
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

    cardOferta: {
        marginTop: 10,
        marginBottom: 10,
        ...Sombra
    },

    cabecalhoOferta: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 6
    },

    tituloOferta: {
        fontSize: 16,
        color: Colors.preto,
        ...Titulo
    },

    badgeValorOferta: {
        // backgroundColor: Colors.verdeDestaque,
        // borderRadius: 20
        paddingHorizontal: 10,
        paddingVertical: 4,
    },

    textoValorOferta: {
        ...TextoBotaoVerde,
        fontSize: 13,
    },

    detalhesOferta: {
        fontSize: 15,
        ...Texto,
        marginBottom: 14,
    },

    acoesOferta: {
        flexDirection: 'row',
        gap: 10,
    },

    botaoRecusarOferta: {
        ...Sombra,
        flex: 1.1,
        alignItems: 'center'
    },

    textoBotaoRecusar: {
        color: Colors.preto,
        fontSize: 15, 
        ...Titulo
    },

    botaoAceitarOferta: {
        flex: 1.4,
        ...BotaoVerde,
        alignItems: 'center'
    },

    botaoAceitarDesabilitado: {
        backgroundColor: '#9CA3AF',
    },

    textoBotaoAceitar: {
        ...TextoBotaoVerde,
        fontSize: 15
    },

    linhaLogo: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'stretch'
    },

    linha: {
        height: 2,
        backgroundColor: Colors.cinza,
        width: 150,
        marginVertical: 30
    },

    logo: {
        alignItems: 'center',
        justifyContent: 'center',
    },

    iconeCaminhao: {
        width: 24,
        height: 24
    },

    logoImg: {
        width: 50,
        height: 50,
        margin: 10,
        resizeMode: 'contain',
        marginBottom: 15
    },

    semRotasContainer: {
        alignItems: 'center',
    },

    semRotasTitulo: {
        ...Titulo,
        fontSize: 25,
        marginTop: 20
    }
})