import request from 'supertest'
import { app } from '../src'
import { prismaMock } from './jest.setup'

describe('PokemonAttack API', () => {
  describe('GET /pokemon-attacks', () => {
    it('should fetch all PokemonAttacks', async () => {
      const PokemonAttacks = [{ id: 1, name: 'Tackle', damages: 40, typeId: 1 }]
      prismaMock.pokemonAttack.findMany.mockResolvedValue(PokemonAttacks)

      const response = await request(app).get('/pokemon-attacks')
      expect(response.status).toBe(200)
      expect(response.body).toEqual(PokemonAttacks)
    })

    it('should return 204 if no PokemonAttacks are found', async () => {
      prismaMock.pokemonAttack.findMany.mockResolvedValue([])

      const response = await request(app).get('/pokemon-attacks')
      expect(response.status).toBe(204)
      expect(response.body).toEqual({})
    })

    it('should handle server errors', async () => {
      prismaMock.pokemonAttack.findMany.mockRejectedValue(
        new Error('Database error'),
      )

      const response = await request(app).get('/pokemon-attacks')
      expect(response.status).toBe(500)
      expect(response.body).toEqual({ error: 'Database error' })
    })
  })

  describe('GET /pokemon-attacks/:pokemonAttackId', () => {
    it('should fetch a PokemonAttack by ID', async () => {
      const PokemonAttack = { id: 1, name: 'Tackle', damages: 40, typeId: 1 }
      prismaMock.pokemonAttack.findUnique.mockResolvedValue(PokemonAttack)

      const response = await request(app).get('/pokemon-attacks/1')
      expect(response.status).toBe(200)
      expect(response.body).toEqual(PokemonAttack)
    })

    it('should return 404 if PokemonAttack is not found', async () => {
      prismaMock.pokemonAttack.findUnique.mockResolvedValue(null)

      const response = await request(app).get('/pokemon-attacks/1')
      expect(response.status).toBe(404)
      expect(response.body).toEqual({ error: 'Attaque non trouvée' })
    })

    it('should handle server errors', async () => {
      prismaMock.pokemonAttack.findUnique.mockRejectedValue(
        new Error('Database error'),
      )

      const response = await request(app).get('/pokemon-attacks/1')
      expect(response.status).toBe(500)
      expect(response.body).toEqual({ error: 'Database error' })
    })
  })

  describe('POST /pokemon-attacks', () => {
    it('should create a new PokemonAttack', async () => {
      const PokemonAttack = { id: 1, name: 'Tackle', damages: 40, typeId: 1 }
      prismaMock.type.findUnique.mockResolvedValue({ id: 1, name: 'Normal' })
      prismaMock.pokemonAttack.create.mockResolvedValue(PokemonAttack)

      const response = await request(app)
        .post('/pokemon-attacks')
        .set('Authorization', 'Bearer mockedToken')
        .send(PokemonAttack)
      expect(response.status).toBe(201)
      expect(response.body).toEqual(PokemonAttack)
    })

    it('should return 400 if the typeId is not found', async () => {
      const PokemonAttack = { id: 1, name: 'Tackle', damages: 40, typeId: 1 }
      prismaMock.type.findUnique.mockResolvedValue(null)

      const response = await request(app)
        .post('/pokemon-attacks')
        .set('Authorization', 'Bearer mockedToken')
        .send(PokemonAttack)
      expect(response.status).toBe(400)
      expect(response.body).toEqual({ error: "Type d'attaque non trouvé" })
    })

    it('should return 400 if 1 of the required fields is missing', async () => {
      const PokemonAttack = { id: 1, name: 'Tackle', typeId: 1 }
      prismaMock.type.findUnique.mockResolvedValue({ id: 1, name: 'Normal' })
      const response = await request(app)
        .post('/pokemon-attacks')
        .set('Authorization', 'Bearer mockedToken')
        .send(PokemonAttack)
      expect(response.status).toBe(400)
      expect(response.body).toEqual({ error: 'Tous les champs sont requis' })
    })

    it('should return 400 if the PokemonAttack already exists', async () => {
      const PokemonAttack = { id: 1, name: 'Tackle', damages: 40, typeId: 1 }
      const PokemonAttack2 = { id: 1, name: 'Tackle', damages: 40, typeId: 1 }
      prismaMock.type.findUnique.mockResolvedValue({ id: 1, name: 'Normal' })
      prismaMock.pokemonAttack.findUnique.mockResolvedValue(PokemonAttack2)
      prismaMock.pokemonAttack.findFirst.mockResolvedValue(PokemonAttack)

      const response = await request(app)
        .post('/pokemon-attacks')
        .set('Authorization', 'Bearer mockedToken')
        .send(PokemonAttack)
      expect(response.status).toBe(400)
      expect(response.body).toEqual({ error: 'Attaque déjà existante' })
    })

    it('should return 401 if no token is provided', async () => {
      const PokemonAttack = { id: 1, name: 'Tackle', damages: 40, typeId: 1 }
      prismaMock.type.findUnique.mockResolvedValue({ id: 1, name: 'Normal' })
      prismaMock.pokemonAttack.create.mockResolvedValue(PokemonAttack)

      const response = await request(app)
        .post('/pokemon-attacks')
        .send(PokemonAttack)
      expect(response.status).toBe(401)
      expect(response.body).toEqual({})
    })

    it('should handle server errors', async () => {
      const PokemonAttack = { id: 1, name: 'Tackle', damages: 40, typeId: 1 }
      prismaMock.type.findUnique.mockResolvedValue({ id: 1, name: 'Normal' })

      prismaMock.pokemonAttack.create.mockRejectedValue(
        new Error('Database error'),
      )

      const response = await request(app)
        .post('/pokemon-attacks')
        .set('Authorization', 'Bearer mockedToken')
        .send(PokemonAttack)
      expect(response.status).toBe(500)
      expect(response.body).toEqual({ error: 'Database error' })
    })
  })

  describe('PATCH /pokemon-attacks/:pokemonAttackId', () => {
    it('should update a pokemon attack', async () => {
      const PokemonAttack = { id: 1, name: 'Tackle', damages: 40, typeId: 1 }
      prismaMock.type.findUnique.mockResolvedValue({ id: 1, name: 'Normal' })
      prismaMock.pokemonAttack.findUnique.mockResolvedValue(PokemonAttack)
      prismaMock.pokemonAttack.update.mockResolvedValue(PokemonAttack)

      const response = await request(app)
        .patch('/pokemon-attacks/1')
        .set('Authorization', 'Bearer mockedToken')
        .send(PokemonAttack)
      expect(response.status).toBe(200)
      expect(response.body).toEqual(PokemonAttack)
    })

    it('should return 400 if 1 of the required fields is missing', async () => {
      const PokemonAttack = { id: 1, name: 'Tackle', damages: 40, typeId: 1 }
      prismaMock.type.findUnique.mockResolvedValue({ id: 1, name: 'Normal' })
      prismaMock.pokemonAttack.findUnique.mockResolvedValue(PokemonAttack)
      prismaMock.pokemonAttack.update.mockResolvedValue(PokemonAttack)

      const response = await request(app)
        .patch('/pokemon-attacks/1')
        .set('Authorization', 'Bearer mockedToken')
        .send({ name: 'Tackle', damages: 40 })
      expect(response.status).toBe(400)
      expect(response.body).toEqual({ error: 'Tous les champs sont requis' })
    })

    it('should return 400 if the name attack already exists', async () => {
      const PokemonAttack = { id: 1, name: 'Tackle', damages: 40, typeId: 1 }
      prismaMock.type.findUnique.mockResolvedValue({ id: 1, name: 'Normal' })
      prismaMock.pokemonAttack.findUnique.mockResolvedValue(PokemonAttack)
      prismaMock.pokemonAttack.findFirst.mockResolvedValue(PokemonAttack)

      const response = await request(app)
        .patch('/pokemon-attacks/1')
        .set('Authorization', 'Bearer mockedToken')
        .send(PokemonAttack)
      expect(response.status).toBe(400)
      expect(response.body).toEqual({ error: 'Attaque déjà existante' })
    })

    it('should return 400 if the type does not exist', async () => {
      const PokemonAttack = { id: 1, name: 'Tackle', damages: 40, typeId: 1 }
      prismaMock.type.findUnique.mockResolvedValue(null)
      prismaMock.pokemonAttack.findUnique.mockResolvedValue(PokemonAttack)

      const response = await request(app)
        .patch('/pokemon-attacks/1')
        .set('Authorization', 'Bearer mockedToken')
        .send(PokemonAttack)
      expect(response.status).toBe(400)
      expect(response.body).toEqual({ error: 'Type non trouvé' })
    })

    it('should return 404 if the pokemon attack does not exist', async () => {
      const PokemonAttack = { id: 2, name: 'Tackle', damages: 40, typeId: 1 }
      prismaMock.type.findUnique.mockResolvedValue({ id: 1, name: 'Normal' })
      prismaMock.pokemonAttack.findUnique.mockResolvedValue(null)
      const response = await request(app)
        .patch('/pokemon-attacks/1')
        .set('Authorization', 'Bearer mockedToken')
        .send(PokemonAttack)
      expect(response.status).toBe(404)
      expect(response.body).toEqual({ error: 'Attaque non trouvée' })
    })

    it('should return 401 if no token is provided', async () => {
      const PokemonAttack = { id: 1, name: 'Tackle', damages: 40, typeId: 1 }
      prismaMock.type.findUnique.mockResolvedValue({ id: 1, name: 'Normal' })
      prismaMock.pokemonAttack.findUnique.mockResolvedValue(PokemonAttack)

      const response = await request(app)
        .patch('/pokemon-attacks/1')
        .send(PokemonAttack)
      expect(response.status).toBe(401)
      expect(response.body).toEqual({})
    })

    it('should handle server errors', async () => {
      const PokemonAttack = { id: 1, name: 'Tackle', damages: 40, typeId: 1 }
      prismaMock.type.findUnique.mockResolvedValue({ id: 1, name: 'Normal' })
      prismaMock.pokemonAttack.findUnique.mockResolvedValue(PokemonAttack)
      prismaMock.pokemonAttack.update.mockRejectedValue(
        new Error('Database error'),
      )

      const response = await request(app)
        .patch('/pokemon-attacks/1')
        .set('Authorization', 'Bearer mockedToken')
        .send(PokemonAttack)
      expect(response.status).toBe(500)
      expect(response.body).toEqual({ error: 'Database error' })
    })
  })

  describe('DELETE /pokemon-attacks/:id', () => {
    it('should delete a pokemon attack', async () => {
      const PokemonAttack = { id: 1, name: 'Tackle', damages: 40, typeId: 1 }
      prismaMock.type.findUnique.mockResolvedValue({ id: 1, name: 'Normal' })
      prismaMock.pokemonAttack.findUnique.mockResolvedValue(PokemonAttack)
      prismaMock.pokemonAttack.delete.mockResolvedValue(PokemonAttack)

      const response = await request(app)
        .delete('/pokemon-attacks/1')
        .set('Authorization', 'Bearer mockedToken')
      expect(response.status).toBe(200)
      expect(response.text).toEqual('Attaque supprimée avec succès')
    })

    it('should handle server errors', async () => {
      const PokemonAttack = { id: 1, name: 'Tackle', damages: 40, typeId: 1 }
      prismaMock.type.findUnique.mockResolvedValue({ id: 1, name: 'Normal' })
      prismaMock.pokemonAttack.findUnique.mockResolvedValue(PokemonAttack)
      prismaMock.pokemonAttack.delete.mockRejectedValue(
        new Error('Database error'),
      )

      const response = await request(app)
        .delete('/pokemon-attacks/1')
        .set('Authorization', 'Bearer mockedToken')
      expect(response.status).toBe(500)
      expect(response.body).toEqual({ error: 'Database error' })
    })

    it('should return 404 if the pokemon attack does not exist', async () => {
      prismaMock.pokemonAttack.findUnique.mockResolvedValue(null)

      const response = await request(app)
        .delete('/pokemon-attacks/1')
        .set('Authorization', 'Bearer mockedToken')
      expect(response.status).toBe(404)
      expect(response.body).toEqual({ error: 'Attaque non trouvée' })
    })

    it('should return 400 if a pokemon have this attack', async () => {
      prismaMock.pokemonAttack.findUnique.mockResolvedValue({
        id: 1,
        name: 'Tackle',
        damages: 40,
        typeId: 1,
      })
      prismaMock.pokemonCard.findFirst.mockResolvedValue({
        id: 1,
        name: 'Pikachu',
        pokedexId: 25,
        typeId: 1,
        lifePoints: 60,
        size: 0.7,
        weight: 6.0,
        imageUrl:
          'https://assets.pokemon.com/assets/cms2/img/pokedex/full/025.png',
        weakness: null,
        attackId: 1,
      })
      const response = await request(app)
        .delete('/pokemon-attacks/1')
        .set('Authorization', 'Bearer mockedToken')
      expect(response.status).toBe(400)
      expect(response.body).toEqual({
        error: 'Attaque utilisée par un Pokémon',
      })
    })

    it('should return 401 if no token is provided', async () => {
      const response = await request(app).delete('/pokemon-attacks/1')
      expect(response.status).toBe(401)
      expect(response.body).toEqual({})
    })
  })
})
