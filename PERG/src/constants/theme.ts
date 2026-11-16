import { useFonts } from "expo-font";
import { ViewStyle } from "react-native"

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

// CORES

export const Colors = {
    fundoClaro: "#EFF5F9", //bg
    verdeEscuro: "#004146", // primario
    verdeClaro: "#E0FCFB",
    verde: '#018076', // secundario
    verdeDestaque: '#03BFB5', // destaque
    branco: '#FFF',
    cinza: '#949398', // off
    preto: '#000',
    vermelho: "#820C0C",
    amarelo: "#BF8D03",
    superficie: "#C7E2E3",
}

export const Sombra = {
    backgroundColor: Colors.fundoClaro,
    shadowColor: '#000000',
    shadowOffset: {
        width: 0,
        height: 2,
    },
    shadowOpacity: 0.15,
    shadowRadius: 2,
    elevation: 3,

    borderColor: '#7A797D',
    borderWidth: 1,
    borderRadius: 20,
    padding: 14
}

export const BotaoVerde = {
    borderRadius: 20,
    backgroundColor: '#03BFB5',
    justifyContent: 'center',
}

export const TextoBotaoVerde = {
    fontWeight: 'bold',
    color: "#004146",
    fontFamily: Font.texto
}

export const Titulo = {
    fontWeight: 'bold',
    fontFamily: Font.destaque
}

export const Texto = {
    fontWeight: 'light',
    fontFamily: Font.texto
}

export const Margem = {
    marginLeft: 15,
    marginRight: 15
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
    backgroundColor: Colors.fundoClaro,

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