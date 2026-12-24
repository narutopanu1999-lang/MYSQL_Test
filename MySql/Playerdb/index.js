
const express = require('express');
const app = express();
const playerRoutes = require('./routes/studentRoutes.js');


const port = 3000;

app.use(express.json());

app.get('/', (req, res) => {
    res.send("Testing /");
});

app.use('/student', playerRoutes);

app.listen(port, () => {
    console.log("Server is running",{port});
});
