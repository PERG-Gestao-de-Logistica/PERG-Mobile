import { Text, TouchableOpacity } from "react-native";
import { Colors, Font, baseBtn} from "../../constants/theme";
import { styles } from "./login";
import { SafeAreaView } from "react-native-safe-area-context";
import { useFonts } from "expo-font";


export default function Login() {

    // Carrega as fontes baixadas
      const [fontsLoaded] = useFonts({
          outfit_SemiBold: require("../../../assets/fonts/Outfit-SemiBold.ttf"),
          urbanist: require("../../../assets/fonts/Urbanist-Light.ttf")
      });
  
      // Aguarda o carregamento
      if (!fontsLoaded) {
          return null;
      }
  return (
    <SafeAreaView>

    <TouchableOpacity style={styles.btn}>
      <Text style={{ color: Colors.primario, fontFamily: Font.destaque }}>
        Entras
      </Text>
    </TouchableOpacity>

    <Text>Teste</Text>
    </SafeAreaView>
    
  );
}