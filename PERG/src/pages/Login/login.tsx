import { useRouter } from "expo-router";

export default function Login() {

    const router = useRouter();

    function acessar(){
        //router.navigate("/Home") // navigate e o push listam as telas renderizadas (servem pra voltar paginas)
        //router.push("/Home") // mantem a tela anterior (adiciona na lista de paginas)
        router.replace("/Home") // apaga a tela anterior (substitui)
    }
}