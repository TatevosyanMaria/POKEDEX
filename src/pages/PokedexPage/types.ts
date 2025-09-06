export type Named = { name: string; url: string };

export interface EvolutionNode {
  species: { name: string; url: string };
  evolves_to: EvolutionNode[];
}

export interface EvolutionChain {
  id: number;
  chain: EvolutionNode;
}

export interface PokemonSpecies {
  id: number;
  name: string;

  color: Named | null;
  habitat: Named | null;
  growth_rate: Named | null;

  egg_groups: Named[];
  is_baby: boolean;
  is_legendary: boolean;
  is_mythical: boolean;

  capture_rate: number;
  gender_rate: number;
  base_happiness: number;

  flavor_text_entries: Array<{
    flavor_text: string;
    language: Named;
    version: Named;
  }>;

  genera: Array<{
    genus: string;
    language: Named;
  }>;

  evolution_chain: { url: string } | null;
}

export type PokemonStat = { base_stat: number; stat: { name: string } };
export type PokemonAbility = { ability: { name: string } };
export type PokemonTypeSlot = { slot: number; type: Named };
export type PokemonSprites = {
  front_default?: string;
  other?: {
    ['official-artwork']?: { front_default?: string };
    dream_world?: { front_default?: string };
  };
};

export type PokemonDetails = {
  id: number;
  name: string;
  sprites: PokemonSprites;
  stats: PokemonStat[];
  abilities: PokemonAbility[];
  types: PokemonTypeSlot[];
};

export type Paginated<T> = {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
};

export type NamedAPIResourceList<T = Named> = Paginated<T>;

export type LocationAreaEncounter = {
  location_area: Named;
  version_details: unknown[];
};
