export async function fetchPokemon (name: string) {
    try {
        const res = await fetch (
            `https://pokeapi.co/api/v2/pokemon/${name.toLowerCase()}`
        );

        if (!res.ok) {
            throw new Error('This Pokémon does not exist');
        }

        return await res.json();
        } catch (error) {
            console.error(error);
            
        return null; // or handle fallback UI
    }
}