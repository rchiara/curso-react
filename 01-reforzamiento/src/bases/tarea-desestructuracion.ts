// function useState(valor: string) {
//     return [valor, (valorAImprimir: string) => {
//         console.log(valorAImprimir);
//     }] as const;
// }

const useState = (value: string) => {
    return [value, (newValue: string) => {
        console.log(newValue);
    }] as const;
};


const [name, setName] = useState('Goku');
console.log(name);       // Goku
setName('Vegeta');       // Imprime "Vegeta"