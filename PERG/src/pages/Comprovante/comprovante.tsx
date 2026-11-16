import { TextInput, Text, SafeAreaView, TouchableOpacity, Image, View, Alert } from "react-native"
import { styles } from "./comprovante.styles"
import { useState } from "react";
import * as ImagePicker from "expo-image-picker";
import { useNavigation } from '@react-navigation/native';

export default function Comprovante() {

    const navigation = useNavigation<any>();
    // const [imagem, setImagem] = useState<ImagemUpload | null>(null);

    // async function tirarFoto() {
    //     const { granted } = await ImagePicker.requestCameraPermissionsAsync();

    //     if (!granted) {
    //         Alert.alert("Permissão necessária", "Permita o acesso à câmera para tirar fotos.");
    //         return;
    //     }

    //     const resultado = await ImagePicker.launchCameraAsync({
    //         allowsEditing: true,
    //         quality: 0.7, 
    //     });

    //     if (!resultado.canceled && resultado.assets[0]) {

    //         const foto = resultado.assets[0];

    //         setImagem({
    //             uri: foto.uri,
    //             name: foto.fileName || `foto_${Date.now()}.jpg`,
    //             mimeType: foto.mimeType || "image/jpeg",
    //         });
    //     }
    // }

    // async function escolherDaGaleria() {
    //     const { granted } = await ImagePicker.requestMediaLibraryPermissionsAsync();

    //     if (!granted) {
    //         Alert.alert("Permissão necessária", "Permita o acesso à galeria.");
    //         return;
    //     }

    //     const resultado = await ImagePicker.launchImageLibraryAsync({
    //         mediaTypes: ImagePicker.MediaTypeOptions.Images,
    //         allowsEditing: true,
    //         quality: 0.7,
    //     });

    //     if (!resultado.canceled && resultado.assets[0]) {
    //         const foto = resultado.assets[0];
    //         setImagem({
    //             uri: foto.uri,
    //             name: foto.fileName || `foto_${Date.now()}.jpg`,
    //             mimeType: foto.mimeType || "image/jpeg",
    //         });
    //     }
    // }

    // function selecionarOpcaoImagem() {
    //     Alert.alert(
    //         "Selecionar Foto",
    //         "De onde você quer obter a foto?",
    //         [
    //             { text: "Câmera", onPress: tirarFoto },
    //             { text: "Galeria", onPress: escolherDaGaleria },
    //             { text: "Cancelar", style: "cancel" },
    //         ]
    //     );
    // }

    return (
        <SafeAreaView style={styles.safeArea} >
            <View style={styles.container}>
                <View style={styles.topo}>
                    <TouchableOpacity style={styles.botaoVoltar}>
                        <Image source={require('../../../assets/imgs/iconeSetaVerde.png')}></Image>
                    </TouchableOpacity>
                    <Text style={styles.tituloTopo}>Comprovante</Text>
                </View>

                <View style={styles.corpo}>
                    <Text style={styles.textoCorpo}>Fotografe a entrega no local, e adicione na área abaixo.</Text>
                    <View style={styles.areaCamera}>
                        <Image
                            source={require('../../../assets/imgs/iconeCamera.png')}
                            style={styles.iconeCamera}
                        />
                    </View>
                    <Text style={styles.textoCorpo}>Quem recebeu a entrega:</Text>
                    <View style={styles.areaInput}>
                        <TextInput 
                            style={styles.input}
                            placeholder="Digite quem recebeu..."
                        />
                    </View>
                </View>

                <TouchableOpacity
                    style={styles.botaoConfirmar}
                    onPress={() => {
                        navigation.navigate("Entregue")
                    }}
                >
                    <Text style={styles.textoAcao}>
                        Confirmar
                    </Text>
                </TouchableOpacity>
            </View>

        </SafeAreaView>
    )
}