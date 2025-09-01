import { useState } from "react";
import api from "../api";

export default function ListarAgenda() {
    const [agenda, setAgenda] = useState([])
    const [titulo, setTitulo] = useState('')
    const [descricao, setDescricao] = useState('')
    const [dataEvento, setDataEvento] = useState('')

    async function carregarAgendaAxios() {
        await api.get('/eventos')
            .then(resposta => setAgenda(resposta.data))
    }

    async function criarEvento() {
        await api.post('/eventos', {
            "titulo": titulo,
            "descricao": descricao,
            "dataevento": dataEvento
        })
            .then(() => alert('Evento criado!'))
            .catch(e => alert(e.response.data.erro))
    }

    return (
        <div>
            <h1>Listar Agenda - CRUD</h1>

            <div>
                <label>Titulo</label>
                <input value={titulo} onChange={(e) => setTitulo(e.target.value)} />
                <br />
                <label>Descricao</label>
                <input value={descricao} onChange={(e) => setDescricao(e.target.value)} />
                <br />
                <label>Data do Evento</label>
                <input value={dataEvento} onChange={(e) => setDataEvento(e.target.value)} />
                <br />
                <button onClick={criarEvento}>Criar</button>
            </div>

            <button onClick={carregarAgendaAxios}>Consultar</button>

            {
                agenda.map(evento => {
                    return <div>
                        <h1>{evento.titulo}</h1>
                        <p>{evento.descricao}</p>
                    </div>
                })
            }
        </div>
    );
}