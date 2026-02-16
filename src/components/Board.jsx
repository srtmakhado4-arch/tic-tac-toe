import Square from "./Square";

export default function Board(){
  return(
    <div className="board">
      {Array.from({length:9},(_,i)=>(
        <Square key={i} index={i}/>
      ))}
    </div>
  );
}
