import { SafeAreaView } from "react-native-safe-area-context";
import { Text, View, Image, Animated, ScrollView, Pressable, TouchableOpacity, LayoutAnimation, Platform, UIManager, ActivityIndicator, Alert } from "react-native";
import { useRef, useState, useEffect } from 'react';
import { useNavigation } from '@react-navigation/native';
import { styles } from "./home.styles";
import Footer from "../../components/Footer/Footer";
import CardHome from "../../components/CardHome/CardHome";
import { useHome } from "../../hooks/useHome";
import { usePerfil } from "../../hooks/usePerfil";
import { LerOfertaDto, ofertaService } from "../../services/ofertaService";

if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
    UIManager.setLayoutAnimationEnabledExperimental(true);
}

function formatarDataHoje(): string {
    const hoje = new Date();
    const dias = ['Domingo', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado'];
    const meses = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];

    const diaSemana = dias[hoje.getDay()];
    const diaMes = hoje.getDate();
    const mes = meses[hoje.getMonth()];

    return `${diaSemana}, ${diaMes} ${mes}`;
}

export default function Home() {
    const navigation = useNavigation<any>();
    const { perfil, obterIniciais } = usePerfil();

    const {
        rotas,
        carregando,
        expedienteAtivo,
        iniciandoRotaId,
        carregarHome,
        alternarJornada,
        iniciarRota,
    } = useHome();

    const [expedienteIniciado, setExpedienteIniciado] = useState(false);
    const [alterandoExpediente, setAlterandoExpediente] = useState(false);
    const posicao = useRef(new Animated.Value(0)).current;
    const DISTANCIA_MAXIMA = 42;

    const [ofertas, setOfertas] = useState<LerOfertaDto[]>([]);
    const [processandoOfertaId, setProcessandoOfertaId] = useState<string | null>(null);
    const dataHoje = formatarDataHoje();

    const possuiRotaEmAberto = rotas.length > 0;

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
        if (alterandoExpediente) return;
        try {
            setAlterandoExpediente(true);
            const estadoFinal = await alternarJornada();
            LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
            setExpedienteIniciado(estadoFinal);

            if (!estadoFinal) {
                setOfertas([]);
            }

            Animated.spring(posicao, {
                toValue: estadoFinal ? DISTANCIA_MAXIMA : 0,
                friction: 7,
                tension: 50,
                useNativeDriver: true,
            }).start();
        } finally {
            setAlterandoExpediente(false);
        }
    }

    useEffect(() => {
        if (!expedienteIniciado) {
            setOfertas([]);
            return;
        }

        let ativo = true;

        const verificarOfertas = async () => {
            try {
                const lista = await ofertaService.listar();
                if (!ativo) return;
                setOfertas(Array.isArray(lista) ? lista : []);
            } catch {
            }
        };

        verificarOfertas();
        const intervalo = setInterval(verificarOfertas, 4000);

        return () => {
            ativo = false;
            clearInterval(intervalo);
        };
    }, [expedienteIniciado]);

    const handleAceitarOferta = async (oferta: LerOfertaDto) => {
        if (processandoOfertaId) return;

        if (possuiRotaEmAberto) {
            Alert.alert(
                'Rota em andamento',
                'Finalize a sua entrega atual antes de aceitar uma nova rota.'
            );
            return;
        }

        try {
            setProcessandoOfertaId(oferta.id);
            const res = await ofertaService.aceitar(oferta.id);
            const novaRotaId =
                (res as any)?.rotaId ??
                (res as any)?.rota?.id ??
                (oferta as any)?.rotaId;

            setOfertas((prev) => prev.filter((item) => item.id !== oferta.id));
            await carregarHome();

            // Direciona para a tela de Rota já adaptada para a nova entrega
            navigation.navigate('Rota', novaRotaId ? { rotaId: novaRotaId } : undefined);
        } catch (error: any) {
            Alert.alert(
                'Oferta indisponível',
                error?.response?.data?.mensagem || 'Não foi possível aceitar a rota.'
            );
            setOfertas((prev) => prev.filter((item) => item.id !== oferta.id));
        } finally {
            setProcessandoOfertaId(null);
        }
    };

    const handleRecusarOferta = async (oferta: LerOfertaDto) => {
        if (processandoOfertaId) return;
        try {
            setProcessandoOfertaId(oferta.id);
            await ofertaService.recusar(oferta.id);
            setOfertas((prev) => prev.filter((item) => item.id !== oferta.id));
        } catch {
            setOfertas((prev) => prev.filter((item) => item.id !== oferta.id));
        } finally {
            setProcessandoOfertaId(null);
        }
    };

    return (
        <SafeAreaView style={styles.safeArea}>
            <ScrollView
                style={styles.container}
                showsVerticalScrollIndicator={false}
            >
                <View style={styles.cabecalho}>
                    <View style={styles.textoCabecalho}>
                        <Text style={styles.data}>{dataHoje}</Text>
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

                    <Pressable
                        onPress={handleToggleExpediente}
                        disabled={alterandoExpediente}
                        style={styles.trilhoExpediente}
                    >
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

                {/* Um card individual para cada nova oferta recebida */}
                {expedienteIniciado &&
                    ofertas.map((oferta) => {
                        const processandoEsta = processandoOfertaId === oferta.id;
                        return (
                            <View
                                key={oferta.id}
                                style={{
                                    backgroundColor: '#FFFFFF',
                                    borderRadius: 16,
                                    padding: 16,
                                    marginTop: 14,
                                    borderWidth: 1.5,
                                    borderColor: '#03BFB5',
                                    elevation: 4,
                                    shadowColor: '#000',
                                    shadowOpacity: 0.08,
                                    shadowRadius: 6,
                                }}
                            >
                                <View
                                    style={{
                                        flexDirection: 'row',
                                        justifyContent: 'space-between',
                                        alignItems: 'center',
                                        marginBottom: 6,
                                    }}
                                >
                                    <Text style={{ fontSize: 16, fontWeight: '700', color: '#111827' }}>
                                        {oferta.nomeLoja || 'Nova entrega disponível!'}
                                    </Text>
                                    <View
                                        style={{
                                            backgroundColor: '#E6F8F7',
                                            paddingHorizontal: 10,
                                            paddingVertical: 4,
                                            borderRadius: 12,
                                        }}
                                    >
                                        <Text style={{ color: '#028079', fontWeight: '700', fontSize: 13 }}>
                                            R$ {Number(oferta.valorEntregador ?? 0).toFixed(2).replace('.', ',')}
                                        </Text>
                                    </View>
                                </View>

                                <Text style={{ fontSize: 14, color: '#4B5563', marginBottom: 14 }}>
                                    {oferta.codigoRota ? `Rota ${oferta.codigoRota}` : 'Rota de entrega'}
                                    {oferta.quantidadeEntregas
                                        ? ` • ${oferta.quantidadeEntregas} ${oferta.quantidadeEntregas === 1 ? 'entrega' : 'entregas'}`
                                        : ''}
                                    {Array.isArray(oferta.bairros) && oferta.bairros.length > 0
                                        ? ` • ${oferta.bairros.join(', ')}`
                                        : ''}
                                    {oferta.distanciaPrevistaM
                                        ? ` • ${(oferta.distanciaPrevistaM / 1000).toFixed(1)} km`
                                        : ''}
                                </Text>

                                <View style={{ flexDirection: 'row', gap: 10 }}>
                                    <TouchableOpacity
                                        onPress={() => handleRecusarOferta(oferta)}
                                        disabled={Boolean(processandoOfertaId)}
                                        style={{
                                            flex: 1,
                                            paddingVertical: 12,
                                            borderRadius: 10,
                                            borderWidth: 1,
                                            borderColor: '#D1D5DB',
                                            alignItems: 'center',
                                        }}
                                    >
                                        <Text style={{ color: '#4B5563', fontWeight: '600' }}>
                                            Recusar
                                        </Text>
                                    </TouchableOpacity>

                                    <TouchableOpacity
                                        onPress={() => handleAceitarOferta(oferta)}
                                        disabled={Boolean(processandoOfertaId)}
                                        style={{
                                            flex: 1.4,
                                            paddingVertical: 12,
                                            borderRadius: 10,
                                            backgroundColor: possuiRotaEmAberto ? '#9CA3AF' : '#03BFB5',
                                            alignItems: 'center',
                                        }}
                                    >
                                        <Text style={{ color: '#FFFFFF', fontWeight: '700' }}>
                                            {processandoEsta ? 'Aceitando...' : 'Aceitar entrega'}
                                        </Text>
                                    </TouchableOpacity>
                                </View>
                            </View>
                        );
                    })}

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
                ) : ofertas.length === 0 ? (
                    <View style={styles.semRotasContainer}>
                        <Text style={styles.semRotasTitulo}>Nenhuma rota disponível</Text>
                    </View>
                ) : null}
            </ScrollView>
            <Footer active="Home" />
        </SafeAreaView>
    );
}