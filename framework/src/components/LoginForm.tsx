import { useState, type SubmitEvent } from "react"
import { validateEmail, validatePassword } from "../validate"
import { Input } from "./Input"

// данные которые форма будет считать как верный аккаунт
const EMAIL = "example@gmail.com"
const PASSWORD = "12345678"

export const LoginForm = () => {
  // загрузка почты в инпут почты если она есть в localstorage
  const emailFromStorage = localStorage.getItem("email") ?? ""

  const [email, setEmail] = useState(emailFromStorage)
  const [password, setPassword] = useState("")
  const [remember, setRemember] = useState(emailFromStorage !== "")
  const [emailError, setEmailError] = useState("")
  const [passwordError, setPasswordError] = useState("")

  // если стоит галочка запомнить меня то сохраняем почту в localstorage
  function saveEmail() {
    if (remember) {
      localStorage.setItem("email", email.trim())
    } else {
      localStorage.removeItem("email")
    }
  }

  function login() {
    if (email.trim() === EMAIL && password === PASSWORD) {
      saveEmail()

      alert("Ура вы вошли в аккаунт")
    } else {
      alert("Вы ввели неверную почту или пароль :(")
    }
  }

  function handleSubmit(event: SubmitEvent) {
    event.preventDefault()

    // валидация
    const emailErrorText = validateEmail(email.trim())
    const passwordErrorText = validatePassword(password)

    // меняем текст ошибки
    setEmailError(emailErrorText)
    setPasswordError(passwordErrorText)

    // если ошибки есть то не делаем логин
    if (emailErrorText || passwordErrorText) {
      return
    }

    // входим в аккаунт
    login()
  }

  return (
    <form id="login-form" noValidate onSubmit={handleSubmit}>
      <Input
        id="email"
        type="email"
        label="Электронная почта"
        placeholder="example@gmail.com"
        value={email}
        error={emailError}
        onChange={setEmail}
      />
      <Input
        id="password"
        type="password"
        label="Пароль"
        placeholder="Введите пароль"
        value={password}
        error={passwordError}
        onChange={setPassword}
      />

      <div className="checkbox">
        <input
          id="remember"
          type="checkbox"
          checked={remember}
          onChange={() => setRemember(!remember)}
        />
        <label htmlFor="remember">Запомнить меня</label>
      </div>

      <button className="button-login">Войти</button>
    </form>
  )
}
