import { verifyJWT } from '../common/common.middleware'
import { Router } from 'express'
import {
  getAllAttacks,
  getAttackById,
  createAttack,
  updateAttack,
  deleteAttack,
} from './pokemonAttack.controller'

export const pokemonAttackRouter = Router()

pokemonAttackRouter.get('/pokemon-attacks', getAllAttacks)
pokemonAttackRouter.get('/pokemon-attacks/:id', getAttackById)
pokemonAttackRouter.post('/pokemon-attacks', verifyJWT, createAttack)
pokemonAttackRouter.patch('/pokemon-attacks/:id', verifyJWT, updateAttack)
pokemonAttackRouter.delete('/pokemon-attacks/:id', verifyJWT, deleteAttack)
