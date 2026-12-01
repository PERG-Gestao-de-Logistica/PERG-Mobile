import { View, Text, TouchableOpacity, BackHandler, TextInput, Image } from "react-native";
import { useEffect, useState } from "react";
import { baseEtapas, baseImput } from "../../constants/theme";
import { styles } from "./cadastro.styles";
import { useNavigation } from "@react-navigation/native";
import { Alert } from "react-native";
import { api } from "../../services/api";
import { documentoService } from "../../services/documentoService";

import Etapas from "../../Componentes/etapas";
import Codigo from "../../Componentes/codigo";
import Rolagem from "../../Componentes/rolagem";

import * as ImagePicker from "expo-image-picker";


export default function Cadastro() {

    const navigation = useNavigation<any>();
    const [etapa, setEtapa] = useState(1);
    const [codigo, setCodigo] = useState("");
    const [veiculo, setVeiculo] = useState("");
    const VEICULOS = ["Moto", "Carro", "Utilitário", "Van", "Caminhão"];
    const [dados, setDados] = useState({
        nome: "", cpf: "", telefone: "", email: "", senha: "",
        cep: "", logradouro: "", numero: "", complemento: "", bairro: "", cidade: "", uf: "",
        chavePix: "", aceitouTermos: false,
        placa: "", modelo: "",
    });
    const [confirmarSenha, setConfirmarSenha] = useState("");
    const senhaValida =
        dados.senha.length >= 8 &&
        dados.senha.length <= 16 &&
        /[A-Z]/.test(dados.senha) &&
        /[^A-Za-z0-9]/.test(dados.senha);
    const senhasIguais = dados.senha === confirmarSenha;
    const [fotoCnh, setFotoCnh] = useState<ImagePicker.ImagePickerAsset | null>(null);
    const [cnh, setCnh] = useState({ numero: "", categoria: "", validade: "", ear: false });
    const [fotoCrlv, setFotoCrlv] = useState<ImagePicker.ImagePickerAsset | null>(null);
    const [fotoSelfie, setFotoSelfie] = useState<ImagePicker.ImagePickerAsset | null>(null);


    //* Função de tirar fotos, tanto de documentos como do entregador

    async function tirarFoto() {
        const permissao = await ImagePicker.requestCameraPermissionsAsync();
        if (!permissao.granted) {
            Alert.alert("Permissão", "Precisamos da câmera para tirar a foto.");
            return;
        }
        const resultado = await ImagePicker.launchCameraAsync({ quality: 0.7 });
        if (!resultado.canceled) setFotoCnh(resultado.assets[0]);
    }

    //* Escolhe imgem da galeria

    async function escolherDaGaleria() {
        const resultado = await ImagePicker.launchImageLibraryAsync({ quality: 0.7 });
        if (!resultado.canceled) setFotoCnh(resultado.assets[0]);
    }

    //* Alerta para escolha de como adicionar a imagem, para CNH, Selfie e Crlv

    function adicionarFotoCnh() {
        Alert.alert("Foto da CNH", "Como deseja enviar?", [
            { text: "Tirar foto", onPress: tirarFoto },
            { text: "Escolher da galeria", onPress: escolherDaGaleria },
            { text: "Cancelar", style: "cancel" },
        ]);
    }

    async function pegarFoto(origem: "camera" | "galeria", guardar: (foto: ImagePicker.ImagePickerAsset) => void) {
        if (origem === "camera") {
            const permissao = await ImagePicker.requestCameraPermissionsAsync();
            if (!permissao.granted) {
                Alert.alert("Permissão", "Precisamos da câmera para tirar a foto.");
                return;
            }
            const resultado = await ImagePicker.launchCameraAsync({ quality: 0.7 });
            if (!resultado.canceled) guardar(resultado.assets[0]);
        } else {
            const resultado = await ImagePicker.launchImageLibraryAsync({ quality: 0.7 });
            if (!resultado.canceled) guardar(resultado.assets[0]);
        }
    }

    function adicionarFoto(titulo: string, guardar: (foto: ImagePicker.ImagePickerAsset) => void) {
        Alert.alert(titulo, "Como deseja enviar?", [
            { text: "Tirar foto", onPress: () => pegarFoto("camera", guardar) },
            { text: "Escolher da galeria", onPress: () => pegarFoto("galeria", guardar) },
            { text: "Cancelar", style: "cancel" },
        ]);
    }


    //* Cadastro entregador, tudo que a API pede

    async function enviarCadastro() {
        try {
            const resposta = await api.post("/app/entregadores/cadastro", {
                nome: dados.nome.trim(),
                cpf: dados.cpf.replace(/\D/g, ""),
                telefone: dados.telefone.replace(/\D/g, ""),
                email: dados.email.trim(),
                senha: dados.senha,
                cep: dados.cep.replace(/\D/g, ""),
                logradouro: dados.logradouro,
                numero: dados.numero,
                complemento: dados.complemento,
                bairro: dados.bairro,
                cidade: dados.cidade,
                uf: dados.uf,
                chavePix: dados.chavePix,
                aceitouTermos: dados.aceitouTermos,
                veiculo: { tipo: veiculo, placa: dados.placa, modelo: dados.modelo },
            });

            const veiculoId = resposta.data?.veiculoId;

            if (fotoCnh) {
                try {
                    await documentoService.enviar("Cnh", fotoCnh, {
                        Numero: cnh.numero,
                        Categoria: cnh.categoria,
                        Ear: String(cnh.ear),
                        Validade: cnh.validade.split("/").reverse().join("-"),
                        ...(veiculoId ? { VeiculoId: veiculoId } : {}),
                    });
                } catch {
                    Alert.alert("Atenção", "Cadastro criado, mas a CNH não foi enviada.");
                }
            }

            navigation.navigate("Login");
        } catch (erro: any) {
            console.log("CADASTRO FALHOU:", erro.response?.status, JSON.stringify(erro.response?.data));
            Alert.alert("Erro", erro.response?.data?.mensagem ?? "Não foi possível concluir o cadastro.");
        }
    }



    function atualizar(campo: string, valor: string | boolean) {
        setDados({ ...dados, [campo]: valor });
    }



    function voltar() {
        if (etapa > 1) {
            setEtapa(etapa - 1);
        } else {
            navigation.goBack();
        }
    }



    //* Etapas em uma tela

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
                    <Rolagem ativo={etapa === 8}>
                        {etapa === 1 && (
                            <View>
                                <View>
                                    <Text style={styles.titulo}>Qual o seu nome?</Text>
                                    <TextInput style={baseImput} placeholder="Digite seu nome..." value={dados.nome}
                                        onChangeText={(t) => atualizar("nome", t)} />

                                </View>

                                <View style={styles.endereco}>
                                    <Text style={styles.informacaoEndereco1}>Tire uma selfie :</Text>
                                    <TouchableOpacity style={styles.adicionarImagem} onPress={() => adicionarFoto("Selfie", setFotoSelfie)}>
                                        <Text style={styles.textoBotaoImagem}>{fotoSelfie ? "Foto selecionada" : "Adicionar foto"}</Text>
                                    </TouchableOpacity>
                                    {fotoSelfie ? <Image source={{ uri: fotoSelfie.uri }} style={styles.previaFoto} /> : null}
                                </View>
                            </View>

                        )}

                        {etapa === 2 && (
                            <View>
                                <Text style={styles.titulo}>Qual o seu CPF?</Text>
                                <TextInput style={baseImput} placeholder="Digite seu CPF..." value={dados.cpf}
                                    onChangeText={(t) => atualizar("cpf", t)} />
                            </View>
                        )}

                        {etapa === 3 && (
                            <View>
                                <Text style={styles.titulo}>Qual o seu Celular?</Text>
                                <Text style={styles.instrucao}>Enviaremos um SMS para confirmar o número.</Text>
                                <TextInput style={baseImput} placeholder="Digite seu celular..." value={dados.telefone}
                                    onChangeText={(t) => atualizar("telefone", t)} />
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
                                <TextInput style={baseImput} placeholder="Digite seu email..." value={dados.email}
                                    onChangeText={(t) => atualizar("email", t)} />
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
                                    <TextInput style={styles.imputEndereco} placeholder="Seu CEP..." value={dados.cep}
                                        onChangeText={(t) => atualizar("cep", t)} />
                                </View>

                                <View style={styles.imputAlinhado}>
                                    <View style={styles.endereco}>
                                        <Text style={styles.informacaoEndereco}>Cidade :</Text>
                                        <TextInput style={styles.imputEndereco} placeholder="Sua Cidade...  " value={dados.cidade}
                                            onChangeText={(t) => atualizar("cidade", t)} />
                                    </View>
                                    <View style={styles.endereco}>
                                        <Text style={styles.informacaoEndereco}>Estado:</Text>
                                        <TextInput style={styles.imputEndereco} placeholder="Seu Estado..." value={dados.uf}
                                            onChangeText={(t) => atualizar("uf", t)} />
                                    </View>
                                </View>

                                <View style={styles.endereco}>
                                    <Text style={styles.informacaoEndereco}>Bairro :</Text>
                                    <TextInput style={styles.imputEndereco} placeholder="Seu Bairro..." value={dados.bairro}
                                        onChangeText={(t) => atualizar("bairro", t)} />
                                </View>

                                <View style={styles.endereco}>
                                    <Text style={styles.informacaoEndereco}>Rua :</Text>
                                    <TextInput style={styles.imputEndereco} placeholder="Sua Rua..." value={dados.logradouro}
                                        onChangeText={(t) => atualizar("logradouro", t)} />
                                </View>

                                <View style={styles.imputAlinhado}>
                                    <View style={styles.endereco}>
                                        <Text style={styles.informacaoEndereco}>Número:</Text>
                                        <TextInput style={styles.imputEndereco} placeholder="Número...    " value={dados.numero}
                                            onChangeText={(t) => atualizar("numero", t)} />
                                    </View>
                                    <View style={styles.endereco}>
                                        <Text style={styles.informacaoEndereco}>Complemento:</Text>
                                        <TextInput style={styles.imputEndereco} placeholder="Complemento..." value={dados.complemento}
                                            onChangeText={(t) => atualizar("complemento", t)} />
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

                                <View style={styles.endereco}>
                                    <Text style={styles.informacaoEndereco}>Foto da CNH :</Text>
                                    <TouchableOpacity style={styles.adicionarImagem} onPress={adicionarFotoCnh}>
                                        <Text style={styles.textoBotaoImagem} >{fotoCnh ? "Foto selecionada" : "Adicionar arquivo ou foto"}</Text>
                                    </TouchableOpacity>
                                    {fotoCnh ? <Image source={{ uri: fotoCnh.uri }} style={styles.previaFoto} /> : null}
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
                                            <TouchableOpacity key={item} style={[styles.opcaoVeiculo, veiculo === item && styles.opcaoAtiva]} onPress={() => setVeiculo(item)}>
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
                                    <TextInput style={baseImput} placeholder="Digite sua nova senha" value={dados.senha}
                                        onChangeText={(t) => atualizar("senha", t)} secureTextEntry />
                                    <TextInput style={baseImput} placeholder="Confirme a senha" value={confirmarSenha}
                                        onChangeText={setConfirmarSenha} secureTextEntry />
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
                </Rolagem>
            </View>
        </View>
    );
}

