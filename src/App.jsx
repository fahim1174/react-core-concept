import "./App.css";
import Batsman from "./batsman";
import Count from "./count";

function App() {
  function handelclicked() {
    alert("i am clicked");
  }
  const handelclicked3 = () => {
    alert("yes");
  };
  const hendel5 = (num) => {
    const newnumber = num + 5;
    alert(newnumber);
  };
  return (
    <>
      <h3>Vite + React</h3>
      <Batsman></Batsman>

      <Count></Count>

      {/* <button onclick="handelclicked">click me</button> */}
      <button onClick={handelclicked}>click me</button>

      {/* <button onClick={function handelclicked(){alert('clicked')}}>click me2</button> */}

      <button onClick={handelclicked3}>clicked 3</button>

      <button
        onClick={() => {
          alert("wait");
        }}
      >
        clicked 4
      </button>

      <button onClick={() => hendel5(10)}>add5</button>
    </>
  );
}

export default App;
