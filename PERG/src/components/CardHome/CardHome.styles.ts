import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({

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
        backgroundColor: '#EFF5F9',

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
        borderRadius: 20,
        padding: 14,
    },

    cabecalho: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 5,
        marginBottom: 100,
    },

    tituloRota: {
        flexDirection: 'row',
        marginRight: 215,
        gap: 5,
    },

    botaoFechar: {
        width: 30,
        height: 30,
        borderRadius: 15,
        alignItems: 'center',
        justifyContent: 'center',
    },

    codigoRota: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#004D4A',
    },

    endereco: {
        marginBottom: 20,
        gap: 6,
    },

    rotulo: {
        fontSize: 11,
        fontWeight: 'bold',
        color: '#111111',
    },


    enderecoTexto: {
        fontSize: 15,
        color: '#222222',
    },

    informacoesEntrega: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: 2,
        marginBottom: 100,
        paddingHorizontal: 5,
    },

    infoItem: {
        alignItems: 'center',
        flex: 1,
    },

    infoValor: {
        fontSize: 14,
        fontWeight: 'bold',
        color: '#111111',
    },

    infoLegenda: {
        fontSize: 10,
        color: '#555555',
        marginTop: 3,
    },

    botaoIniciar: {
        minHeight: 38,
        backgroundColor: '#05BDB4',
        borderRadius: 20,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 6,
    },

    textoBotao: {
        fontSize: 12,
        fontWeight: 'bold',
        color: '#004D4A',
    },

})