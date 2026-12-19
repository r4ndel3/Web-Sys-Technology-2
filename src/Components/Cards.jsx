import React from 'react'
import './Cards.css'

const Cards = ({ dragonballData }) => {
  return (
    <div className='cards-container'>
      {dragonballData?.map((character) => (
        <div className='card' key={character.id}>
          <img
            src={character.image || character.images?.[0]}
            alt={character.name}
          />
          <h2>{character.name}</h2>
          <p>{character.ki || character.bounty || character.personal?.clan}</p>
        </div>
      ))}
    </div>
  )
}

export default Cards