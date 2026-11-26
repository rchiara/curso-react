const ironman = {
    firstName: 'Tony',
    lastName: 'Stark',
    age: 45,
    address: {
        postalCode: 'ABC123',
        city: 'New York'
    }
}
const spiderman = structuredClone(ironman);
spiderman.firstName = 'Peter';
spiderman.lastName = 'Parker';
spiderman.address.city = 'San Jose'
console.log(spiderman, ironman)