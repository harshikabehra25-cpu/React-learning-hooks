function LikeButton() {
  const [count, setCount] = useState(0);
  function badhao() { setCount(count + 1); }
  function ghatao() { setCount(count - 1); }
  function reset() { setCount(0); }
  // ...
}

function CartCounter() {
  const [count, setCount] = useState(0);   // वही code फिर से!
  function badhao() { setCount(count + 1); }
  function ghatao() { setCount(count - 1); }
  function reset() { setCount(0); }
  // ...
}