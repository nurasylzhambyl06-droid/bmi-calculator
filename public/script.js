const form = document.querySelector('form');
const result = document.querySelector('#result');
const bmiValue = document.querySelector('#bmi-value');
const bmiCategory = document.querySelector('#bmi-category');
const formError = document.querySelector('#form-error');
const submitButton = form.querySelector('button');

const categoryColors = {
    Underweight: 'underweight',
    'Normal weight': 'normal',
    Overweight: 'overweight',
    Obese: 'obese'
};

form.addEventListener('submit', async (event) => {
    event.preventDefault();
    result.hidden = true;
    formError.textContent = '';
    submitButton.disabled = true;

    try {
        const response = await fetch(form.action, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                weight: form.elements.weight.valueAsNumber,
                height: form.elements.height.valueAsNumber
            })
        });
        const data = await response.json();

        if (!response.ok) {
            formError.textContent = data.error;
            return;
        }

        bmiValue.textContent = data.bmi.toFixed(2);
        bmiCategory.textContent = data.category;
        result.className = 'result ' + categoryColors[data.category];
        result.hidden = false;
    } catch {
        formError.textContent = 'Could not get a result from the server. Please try again.';
    } finally {
        submitButton.disabled = false;
    }
});
