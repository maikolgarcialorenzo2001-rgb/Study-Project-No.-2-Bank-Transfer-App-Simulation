import { setStep } from "./stepsProgress"

const step2 = document.getElementById("step2")
const step3 = document.getElementById("step3")
const cashField = document.getElementById("cashField")
const cashError = document.getElementById("cashError")
const stepsTittle = document.getElementById("stepsTittle")

export let amount

export function step2Validator() {

    let valido = false
    const value = cashField.value.trim()

    if (value === "") {
        cashError.textContent = "Debe ingresar un monto"
        cashError.classList.remove("hidden")
        cashField.classList.add("fieldError")
    }

    else if (!(/^[0-9]+$/.test(value))) {
        cashError.textContent = "No se permiten: ('a', 'b', '@', '?', etc)"
        cashError.classList.remove("hidden")
        cashField.classList.add("fieldError")
    }

    else if (parseFloat(value) === 0) {
        cashError.textContent = "El monto a transferir no puede ser 0"
        cashError.classList.remove("hidden")
        cashField.classList.add("fieldError")
    }

    else if (parseFloat(value) < 0) {
        cashError.textContent = "No se pueden transferir montos negativos"
        cashError.classList.remove("hidden")
        cashField.classList.add("fieldError")
    }

    else if (parseFloat(value) < 50) {
        cashError.textContent = "Monto mínimo a transferir es $50"
        cashError.classList.remove("hidden")
        cashField.classList.add("fieldError")
    }

    else if (parseFloat(value) > 1000000) {
        cashError.textContent = "Esta cantidad excede el monto mínimo a transferir"
        cashError.classList.remove("hidden")
        cashField.classList.add("fieldError")
    }

    else {
        cashError.classList.add("hidden")
        cashField.classList.remove("fieldError")

        step2.classList.remove("flex")
        step2.classList.add("hidden")
        step3.classList.add("flex")
        step3.classList.remove("hidden")

        setStep(3)
        stepsTittle.textContent = "Seleccione un método de pago"

        amount = value
        valido = true
    }

    return valido
}
