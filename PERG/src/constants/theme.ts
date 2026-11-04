// ESSA É A NOSSA GLOBAL

import { Color } from "react-native/types_generated/Libraries/Animated/AnimatedExports"

export const Colors = {
    fundoClaro: "#EFF5F9",
    verdeEscuro: "#004146",
    verdeClaro: "#E0FCFB",
    verde: '#018076',
    verdeDestaque: '#03BFB5',
    branco: '#FFF',
    cinza: '#949398',
    preto: '#000'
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
}

export const Titulo = {
    fontWeight: 'bold',
}

export const Texto = {
    fontWeight: 'light',
}

export const Margem = {
    marginLeft: 15,
    marginRight: 15
}