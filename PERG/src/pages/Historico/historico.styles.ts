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
        alignItems: 'stretch',
        gap: 10,
        marginBottom: 20
    },

    titulo: {
        ...Titulo,
        fontSize: 30
    },

    iconeCarteira: {
        marginTop: 13
    },

    saldo: {
        ...Sombra,
        height: 190,
        marginBottom: 15,
    },

    conteudoSaldo: {
        justifyContent: 'center',
    },

    tituloSaldo: {
        ...Titulo,
        fontSize: 25,
        marginTop: 15,
    },

    textoSaldo: {
        ...Texto,
        fontSize: 25,
        marginTop: 15
    },

    botaoSaldo: {
        alignItems: 'center',
        marginTop: 15,
        height: 40,
        width: 330,
        ...BotaoVerde
    },

    textoBotao: {
        ...Titulo,
        fontSize: 20,
        ...TextoBotaoVerde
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
        height: 450,

        ...Sombra
    },

    cabecalhoSaque: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 5,
        marginBottom: 30,
    },

    tituloSaque: {
        flexDirection: 'row',
        marginRight: 85,
        marginTop: 5,
        gap: 5,
    },

    textoSaque: {
        ...Titulo,
        color: Colors.verdeEscuro,
        fontSize: 27
    },

    botaoFechar: {
        width: 40,
        height: 40,
        borderRadius: 20,
        alignItems: 'center',
        justifyContent: 'center',
    },

    iconeFechar: {
        width: 20,
        height: 20
    },

    areaInput: {
        marginBottom: 37,
        gap: 7
    },

    rotulo: {
        fontSize: 18,
        ...Titulo,
        color: Colors.preto,
    },

    informe: {
        backgroundColor: Colors.fundoClaro,
        shadowColor: '#000000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.15,
        shadowRadius: 2,
        elevation: 3,

        borderColor: '#7A797D',
        borderWidth: 1,
        borderRadius: 10,
        padding: 6,
        width: '95%',
        height: 30,

        ...Texto
    },

    valorTotal: {
        ...Texto,
        fontSize: 19
    },

    botaoSacar: {
        ...BotaoVerde,
        width: '95%',
        height: 50,
        alignItems: 'center'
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

    logoImg: {
        width: 50,
        height: 50,
        margin: 10,
        marginBottom: 5,
        resizeMode: 'contain',
    },

    cabecalhoJornada: {
        flexDirection: 'row',
        alignItems: 'stretch',
        gap: 10,
        marginBottom: 20
    },

    tituloJornada: {
        ...Titulo,
        fontSize: 30
    },

    iconeJornada: {
        marginTop: 13
    },

    containerKpi: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 20
    },

    kpi: {
        ...Sombra,
        height: 100,
        width: 110,
        justifyContent: 'center'
    },

    tituloKpi: {
        ...Titulo,
        fontSize: 20
    },

    textoKpi: {
        ...Texto,
        fontSize: 15
    },

    cabecalhoSemana: {
        flexDirection: 'row',
        justifyContent: 'space-between',

        marginBottom: 10,

    },

    textoSemana: {
        flexDirection: 'row',
        alignItems: 'stretch',
        gap: 10
    },

    tituloSemana: {
        ...Titulo,
        fontSize: 20
    },

    iconeSemana: {
        marginTop: 6,
    },

    meta: {
        ...Texto,
        fontSize: 15
    }
})