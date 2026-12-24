import { useState, useEffect } from "react";

function Advice() {
  const [advice, setAdvice] = useState("Loading...");

  function getAdvice() {
    fetch("https://api.adviceslip.com/advice")
      .then((res) => res.json())
      .then((data) => setAdvice(data.slip.advice));
  }

  useEffect(() => {
    getAdvice();
  }, []);

  return (
    <div>
      <p>{advice}</p>
      <button onClick={getAdvice}>नई सलाह</button>
    </div>
  );
}

export default Advice;
