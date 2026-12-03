const marvel_heros=["thor", "Ironman", "Spiderman"]
const dc_heros=["Superman","flash", "batman"]

// marvel_heros.push(dc_heros)//the whole dc_heros is being added as a new value

// console.log(marvel_heros[3][1])

// const allHeros= marvel_heros.concat(dc_heros)
// console.log(allHeros)

const all=[...marvel_heros, ...dc_heros]
console.log(all)
//also checkout flat(infinity) to make nested array elemts individual
//Array.from("SWATI")converts the string to alrray