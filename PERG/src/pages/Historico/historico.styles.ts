import { StyleSheet } from 'react-native';
import { BotaoVerde, Colors, Margem, Sombra, Texto, Titulo } from '../../constants/theme';

export const styles = StyleSheet.create({
    safeArea: {
        backgroundColor: Colors.fundoClaro,
        flex: 1
    },

    container: {
        ...Margem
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
        width: 350,
        ...BotaoVerde
    },

    textoBotao: {
        ...Titulo,
        fontSize: 20,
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

    logoImg: {
        width: 50,
        height: 50,
        margin: 10,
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
        width: 120,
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
        
        marginBottom: 20,
        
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