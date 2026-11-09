import { SafeAreaView } from "react-native-safe-area-context";
import { styles } from "./rota.styles";
import { Image, ScrollView, Text, View } from "react-native";
import Footer from "../../components/Footer/Footer";

export default function Perfil() {
    return (
        <SafeAreaView style={styles.safeArea} >

            <ScrollView style={styles.container}
                showsVerticalScrollIndicator={false}
            >

                

            </ScrollView >
            <Footer active="Rota" />
        </SafeAreaView >
    )
}