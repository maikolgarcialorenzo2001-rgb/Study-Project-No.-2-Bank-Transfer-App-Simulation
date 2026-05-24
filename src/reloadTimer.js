function reloadTimer() {
    const completed = document.getElementById("completed")
    const showSeconds = document.getElementById("showSeconds")

    if (completed.classList.contains("hidden")) return

    let remaining = 10
    showSeconds.textContent = remaining

    const interval = setInterval(() => {
        remaining--
        showSeconds.textContent = remaining

        if (remaining === 0) {
            clearInterval(interval)
            setTimeout(() => {
                location.reload()
            }, 1000)
        }
    }, 1000)
}


export {reloadTimer}