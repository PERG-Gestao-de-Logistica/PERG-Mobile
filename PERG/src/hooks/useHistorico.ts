import { useCallback, useEffect, useState } from 'react';
import { Alert } from 'react-native';
import { historicoService } from '../services/historicoService';
import { rotaService } from '../services/rotaService';
import { KpisJornada } from '../@types/historico';
import { DiaEntrega } from '../components/GraficoSemanal/GraficoSemanal';

const DIAS_SEMANA_LABELS = ['S', 'T', 'Q', 'Q', 'S', 'S']; 

export function useHistorico() {
    const [saldo, setSaldo] = useState<number>(0);
    const [kpis, setKpis] = useState<KpisJornada>({
        entregasHoje: 0,
        taxaSucesso: 0,
        kmRodados: 0,
    });
    const [semana, setSemana] = useState<DiaEntrega[]>([
        { dia: 'S', entregas: 0, atual: false },
        { dia: 'T', entregas: 0, atual: false },
        { dia: 'Q', entregas: 0, atual: false },
        { dia: 'Q', entregas: 0, atual: false },
        { dia: 'S', entregas: 0, atual: false },
        { dia: 'S', entregas: 0, atual: false },
    ]);

    const [carregando, setCarregando] = useState(true);
    const [processandoSaque, setProcessandoSaque] = useState(false);

    const [chavePix, setChavePix] = useState('');
    const [valorSaqueTexto, setValorSaqueTexto] = useState('');

    const carregarDados = useCallback(async () => {
        try {
            setCarregando(true);
            const [carteira, rotas] = await Promise.all([
                historicoService.obterCarteira(),
                rotaService.listarMinhasRotas(),
            ]);

            setSaldo(carteira.saldo ?? 0);

            const hoje = new Date();
            const diaSemanaHoje = hoje.getDay(); 

            const diffSegunda = diaSemanaHoje === 0 ? -6 : 1 - diaSemanaHoje;
            const inicioSemana = new Date(hoje);
            inicioSemana.setDate(hoje.getDate() + diffSegunda);
            inicioSemana.setHours(0, 0, 0, 0);

            const contagemDias = [0, 0, 0, 0, 0, 0];
            let entregasHoje = 0;
            let tentativasHoje = 0;
            let distanciaHojeMetros = 0;

            for (const rota of rotas) {
                const dataRefStr = rota.coletaPrevistaEm || rota.paradas?.[0]?.chegadaPrevista;
                const dataRef = dataRefStr ? new Date(dataRefStr) : null;
                const ehHoje =
                    dataRef != null &&
                    dataRef.getDate() === hoje.getDate() &&
                    dataRef.getMonth() === hoje.getMonth() &&
                    dataRef.getFullYear() === hoje.getFullYear();

                if (ehHoje && rota.distanciaPrevistaM) {
                    distanciaHojeMetros += rota.distanciaPrevistaM;
                }

                for (const parada of rota.paradas || []) {
                    const statusNum = Number(parada.status);
                    const statusStr = String(parada.status).toLowerCase();
                    const entregue = statusNum === 3 || statusStr.includes('entregue');
                    const finalizada =
                        entregue || statusNum === 4 || statusStr.includes('ocorrencia');

                    if (ehHoje) {
                        if (entregue) entregasHoje++;
                        if (finalizada) tentativasHoje++;
                    }

                    if (entregue && dataRef && dataRef >= inicioSemana) {
                        const idx = dataRef.getDay() - 1; // Seg=0 ... Sáb=5
                        if (idx >= 0 && idx < 6) {
                            contagemDias[idx]++;
                        }
                    }
                }
            }

            const taxaSucesso =
                tentativasHoje > 0 ? Math.round((entregasHoje / tentativasHoje) * 100) : 100;

            setKpis({
                entregasHoje,
                taxaSucesso,
                kmRodados: Math.round(distanciaHojeMetros / 1000),
            });

            setSemana(
                DIAS_SEMANA_LABELS.map((letra, index) => ({
                    dia: letra,
                    entregas: contagemDias[index],
                    atual: index === diaSemanaHoje - 1,
                }))
            );
        } catch (error: any) {
            const msg =
                error.response?.data?.mensagem ||
                error.message ||
                'Não foi possível carregar os dados da carteira.';
            Alert.alert('Atenção', msg);
        } finally {
            setCarregando(false);
        }
    }, []);

    useEffect(() => {
        carregarDados();
    }, [carregarDados]);

    async function handleConfirmarSaque(): Promise<boolean> {
        const valorNumerico = parseFloat(valorSaqueTexto.replace(',', '.'));

        if (!chavePix.trim()) {
            Alert.alert('Atenção', 'Informe sua chave Pix.');
            return false;
        }

        if (isNaN(valorNumerico) || valorNumerico <= 0) {
            Alert.alert('Atenção', 'Informe um valor válido para saque.');
            return false;
        }

        if (valorNumerico > saldo) {
            Alert.alert('Saldo insuficiente', 'O valor solicitado é maior que o saldo disponível.');
            return false;
        }

        try {
            setProcessandoSaque(true);

            await historicoService.atualizarChavePix({ chavePix: chavePix.trim() });
            const res = await historicoService.solicitarSaque({
                valor: valorNumerico,
                chavePix: chavePix.trim(),
            });

            Alert.alert('Sucesso', res.mensagem);
            setValorSaqueTexto('');
            await carregarDados();
            return true;
        } catch (error: any) {
            const msg =
                error.response?.data?.mensagem ||
                error.message ||
                'Não foi possível concluir a solicitação de saque.';
            Alert.alert('Atenção', msg);
            return false;
        } finally {
            setProcessandoSaque(false);
        }
    }

    return {
        saldo,
        kpis,
        semana,
        carregando,
        processandoSaque,
        chavePix,
        setChavePix,
        valorSaqueTexto,
        setValorSaqueTexto,
        handleConfirmarSaque,
        recarregar: carregarDados,
    };
}