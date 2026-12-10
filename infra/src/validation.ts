const loginForm = document.getElementById("login-form") as HTMLFormElement
const emailInput = document.getElementById("email") as HTMLInputElement
const emailError = document.getElementById(
  "email-error",
) as HTMLParagraphElement
const passwordError = document.getElementById(
  "password-error",
) as HTMLParagraphElement
const passwordInput = document.getElementById("password") as HTMLInputElement

// данные которые форма будет считать как верный аккаунт
const EMAIL = "example@gmail.com"
const PASSWORD = "12345678"

const emailRegex = /^\S+@\S+\.\S+$/
const MIN_PASSWORD_LENGTH = 8

const rememberCheckbox = document.getElementById("remember") as HTMLInputElement

type LoginForm = {
  email: string
  password: string
}

const validateEmail = (email: string) => {
  if (email === "") {
    return "Введите адрес почты"
  } else if (!emailRegex.test(email)) {
    return "Введите корректный адрес почты"
  }

  return ""
}

const validatePassword = (password: string) => {
  if (password === "") {
    return "Введите пароль"
  } else if (password.length < MIN_PASSWORD_LENGTH) {
    return `Пароль должен быть не менее ${MIN_PASSWORD_LENGTH} символов`
  }

  return ""
}

// если стоит галочка запомнить меня то сохраняем почту в localstorage
function saveEmail(email: string) {
  if (rememberCheckbox.checked) {
    localStorage.setItem("email", email)
  } else {
    localStorage.removeItem("email")
  }
}

function login({ email, password }: LoginForm) {
  if (email === EMAIL && password === PASSWORD) {
    saveEmail(email)

    alert("Ура вы вошли в аккаунт")
  } else {
    alert("Вы ввели неверную почту или пароль :(")
  }
}

// загрузка почты в инпут почты если она есть в localstorage
function loadEmail() {
  const emailFromStorage = localStorage.getItem("email")

  if (emailFromStorage) {
    emailInput.value = emailFromStorage
    rememberCheckbox.checked = true
  }
}

function handleSubmit(event: SubmitEvent) {
  event.preventDefault()

  // входные данные
  const email = emailInput.value.trim()
  const password = passwordInput.value

  // валидация
  const emailErrorText = validateEmail(email)
  const passwordErrorText = validatePassword(password)

  // меняем текст ошибки
  emailError.textContent = emailErrorText
  passwordError.textContent = passwordErrorText

  // если ошибки есть то не делаем логин
  if (emailErrorText || passwordErrorText) {
    return
  }

  // входим в аккаунт
  login({ email, password })
}

loginForm.addEventListener("submit", handleSubmit)

loadEmail()
