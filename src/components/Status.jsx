import {useGame} from "../context/GameContext";

export default function Status(){
  const {state}=useGame();
  if(state.winner) return <h2>Winner: {state.winner}</h2>;
  if(state.draw) return <h2>Draw!</h2>;
  return <h2>Next Player: {state.currentPlayer}</h2>;
}
