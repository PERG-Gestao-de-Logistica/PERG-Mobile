import { useState } from "react";
import { Text, TouchableOpacity, View } from "react-native";
import Etapas from "../../Componentes/etapas"; // ajuste o caminho conforme a sua pasta
import { baseBtn, baseBtnB, baseContainer, baseEtapas } from "../../constants/theme";
import { styles } from "./recuperarSenha";
export default function EsqueciSenha() {
    // guarda em qual etapa a pessoa está (começa na 1)
    const [etapa, setEtapa] = useState(1);

    return (
        <View style={baseEtapas}>
            <View>

                {/* NUMERO DE ETAPAS */}

                <Etapas total={6} atual={etapa} />

                {/* CONTEUDO DE CADA ETAPA */}

                {etapa === 1 && <Text>Etapa 1: digite seu e-mail</Text>}
                {etapa === 2 && <Text>Etapa 2: digite o código recebido</Text>}

                {/* BOTÕES POR ETAPA */}
                <View style={styles.areaBaixo}>
                    {etapa === 1 && (
                        <TouchableOpacity style={styles.btn} onPress={() => setEtapa(2)}>
                            <Text style={styles.textoBotao}>Continuar</Text>
                        </TouchableOpacity>
                    )}
                    {etapa === 2 && (
                        <TouchableOpacity style={styles.btn} onPress={() => setEtapa(3)}>
                            <Text style={styles.textoBotao} >Continuar</Text>
                        </TouchableOpacity>
                    )}
                </View>
            </View>
        </View>
    );
}