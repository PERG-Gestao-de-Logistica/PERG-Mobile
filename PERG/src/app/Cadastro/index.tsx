import { View, Text, TouchableOpacity, BackHandler, TextInput, Image } from "react-native";
import { useEffect, useState } from "react";
import { baseEtapas, baseImput } from "../../constants/theme";
import { styles } from "./cadastro";
import { router } from "expo-router";
import Etapas from "../../Componentes/etapas";
import Codigo from "../../Componentes/codigo";


export default function Cadastro() {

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
        <View style={styles.fundo}>
            <View style={baseEtapas}>
                <Etapas total={9} atual={etapa} />
                {etapa === 1 && (
                    <View>
                        <Text style={styles.titulo}>Qual o seu nome?</Text>
                        <TextInput style={baseImput} placeholder="Digite seu nome..." />
                    </View>
                )}

                {etapa === 2 && (
                    <View>
                        <Text style={styles.titulo}>Qual o seu CPF?</Text>
                        <TextInput style={baseImput} placeholder="Digite seu CPF..." />
                    </View>
                )}

                {etapa === 3 && (
                    <View>
                        <Text style={styles.titulo}>Qual o seu Celular?</Text>
                        <Text style={styles.instrucao}>Enviaremos um SMS para confirmar o número.</Text>
                        <TextInput style={baseImput} placeholder="Digite seu celular..." />
                        <Image source={require("../../../assets/imgs/imgCelular.png")} />
                    </View>
                )}

                {etapa === 4 && (
                    <View>
                        <Text style={styles.titulo}>Confirme o código</Text>
                        <Codigo valor={codigo} aoMudar={setCodigo} />
                    </View>
                )}

                {etapa === 5 && (
                    <View>
                        <Text style={styles.titulo}>Qual o seu email?</Text>
                        <Text style={styles.instrucao}>Enviaremos um código para o seu email.</Text>
                        <TextInput style={baseImput} placeholder="Digite seu celular..." />
                        <Image source={require("../../../assets/imgs/imgEmail.png")} />
                    </View>
                )}

                {etapa === 6 && (
                    <View>
                        <Text style={styles.titulo}>Confirme o código</Text>
                        <Codigo valor={codigo} aoMudar={setCodigo} />
                    </View>
                )}

                {etapa === 7 && (
                    <View>
                        <Text style={styles.titulo}>Qual o seu endereço?</Text>

                        <View style={styles.endereco}>
                            <Text style={styles.informacaoEndereco}>CEP:</Text>
                            <TextInput style={styles.imputEndereco} placeholder="Digite seu CEP..." />
                        </View>

                        <View style={styles.imputAlinhado}>
                            <View style={styles.endereco}>
                                <Text style={styles.informacaoEndereco}>CEP :</Text>
                                <TextInput style={styles.imputEndereco} placeholder="Digite seu CEP..." />
                            </View>
                            <View style={styles.endereco}>
                                <Text style={styles.informacaoEndereco}>CEP:</Text>
                                <TextInput style={styles.imputEndereco} placeholder="Digite ..." />
                            </View>
                        </View>

                        <View style={styles.endereco}>
                            <Text style={styles.informacaoEndereco}>CEP:</Text>
                            <TextInput style={styles.imputEndereco} placeholder="Digite seu CEP..." />
                        </View>

                        <View style={styles.endereco}>
                            <Text style={styles.informacaoEndereco}>CEP:</Text>
                            <TextInput style={styles.imputEndereco} placeholder="Digite seu CEP..." />
                        </View>

                        <View style={styles.imputAlinhado}>
                            <View style={styles.endereco}>
                                <Text style={styles.informacaoEndereco}>CEP:</Text>
                                <TextInput style={styles.imputEndereco} placeholder="Digite seu CEP..." />
                            </View>
                            <View style={styles.endereco}>
                                <Text style={styles.informacaoEndereco}>CEP:</Text>
                                <TextInput style={styles.imputEndereco} placeholder="Digite ..." />
                            </View>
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
        </View>
    );
}