import { View, Text, TouchableOpacity, BackHandler, } from "react-native";
import { useEffect, useState } from "react";
import Etapas from "../../Componentes/etapas";
import { baseEtapas } from "../../constants/theme";
import { styles } from "./cadastro";
import { router } from "expo-router";



export default function Cadastro() {

    const [etapa, setEtapa] = useState(1);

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
            <Etapas total={9} atual={etapa} />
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
                    <TouchableOpacity style={styles.btn} onPress={() => setEtapa(4)}>
                        <Text style={styles.textoBotao}>Continuar</Text>
                    </TouchableOpacity>
                )}

                {etapa === 4 && (
                    <TouchableOpacity style={styles.btn} onPress={() => setEtapa(5)}>
                        <Text style={styles.textoBotao}>Continuar</Text>
                    </TouchableOpacity>
                )}

                {etapa === 5 && (
                    <TouchableOpacity style={styles.btn} onPress={() => setEtapa(6)}>
                        <Text style={styles.textoBotao}>Continuar</Text>
                    </TouchableOpacity>
                )}

                {etapa === 6 && (
                    <TouchableOpacity style={styles.btn} onPress={() => setEtapa(7)}>
                        <Text style={styles.textoBotao}>Continuar</Text>
                    </TouchableOpacity>
                )}

                {etapa === 7 && (
                    <TouchableOpacity style={styles.btn} onPress={() => setEtapa(8)}>
                        <Text style={styles.textoBotao}>Continuar</Text>
                    </TouchableOpacity>
                )}

                {etapa === 8 && (
                    <TouchableOpacity style={styles.btn} onPress={() => setEtapa(9)}>
                        <Text style={styles.textoBotao}>Continuar</Text>
                    </TouchableOpacity>
                )}

                {etapa === 9 && (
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