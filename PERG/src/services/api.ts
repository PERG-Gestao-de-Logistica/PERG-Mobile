import AsyncStorage from "@react-native-async-storage/async-storage";
import axios from "axios";
import { Platform } from "react-native";


const host = Platform.OS === "android" ? '10.0.2.2' : 'localhost';
const porta = process.env.EXPO_PUBLIC_PORTA;


const enderecoApi = process.env.EXPO_PUBLIC_API || `http://${host}:${porta}`;

export const api = axios.create({
    baseURL: enderecoApi,
    timeout: 10000
})
api.interceptors.request.use(async (config) => {
    const chaveToken = process.env.EXPO_PUBLIC_TOKEN_KEY || 'ChaveToken';

  
    const token = await AsyncStorage.getItem(chaveToken);
    
    if (token) {
        config.headers.Authorization = 'Bearer ' + token;
    }

    return config;
});


