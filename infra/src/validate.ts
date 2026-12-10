const emailRegex = /^\S+@\S+\.\S+$/
export const MIN_PASSWORD_LENGTH = 8

export const validateEmail = (email: string) => {
  if (email === "") {
    return "Введите адрес почты"
  } else if (!emailRegex.test(email)) {
    return "Введите корректный адрес почты"
  }

  return ""
}

export const validatePassword = (password: string) => {
  if (password === "") {
    return "Введите пароль"
  } else if (password.length < MIN_PASSWORD_LENGTH) {
    return `Пароль должен быть не менее ${MIN_PASSWORD_LENGTH} символов`
  }

  return ""
}
