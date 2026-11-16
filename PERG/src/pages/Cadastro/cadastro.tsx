import { View, Text, TouchableOpacity, BackHandler, TextInput, Image } from "react-native";
import { useEffect, useState } from "react";
import { baseEtapas, baseImput } from "../../constants/theme";
import { styles } from "./cadastro.styles";
import { router } from "expo-router";
import Etapas from "../../Componentes/etapas";
import Codigo from "../../Componentes/codigo";
import Rolagem from "../../Componentes/rolagem";
import { useNavigation } from "@react-navigation/native";

export default function Cadastro() {

    const navigation = useNavigation<any>();

    const [etapa, setEtapa] = useState(1);
    const [codigo, setCodigo] = useState("");
    const [veiculo, setVeiculo] = useState("");

    const VEICULOS = ["Moto", "Carro", "Utilitário", "Van", "Caminhão"];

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
                <Etapas total={10} atual={etapa} />
                <Rolagem ativo={etapa === 7}>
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
                                <TextInput style={styles.imputEndereco} placeholder="Seu CEP..." />
                            </View>

                            <View style={styles.imputAlinhado}>
                                <View style={styles.endereco}>
                                    <Text style={styles.informacaoEndereco}>Cidade :</Text>
                                    <TextInput style={styles.imputEndereco} placeholder="Sua Cidade...  " />
                                </View>
                                <View style={styles.endereco}>
                                    <Text style={styles.informacaoEndereco}>Estado:</Text>
                                    <TextInput style={styles.imputEndereco} placeholder="Seu Estado..." />
                                </View>
                            </View>

                            <View style={styles.endereco}>
                                <Text style={styles.informacaoEndereco}>Bairro :</Text>
                                <TextInput style={styles.imputEndereco} placeholder="Seu Bairro..." />
                            </View>

                            <View style={styles.endereco}>
                                <Text style={styles.informacaoEndereco}>Rua :</Text>
                                <TextInput style={styles.imputEndereco} placeholder="Sua Rua..." />
                            </View>

                            <View style={styles.imputAlinhado}>
                                <View style={styles.endereco}>
                                    <Text style={styles.informacaoEndereco}>Número:</Text>
                                    <TextInput style={styles.imputEndereco} placeholder="Número...    " />
                                </View>
                                <View style={styles.endereco}>
                                    <Text style={styles.informacaoEndereco}>Complemento:</Text>
                                    <TextInput style={styles.imputEndereco} placeholder="Complemento..." />
                                </View>
                            </View>

                        </View>
                    )}

                    {etapa === 8 && (
                        <View>
                            <Text style={styles.titulo}>Cadastro de CNH</Text>

                            <View style={styles.endereco}>
                                <Text style={styles.informacaoEndereco}>CNH :</Text>
                                <TextInput style={styles.imputEndereco} placeholder="Digite sua CNH..." />
                            </View>

                            <View style={styles.endereco}>
                                <Text style={styles.informacaoEndereco}>Categoria :</Text>
                                <TextInput style={styles.imputEndereco} placeholder="Digite sua categoria..." />
                            </View>

                            <View style={styles.endereco}>
                                <Text style={styles.informacaoEndereco}>Validade :</Text>
                                <TextInput style={styles.imputEndereco} placeholder="Validade da CNH..." />
                            </View>

                        </View>
                    )}

                    {etapa === 9 && (
                        <View>
                            <Text style={styles.titulo}>Cadastro de veículo</Text>

                            <View style={styles.endereco}>
                                <Text style={styles.informacaoEndereco}>Veículo :</Text>
                                <View style={styles.listaVeiculos}>
                                    {VEICULOS.map((item) => (
                                        <TouchableOpacity
                                            key={item}
                                            style={[styles.opcaoVeiculo, veiculo === item && styles.opcaoAtiva]}
                                            onPress={() => setVeiculo(item)}
                                        >
                                            <Text style={styles.textoOpcao}>{item}</Text>
                                        </TouchableOpacity>
                                    ))}
                                </View>
                            </View>

                            <View style={styles.endereco}>
                                <Text style={styles.informacaoEndereco}>Modelo :</Text>
                                <TextInput style={styles.imputEndereco} placeholder="Modelo do veículo..." />
                            </View>

                            <View style={styles.endereco}>
                                <Text style={styles.informacaoEndereco}>Placa :</Text>
                                <TextInput style={styles.imputEndereco} placeholder="Placa do veículo..." />
                            </View>

                        </View>
                    )}

                    {etapa === 10 && (
                        <View>
                            <Text style={styles.titulo}>Agora crie sua senha para concluir </Text>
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
                            <TouchableOpacity style={styles.btn} onPress={() => setEtapa(10)}>
                                <Text style={styles.textoBotao}>Continuar</Text>
                            </TouchableOpacity>
                        )}

                        {etapa === 10 && (
                            <TouchableOpacity style={styles.btn} onPress={() => navigation.navigate('Login')}>
                                <Text style={styles.textoBotao}>Continuar</Text>
                            </TouchableOpacity>
                        )}

                        <TouchableOpacity style={styles.botaoPequeno} onPress={voltar} hitSlop={12}>
                            <Text style={styles.textoVoltar}>Voltar</Text>
                        </TouchableOpacity>
                    </View>
                </Rolagem>
            </View>
        </View>
    );
}