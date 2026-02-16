import {useGame} from "../context/GameContext";

export default function Square({index}){
  const {state,dispatch}=useGame();
  return(
    <div className="square" onClick={()=>dispatch({type:"MAKE_MOVE",index})}>
      {state.board[index]}
    </div>
  );
}
