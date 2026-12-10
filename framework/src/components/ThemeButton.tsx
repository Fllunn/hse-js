import { useEffect, useState } from "react"

const app = document.documentElement

export const ThemeButton = () => {
  const [themeIcon, setThemeIcon] = useState("/icons/weather-night.svg")

  // проверяем последнюю выбранную пользователем тему
  function chosenTheme() {
    if (localStorage.getItem("theme") === "dark") {
      app.classList.add("dark")

      setThemeIcon("/icons/white-balance-sunny.svg")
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
      setThemeIcon("/icons/white-balance-sunny.svg")
    } else {
      app.classList.remove("dark")
      app.classList.add("light")
      localStorage.setItem("theme", "light")

      // смена картинки
      setThemeIcon("/icons/weather-night.svg")
    }
  }

  useEffect(() => {
    chosenTheme()
  }, [])

  return (
    <button id="theme-toggle" className="button-theme" onClick={themeChange}>
      <img src={themeIcon} className="button-icon" alt="Сменить тему" />
    </button>
  )
}
