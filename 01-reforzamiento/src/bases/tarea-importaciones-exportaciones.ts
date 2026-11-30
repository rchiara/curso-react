import { heroes, Owner } from "../data/heroes.data"

const getHeroesByOwner = (owner: Owner) => {
    const s = heroes.filter(heroe => {
        return heroe.owner === owner;
    });
    return s;
}

console.log(getHeroesByOwner(Owner.Marvel));  