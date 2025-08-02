import { useState } from "react";

export default function Counter() {
    let [count, setCount] = useState(0); //initialization --Any function can also used to initialize value;
    console.log("component is rendered!");
    console.log("component was re-rendered");//component is only re-rendered when there is any change in state value
    console.log(`count = ${count}`);
    

    let incCount = () => {
        setCount(count + 1); //Value doesn't increase on this function call actually it increase on re-render
        // console.log(`inside incCount, count = ${count}`);
        //Using callbacks
        // setCount((currCount) =>{
        //    return currCount+1;
        // });
        // setCount((currCount) =>{
        //    return currCount+1;
        // });
        //When value doesnot depend on count
        // setCount(25);

    }

    return (
        <div>
            <h3>Count = {count}</h3>
            <button onClick={incCount}>Increase Count</button>
        </div>
    );
}