type Props = {
  id: string
  icon: string
  text: string
}

export const SocialButton = ({ id, icon, text }: Props) => {
  return (
    <button className="button-socials" id={id}>
      <img src={icon} className="button-icon" alt="" />
      {text}
    </button>
  )
}
