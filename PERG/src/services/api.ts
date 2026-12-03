import AsyncStorage from "@react-native-async-storage/async-storage";
import axios from "axios";
import { Platform } from "react-native";

const host = Platform.OS === "android" ? "10.0.2.2" : "localhost";
const porta = process.env.EXPO_PUBLIC_PORTA;

// As rotas da API ficam sob /api (ex.: /api/app/entregadores/login)
const enderecoApi = process.env.EXPO_PUBLIC_API || `http://${host}:${porta}/api`;

export const api = axios.create({
    baseURL: enderecoApi,
    timeout: 10000,
});

const ROTAS_SEM_TOKEN = [
    "/app/entregadores/login",
    "/app/entregadores/cadastro",
    "/app/entregadores/esqueci-senha",
    "/app/entregadores/redefinir-senha",
];

api.interceptors.request.use(async (config) => {
    const chaveToken = process.env.EXPO_PUBLIC_TOKEN_KEY || "ChaveToken";
    const token = await AsyncStorage.getItem(chaveToken);

    const rotaSemToken = ROTAS_SEM_TOKEN.some((rota) => config.url?.startsWith(rota));

    if (token && !rotaSemToken) {
        config.headers.Authorization = "Bearer " + token;
    }

    return config;
});
