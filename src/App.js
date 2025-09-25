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
  let deletePost = (id) => {
    setPosts((prevState) => prevState.filter((post) => post.id !== id));
  };
  return (
    <div className="app">
      <h1>Hello {name}</h1>
      <button onClick={changeName}>Change Name</button>

      <h1>Posts</h1>
      <ul>
        {!!posts.length &&
          posts.map((post) => (
            <li key={post.id}>
              {post.title}{" "}
              <button onClick={() => deletePost(post.id)}>delete</button>
            </li>
          ))}
        {!posts.length && <p>No Post Available</p>}
      </ul>
    </div>
  );
}

export default App;
