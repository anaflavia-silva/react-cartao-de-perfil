// Importa o React e o CSS do cartão de perfil
import React from "react";
import "./ProfileCard.css";

// Componente que exibe o cartão de perfil do usuário
function ProfileCard(props) {
  return (
    <div className="card-container">
      {" "}
      {/* Container principal do cartão */}
      <div className="card-header">
        {" "}
        {/* Área do topo para a imagem */}
        <img
          className="profile-img"
          src={
            props.imagemUrl || "https://i.imgur.com/V410B5W.png"
          } /* Exibe imagem do perfil ou uma padrão */
          alt="Foto de perfil" // Texto alternativo para acessibilidade
        />
      </div>
      <div className="card-body">
        {" "}
        {/* Área inferior para nome e cargo */}
        <h2 className="profile-name">{props.nome || "Seu Nome"}</h2>{" "}
        {/* Exibe nome ou texto padrão */}
        <p className="profile-title">{props.cargo || "Seu Cargo"}</p>{" "}
        {/* Exibe cargo ou texto padrão */}
      </div>
    </div>
  );
}

// Exporta o componente para uso em outros arquivos
export default ProfileCard;
