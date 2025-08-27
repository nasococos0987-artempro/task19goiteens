const nameInput = document.getElementById('name-input');
const nameOutput = document.getElementById('name-output');

nameInput.addEventListener('input', () => {
    nameOutput.textContent =
        nameInput.value.trim() === '' ? 'незнайомець' : nameInput.value;
});

const validationInput = document.getElementById('validation-input');
validationInput.addEventListener('blur', () => {
    const requiredLength = Number(validationInput.dataset.length);
    if (validationInput.value.length === requiredLength) {
        validationInput.classList.add('valid');
        validationInput.classList.remove('invalid');
    } else {
        validationInput.classList.add('invalid');
        validationInput.classList.remove('valid');
    }
});