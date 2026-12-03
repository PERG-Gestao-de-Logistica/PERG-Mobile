import { SafeAreaView } from "react-native-safe-area-context";
import { styles } from "./perfil.styles";
import { Image, ScrollView, Text, TouchableOpacity, View } from "react-native";
import Footer from "../../components/Footer/Footer";
import { useNavigation } from "@react-navigation/native";
import { usePerfil } from "../../hooks/usePerfil";
import { iniciais } from "../../utils/iniciais";
import AsyncStorage from "@react-native-async-storage/async-storage";

function formatarData(iso?: string | null) {
    if (!iso) return '';
    const [ano, mes, dia] = iso.slice(0, 10).split('-');
    return dia && mes && ano ? `${dia}/${mes}/${ano}` : iso;
}

function rotuloDocumento(status?: string) {
    if (status === 'Aprovado') return 'Validada';
    if (status === 'Pendente') return 'Em análise';
    if (status === 'Rejeitado') return 'Rejeitada';
    return '—';
}

export default function Perfil() {

    const navigation = useNavigation<any>();
    const { perfil } = usePerfil();
    const documentos = perfil?.documentos ?? [];
    const cnh = documentos.find((d) => d.tipo === 'Cnh');
    const veiculo = perfil?.veiculo;
    const descricaoVeiculo = veiculo
        ? [veiculo.tipo, veiculo.modelo, veiculo.placa].filter(Boolean).join(' • ')
        : '';


    async function sair() {
        const chaveToken = process.env.EXPO_PUBLIC_TOKEN_KEY || "ChaveToken";
        await AsyncStorage.removeItem(chaveToken);
        navigation.reset({ index: 0, routes: [{ name: "Login" }] });
    }

    return (
        <SafeAreaView style={styles.safeArea} >

            <ScrollView style={styles.container}
                showsVerticalScrollIndicator={false}
            >

                <View style={styles.cabecalho}>
                    <View style={styles.avatarPerfil}>
                        <Text style={styles.textoPerfil}>{iniciais(perfil?.nome ?? '')}</Text>
                    </View>

                    <Text style={styles.nome}>{perfil?.nome}</Text>
                    <Text style={styles.veiculo}>{descricaoVeiculo || 'Veículo não cadastrado'}</Text>

                </View>

                <View style={styles.informacoes}>
                    <View style={styles.info}>
                        <Text style={styles.principal}>
                            {perfil?.notaMedia != null
                                ? perfil.notaMedia.toFixed(1).replace(".", ",")
                                : "—"}
                        </Text>
                        <Text style={styles.secundaria}>nota</Text>
                    </View>

                    <View style={styles.info}>
                        <Text style={styles.principal}>
                            {perfil?.taxaSucesso != null ? Math.round(perfil.taxaSucesso * 100) + '%' : '—'}
                        </Text>
                        <Text style={styles.secundaria}>sucesso</Text>
                    </View>

                    <View style={styles.info}>
                        <Text style={styles.principal}>{perfil?.totalEntregas ?? '—'}</Text>
                        <Text style={styles.secundaria}>entregas</Text>
                    </View>
                </View>

                <View style={styles.cardEmpresa}>
                    <View style={styles.imagemEmpresa}>
                        <Image style={styles.iconeEmpresa} source={require('../../../assets/imgs/iconeEmpresa.png')}></Image>
                    </View>
                    <View style={styles.conteudoEmpresa}>
                        <Text style={styles.tituloEmpresa}>Minha empresa</Text>
                        <Text style={styles.textoEmpresa}>1 equipe - CLT</Text>
                    </View>
                </View>

                <View style={styles.cards}>

                    {/* CNH */}
                    <View style={styles.cardInfo}>
                        <Image style={styles.iconeCard} source={require('../../../assets/imgs/iconeCnh.png')}></Image>
                        <View style={styles.conteudoCard}>
                            <Text style={styles.tituloCard}>CNH</Text>
                            <Text style={styles.textoCard}>
                                {cnh
                                    ? [
                                        cnh.categoria ? `Categoria ${cnh.categoria}` : null,
                                        cnh.validade ? `vence em ${formatarData(cnh.validade)}` : null,
                                    ].filter(Boolean).join(' - ')
                                    : 'Não informada'}
                            </Text>
                        </View>
                        <View style={styles.validacaoCard}>
                            <Text style={styles.textoValidacao}>{rotuloDocumento(cnh?.status)}</Text>
                        </View>
                    </View>

                    {/* Veiculo */}
                    <View style={styles.cardInfo}>
                        <Image style={styles.iconeCard} source={require('../../../assets/imgs/iconeMoto.png')}></Image>
                        <View style={styles.conteudoCard}>
                            <Text style={styles.tituloCard}>Veículo</Text>
                            <Text style={styles.textoCard}>{descricaoVeiculo || 'Não informado'}</Text>
                        </View>
                        <View style={styles.validacaoCard}>
                            <Text style={styles.textoValidacao}>{veiculo?.verificado ? 'Validado' : 'Não verificado'}</Text>
                        </View>
                    </View>

                    {/* Pix */}
                    <View style={styles.cardInfo}>
                        <Image style={styles.iconeCard} source={require('../../../assets/imgs/iconePix.png')}></Image>
                        <View style={styles.conteudoCard}>
                            <Text style={styles.tituloCard}>Pix</Text>
                            <Text style={styles.textoCard} numberOfLines={1}>{perfil?.chavePix || 'Seu pagamento pelo app'}</Text>
                        </View>
                        <View style={styles.validacaoCard}>
                            <Text style={styles.textoValidacao}>{perfil?.chavePix ? 'Cadastrada' : ''}</Text>
                        </View>
                    </View>

                </View>



                <View style={styles.sair}>
                    <TouchableOpacity
                        style={styles.botaoSair}
                        onPress={sair}>
                        <Image style={styles.iconeSair} source={require('../../../assets/imgs/iconeX.png')}></Image>
                        <Text style={styles.textoSair}>Sair</Text>
                    </TouchableOpacity>
                </View>

            </ScrollView >
            <Footer active="Perfil" />
        </SafeAreaView >
    )
}