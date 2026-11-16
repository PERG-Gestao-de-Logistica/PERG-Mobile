import { TextInput, Text, SafeAreaView, TouchableOpacity, Image, View, Alert } from "react-native"
import { styles } from "./entregue.styles"
import { useNavigation } from '@react-navigation/native';

export default function Entregue() {

    const navigation = useNavigation<any>();

    return (
        <SafeAreaView style={styles.safeArea} >
            <View style={styles.container}>
                <Text style={styles.titulo}>Entrega concluída</Text>
                <Image
                    source={require('../../../assets/imgs/imgEntrega.png')}
                    style={styles.imagem}
                />
                <TouchableOpacity
                    style={styles.botao}
                    onPress={() => {
                        navigation.navigate("Rota")
                    }}
                >
                    <Text style={styles.textoAcao}>
                        Próxima entrega
                    </Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    )
}