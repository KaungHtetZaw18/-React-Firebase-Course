import "./App.css";
import { useState } from "react";
import Navbar from "./components/Navbar";
import PostsList from "./components/PostsList";
import PostForm from "./components/Postform";
import Modal from "./components/Modal";

function App() {
  let [showModal, setShowModal] = useState(false);
  let [posts, setPosts] = useState([
    {
      id: 1,
      title: "First Post",
      status: "Upcoming",
    },
    {
      id: 2,
      title: "Second Post",
      status: "Dropped",
    },
  ]);

  let addPost = (post) => {
    setPosts((prevState) => [...prevState, post]);
    setShowModal(false);
  };

  return (
    <>
      <Navbar setShowModal={setShowModal} />
      <PostsList posts={posts} />
      {/* <Modal>
        <h1>Zoom class is available now.</h1>
        <p>
          Feel free to <a href="#">join</a> here
        </p>
      </Modal> */}
      {showModal && (
        <Modal setShowModal={setShowModal}>
          <PostForm addPost={addPost} />
        </Modal>
      )}
    </>
  );
}
export default App;
