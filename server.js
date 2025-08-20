require('dotenv').config();


const express = require('express');

const app = express();
app.use(express.json());

const hostname = '127.0.0.1';
const port = process.env.PORT || 3000;

app.get('/', (req, res) => {
    res.send("goood morning mutherfucker");
});

app.listen(port,  () => {
    console.log(`Server running at http://${hostname}:${port}/`);
})