import "./App.css";
import TripList from "./components/TripList";
import { useEffect, useState } from "react";
function App() {
  let [data, setData] = useState("my data");

  let myFunction = () => {
    setData("update data");
  };

  useEffect(() => {
    myFunction();
    console.log("running");
  }, [myFunction]);
  return (
    <>
      <h1>{data}</h1>
      <TripList />;
    </>
  );
}

export default App;
