require('dotenv').config();

const express = require('express');
const connectDB = require('./db');

const PORT = process.env.PORT || 3000
const app = express();
app.use(express.json());


// Connect to the database

connectDB();

app.get('/', (req, res) => {
    return(res.send('welcome to our API'));
});

app.use('/students', require('./routes/students'));
app.use('/class',require('./routes/class'));

app.listen(PORT, () => {
    console.log("server listening to " + `http://localhost:${PORT}`);
});