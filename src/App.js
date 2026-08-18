import './App.css';
import { Profiler, useState } from 'react';
let exampleObj = {count:0}

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <main>
      <BigCountNumber count={count} />
      <button
        onClick={() => {
          setCount(count + 1)
        }}
      >
        Increment
      </button>
      <button onClick={()=>{exampleObj = {count: exampleObj.count+1}}}>
        Click on me, I will change decoration prop but won't rerender it
      </button>

      {/* 👇 This fella is new 👇 */}
      <Decoration exampleObj={exampleObj}/>
    </main>
  );
}

function BigCountNumber({ count }) {
  return (
    <p>
      <span className="prefix">Count:</span>
      {count}
    </p>
  );
}

const Decoration = (({exampleObj})=> {
  console.log("I'm being rerender")
  return (
    <div className="decoration">
      ⛵️
      <p>Example obj: {exampleObj.count}</p>
    </div>
  );
})

function App() {
  return (
    <>
      <Profiler>
        <Counter />
        <footer>
          <p>Copyright 2022 Big Count Inc.</p>
        </footer>
      </Profiler>
    </>
  );
}

export default App;
