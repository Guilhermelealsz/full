// src/pages/CadastrarAgenda.jsx
import { useState } from "react";
import api from "../api";

export default function CadastrarAgenda() {
  const [titulo, setTitulo] = useState("");
  const [descricao, setDescricao] = useState("");
  const [dataEvento, setDataEvento] = useState("");

  async function criarEvento() {
    await api
      .post("/eventos", {
        titulo: titulo,
        descricao: descricao,
        dataevento: dataEvento,
      })
      .then(() => {
        alert("Evento criado com sucesso!");
        setTitulo("");
        setDescricao("");
        setDataEvento("");
      })
      .catch((e) => alert(e.response?.data?.erro || "Erro ao criar evento"));
  }

  return (
    <div>
      <h1>Cadastrar Evento</h1>

      <div>
        <label>Título</label>
        <input
          value={titulo}
          onChange={(e) => setTitulo(e.target.value)}
          placeholder="Digite o título"
        />
        <br />

        <label>Descrição</label>
        <input
          value={descricao}
          onChange={(e) => setDescricao(e.target.value)}
          placeholder="Digite a descrição"
        />
        <br />

        <label>Data do Evento</label>
        <input
          type="date"
          value={dataEvento}
          onChange={(e) => setDataEvento(e.target.value)}
        />
        <br />

        <button onClick={criarEvento}>Salvar</button>
      </div>
    </div>
  );
}
