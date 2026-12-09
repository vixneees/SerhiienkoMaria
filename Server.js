const express = require('express');
const path = require('path');
const app = express();
const PORT = 3000;

app.use(express.static(__dirname));

app.get('/', (req, res) => {
    res.send(`
        <!DOCTYPE html>
        <html lang="uk">
        <head>
            <meta charset="UTF-8">
            <title>Навігація по лабораторних роботах</title>
        </head>
        <body bgcolor="#FFF0F5" text="#660000">
            <h1 align="center"><font color="#470909" face="Arial">Мої веб-сторінки (Express.js)</font></h1>
            <hr>
            <dl>
                <dt><a href="/lab10-float">Лабораторна 10 — Float</a></dt>
                <dd>Адаптивна розмітка за допомогою технології Float.</dd>
                <dt><a href="/lab10-flex">Лабораторна 10 — Flexbox</a></dt>
                <dd>Адаптивна розмітка за допомогою технології Flexbox.</dd>
                <dt><a href="/lab10-grid">Лабораторна 10 — Grid Layout</a></dt>
                <dd>Адаптивна розмітка за допомогою технології Grid Layout.</dd>
            </dl>
            <hr>
        </body>
        </html>
    `);
});

app.get('/lab10-float', (req, res) => {
    res.sendFile(path.join(__dirname, 'SerhiienkoLab10-1-float.html'));
});

app.get('/lab10-flex', (req, res) => {
    res.sendFile(path.join(__dirname, 'SerhiienkoLab10-2-flexbox.html'));
});

app.get('/lab10-grid', (req, res) => {
    res.sendFile(path.join(__dirname, 'SerhiienkoLab10-3-grid.html'));
});

app.listen(PORT, () => {
    console.log('Сервер запущено на http://localhost:' + PORT);
});