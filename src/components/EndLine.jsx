import React, { useState, useEffect } from "react";
import styles from "./EndLine.module.css";

function EndLine({ onCollision }) {

    const [position, setPosition] = useState({ top: 300, left: 300 });

    useEffect(() => {
        const endLineElement = document.getElementById("endLine");

        const checkCollision = () => {
            const characterElement = document.getElementById("box");

            if (characterElement) {
                const characterRect = characterElement.getBoundingClientRect();
                const endLineRect = endLineElement.getBoundingClientRect();

                // Check for collision
                if (
                    characterRect.right >= endLineRect.left &&
                    characterRect.left <= endLineRect.right &&
                    characterRect.bottom >= endLineRect.top &&
                    characterRect.top <= endLineRect.bottom
                ) {
                    onCollision();
                }
            }
        };
        const handleKeyDown = () => {
            checkCollision();
        };

        const handleCharacterMove = () => {
            checkCollision();
        };

        document.addEventListener("keydown", handleKeyDown);
        document.addEventListener("characterMove", handleCharacterMove);

        return () => {
            document.removeEventListener("keydown", handleKeyDown);
            document.removeEventListener("characterMove", handleCharacterMove);
        };
    }, [onCollision]);

    return (
        <div
            id="endLine"
            className={styles.endLine}
            style={{ top: `${position.top}px`, left: `${position.left}px` }}
        >
            End Line
        </div>
    );
}

export default EndLine;