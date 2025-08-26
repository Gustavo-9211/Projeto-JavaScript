const convertButton = document.querySelector(".convert-button")
const currencySelect = document.querySelector(".currency-select")

function convertValues() {
    const inputCurrencyValue = document.querySelector(".input-currency").value
    const currencyValueToConvert = document.querySelector(".currency-value-to-convert")
    const currencyValueConverted = document.querySelector(".currency-value-converted")       

    const dolarValue = 5.2   
    const euroValue = 5.9   
    const libraValue = 6.8
    const bitcoinValue = 250000 // 1 BTC ~ 250k BRL

    let convertedValue = 0

    if (currencySelect.value === "dolar") {
        convertedValue = inputCurrencyValue / dolarValue
        currencyValueConverted.innerHTML = new Intl.NumberFormat("en-US", {
            style: "currency",  
            currency: "USD"
        }).format(convertedValue)
    }

    if (currencySelect.value === "euro") {
        convertedValue = inputCurrencyValue / euroValue
        currencyValueConverted.innerHTML = new Intl.NumberFormat("de-DE", {
            style: "currency",  
            currency: "EUR"
        }).format(convertedValue)
    }

    if (currencySelect.value === "libra") {
        convertedValue = inputCurrencyValue / libraValue
        currencyValueConverted.innerHTML = new Intl.NumberFormat("en-GB", {
            style: "currency",  
            currency: "GBP"
        }).format(convertedValue)
    }

    if (currencySelect.value === "bitcoin") {
        convertedValue = inputCurrencyValue / bitcoinValue
        currencyValueConverted.innerHTML = convertedValue.toFixed(6) + " BTC"
    }

    // valor em reais
    currencyValueToConvert.innerHTML = new Intl.NumberFormat("pt-BR", {
        style: "currency",  
        currency: "BRL"
    }).format(inputCurrencyValue)
}

function changeCurrency() {
    const currencyName = document.getElementById("currency-name")
    const currencyImg = document.querySelector(".currency-img")

    if (currencySelect.value === "dolar") {
        currencyName.innerHTML = "Dólar"
        currencyImg.src = "./assets/dolar.png"
    }

    if (currencySelect.value === "euro") {
        currencyName.innerHTML = "Euro"
        currencyImg.src = "./assets/euro.png"
    }

    if (currencySelect.value === "libra") {
        currencyName.innerHTML = "Libra"
        currencyImg.src = "./assets/libra.png"
    }

    if (currencySelect.value === "bitcoin") {
        currencyName.innerHTML = "Bitcoin"
        currencyImg.src = "./assets/bitcoin.png"
    }

    // Atualiza a conversão ao mudar a moeda
    convertValues()
}

currencySelect.addEventListener("change", changeCurrency)
convertButton.addEventListener("click", convertValues)
