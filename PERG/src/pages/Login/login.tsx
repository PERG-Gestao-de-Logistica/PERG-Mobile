import { useEffect, useState } from "react";
import { Image, Keyboard, KeyboardAvoidingView, ScrollView, Text, TextInput, TouchableOpacity, View, } from "react-native";
import { baseContainer, baseImput } from "../../constants/theme";
import { styles } from "./login.styles";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { useNavigation } from "@react-navigation/native";

export default function Login() {

  const [tecladoAberto, setTecladoAberto] = useState(false);
  const navigation = useNavigation<any>();

  useEffect(() => {
    const abrir = Keyboard.addListener("keyboardDidShow", () => setTecladoAberto(true));
    const fechar = Keyboard.addListener("keyboardDidHide", () => setTecladoAberto(false));
    return () => {
      abrir.remove();
      fechar.remove();
    };
  }, []);

  const router = useRouter();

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
              <TextInput style={baseImput} placeholder="Digite seu e-mail" />
              <TextInput style={baseImput} placeholder="Digite sua senha" secureTextEntry />
              <TouchableOpacity
                style={styles.btn}
                onPress={() => navigation.navigate('Home')}
              >
                <Text style={styles.textoBotao}>Entrar</Text>
              </TouchableOpacity>
              <View style={styles.esqueciCadastro}>
                <TouchableOpacity onPress={() => router.push("/RecuperarSenha")}>
                  <Text style={styles.textoBotao2}>Esqueci a senha</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => router.push("/Cadastro")}>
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