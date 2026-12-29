import { useState, useMemo } from "react";

function App() {
  const [search, setSearch] = useState("");
  const [count, setCount] = useState(0);

const fruits = ["Apple", "Banana", "Mango", "Orange", "Grapes", "Papaya", "Avocado"];
  const filtered = useMemo(() => {
    console.log("Filter चला");
    return fruits.filter((f) =>
      f.toLowerCase().includes(search.toLowerCase())
    );
  }, [search]);

  return (
    <div>
      <input
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="फल खोजो"
      />
      <button onClick={() => setCount(count + 1)}>Clicks: {count}</button>

      <ul>
        {filtered.map((f) => (
          <li key={f}>{f}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;