import express from 'express';
import dotenv from 'dotenv';
import mysql from 'mysql';
// import cors from 'cors';

dotenv.config();
const app = express();

// app.use(cors());

app.get('/', (req, res) => {
    res.send("Server is ready");
})

app.get('/api/jokes', (req, res) => {
    const jokes = [
        {
            id:1,
            title:"A joke",
            content:"This is a joke"
        },
        {
            id:2,
            title:"Another joke",
            content:"This is second joke"
        },
        {
            id:3,
            title:"Third joke",
            content:"This is third joke"
        }]

    res.send(jokes);
})

console.log("Looking for PORT in env:", process.env.PORT);
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Serve at http://localhost:${PORT}`);
})