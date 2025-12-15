import type { AdvancedCounterProps } from "../assets/types";

const AdvancedCounter: React.FC<AdvancedCounterProps> = ({
  count,
  setCount,
  savedCount,
  setSavedCount,
  step,
  setStep,
  loading
}) => {
  const handleDecrement = () => {
    if(count >= step){
    setCount(prevCount => prevCount - step)
    } else{
      alert("You can't have a negative number!")
    }
  };

  const handleIncrement = () => {
    setCount(prevCount => prevCount + step)
  };

  const handleStepChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const newStep = event.target.value;
    setStep((prevStep) => parseInt(newStep));
  };

  const handleReset = () => {
    setCount(prevCount => 0)
    setSavedCount(prevCount => [0])
    console.log("handle reset:", savedCount)
  };


  return (
    <div className="advanced-counter">
      <h3>Counter</h3>
      <h1>Current Count:{count}</h1>
      <button onClick={handleDecrement}
      disabled={count<=0}>Decrement</button>
      <button onClick={handleIncrement}>Increment</button>
      <button onClick={handleReset}
      disabled={count==0 && (savedCount.length == 1)}>Reset</button>
      <div>
        <label htmlFor="step-value">Step Value:</label>
        <input
          type="number"
          id="step-value"
          name="step"
          value={step}
          onChange={handleStepChange}
        />
      </div>
      <p>Press "up" key to increment and "down" key to decrement!</p>
      {loading && <p>Loading count...</p>}
      <h3>Count History:</h3>
      {savedCount.map((count) => (
        <div>{count}</div>
      ))}
    </div>
  );
};

export default AdvancedCounter;
