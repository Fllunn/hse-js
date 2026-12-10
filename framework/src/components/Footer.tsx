// ширина окна
const windowInnerWidth = window.innerWidth

// случайное целое число в [min, max]
function getRandomIntInclusive(min: number, max: number) {
  min = Math.ceil(min)
  max = Math.floor(max)
  return Math.floor(Math.random() * (max - min + 1) + min)
}

// получаем путь до случайной картинки облака
function randomSrcCloud() {
  const num = getRandomIntInclusive(1, 4)
  return `/icons/cloud/cloud${num}.png`
}

function createCloud(id: number) {
  return (
    <img
      key={id}
      src={randomSrcCloud()}
      draggable={false}
      className="cloud-icon"
      style={{
        // случайная ширина облака
        width: `${getRandomIntInclusive(64, 128)}px`,
        // случайная скорость облака
        animationDuration: `${getRandomIntInclusive(10, 30)}s`,
        // случайная задержка
        animationDelay: `${getRandomIntInclusive(-30, -2)}s`,
        // случайная расположение облака по вертикали
        top: `${getRandomIntInclusive(30, 70)}%`,
      }}
      alt=""
    />
  )
}

let countCloud = 10

// меняем количество облаков в зависимости от ширины окна
if (windowInnerWidth >= 768 && windowInnerWidth < 1024) {
  countCloud = 15
} else if (windowInnerWidth >= 1024 && windowInnerWidth < 1440) {
  countCloud = 20
} else if (windowInnerWidth >= 1440) {
  countCloud = 30
}

export const Footer = () => {
  const clouds = []

  for (let i = 0; i < countCloud; i++) {
    const cloud = createCloud(i)
    clouds.push(cloud)
  }

  return (
    <footer className="footer">
      <div>{clouds}</div>
    </footer>
  )
}
