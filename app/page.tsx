"use client";
import React from 'react';
import SearchBar from './components/SearchBar';
import { fetchPokemon } from './utils/fetchPokemon';

interface Pokemon {
    name: string;
    height: number;
    weight: number;
    sprites: {
      front_default: string;
    };
    types: Array<{
      slot: number;
      type: {
        name: string;
        url: string;
      };
    }>;
    moves: Array<{
      move: {
        name: string;
        url: string;
      };
    }>;
  }

export default function Home() {

  const [query, setQuery] = React.useState('');
  const [pokemon, setPokemon] = React.useState<Pokemon | null>(null);
  const [loading, setLoading] = React.useState(false);
  // set the loading to false because of the true below
  const [errors, setErrors] = React.useState('');

  async function handleSearch() {
  console.log('Search triggered for:', query);
  if (!query) return;

  setLoading(true);
  setErrors('');
  setPokemon(null);

  try {
    const data = await fetchPokemon(query);
    console.log('Pokemon data received:', data);
    setPokemon(data);
  } catch (err) {
    console.error('Error fetching Pokemon:', err);
    setErrors('Pokemon not found. Please try again.');
  } finally {
    setLoading(false);
  }
}

  return (
    // THE PREMIERE SEARCH APP WHICH FUNCTIONS BY CALLLING AN API
    <div className="">
      <SearchBar 
        value={query} 
        onChange={setQuery} 
        onSearch={handleSearch} 
      />

      <div>
        {loading && <p>Loading...</p>}
        
        {errors && <p className=" text-red-900">{errors}</p>}
        
        {pokemon && (
          <div className="mt-0 text-center">
            <h2 className="text-2xl font-bold capitalize">{pokemon.name}</h2>
            {pokemon.sprites?.front_default && (
              <img src={pokemon.sprites.front_default} alt={pokemon.name} className="w-48 h-48 mx-auto my-2" />
            )}
            <p><strong>Height:</strong> {pokemon.height}</p>
            <p><strong>Weight:</strong> {pokemon.weight}</p>


            <p className="text-gray-700 mt-0"><strong>Types:</strong> <span className="text-blue-600 font-semibold">{pokemon.types.map((t: { type: { name: string } }) => t.type.name).join(', ')}</span></p>

            <p className="text-gray-700 mt-0"><strong>Moves:</strong> <span className="text-purple-600 font-semibold">{pokemon.moves.slice(0, 5).map((m: { move: { name: string } }) => m.move.name).join(', ')}</span></p>
            
          </div>
        )}
      </div>

      {/* <footer className="absolute bottom-0 left-0"> &copy; 2026 Swalla.</footer> */}
    </div>
  );
}
