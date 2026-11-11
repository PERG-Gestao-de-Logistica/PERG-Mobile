import { Image, Pressable, SafeAreaView, ScrollView, Text, TextInput, TouchableOpacity, View } from "react-native";
import { styles } from "./ocorrencia.styles";
import { useNavigation } from "@react-navigation/native";
import { useState } from "react";

export default function Ocorrencia() {

    const motivos = [
        {
            id: 'ausente',
            titulo: 'Cliente ausente',
            icone: require('../../../assets/imgs/iconeClienteX.png'),
        },
        {
            id: 'endereco',
            titulo: 'Endereço não encontrado',
            icone: require('../../../assets/imgs/iconeEnderecoX.png'),
        },
        {
            id: 'recusou',
            titulo: 'Cliente recusou',
            icone: require('../../../assets/imgs/iconeRecusou.png'),
        },
        {
            id: 'avariada',
            titulo: 'Mercadoria avariada',
            icone: require('../../../assets/imgs/iconeMercadoria.png'),
        },
        {
            id: 'outro',
            titulo: 'Outro motivo',
            icone: require('../../../assets/imgs/iconeOutro.png'),
        },
    ];

    const [selecionado, setSelecionado] = useState('ausente');
    const navigation = useNavigation<any>();

    return (
        <SafeAreaView style={styles.safeArea} >

            <ScrollView style={styles.container}
                showsVerticalScrollIndicator={false}
            >
                <View style={styles.cabecalho}>
                    <View style={styles.topo}>
                        <TouchableOpacity
                            style={styles.botaoVoltar}
                            onPress={() => {
                                navigation.navigate("Rota")
                            }}>
                            <Image source={require('../../../assets/imgs/iconeSetaVerde.png')} />
                        </TouchableOpacity>
                        <Text style={styles.tituloTopo}>Ocorrência</Text>
                    </View>
                    <Text style={styles.textoCabecalho}>Marina Costa - pedido #342342</Text>
                </View>

                <View style={styles.opcoes}>
                    {motivos.map((motivo) => {
                        const ativo = selecionado === motivo.id;

                        return (
                            <Pressable
                                key={motivo.id}
                                onPress={() => setSelecionado(motivo.id)}
                                style={[
                                    styles.card,
                                    ativo && styles.cardAtivo,
                                ]}
                            >
                                <View
                                    style={[
                                        styles.iconeContainer,
                                        ativo && styles.iconeContainerAtivo,
                                    ]}
                                >
                                    <Image
                                        source={motivo.icone}
                                        style={[
                                            styles.icone,
                                            { tintColor: '#FFFFFF' },
                                        ]}
                                        resizeMode="contain"
                                    />
                                </View>

                                <Text style={styles.titulo}>
                                    {motivo.titulo}
                                </Text>

                                <View
                                    style={[
                                        styles.radio,
                                        ativo && styles.radioAtivo,
                                    ]}
                                >
                                    {ativo && <View style={styles.radioPonto} />}
                                </View>
                            </Pressable>

                        );
                    })}

                    <TextInput
                        style={styles.observacao}
                        placeholder="Observação (opcional)"
                        placeholderTextColor="#000"
                        multiline
                        textAlignVertical="top"
                    />

                    <View style={styles.info}>
                        <Image 
                        source={require('../../../assets/imgs/iconeLocOcorrencia.png')}
                        style={styles.imgLoc}
                        />
                        <Text style={styles.locTexto}>Localização e horário anexados automaticamente</Text>
                    </View>

                    <TouchableOpacity
                        style={styles.botaoRegistrar}
                        onPress={() => {
                            navigation.navigate("Rota")
                        }}
                    >
                        <Text style={styles.textoAcao}>
                            Registrar e seguir rota
                        </Text>
                    </TouchableOpacity>
                </View>
            </ScrollView>
        </SafeAreaView>
    )
}