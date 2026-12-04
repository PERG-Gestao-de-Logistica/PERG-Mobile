import { StyleSheet } from 'react-native';
import { BotaoVerde, Colors, Texto, TextoBotaoVerde, Titulo } from '../../constants/theme';

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.fundoClaro
    },

    mapa: {
        ...StyleSheet.absoluteFillObject,
    },

    botaoRotas: {
        position: 'absolute',
        top: 55,
        left: 20,
        backgroundColor: Colors.verdeDestaque,
        borderRadius: 20,
        paddingHorizontal: 20,
        paddingVertical: 13,
        elevation: 5,
    },

    textoBotaoRotas: {
        ...TextoBotaoVerde,
        fontSize: 15
    },

    marcador: {
        width: 32,
        height: 32,
        borderRadius: 20,
        backgroundColor: Colors.verde,
        borderWidth: 2,
        borderColor: Colors.branco,
        alignItems: 'center',
        justifyContent: 'center',
    },

    numeroMarcador: {
        color: Colors.branco,
        fontSize: 13,
        fontWeight: 'bold',
    },

    fundoModal: {
        flex: 1,
        justifyContent: 'flex-end',
        backgroundColor: 'rgba(0, 0, 0, 0.15)',
    },

    areaFechar: {
        flex: 1,
    },

    conteudoModal: {
        backgroundColor: Colors.fundoClaro,
        borderTopLeftRadius: 28,
        borderTopRightRadius: 28,
        paddingHorizontal: 16,
        paddingTop: 10,
        paddingBottom: 30,
        height: '62%',
    },

    modalDetalhes: {
        height: '68%',
    },

    indicador: {
        width: 44,
        height: 5,
        borderRadius: 5,
        alignSelf: 'center',
        marginBottom: 18,
    },

    cabecalho: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 18,
    },

    cabecalhoDetalhes: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },

    titulo: {
        fontSize: 30,
        ...Titulo,
        color: Colors.preto,
    },

    subtitulo: {
        fontSize: 17,
        color: Colors.cinza,
    },

    fechar: {
        width: 25,
        height: 25,
        color: '#A60000',
        paddingHorizontal: 8,
    },

    lista: {
        paddingBottom: 10,
        gap: 15,
    },

    itemRota: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
        minHeight: 46,
    },

    numeroRota: {
        width: 50,
        height: 50,
        borderRadius: 20,
        backgroundColor: '#91CECC',
        alignItems: 'center',
        justifyContent: 'center',
    },

    numeroTexto: {
        fontSize: 25,
        ...TextoBotaoVerde
    },

    infoRota: {
        flex: 1,
    },

    nomeCliente: {
        fontSize: 17,
        ...Titulo,
        color: Colors.preto,
    },

    endereco: {
        fontSize: 15,
        color: Colors.preto,
        ...Texto,
        marginTop: 2,
    },

    tempo: {
        backgroundColor: '#91CECC',
        borderRadius: 12,
        paddingHorizontal: 8,
        paddingVertical: 4
    },

    tempoTexto: {
        fontSize: 15,
        ...TextoBotaoVerde
    },

    botaoIniciar: {
        ...BotaoVerde,
        marginTop: 8,
        height: 60,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 20
    },

    textoBotao: {
        ...TextoBotaoVerde,
        fontSize: 20
    },

    tituloDetalhes: {
        fontSize: 30,
        ...Titulo,
        color: Colors.preto,
        marginTop: 8,
    },

    enderecoDetalhes: {
        fontSize: 20,
        color: Colors.preto,
        ...Texto,
        marginTop: 5,
    },

    etiqueta: {
        alignSelf: 'flex-start',
        backgroundColor: '#72DAD4',
        borderRadius: 20,
        paddingHorizontal: 10,
        paddingVertical: 4,
        marginTop: 10,
    },

    textoEtiqueta: {
        ...TextoBotaoVerde,
        fontSize: 15
    },

    botaoDirecionar: {
        ...BotaoVerde,
        width: '100%',
        height: 50,
        marginTop: 24,
        padding: 16
    },

    textoDirecionar: {
        ...TextoBotaoVerde
    },

    observacao: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#A7E5E5',
        borderRadius: 20,
        padding: 14,
        marginTop: 24,
        gap: 12,
    },

    iconeObservacao: {
        width: 24,
        height: 24,
    },

    textoObservacao: {
        flex: 1,
        fontSize: 15,
        ...TextoBotaoVerde,
        lineHeight: 18,
    },

    acoes: {
        flexDirection: 'row',
        gap: 12,
        marginTop: 'auto',
        paddingTop: 20,
    },

    botaoOcorrencia: {
        flex: 1,
        minHeight: 60,
        backgroundColor: Colors.cinza,
        borderRadius: 20,
        alignItems: 'center',
        justifyContent: 'center',
    },

    botaoEntregar: {
        flex: 1.4,
        minHeight: 60,
        ...BotaoVerde,
        alignItems: 'center',
        justifyContent: 'center',
    },

    textoAcao: {
        fontSize: 17,
        ...TextoBotaoVerde,
        textAlign: 'center'
    },

    textoOcorrencia: {
        fontSize: 17,
        ...Titulo,
        color: Colors.preto
    }
});
