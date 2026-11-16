import AsyncStorage from "@react-native-async-storage/async-storage";
import axios from "axios";
import { Platform } from "react-native";

// definindo o host local conforme plataforma(expo, web, ios, etc)
const host = Platform.OS === "android" ? '10.0.2.2' : 'localhost';
const porta = process.env.EXPO_PUBLIC_PORTA;

// dessa forma, conseguimos rodar tanto na web quanto no emulador
const enderecoApi = process.env.EXPO_PUBLIC_API || `http://${host}:${porta}`;

export const api = axios.create({
    baseURL: enderecoApi,
    timeout: 10000
})

// como a tela nao esta conectada ao login ainda, estou usando o token direto
api.interceptors.request.use(async (config) => {
    const chaveToken = process.env.EXPO_PUBLIC_TOKEN_KEY || 'ChaveToken';
    
    const token = (await AsyncStorage.getItem(chaveToken)) || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJodHRwOi8vc2NoZW1hcy54bWxzb2FwLm9yZy93cy8yMDA1LzA1L2lkZW50aXR5L2NsYWltcy9uYW1laWRlbnRpZmllciI6IjAxYTFlNDg4LTQ1ZDQtNzE5OS1iNjUwLTgzYjEyNGNlZWQzMiIsImh0dHA6Ly9zY2hlbWFzLnhtbHNvYXAub3JnL3dzLzIwMDUvMDUvaWRlbnRpdHkvY2xhaW1zL25hbWUiOiJSYWZhZWxsYSBIYWhvbiIsImh0dHA6Ly9zY2hlbWFzLm1pY3Jvc29mdC5jb20vd3MvMjAwOC8wNi9pZGVudGl0eS9jbGFpbXMvcm9sZSI6ImVudHJlZ2Fkb3IiLCJlbnRyZWdhZG9yX2lkIjoiMDFhMWU0ODgtNDVkNC03MTk5LWI2NTAtODNiMTI0Y2VlZDMyIiwiZXhwIjoxNzk0ODQyODA1LCJpc3MiOiJQZXJnQVBJIiwiYXVkIjoiUGVyZ0Zyb250RW5kIn0.f_Ng6GldzJFzwKw-D5XdPf1YOIn_sZSoRmzZH0KA3uk';

    if (token) {
        config.headers.Authorization = 'Bearer ' + token;
    }

    return config;
});