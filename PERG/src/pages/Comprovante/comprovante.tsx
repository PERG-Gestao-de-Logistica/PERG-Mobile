import React from 'react';
import { Image, SafeAreaView, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useComprovante } from '../../hooks/useComprovante';
import { ComprovanteRouteParams } from '../../@types/comprovante';
import { styles } from './comprovante.styles';

export default function Comprovante() {
    const navigation = useNavigation<any>();
    const route = useRoute<any>();
    const params = (route.params || {}) as ComprovanteRouteParams;
    const paradaId = route.params?.paradaId ?? route.params?.parada?.id;

    const {
        imagem,
        pin,
        setPin,
        enviando,
        podeConfirmar,
        selecionarOpcaoImagem,
        confirmarEntrega,
    } = useComprovante(paradaId);

    return (
        <SafeAreaView style={styles.safeArea}>
            <View style={styles.container}>
                <View style={styles.topo}>
                    <TouchableOpacity
                        style={styles.botaoVoltar}
                        onPress={() => navigation.goBack()}
                    >
                        <Image source={require('../../../assets/imgs/iconeSetaVerde.png')} />
                    </TouchableOpacity>
                    <Text style={styles.tituloTopo}>Comprovante</Text>
                </View>

                <View style={styles.corpo}>
                    <Text style={styles.textoCorpo}>
                        Fotografe a entrega no local, e adicione na área abaixo.
                    </Text>

                    <TouchableOpacity
                        style={styles.areaCamera}
                        activeOpacity={0.8}
                        onPress={selecionarOpcaoImagem}
                    >
                        {imagem ? (
                            <Image
                                source={{ uri: imagem.uri }}
                                style={{ width: '100%', height: '100%', borderRadius: 12 }}
                                resizeMode="cover"
                            />
                        ) : (
                            <Image
                                source={require('../../../assets/imgs/iconeCamera.png')}
                                style={styles.iconeCamera}
                            />
                        )}
                    </TouchableOpacity>

                    <Text style={styles.textoCorpo}>Código PIN do cliente:</Text>
                    <View style={styles.areaInput}>
                        <TextInput
                            style={styles.input}
                            placeholder="Digite o PIN informado pelo cliente"
                            value={pin}
                            onChangeText={setPin}
                            keyboardType="number-pad"
                            maxLength={6}
                        />
                    </View>
                </View>

                <TouchableOpacity
                    style={styles.botaoConfirmar}
                    disabled={enviando}
                    onPress={async () => {
                        const sucesso = await confirmarEntrega();
                        if (sucesso) {
                            navigation.navigate('Entregue');
                        }
                    }}
                >
                    <Text style={styles.textoAcao}>
                        {enviando ? 'Confirmando...' : 'Confirmar'}
                    </Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
}