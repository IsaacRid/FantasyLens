const express = require('express');
const cors = require(`cors`);

const app = express();
app.use(express.json())

const corsOptions = {
    origin: "http"
}

HTTP_PORT = process.env.HTTP_PORT || 3000

app.listen(HTTP_PORT, () => {
    console.log(`Server is running on http://localhost:${HTTP_PORT}`)
})

app.get(("/"), (req, res) => {
    res.json({ "status": "alive" })
})