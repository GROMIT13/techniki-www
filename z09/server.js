import express from 'express';

const app = express();
const PORT = 3000;

app.get('/', (req, res) => {
    res.send('Server działa')
});

app.get('/api/ping', (req, res) => {
    res.json({
        ok: true,
        czas: new Date().toISOString()
    });
});

app.get('/api/autor', (req, res) => {
    res.json({
        imie: "Ala",
        kierunek: "Informatyka Stosowana"
    });
});

app.listen(PORT, (err) => {
    if (err) throw err;
    console.log(`Serwer: http://localhost:${PORT}`);
});
