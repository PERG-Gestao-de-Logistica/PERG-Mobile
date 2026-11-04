import { StyleSheet } from 'react-native';
import { BotaoVerde, Colors, Margem } from '../../constants/theme';

export const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        alignSelf: "center",
        // justifyContent: 'space-between',
        ...BotaoVerde,
        padding: 8,
        minHeight: 86,
        gap: 4,
        // ...Margem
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
        tintColor: Colors.verdeEscuro,
    },

    iconeAtivo: {
        tintColor: Colors.branco,
    },

    labelAtivo: {
        color: Colors.branco,
        fontSize: 14,
        fontWeight: '600',
    },
});
