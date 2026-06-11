import { UseContext } from "react";
import { useInput } from "../hooks/useInput";
import { UserContext } from "../contexts/userContext";



function Login(){
    const nomeDoUsuario = useInput();
    const {setUsuario} = useContext(UserContext);


    const handleLogIn = (e) => {
        e.preventDefaut();
        //validar
        setUsuario({nome: nomeDoUsuario.valor, estaLogado: true})
    }
    return(
        <form onSubmit={handleLogIn}>
            <input type="text"
            placeholder = "Digite seu nome"
            value={nomeDoUsuario.valor}
            onChange={nomeDoUsuario.onChange}/>
            <button type="submit">Entrar</button>
        </form>
    )
}
export default Login;