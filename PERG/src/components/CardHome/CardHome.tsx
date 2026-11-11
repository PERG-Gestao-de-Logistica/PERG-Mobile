import { useState } from "react";
import { View, Text, Image, TouchableOpacity, Modal, Pressable } from "react-native";
import { styles } from "./CardHome.styles";
import { useNavigation } from '@react-navigation/native';

export default function CardHome() {

    const [modalVisivel, setModalVisivel] = useState(false);
    const navigation = useNavigation<any>();

    return (
        <View style={styles.card}>
            <View style={styles.cardTexto}>
                <View style={styles.loja}><Text style={styles.nomeLoja}>... Commerce</Text></View>
                <View style={styles.tituloCard}><Text style={styles.textoTitulo}>4 paradas  •  Zona Leste</Text></View>
                <View style={styles.subTituloCard}><Text style={styles.textoSubTitulo}>Atribuída pela operação às 09:45</Text></View>
            </View>
            <TouchableOpacity
                style={styles.botaoPlay}
                onPress={() => setModalVisivel(true)}
                accessibilityRole="button"
                accessibilityLabel="Abrir detalhes do percurso"
            >
                <Image style={styles.iconePlay} source={require('../../../assets/imgs/iconePlay.png')} ></Image>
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
                        <View style={styles.cabecalho}>
                            <View style={styles.tituloRota}>
                                <Text style={styles.codigoRota}>R01</Text>

                                <Image style={styles.iconePinMapa} source={require('../../../assets/imgs/iconePinMapa.png')} ></Image>
                            </View>

                            <TouchableOpacity
                                style={styles.botaoFechar}
                                onPress={() => setModalVisivel(false)}
                                activeOpacity={0.7}
                                accessibilityRole="button"
                                accessibilityLabel="Fechar modal"
                            >
                                <Image style={styles.iconeFechar} source={require('../../../assets/imgs/iconeX.png')} ></Image>
                            </TouchableOpacity>
                        </View>

                        <View style={styles.endereco}>
                            <Text style={styles.rotulo}>Retirada</Text>
                            <Text style={styles.enderecoTexto}>
                                Av. dos Ourives, 892
                            </Text>
                        </View>

                        <View style={styles.endereco}>
                            <Text style={styles.rotulo}>Destino final</Text>
                            <Text style={styles.enderecoTexto}>
                                Rua da Mooca, 109
                            </Text>
                        </View>

                        <View style={styles.informacoesEntrega}>
                            <View style={styles.infoItem}>
                                <Text style={styles.infoValor}>38 km</Text>
                                <Text style={styles.infoLegenda}>percurso</Text>
                            </View>

                            <View style={styles.infoItem}>
                                <Text style={styles.infoValor}>4h10</Text>
                                <Text style={styles.infoLegenda}>estimado</Text>
                            </View>

                            <View style={styles.infoItem}>
                                <Text style={styles.infoValor}>10:00</Text>
                                <Text style={styles.infoLegenda}>coleta</Text>
                            </View>
                        </View>

                        <TouchableOpacity
                            style={styles.botaoIniciar}
                            activeOpacity={0.8}
                            onPress={() => {
                                setModalVisivel(false);
                                navigation.navigate('Rota')
                            }}
                        >
                            <Text style={styles.textoBotao}>
                                Iniciar entrega
                            </Text>

                            <Image style={styles.iconePlay} source={require('../../../assets/imgs/iconePlay.png')} ></Image>
                        </TouchableOpacity>
                    </Pressable>
                </Pressable>
            </Modal>
        </View>
    )
}