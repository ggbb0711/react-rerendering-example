import './App.css';
import { memo, Profiler, useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <main>
      <BigCountNumber count={count} />
      <button
        onClick={() => setCount(count + 1)}
      >
        Increment
      </button>

      {/* 👇 This fella is new 👇 */}
      <Decoration />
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

const Decoration = (()=> {
  console.log("I'm being rerender")
  return (
    <div className="decoration">
      ⛵️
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
