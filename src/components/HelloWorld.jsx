import {useState} from "react";
import Character from "./Character.jsx";
import styles from "./Character.module.css";

function HelloWorld({personName}){

    const [counter, setCounter] = useState(0)

    function incrementCounter(){
        setCounter(counter +1)
    }

    return (
        <div>
            <div>
                <p>Hello { personName}!</p>
                <button type="button" onClick={incrementCounter}>Current counter: {counter}</button>
            </div>
            <div id="pane" className={styles.pane}>
                <Character />
            </div>
        </div>

    )
}
export default HelloWorld