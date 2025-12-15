import type { AdvancedCounterProps } from "../assets/types";

const AdvancedCounter: React.FC<AdvancedCounterProps> = ({
  count,
  setCount,
  savedCount,
  setSavedCount,
  step,
  setStep,
  loading,
  setLoading
}) => {
  const handleDecrement = () => {
    setCount(prevCount => prevCount - step)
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
      <button onClick={handleDecrement}>Decrement</button>
      <button onClick={handleIncrement}>Increment</button>
      <button onClick={handleReset}>Reset</button>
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
      {loading && <p>Loading count...</p>}
      <h3>Count History:</h3>
      {savedCount.map((count) => (
        <div>{count}</div>
      ))}
    </div>
  );
};

export default AdvancedCounter;
