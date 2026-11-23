import React from "react";
import { ActivityIndicator, Image, ScrollView, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import Footer from "../../components/Footer/Footer";
import { usePerfil } from "../../hooks/usePerfil";
import { styles } from "./perfil.styles";

export default function Perfil() {
    const navigation = useNavigation<any>();
    const { perfil, estatisticas, carregando, obterIniciais, handleSair } = usePerfil();

    function formatarValidadeCnh(dataIso?: string | null) {
        if (!dataIso) return "Validade não informada";
        const ano = new Date(dataIso).getFullYear();
        return isNaN(ano) ? dataIso : `vence em ${ano}`;
    }

    const cadastroAprovado =
        Number(perfil?.status) === 2 ||
        String(perfil?.status || "").toLowerCase().includes("aprovado");

    if (carregando) {
        return (
            <SafeAreaView style={styles.safeArea}>
                <View style={[styles.container, { justifyContent: "center", alignItems: "center" }]}>
                    <ActivityIndicator size="large" color="#00BFA5" />
                    <Text style={{ marginTop: 12 }}>Carregando perfil...</Text>
                </View>
                <Footer active="Perfil" />
            </SafeAreaView>
        );
    }

    return (
        <SafeAreaView style={styles.safeArea}>
            <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
                <View style={styles.cabecalho}>
                    <View style={styles.avatarPerfil}>
                        <Text style={styles.textoPerfil}>
                            {obterIniciais(perfil?.nome)}
                        </Text>
                    </View>

                    <Text style={styles.nome}>{perfil?.nome || "Entregador"}</Text>
                    <Text style={styles.veiculo}>
                        {[perfil?.veiculoModelo, perfil?.veiculoPlaca]
                            .filter(Boolean)
                            .join(" - ") || "Veículo não cadastrado"}
                    </Text>
                </View>

                <View style={styles.informacoes}>
                    <View style={styles.info}>
                        <Text style={styles.principal}>{estatisticas.notaMedia}</Text>
                        <Text style={styles.secundaria}>nota</Text>
                    </View>

                    <View style={styles.info}>
                        <Text style={styles.principal}>{estatisticas.taxaSucesso}%</Text>
                        <Text style={styles.secundaria}>sucesso</Text>
                    </View>

                    <View style={styles.info}>
                        <Text style={styles.principal}>
                            {estatisticas.totalEntregas.toLocaleString("pt-BR")}
                        </Text>
                        <Text style={styles.secundaria}>entregas</Text>
                    </View>
                </View>

                <View style={styles.cardEmpresa}>
                    <View style={styles.imagemEmpresa}>
                        <Image
                            style={styles.iconeEmpresa}
                            source={require("../../../assets/imgs/iconeEmpresa.png")}
                        />
                    </View>
                    <View style={styles.conteudoEmpresa}>
                        <Text style={styles.tituloEmpresa}>
                            {perfil?.empresaNome || "Minha empresa"}
                        </Text>
                        <Text style={styles.textoEmpresa}>
                            {perfil?.tipoVinculo || "Entregador parceiro"}
                        </Text>
                    </View>
                </View>

                <View style={styles.cards}>
                    {/* CNH */}
                    <View style={styles.cardInfo}>
                        <Image
                            style={styles.iconeCard}
                            source={require("../../../assets/imgs/iconeCnh.png")}
                        />
                        <View style={styles.conteudoCard}>
                            <Text style={styles.tituloCard}>CNH</Text>
                            <Text style={styles.textoCard}>
                                {perfil?.cnhCategoria
                                    ? `Categoria ${perfil.cnhCategoria} - ${formatarValidadeCnh(perfil.cnhValidade)}`
                                    : "Não informada"}
                            </Text>
                        </View>
                        <View style={styles.validacaoCard}>
                            <Text style={styles.textoValidacao}>
                                {cadastroAprovado ? "Validada" : "Em análise"}
                            </Text>
                        </View>
                    </View>

                    {/* Veiculo */}
                    <View style={styles.cardInfo}>
                        <Image
                            style={styles.iconeCard}
                            source={require("../../../assets/imgs/iconeMoto.png")}
                        />
                        <View style={styles.conteudoCard}>
                            <Text style={styles.tituloCard}>Veículo</Text>
                            <Text style={styles.textoCard}>
                                {perfil?.veiculoModelo
                                    ? `${perfil.veiculoModelo}${
                                          perfil.capacidadeVolumes
                                              ? ` - ${perfil.capacidadeVolumes} vol.`
                                              : ""
                                      }`
                                    : "Não informado"}
                            </Text>
                        </View>
                        <View style={styles.validacaoCard}>
                            <Text style={styles.textoValidacao}>
                                {cadastroAprovado ? "Validado" : "Em análise"}
                            </Text>
                        </View>
                    </View>

                    {/* Pix */}
                    <View style={styles.cardInfo}>
                        <Image
                            style={styles.iconeCard}
                            source={require("../../../assets/imgs/iconePix.png")}
                        />
                        <View style={styles.conteudoCard}>
                            <Text style={styles.tituloCard}>Pix</Text>
                            <Text style={styles.textoCard} numberOfLines={1}>
                                {perfil?.chavePix || "Seu pagamento pelo app"}
                            </Text>
                        </View>
                        <View style={styles.validacaoCard}>
                            <Text style={styles.textoValidacao}>
                                {perfil?.chavePix ? "Validado" : "Pendente"}
                            </Text>
                        </View>
                    </View>
                </View>

                <View style={styles.sair}> 
                    {/* adicionar logout quando o consumo do login for concluido */}
                    <TouchableOpacity
                        style={styles.botaoSair}
                        onPress={() =>
                            handleSair(() =>
                                navigation.reset({
                                    index: 0,
                                    routes: [{ name: "Login" }],
                                })
                            )
                        }
                    >
                        <Image
                            style={styles.iconeSair}
                            source={require("../../../assets/imgs/iconeX.png")}
                        />
                        <Text style={styles.textoSair}>Sair</Text>
                    </TouchableOpacity>
                </View>
            </ScrollView>
            <Footer active="Perfil" />
        </SafeAreaView>
    );
}