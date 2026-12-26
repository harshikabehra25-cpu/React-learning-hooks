import { useReducer } from "react";

function reducer(state, action) {
  switch (action.type) {
    case "badhao":
      return state + 1;
    case "2badhao":
      return state + 2;
    case "ghatao":
      return state - 1;
    case "reset":
      return 0;
    default:
      return state;
  }
}

function Counter() {
  const [count, dispatch] = useReducer(reducer, 0);

  return (
    <div>
      <p>{count}</p>
      <button onClick={() => dispatch({ type: "badhao" })}>plus1</button>
      <button onClick={() => dispatch({ type: "2badhao" })}>plus2</button>

      <button onClick={() => dispatch({ type: "ghatao" })}>minus1</button>
      <button onClick={() => dispatch({ type: "reset" })}>Reset</button>
    </div>
  );
}

export default Counter;