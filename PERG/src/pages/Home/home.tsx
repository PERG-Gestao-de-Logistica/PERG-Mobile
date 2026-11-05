import { SafeAreaView } from "react-native-safe-area-context";
import { Text, View, Image, TouchableOpacity, Alert, Animated, PanResponder, ScrollView } from "react-native";
import { useRef, useState } from 'react';
import { styles } from "./home.styles"
import Footer from "../../components/Footer/Footer";
import CardHome from "../../components/CardHome/CardHome";

export default function Home() {

    // botao slider do caminhao 
    const [expedienteIniciado, setExpedienteIniciado] = useState(false);
    const [andando, setAndando] = useState(false);

    const posicao = useRef(new Animated.Value(0)).current;

    const valorAtual = useRef(0);

    const DISTANCIA_MAXIMA = 50;

    const panResponder = useRef(
        PanResponder.create({
            onStartShouldSetPanResponder: () => !expedienteIniciado,

            onMoveShouldSetPanResponder: (_, gesture) =>
                !expedienteIniciado && Math.abs(gesture.dx) > 3,

            onPanResponderMove: (_, gesture) => {
                const novaPosicao = Math.max(
                    0,
                    Math.min(DISTANCIA_MAXIMA, gesture.dx)
                );

                valorAtual.current = novaPosicao;
                posicao.setValue(novaPosicao);

                setAndando(novaPosicao > 0);
            },

            onPanResponderRelease: () => {
                if (valorAtual.current >= DISTANCIA_MAXIMA * 0.8) {
                    Animated.timing(posicao, {
                        toValue: DISTANCIA_MAXIMA,
                        duration: 150,
                        useNativeDriver: true,
                    }).start(() => {
                        setExpedienteIniciado(true);
                    });
                } else {
                    Animated.spring(posicao, {
                        toValue: 0,
                        useNativeDriver: true,
                    }).start();

                    valorAtual.current = 0;
                }
            },
        })
    ).current;

    return (
        <SafeAreaView style={styles.safeArea} >

            <ScrollView style={styles.container}
                showsVerticalScrollIndicator={false}
            >
                <View style={styles.cabecalho}>
                    <View style={styles.textoCabecalho}>
                        <Text style={styles.data}>Sexta, 8 out</Text>
                        <Text style={styles.nome}>Olá, Nome</Text>
                    </View>
                    <View style={styles.avatarPerfil}>
                        <Text style={styles.textoPerfil}>No</Text>
                    </View>
                </View>

                <View style={styles.expediente}>
                    <View style={styles.conteudoExpediente}>
                        <Text style={styles.tituloExpediente}>Fora do expediente</Text>
                        <Text style={styles.textoExpediente}>Inicie a jornada para começar a rota</Text>
                    </View>
                    <View style={styles.trilhoExpediente}>
                        <Animated.View
                            {...panResponder.panHandlers}
                            style={[
                                styles.botaoExpediente,
                                {
                                    transform: [{ translateX: posicao }],
                                },
                            ]}
                        >
                            <Image
                                source={
                                    andando
                                        ? require('../../../assets/imgs/iconeCaminhaoAndando.png')
                                        : require('../../../assets/imgs/iconeCaminhao.png')
                                }
                                style={styles.iconeCaminhao}
                                resizeMode="contain"
                            />
                        </Animated.View>
                    </View>
                </View>

                <View style={styles.linhaLogo}>
                    <View style={styles.linha} />

                    <View style={styles.logo}>
                        <Image style={styles.logoImg} source={require('../../../assets/imgs/simboloCinza.png')} ></Image>
                    </View>

                    <View style={styles.linha} />
                </View>

                <CardHome></CardHome>
            </ScrollView>
            <Footer active="Home"/>
        </SafeAreaView>
    )
}