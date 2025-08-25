const { EventEmitter } = require('events');
 
const myEventEmitter = new EventEmitter();
 
console.log('Event listeners have been executed!');
console.log('-----------------------------\n');
const birthdayEventListener = (name) => {
  console.log(`Happy birthday ${name}!`);
}

const oldEventListener = (data) => {
  console.log(`Dimas year old ${data.old}!`);
}


myEventEmitter.on('birthday', birthdayEventListener);

myEventEmitter.on('old', oldEventListener);

 
myEventEmitter.emit('birthday', 'Dimas');
myEventEmitter.emit('old', {old : 14});

console.log('-----------------------------\n');
console.log('Event listeners have been executed!');

const makeCoffee = (name) => {
    console.log(`Kopi ${name} telah dibuat!`);
};
 
const makeBill = (price) => {
    console.log(`Bill sebesar ${price} telah dibuat!`);
}

const onCoffeeOrderedListener = ({ name, price }) => {
    makeCoffee(name);
    makeBill(price);
}

myEventEmitter.on('coffee-order', onCoffeeOrderedListener);
 
myEventEmitter.emit('coffee-order', { name: 'Tubruk', price: 15000 });
console.log('-----------------------------\n');
 