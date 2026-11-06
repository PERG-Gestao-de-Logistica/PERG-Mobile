
import { View, TouchableOpacity, Image, Text } from 'react-native';
import { styles } from './Footer.styles';
import { useNavigation } from '@react-navigation/native';
import type { RootStackParamList } from '../../Routes/types';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

type NavigationProps = NativeStackNavigationProp<RootStackParamList>;

// footer 
export default function Footer({
    active = 'Home',
}: {
    active?: string;
}) {
    const navigation = useNavigation<NavigationProps>();

    return (
        <View style={styles.container}>
            <TouchableOpacity
                style={[
                    styles.tab,
                    active === 'Home' && styles.tabAtiva,
                ]}
                onPress={() => navigation.navigate('Home')}
                activeOpacity={0.8}
            >
                <Image
                    source={
                        active === 'Home'
                            ? require('../../../assets/imgs/iconeHomeAtivo.png')
                            : require('../../../assets/imgs/iconeHome.png')
                    }
                    style={styles.icone}
                    resizeMode="contain"
                />
                {active === 'Home' && <Text style={styles.textoAba}>Início</Text>}
            </TouchableOpacity>

            <TouchableOpacity
                style={[
                    styles.tab,
                    active === 'Rota' && styles.tabAtiva,
                ]}
                onPress={() => navigation.navigate('Rota')}
                activeOpacity={0.8}
            >
                <Image
                    source={
                        active === 'Rota'
                            ? require('../../../assets/imgs/iconeRotaAtivo.png')
                            : require('../../../assets/imgs/iconeRota.png')
                    }
                    style={styles.icone}
                    resizeMode="contain"
                />
                {active === 'Rota' && <Text style={styles.textoAba}>Rota</Text>}
            </TouchableOpacity>

            <TouchableOpacity
                style={[
                    styles.tab,
                    active === 'Historico' && styles.tabAtiva,
                ]}
                onPress={() => navigation.navigate('Historico')}
                activeOpacity={0.8}
            >
                <Image
                    source={
                        active === 'Historico'
                            ? require('../../../assets/imgs/iconeHistoricoAtivo.png')
                            : require('../../../assets/imgs/iconeHistorico.png')
                    }
                    style={styles.icone}
                    resizeMode="contain"
                />
                {active === 'Historico' && <Text style={styles.textoAba}>Histórico</Text>}
            </TouchableOpacity>

            <TouchableOpacity
                style={[
                    styles.tab,
                    active === 'Perfil' && styles.tabAtiva,
                ]}
                onPress={() => navigation.navigate('Perfil')}
                activeOpacity={0.8}
            >
                <Image
                    source={
                        active === 'Perfil'
                            ? require('../../../assets/imgs/iconePerfilAtivo.png')
                            : require('../../../assets/imgs/iconePerfil.png')
                    }
                    style={styles.icone}
                    resizeMode="contain"
                />
                {active === 'Perfil' && <Text style={styles.textoAba}>Perfil</Text>}
            </TouchableOpacity>
        </View>
    );
}
