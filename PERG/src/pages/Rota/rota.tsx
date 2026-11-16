import React, { useState } from 'react';
import { View, Text, Modal, TouchableOpacity, ScrollView, Pressable, StatusBar, Image } from 'react-native';
import MapView, { Marker, Polyline } from 'react-native-maps';
import Footer from '../../components/Footer/Footer';
import { styles } from './rota.styles';
import { useNavigation } from '@react-navigation/native';

type Entrega = {
    id: number;
    nome: string;
    endereco: string;
    pedido: string;
    peso: string;
    horario: string;
    latitude: number;
    longitude: number;
    observacao: string;
};

const entregas: Entrega[] = [
    {
        id: 1,
        nome: 'Maria do Rosário',
        endereco: 'Rua Antônio, 500 - Vila das Mercês',
        pedido: '#99999',
        peso: '3 kg',
        horario: '9 min',
        latitude: -23.612,
        longitude: -46.612,
        observacao: 'Portaria 24h. Deixar com o porteiro caso ausente.',
    },
    {
        id: 2,
        nome: 'Maria do Rosário',
        endereco: 'Rua Antônio, 500 - Vila das Mercês',
        pedido: '#99998',
        peso: '2 kg',
        horario: '10 min',
        latitude: -23.618,
        longitude: -46.620,
        observacao: 'Confirmar o recebimento com o cliente.',
    },
    {
        id: 3,
        nome: 'Maria do Rosário',
        endereco: 'Rua Antônio, 500 - Vila das Mercês',
        pedido: '#99997',
        peso: '1 kg',
        horario: '14 min',
        latitude: -23.624,
        longitude: -46.615,
        observacao: 'Entregar diretamente ao destinatário.',
    },
    {
        id: 4,
        nome: 'Maria do Rosário',
        endereco: 'Rua Antônio, 500 - Vila das Mercês',
        pedido: '#99996',
        peso: '4 kg',
        horario: '16 min',
        latitude: -23.630,
        longitude: -46.625,
        observacao: 'Verificar o número do apartamento.',
    },
    {
        id: 5,
        nome: 'Maria do Rosário',
        endereco: 'Rua Antônio, 500 - Vila das Mercês',
        pedido: '#99995',
        peso: '3 kg',
        horario: '20 min',
        latitude: -23.635,
        longitude: -46.617,
        observacao: 'Solicitar confirmação da entrega.',
    },
];

export default function Rota() {
    const navigation = useNavigation<any>();
    const [modal, setModal] = useState<'rotas' | 'detalhes' | null>(null);
    const [entregaSelecionada, setEntregaSelecionada] =
        useState<Entrega>(entregas[0]);

    function abrirDetalhes(entrega: Entrega) {
        setEntregaSelecionada(entrega);
        setModal('detalhes');
    }

    return (
        <View style={styles.container}>

            {/* mapa */}
            <MapView
                style={styles.mapa}
                initialRegion={{
                    latitude: -23.622,
                    longitude: -46.620,
                    latitudeDelta: 0.045,
                    longitudeDelta: 0.045,
                }}
            >
                <Polyline
                    coordinates={entregas.map((entrega) => ({
                        latitude: entrega.latitude,
                        longitude: entrega.longitude,
                    }))}
                    strokeColor="#03BFB5"
                    strokeWidth={4}
                />

                {entregas.map((entrega) => (
                    <Marker
                        key={entrega.id}
                        coordinate={{
                            latitude: entrega.latitude,
                            longitude: entrega.longitude,
                        }}
                        title={entrega.nome}
                        description={entrega.endereco}
                        onPress={() => abrirDetalhes(entrega)}
                    >
                        <View style={styles.marcador}>
                            <Text style={styles.numeroMarcador}>
                                {entrega.id}
                            </Text>
                        </View>
                    </Marker>
                ))}
            </MapView>

            <TouchableOpacity
                style={styles.botaoRotas}
                onPress={() => setModal('rotas')}
            >
                <Text style={styles.textoBotaoRotas}>
                    ☷  Ver rotas ({entregas.length})
                </Text>
            </TouchableOpacity>

            {/* modal */}
            <Modal
                visible={modal !== null}
                transparent
                animationType="slide"
                onRequestClose={() => setModal(null)}
            >
                <View style={styles.fundoModal}>
                    <Pressable
                        style={styles.areaFechar}
                        onPress={() => setModal(null)}
                    />

                    <View
                        style={[
                            styles.conteudoModal,
                            modal === 'detalhes' && styles.modalDetalhes,
                        ]}
                    >

                        <View style={styles.indicador} />

                        {modal === 'rotas' ? (
                            <>
                                <View style={styles.cabecalho}>
                                    <View>
                                        <Text style={styles.titulo}>
                                            Rotas
                                        </Text>
                                        <Text style={styles.subtitulo}>
                                            {entregas.length} entregas
                                        </Text>
                                    </View>

                                    <TouchableOpacity
                                        onPress={() => setModal(null)}
                                    >
                                        <Image source={require('../../../assets/imgs/iconeX.png')} style={styles.fechar}></Image>
                                    </TouchableOpacity>
                                </View>

                                <ScrollView
                                    showsVerticalScrollIndicator={false}
                                    contentContainerStyle={styles.lista}
                                >
                                    {entregas.map((entrega) => (
                                        <TouchableOpacity
                                            key={entrega.id}
                                            style={styles.itemRota}
                                            onPress={() =>
                                                abrirDetalhes(entrega)
                                            }
                                        >
                                            <View style={styles.numeroRota}>
                                                <Text
                                                    style={styles.numeroTexto}
                                                >
                                                    {entrega.id}
                                                </Text>
                                            </View>

                                            <View style={styles.infoRota}>
                                                <Text
                                                    style={styles.nomeCliente}
                                                    numberOfLines={1}
                                                >
                                                    {entrega.nome}
                                                </Text>

                                                <Text
                                                    style={styles.endereco}
                                                    numberOfLines={1}
                                                >
                                                    {entrega.endereco}
                                                </Text>
                                            </View>

                                            <View style={styles.tempo}>
                                                <Text style={styles.tempoTexto}>
                                                    {entrega.horario}
                                                </Text>
                                            </View>
                                        </TouchableOpacity>
                                    ))}
                                </ScrollView>

                                <TouchableOpacity
                                    style={styles.botaoIniciar}
                                    onPress={() =>
                                        abrirDetalhes(entregas[0])
                                    }
                                >
                                    <Image source={require('../../../assets/imgs/iconeCaminhaoAndando.png')}></Image>
                                    <Text style={styles.textoBotao}>
                                        Iniciar rota
                                    </Text>
                                </TouchableOpacity>
                            </>
                        ) : modal === 'detalhes' ? (
                            <>
                                <View style={styles.cabecalhoDetalhes}>
                                    <Text style={styles.subtitulo}>
                                        Parada {entregaSelecionada.id} de{' '}
                                        {entregas.length} - Pedido{' '}
                                        {entregaSelecionada.pedido}
                                    </Text>

                                    <TouchableOpacity
                                        onPress={() => setModal(null)}
                                    >
                                        <Image source={require('../../../assets/imgs/iconeX.png')} style={styles.fechar}></Image>
                                    </TouchableOpacity>
                                </View>

                                <Text style={styles.tituloDetalhes}>
                                    {entregaSelecionada.nome}
                                </Text>

                                <Text style={styles.enderecoDetalhes}>
                                    {entregaSelecionada.endereco}
                                </Text>

                                <View style={styles.etiqueta}>
                                    <Text style={styles.textoEtiqueta}>
                                        1 volume - {entregaSelecionada.peso}
                                    </Text>
                                </View>

                                <View style={styles.observacao}>
                                    <Image
                                        source={require('../../../assets/imgs/iconePortaria.png')}
                                        style={styles.iconeObservacao}
                                    />

                                    <Text style={styles.textoObservacao}>
                                        {entregaSelecionada.observacao}
                                    </Text>
                                </View>

                                <View style={styles.acoes}>
                                    <TouchableOpacity
                                        style={styles.botaoOcorrencia}
                                        onPress={() => {
                                            navigation.navigate("Ocorrencia")
                                        }}
                                    >
                                        <Text style={styles.textoOcorrencia}>
                                            Ocorrência
                                        </Text>
                                    </TouchableOpacity>

                                    <TouchableOpacity
                                        style={styles.botaoEntregar}
                                        onPress={() => {
                                            navigation.navigate("Comprovante")
                                        }}
                                    >
                                        <Text style={styles.textoAcao}>
                                            Cheguei - Entregar
                                        </Text>
                                    </TouchableOpacity>
                                </View>
                            </>
                        ) : null}
                    </View>
                </View>
            </Modal>

            <Footer active="Rota" />
        </View>
    );
}
