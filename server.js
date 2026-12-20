const path = require('node:path');
const express = require('express');
const bmiRoutes = require('./routes/bmiRoutes');

const app = express();
const port = 3000;

app.use(express.static(path.join(__dirname, 'public')));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(bmiRoutes);

app.use((req, res) => {
    res.status(404).json({ error: 'Page not found.' });
});

app.use((error, req, res, next) => {
    if (error.status >= 400 && error.status < 500) {
        return res.status(400).json({ error: 'Invalid request body.' });
    }

    console.error(error);
    res.status(500).json({ error: 'Something went wrong on the server.' });
});

app.listen(port, () => {
    console.log('Server is running on port ' + port);
});
