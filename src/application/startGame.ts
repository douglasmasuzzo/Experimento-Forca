import { createGame } from '../domain/game'

/** Porta: de onde vêm as palavras (lista local hoje, API no futuro). */
export interface WordRepository {
  all(): readonly string[]
}

export const startGame = (words: WordRepository, random: () => number = Math.random) => {
  const list = words.all()
  if (list.length === 0) throw new Error('Nenhuma palavra cadastrada')
  return createGame(list[Math.floor(random() * list.length)])
}
