import { useState, useEffect} from "react";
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

  
  const handleKeyDown = (event: KeyboardEvent) => {
    if (event.key === 'ArrowUp') {
      setCount((prevCount: number) => prevCount + step);
    } else if (event.key === 'ArrowDown' && (count >= step)) {
      setCount((prevCount: number) => prevCount - step);
    } else if (event.key === 'ArrowDown' && !(count >= step)) {
      alert("You cannot have a negative number!")
    }
  }

  useEffect(() => {
    const loadCount = () => {
      setLoading(true)
      try {
        if (savedCount.at(-1) != count) {
          setSavedCount((prevCount) => [...prevCount, count]);
        }
      } catch (err) {
        console.log("Error updating Count: ", err);
      } finally {
          const loader = setTimeout(() =>{
      setLoading(false);
      }, 1000)

      return () => {
      clearTimeout(loader);
    };
      }
    };
    loadCount();
  }, [count]);

  useEffect(() => {
    localStorage.setItem("Count", JSON.stringify(savedCount))
  }, [savedCount]);

  useEffect(() => {
    document.addEventListener('keydown', handleKeyDown);

    return () => {

      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [handleKeyDown, step])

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
