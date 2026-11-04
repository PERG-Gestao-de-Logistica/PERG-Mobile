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

    codigoRota: {
        fontSize: 30,
        fontWeight: 'bold',
        color: '#004D4A',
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
        color: '#000000',
    },

    enderecoTexto: {
        fontSize: 25,
        color: '#000000',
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
        color: '#000000',
    },

    infoLegenda: {
        fontSize: 20,
        color: '#555555',
        marginTop: 3,
    },

    botaoIniciar: {
        minHeight: 50,
        backgroundColor: '#05BDB4',
        borderRadius: 20,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 6,
    },

    textoBotao: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#004D4A',
    },

})