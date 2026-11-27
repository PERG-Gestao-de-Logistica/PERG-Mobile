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
    console.log("ENDERECO:", api.defaults.baseURL);
    try {
      const resposta = await api.post("/app/entregadores/login", { login, senha });

      console.log(resposta.data);

      const chaveToken = process.env.EXPO_PUBLIC_TOKEN_KEY || "ChaveToken";
      await AsyncStorage.setItem(chaveToken, resposta.data.token);

      navigation.navigate('Home');
      
    } catch (erro: any) {
      
      console.log("STATUS:", erro.response?.status);
      console.log("RESPOSTA:", erro.response?.data);
      console.log("MENSAGEM:", erro.message);

      if (!erro.response) {
        
        Alert.alert("Sem conexão", "Não foi possível falar com o servidor.");
      } else {
        Alert.alert("Erro", "Login ou senha inválidos.");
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
              <TextInput style={baseImput} placeholder="Digite seu e-mail" value={login} onChangeText={setLogin} autoCapitalize="none" />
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

