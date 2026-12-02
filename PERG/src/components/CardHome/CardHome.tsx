import { useState } from "react";
import { View, Text, Image, TouchableOpacity, Modal, Pressable, ScrollView } from "react-native";
import { styles } from "./CardHome.styles";
import { useNavigation } from '@react-navigation/native';
import { LerRotaAppDto } from "../../@types/execucao";

interface CardHomeProps {
    rota: LerRotaAppDto;
    iniciando?: boolean;
    onIniciarRota: (id: string) => Promise<LerRotaAppDto | null>;
}

export default function CardHome({ rota, iniciando = false, onIniciarRota }: CardHomeProps) {
    const [modalVisivel, setModalVisivel] = useState(false);
    const navigation = useNavigation<any>();

    const qtdParadas = rota.paradas?.length ?? 0;

    const paradasOrdenadas = [...(rota.paradas || [])].sort((a, b) => a.sequencia - b.sequencia);
    const ultimaParada = paradasOrdenadas.length > 0
        ? paradasOrdenadas[paradasOrdenadas.length - 1]
        : null;

    const distanciaFormatada = rota.distanciaPrevistaM != null
        ? `${(rota.distanciaPrevistaM / 1000).toFixed(0)} km`
        : '-- km';

    function formatarDuracao(segundos: number | null): string {
        if (!segundos) return '--';
        const horas = Math.floor(segundos / 3600);
        const minutos = Math.floor((segundos % 3600) / 60);
        return horas > 0 ? `${horas}h${minutos > 0 ? minutos : ''}` : `${minutos} min`;
    }

    function formatarHorario(dataIso: string | null): string {
        if (!dataIso) return '--:--';
        const data = new Date(dataIso);
        if (isNaN(data.getTime())) return '--:--';
        return data.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
    }

    const horarioColeta = formatarHorario(rota.coletaPrevistaEm);

    const statusLower = (rota as any)?.status?.toString().toLowerCase() ?? '';
    const jaIniciada =
        statusLower === 'emandamento' ||
        statusLower === 'em_andamento' ||
        statusLower === 'iniciada' ||
        statusLower === 'emtransito' ||
        statusLower === 'em_transito';

    async function handleIniciarEntrega() {
        if (jaIniciada) {
            setModalVisivel(false);
            navigation.navigate('Rota', { rotaId: rota.id, rota });
            return;
        }

        const rotaAtualizada = await onIniciarRota(rota.id);
        setModalVisivel(false);
        navigation.navigate('Rota', {
            rotaId: rotaAtualizada?.id ?? rota.id,
            rota: rotaAtualizada ?? rota,
        });
    }

    return (
        <View style={styles.card}>
            <View style={styles.cardTexto}>
                <View style={styles.loja}>
                    <Text style={styles.nomeLoja}>{rota.nomeLoja}</Text>
                </View>
                <View style={styles.tituloCard}>
                    <Text style={styles.textoTitulo}>
                        {qtdParadas} {qtdParadas === 1 ? 'parada' : 'paradas'}  •  {rota.codigo}
                    </Text>
                </View>
                <View style={styles.subTituloCard}>
                    <Text style={styles.textoSubTitulo}>Coleta prevista às {horarioColeta}</Text>
                </View>
            </View>

            <TouchableOpacity
                style={styles.botaoPlay}
                onPress={() => setModalVisivel(true)}
                accessibilityRole="button"
                accessibilityLabel="Abrir detalhes do percurso"
            >
                <Image style={styles.iconePlay} source={require('../../../assets/imgs/iconePlay.png')} />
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
                                <Text style={styles.codigoRota} numberOfLines={1}>
                                    {rota.codigo}
                                </Text>
                                <Image
                                    style={styles.iconePinMapa}
                                    source={require('../../../assets/imgs/iconePinMapa.png')}
                                />
                            </View>

                            <TouchableOpacity
                                style={styles.botaoFechar}
                                onPress={() => setModalVisivel(false)}
                                activeOpacity={0.7}
                                accessibilityRole="button"
                                accessibilityLabel="Fechar modal"
                            >
                                <Image
                                    style={styles.iconeFechar}
                                    source={require('../../../assets/imgs/iconeX.png')}
                                />
                            </TouchableOpacity>
                        </View>

                        <ScrollView
                            style={styles.scrollConteudo}
                            contentContainerStyle={styles.scrollConteudoContainer}
                            showsVerticalScrollIndicator={false}
                            bounces={false}
                        >
                            <View style={styles.endereco}>
                                <Text style={styles.rotulo}>Retirada</Text>
                                <Text style={styles.enderecoTexto}>
                                    {rota.enderecoColeta || 'Endereço da loja'}
                                </Text>
                            </View>

                            <View style={styles.endereco}>
                                <Text style={styles.rotulo}>Destino final</Text>
                                <Text style={styles.enderecoTexto}>
                                    {ultimaParada?.endereco ?? 'Sem paradas cadastradas'}
                                </Text>
                            </View>

                            <View style={styles.informacoesEntrega}>
                                <View style={styles.infoItem}>
                                    <Text style={styles.infoValor}>{distanciaFormatada}</Text>
                                    <Text style={styles.infoLegenda}>percurso</Text>
                                </View>

                                <View style={styles.infoItem}>
                                    <Text style={styles.infoValor}>{formatarDuracao(rota.duracaoPrevistaS)}</Text>
                                    <Text style={styles.infoLegenda}>estimado</Text>
                                </View>

                                <View style={styles.infoItem}>
                                    <Text style={styles.infoValor}>{horarioColeta}</Text>
                                    <Text style={styles.infoLegenda}>coleta</Text>
                                </View>
                            </View>
                        </ScrollView>

                        <View style={styles.rodapeModal}>
                            <TouchableOpacity
                                style={[styles.botaoIniciar, iniciando && { opacity: 0.6 }]}
                                activeOpacity={0.8}
                                disabled={iniciando}
                                onPress={handleIniciarEntrega}
                            >
                                <Text style={styles.textoBotao}>
                                    {iniciando
                                        ? 'Iniciando...'
                                        : jaIniciada
                                        ? 'Continuar entrega'
                                        : 'Iniciar entrega'}
                                </Text>

                                <Image
                                    style={styles.iconePlay}
                                    source={require('../../../assets/imgs/iconePlay.png')}
                                />
                            </TouchableOpacity>
                        </View>
                    </Pressable>
                </Pressable>
            </Modal>
        </View>
    );
}