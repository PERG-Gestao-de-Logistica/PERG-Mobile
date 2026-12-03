import { useEffect, useState } from "react";
import { Alert, Image, Keyboard, KeyboardAvoidingView, ScrollView, Text, TextInput, TouchableOpacity, View, } from "react-native";
import { baseContainer, baseImput } from "../../constants/theme";
import { styles } from "./login.styles";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { api } from "../../services/api";

export default function Login() {

  const [tecladoAberto, setTecladoAberto] = useState(false);
  const navigation = useNavigation<any>();
  const [login, setLogin] = useState("");
  const [senha, setSenha] = useState("");

  async function entrar() {
    const loginNumerico = login.trim().replace(/\D/g, "");

    if (!loginNumerico) {
      Alert.alert("Dados inválidos", "Digite seu CPF ou celular.");
      return;
    }

    const chaveToken = process.env.EXPO_PUBLIC_TOKEN_KEY || "ChaveToken";
    let tokenSalvo = false;

    try {
      const resposta = await api.post("/app/entregadores/login", {
        login: loginNumerico,
        senha,
      });

      await AsyncStorage.setItem(chaveToken, resposta.data.token);
      tokenSalvo = true;

      // Contas em análise/suspensas logam, mas a API bloqueia as rotas da Home (401).
      // Por isso conferimos o status antes de navegar.
      const { data: perfil } = await api.get("/app/entregadores/eu");
      const status = String(perfil?.status ?? "");

      if (status === "Ativo" || status === "2") {
        navigation.navigate("Home");
        return;
      }

      await AsyncStorage.removeItem(chaveToken);
      tokenSalvo = false;

      if (status === "EmAnalise" || status === "1") {
        Alert.alert(
          "Cadastro em análise",
          "Seu cadastro ainda está em análise. Assim que for aprovado, faça login novamente para acessar o app."
        );
      } else {
        Alert.alert("Acesso desativado", "Sua conta não está ativa. Fale com o suporte.");
      }
    } catch (erro: any) {
      if (tokenSalvo) {
        await AsyncStorage.removeItem(chaveToken);
      }

      if (!erro.response) {
        Alert.alert("Sem conexão", "Não foi possível falar com o servidor.");
      } else {
        Alert.alert("Erro", erro.response?.data?.mensagem ?? "Login ou senha inválidos.");
      }
    }
  }

  useEffect(() => {
    const abrir = Keyboard.addListener("keyboardDidShow", () => setTecladoAberto(true));
    const fechar = Keyboard.addListener("keyboardDidHide", () => setTecladoAberto(false));
    return () => {
      abrir.remove();
      fechar.remove();
    };
  }, []);

  return (

    <KeyboardAvoidingView style={baseContainer} behavior="padding">
      <ScrollView style={baseContainer} contentContainerStyle={{ flexGrow: 1, justifyContent: "center" }} keyboardShouldPersistTaps="handled">
        <View style={baseContainer}>
          <SafeAreaView>
            <View style={styles.imagens}>
              <Image source={require("../../../assets/imgs/logoCinza.png")} style={styles.imgLogin1} />
              {!tecladoAberto && (
                <Image source={require("../../../assets/imgs/mulherLogin.png")} style={styles.imgLogin2} />
              )}
            </View>
            <View style={styles.areaLogin}>
              <TextInput style={baseImput} placeholder="Digite seu CPF" value={login} onChangeText={setLogin} autoCapitalize="none" />
              <TextInput style={baseImput} placeholder="Digite sua senha" value={senha} onChangeText={setSenha} secureTextEntry />
              <TouchableOpacity
                style={styles.btn}
                onPress={entrar}
              >
                <Text style={styles.textoBotao}>Entrar</Text>
              </TouchableOpacity>
              <View style={styles.esqueciCadastro}>
                <TouchableOpacity onPress={() => navigation.navigate('RecuperarSenha')}>
                  <Text style={styles.textoBotao2}>Esqueci a senha</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => navigation.navigate('Cadastro')}>
                  <Text style={styles.textoBotao2}>Cadastre-se</Text>
                </TouchableOpacity>
              </View>
            </View>
          </SafeAreaView>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

