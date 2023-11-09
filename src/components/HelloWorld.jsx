import {useState} from "react";
import Character from "./Character.jsx";

function HelloWorld({personName}){

    const [counter, setCounter] = useState(0)

    function incrementCounter(){
        setCounter(counter +1)
    }

    return (
        <div>
            <p>Hello { personName}!</p>
            <button type="button" onClick={incrementCounter}>Current counter: {counter}</button>
            <div>
                <Character />
            </div>
        </div>

    )
}
export default HelloWorld