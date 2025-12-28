// Текст письма
const letterParagraphs = [
  "В конце года всегда хочется тишины.",
  "Немного тепла.",
  "И слов, которые не теряются.",
  "",
  "Пусть в новом году у тебя будет больше спокойных вечеров,",
  "больше улыбок без повода",
  "и ощущение, что всё складывается правильно.",
  "",
  "Пусть рядом будут люди, которые ценят тебя по-настоящему.",
]

// Создание снега
function createSnow() {
  const snowContainer = document.getElementById("snowContainer")
  const snowflakeCount = window.innerWidth < 768 ? 30 : 50

  for (let i = 0; i < snowflakeCount; i++) {
    const snowflake = document.createElement("div")
    snowflake.classList.add("snowflake")
    snowflake.innerHTML = "❄"
    snowflake.style.left = Math.random() * 100 + "%"
    snowflake.style.animationDuration = Math.random() * 10 + 10 + "s"
    snowflake.style.animationDelay = Math.random() * 5 + "s"
    snowflake.style.fontSize = Math.random() * 0.5 + 0.5 + "em"
    snowflake.style.opacity = Math.random() * 0.6 + 0.2
    snowContainer.appendChild(snowflake)
  }
}

// Переход между экранами
function goToScreen(screenNumber) {
  const screens = document.querySelectorAll(".screen")
  screens.forEach((screen) => screen.classList.remove("active"))

  setTimeout(() => {
    document.getElementById(`screen${screenNumber}`).classList.add("active")

    // Особая обработка для экрана письма
    if (screenNumber === 2) {
      typeLetterText()
    }
  }, 500)
}

// Эффект печатающегося текста
function typeLetterText() {
  const letterTextElement = document.getElementById("letterText")
  const continueBtn = document.getElementById("continueBtn")
  letterTextElement.innerHTML = ""

  let paragraphIndex = 0

  function addParagraph() {
    if (paragraphIndex < letterParagraphs.length) {
      const p = document.createElement("p")
      p.textContent = letterParagraphs[paragraphIndex]
      p.style.animationDelay = "0s"
      letterTextElement.appendChild(p)

      paragraphIndex++

      // Пауза между параграфами
      const nextDelay = letterParagraphs[paragraphIndex - 1] === "" ? 800 : 1500
      setTimeout(addParagraph, nextDelay)
    } else {
      // Показать кнопку после всего текста
      setTimeout(() => {
        continueBtn.classList.remove("hidden")
        continueBtn.style.animation = "fadeIn 1s ease forwards"
      }, 1000)
    }
  }

  addParagraph()
}

// Инициализация
document.addEventListener("DOMContentLoaded", () => {
  createSnow()
})
