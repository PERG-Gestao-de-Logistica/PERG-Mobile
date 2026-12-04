import React, { useState } from "react";
import { ActivityIndicator, Image, Modal, Pressable, ScrollView, Text, TextInput, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { styles } from "./historico.styles";
import Footer from "../../components/Footer/Footer";
<<<<<<< HEAD
import GraficoSemanal, { type DiaEntrega } from "../../components/GraficoSemanal/GraficoSemanal";
import { useState } from "react";

=======
import GraficoSemanal from "../../components/GraficoSemanal/GraficoSemanal";
import { useHistorico } from "../../hooks/useHistorico";
>>>>>>> 3c92a47036d5e6ef9fed9c103012516e95f25c32

export default function Historico() {
    const [modalVisivel, setModalVisivel] = useState(false);

    const {
        saldo,
        kpis,
        semana,
        carregando,
        processandoSaque,
        chavePix,
        setChavePix,
        valorSaqueTexto,
        setValorSaqueTexto,
        handleConfirmarSaque,
    } = useHistorico();

    function formatarMoeda(valor: number) {
        return valor.toLocaleString("pt-BR", {
            style: "currency",
            currency: "BRL",
        });
    }

    if (carregando) {
        return (
            <SafeAreaView style={styles.safeArea}>
                <View style={[styles.container, { justifyContent: "center", alignItems: "center" }]}>
                    <ActivityIndicator size="large" color="#00BFA5" />
                    <Text style={{ marginTop: 12 }}>Carregando histórico...</Text>
                </View>
                <Footer active="Historico" />
            </SafeAreaView>
        );
    }

    return (
        <SafeAreaView style={styles.safeArea}
        >
            <ScrollView style={styles.container} 
            showsVerticalScrollIndicator={false}
            contentContainerStyle={[styles.scrollContent]}
            >
                {/* CARTEIRA */}
                <View style={styles.cabecalho}>
                    <Text style={styles.titulo}>Carteira</Text>
                    <Image
                        style={styles.iconeCarteira}
                        source={require("../../../assets/imgs/iconeCarteira.png")}
                    />
                </View>

                <View style={styles.saldo}>
                    <View style={styles.conteudoSaldo}>
                        <Text style={styles.tituloSaldo}>Saldo disponível</Text>
                        <Text style={styles.textoSaldo}>{formatarMoeda(saldo)}</Text>
                    </View>
                    <TouchableOpacity
                        style={styles.botaoSaldo}
                        onPress={() => setModalVisivel(true)}
                        accessibilityRole="button"
                        accessibilityLabel="Abrir área de saque"
                    >
                        <Text style={styles.textoBotao}>Sacar</Text>
                    </TouchableOpacity>

                    <Modal
                        visible={modalVisivel}
                        transparent
                        animationType="fade"
                        statusBarTranslucent
                        onRequestClose={() => setModalVisivel(false)}
                    >
                        <Pressable
                            style={styles.overlay}
                            onPress={() => setModalVisivel(false)}
                        >
                            <Pressable
                                style={styles.modal}
                                onPress={(event) => event.stopPropagation()}
                            >
                                <View style={styles.cabecalhoSaque}>
                                    <View style={styles.tituloSaque}>
                                        <Text style={styles.textoSaque} numberOfLines={1}>
                                            Área de saque
                                        </Text>
                                    </View>

                                    <TouchableOpacity
                                        style={styles.botaoFechar}
                                        onPress={() => setModalVisivel(false)}
                                        activeOpacity={0.7}
                                        accessibilityRole="button"
                                        accessibilityLabel="Fechar modal"
                                    >
                                        <Image
                                            style={styles.iconeFechar}
                                            source={require("../../../assets/imgs/iconeX.png")}
                                        />
                                    </TouchableOpacity>
                                </View>
                                
                                <View style={styles.areaInput}>
                                    <Text style={styles.rotulo}>Valor disponível:</Text>
                                    <Text style={styles.valorTotal}>
                                        {formatarMoeda(saldo)}
                                    </Text>
                                </View>

                                <View style={styles.areaInput}>
                                    <Text style={styles.rotulo}>Informe sua chave Pix:</Text>
                                    <TextInput
                                        style={styles.informe}
                                        placeholder="Informe aqui sua chave Pix"
                                        placeholderTextColor="#000"
                                        textAlignVertical="top"
                                        value={chavePix}
                                        onChangeText={setChavePix}
                                    />
                                </View>

                                <View style={styles.areaInput}>
                                    <Text style={styles.rotulo}>Quanto deseja sacar?</Text>
                                    <TextInput
                                        style={styles.informe}
                                        placeholder="Informe aqui quanto deseja sacar"
                                        placeholderTextColor="#000"
                                        keyboardType="numeric"
                                        textAlignVertical="top"
                                        value={valorSaqueTexto}
                                        onChangeText={setValorSaqueTexto}
                                    />
                                </View>


                                <TouchableOpacity
                                    style={styles.botaoSacar}
                                    activeOpacity={0.8}
                                    disabled={processandoSaque}
                                    onPress={async () => {
                                        const sucesso = await handleConfirmarSaque();
                                        if (sucesso) {
                                            setModalVisivel(false);
                                        }
                                    }}
                                >
                                    <Text style={styles.textoBotao}>
                                        {processandoSaque ? "Processando..." : "Confirmar e sacar"}
                                    </Text>
                                </TouchableOpacity>
                            </Pressable>
                        </Pressable>
                    </Modal>
                </View>

                <View style={styles.linhaLogo}>
                    <View style={styles.linha} />

                    <View style={styles.logo}>
                        <Image
                            style={styles.logoImg}
                            source={require("../../../assets/imgs/simboloCinza.png")}
                        />
                    </View>

                    <View style={styles.linha} />
                </View>

                {/* JORNADA */}
                <View style={styles.cabecalhoJornada}>
                    <Text style={styles.tituloJornada}>Jornada</Text>
                    <Image
                        style={styles.iconeJornada}
                        source={require("../../../assets/imgs/iconeCaminhaoAndando.png")}
                    />
                </View>

                <View style={styles.containerKpi}>
                    <View style={styles.kpi}>
                        <Text style={styles.tituloKpi}>{kpis.entregasHoje}</Text>
                        <Text style={styles.textoKpi}>entregas hoje</Text>
                    </View>

                    <View style={styles.kpi}>
                        <Text style={styles.tituloKpi}>{kpis.taxaSucesso}%</Text>
                        <Text style={styles.textoKpi}>sucesso</Text>
                    </View>

                    <View style={styles.kpi}>
                        <Text style={styles.tituloKpi}>{kpis.kmRodados} km</Text>
                        <Text style={styles.textoKpi}>rodados</Text>
                    </View>
                </View>

                {/* SEMANA */}
                <View style={styles.cabecalhoSemana}>
                    <View style={styles.textoSemana}>
                        <Text style={styles.tituloSemana}>Semana</Text>
                        <Image
                            style={styles.iconeSemana}
                            source={require("../../../assets/imgs/iconeCalendario.png")}
                        />
                    </View>
                    <Text style={styles.meta}>Meta diária: 30</Text>
                </View>

                <GraficoSemanal dados={semana} metaDiaria={30} />
            </ScrollView>
            <Footer active="Historico" />
        </SafeAreaView>
    );
}