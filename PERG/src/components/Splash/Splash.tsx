import { useEffect, useRef } from 'react';
import { Animated, Easing } from 'react-native';
import { styles, TRILHO_LARGURA, CAMINHAO_TAMANHO } from './Splash.styles';

const TEMPO_MINIMO_MS = 1600;

export default function Splash({
    pronto,
    onFinish,
}: {
    pronto: boolean;
    onFinish: () => void;
}) {
    const opacidade = useRef(new Animated.Value(1)).current;
    const aparecer = useRef(new Animated.Value(0)).current;
    const legenda = useRef(new Animated.Value(0)).current;
    const pulso = useRef(new Animated.Value(0)).current;
    const carregamento = useRef(new Animated.Value(0)).current;

    const montadoEm = useRef(Date.now());
    const animacoes = useRef<Animated.CompositeAnimation[]>([]);
    const saindo = useRef(false);
    const finalizado = useRef(false);

    useEffect(() => {
        const entrada = Animated.parallel([
            Animated.timing(aparecer, {
                toValue: 1,
                duration: 600,
                easing: Easing.out(Easing.cubic),
                useNativeDriver: true,
            }),
            Animated.timing(legenda, {
                toValue: 1,
                duration: 500,
                delay: 400,
                easing: Easing.out(Easing.quad),
                useNativeDriver: true,
            }),
        ]);

        const pulsoLoop = Animated.loop(
            Animated.sequence([
                Animated.timing(pulso, { toValue: 1, duration: 1500, easing: Easing.inOut(Easing.ease), useNativeDriver: true }),
                Animated.timing(pulso, { toValue: 0, duration: 1500, easing: Easing.inOut(Easing.ease), useNativeDriver: true }),
            ])
        );

        const caminhaoLoop = Animated.loop(
            Animated.sequence([
                Animated.timing(carregamento, { toValue: 1, duration: 1200, easing: Easing.inOut(Easing.cubic), useNativeDriver: true }),
                Animated.delay(220),
                Animated.timing(carregamento, { toValue: 0, duration: 0, useNativeDriver: true }),
                Animated.delay(320),
            ])
        );

        animacoes.current = [entrada, pulsoLoop, caminhaoLoop];

        entrada.start(({ finished }) => {
            if (!finished || saindo.current) return;
            pulsoLoop.start();
            caminhaoLoop.start();
        });

        return () => {
            animacoes.current.forEach((animacao) => animacao.stop());
        };
    }, [aparecer, carregamento, legenda, pulso]);

    useEffect(() => {
        if (!pronto || saindo.current) return;

        const espera = Math.max(0, TEMPO_MINIMO_MS - (Date.now() - montadoEm.current));
        const timer = setTimeout(sair, espera);

        return () => clearTimeout(timer);
    }, [pronto]);

    function sair() {
        if (saindo.current) return;
        saindo.current = true;

        animacoes.current.forEach((animacao) => animacao.stop());

        Animated.timing(opacidade, {
            toValue: 0,
            duration: 380,
            delay: 120,
            easing: Easing.in(Easing.quad),
            useNativeDriver: true,
        }).start(({ finished }) => {
            if (finished && !finalizado.current) {
                finalizado.current = true;
                onFinish();
            }
        });
    }

    const logoEscala = aparecer.interpolate({
        inputRange: [0, 1],
        outputRange: [0.86, 1],
    });

    const logoDeslocamento = aparecer.interpolate({
        inputRange: [0, 1],
        outputRange: [18, 0],
    });

    const anelGrandeEscala = pulso.interpolate({
        inputRange: [0, 1],
        outputRange: [1, 1.14],
    });

    const anelPequenoEscala = pulso.interpolate({
        inputRange: [0, 1],
        outputRange: [1.12, 1],
    });

    const caminhaoPosicao = carregamento.interpolate({
        inputRange: [0, 1],
        outputRange: [-CAMINHAO_TAMANHO, TRILHO_LARGURA],
    });

    return (
        <Animated.View style={[styles.overlay, { opacity: opacidade }]}>
            <Animated.View style={[styles.circulos, { opacity: aparecer }]}>
                <Animated.View style={[styles.anelGrande, { transform: [{ scale: anelGrandeEscala }] }]} />
                <Animated.View style={[styles.anelPequeno, { transform: [{ scale: anelPequenoEscala }] }]} />
            </Animated.View>

            <Animated.View
                style={{
                    alignItems: 'center',
                    opacity: aparecer,
                    transform: [{ translateY: logoDeslocamento }, { scale: logoEscala }],
                }}
            >
                <Animated.Image
                    source={require('../../../assets/imgs/logoCinza.png')}
                    style={styles.logo}
                    resizeMode="contain"
                />

                <Animated.View style={styles.trilho}>
                    <Animated.View style={[styles.linhaFundo]} />
                    <Animated.View
                        style={[
                            styles.linhaPreenchida,
                            { transform: [{ scaleX: carregamento }] },
                        ]}
                    />
                    <Animated.Image
                        source={require('../../../assets/imgs/iconeCaminhao.png')}
                        style={[styles.caminhao, { transform: [{ translateX: caminhaoPosicao }] }]}
                        resizeMode="contain"
                    />
                </Animated.View>

                <Animated.Text style={[styles.legenda, { opacity: legenda }]}>
                    Preparando sua jornada
                </Animated.Text>
            </Animated.View>
        </Animated.View>
    );
}
