import type { AdvancedCounterProps } from "../assets/types";

const AdvancedCounter: React.FC<AdvancedCounterProps> = ({
  count,
  setCount,
  savedCount,
  setSavedCount,
  step,
  setStep,
}) => {
  const handleDecrement = () => {
    setCount(prevCount => count - step)
  };

  const handleIncrement = () => {
    setCount(prevCount => count + step)
  };

  const handleStepChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const newStep = event.target.value;
    setStep((prevStep) => parseInt(newStep));
  };

  const handleReset = () => {}; //Have a map function to display the count history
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
      <h3>Count History:</h3>
      {savedCount.map((count) => (
        <span>{count}</span>
      ))}
    </div>
  );
};

export default AdvancedCounter;
