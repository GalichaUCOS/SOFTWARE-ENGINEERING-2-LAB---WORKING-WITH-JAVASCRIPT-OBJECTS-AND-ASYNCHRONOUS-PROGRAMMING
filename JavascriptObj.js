const pokemon = [
    {pokedexNo: 144, name: "Articuno", type: ["Ice", "Flying"]},
    {pokedexNo: 146, name: "Zapdos", type: ["Electric", "Flying"]},
    {pokedexNo: 146,name: "Moltres", type: ["Fire", "Flying"]},
    {pokedexNo: 150, name: "Mewtwo", type: ["Psychic"]},
    {pokedexNo: 151, name: "Mew", type: ["Psychic"]},

];

const allPokedexAtLeast100 = pokemon.every(p => typeof p.pokedexNo === 'number' && p.pokedexNo >= 100);
console.log(allPokedexAtLeast100); 



