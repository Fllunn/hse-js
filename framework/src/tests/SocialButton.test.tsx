import { render, screen } from "@testing-library/react"
import { expect, test } from "vitest"
import { SocialButton } from "../components/SocialButton"

test("social button text", () => {
  render(
    <SocialButton
      id="google-button"
      icon="/icons/google-icon.svg"
      text="Войти через Google"
    />,
  )

  expect(screen.getByText("Войти через Google"))
})
