import { email, step1Validator } from "./step1"
import { step2Validator } from "./step2"
import { step3Validator } from "./step3"
import { step4Validator } from "./step4"
import { lockFinishButtonTransfiriendo } from "./step4"

const nextBtn = document.getElementById("nextBtn")
const finishBtn = document.getElementById("finishBtn")
const step1 = document.getElementById("step1")
const step2 = document.getElementById("step2")
const step3 = document.getElementById("step3")
const step4 = document.getElementById("step4")

import { method } from "./step3"
import { name, email as emailC } from "./step1"
import { amount } from "./step2"

export function getOpenStep() {
    const steps = document.querySelectorAll("[data-step]")

    for (const step of steps) {
        if (!step.classList.contains("hidden")) {
            return step.dataset.step   // retorna el número del step
        }
    }

    return null // si ninguno está abierto
}

nextBtn.addEventListener("click", (e) => {
  e.preventDefault()
  if (!step1.classList.contains("hidden")) {
    step1Validator()
    return
  }
  if (!step2.classList.contains("hidden")) {
    step2Validator()
    return
  }
  if (!step3.classList.contains("hidden")) {
    step3Validator()
    step4Validator(amount, name, emailC, method)
    return
  }
})

finishBtn.addEventListener("click", (e) => {
  if (!(step4.classList.contains("hidden"))) {
    lockFinishButtonTransfiriendo()
    return
  }
})