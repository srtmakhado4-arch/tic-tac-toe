export const initialState = {
  board: Array(9).fill(null),
  currentPlayer: "X",
  winner: null,
  draw: false,
  vsComputer: true
};

const winningCombos = [
  [0,1,2],[3,4,5],[6,7,8],
  [0,3,6],[1,4,7],[2,5,8],
  [0,4,8],[2,4,6]
];

function checkWinner(board){
  for(const [a,b,c] of winningCombos){
    if(board[a] && board[a]===board[b] && board[a]===board[c]){
      return board[a];
    }
  }
  return null;
}

function getRandomMove(board){
  const empty = board.map((v,i)=>v===null?i:null).filter(v=>v!==null);
  return empty[Math.floor(Math.random()*empty.length)];
}

export function gameReducer(state, action){
  switch(action.type){
    case "MAKE_MOVE":{
      if(state.winner || state.board[action.index]) return state;
      const newBoard=[...state.board];
      newBoard[action.index]=state.currentPlayer;

      const winner=checkWinner(newBoard);
      const draw=!winner && newBoard.every(cell=>cell!==null);
      let nextPlayer = state.currentPlayer==="X"?"O":"X";

      if(state.vsComputer && nextPlayer==="O" && !winner && !draw){
        const aiMove=getRandomMove(newBoard);
        newBoard[aiMove]="O";
        nextPlayer="X";
      }

      return {
        ...state,
        board:newBoard,
        currentPlayer:nextPlayer,
        winner:checkWinner(newBoard),
        draw:!checkWinner(newBoard)&&newBoard.every(c=>c!==null)
      }
    }
    case "RESET":
      return initialState;
    default:
      return state;
  }
}
