import { useState } from "react";

export default function App(){

  const [valor, setValor] = useState(0);
  const [nomeAnime, setNomeAnime] = useState("");
  const [nomePersonagem, setNomePersonagem] = useState("");
  const [assistido, setAssistido] = useState( false );
  const [curtir, setCurtir] = useState( false );

  return(
    <>
        <h1> Anime List </h1>
        <p> Meu catálogo de Animes </p>

        <button onClick={ ()=> setValor(valor + 1)  } > Valor { valor } </button>

        <h2>Digite seu Anime Preferido</h2>
        <input 
            type="text" 
            placeholder="Digite um anime"
            value={nomeAnime}
            onChange={ e => setNomeAnime(e.target.value) }
        />

        <p> Meu anime favorito é { nomeAnime } </p>

        <button onClick={ ()=> setNomeAnime("") } >
          Limpar
        </button>

        <h2> Digite seu Personagem Favorito</h2>
        <input 
            type="text" 
            placeholder="Digite um personagem"
            value={nomePersonagem}
            onChange={ e => setNomePersonagem(e.target.value) }
        />

        <p> Meu personagem favorito é { nomePersonagem } </p>

        <h2> { nomeAnime } : { assistido ? "Assistido" : "Não assistido"} </h2>

        <button onClick={ () => setAssistido( !assistido )}>
            Alterar Status
        </button>

        <h2> { curtir ? "❤️" : "" } </h2>
        <button onClick={ () => setCurtir( !curtir )}>
          { curtir ? "descurtir" : "curtir"}
        </button>

    </>
  )
};
