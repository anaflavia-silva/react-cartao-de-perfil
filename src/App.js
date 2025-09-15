// Importa as dependências principais do React e os estilos
import React, { useState } from "react";
import "./App.css";
import ProfileCard from "./components/ProfileCard";

function App() {
  // Estados para armazenar os valores dos campos do formulário
  const [nome, setNome] = useState(""); // Nome do usuário
  const [cargo, setCargo] = useState(""); // Cargo ou função
  const [imagemUrl, setImagemUrl] = useState(""); // URL da imagem de perfil

  // Estado para guardar os cartões salvos
  const [cartoesSalvos, setCartoesSalvos] = useState([]);

  // Função chamada ao clicar no botão "Salvar Cartão"
  const handleSalvarCartao = () => {
    // Impede salvar cartão sem nome preenchido
    if (nome.trim() === "") {
      alert("Por favor, preencha pelo menos o nome!");
      return;
    }

    // Cria um novo objeto de cartão com dados do formulário
    const novoCartao = {
      id: Date.now(), // ID único baseado no timestamp
      nome: nome,
      cargo: cargo,
      imagemUrl: imagemUrl,
    };

    // Adiciona o novo cartão à lista de cartões salvos
    setCartoesSalvos([...cartoesSalvos, novoCartao]);

    // Limpa os campos do formulário após salvar
    setNome("");
    setCargo("");
    setImagemUrl("");
  };

  return (
    <div className="App">
      {" "}
      {/* Container principal da aplicação */}
      <div className="form-container">
        {" "}
        {/* Área do formulário de entrada */}
        <h1>Gerador de Cartão de Perfil</h1>
        {/* Campo para digitar o nome */}
        <input
          type="text"
          placeholder="Digite seu nome"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
        />
        {/* Campo para digitar o cargo */}
        <input
          type="text"
          placeholder="Digite seu cargo"
          value={cargo}
          onChange={(e) => setCargo(e.target.value)}
        />
        {/* Campo para colar a URL da imagem */}
        <input
          type="text"
          placeholder="Cole a URL de uma imagem"
          value={imagemUrl}
          onChange={(e) => setImagemUrl(e.target.value)}
        />
        {/* Botão para salvar o cartão */}
        <button onClick={handleSalvarCartao}>Salvar Cartão</button>
      </div>
      <div className="card-preview">
        {" "}
        {/* Área de pré-visualização do cartão */}
        <h2>Pré-visualização:</h2>
        <ProfileCard nome={nome} cargo={cargo} imagemUrl={imagemUrl} />
      </div>
      <hr />
      <div className="saved-cards-gallery">
        {" "}
        {/* Galeria dos cartões salvos */}
        <h2>Meus Cartões Salvos</h2>
        {cartoesSalvos.length > 0 ? (
          <div className="gallery-grid">
            {" "}
            {/* Grid para exibir os cartões salvos */}
            {cartoesSalvos.map((cartao) => (
              <ProfileCard
                key={cartao.id} // Chave única para cada cartão
                nome={cartao.nome}
                cargo={cartao.cargo}
                imagemUrl={cartao.imagemUrl}
              />
            ))}
          </div>
        ) : (
          <p>Nenhum cartão salvo ainda.</p> // Mensagem caso não haja cartões
        )}
      </div>
    </div>
  );
}

// Exporta o componente principal da aplicação
export default App;
