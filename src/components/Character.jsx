import React from 'react';
import styles from './Character.module.css'
function Character(){

    return (
        <div id="pane" className={styles.pane}>
            <div id="box" className={styles.box}>
                <p>Hello</p>
            </div>
        </div>
    )
}

export default Character