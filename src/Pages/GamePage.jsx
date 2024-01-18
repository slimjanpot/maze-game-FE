import React, {useState} from 'react';
import GameBox from "../components/GameBox.jsx";

const GamePage = () => {
    const initialMaps  = [
        { id: "Hello-World", name: 'Map One' },
        { id: "Map2", name: 'Map Two' },
    ];

    const [maps, setMaps] = useState(initialMaps);
    const [searchTerm, setSearchTerm] = useState('');

    const filteredMaps = maps.filter((map) =>
        map.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const handleSearchChange = (e) => {
        setSearchTerm(e.target.value);
    };

    return (
        <div>
            <h1 style={{ color: 'white' }}>All Maps</h1>
            <p>pick a map to play with</p>
            <div>
                <input
                    type="text"
                    placeholder="Search maps by name..."
                    value={searchTerm}
                    onChange={handleSearchChange}
                />
            </div>
            <div style={{padding: '20px', display: 'flex', flexWrap: 'wrap' }}>
                {filteredMaps.map((map) => (
                    <GameBox key={map.id} mapId={map.id} mapName={map.name} />
                ))}
            </div>
        </div>
    );
};

export default GamePage;