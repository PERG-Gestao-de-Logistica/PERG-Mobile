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
        flexDirection: 'column',
        justifyContent: 'space-between',
        gap: 5
    },

    avatarPerfil: {
        ...BotaoVerde,
        width: 90,
        height: 90,
        justifyContent: 'center',
        alignItems: 'center'
    },

    textoPerfil: {
        ...TextoBotaoVerde,
        fontSize: 30
    },

    nome: {
        ...Titulo,
        fontSize: 30
    },

    veiculo: {
        ...Texto,
        fontSize: 20,
        marginBottom: 20
    },

    informacoes: {
        ...BotaoVerde,
        height: 100,
        width: '100%',
        flexDirection: 'row',
        justifyContent: 'space-around',
        marginBottom: 20
    },

    info: {
        marginTop: 20,
        alignItems: 'center'
    },

    principal: {
        ...TextoBotaoVerde,
        fontSize: 28,
    },

    secundaria: {
        ...Texto,
        fontSize: 15
    },

    cardEmpresa: {
        ...BotaoVerde,
        height: 80,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'flex-start',
        padding: 17,
        marginBottom: 20
    },

    imagemEmpresa: {
        backgroundColor: Colors.verde,
        width: 60,
        height: 60,
        borderRadius: 20,
        justifyContent: 'center',
        marginRight: 10
    },

    iconeEmpresa: {
        width: 30,
        height: 30,
        alignSelf: 'center'
    },

    conteudoEmpresa: {  
        gap: 2
    },

    tituloEmpresa: {
        ...Titulo,
        fontSize: 18
    },

    textoEmpresa: {
        ...Texto,
        fontSize: 13
    },

    cards: {
        marginBottom: 10
    },

    cardInfo: {
        ...Sombra,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 16,
        marginBottom: 15
    },

    iconeCard: {    
        width: 32,
        height: 32,
        marginLeft: 17,
        resizeMode: 'contain'
    },

    conteudoCard: {
        flex: 1,
        alignItems: 'flex-start',
        gap: 2
    },

    tituloCard: {
        ...Titulo,
        fontSize: 17
    },

    textoCard: {
        ...Texto,
        fontSize: 15
    },

    validacaoCard: {
        ...BotaoVerde,
        width: 80,
        height: 20,
        justifyContent: 'center',
    },

    textoValidacao: {
        ...TextoBotaoVerde,
        alignSelf: 'center',
        fontSize: 13
    },

    sair: {
        marginTop: 10,
        marginBottom: 10
    },

    botaoSair: {
        flexDirection: 'row',
        margin: 5,
        gap: 5,
        alignItems: 'center'
    },

    iconeSair: {
        width: 18,
        height: 18
    },

    textoSair: {
        ...Titulo,
        color: '#A60000',
    },

})