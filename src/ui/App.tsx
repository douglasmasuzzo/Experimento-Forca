import { useState } from 'react'
import { startGame, type WordRepository } from '../application/startGame'
import { MAX_ERRORS, errorCount, guess, maskedWord, status } from '../domain/game'
import './app.css'
import { Gallows } from './Gallows'

export function App({ words }: { words: WordRepository }) {
  const [game, setGame] = useState(() => startGame(words))
  const result = status(game)

  return (
    <main>
      <h1>Forca</h1>
      <Gallows errors={errorCount(game)}/> 
      <p>
        Erros: {errorCount(game)} de {MAX_ERRORS}
      </p>
      <p className="word">{maskedWord(game).join(' ')}</p>
      <div className="keys">
        {[...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'].map((letter) => (
          <button
            key={letter}
            disabled={result !== 'playing' || game.guesses.includes(letter)}
            onClick={() => setGame(guess(game, letter))}
          >
            {letter}
          </button>
        ))}
      </div>
      <p role="status">
        {result === 'won' && 'Você venceu!'}
        {result === 'lost' && `Você perdeu. A palavra era ${game.word}.`}
      </p>
      <button onClick={() => setGame(startGame(words))}>Nova palavra</button>
    </main>
  )
}
