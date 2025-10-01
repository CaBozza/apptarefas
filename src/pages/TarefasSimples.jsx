import { useState, useEffect } from "react"

export default function TarefasSimples() {
    const [listaDeTarefas, setListaDeTarefas] = useState([])
    const [novaTarefa, setNovaTarefa] = useState("")
   
    // leitura das tarefas do localStorage
    useEffect(() => { 
        const tarefasSalvas = localStorage.getItem("tarefasSimples")
        if (tarefasSalvas){
            setListaDeTarefas(JSON.parse(tarefasSalvas))
        }
    },[])

    // O segundo parametro [] indicaque este codigo será executado somente uma vez
    // quando a pagina for carregada

    //persistir os dados localmente

    //executar sempre que a listaDeTarefas for alterado
    /*useEffect(() => {
        if(listaDeTarefas.length > 0){
            //como listaDeTarefas. é um array em JS, o JSON.stringify
            //é usado para converter em formato de texto (json)
            localStorage.setItem("tarefasSimples", JSON.stringify(listaDeTarefas))
        }  
    },[listaDeTarefas])*/
    useEffect(() => {
    if (listaDeTarefas.length === 0) {
        localStorage.removeItem("tarefasSimples")
    } else {
        localStorage.setItem("tarefasSimples", JSON.stringify(listaDeTarefas))
    }
}, [listaDeTarefas])
    
        

    function adicionarTarefa(){
        if (novaTarefa.trim() == ""){        //caso nao for digitado nada
            return
        }
        //se for digitado texto valido
        //cria um novo array com as tarefas antigas + a nova tarefa
        setListaDeTarefas([...listaDeTarefas, novaTarefa])
        setNovaTarefa("")       //limpar o campo de digitacao
    }

    function removerTarefa(index){
        // cria uma nova lista sem a tarefa que esta no indece recebido
        const listaAtualizada = listaDeTarefas.filter((tarefa, i) =>{
            // mantem todas as tarefas cujo indece é diferente do index
            return i != index
        })
        // atualiza o estado com a nova lista
        setListaDeTarefas(listaAtualizada)
    }

    function ordenarTarefas(){
        const listaOrdenada = [...listaDeTarefas].sort((a,b) => a.localeCompare(b))
        setListaDeTarefas(listaOrdenada)
    }

    return (
        <div className="container mt-5" style={{ maxWidth: "500px" }}>
            <h1 className="text-center mb-4">Tarefas simples</h1>

            <div className="input-group mb-3">
                <input
                    type="text"
                    className="form-control"
                    placeholder="Digite a nova tarefa"
                    value={novaTarefa}
                    onChange={(e) => setNovaTarefa(e.target.value)}
                />
                <button className="btn btn-primary" onClick={adicionarTarefa}>
                    Adicionar
                </button>

                <button className="btn btn-warning btn-sm" onClick={ordenarTarefas}>
                Ordenar tarefas
                </button>
            </div>

            <ul className="list-group">
                {listaDeTarefas.length == 0 && (
                    <li className="list-group-item text-center text-muted">
                        Nenhuma tarefa adicionada
                    </li>
                )}
                {listaDeTarefas.map((tarefa, posicaoNoIndex) => (
                    <li
                        key={posicaoNoIndex}
                        className="list-group-item d-flex justify-content-between">
                        {tarefa}
                        <button
                        className="btn btn-danger btn-sm"
                        onClick={() => removerTarefa(posicaoNoIndex)}
                        >Remover</button>
                    </li>
                ))}

            </ul>
        </div>
    )
}