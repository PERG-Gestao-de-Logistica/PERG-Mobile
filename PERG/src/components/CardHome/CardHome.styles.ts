import { StyleSheet } from 'react-native';
import { Sombra, Colors, BotaoVerde, Margem, TextoBotaoVerde, Titulo, Texto } from '../../constants/theme';

export const styles = StyleSheet.create({
    card: {
        ...Sombra,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 15,
    },

    cardTexto: {
        flex: 1,
        minWidth: 0,
        gap: 4,
    },

    loja: {
        ...BotaoVerde,
        alignSelf: 'flex-start',
        alignItems: 'center',
        height: 30,
        paddingHorizontal: 12,
    },

    nomeLoja: {
        ...TextoBotaoVerde,
        fontSize: 15,
    },

    tituloCard: {},

    textoTitulo: {
        ...Titulo,
        fontSize: 22,
    },

    subTituloCard: {},

    textoSubTitulo: {
        ...Texto,
        fontSize: 15,
    },

    botaoPlay: {
        ...BotaoVerde,
        height: 50,
        width: 70,
        justifyContent: 'center',
        alignItems: 'center',
    },

    iconePlay: {
        width: 20,
        height: 20,
    },

    overlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.20)',
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingVertical: 24,
    },

    modal: {
        width: '100%',
        maxWidth: 360,
        maxHeight: '85%',
        ...Sombra,
    },

    cabecalho: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 8,
        marginBottom: 22,
    },

    tituloRota: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        ...Titulo,
    },

    botaoFechar: {
        width: 40,
        height: 40,
        borderRadius: 15,
        alignItems: 'center',
        justifyContent: 'center',
    },

    iconeFechar: {
        width: 28,
        height: 28,
    },

    codigoRota: {
        fontSize: 30,
        ...TextoBotaoVerde,
    },

    iconePinMapa: {
        width: 28,
        height: 28,
    },

    scrollConteudo: {
        flexGrow: 0,
    },

    scrollConteudoContainer: {
        paddingBottom: 8,
    },

    endereco: {
        marginBottom: 24,
        gap: 6,
    },

    rotulo: {
        fontSize: 17,
        ...Titulo,
        color: Colors.preto,
    },

    enderecoTexto: {
        fontSize: 20,
        lineHeight: 26,
        ...Texto,
        color: Colors.preto,
    },

    informacoesEntrega: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: 2,
        marginBottom: 16,
        paddingHorizontal: 5,
    },

    infoItem: {
        alignItems: 'center',
        flex: 1,
    },

    infoValor: {
        fontSize: 24,
        ...Titulo,
        color: Colors.preto,
    },

    infoLegenda: {
        fontSize: 18,
        ...Texto,
        color: Colors.preto,
        marginTop: 3,
    },

    rodapeModal: {
        paddingTop: 10,
    },

    botaoIniciar: {
        minHeight: 52,
        ...BotaoVerde,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 6,
    },

    textoBotao: {
        fontSize: 20,
        ...TextoBotaoVerde,
    },
});