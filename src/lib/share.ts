import { getGuessStatuses } from './statuses'
import { solutionIndex } from './words'
import { GAME_TITLE } from '../constants/strings'
import { getStoredIsHighContrastMode } from './localStorage'

export const generateShareText = (
  guesses: string[],
  lost: boolean,
  isHardMode: boolean
): string => {
  return (
    `${GAME_TITLE} ${solutionIndex} ${lost ? 'X' : guesses.length}/6${
      isHardMode ? '*' : ''
    }\n\n` + generateEmojiGrid(guesses)
  )
}

export const shareStatus = (
  guesses: string[],
  lost: boolean,
  isHardMode: boolean
) => {
  navigator.clipboard.writeText(generateShareText(guesses, lost, isHardMode))
}

export const shareToWhatsApp = (
  guesses: string[],
  lost: boolean,
  isHardMode: boolean
) => {
  const text = generateShareText(guesses, lost, isHardMode)
  window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank')
}

export const shareToTelegram = (
  guesses: string[],
  lost: boolean,
  isHardMode: boolean
) => {
  const text = generateShareText(guesses, lost, isHardMode)
  const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent)
  const url = isMobile
    ? `tg://msg?text=${encodeURIComponent(text)}`
    : `https://t.me/share/url?text=${encodeURIComponent(text)}`
  window.open(url, '_blank')
}

export const shareToFacebook = (
  guesses: string[],
  lost: boolean,
  isHardMode: boolean
) => {
  const text = generateShareText(guesses, lost, isHardMode)
  const url = encodeURIComponent(window.location.href)
  const quote = encodeURIComponent(text)
  window.open(
    `https://www.facebook.com/sharer/sharer.php?u=${url}&quote=${quote}`,
    '_blank'
  )
}

export const generateEmojiGrid = (guesses: string[]) => {
  return guesses
    .map((guess) => {
      const status = getGuessStatuses(guess)
      const isHighContrast = getStoredIsHighContrastMode()
      return guess
        .split('')
        .map((_, i) => {
          switch (status[i]) {
            case 'correct':
              if (isHighContrast) {
                return '🟧'
              }
              return '🟩'
            case 'present':
              if (isHighContrast) {
                return '🟦'
              }
              return '🟨'
            default:
              if (localStorage.getItem('theme') === 'dark') {
                return '⬛'
              }
              return '⬜'
          }
        })
        .join('')
    })
    .join('\n')
}
