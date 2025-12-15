import { useState, useEffect } from "react";
import "./App.css";
import AdvancedCounter from "./components/AdvancedCounter";

function App() {
  const localSavedCount = localStorage.getItem("Count") as string;
  const [count, setCount] = useState(() => {
    if (JSON.parse(localSavedCount)[0] != null) {
      return JSON.parse(localSavedCount).at(-1);
    } else {
      return 0;
    }
  });
  const [savedCount, setSavedCount] = useState<number[]>(() => {
    return localSavedCount ? JSON.parse(localSavedCount) : [];
  });
  const [step, setStep] = useState(0);
  const [loading, setLoading] = useState(false);
  useEffect(() => {
    const loadCount = () => {
      setLoading(true)
      try {
        if (savedCount.at(-1) != count) {
          setSavedCount((prevCount) => [...prevCount, count]);
          console.log("useEffect:", savedCount);
        }
      } catch (err) {
        console.log("Error updating Count: ", err);
      } finally {
          const loader = setTimeout(() =>{
      setLoading(false);
      }, 1000)
      }
    };
    loadCount();
  }, [count]);

  useEffect(() => {
    console.log("Saved Count:", savedCount);
    localStorage.setItem("Count", JSON.stringify(savedCount))
  }, [savedCount]);

  return (
    <>
      <AdvancedCounter
        count={count}
        setCount={setCount}
        savedCount={savedCount}
        setSavedCount={setSavedCount}
        step={step}
        setStep={setStep}
        loading={loading}
        setLoading={setLoading}
      />
    </>
  );
}

export default App;
