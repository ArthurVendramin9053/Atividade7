import './App.css';

function Nome() {
  return <h1>Terraria</h1>;
}

function Frase() {
  return <h2>2d, sandbox, ação-aventura, RPG e plataforma</h2>;
}

function Descrição() {
  return <h2>Lançado em 2011 pela Re-Logic. Focado em exploração, construção e combate, o jogo desafia os jogadores a minerar recursos, criar milhares de itens e enfrentar chefes poderosos em um mundo gerado aleatoriamente</h2>;
}

function Botao() {
  return <button>Jogar</button>;
}

function App() {
  return (
    <div className="caixa">
      <Nome/>
      <Frase/>
      <Descrição/>
      <Botao/>
    </div>
  );
}

export default App;
