import type { WordRepository } from '../application/startGame'

export const localWords: WordRepository = {
  all: () => ['ABACAXI', 'JANELA', 'MAÇÃ', 'PROGRAMA', 'TECLADO', 'VIOLÃO'],
}
