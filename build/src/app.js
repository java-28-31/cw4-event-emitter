import EventEmitter from "events";
const myEmitter = new EventEmitter();
myEmitter.on('les_the_0.5', (value) => {
    console.log("less then 0.5 : ", value);
});
myEmitter.on('greater_then_0.5', (value1, value2) => {
    console.log("greater then 0.5 :" + value1 + " => " + value2);
});
for (let i = 0; i < 10; i++) {
    let rand = Math.random();
    rand > 0.5 ? myEmitter.emit('greater_then_0.5', rand, rand, rand) : myEmitter.emit('les_the_0.5');
}
