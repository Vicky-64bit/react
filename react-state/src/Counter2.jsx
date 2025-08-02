import { useState, useEffect } from "react"

export default function Counter2() {

    let [countx, setCountx] = useState(0);
    let [county, setCounty] = useState(0);

    let incCountx = () => {
        setCountx(currCount => currCount + 1);
    };
    let incCounty = () => {
        setCounty(currCount => currCount + 1);
    };

    useEffect(
        function printsomething() {
            console.log("This is side effect");
        },
        [] //empty array for execution on first time and name of component to execute when component is re-rendered
    );

    return (
        <div>
            <h3>countx = {countx} </h3>
            <button onClick={incCountx} >+1</button>
            <h3>county = {county} </h3>
            <button onClick={incCounty} >+1</button>
        </div>
    )
}