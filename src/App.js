import { logo } from './logo.svg';
import './App.css';
import Board from './TicTacToeGame/Board';
import Square from './TicTacToeGame/square';
function App() {
  return (
    <div className="App">
      <header className='app-header'>
        Tic Tac Toe Game
      </header>
      <Board />
    </div>
  );
}

export default App;
