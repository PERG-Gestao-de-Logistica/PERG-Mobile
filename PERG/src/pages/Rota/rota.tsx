// src/pages/Rota/rota.tsx
import React, { useState } from 'react';
import { ActivityIndicator, Image, Modal, Pressable, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import MapView, { Marker, Polyline } from 'react-native-maps';
import { useNavigation, useRoute } from '@react-navigation/native';
import Footer from '../../components/Footer/Footer';
import { useRota } from '../../hooks/useRota';
import { LerParadaAppDto } from '../../@types/rota';
import { styles } from './rota.styles';
// Dentro do export default function Rota()
import { useRastreamentoGps } from '../../hooks/useRastreamentoGps';

// ...

export default function Rota() {
    const navigation = useNavigation<any>();
    const route = useRoute<any>();
    const rotaIdParam = route.params?.rotaId;

    const {
        rota,
        paradas,
        paradaSelecionada,
        setParadaSelecionada,
        carregando,
        processando,
        handleIniciarRota,
    } = useRota(rotaIdParam);

    const { localizacaoAtual } = useRastreamentoGps({
        ativo: !!rota,
        intervaloEnvioMs: 15000,
    });

    const [modal, setModal] = useState<'rotas' | 'detalhes' | null>(null);

    function abrirDetalhes(parada: LerParadaAppDto) {
        setParadaSelecionada(parada);
        setModal('detalhes');
    }

    function formatarEndereco(p: LerParadaAppDto) {
        const rua = [p.logradouro, p.numero].filter(Boolean).join(', ');
        return [rua, p.bairro].filter(Boolean).join(' - ') || 'Endereço não informado';
    }

    function formatarHorario(dataIso?: string | null) {
        if (!dataIso) return '--:--';
        const data = new Date(dataIso);
        if (isNaN(data.getTime())) return '--:--';
        return data.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
    }

    const paradasComCoordenadas = paradas.filter(
        (p) => p.latitude != null && p.longitude != null
    );

    const regiaoInicial =
        paradasComCoordenadas.length > 0
            ? {
                latitude: Number(paradasComCoordenadas[0].latitude),
                longitude: Number(paradasComCoordenadas[0].longitude),
                latitudeDelta: 0.045,
                longitudeDelta: 0.045,
            }
            : {
                latitude: -23.622,
                longitude: -46.620,
                latitudeDelta: 0.045,
                longitudeDelta: 0.045,
            };

    if (carregando) {
        return (
            <View style={[styles.container, { justifyContent: 'center', alignItems: 'center' }]}>
                <ActivityIndicator size="large" color="#03BFB5" />
                <Text style={{ marginTop: 12 }}>Carregando rota...</Text>
                <Footer active="Rota" />
            </View>
        );
    }

    return (
        <View style={styles.container}>
            {/* Mapa */}
            <MapView
                style={styles.mapa}
                initialRegion={regiaoInicial}
                showsUserLocation={true}
                showsMyLocationButton={true}
            >
                {paradasComCoordenadas.length > 1 && (
                    <Polyline
                        coordinates={paradasComCoordenadas.map((p) => ({
                            latitude: Number(p.latitude),
                            longitude: Number(p.longitude),
                        }))}
                        strokeColor="#03BFB5"
                        strokeWidth={4}
                    />
                )}

                {paradasComCoordenadas.map((parada) => (
                    <Marker
                        key={parada.id}
                        coordinate={{
                            latitude: Number(parada.latitude),
                            longitude: Number(parada.longitude),
                        }}
                        title={parada.clienteNome}
                        description={formatarEndereco(parada)}
                        onPress={() => abrirDetalhes(parada)}
                    >
                        <View style={styles.marcador}>
                            <Text style={styles.numeroMarcador}>{parada.sequencia}</Text>
                        </View>
                    </Marker>
                ))}
            </MapView>

            <TouchableOpacity
                style={styles.botaoRotas}
                onPress={() => setModal('rotas')}
            >
                <Text style={styles.textoBotaoRotas}>
                    ☷  Ver rotas ({paradas.length})
                </Text>
            </TouchableOpacity>

            {/* Modal */}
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
                                            {rota ? `Rota ${rota.codigo}` : 'Rotas'}
                                        </Text>
                                        <Text style={styles.subtitulo}>
                                            {paradas.length} entregas
                                        </Text>
                                    </View>

                                    <TouchableOpacity onPress={() => setModal(null)}>
                                        <Image
                                            source={require('../../../assets/imgs/iconeX.png')}
                                            style={styles.fechar}
                                        />
                                    </TouchableOpacity>
                                </View>

                                <ScrollView
                                    showsVerticalScrollIndicator={false}
                                    contentContainerStyle={styles.lista}
                                >
                                    {paradas.map((parada) => (
                                        <TouchableOpacity
                                            key={parada.id}
                                            style={styles.itemRota}
                                            onPress={() => abrirDetalhes(parada)}
                                        >
                                            <View style={styles.numeroRota}>
                                                <Text style={styles.numeroTexto}>
                                                    {parada.sequencia}
                                                </Text>
                                            </View>

                                            <View style={styles.infoRota}>
                                                <Text
                                                    style={styles.nomeCliente}
                                                    numberOfLines={1}
                                                >
                                                    {parada.clienteNome}
                                                </Text>

                                                <Text
                                                    style={styles.endereco}
                                                    numberOfLines={1}
                                                >
                                                    {formatarEndereco(parada)}
                                                </Text>
                                            </View>

                                            <View style={styles.tempo}>
                                                <Text style={styles.tempoTexto}>
                                                    {formatarHorario(parada.chegadaPrevista)}
                                                </Text>
                                            </View>
                                        </TouchableOpacity>
                                    ))}
                                </ScrollView>

                                {paradas.length > 0 && (
                                    <TouchableOpacity
                                        style={styles.botaoIniciar}
                                        disabled={processando}
                                        onPress={async () => {
                                            const iniciou = await handleIniciarRota();
                                            if (iniciou) {
                                                abrirDetalhes(paradas[0]);
                                            }
                                        }}
                                    >
                                        <Image
                                            source={require('../../../assets/imgs/iconeCaminhaoAndando.png')}
                                        />
                                        <Text style={styles.textoBotao}>
                                            {processando ? 'Iniciando...' : 'Iniciar rota'}
                                        </Text>
                                    </TouchableOpacity>
                                )}
                            </>
                        ) : modal === 'detalhes' && paradaSelecionada ? (
                            <>
                                <View style={styles.cabecalhoDetalhes}>
                                    <Text style={styles.subtitulo}>
                                        Parada {paradaSelecionada.sequencia} de{' '}
                                        {paradas.length} - Pedido #{paradaSelecionada.numeroPedido}
                                    </Text>

                                    <TouchableOpacity onPress={() => setModal(null)}>
                                        <Image
                                            source={require('../../../assets/imgs/iconeX.png')}
                                            style={styles.fechar}
                                        />
                                    </TouchableOpacity>
                                </View>

                                <Text style={styles.tituloDetalhes}>
                                    {paradaSelecionada.clienteNome}
                                </Text>

                                <Text style={styles.enderecoDetalhes}>
                                    {formatarEndereco(paradaSelecionada)}
                                </Text>

                                <View style={styles.etiqueta}>
                                    <Text style={styles.textoEtiqueta}>
                                        {paradaSelecionada.volumes}{' '}
                                        {paradaSelecionada.volumes === 1 ? 'volume' : 'volumes'}
                                    </Text>
                                </View>

                                <View style={styles.observacao}>
                                    <Image
                                        source={require('../../../assets/imgs/iconePortaria.png')}
                                        style={styles.iconeObservacao}
                                    />

                                    <Text style={styles.textoObservacao}>
                                        {paradaSelecionada.observacao ||
                                            'Confirmar o recebimento com o cliente.'}
                                    </Text>
                                </View>

                                <View style={styles.acoes}>
                                    <TouchableOpacity
                                        style={styles.botaoOcorrencia}
                                        onPress={() => {
                                            setModal(null);
                                            navigation.navigate('Ocorrencia', {
                                                paradaId: paradaSelecionada.id,
                                                pedidoNumero: paradaSelecionada.numeroPedido,
                                            });
                                        }}
                                    >
                                        <Text style={styles.textoOcorrencia}>
                                            Ocorrência
                                        </Text>
                                    </TouchableOpacity>

                                    <TouchableOpacity
                                        style={styles.botaoEntregar}
                                        onPress={() => {
                                            setModal(null);
                                            navigation.navigate('Comprovante', {
                                                paradaId: paradaSelecionada.id,
                                                pedidoNumero: paradaSelecionada.numeroPedido,
                                                clienteNome: paradaSelecionada.clienteNome,
                                            });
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