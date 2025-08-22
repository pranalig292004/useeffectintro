import { useEffect, useState } from 'react'
import "./counter.css"

function Counter() {
    const [count, setCount] = useState(0);

    useEffect(() => {
        console.log("Counter is mounted");

            return function () {
        console.log("Counter is unmounted");
    }
    }, [])



    useEffect(() => {
        console.log("Counter is increased", count);
    }, [count])

    const handlerCount = () => {
        setCount(count + 1);
    }
    return (
        <div className="div-container">
            <h1>Count : {count}</h1>
            <button onClick={handlerCount}>ADD</button>
        </div>
    )
}

export default Counter