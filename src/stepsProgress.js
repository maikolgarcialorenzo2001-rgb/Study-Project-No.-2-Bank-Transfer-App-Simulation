function setStep(activeStep) {
  const steps = document.querySelectorAll(".step-item")

  steps.forEach((step) => {
    const stepNumber = parseInt(step.dataset.steps)

    step.classList.remove("step-pending", "step-active", "step-completed")

    if (stepNumber < activeStep) {
      step.classList.add("step-completed")
    } else if (stepNumber === activeStep) {
      step.classList.add("step-active")
    } else {
      step.classList.add("step-pending")
    }
  })

  // Actualizar líneas
  const lines = document.querySelectorAll(".step-line")
  lines.forEach((line, index) => {
    if (index < activeStep - 1) {
      line.classList.add("bg-lime-400")
    } else {
      line.classList.remove("bg-lime-400")
    }
  })
}

setStep(1)

export { setStep }
