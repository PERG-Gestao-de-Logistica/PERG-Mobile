import { SafeAreaView } from "react-native-safe-area-context";
import { styles } from "./perfil.styles";
import { Image, ScrollView, Text, TouchableOpacity, View } from "react-native";
import Footer from "../../components/Footer/Footer";
import { useNavigation } from "@react-navigation/native";

export default function Perfil() {

    const navigation = useNavigation<any>();

    return (
        <SafeAreaView style={styles.safeArea} >

            <ScrollView style={styles.container}
                showsVerticalScrollIndicator={false}
            >

                <View style={styles.cabecalho}>
                    <View style={styles.avatarPerfil}>
                        <Text style={styles.textoPerfil}>RS</Text>
                    </View>

                    <Text style={styles.nome}>Rubens Silva</Text>
                    <Text style={styles.veiculo}>Honda CG 160 - FJK-2A19</Text>

                </View>

                <View style={styles.informacoes}>
                    <View style={styles.info}>
                        <Text style={styles.principal}>4,9</Text>
                        <Text style={styles.secundaria}>nota</Text>
                    </View>

                    <View style={styles.info}>
                        <Text style={styles.principal}>99%</Text>
                        <Text style={styles.secundaria}>sucesso</Text>
                    </View>

                    <View style={styles.info}>
                        <Text style={styles.principal}>1.204</Text>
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
                            <Text style={styles.textoCard}>Categoria A - vence em 2029</Text>
                        </View>
                        <View style={styles.validacaoCard}>
                            <Text style={styles.textoValidacao}>Validada</Text>
                        </View>
                    </View>

                    {/* Veiculo */}
                    <View style={styles.cardInfo}>
                        <Image style={styles.iconeCard} source={require('../../../assets/imgs/iconeMoto.png')}></Image>
                        <View style={styles.conteudoCard}>
                            <Text style={styles.tituloCard}>Veículo</Text>
                            <Text style={styles.textoCard}>Honda CG 160  - baú 44 L</Text>
                        </View>
                        <View style={styles.validacaoCard}>
                            <Text style={styles.textoValidacao}>Validado</Text>
                        </View>
                    </View>

                    {/* Pix */}
                    <View style={styles.cardInfo}>
                        <Image style={styles.iconeCard} source={require('../../../assets/imgs/iconePix.png')}></Image>
                        <View style={styles.conteudoCard}>
                            <Text style={styles.tituloCard}>Pix</Text>
                            <Text style={styles.textoCard}>Seu pagamento pelo app</Text>
                        </View>
                        <View style={styles.validacaoCard}>
                            <Text style={styles.textoValidacao}>Validado</Text>
                        </View>
                    </View>

                </View>

                <View style={styles.sair}>
                    <TouchableOpacity
                        style={styles.botaoSair}
                        onPress={() => {
                            navigation.navigate("Login")
                        }}>
                        <Image style={styles.iconeSair} source={require('../../../assets/imgs/iconeX.png')}></Image>
                        <Text style={styles.textoSair}>Sair</Text>
                    </TouchableOpacity>
                </View>

            </ScrollView >
            <Footer active="Perfil" />
        </SafeAreaView >
    )
}