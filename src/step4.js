import { reloadTimer } from "./reloadTimer"

export function step4Validator(amount, recipient, email, method) {
    const allField = document.querySelectorAll("#step4 span")
    const arrayPar = [amount, recipient, email, method]

    allField.forEach((span, index) => {
        span.textContent = arrayPar[index]
    })
}

export function lockFinishButton() {
    const btn = document.getElementById("finishBtn")
    const text = document.getElementById("finishText")
    const overlay = document.getElementById("loadingOverlay")

    btn.disabled = true
    btn.classList.add("opacity-50", "loading-cursor", "no-hover")
    text.textContent = "Procesando..."

    overlay.style.transition = "width 5s linear, opacity 0.5s ease"
    overlay.style.width = "0%"
    overlay.style.opacity = "0.3"

    requestAnimationFrame(() => {
        overlay.style.width = "100%"
    })

    setTimeout(() => {
        overlay.style.opacity = "0"
    }, 5000)

    setTimeout(() => {
        overlay.style.transition = "none"
        overlay.style.width = "0%"
    }, 5500)

    setTimeout(() => {
        overlay.style.transition = "width 5s linear, opacity 0.5s ease"
    }, 5600)

    setTimeout(() => {
        btn.disabled = false
        btn.classList.remove("opacity-50", "loading-cursor", "no-hover")
        text.textContent = "Transferir"
    }, 5000)
}

const step4 = document.getElementById("step4")
const completed = document.getElementById("completed")
const principalContainer = document.getElementById("principalContainer")

export function lockFinishButtonTransfiriendo() {
    const btn = document.getElementById("finishBtn")
    const text = document.getElementById("finishText")
    const overlay = document.getElementById("loadingOverlay")

    btn.disabled = true
    btn.classList.add("opacity-50", "loading-cursor", "no-hover")
    text.textContent = "Transfiriendo..."

    overlay.style.transition = "width 5s linear, opacity 0.5s ease"
    overlay.style.width = "0%"
    overlay.style.opacity = "0.3"

    requestAnimationFrame(() => {
        overlay.style.width = "100%"
    })

    setTimeout(() => {
        overlay.style.opacity = "0"
    }, 5000)

    setTimeout(() => {
        overlay.style.transition = "none"
        overlay.style.width = "0%"
    }, 5500)

    setTimeout(() => {
        overlay.style.transition = "width 5s linear, opacity 0.5s ease"
    }, 5600)

    setTimeout(() => {
        btn.disabled = false
        btn.classList.remove("opacity-50", "loading-cursor", "no-hover")
        text.textContent = "Transferir"
    }, 5000)

    setTimeout(() => {
        step4.classList.add("hidden")
    step4.classList.remove("flex")
    completed.classList.add("flex")
    completed.classList.remove("hidden")
    principalContainer.classList.remove("flex")
    principalContainer.classList.add("hidden")
    reloadTimer()
    }, 5000)

    setTimeout(() => {
        location.reload()
    }, 15000)
}

