import { StyleSheet } from 'react-native';
import { Sombra, Colors, BotaoVerde, Margem, TextoBotaoVerde, Titulo, Texto } from '../../constants/theme';

export const styles = StyleSheet.create({

    card: {
        // backgroundColor: Colors.fundoClaro,
        ...Sombra,
        // ...Margem,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 15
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
        fontSize: 15
    },

    tituloCard: {


    },

    textoTitulo: {
        ...Titulo,
        fontSize: 22,
    },

    subTituloCard: {

    },

    textoSubTitulo: {
        ...Texto,
        fontSize: 15
    },

    botaoPlay: {
        ...BotaoVerde,
        height: 50,
        width: 70,
        justifyContent: 'center',
        alignItems: 'center'
    },

    iconePlay: {
        width: 20,
        height: 20
    },

    overlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.20)', // desfoca o fundo enquanto o modal estiver aberto
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 20,
    },

    modal: {
        width: '100%',
        maxWidth: 340,
        height: 500,

        ...Sombra
    },

    cabecalho: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 5,
        marginBottom: 50,
    },

    tituloRota: {
        flexDirection: 'row',
        marginRight: 180,
        gap: 5,
    },

    botaoFechar: {
        width: 40,
        height: 40,
        borderRadius: 15,
        alignItems: 'center',
        justifyContent: 'center',
    },

    iconeFechar: {
        width: 20,
        height: 20
    },

    codigoRota: {
        fontSize: 30,
        fontWeight: 'bold',
        color: Colors.verdeEscuro,
    },

    iconePinMapa: {
        marginTop: 7,
        width: 30,
        height: 30
    },

    endereco: {
        marginBottom: 40,
        gap: 6,
    },

    rotulo: {
        fontSize: 20,
        fontWeight: 'bold',
        color: Colors.preto,
    },

    enderecoTexto: {
        fontSize: 25,
        color: Colors.preto,
    },

    informacoesEntrega: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: 2,
        marginBottom: 40,
        paddingHorizontal: 5,
    },

    infoItem: {
        alignItems: 'center',
        flex: 1,
    },

    infoValor: {
        fontSize: 30,
        fontWeight: 'bold',
        color: Colors.preto,
    },

    infoLegenda: {
        fontSize: 20,
        color: Colors.preto,
        marginTop: 3,
    },

    botaoIniciar: {
        minHeight: 50,
        ...BotaoVerde,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 6,
    },

    textoBotao: {
        fontSize: 20,
        fontWeight: 'bold',
        color: Colors.verdeEscuro,
    },

})