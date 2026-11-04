import {Colors, baseBtn} from "../../constants/theme"
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    btn: {
        ...baseBtn,
	    backgroundColor: Colors.destaque,
        color: Colors.primario
    }	
})