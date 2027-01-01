import { describe, expect, it } from 'vitest'
import { createGame, errorCount, guess, maskedWord, status } from './game'

const play = (word: string, letters: string) => [...letters].reduce(guess, createGame(word))

describe('forca', () => {
  it('revela letras acentuadas', () => {
    expect(maskedWord(play('MAÇÃ', 'ac'))).toEqual(['_', 'A', 'Ç', 'Ã'])
  })
  it('não conta letra repetida duas vezes', () => {
    expect(errorCount(play('CASA', 'zz'))).toBe(1)
  })
  it('vence ao completar a palavra', () => {
    expect(status(play('CASA', 'cas'))).toBe('won')
  })
  it('perde no sexto erro', () => {
    expect(status(play('CASA', 'bdefg'))).toBe('playing')
    expect(status(play('CASA', 'bdefgh'))).toBe('lost')
  })
  it('mostra espaço e hífen desde o início', () => {
    expect(maskedWord(createGame('A-B C'))).toEqual(['_', '-', '_', ' ', '_'])
  })
  it('vence sem precisar adivinhar espaço ou hífen', () => {
    expect(status(play('A-B C', 'abc'))).toBe('won')
  })
})