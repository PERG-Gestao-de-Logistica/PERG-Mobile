import React from 'react';
import { Image, Pressable, SafeAreaView, ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useOcorrencia } from '../../hooks/useOcorrencia';
import { OcorrenciaRouteParams } from '../../@types/ocorrencia';
import { styles } from './ocorrencia.styles';

export default function Ocorrencia() {
    const navigation = useNavigation<any>();
    const route = useRoute<any>();
    const params = (route.params || {}) as OcorrenciaRouteParams;

    const motivos = [
        {
            id: 1,
            titulo: 'Cliente ausente',
            icone: require('../../../assets/imgs/iconeClienteX.png'),
        },
        {
            id: 2,
            titulo: 'Endereço não encontrado',
            icone: require('../../../assets/imgs/iconeEnderecoX.png'),
        },
        {
            id: 3,
            titulo: 'Cliente recusou',
            icone: require('../../../assets/imgs/iconeRecusou.png'),
        },
        {
            id: 4,
            titulo: 'Mercadoria avariada',
            icone: require('../../../assets/imgs/iconeMercadoria.png'),
        },
        {
            id: 5,
            titulo: 'Outro motivo',
            icone: require('../../../assets/imgs/iconeOutro.png'),
        },
    ];

    const {
        tipoSelecionado,
        setTipoSelecionado,
        descricao,
        setDescricao,
        enviando,
        enviarOcorrencia,
    } = useOcorrencia(params.paradaId);

    return (
        <SafeAreaView style={styles.safeArea}>
            <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
                <View style={styles.cabecalho}>
                    <View style={styles.topo}>
                        <TouchableOpacity
                            style={styles.botaoVoltar}
                            onPress={() => navigation.goBack()}
                        >
                            <Image source={require('../../../assets/imgs/iconeSetaVerde.png')} />
                        </TouchableOpacity>
                        <Text style={styles.tituloTopo}>Ocorrência</Text>
                    </View>
                    <Text style={styles.textoCabecalho}>
                        {params.clienteNome || 'Cliente'} - pedido #{params.pedidoNumero || '---'}
                    </Text>
                </View>

                <View style={styles.opcoes}>
                    {motivos.map((motivo) => {
                        const ativo = tipoSelecionado === motivo.id;

                        return (
                            <Pressable
                                key={motivo.id}
                                onPress={() => setTipoSelecionado(motivo.id)}
                                style={[styles.card, ativo && styles.cardAtivo]}
                            >
                                <View
                                    style={[
                                        styles.iconeContainer,
                                        ativo && styles.iconeContainerAtivo,
                                    ]}
                                >
                                    <Image
                                        source={motivo.icone}
                                        style={[styles.icone, { tintColor: '#FFFFFF' }]}
                                        resizeMode="contain"
                                    />
                                </View>

                                <Text style={styles.titulo}>{motivo.titulo}</Text>

                                <View style={[styles.radio, ativo && styles.radioAtivo]}>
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
                        value={descricao}
                        onChangeText={setDescricao}
                    />

                    <View style={styles.info}>
                        <Image
                            source={require('../../../assets/imgs/iconeLocOcorrencia.png')}
                            style={styles.imgLoc}
                        />
                        <Text style={styles.locTexto}>
                            Localização e horário anexados automaticamente
                        </Text>
                    </View>

                    <TouchableOpacity
                        style={styles.botaoRegistrar}
                        disabled={enviando}
                        onPress={async () => {
                            const sucesso = await enviarOcorrencia();
                            if (sucesso) {
                                navigation.navigate('Rota');
                            }
                        }}
                    >
                        <Text style={styles.textoAcao}>
                            {enviando ? 'Registrando...' : 'Registrar e seguir rota'}
                        </Text>
                    </TouchableOpacity>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}