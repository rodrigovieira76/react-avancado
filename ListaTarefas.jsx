import { useContext, useEffect, useState } from "react";
import Tarefa from "./Tarefa"
import { useInput } from "../hooks/useInput";
import { UserContext } from "../contexts/userContext";

const API_URL = 'https://crudcrud.com/api/f025133b0d034b2e84fe450d9fea3af4/tarefas';


function ListaTarefas() {

  const [tarefas, setTarefas] = useState([]);
  const tarefa = useInput();
  const {usuario} = useContext(UserContext);
  
  
  //buscar os dados na api
  useEffect(() => {
    fetch(API_URL)
    .then(res => res.json())
    .then(dados => setTarefas(dados))
    .catch(error => console.error(error))
  }, [])

  const handleSubmit = (e) => {
    e.preventDefault();

    if(tarefa.valor === '') return;

    //envio para API    
    const nova = {usuario: usuario.nome, texto: tarefa.valor}
    fetch(API_URL, {
      method: 'POST',
      headers: {'Content-Type': 'application.json'},
      body: JSON.stringify(nova)
    })
    .then(res => res.json())
    .then(tarefaCriada => {
      setTarefas([...tarefas, tarefaCriada]);
      tarefa.limpar();
    })
    .catch(error => console.error("Erro", error))    
  }

  return (
    <>      
      <form onSubmit={handleSubmit}>
          <input type="text" placeholder="Digite a tarefa"
          value={tarefa.valor}
          onChange={tarefa.onChange}
          />
          <button type="submit">Adicionar</button>
      </form>
        <ul>
          {tarefas
          .filter(tarefa => tarefa.usuario === usuario.nome)
          .map(tarefa => <Tarefa key={tarefa._id} texto={tarefa.texto}/>)}
        </ul>
    </>
  )
}

export default ListaTarefas;