import { expect, test, describe } from "vitest"
import {
  validateEmail,
  validatePassword,
  MIN_PASSWORD_LENGTH,
} from "../validate"

describe("test mail", () => {
  test("empty mail", () => {
    expect(validateEmail("")).toBe("Введите адрес почты")
  })

  test("not correct mail", () => {
    expect(validateEmail("1")).toBe("Введите корректный адрес почты")
  })

  test("correct mail", () => {
    expect(validateEmail("test@gmail.com")).toBe("")
  })
})

describe("test password", () => {
  test("empty password", () => {
    expect(validatePassword("")).toBe("Введите пароль")
  })

  test("password little", () => {
    expect(validatePassword("1".repeat(MIN_PASSWORD_LENGTH - 1))).toBe(
      `Пароль должен быть не менее ${MIN_PASSWORD_LENGTH} символов`,
    )
  })

  test("correct password", () => {
    expect(validatePassword("1".repeat(MIN_PASSWORD_LENGTH))).toBe("")
  })
})
