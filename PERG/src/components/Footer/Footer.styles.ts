
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        alignSelf: "center",
        // justifyContent: 'space-between',
        backgroundColor: '#05BDB4',
        borderRadius: 20,
        padding: 8,
        minHeight: 86,
        gap: 4,
        maxWidth: 380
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
        tintColor: '#004D4A',
    },

    iconeAtivo: {
        tintColor: '#FFFFFF',
    },

    labelAtivo: {
        color: '#FFFFFF',
        fontSize: 14,
        fontWeight: '600',
    },
});
