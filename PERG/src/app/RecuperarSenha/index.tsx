import { useEffect, useState } from "react";
import { BackHandler, Text, TextInput, TouchableOpacity, View } from "react-native";
import { useRouter } from "expo-router";
import Etapas from "../../Componentes/etapas";
import { baseBtn, baseBtnB, baseContainer, baseEtapas, baseImput } from "../../constants/theme";
import { styles } from "./recuperarSenha";
import Codigo from "../../Componentes/codigo";

export default function EsqueciSenha() {

    // isnd
    const router = useRouter();
    const [etapa, setEtapa] = useState(1);
    const [codigo, setCodigo] = useState("");

    function voltar() {
        if (etapa > 1) {
            setEtapa(etapa - 1);
        } else {
            router.back();
        }
    }

    useEffect(() => {
        const sub = BackHandler.addEventListener("hardwareBackPress", () => {
            if (etapa > 1) {
                setEtapa(etapa - 1);
                return true;
            }
            return false;
        });
        return () => sub.remove();
    }, [etapa]);

    return (
        <View style={baseEtapas}>

            <Etapas total={3} atual={etapa} />
            {etapa === 1 && (
                <View>
                    <Text style={styles.titulo}>Insira seu e-mail</Text>
                    <Text style={styles.instrucao}>Enviaremos um link para redefinição...</Text>
                    <TextInput style={baseImput} placeholder="Digite seu e-mail" />
                </View>
            )}


            {etapa === 2 && (
                <View style={styles.confirmarCodigo}>
                    <Text style={styles.titulo}>Confirme o código</Text>
                    <View style={styles.confirmarCodigo2}>
                        <Codigo valor={codigo} aoMudar={setCodigo} />
                    </View>
                </View>
            )}


            {etapa === 3 && (
                <View>
                    <Text style={styles.titulo}>Insira sua nova senha</Text>
                    <View style={styles.imputSenhas}>
                        <TextInput style={baseImput} placeholder="Digite sua nova senha" secureTextEntry />
                        <TextInput style={baseImput} placeholder="Confirme a senha" secureTextEntry />
                        <Text style={styles.instrucao2}> {"Senha com 8 a 16 caracteres\n Deve conter letra maiúscula\n Use caracteres especiais"}</Text>
                    </View>
                </View>
            )}



            <View style={styles.areaBaixo}>
                {etapa === 1 && (
                    <TouchableOpacity style={styles.btn} onPress={() => setEtapa(2)}>
                        <Text style={styles.textoBotao}>Continuar</Text>
                    </TouchableOpacity>
                )}
                {etapa === 2 && (
                    <TouchableOpacity style={styles.btn} onPress={() => setEtapa(3)}>
                        <Text style={styles.textoBotao}>Continuar</Text>
                    </TouchableOpacity>
                )}

                {etapa === 3 && (
                    <TouchableOpacity style={styles.btn} onPress={() => router.replace("/Login")}>
                        <Text style={styles.textoBotao}>Continuar</Text>
                    </TouchableOpacity>
                )}

                <TouchableOpacity style={styles.botaoPequeno} onPress={voltar} hitSlop={12}>
                    <Text style={styles.textoVoltar}>Voltar</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}