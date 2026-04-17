import Bio from './components/Bio';
import Projetos from './components/Projetos';
import './App.css';

function App() {
  return (
    <div className="App">
      <header className="header">
        <h1>Gerson Soares | Portfólio</h1>
      </header>
      <main>
        <Bio />
        <hr />
        <Projetos />
      </main>
      <footer>
        <p>© 2026 - Desenvolvido em React</p>
      </footer>
    </div>
  );
}

export default App;