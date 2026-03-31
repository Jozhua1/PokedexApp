const BASE_URL = "https://pokeapi.co/api/v2";

export const fetchPokemonList = async (limit = 151, offset = 0) => {
  const res = await fetch(
    `${BASE_URL}/pokemon?limit=${limit}&offset=${offset}`,
  );
  const data = await res.json();
  return data.results;
};

export const fetchPokemonDetail = async (name: string) => {
  const res = await fetch(`${BASE_URL}/pokemon/${name}`);
  return res.json();
};

export const fetchPokemonSpecies = async (id: number) => {
  const res = await fetch(`${BASE_URL}/pokemon-species/${id}`);
  return res.json();
};

export const fetchEvolutionChain = async (url: string) => {
  const res = await fetch(url);
  return res.json();
};
