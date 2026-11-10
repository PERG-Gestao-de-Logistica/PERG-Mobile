// ESSA É A NOSSA GLOBAL

import { useFonts } from "expo-font";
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

//============================================================
// FONTES 
//============================================================

// export const Font = {

//     destaque: "outfit_SemiBold",
//     texto: "urbanist"
// }

export const Font = {
    destaque: "destaque", // Fonte de títulos
    texto: "texto",       // Fonte de textos comuns
};

export function useAppFonts() {
    return useFonts({
        [Font.destaque]: require("../../assets/fonts/Outfit-SemiBold.ttf"),
        [Font.texto]: require("../../assets/fonts/Urbanist-Light.ttf"),
    });
}

// ===========================================================
// 1. COMPONENTES
// ===========================================================


export const baseBtn: ViewStyle = {

    height: 60,
    paddingVertical: 12,
    paddingHorizontal: 24,
    width: "100%",
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    marginLeft: 0,
    marginRight: 900,

}

export const baseImput = {
    borderRadius: 20,
    width: "100%" as const,
    backgroundColor: Colors.superficie,
    fontFamily: Font.texto,
    height: 60,
    paddingHorizontal: 16,
    fontSize: 20,
}

export const baseBtnB = {
    height: 60,
    paddingVertical: 12,
    paddingHorizontal: 24,
    width: "100%",
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row"
}

export const baseContainer = {
    flex: 1,
    backgroundColor: Colors.bg,

}

export const baseEtapas = {
    margin: 50,
    flex: 1, 
    
}

export const baseCaixaCodigo = {
    width: 48,
    height: 64,
    borderRadius: 24,
    backgroundColor: Colors.superficie, 
    justifyContent: "center" as const,
    alignItems: "center" as const,
    borderWidth: 2,
    borderColor: "transparent",
}


