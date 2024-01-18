import React from 'react';
import { Link } from 'react-router-dom';

const GameBox = ({ mapId, mapName }) => {
    return (
        <div>
            <Link to={`/${mapId}`}>
                <div style={{ border: '1px solid #ccc', padding: '10px', margin: '10px', textAlign: 'center',
                background: "gray", color: "lime"}}>
                    <p>{mapName}</p>
                </div>
            </Link>
        </div>
    );
};

export default GameBox;