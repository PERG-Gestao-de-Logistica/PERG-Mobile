import { SafeAreaView } from "react-native-safe-area-context";
import { Text, View, Image, Animated, ScrollView, Pressable, LayoutAnimation, Platform, UIManager, ActivityIndicator } from "react-native";
import { useRef, useState, useEffect } from 'react';
import { styles } from "./home.styles";
import Footer from "../../components/Footer/Footer";
import CardHome from "../../components/CardHome/CardHome";
import { useHome } from "../../hooks/useHome";
import { usePerfil } from "../../hooks/usePerfil";

if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
    UIManager.setLayoutAnimationEnabledExperimental(true);
}

export default function Home() {

    // const { usuario, carregando } = useAuth();

    const { perfil, obterIniciais } = usePerfil();

    const {
        rotas,
        carregando,
        expedienteAtivo,
        iniciandoRotaId,
        alternarJornada,
        iniciarRota,
    } = useHome();

    const [expedienteIniciado, setExpedienteIniciado] = useState(false);
    const posicao = useRef(new Animated.Value(0)).current;
    const DISTANCIA_MAXIMA = 42;

    useEffect(() => {
        setExpedienteIniciado(expedienteAtivo);
        Animated.spring(posicao, {
            toValue: expedienteAtivo ? DISTANCIA_MAXIMA : 0,
            friction: 7,
            tension: 50,
            useNativeDriver: true,
        }).start();
    }, [expedienteAtivo, posicao]);

    async function handleToggleExpediente() {
        const estadoFinal = await alternarJornada();
        LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
        setExpedienteIniciado(estadoFinal);

        Animated.spring(posicao, {
            toValue: estadoFinal ? DISTANCIA_MAXIMA : 0,
            friction: 7,
            tension: 50,
            useNativeDriver: true,
        }).start();
    }

    return (
        <SafeAreaView style={styles.safeArea}>
            <ScrollView
                style={styles.container}
                showsVerticalScrollIndicator={false}
            >
                <View style={styles.cabecalho}>
                    <View style={styles.textoCabecalho}>
                        <Text style={styles.data}>Sexta, 8 out</Text>
                        <Text style={styles.nome}>Olá, {perfil?.nome || "Entregador"}</Text>
                    </View>
                    <View style={styles.avatarPerfil}>
                        <Text style={styles.textoPerfil}>{obterIniciais(perfil?.nome)}</Text>
                    </View>
                </View>

                <View style={styles.expediente}>
                    <View style={styles.conteudoExpediente}>
                        <Text style={styles.tituloExpediente}>
                            {expedienteIniciado ? 'Em expediente' : 'Fora do expediente'}
                        </Text>
                        <Text style={styles.textoExpediente}>
                            {expedienteIniciado
                                ? 'Jornada iniciada. Bom trabalho!'
                                : 'Inicie a jornada para começar a rota'}
                        </Text>
                    </View>

                    <Pressable onPress={handleToggleExpediente} style={styles.trilhoExpediente}>
                        <Animated.View
                            style={[
                                styles.botaoExpediente,
                                {
                                    transform: [{ translateX: posicao }],
                                },
                            ]}
                        >
                            <Image
                                source={
                                    expedienteIniciado
                                        ? require('../../../assets/imgs/iconeCaminhaoAndando.png')
                                        : require('../../../assets/imgs/iconeCaminhao.png')
                                }
                                style={styles.iconeCaminhao}
                                resizeMode="contain"
                            />
                        </Animated.View>
                    </Pressable>
                </View>

                <View style={styles.linhaLogo}>
                    <View style={styles.linha} />

                    <View style={styles.logo}>
                        <Image
                            style={styles.logoImg}
                            source={require('../../../assets/imgs/simboloCinza.png')}
                        />
                    </View>

                    <View style={styles.linha} />
                </View>

                {!expedienteIniciado ? (
                    <View style={styles.semRotasContainer}>
                        <Text style={styles.semRotasTitulo}>Você está fora do expediente</Text>
                    </View>
                ) : carregando ? (
                    <ActivityIndicator size="large" color="#11C7B1" style={{ marginTop: 24 }} />
                ) : rotas.length > 0 ? (
                    rotas.map((rota) => (
                        <CardHome
                            key={rota.id}
                            rota={rota}
                            iniciando={iniciandoRotaId === rota.id}
                            onIniciarRota={iniciarRota}
                        />
                    ))
                ) : (
                    <View style={styles.semRotasContainer}>
                        <Text style={styles.semRotasTitulo}>Nenhuma rota disponível</Text>
                    </View>
                )}
            </ScrollView>
            <Footer active="Home" />
        </SafeAreaView>
    );
}