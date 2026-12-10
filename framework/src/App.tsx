import { LoginForm } from "./components/LoginForm"
import { SocialButton } from "./components/SocialButton"
import { ThemeButton } from "./components/ThemeButton"
import { Footer } from "./components/Footer"

export const App = () => {
  return (
    <>
      <header className="header">
        <ThemeButton />
      </header>

      <main className="main">
        <section className="card">
          <h1 className="card-header">С возвращением!</h1>

          <LoginForm />

          <p className="divider">или</p>

          <ul className="socials">
            <li>
              <SocialButton
                id="google-button"
                icon="/icons/google-icon.svg"
                text="Войти через Google"
              />
            </li>

            <li>
              <SocialButton
                id="apple-button"
                icon="/icons/apple-icon.svg"
                text="Войти через Apple"
              />
            </li>
          </ul>

          <p className="divider">
            Нет аккаунта? <a href="#">Зарегистрироваться</a>
          </p>
        </section>
      </main>

      <Footer />
    </>
  )
}
