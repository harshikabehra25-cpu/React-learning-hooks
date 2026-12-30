import { Routes, Route, Link, Outlet } from "react-router";

// TV का डिब्बा (हमेशा दिखेगा)
function TV() {
  return (
    <div>
      <h1>📺 मेरा TV</h1>
      <Link to="/tv/cartoon">Cartoon</Link> |{" "}
      <Link to="/tv/songs">Songs</Link> |{" "}
      <Link to="/tv/news">News</Link>

      <hr />
      <Outlet />   {/* ← TV की स्क्रीन */}
    </div>
  );
}

// स्क्रीन पर दिखने वाली चीज़ें
function Cartoon() {
  return <p>🐭 कार्टून चल रहा है</p>;
}

function Songs() {
  return <p>🎵 गाना चल रहा है</p>;
}

function News() {
  return <p>newsssssssssssss</p>;
}


function App() {
  return (
    <Routes>
      <Route path="/tv" element={<TV />}>
        <Route path="cartoon" element={<Cartoon />} />
        <Route path="songs" element={<Songs />} />
        <Route path="news" element={<News />} />

      </Route>
    </Routes>
  );
}

export default App;