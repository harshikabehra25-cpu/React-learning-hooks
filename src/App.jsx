import { useState, useCallback, memo } from "react";

const Child = memo(function Child({ onClick }) {
  console.log("Child दोबारा बना");
  return <button onClick={onClick}>Child बटन</button>;
});

function App() {
  const [count, setCount] = useState(0);

  const handleClick = useCallback(() => {
    console.log(count);
  }, [count]);

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Count बढ़ाओ</button>
      <Child onClick={handleClick} />
    </div>
  );
}

export default App;