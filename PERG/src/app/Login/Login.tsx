import { Text, TouchableOpacity } from "react-native";
import { Colors, Font, baseBtn } from "../../constants/theme";

export default function Page() {
  return (
    <TouchableOpacity style={baseBtn}>
      <Text>
        Esqueci minha senha
      </Text>
    </TouchableOpacity>
  );
}