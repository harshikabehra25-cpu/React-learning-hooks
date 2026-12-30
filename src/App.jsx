import { useState } from "react";

function useToggle(start = false) {
  const [value, setValue] = useState(start);

  function toggle() {
    setValue(!value);
  }

  return [value, toggle];
}

function App() {
  const [dikhao, badlo] = useToggle(false);

  return (
    <div>
      <button onClick={badlo}>{dikhao ? "छुपाओ" : "दिखाओ"}</button>
      {dikhao && <p>नमस्ते! मैं छुपा हुआ text हूँ 🎈</p>}
    </div>
  );
}

export default App;