import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import { RootStackParamList } from "./types";
import React from "react";
import Login from "../pages/Login/login";
import Perfil from "../pages/Perfil/perfil";
import Historico from "../pages/Historico/historico";
import Home from "../pages/Home/home";
import Rota from "../pages/Rota/rota";
import Comprovante from "../pages/Comprovante/comprovante";
import Entregue from "../pages/Entregue/entregue";
import Ocorrencia from "../pages/Ocorrencia/ocorrencia"
import Cadastro from "../pages/Cadastro/cadastro";
import RecuperarSenha from "../pages/RecuperarSenha/recuperarSenha"

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function Routes() {

    return (
        <NavigationContainer>
            <Stack.Navigator
                initialRouteName="Login"
                screenOptions={{
                headerShown: false,
                animation: 'fade', 
                animationDuration: 250
            }}
            >
                <Stack.Screen
                    name="Login"
                    component={Login}
                />

                <Stack.Screen
                    name="Cadastro"
                    component={Cadastro}
                />

                <Stack.Screen
                    name="RecuperarSenha"
                    component={RecuperarSenha}
                />

                <Stack.Screen
                    name="Home"
                    component={Home}
                />

                <Stack.Screen
                    name="Perfil"
                    component={Perfil}
                />

                <Stack.Screen
                    name="Historico"
                    component={Historico}
                />

                <Stack.Screen
                    name="Rota"
                    component={Rota}
                />

                <Stack.Screen
                    name="Comprovante"
                    component={Comprovante}
                />

                <Stack.Screen
                    name="Entregue"
                    component={Entregue}
                />

                <Stack.Screen
                    name="Ocorrencia"
                    component={Ocorrencia}
                />

            </Stack.Navigator>
        </NavigationContainer>
    );
}