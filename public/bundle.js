'use strict';

function setStep(activeStep) {
  const steps = document.querySelectorAll(".step-item");

  steps.forEach((step) => {
    const stepNumber = parseInt(step.dataset.steps);

    step.classList.remove("step-pending", "step-active", "step-completed");

    if (stepNumber < activeStep) {
      step.classList.add("step-completed");
    } else if (stepNumber === activeStep) {
      step.classList.add("step-active");
    } else {
      step.classList.add("step-pending");
    }
  });

  // Actualizar líneas
  const lines = document.querySelectorAll(".step-line");
  lines.forEach((line, index) => {
    if (index < activeStep - 1) {
      line.classList.add("bg-lime-400");
    } else {
      line.classList.remove("bg-lime-400");
    }
  });
}

setStep(1);

const step1$1 = document.getElementById("step1");
const step2$2 = document.getElementById("step2");
const emailField = document.getElementById("emailField");
const nameField = document.getElementById("nameField");
const step1Error = document.getElementById("step1Error");
const step1Error2 = document.getElementById("step1Error2");
const setpsTittle = document.getElementById("stepsTittle");
let name, email;

function step1Validator() {

  const nameValue = nameField.value.trim();
  const emailValue = emailField.value.trim();
  const emailContain = emailValue.split("@");
  const emailContain2 = emailValue.split(".");

  let valido = true;

  const nombreValido = !/\d/.test(nameValue) && nameValue.length > 3;

  const correoValido =
    emailValue.includes("@") &&
    emailValue.includes(".") &&
    emailContain.length === 2 &&
    // emailContain[1] &&
    emailContain[1].trim().length > 0 &&
    // emailContain2[1] && 
    emailContain2[1].trim().length > 0;

  if (nombreValido && correoValido) {

    step1$1.classList.remove("flex");
    step1$1.classList.add("hidden");
    step2$2.classList.remove("hidden");
    step2$2.classList.add("flex");
    setStep(2);
    setpsTittle.textContent = " ";

    name = nameValue;
    email = emailValue;
    valido = true;

  } else {
    if (!nombreValido) {
      step1Error.classList.remove("hidden");
      nameField.classList.add("fieldError");
    } else {
      step1Error.classList.add("hidden");
      nameField.classList.remove("fieldError");
    }

    if (!correoValido) {
      step1Error2.classList.remove("hidden");
      emailField.classList.add("fieldError");
    } else {
      step1Error2.classList.add("hidden");
      emailField.classList.remove("fieldError");
    }

    valido = false;
  }

  return valido
}

const step2$1 = document.getElementById("step2");
const step3$2 = document.getElementById("step3");
const cashField = document.getElementById("cashField");
const cashError = document.getElementById("cashError");
const stepsTittle$1 = document.getElementById("stepsTittle");

let amount;

function step2Validator() {

    let valido = false;
    const value = cashField.value.trim();

    if (value === "") {
        cashError.textContent = "Debe ingresar un monto";
        cashError.classList.remove("hidden");
        cashField.classList.add("fieldError");
    }

    else if (!(/^[0-9]+$/.test(value))) {
        cashError.textContent = "No se permiten: ('a', 'b', '@', '?', etc)";
        cashError.classList.remove("hidden");
        cashField.classList.add("fieldError");
    }

    else if (parseFloat(value) === 0) {
        cashError.textContent = "El monto a transferir no puede ser 0";
        cashError.classList.remove("hidden");
        cashField.classList.add("fieldError");
    }

    else if (parseFloat(value) < 0) {
        cashError.textContent = "No se pueden transferir montos negativos";
        cashError.classList.remove("hidden");
        cashField.classList.add("fieldError");
    }

    else if (parseFloat(value) < 50) {
        cashError.textContent = "Monto mínimo a transferir es $50";
        cashError.classList.remove("hidden");
        cashField.classList.add("fieldError");
    }

    else if (parseFloat(value) > 1000000) {
        cashError.textContent = "Esta cantidad excede el monto mínimo a transferir";
        cashError.classList.remove("hidden");
        cashField.classList.add("fieldError");
    }

    else {
        cashError.classList.add("hidden");
        cashField.classList.remove("fieldError");

        step2$1.classList.remove("flex");
        step2$1.classList.add("hidden");
        step3$2.classList.add("flex");
        step3$2.classList.remove("hidden");

        setStep(3);
        stepsTittle$1.textContent = "Seleccione un método de pago";

        amount = value;
        valido = true;
    }

    return valido
}

function reloadTimer() {
    const completed = document.getElementById("completed");
    const showSeconds = document.getElementById("showSeconds");

    if (completed.classList.contains("hidden")) return

    let remaining = 10;
    showSeconds.textContent = remaining;

    const interval = setInterval(() => {
        remaining--;
        showSeconds.textContent = remaining;

        if (remaining === 0) {
            clearInterval(interval);
            setTimeout(() => {
                location.reload();
            }, 1000);
        }
    }, 1000);
}

function step4Validator(amount, recipient, email, method) {
    const allField = document.querySelectorAll("#step4 span");
    const arrayPar = [amount, recipient, email, method];

    allField.forEach((span, index) => {
        span.textContent = arrayPar[index];
    });
}

function lockFinishButton() {
    const btn = document.getElementById("finishBtn");
    const text = document.getElementById("finishText");
    const overlay = document.getElementById("loadingOverlay");

    btn.disabled = true;
    btn.classList.add("opacity-50", "loading-cursor", "no-hover");
    text.textContent = "Procesando...";

    overlay.style.transition = "width 5s linear, opacity 0.5s ease";
    overlay.style.width = "0%";
    overlay.style.opacity = "0.3";

    requestAnimationFrame(() => {
        overlay.style.width = "100%";
    });

    setTimeout(() => {
        overlay.style.opacity = "0";
    }, 5000);

    setTimeout(() => {
        overlay.style.transition = "none";
        overlay.style.width = "0%";
    }, 5500);

    setTimeout(() => {
        overlay.style.transition = "width 5s linear, opacity 0.5s ease";
    }, 5600);

    setTimeout(() => {
        btn.disabled = false;
        btn.classList.remove("opacity-50", "loading-cursor", "no-hover");
        text.textContent = "Transferir";
    }, 5000);
}

const step4$2 = document.getElementById("step4");
const completed = document.getElementById("completed");
const principalContainer = document.getElementById("principalContainer");

function lockFinishButtonTransfiriendo() {
    const btn = document.getElementById("finishBtn");
    const text = document.getElementById("finishText");
    const overlay = document.getElementById("loadingOverlay");

    btn.disabled = true;
    btn.classList.add("opacity-50", "loading-cursor", "no-hover");
    text.textContent = "Transfiriendo...";

    overlay.style.transition = "width 5s linear, opacity 0.5s ease";
    overlay.style.width = "0%";
    overlay.style.opacity = "0.3";

    requestAnimationFrame(() => {
        overlay.style.width = "100%";
    });

    setTimeout(() => {
        overlay.style.opacity = "0";
    }, 5000);

    setTimeout(() => {
        overlay.style.transition = "none";
        overlay.style.width = "0%";
    }, 5500);

    setTimeout(() => {
        overlay.style.transition = "width 5s linear, opacity 0.5s ease";
    }, 5600);

    setTimeout(() => {
        btn.disabled = false;
        btn.classList.remove("opacity-50", "loading-cursor", "no-hover");
        text.textContent = "Transferir";
    }, 5000);

    setTimeout(() => {
        step4$2.classList.add("hidden");
    step4$2.classList.remove("flex");
    completed.classList.add("flex");
    completed.classList.remove("hidden");
    principalContainer.classList.remove("flex");
    principalContainer.classList.add("hidden");
    reloadTimer();
    }, 5000);

    setTimeout(() => {
        location.reload();
    }, 15000);
}

const step3$1 = document.getElementById("step3");
const step4$1 = document.getElementById("step4");
const error3 = document.getElementById("error3");
const nextBtn$2 = document.getElementById("nextBtn");
const finishBtn$2 = document.getElementById("finishBtn");
document.getElementById("stepsTittle");
let method;

function step3Validator() {
  const metodoSeleccionado = document.querySelector(
    'input[name="method"]:checked',
  )?.value;
  if (!metodoSeleccionado) {
    error3.classList.remove("hidden");
  } else {
    error3.classList.add("hiden");
    if (metodoSeleccionado !== null) {
      method = metodoSeleccionado;
      step3$1.classList.remove("flex");
      step3$1.classList.add("hidden");
      step4$1.classList.remove("hidden");
      step4$1.classList.add("flex");
      nextBtn$2.classList.add("hidden");
      nextBtn$2.classList.remove("flex");
      finishBtn$2.classList.add("flex");
      finishBtn$2.classList.remove("hidden");
      stepsTittle.textContent = " ";
      setStep(4);
      lockFinishButton();
    }
  }

  return method
}

const methodOptions = document.querySelectorAll(".method-option");

methodOptions.forEach(option => {
  option.addEventListener("click", () => {
    methodOptions.forEach(o => o.classList.remove("active"));
    option.classList.add("active");
  });
});

const nextBtn$1 = document.getElementById("nextBtn");
const finishBtn$1 = document.getElementById("finishBtn");
const step1 = document.getElementById("step1");
const step2 = document.getElementById("step2");
const step3 = document.getElementById("step3");
const step4 = document.getElementById("step4");

function getOpenStep() {
    const steps = document.querySelectorAll("[data-step]");

    for (const step of steps) {
        if (!step.classList.contains("hidden")) {
            return step.dataset.step   // retorna el número del step
        }
    }

    return null // si ninguno está abierto
}

nextBtn$1.addEventListener("click", (e) => {
  e.preventDefault();
  if (!step1.classList.contains("hidden")) {
    step1Validator();
    return
  }
  if (!step2.classList.contains("hidden")) {
    step2Validator();
    return
  }
  if (!step3.classList.contains("hidden")) {
    step3Validator();
    step4Validator(amount, name, email, method);
    return
  }
});

finishBtn$1.addEventListener("click", (e) => {
  if (!(step4.classList.contains("hidden"))) {
    lockFinishButtonTransfiriendo();
    return
  }
});

const stepsContainer = document.getElementById("stepsContainer");
const nextBtn = document.getElementById("nextBtn");
const finishBtn = document.getElementById("finishBtn");

stepsContainer.addEventListener("click", (e) => {
    const clicked = e.target.closest("[data-stepcomplete]");
    if (!clicked) return

    const selectedStep = Number(clicked.dataset.stepcomplete);
    const currentStep = Number(getOpenStep());

    if (selectedStep > currentStep) return
    if (selectedStep === currentStep) return

    const closeStep = document.getElementById(`step${currentStep}`);
    const openStep = document.getElementById(`step${selectedStep}`);

    closeStep.classList.remove("flex");
    closeStep.classList.add("hidden");

    openStep.classList.add("flex");
    openStep.classList.remove("hidden");

    setStep(selectedStep);
    const tittle = document.getElementById("stepsTittle");
    tittle.textContent = " ";

    if(closeStep.id === "step4"){
        nextBtn.classList.add("flex");
        nextBtn.classList.remove("hidden");
        finishBtn.classList.add("hidden");
        finishBtn.classList.remove("flex");
    }
});
