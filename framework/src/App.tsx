import { SocialButton } from "./components/SocialButton"

export const App = () => {
  return (
    <main>
      <SocialButton
        id="google-button"
        icon="/icons/google-icon.svg"
        text="Войти через Google"
      />
      <SocialButton
        id="apple-button"
        icon="/icons/apple-icon.svg"
        text="Войти через Apple"
      />
    </main>
  )
}
