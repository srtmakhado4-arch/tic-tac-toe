import {useGame} from "../context/GameContext";

export default function Controls(){
  const {dispatch}=useGame();
  return(
    <button className="reset" onClick={()=>dispatch({type:"RESET"})}>
      Restart Game
    </button>
  );
}
