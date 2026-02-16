import {GameProvider} from "./context/GameContext";
import Board from "./components/Board";
import Status from "./components/Status";
import Controls from "./components/Controls";
import "./styles.css";

export default function App(){
  return(
    <GameProvider>
      <div className="container">
        <h1>Tic Tac Toe</h1>
        <Status/>
        <Board/>
        <Controls/>
      </div>
    </GameProvider>
  );
}
