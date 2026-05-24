import { setStep } from "./stepsProgress"
const step3 = document.getElementById("step3")
const step4 = document.getElementById("step4")
const error3 = document.getElementById("error3")
const nextBtn = document.getElementById("nextBtn")
const finishBtn = document.getElementById("finishBtn")
const tittle = document.getElementById("stepsTittle")
export let method
import { lockFinishButton } from "./step4"

export function step3Validator() {
  const metodoSeleccionado = document.querySelector(
    'input[name="method"]:checked',
  )?.value
  if (!metodoSeleccionado) {
    error3.classList.remove("hidden")
  } else {
    error3.classList.add("hiden")
    if (metodoSeleccionado !== null) {
      method = metodoSeleccionado
      step3.classList.remove("flex")
      step3.classList.add("hidden")
      step4.classList.remove("hidden")
      step4.classList.add("flex")
      nextBtn.classList.add("hidden")
      nextBtn.classList.remove("flex")
      finishBtn.classList.add("flex")
      finishBtn.classList.remove("hidden")
      stepsTittle.textContent = " "
      setStep(4)
      lockFinishButton()
    }
  }

  return method
}

const methodOptions = document.querySelectorAll(".method-option")

methodOptions.forEach(option => {
  option.addEventListener("click", () => {
    methodOptions.forEach(o => o.classList.remove("active"))
    option.classList.add("active")
  })
})
