import { StyleSheet } from 'react-native';
import { BotaoVerde, Colors, Margem } from '../../constants/theme';

export const styles = StyleSheet.create({
    container: {
        position: 'absolute',
        bottom: 20,
        left: 0,
        right: 0,

        ...Margem,

        flexDirection: 'row',
        alignItems: 'center',
        ...BotaoVerde,
        padding: 8,
        minHeight: 86,
        gap: 4,
    },

    tab: {
        flex: 1,
        height: 52,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 20,
        paddingHorizontal: 6,
        gap: 8,
    },

    tabAtiva: {
        flex: 1.6,
        backgroundColor: '#008B80',
    },

    icone: {
        width: 27,
        height: 27,
        // tintColor: Colors.verdeEscuro,
    },

    // iconeAtivo: {
    //     tintColor: Colors.branco,
    // },

    // labelAtivo: {
    //     color: Colors.branco,
    //     fontSize: 14,
    //     fontWeight: '600',
    // },
});
