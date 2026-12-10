import { useState } from "react"

type Props = {
  id: string
  type: string
  label: string
  placeholder: string
  value: string
  error: string
  onChange: (value: string) => void
}

export const Input = ({
  id,
  type,
  label,
  placeholder,
  value,
  error,
  onChange,
}: Props) => {
  const [show, setShow] = useState(false)

  return (
    <div className="password">
      <label htmlFor={id}>{label}</label>

      <div className="password-view">
        <input
          id={id}
          type={show ? "text" : type}
          placeholder={placeholder}
          value={value}
          onChange={(event) => onChange(event.target.value)}
        />

        {type === "password" && (
          <button
            type="button"
            className="button-password"
            onClick={() => setShow(!show)}
          >
            <img
              src={show ? "/icons/eye-off.svg" : "/icons/eye.svg"}
              className="button-icon"
              alt="Показать пароль"
            />
          </button>
        )}
      </div>

      <p className="error-message">{error}</p>
    </div>
  )
}
