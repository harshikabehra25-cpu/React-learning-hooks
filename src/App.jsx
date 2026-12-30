import { useState } from "react";

// डिब्बा (Custom Hook)
function useCounter() {
  const [count, setCount] = useState(0);

  function badhao() { setCount(count + 1); }
  function reset()   { setCount(0); }
  function doBadhao() { setCount(count + 2); }


  return { count, badhao, reset,doBadhao };
}

// Component 1
function LikeButton() {
  const { count, badhao, reset,doBadhao } = useCounter();

  return (
    <div>
      <p>Likes: {count}</p>
      <button onClick={badhao}>Like 👍</button>
      <button onClick={reset}>Reset</button>
      <button onClick={doBadhao}>+2</button>
    </div>
  );
}

// Component 2
function CartCounter() {
  const { count, badhao, doBadhao } = useCounter();

  return (
    <div>
      <p>Items: {count}</p>
      <button onClick={badhao}>+</button>
      <button onClick={doBadhao}>+2</button>
    </div>
  );
}

// दोनों को screen पर दिखाना
function App() {
  return (
    <div>
      <LikeButton />
      <CartCounter />
    </div>
  );
}

export default App;