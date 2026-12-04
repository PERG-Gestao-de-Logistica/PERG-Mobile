import { StyleSheet } from 'react-native';
import { BotaoVerde, Colors, Margem, Sombra, Texto, TextoBotaoVerde, Titulo } from '../../constants/theme';

export const styles = StyleSheet.create({

    safeArea: {
        backgroundColor: Colors.fundoClaro,
        flex: 1
    },

    container: {
        ...Margem,
        paddingTop: 20,
    },

    cabecalho: {

    },

    topo: {
        flexDirection: 'row',
        gap: 20,
        justifyContent: 'flex-start',
        alignItems: 'center',
        marginBottom: 5
    },

    botaoVoltar: {
        justifyContent: 'center',
        alignItems: 'center'
    },

    tituloTopo: {
        ...Titulo,
        fontSize: 30
    },

    textoCabecalho: {
        ...Texto,
        fontSize: 15,
    },

    opcoes: {
        marginTop: 20,
        gap: 10
    },

    card: {
        minHeight: 80,
        paddingHorizontal: 17,
        paddingVertical: 12,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 20,

        ...Sombra
    },

    cardAtivo: {
        backgroundColor: Colors.verdeDestaque,
        borderColor: Colors.verde
    },

    iconeContainer: {
        width: 60,
        height: 60,
        borderRadius: 20,
        backgroundColor: Colors.verde,
        alignItems: 'center',
        justifyContent: 'center',
    },

    iconeContainerAtivo: {
        backgroundColor: Colors.verdeEscuro,
    },

    icone: {
        width: 30,
        height: 30,
        resizeMode: 'contain',
    },

    titulo: {
        flex: 1,
        fontSize: 17,
        fontWeight: '700',
        color: Colors.preto,
    },

    radio: {
        width: 24,
        height: 24,
        borderRadius: 20,
        borderWidth: 1.5,
        borderColor: Colors.verdeEscuro,
        backgroundColor: 'transparent',
        alignItems: 'center',
        justifyContent: 'center',
    },

    radioAtivo: {
        backgroundColor: Colors.verde,
        borderColor: Colors.verdeEscuro
    },

    radioPonto: {
        width: 8,
        height: 8,
        borderRadius: 20,
        backgroundColor: Colors.branco,
    },

    observacao: {
        ...Sombra,
        width: '100%',
        height: 130
    },

    info: {
        flexDirection: 'row',
        gap: 10,
        justifyContent: 'center'
    },

    imgLoc: {

    },

    locTexto: {
        ...Texto,
        fontSize: 12,
        marginBottom: 20
    },

    botaoRegistrar: {
        ...BotaoVerde,
        width: '100%',
        height: 60,
        alignSelf: 'center',
    },

    textoAcao: {
        ...TextoBotaoVerde,
        fontSize: 26,
        alignSelf: 'center'
    }

})