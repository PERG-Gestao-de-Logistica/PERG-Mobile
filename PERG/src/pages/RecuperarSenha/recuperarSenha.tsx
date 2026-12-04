import { useEffect, useState } from "react";
import { Alert, BackHandler, Text, TextInput, TouchableOpacity, View } from "react-native";
import { baseEtapas, baseImput } from "../../constants/theme";
import Etapas from "../../components/Etapas/etapas";
import Codigo from "../../components/Codigo/codigo";
import { useNavigation } from "@react-navigation/native";
import { styles } from "./recuperarSenha.styles";
import { recuperacaoSenhaService } from "../../services/recuperacaoSenhaService";

const TAMANHO_CODIGO = 6;
const TAMANHO_MINIMO_SENHA = 8;

function mensagemDeErro(erro: any) {
    if (!erro?.response) {
        return "Não foi possível falar com o servidor. Verifique sua conexão.";
    }

    return erro.response?.data?.mensagem ?? "Não foi possível concluir. Tente novamente.";
}

export default function RecuperarSenha() {

    const navigation = useNavigation<any>();

    const [etapa, setEtapa] = useState(1);
    const [login, setLogin] = useState("");
    const [codigo, setCodigo] = useState("");
    const [senha, setSenha] = useState("");
    const [confirmacao, setConfirmacao] = useState("");
    const [enviando, setEnviando] = useState(false);

    function voltar() {
        if (etapa > 1) {
            setEtapa(etapa - 1);
        } else {
            navigation.goBack();
        }
    }

    useEffect(() => {
        const sub = BackHandler.addEventListener("hardwareBackPress", () => {
            if (etapa > 1) {
                setEtapa(etapa - 1);
                return true;
            }
            return false;
        });
        return () => sub.remove();
    }, [etapa]);

    async function solicitarCodigo() {
        const loginNumerico = login.trim().replace(/\D/g, "");

        if (loginNumerico.length < 10) {
            Alert.alert("Dados inválidos", "Digite seu CPF ou celular.");
            return;
        }

        try {
            setEnviando(true);
            await recuperacaoSenhaService.solicitarCodigo(loginNumerico);
            setLogin(loginNumerico);

            if (etapa === 1) {
                setCodigo("");
                setEtapa(2);
            } else {
                Alert.alert("Código enviado", "Se houver cadastro, enviamos um novo código para o e-mail cadastrado.");
            }
        } catch (erro: any) {
            Alert.alert("Erro", mensagemDeErro(erro));
        } finally {
            setEnviando(false);
        }
    }

    function confirmarCodigo() {
        if (codigo.length !== TAMANHO_CODIGO) {
            Alert.alert("Código incompleto", `Digite os ${TAMANHO_CODIGO} números do código.`);
            return;
        }

        setEtapa(3);
    }

    async function redefinirSenha() {
        if (senha.length < TAMANHO_MINIMO_SENHA) {
            Alert.alert("Senha inválida", `A senha precisa ter no mínimo ${TAMANHO_MINIMO_SENHA} caracteres.`);
            return;
        }

        if (senha !== confirmacao) {
            Alert.alert("Senhas diferentes", "A confirmação precisa ser igual à nova senha.");
            return;
        }

        try {
            setEnviando(true);
            const { mensagem } = await recuperacaoSenhaService.redefinirSenha(login, codigo, senha);

            Alert.alert("Senha redefinida", mensagem, [
                { text: "Entrar", onPress: () => navigation.navigate("Login") },
            ]);
        } catch (erro: any) {
            Alert.alert("Erro", mensagemDeErro(erro));
        } finally {
            setEnviando(false);
        }
    }

    return (
        <View style={baseEtapas}>

            <Etapas total={3} atual={etapa} />

            {etapa === 1 && (
                <View>
                    <Text style={styles.titulo}>Recupere sua senha</Text>
                    <Text style={styles.instrucao}>Digite seu CPF ou celular. Enviaremos um código para o e-mail cadastrado.</Text>
                    <TextInput
                        style={baseImput}
                        placeholder="Digite seu CPF ou celular"
                        value={login}
                        onChangeText={setLogin}
                        keyboardType="number-pad"
                        autoCapitalize="none"
                    />
                </View>
            )}

            {etapa === 2 && (
                <View style={styles.confirmarCodigo}>
                    <Text style={styles.titulo}>Confirme o código</Text>
                    <Text style={styles.instrucao2}>Enviamos um código de {TAMANHO_CODIGO} dígitos para o e-mail cadastrado. Ele vale por 15 minutos.</Text>
                    <View style={styles.confirmarCodigo2}>
                        <Codigo valor={codigo} aoMudar={setCodigo} tamanho={TAMANHO_CODIGO} />
                    </View>
                    <TouchableOpacity style={styles.botaoPequeno} onPress={solicitarCodigo} disabled={enviando} hitSlop={12}>
                        <Text style={styles.textoReenviar}>{enviando ? "Enviando..." : "Reenviar código"}</Text>
                    </TouchableOpacity>
                </View>
            )}

            {etapa === 3 && (
                <View>
                    <Text style={styles.titulo}>Insira sua nova senha</Text>
                    <View style={styles.imputSenhas}>
                        <TextInput
                            style={baseImput}
                            placeholder="Digite sua nova senha"
                            value={senha}
                            onChangeText={setSenha}
                            secureTextEntry
                        />
                        <TextInput
                            style={baseImput}
                            placeholder="Confirme a senha"
                            value={confirmacao}
                            onChangeText={setConfirmacao}
                            secureTextEntry
                        />
                        <Text style={styles.instrucao2}>{`A senha precisa ter no mínimo ${TAMANHO_MINIMO_SENHA} caracteres.`}</Text>
                    </View>
                </View>
            )}

            <View style={styles.areaBaixo}>
                {etapa === 1 && (
                    <TouchableOpacity style={styles.btn} onPress={solicitarCodigo} disabled={enviando}>
                        <Text style={styles.textoBotao}>{enviando ? "Enviando..." : "Continuar"}</Text>
                    </TouchableOpacity>
                )}
                {etapa === 2 && (
                    <TouchableOpacity style={styles.btn} onPress={confirmarCodigo}>
                        <Text style={styles.textoBotao}>Continuar</Text>
                    </TouchableOpacity>
                )}
                {etapa === 3 && (
                    <TouchableOpacity style={styles.btn} onPress={redefinirSenha} disabled={enviando}>
                        <Text style={styles.textoBotao}>{enviando ? "Salvando..." : "Continuar"}</Text>
                    </TouchableOpacity>
                )}

                <TouchableOpacity style={styles.botaoPequeno} onPress={voltar} hitSlop={12}>
                    <Text style={styles.textoVoltar}>Voltar</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}
