import React, {useEffect, useState} from 'react';
import styles from './Character.module.css'
function Character({canMove }){

    const [position, setPosition] = useState({ top: 0, left: 0 });

    useEffect(() => {
        const handleKeyDown = (event) => {
            if(canMove ) {
                const step = 10;
                const paneWidth = 700;
                const paneHeight = 700;

                setPosition((prev) => {
                    let newTop = prev.top;
                    let newLeft = prev.left;

                    switch (event.key) {
                        case 'ArrowUp':
                            newTop = Math.max(prev.top - step, 0);
                            break;
                        case 'ArrowDown':
                            newTop = Math.min(prev.top + step, paneHeight - 50); // Adjusted to account for box height
                            break;
                        case 'ArrowLeft':
                            newLeft = Math.max(prev.left - step, 0);
                            break;
                        case 'ArrowRight':
                            newLeft = Math.min(prev.left + step, paneWidth - 50); // Adjusted to account for box width
                            break;
                        default:
                            break;
                    }

                    return {top: newTop, left: newLeft};
                });
            }
        };

        document.addEventListener('keydown', handleKeyDown);

        return () => {
            document.removeEventListener('keydown', handleKeyDown);
        };
    }, [canMove ]);


    return (
        <div id="box" className={styles.box}
             style={{ top: `${position.top}px`, left: `${position.left}px` }}
        >.
        </div>
    )
}

export default Character