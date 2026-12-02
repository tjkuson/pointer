import { useReducer } from "react";
import "./App.css";
import Allocation from "./components/Allocation";
import Footer from "./components/Footer";
import FullScale from "./components/FullScale";
import ScaleSelection from "./components/ScaleSelection";
import { scales } from "./data/scales";
import { initSearch, searchReducer } from "./search";

export default function App() {
  const [{ scale, step, scaleShown }, dispatch] = useReducer(searchReducer, "speaker", initSearch);

  return (
    <>
      <main>
        <h1>Pointer</h1>
        <p>
          Allocate debate points quickly and thoroughly using a{" "}
          <a href="https://en.wikipedia.org/wiki/Binary_search" rel="noopener noreferrer">
            binary search
          </a>
          !
        </p>

        <div className="content-container">
          <ScaleSelection
            value={scale}
            onChange={(newScale) => {
              dispatch({ type: "changeScale", scale: newScale });
            }}
          />
          <Allocation scale={scale} step={step} dispatch={dispatch} />
          <FullScale
            brackets={scales[scale]}
            shown={scaleShown}
            onToggle={() => {
              dispatch({ type: "toggleScale" });
            }}
          />
        </div>
      </main>

      <Footer />
    </>
  );
}
