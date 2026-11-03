// ESSA É A NOSSA GLOBAL

import { ViewStyle } from "react-native"


export const Colors = {

    // Cores principais. 

    destaque: "#03BFB5", 
    primario: "#004146",
    secundario: "#018076",
    superficie: "#C7E2E3",
    off: "#949398",
    bg: "#EFF5F9",

    // Cores secundarias

    vermelho: "#820C0C",
    amarelo: "#BF8D03",
    

}

export const Font = {

    destaque: "outfit",
    texto: "urbanist"
}

// ===========================================================
// 1. COMPONENTES
// ===========================================================

const baseBtn: ViewStyle = {

    borderRadius: 20,
    width: "100%",
    display: "flex",

}

const baseImput = {
    borderRadius: 20,
    width: "100%",
    display: "flex",
    backgroundColor: Colors.superficie,
    fontFamily: Font.texto,
}
