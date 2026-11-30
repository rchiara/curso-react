import { heroes, type Hero } from "../data/heroes.data";
// import { heroes as misHeroesFavoritos } from "../data/heroes.data";

const getHoreById = (id: number): Hero | undefined => {
    const hero = heroes.find((hero) => {
        return hero.id === id;
    });
    // if (!hero) {
    //     throw new Error(`no existe un héroe con el id ${id}`)
    // }
    return hero;
}

console.log(getHoreById(7));