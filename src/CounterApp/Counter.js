import { useState } from "react";
import CounterButton from "./CounterButton";


export default function Counter()
{
    const [count, setCount] = useState(0)

    function increamentCounterParentFunction(by)
    {
        setCount( count => count + by);
    }
    function decreamentCounterParentFunction(by)
    {
        setCount( count => count - by >=0 ? count - by :0);
    }

    function resetFunction()
    {
        setCount(0)
    }
    return (
        <>
            <h2>Total Count: <span className="totalCount">{count}</span></h2>
            <CounterButton by={1} increamentMethod={increamentCounterParentFunction} decreamentMethod={decreamentCounterParentFunction}/>
            <CounterButton by={2} increamentMethod={increamentCounterParentFunction} decreamentMethod={decreamentCounterParentFunction}/>
            <CounterButton by={5} increamentMethod={increamentCounterParentFunction} decreamentMethod={decreamentCounterParentFunction}/>
            <div style={{ textAlign: "center", marginTop: "20px" }}>
            <button className="resetBtn" onClick={resetFunction}>Reset Button</button>
            </div>
        </>
    )
}