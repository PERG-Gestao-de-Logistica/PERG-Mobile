
import { useState } from 'react';
import { View, Text, TouchableOpacity, Image } from 'react-native';
import { styles } from './Footer.styles';

const tabs = [
    {
        id: 'inicio',
        label: 'Início',
        icon: require('../../../assets/imgs/iconeHome.png'),
    },
    {
        id: 'rota',
        label: 'Rota',
        icon: require('../../../assets/imgs/iconeRota.png'),
    },
    {
        id: 'historico',
        label: 'Histórico',
        icon: require('../../../assets/imgs/iconeHistorico.png'),
    },
    {
        id: 'perfil',
        label: 'Perfil',
        icon: require('../../../assets/imgs/iconePerfil.png'),
    },
] as const;

export default function Footer() {
    const [abaAtiva, setAbaAtiva] = useState('inicio');

    return (
        <View style={styles.container}>
            {tabs.map((tab) => {
                const ativo = abaAtiva === tab.id;

                return (
                    <TouchableOpacity
                        key={tab.id}
                        style={[
                            styles.tab,
                            ativo && styles.tabAtiva,
                        ]}
                        onPress={() => setAbaAtiva(tab.id)}
                        activeOpacity={0.8}
                    >
                        <Image
                            style={[
                                styles.icone,
                                ativo && styles.iconeAtivo,
                            ]}
                            source={tab.icon}
                            resizeMode="contain"
                        />

                        {ativo && (
                            <Text style={styles.labelAtivo}>
                                {tab.label}
                            </Text>
                        )}
                    </TouchableOpacity>
                );
            })}
        </View>
    );
}
