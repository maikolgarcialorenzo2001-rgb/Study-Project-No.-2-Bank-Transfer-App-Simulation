const stepsContainer = document.getElementById("stepsContainer")
const nextBtn = document.getElementById("nextBtn")
const finishBtn = document.getElementById("finishBtn")
import { getOpenStep } from "./events"
import { setStep } from "./stepsProgress"

stepsContainer.addEventListener("click", (e) => {
    const clicked = e.target.closest("[data-stepcomplete]")
    if (!clicked) return

    const selectedStep = Number(clicked.dataset.stepcomplete)
    const currentStep = Number(getOpenStep())

    if (selectedStep > currentStep) return
    if (selectedStep === currentStep) return

    const closeStep = document.getElementById(`step${currentStep}`)
    const openStep = document.getElementById(`step${selectedStep}`)

    closeStep.classList.remove("flex")
    closeStep.classList.add("hidden")

    openStep.classList.add("flex")
    openStep.classList.remove("hidden")

    setStep(selectedStep)
    const tittle = document.getElementById("stepsTittle")
    tittle.textContent = " "

    if(closeStep.id === "step4"){
        nextBtn.classList.add("flex")
        nextBtn.classList.remove("hidden")
        finishBtn.classList.add("hidden")
        finishBtn.classList.remove("flex")
    }
})
