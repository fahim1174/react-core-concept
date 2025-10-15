import { useState } from "react";

export default function Count() {
  const [Count, setcount] = useState(0);
  const countstyle = {
    border: "2px solid red",
  };
  const handeladd = () => {
    const newcount = Count + 1;
    setcount(newcount);
  };
  return (
    <div style={countstyle}>
      <h3>Count : {Count}</h3>
      <button onClick={handeladd}>add</button>
    </div>
  );
}
