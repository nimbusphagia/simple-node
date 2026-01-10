const express = require('express');
const app = express();
const port = process.env.PORT || 8080;
const homePath = process.env.HOME_PATH;

app.get('/', (req, res) => res.sendFile(`${homePath}index.html`));
app.get('/about', (req, res) => res.sendFile(`${homePath}about.html`));
app.get('/contact-me', (req, res) => res.sendFile(`${homePath}contact-me.html`));
app.use((req, res) => {
  res.status(404).sendFile(`${homePath}404.html`);
});

app.listen(port);

