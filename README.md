# BMI Calculator — Assignment 2

This Express app calculates BMI from weight in kilograms and height in meters.

## Run locally

1. Install Node.js 18 or later and npm.
2. Run `npm install` from the project folder.
3. Run `npm start` and open `http://localhost:3000`.

## Project structure

| File | Responsibility |
| --- | --- |
| `server.js` | Configures Express middleware and starts the server on port 3000. |
| `models/bmiModel.js` | Validates measurement values, calculates BMI and determines the category. |
| `controllers/bmiController.js` | Reads the HTML file asynchronously and sends HTML or JSON responses. |
| `routes/bmiRoutes.js` | Maps the two routes to controller functions. |
| `views/index.html` | Defines the form, result, error message area and category guide. |
| `public/style.css` | Styles the form, result and category guide. |
| `public/script.js` | Submits the form with fetch and displays the response. |

## Routes

- `GET /` returns the HTML form.
- `POST /calculate-bmi` accepts JSON such as `{"weight":70,"height":1.75}` and returns `{"bmi":22.86,"category":"Normal weight"}`. URL-encoded form fields also work.
- Invalid requests return a JSON error with HTTP 400. Unknown routes return HTTP 404 and unexpected server errors return HTTP 500.

The model classifies the full BMI value before rounding. The browser displays the rounded result with two decimal places, including any trailing zeros.
