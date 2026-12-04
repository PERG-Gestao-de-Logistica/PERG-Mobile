import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ActivityIndicator, Alert, Image, Linking, Modal, Platform, Pressable, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import MapView, { Marker, Polyline } from 'react-native-maps';
import { useNavigation, useRoute } from '@react-navigation/native';
import Footer from '../../components/Footer/Footer';
import { useRota } from '../../hooks/useRota';
import { LerParadaAppDto } from '../../@types/rota';
import { styles } from './rota.styles';
import { useRastreamentoGps } from '../../hooks/useRastreamentoGps';

function decodificarPolyline(encoded?: string | null): { latitude: number; longitude: number }[] {
    if (!encoded) return [];
    const pontos: { latitude: number; longitude: number }[] = [];
    let index = 0;
    let lat = 0;
    let lng = 0;

    while (index < encoded.length) {
        let b: number;
        let shift = 0;
        let result = 0;
        do {
            b = encoded.charCodeAt(index++) - 63;
            result |= (b & 0x1f) << shift;
            shift += 5;
        } while (b >= 0x20);
        const dlat = (result & 1) !== 0 ? ~(result >> 1) : result >> 1;
        lat += dlat;

        shift = 0;
        result = 0;
        do {
            b = encoded.charCodeAt(index++) - 63;
            result |= (b & 0x1f) << shift;
            shift += 5;
        } while (b >= 0x20);
        const dlng = (result & 1) !== 0 ? ~(result >> 1) : result >> 1;
        lng += dlng;

        pontos.push({
            latitude: lat / 1e5,
            longitude: lng / 1e5,
        });
    }
    return pontos;
}

export default function Rota() {
    const navigation = useNavigation<any>();
    const route = useRoute<any>();
    const rotaIdParam = route.params?.rotaId;

    const mapRef = useRef<MapView | null>(null);

    const {
        rota,
        paradas,
        paradaSelecionada,
        setParadaSelecionada,
        carregando,
        processando,
        handleIniciarRota,
    } = useRota(rotaIdParam);

    const rotaIniciada = useMemo(() => {
        const status = (rota as any)?.status?.toString().toLowerCase() ?? '';
        return (
            status === 'emandamento' ||
            status === 'em_andamento' ||
            status === 'iniciada' ||
            status === 'emtransito' ||
            status === 'em_transito'
        );
    }, [rota]);

    useRastreamentoGps({
        ativo: !!rota && rotaIniciada,
        intervaloEnvioMs: 15000,
    });

    const [modal, setModal] = useState<'rotas' | 'detalhes' | null>(null);

    function abrirDetalhes(parada: LerParadaAppDto) {
        setParadaSelecionada(parada);
        setModal('detalhes');
    }

    function formatarEndereco(p: any) {
        const origem = p?.pedido ?? p ?? {};
        const rua = [origem.logradouro, origem.numero].filter(Boolean).join(', ');
        const montado = [rua, origem.bairro].filter(Boolean).join(' - ');

        return (
            montado ||
            p?.endereco ||
            p?.enderecoCompleto ||
            origem?.endereco ||
            'Endereço não informado'
        );
    }

    function formatarEnderecoCompleto(p: any) {
        const origem = p?.pedido ?? p ?? {};
        const montado = [
            origem.logradouro,
            origem.numero,
            origem.bairro,
            origem.cidade,
            origem.uf,
        ]
            .filter(Boolean)
            .join(', ');

        return (
            montado ||
            p?.enderecoCompleto ||
            p?.endereco ||
            origem?.endereco ||
            ''
        );
    }

    function formatarHorario(dataIso?: string | null) {
        if (!dataIso) return '--:--';
        const data = new Date(dataIso);
        if (isNaN(data.getTime())) return '--:--';
        return data.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
    }

    async function abrirNoAppGps(parada: LerParadaAppDto, appEscolhido?: 'waze' | 'maps') {
        const temCoords = parada.latitude != null && parada.longitude != null;
        const lat = Number(parada.latitude);
        const lng = Number(parada.longitude);
        const enderecoQuery = encodeURIComponent(formatarEnderecoCompleto(parada));

        const wazeUrl = temCoords
            ? `https://waze.com/ul?ll=${lat},${lng}&navigate=yes`
            : `https://waze.com/ul?q=${enderecoQuery}&navigate=yes`;

        const mapsUrl = temCoords
            ? Platform.select({
                ios: `maps://app?daddr=${lat},${lng}`,
                android: `google.navigation:q=${lat},${lng}`,
            })!
            : `https://www.google.com/maps/dir/?api=1&destination=${enderecoQuery}`;

        try {
            if (appEscolhido === 'waze') {
                const instalado = await Linking.canOpenURL(wazeUrl);
                if (!instalado) {
                    Alert.alert('Waze não encontrado', 'Abrindo no Google Maps...');
                    await Linking.openURL(
                        `https://www.google.com/maps/dir/?api=1&destination=${temCoords ? `${lat},${lng}` : enderecoQuery
                        }`
                    );
                    return;
                }
                await Linking.openURL(wazeUrl);
                return;
            }

            if (appEscolhido === 'maps') {
                await Linking.openURL(mapsUrl);
                return;
            }

            Alert.alert('Iniciar navegação', `Destino: ${formatarEndereco(parada)}`, [
                { text: 'Cancelar', style: 'cancel' },
                { text: 'Google Maps', onPress: () => abrirNoAppGps(parada, 'maps') },
                { text: 'Waze', onPress: () => abrirNoAppGps(parada, 'waze') },
            ]);
        } catch {
            await Linking.openURL(
                `https://www.google.com/maps/dir/?api=1&destination=${temCoords ? `${lat},${lng}` : enderecoQuery
                }`
            );
        }
    }

    const paradasComCoordenadas = useMemo(
        () => paradas.filter((p) => p.latitude != null && p.longitude != null),
        [paradas]
    );

    const proximaParadaPendente = useMemo(
        () =>
            paradas.find(
                (p) =>
                    p.status !== 'Entregue' &&
                    p.status !== 'Concluida' &&
                    p.status !== 'Ocorrencia'
            ) ?? paradas[0],
        [paradas]
    );

    const coordenadasTrajeto = useMemo(() => {
        const pontosApi = decodificarPolyline((rota as any)?.trajeto);
        if (pontosApi.length > 1) return pontosApi;

        return paradasComCoordenadas.map((p) => ({
            latitude: Number(p.latitude),
            longitude: Number(p.longitude),
        }));
    }, [rota, paradasComCoordenadas]);

    function enquadrarRotaNoMapa() {
        if (!mapRef.current || coordenadasTrajeto.length === 0) return;

        if (coordenadasTrajeto.length === 1) {
            mapRef.current.animateToRegion(
                {
                    latitude: coordenadasTrajeto[0].latitude,
                    longitude: coordenadasTrajeto[0].longitude,
                    latitudeDelta: 0.012,
                    longitudeDelta: 0.012,
                },
                500
            );
            return;
        }

        mapRef.current.fitToCoordinates(coordenadasTrajeto, {
            edgePadding: { top: 110, right: 60, bottom: 180, left: 60 },
            animated: true,
        });
    }

    useEffect(() => {
        const timer = setTimeout(enquadrarRotaNoMapa, 300);
        return () => clearTimeout(timer);
    }, [coordenadasTrajeto]);

    const regiaoInicial =
        paradasComCoordenadas.length > 0
            ? {
                latitude: Number(paradasComCoordenadas[0].latitude),
                longitude: Number(paradasComCoordenadas[0].longitude),
                latitudeDelta: 0.025,
                longitudeDelta: 0.025,
            }
            : {
                latitude: -23.622,
                longitude: -46.550,
                latitudeDelta: 0.035,
                longitudeDelta: 0.035,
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
            <MapView
                ref={mapRef}
                style={styles.mapa}
                initialRegion={regiaoInicial}
                showsUserLocation={true}
                showsMyLocationButton={false}
            >
                {coordenadasTrajeto.length > 1 && (
                    <Polyline
                        coordinates={coordenadasTrajeto}
                        strokeColor="#03BFB5"
                        strokeWidth={4}
                    />
                )}

                {paradasComCoordenadas.map((parada) => {
                    const concluida =
                        parada.status === 'Entregue' || parada.status === 'Concluida';

                    return (
                        <Marker
                            key={parada.id}
                            coordinate={{
                                latitude: Number(parada.latitude),
                                longitude: Number(parada.longitude),
                            }}
                            title={`${parada.sequencia}. ${parada.clienteNome}`}
                            description={formatarEndereco(parada)}
                            onPress={() => abrirDetalhes(parada)}
                        >
                            <View
                                style={[
                                    styles.marcador,
                                    concluida && { backgroundColor: '#9CA3AF' },
                                ]}
                            >
                                <Text style={styles.numeroMarcador}>{parada.sequencia}</Text>
                            </View>
                        </Marker>
                    );
                })}
            </MapView>

            {paradasComCoordenadas.length > 0 && (
                <TouchableOpacity
                    onPress={enquadrarRotaNoMapa}
                    style={{
                        position: 'absolute',
                        top: 56,
                        right: 16,
                        backgroundColor: '#FFFFFF',
                        paddingHorizontal: 14,
                        paddingVertical: 10,
                        borderRadius: 24,
                        elevation: 4,
                        shadowColor: '#000',
                        shadowOpacity: 0.15,
                        shadowRadius: 4,
                    }}
                >
                    <Text style={{ color: '#03BFB5', fontWeight: '700', fontSize: 13 }}>
                        Ver pontos
                    </Text>
                </TouchableOpacity>
            )}

            <TouchableOpacity
                style={styles.botaoRotas}
                onPress={() => setModal('rotas')}
            >
                <Text style={styles.textoBotaoRotas}>
                    ☷  Ver rotas ({paradas.length})
                </Text>
            </TouchableOpacity>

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
                                            {paradas.length}{' '}
                                            {paradas.length === 1 ? 'entrega' : 'entregas'}
                                            {rotaIniciada ? ' • Em andamento' : ''}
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

                                {!rotaIniciada && paradas.length > 0 && (
                                    <TouchableOpacity
                                        style={styles.botaoIniciar}
                                        disabled={processando}
                                        onPress={async () => {
                                            const iniciou = await handleIniciarRota();
                                            if (iniciou && proximaParadaPendente) {
                                                abrirDetalhes(proximaParadaPendente);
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

                                <TouchableOpacity
                                    onPress={() => abrirNoAppGps(paradaSelecionada)}
                                    style={styles.botaoDirecionar}
                                >
                                    <Text
                                        style={styles.textoDirecionar}
                                    >
                                        Navegar até o endereço (Waze / Maps)
                                    </Text>
                                </TouchableOpacity>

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