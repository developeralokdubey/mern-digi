const smartPhones = [
    {
        brand: 'nothing',
        model: 'phone 2',
        price: 50000,
        colors: ['black', 'white', 'blue']
    },
    {
        brand: 'oneplus',
        model: '13R',
        price: 40000,
        colors: ['red', 'black', 'blue']
    },
    {
        brand: 'vivo',
        model: 'T2 Pro',
        price: 25000,
        colors: ['silver', 'blue']
    },
    {
        brand: 'Samsung',
        model: 'J7',
        price: 15000,
        colors: ['black', 'gold']
    },
];

const brands = smartPhones.map((phone) => {
    return phone.brand;
});

console.log(brands);

// create array of all prices in number

const prices = smartPhones.map((phone) => {
    return phone.price;
});

console.log(prices);

const budgetPhones = smartPhones.filter((phone) => {
    return phone.price < 30000;
});

console.log(budgetPhones);

console.log((['a', 'b', 'c']).includes('A'));

const blackPhones = smartPhones.filter((phone) => {
    return phone.colors.includes('black');
});

console.log(blackPhones);

// console.log( Array.isArray({a:3}) );
console.log( typeof NaN );
console.log( undefined + 1 );


console.log( 1 == '1' );
console.log( 1 === '1' );
console.log( 1 === 1 );

console.log( 1 + '1' );
console.log( 1 + '1' + 1 );
console.log( 1 + 1 + '1' );
console.log( 1 + 1 + 'abc' );