

export interface AdvancedCounterProps{
    count: number,
    setCount: React.Dispatch<React.SetStateAction<number>>
    savedCount: number[],
    setSavedCount: React.Dispatch<React.SetStateAction<number[]>>,
    step:number,
    setStep: React.Dispatch<React.SetStateAction<number>>
    loading: boolean,
    setLoading: React.Dispatch<React.SetStateAction<boolean>>
}