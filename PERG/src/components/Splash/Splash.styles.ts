import { StyleSheet } from 'react-native';
import { Colors } from '../../constants/theme';

export const TRILHO_LARGURA = 190;
export const CAMINHAO_TAMANHO = 30;

export const styles = StyleSheet.create({
    overlay: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: Colors.branco,
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 100,
        elevation: 100,
    },

    circulos: {
        ...StyleSheet.absoluteFillObject,
        alignItems: 'center',
        justifyContent: 'center',
    },

    anelGrande: {
        position: 'absolute',
        width: 330,
        height: 330,
        borderRadius: 165,
        borderWidth: 1.5,
        borderColor: 'rgba(3, 191, 181, 0.14)',
    },

    anelPequeno: {
        position: 'absolute',
        width: 220,
        height: 220,
        borderRadius: 110,
        borderWidth: 1.5,
        borderColor: 'rgba(3, 191, 181, 0.24)',
    },

    logo: {
        width: 220,
        height: 84,
    },

    trilho: {
        width: TRILHO_LARGURA,
        height: 32,
        justifyContent: 'center',
        marginTop: 26,
    },

    linhaFundo: {
        position: 'absolute',
        left: 0,
        right: 0,
        height: 3,
        borderRadius: 2,
        backgroundColor: '#D9E6E7',
    },

    linhaPreenchida: {
        position: 'absolute',
        left: 0,
        right: 0,
        height: 3,
        borderRadius: 2,
        backgroundColor: Colors.verdeDestaque,
        transformOrigin: 'left',
    },

    caminhao: {
        position: 'absolute',
        top: 1,
        left: 0,
        width: CAMINHAO_TAMANHO,
        height: CAMINHAO_TAMANHO,
    },

    legenda: {
        marginTop: 18,
        fontSize: 15,
        letterSpacing: 1.2,
        color: Colors.verdeEscuro,
    },
});
