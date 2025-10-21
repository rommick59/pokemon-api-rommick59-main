import { Router } from 'express'
import {
  createPokemon,
  deletePokemonCard,
  getPokemons,
  getPokemon,
  updatePokemonCard,
} from './pokemon.controller'
import { verifyJWT } from '../common/common.middleware'

export const pokemonRouter = Router()

pokemonRouter.get('/pokemons-cards', getPokemons)
pokemonRouter.get('/pokemons-cards/:pokemonCardId', getPokemon)
pokemonRouter.post('/pokemon-cards', verifyJWT, createPokemon)
pokemonRouter.patch(
  '/pokemon-cards/:pokemonCardId',
  verifyJWT,
  updatePokemonCard,
)
pokemonRouter.delete(
  '/pokemon-cards/:pokemonCardId',
  verifyJWT,
  deletePokemonCard,
)
