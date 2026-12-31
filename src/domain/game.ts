export const MAX_ERRORS = 6

export type Game = { readonly word: string; readonly guesses: readonly string[] }
export type Status = 'playing' | 'won' | 'lost'

/** Remove acentos e cedilha: "ç" vale como "C". */
export const normalize = (text: string) =>
  text
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toUpperCase()

export const createGame = (word: string): Game => ({ word, guesses: [] })

export const errorCount = ({ word, guesses }: Game) =>
  guesses.filter((letter) => !normalize(word).includes(letter)).length

const isLetter = (char: string) => /^[A-Z]$/.test(normalize(char))

/** Letras ficam ocultas até o palpite; espaço e hífen aparecem desde o início. */
export const maskedWord = ({ word, guesses }: Game) =>
  [...word].map((char) => (!isLetter(char) || guesses.includes(normalize(char)) ? char : '_'))

export const status = (game: Game): Status => {
  if (errorCount(game) >= MAX_ERRORS) return 'lost'
  return maskedWord(game).includes('_') ? 'playing' : 'won'
}

export const guess = (game: Game, input: string): Game => {
  const letter = normalize(input)
  if (!/^[A-Z]$/.test(letter) || game.guesses.includes(letter) || status(game) !== 'playing') {
    return game
  }
  return { ...game, guesses: [...game.guesses, letter] }
}