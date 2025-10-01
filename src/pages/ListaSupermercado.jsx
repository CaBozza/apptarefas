import { useState, useEffect } from "react"

export default function ListaSupermercado() {
  const [itens, setItens] = useState([])
  const [novoItem, setNovoItem] = useState("")

  useEffect(() => {
    const listaSalvas = localStorage.getItem("listaSupermercado")
    if (listaSalvas) {
      setItens(JSON.parse(listaSalvas))
    }
  }, [])

  /*useEffect(() => {
    if (itens.length > 0) {
      localStorage.setItem("listaSupermercado", JSON.stringify(itens))
    }
  }, [itens])*/

  // este codigo limpa o ultimo digitado mesmo atualizando a pagina nao volta o ultimo
  useEffect(() => {
    if (itens.length === 0) {
      localStorage.removeItem("listaSupermercado")
    } else {
      localStorage.setItem("listaSupermercado", JSON.stringify(itens))
    }
  }, [itens])



  function adicionarItem() {
    if (novoItem.trim() == "") {
      return
    }
    const novo = { nome: novoItem, comprado: false }
    setItens([...itens, novo])
    setNovoItem("")
  }

  function marcarComoComprado(index) {
    const listaAtualizada = itens.map((itens, i) =>
      i === index ? { ...itens, comprado: true } : itens)
    setItens(listaAtualizada)
  }

  function removerItem(index) {
    // cria uma nova lista sem a tarefa que esta no indece recebido
    const itensAtualizados = itens.filter((item, i) => {
      // mantem todas as tarefas cujo indece é diferente do index
      return i != index
    })
    // atualiza o estado com a nova lista
    setItens(itensAtualizados)
  }


  function ordenarItens() {
    const listaOrdenada = [...itens].sort((a, b) => a.nome.localeCompare(b.nome))
    setItens(listaOrdenada)
  }

  return (
    <div className="container mt-5" style={{ maxWidth: "500px" }}>
      <h2 className="text-center mb-4">Lista de Supermercado</h2>

      <div className="input-group mb-3">
        <input
          type="text"
          className="form-control"
          placeholder="Digite um item (ex: arroz, leite, pão...)"
          value={novoItem}
          //onChange={(e) => setNovoItem(e.target.value)}
          onChange={(e) => {
            const valor = e.target.value  //Este codigo bloquei a digitacao de numeros
            if (!/\d/.test(valor)) {
              setNovoItem(valor)
            }
          }}
          onKeyDown={(e) => e.key === "Enter" && adicionarItem()}
        />
        <button className="btn btn-success" onClick={adicionarItem}>
          Adicionar
        </button>
        <button className="btn btn-warning btn-sm" onClick={ordenarItens}>
          Ordenar Itens
        </button>
      </div>

      <ul className="list-group">
        {itens.length === 0 && (
          <li className="list-group-item text-center text-muted">
            Nenhum item adicionado
          </li>
        )}  
        {itens.map((item, index) => (
          <li
            key={index}
            className="list-group-item d-flex justify-content-between align-items-center"
          >
            <span
              style={{
                textDecoration: item.comprado ? "line-through" : "none",
                color: item.comprado ? "gray" : "black",
              }}
            > 
              {item.nome}
            </span>
                
            <div>  
              {!item.comprado && (
                <button
                  className="btn btn-primary btn-sm me-2"
                  onClick={() => marcarComoComprado(index)}
                >
                  Marcar como Comprado
                </button>
              )}
              <button
                className="btn btn-danger btn-sm"
                onClick={() => removerItem(index)}
              >Remover</button>
            </div>

          </li>
        ))}
      </ul>
    </div>
    // coloca div para deixar os dois botoes pertos o buton de remover.
  )
}

