const path = require('path');
const express = require('express');
const app = express();
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});
app.use(express.static('public'));
app.use(express.urlencoded({ extended: false }));

function calculateBMI(weight, height) {
    const BMI = weight/(height*height);
    return BMI;
}

function validateInput(weight, height) {
    if (Number.isFinite(weight) && Number.isFinite(height) && weight > 0 && height > 0){
        return true;
    } 
    else {
        return false;
    }
}

app.post('/calculate-bmi', (req, res) => {
    const weight = Number(req.body.weight);
    const height = Number(req.body.height);

    if (validateInput(weight, height)){
        const bmi = calculateBMI(weight, height);
        const category = getCategory(bmi);
        res.send(`
            <!DOCTYPE html>
            <html lang="en">
            <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>BMI Result</title>
            <link rel="stylesheet" href="/style.css">
            </head>
            <body>
            <div class="container">
            <h2>Your BMI Result</h2>
            <p class="subtitle">Body Mass Index</p>
            
            <div class="result ${category.toLowerCase()}">
                <h1>${bmi.toFixed(2)}</h1>
                <p>${category}</p>
            </div>

            <div class="measurements">
                <p>Weight: ${weight} kg</p>
                <p>Height: ${height} m</p>
            </div>
            
            <a class="button" href="/">Calculate Again</a>
            </div>
            </body>
            </html>
            `);
    }
    else{
        res.status(400).send(`
            <h2>Invalid input!</h2>
            <p>Weight and height must be positive numbers.</p>
            <a href="/">Try again</a>
            `);
        return;
    }
});

function getCategory(bmi) {
    if (bmi < 18.5) {
        return 'Underweight';
    }
    else if (bmi < 25) {
        return 'Normal';
    }
    else if (bmi < 30) {
        return 'Overweight';
    }
    else {
        return 'Obese';
    }
}

app.listen(3000, () => {
    console.log('Server is running on port 3000');
});