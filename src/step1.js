import { setStep } from "./stepsProgress"
const step1 = document.getElementById("step1")
const step2 = document.getElementById("step2")
const emailField = document.getElementById("emailField")
const nameField = document.getElementById("nameField")
const step1Error = document.getElementById("step1Error")
const step1Error2 = document.getElementById("step1Error2")
const setpsTittle = document.getElementById("stepsTittle")
export let name, email

export function step1Validator() {

  const nameValue = nameField.value.trim()
  const emailValue = emailField.value.trim()
  const emailContain = emailValue.split("@")
  const emailContain2 = emailValue.split(".")

  let valido = true

  const nombreValido = !/\d/.test(nameValue) && nameValue.length > 3

  const correoValido =
    emailValue.includes("@") &&
    emailValue.includes(".") &&
    emailContain.length === 2 &&
    // emailContain[1] &&
    emailContain[1].trim().length > 0 &&
    // emailContain2[1] && 
    emailContain2[1].trim().length > 0

  if (nombreValido && correoValido) {

    step1.classList.remove("flex")
    step1.classList.add("hidden")
    step2.classList.remove("hidden")
    step2.classList.add("flex")
    setStep(2)
    setpsTittle.textContent = " "

    name = nameValue
    email = emailValue
    valido = true

  } else {
    if (!nombreValido) {
      step1Error.classList.remove("hidden")
      nameField.classList.add("fieldError")
    } else {
      step1Error.classList.add("hidden")
      nameField.classList.remove("fieldError")
    }

    if (!correoValido) {
      step1Error2.classList.remove("hidden")
      emailField.classList.add("fieldError")
    } else {
      step1Error2.classList.add("hidden")
      emailField.classList.remove("fieldError")
    }

    valido = false
  }

  return valido
}
