import type { WordRepository } from '../application/startGame'

export const localWords: WordRepository = {
  all: () => [
    'ABACAXI',
    'BANANA SPLIT',
    'GUARDA-CHUVA',
    'JANELA',
    'MAÇÃ',
    'PROGRAMA',
    'TECLADO',
    'VIOLÃO',
  ],
}