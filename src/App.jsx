import { Suspense } from "react";
import "./App.css";
import Bottles from "./components/Bottles/Bottles";


const bottlesPromise = fetch("./bottles.json").then(res => res.json());


function App() {
  return (
    <>
      <h1>By Awsome water Bottles</h1>
      <Suspense fallback={<p>Bottles are loading...</p>}>
        <Bottles bottlesPromise={bottlesPromise}></Bottles>
      </Suspense>
    </>
  );
}

export default App;
