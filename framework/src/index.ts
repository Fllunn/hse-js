const themeToggle = document.getElementById("theme-toggle") as HTMLButtonElement

const app = document.documentElement
const themeIcon = themeToggle.querySelector("img") as HTMLImageElement

const passwordInput = document.getElementById("password") as HTMLInputElement
const passwordButton = document.querySelector(
  ".button-password",
) as HTMLButtonElement
const passwordIcon = document.querySelector(
  ".button-password img",
) as HTMLImageElement

// проверяем последнюю выбранную пользователем тему
function chosenTheme() {
  if (localStorage.getItem("theme") === "dark") {
    app.classList.add("dark")

    themeIcon.src = "/icons/white-balance-sunny.svg"
  } else if (localStorage.getItem("theme") === "light") {
    app.classList.add("light")
  }
}

// переключаем тему по клику
const themeChange = () => {
  if (!app.classList.contains("dark")) {
    app.classList.remove("light")
    app.classList.add("dark")
    localStorage.setItem("theme", "dark")

    // смена картинки
    themeIcon.src = "/icons/white-balance-sunny.svg"
  } else {
    app.classList.remove("dark")
    app.classList.add("light")
    localStorage.setItem("theme", "light")

    // смена картинки
    themeIcon.src = "/icons/weather-night.svg"
  }
}

function changePasswordType() {
  // если сейчас тип пароль то меняем на текст
  if (passwordInput.type === "password") {
    passwordInput.type = "text"
    passwordIcon.src = "/icons/eye-off.svg"
  }
  // если сейчас тип текст то меняем на пароль
  else {
    passwordInput.type = "password"
    passwordIcon.src = "/icons/eye.svg"
  }
}

themeToggle.addEventListener("click", themeChange)
chosenTheme()

passwordButton.addEventListener("click", changePasswordType)
