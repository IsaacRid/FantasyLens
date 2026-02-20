const express = require('express');
const cors = require(`cors`);
require('dotenv').config();

const pool = require('./utils/db.js')

const app = express();
app.use(express.json())

const corsOptions = {
    origin: "http"
}

HTTP_PORT = process.env.HTTP_PORT || 3000

pool.query('SELECT NOW()')
    .then(res => {
        console.log(`DB connected:`, res.rows[0]);
    })
    .catch(err => {
        console.error('DB connection error:', err);

    })

app.listen(HTTP_PORT, () => {
    console.log(`Server is running on http://localhost:${HTTP_PORT}`)
})

app.get(("/"), (req, res) => {
    res.json({ "status": "alive" })
})