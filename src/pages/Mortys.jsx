
import React, { useEffect, useState } from 'react';
import CharacterCard from '../components/CharacterCard';

export default function Ricks() {
  const [ricks, setRicks] = useState([]);

  useEffect(() => {
    fetch('https://rickandmortyapi.com/api/character/?name=morty')
      .then(res => res.json())
      .then(data => setRicks(data.results));
  }, []);

  return (
    <div>
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center' }}>
        {ricks.map(rick => (
          <CharacterCard key={rick.id} character={rick} />
        ))}
      </div>
    </div>
  );
}
