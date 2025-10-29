import React, { useState, useEffect } from "react";

function App() {
  const [tab, setTab] = useState("users"); // 'users' | 'posts' | 'comments'
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);

  // Fetch data whenever tab changes
  useEffect(() => {
    setLoading(true);
    let url = "";

    if (tab === "users") url = "https://jsonplaceholder.typicode.com/users";
    if (tab === "posts") url = "https://jsonplaceholder.typicode.com/posts";
    if (tab === "comments") url = "https://jsonplaceholder.typicode.com/comments";

    fetch(url)
      .then((res) => res.json())
      .then((d) => {
        setData(d.slice(0, 10)); // limit to first 10 for simplicity
        setLoading(false);
      });
  }, [tab]); // 🔁 runs every time 'tab' changes

  return (
    <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
      <h1>React useEffect Tabs Example</h1>

      {/* Tabs */}
      <div style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
        <button onClick={() => setTab("users")}>Users</button>
        <button onClick={() => setTab("posts")}>Posts</button>
        <button onClick={() => setTab("comments")}>Comments</button>
      </div>

      {/* Data */}
      {loading ? (
        <p>Loading {tab}...</p>
      ) : (
        <ul>
          {data.map((item) => (
            <li key={item.id}>
              {tab === "users" && <>{item.name}</>}
              {tab === "posts" && <>{item.title}</>}
              {tab === "comments" && <>{item.body}</>}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default App;
