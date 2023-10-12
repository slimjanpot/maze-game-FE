import {useState} from "react";

function HelloWorld({personName}){

    const [counter, setCounter] = useState(0)

    function incrementCounter(){
        setCounter(counter +1)
    }

    return (
        <>
            <p>Hello { personName}!</p>
            <button type="button" onClick={incrementCounter}>Current counter: {counter}</button>
        </>
    )
}
export default HelloWorld