import "./App.css";
import TripList from "./components/TripList";
import { useState } from "react";
function App() {
  let [show, setShow] = useState(true);

  return (
    <>
      <button onclick={() => setShow(false)}>hide trips</button>
      {show && <TripList />}
    </>
  );
}

export default App;
