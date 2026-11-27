const person = {
    name: 'Tony',
    age: 45,
    key: 'Ironman'
};

const { key, name: ironmanName, age } = person;



// const name = person.name;
// const age = person.age;
// const key = person.key;

console.log({ ironmanName, age, key });


interface Hero {
    name: string;
    age: number;
    key: string;
    rank?: string;
}

const useContext = ({ name, age, key, rank = 'sin rango' }: Hero) => {

    return {
        keyName: key,
        user: {
            name,
            age
        },
        rank: rank
    };
}

const { rank, keyName, user } = useContext(person);

const { name } = user;
// rank, keyname,name
console.log({ rank, keyName, name });