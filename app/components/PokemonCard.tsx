import React from 'react'

interface StatsBarProps {
  pokemon: any;
  t: any;
}

export const PokemonCard = ({ pokemon, t }: StatsBarProps) => {
  return (
    <div>
        <h2>{pokemon.name.toUpperCase()}</h2>

        <img
            src={pokemon.sprites.front_default}
            alt={pokemon.name}
        />

        <p>Height: {pokemon.height}</p>
        <p>Weight: {pokemon.weight}</p>
        <p>Moves: {pokemon.moves}</p>
        <p>Pokedex: {pokemon.pokedex}</p>
        <p>Region: {pokemon.region}</p>

        <div>
            {pokemon.types.map((t: { type: { name: string } }) => (
                <span key={t.type.name}>{t.type.name}</span>
            ))}
        </div>
    </div>
  )
}