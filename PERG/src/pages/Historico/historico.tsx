import { ScrollView, View, Text, Image, TouchableOpacity, ImageBackground } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { styles } from "./historico.styles";
import Footer from "../../components/Footer/Footer";
import GraficoSemanal from "../../components/GraficoSemanal/GraficoSemanal";


export default function Historico() {

    // grafico de entrega semanal
    const historicoDessaSemana: DiaEntrega[] = [
        { dia: 'S', entregas: 15, atual: false },
        { dia: 'T', entregas: 20, atual: false },
        { dia: 'Q', entregas: 18, atual: false },
        { dia: 'Q', entregas: 22, atual: false },
        { dia: 'S', entregas: 12, atual: true },
        { dia: 'S', entregas: 0, atual: false },
    ];

    return (
        <SafeAreaView style={styles.safeArea} >

            <ScrollView style={styles.container}
                showsVerticalScrollIndicator={false}
            >

                {/* CARTEIRA */}
                <View style={styles.cabecalho}>
                    <Text style={styles.titulo}>Carteira</Text>
                    <Image style={styles.iconeCarteira} source={require('../../../assets/imgs/iconeCarteira.png')}></Image>
                </View>

                <View style={styles.saldo}>
                    <View style={styles.conteudoSaldo}>
                        <Text style={styles.tituloSaldo}>Saldo disponível</Text>
                        <Text style={styles.textoSaldo}>R$ 300,98</Text>
                    </View>
                    <TouchableOpacity style={styles.botaoSaldo}>
                        <Text style={styles.textoBotao}>Sacar</Text>
                    </TouchableOpacity>
                </View>

                <View style={styles.linhaLogo}>
                    <View style={styles.linha} />

                    <View style={styles.logo}>
                        <Image style={styles.logoImg} source={require('../../../assets/imgs/simboloCinza.png')} ></Image>
                    </View>

                    <View style={styles.linha} />
                </View>

                {/* JORNADA */}
                <View style={styles.cabecalhoJornada}>
                    <Text style={styles.tituloJornada}>Jornada</Text>
                    <Image style={styles.iconeJornada} source={require('../../../assets/imgs/iconeCaminhaoAndando.png')}></Image>
                </View>

                <View style={styles.containerKpi}>
                    <View style={styles.kpi}>
                        <Text style={styles.tituloKpi}>6</Text>
                        <Text style={styles.textoKpi}>entregas hoje</Text>
                    </View>

                    <View style={styles.kpi}>
                        <Text style={styles.tituloKpi}>83%</Text>
                        <Text style={styles.textoKpi}>sucesso</Text>
                    </View>

                    <View style={styles.kpi}>
                        <Text style={styles.tituloKpi}>38 km</Text>
                        <Text style={styles.textoKpi}>rodados</Text>
                    </View>
                </View>

                {/* SEMANA */}
                <View style={styles.cabecalhoSemana}>
                    <View style={styles.textoSemana}>
                        <Text style={styles.tituloSemana}>Semana</Text>
                        <Image style={styles.iconeSemana} source={require('../../../assets/imgs/iconeCalendario.png')}></Image>
                    </View>
                    <Text style={styles.meta}>Meta diária: 30</Text>
                </View>

                <GraficoSemanal
                    dados={historicoDessaSemana}
                    metaDiaria={30}
                />

            </ScrollView>
            <Footer active="Historico" />
        </SafeAreaView>
    )
}