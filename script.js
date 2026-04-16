const currencyRates = {
    USD: { EUR: 0.92, GBP: 0.79, JPY: 134.21, INR: 83.95, USD: 1 },
    EUR: { USD: 1.09, GBP: 0.86, JPY: 145.76, INR: 91.13, EUR: 1 },
    GBP: { USD: 1.27, EUR: 1.16, JPY: 169.41, INR: 105.81, GBP: 1 },
    JPY: { USD: 0.0075, EUR: 0.0069, GBP: 0.0059, INR: 0.62, JPY: 1 },
    INR: { USD: 0.012, EUR: 0.011, GBP: 0.0094, JPY: 1.61, INR: 1 }
};

const currencies = Object.keys(currencyRates);
const fromCurrency = document.getElementById('from-currency');
const toCurrency = document.getElementById('to-currency');
const amountInput = document.getElementById('amount');
const converterForm = document.getElementById('converter-form');
const resultBox = document.getElementById('result');

function populateCurrencyOptions() {
    currencies.forEach(currency => {
        const optionA = document.createElement('option');
        optionA.value = currency;
        optionA.textContent = currency;
        fromCurrency.appendChild(optionA);

        const optionB = document.createElement('option');
        optionB.value = currency;
        optionB.textContent = currency;
        toCurrency.appendChild(optionB);
    });

    fromCurrency.value = 'USD';
    toCurrency.value = 'EUR';
}

function formatAmount(value) {
    return Number(value).toLocaleString(undefined, {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });
}

function convertCurrency(amount, from, to) {
    if (!currencyRates[from] || currencyRates[from][to] === undefined) {
        return null;
    }
    return amount * currencyRates[from][to];
}

function showResult(text, isError = false) {
    resultBox.textContent = text;
    resultBox.style.color = isError ? '#dc2626' : '#1f2937';
}

converterForm.addEventListener('submit', function(event) {
    event.preventDefault();

    const amount = parseFloat(amountInput.value);
    const from = fromCurrency.value;
    const to = toCurrency.value;

    if (Number.isNaN(amount) || amount < 0) {
        showResult('Please enter a valid amount.', true);
        return;
    }

    const converted = convertCurrency(amount, from, to);
    if (converted === null) {
        showResult('Conversion not available for selected currencies.', true);
        return;
    }

    const formattedAmount = formatAmount(amount);
    const formattedConverted = formatAmount(converted);
    showResult(`${formattedAmount} ${from} = ${formattedConverted} ${to}`);
});

populateCurrencyOptions();
showResult('Enter an amount and select currencies to convert.');