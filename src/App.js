import "./App.css";
import { useState } from "react";

function App() {
  let [name, setName] = useState("Kaung Htet Zaw"); //[getter, setterFun]
  let [posts, setPosts] = useState([
    {
      id: 1,
      title: "First Post",
    },
    {
      id: 2,
      title: "Second Post",
    },
    {
      id: 3,
      title: "Third Post",
    },
  ]);
  let changeName = () => {
    setName("Aung Aung");
    console.log(name);
  };
  return (
    <div className="app">
      <h1>Hello {name}</h1>
      <button onClick={changeName}>Change Name</button>

      <h1>Posts</h1>
      <ul>
        {posts.map((post) => (
          <li key={post.id}>{post.title}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;
