import { Image, Text, TouchableOpacity, View } from "react-native";
import { Colors, Font, baseBtn } from "../../constants/theme";
import { styles } from "./login";
import { SafeAreaView } from "react-native-safe-area-context";
import { useFonts } from "expo-font";


export default function Login() {
  return (
    <SafeAreaView>
      <Image source={require("../../../assets/imgs/imgLogin.png")} style={{ width: 430, height: 550 }} />
      <View style={styles.areaLogin}>
        <TouchableOpacity style={styles.btn}>
          <Text style={styles.textoBotao}>
            Entrar
          </Text>
        </TouchableOpacity>
        <View style={styles.esqueciCadastro}>
          <TouchableOpacity>
            <Text style={styles.textoBotao2}>
              Esqueci a senha
            </Text>
          </TouchableOpacity>
          <TouchableOpacity>
            <Text style={styles.textoBotao2}>
              Cadastre-se
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>

  );
}