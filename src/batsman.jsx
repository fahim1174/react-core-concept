import { useState } from "react";

export default function Batsman() {
  const [runs, setruns] = useState(0)

  const handelSingles = ()=>{
    const newrun = runs + 1;
    setruns(newrun)
  }

  const handelfour = ()=>{
    const updaterun = runs + 4;
    setruns(updaterun)
  }

  const handelsix = ()=>{
    const updaterun = runs + 6;
    setruns(updaterun)
  }
  return (
    <div>
      <h3>Player : Bangladeshi Batsman</h3>
      <h1>Score : {runs}</h1>
      <button onClick={handelSingles}>Singles</button>
      <button onClick={handelfour}>Four</button>
      <button onClick={handelsix}>Six</button>
    </div>
  );
}
