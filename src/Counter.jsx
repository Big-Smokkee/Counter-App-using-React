import { useState } from "react"

export default function Counter({ value }) {
    const [number, setNumber] = useState(0);
    const handleAdd = () => {
        const newNumber = number + 1;
        setNumber(newNumber);
    }
    const handleSubtract = () => {
        const newNumber = number - 1;
        setNumber(newNumber);
    }
    const handleReset = () => {
        const newNumber = 0;
        setNumber(newNumber);
    }
    return (
        <div>
            {
                number === 0 && <h1 style={{ color: "yellow" }}>{number}</h1>
            }
            {
                number > 0 && <h1 style={{ color: "green" }}>{number}</h1>
            }
            {
                number < 0 && <h1 style={{ color: "red" }}>{number}</h1>
            }
            
    
            <button className="btn" onClick={handleSubtract}>Subtract</button>
            <button className="btn" onClick={handleReset}>Reset</button>
            <button className="btn" onClick={handleAdd}>Add</button>
        </div>
    )
}