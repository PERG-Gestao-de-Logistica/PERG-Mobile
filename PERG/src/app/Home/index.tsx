import { SafeAreaView } from "react-native-safe-area-context";
import { Text, View, Image, TouchableOpacity, Alert } from "react-native";
import { styles } from "./home.styles"
import Footer from "../../components/Footer/Footer";
import CardHome from "../../components/CardHome/CardHome";

export default function Home() {
    return (
        <SafeAreaView style={styles.safeArea}>

            <View style={styles.container}>

                <View style={styles.cabecalho}>
                    <Text style={styles.data}>Sexta, 8 out</Text>
                    <Text style={styles.nome}>Olá, Nome</Text>
                    <View style={styles.fotoPerfil}>
                        <Text style={styles.textoPerfil}>No</Text>
                    </View>
                </View>

                <View style={styles.expediente}>
                    <Text style={styles.tituloExpediente}>Fora do expediente</Text>
                    <Text style={styles.textoExpediente}>Inicie a jornada para começar a rota</Text>
                    <View style={styles.botaoExpediente}><Image source={require('../../../assets/imgs/iconeCaminhao.png')} /></View>
                </View>

                <View style={styles.linhaLogo}>
                    <View style={styles.linha} />

                    <View style={styles.logo}>
                        <Image style={styles.logoImg} source={require('../../../assets/imgs/simboloCinza.png')} ></Image>
                    </View>

                    <View style={styles.linha} />
                </View>
                
                <CardHome></CardHome>
                <Footer></Footer>
            </View>
        </SafeAreaView>
    )
}