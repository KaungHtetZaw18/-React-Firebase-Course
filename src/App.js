import "./App.css";
import { useState } from "react";
import Navbar from "./components/Navbar";
import PostsList from "./components/PostsList";
import Modal from "./components/Modal";

function App() {
  let [showModal, setShowModal] = useState();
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
        <Modal danger>
          <h1>Terms and Conditions</h1>
          <p>
            Lorem ipsum, dolor sit amet consectetur adipisicing elit. Quasi nemo
            saepe, vero voluptatum molestiae repudiandae recusandae ut laborum
            magnam suscipit totam culpa aspernatur odit libero et! Laboriosam
            facilis placeat accusantium?
          </p>
          <button onClick={() => setShowModal(false)}>Close</button>
        </Modal>
      )}
    </>
  );
}
export default App;
