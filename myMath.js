
import add, {subtruct, multiply, duplicate} from './main.js';

console.log(add(2,7));
console.log(subtruct(6,3));
console.log(duplicate(8));
console.log(multiply(8,2));




const main = require('./main.js');

console.log(main.add(2,7));
console.log(main.duplicate(8));
console.log(main.multiply(8,2));
console.log(main.subtruct(6,3));


const express = require('express');
const app = express();
app.get('/users', (req, res) => {
    res.json([{name: 'fiston'}]);
});
app.post('/login', (req, res) => {
    if (req.body.password === '12345') {
        res.json({success: true}) ;
    } else {
        res.status(401).json({success: false});
    }
});
app.litsen(3000);