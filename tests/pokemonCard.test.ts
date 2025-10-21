import request from 'supertest'
import { app } from '../src'
import { prismaMock } from './jest.setup'

describe('PokemonCard API', () => {
  describe('GET /pokemons-cards', () => {
    it('should fetch all PokemonCards', async () => {
      const mockPokemonCards = [
        {
          id: 1,
          name: 'Pikachu',
          pokedexId: 25,
          typeId: 1,
          lifePoints: 60,
          size: null,
          weight: null,
          imageUrl: null,
          weakness: null,
          attackId: 1,
        },
      ]
      prismaMock.pokemonCard.findMany.mockResolvedValue(mockPokemonCards)

      const response = await request(app).get('/pokemons-cards')
      expect(response.status).toBe(200)
      expect(response.body).toEqual(mockPokemonCards)
    })

    it('should return 204 if no PokemonCards are found', async () => {
      prismaMock.pokemonCard.findMany.mockResolvedValue([])

      const response = await request(app).get('/pokemons-cards')
      expect(response.status).toBe(204)
      expect(response.body).toEqual({})
    })

    it('should handle server errors', async () => {
      prismaMock.pokemonCard.findMany.mockRejectedValue(
        new Error('Database error'),
      )

      const response = await request(app).get('/pokemons-cards')
      expect(response.status).toBe(500)
      expect(response.body).toEqual({ error: 'Database error' })
    })
  })

  describe('GET /pokemons-cards/:pokemonCardId', () => {
    it('should fetch a PokemonCard by ID', async () => {
      const mockPokemonCard = {
        id: 1,
        name: 'Pikachu',
        pokedexId: 25,
        typeId: 1,
        lifePoints: 60,
        size: null,
        weight: null,
        imageUrl: null,
        weakness: null,
        attackId: 1,
      }
      prismaMock.pokemonCard.findUnique.mockResolvedValue(mockPokemonCard)

      const response = await request(app).get('/pokemons-cards/1')
      expect(response.status).toBe(200)
      expect(response.body).toEqual(mockPokemonCard)
    })

    it('should return 404 if PokemonCard is not found', async () => {
      prismaMock.pokemonCard.findUnique.mockResolvedValue(null)

      const response = await request(app).get('/pokemons-cards/999')
      expect(response.status).toBe(404)
      expect(response.body).toEqual({})
    })

    it('should handle server errors', async () => {
      prismaMock.pokemonCard.findUnique.mockRejectedValue(
        new Error('Database error'),
      )

      const response = await request(app).get('/pokemons-cards/1')
      expect(response.status).toBe(500)
      expect(response.body).toEqual({ error: 'Database error' })
    })
  })

  describe('POST /pokemon-cards', () => {
    it('should create a new PokemonCard', async () => {
      const createdPokemonCard = {
        id: 1,
        name: 'Bulbizarre',
        pokedexId: 1,
        typeId: 1,
        lifePoints: 45,
        weight: 6.9,
        size: 0.7,
        imageUrl:
          'https://assets.pokemon.com/assets/cms2/img/pokedex/full/001.png',
        weakness: null,
        attackId: 1,
      }

      const type = {
        id: 1,
        name: 'Normal',
      }
      const attack = {
        id: 1,
        name: 'Tackle',
        damages: 40,
        typeId: 1,
      }

      prismaMock.type.findUnique.mockResolvedValue(type)

      prismaMock.pokemonCard.create.mockResolvedValue(createdPokemonCard)

      prismaMock.pokemonAttack.findUnique.mockResolvedValue(attack)

      const response = await request(app)
        .post('/pokemon-cards')
        .set('Authorization', 'Bearer mockedToken')
        .send(createdPokemonCard)

      expect(response.status).toBe(201)
      expect(response.body).toEqual({})
    })

    it('should return an error if the name is missing', async () => {
      const newPokemonCard = {
        pokedexId: 1,
        typeId: 2,
        lifePoints: 45,
        size: null,
        weight: null,
        imageUrl: null,
        attackId: 1,
      }

      const response = await request(app)
        .post('/pokemon-cards')
        .set('Authorization', 'Bearer mockedToken')
        .send(newPokemonCard)
      expect(response.status).toBe(400)
      expect(response.body.error).toEqual(
        'Le nom, le pokedexId, le typeId , les lifePoints et les attackId sont requis.',
      )
    })

    it('should return an error if the pokedexId is missing', async () => {
      const newPokemonCard = {
        name: 'Bulbasaur',
        typeId: 2,
        lifePoints: 45,
        size: null,
        weight: null,
        imageUrl: null,
      }

      const response = await request(app)
        .post('/pokemon-cards')
        .set('Authorization', 'Bearer mockedToken')
        .send(newPokemonCard)

      expect(response.status).toBe(400)
      expect(response.body.error).toEqual(
        'Le nom, le pokedexId, le typeId , les lifePoints et les attackId sont requis.',
      )
    })

    it('should return an error if the typeId is missing', async () => {
      const newPokemonCard = {
        name: 'Bulbasaur',
        pokedexId: 1,
        lifePoints: 45,
        size: null,
        weight: null,
        imageUrl: null,
        attackId: 1,
      }

      const response = await request(app)
        .post('/pokemon-cards')
        .set('Authorization', 'Bearer mockedToken')
        .send(newPokemonCard)

      expect(response.status).toBe(400)
      expect(response.body.error).toEqual(
        'Le nom, le pokedexId, le typeId , les lifePoints et les attackId sont requis.',
      )
    })

    it('should return an error if the lifePoints is missing', async () => {
      const newPokemonCard = {
        name: 'Bulbasaur',
        pokedexId: 1,
        typeId: 2,
        size: null,
        weight: null,
        imageUrl: null,
      }

      const response = await request(app)
        .post('/pokemon-cards')
        .set('Authorization', 'Bearer mockedToken')
        .send(newPokemonCard)

      expect(response.status).toBe(400)
      expect(response.body.error).toEqual(
        'Le nom, le pokedexId, le typeId , les lifePoints et les attackId sont requis.',
      )
    })

    it('should return an error if the attackId is missing', async () => {
      const newPokemonCard = {
        name: 'Bulbasaur',
        pokedexId: 1,
        typeId: 2,
        lifePoints: 45,
        size: null,
        weight: null,
        imageUrl: null,
      }

      const response = await request(app)
        .post('/pokemon-cards')
        .set('Authorization', 'Bearer mockedToken')
        .send(newPokemonCard)

      expect(response.status).toBe(400)
      expect(response.body.error).toEqual(
        'Le nom, le pokedexId, le typeId , les lifePoints et les attackId sont requis.',
      )
    })

    it('should return an error if the typeId does not exist', async () => {
      const newPokemonCard = {
        name: 'Bulbasaur',
        pokedexId: 1,
        typeId: 999,
        lifePoints: 45,
        size: null,
        weight: null,
        imageUrl: null,
        weakness: null,
        attackId: 1,
      }

      const response = await request(app)
        .post('/pokemon-cards')
        .set('Authorization', 'Bearer mockedToken')
        .send(newPokemonCard)

      expect(response.status).toBe(400)
      expect(response.body.error).toEqual(
        `Le type avec l'id ${newPokemonCard.typeId} n'existe pas.`,
      )
    })

    it('should return an error if the attackId does not exist', async () => {
      const newPokemonCard = {
        name: 'Bulbasaur',
        pokedexId: 1,
        typeId: 1,
        lifePoints: 45,
        size: null,
        weight: null,
        imageUrl: null,
        weakness: null,
        attackId: 999,
      }

      prismaMock.type.findUnique.mockResolvedValue({ id: 1, name: 'Normal' })

      const response = await request(app)
        .post('/pokemon-cards')
        .set('Authorization', 'Bearer mockedToken')
        .send(newPokemonCard)

      expect(response.status).toBe(400)
      expect(response.body.error).toEqual(
        `L'attaque avec l'id ${newPokemonCard.attackId} n'existe pas.`,
      )
    })

    it('should return an error if the Pokémon with the same name or pokedexId already exists', async () => {
      const newPokemonCard = {
        name: 'Bulbasaur',
        pokedexId: 1,
        typeId: 1,
        lifePoints: 45,
        size: null,
        weight: null,
        imageUrl: null,
        attackId: 1,
      }

      const existingPokemon = {
        id: 1,
        name: 'Bulbasaur',
        pokedexId: 1,
        typeId: 1,
        lifePoints: 45,
        size: null,
        weight: null,
        imageUrl: null,
        weakness: null,
        attackId: 1,
      }

      prismaMock.pokemonCard.findFirst.mockResolvedValue(existingPokemon)

      const response = await request(app)
        .post('/pokemon-cards')
        .set('Authorization', 'Bearer mockedToken')
        .send(newPokemonCard)

      expect(response.status).toBe(400)
      expect(response.body.error).toEqual(
        'Un Pokémon avec ce nom ou pokedexId existe déjà.',
      )
    })

    it('should handle server errors', async () => {
      const newPokemonCard = {
        name: 'Bulbasaur',
        pokedexId: 1,
        typeId: 1,
        lifePoints: 45,
        size: null,
        weight: null,
        imageUrl: null,
        attackId: 1,
      }
      prismaMock.type.findUnique.mockResolvedValue({ id: 1, name: 'Normal' })

      prismaMock.pokemonAttack.findUnique.mockResolvedValue({
        id: 1,
        name: 'Tackle',
        damages: 40,
        typeId: 1,
      })

      prismaMock.pokemonCard.create.mockRejectedValue(
        new Error('Database error'),
      )

      const response = await request(app)
        .post('/pokemon-cards')
        .set('Authorization', 'Bearer mockedToken')
        .send(newPokemonCard)

      expect(response.status).toBe(500)
      expect(response.body).toEqual({ error: 'Database error' })
    })

    it('should return 401 if no token is provided', async () => {
      const newPokemonCard = {
        name: 'Bulbasaur',
        pokedexId: 1,
        typeId: 1,
        lifePoints: 45,
        size: null,
        weight: null,
        imageUrl: null,
      }

      const response = await request(app)
        .post('/pokemon-cards')
        .send(newPokemonCard)

      expect(response.status).toBe(401)
      expect(response.body).toEqual({})
    })
  })

  describe('PATCH /pokemon-cards/:pokemonCardId', () => {
    it('should return 401 if no token is provided', async () => {
      const response = await request(app).patch('/pokemon-cards/1')

      expect(response.status).toBe(401)
      expect(response.body).toEqual({})
    })
    it('should return 500 if there is a database error', async () => {
      const newPokemonCard = {
        id: 1,
        name: 'Bulbasaur',
        pokedexId: 1,
        typeId: 1,
        lifePoints: 50,
        size: null,
        weight: null,
        imageUrl: null,
        weakness: null,
        attackId: 1,
      }
      const oldPokemonCard = {
        id: 1,
        name: 'Bulbasaur',
        pokedexId: 1,
        typeId: 1,
        lifePoints: 45,
        size: null,
        weight: null,
        imageUrl: null,
        weakness: null,
        attackId: 1,
      }

      prismaMock.pokemonCard.findUnique.mockResolvedValue(oldPokemonCard)
      prismaMock.type.findUnique.mockResolvedValue({ id: 1, name: 'Normal' })
      prismaMock.pokemonAttack.findUnique.mockResolvedValue({
        id: 1,
        name: 'Tackle',
        damages: 40,
        typeId: 1,
      })
      prismaMock.pokemonCard.update.mockRejectedValue(
        new Error('Database error'),
      )

      const response = await request(app)
        .patch('/pokemon-cards/1')
        .set('Authorization', 'Bearer mockedToken')
        .send(newPokemonCard)

      expect(response.status).toBe(500)
      expect(response.body).toEqual({ error: 'Database error' })
    })
    it('should return 404 if the pokemon card does not exist', async () => {
      const newPokemonCard = {
        id: 1,
        name: 'Bulbasaur',
        pokedexId: 1,
        typeId: 1,
        lifePoints: 50,
        size: null,
        weight: null,
        imageUrl: null,
      }

      prismaMock.pokemonCard.findUnique.mockResolvedValue(null)

      const response = await request(app)
        .patch('/pokemon-cards/1')
        .set('Authorization', 'Bearer mockedToken')
        .send(newPokemonCard)

      expect(response.status).toBe(404)
      expect(response.body).toEqual({
        error: "Pas de Pokemon avec l'ID renseigné",
      })
    })
    it('should return 400 if a Pokemon with the same name or pokedexId already exists', async () => {
      const duplicatePokemon = {
        id: 1,
        name: 'Bulbasaur',
        pokedexId: 1,
        typeId: 1,
        lifePoints: 45,
        size: 0.7,
        weight: 6.9,
        imageUrl:
          'https://assets.pokemon.com/assets/cms2/img/pokedex/full/001.png',
        weakness: null,
        attackId: 1,
      }

      const existingPokemon = {
        id: 2,
        name: 'Bulbasaur',
        pokedexId: 1,
        typeId: 1,
        lifePoints: 50,
        size: 0.7,
        weight: 6.9,
        imageUrl:
          'https://assets.pokemon.com/assets/cms2/img/pokedex/full/001.png',
        weakness: null,
        attackId: 1,
      }

      prismaMock.pokemonCard.findUnique.mockResolvedValue(duplicatePokemon)
      prismaMock.pokemonCard.findFirst.mockResolvedValue(existingPokemon)
      prismaMock.type.findUnique.mockResolvedValue({ id: 1, name: 'Grass' })
      prismaMock.pokemonAttack.findUnique.mockResolvedValue({
        id: 1,
        name: 'Tackle',
        damages: 40,
        typeId: 1,
      })

      const response = await request(app)
        .patch('/pokemon-cards/1')
        .set('Authorization', 'Bearer mockedToken')
        .send(duplicatePokemon)

      expect(response.status).toBe(400)
      expect(response.body.error).toEqual(
        'Un Pokémon avec ce nom ou pokedexId existe déjà.',
      )
    })

    it('should return 400 if required fields are missing (name, pokedexId, typeId, lifePoints or attackId)', async () => {
      const existingPokemon = {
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
      }

      prismaMock.pokemonCard.findUnique.mockResolvedValue(existingPokemon)
      prismaMock.type.findUnique.mockResolvedValue({ id: 1, name: 'Electric' })

      const invalidPokemonMissingName = {
        pokedexId: 1,
        typeId: 1,
        lifePoints: 45,
        size: 0.7,
        weight: 6.9,
        imageUrl:
          'https://assets.pokemon.com/assets/cms2/img/pokedex/full/001.png',
      }

      const response = await request(app)
        .patch('/pokemon-cards/1')
        .set('Authorization', 'Bearer mockedToken')
        .send(invalidPokemonMissingName)

      expect(response.status).toBe(400)
      expect(response.body.error).toEqual(
        'Le nom, le pokedexId, le typeId , les lifePoints et les attackId sont requis.',
      )

      const invalidPokemonMissingPokedexId = {
        name: 'Bulbasaur',
        typeId: 1,
        lifePoints: 45,
        size: 0.7,
        weight: 6.9,
        imageUrl:
          'https://assets.pokemon.com/assets/cms2/img/pokedex/full/001.png',
      }

      const response2 = await request(app)
        .patch('/pokemon-cards/1')
        .set('Authorization', 'Bearer mockedToken')
        .send(invalidPokemonMissingPokedexId)

      expect(response2.status).toBe(400)
      expect(response2.body.error).toEqual(
        'Le nom, le pokedexId, le typeId , les lifePoints et les attackId sont requis.',
      )

      const invalidPokemonMissingTypeId = {
        name: 'Bulbasaur',
        pokedexId: 1,
        lifePoints: 45,
        size: 0.7,
        weight: 6.9,
        imageUrl:
          'https://assets.pokemon.com/assets/cms2/img/pokedex/full/001.png',
      }

      const response3 = await request(app)
        .patch('/pokemon-cards/1')
        .set('Authorization', 'Bearer mockedToken')
        .send(invalidPokemonMissingTypeId)

      expect(response3.status).toBe(400)
      expect(response3.body.error).toEqual(
        'Le nom, le pokedexId, le typeId , les lifePoints et les attackId sont requis.',
      )

      const invalidPokemonMissingLifePoints = {
        name: 'Bulbasaur',
        pokedexId: 1,
        typeId: 1,
        size: 0.7,
        weight: 6.9,
        imageUrl:
          'https://assets.pokemon.com/assets/cms2/img/pokedex/full/001.png',
      }

      const response4 = await request(app)
        .patch('/pokemon-cards/1')
        .set('Authorization', 'Bearer mockedToken')
        .send(invalidPokemonMissingLifePoints)

      expect(response4.status).toBe(400)
      expect(response4.body.error).toEqual(
        'Le nom, le pokedexId, le typeId , les lifePoints et les attackId sont requis.',
      )

      const invalidPokemonMissingAttackId = {
        name: 'Bulbasaur',
        pokedexId: 1,
        typeId: 1,
        lifePoints: 45,
        size: 0.7,
        weight: 6.9,
        imageUrl:
          'https://assets.pokemon.com/assets/cms2/img/pokedex/full/001.png',
      }

      const response5 = await request(app)
        .patch('/pokemon-cards/1')
        .set('Authorization', 'Bearer mockedToken')
        .send(invalidPokemonMissingAttackId)

      expect(response5.status).toBe(400)
      expect(response5.body.error).toEqual(
        'Le nom, le pokedexId, le typeId , les lifePoints et les attackId sont requis.',
      )
    })

    it('should return 400 if the type with the given typeId does not exist', async () => {
      const existingPokemon = {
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
      }

      prismaMock.pokemonCard.findUnique.mockResolvedValue(existingPokemon)

      prismaMock.type.findUnique.mockResolvedValue(null)

      const invalidPokemonWithInvalidTypeId = {
        name: 'Bulbasaur',
        pokedexId: 1,
        typeId: 999,
        lifePoints: 45,
        size: 0.7,
        weight: 6.9,
        imageUrl:
          'https://assets.pokemon.com/assets/cms2/img/pokedex/full/001.png',
        weakness: null,
        attackId: 1,
      }

      const response = await request(app)
        .patch('/pokemon-cards/1')
        .set('Authorization', 'Bearer mockedToken')
        .send(invalidPokemonWithInvalidTypeId)

      expect(response.status).toBe(400)
      expect(response.body.error).toEqual(
        `Le type avec l'id ${invalidPokemonWithInvalidTypeId.typeId} n'existe pas.`,
      )
    })

    it('should return 200 if the Pokémon is successfully updated', async () => {
      const existingPokemon = {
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
      }

      prismaMock.pokemonCard.findUnique.mockResolvedValue(existingPokemon)

      prismaMock.type.findUnique.mockResolvedValue({ id: 1, name: 'Electric' })

      prismaMock.pokemonAttack.findUnique.mockResolvedValue({
        id: 1,
        name: 'Tackle',
        damages: 40,
        typeId: 1,
      })

      const updatedPokemon = {
        name: 'Pikachu',
        pokedexId: 25,
        typeId: 1,
        lifePoints: 80,
        size: 0.8,
        weight: 6.1,
        imageUrl:
          'https://assets.pokemon.com/assets/cms2/img/pokedex/full/025.png',
        weakness: null,
        attackId: 1,
      }

      prismaMock.pokemonCard.update.mockResolvedValue({
        id: 1,
        ...updatedPokemon,
      })

      const response = await request(app)
        .patch('/pokemon-cards/1')
        .set('Authorization', 'Bearer mockedToken')
        .send(updatedPokemon)

      expect(response.status).toBe(200)
      expect(response.text).toEqual('Le Pokémon a bien été modifié')
    })

    it('should return 400 if the attackId is not provided', async () => {
      const existingPokemon = {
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
      }
      const updatedPokemon = {
        name: 'Pikachu',
        pokedexId: 25,
        typeId: 1,
        lifePoints: 80,
        size: 0.8,
        weight: 6.1,
        imageUrl:
          'https://assets.pokemon.com/assets/cms2/img/pokedex/full/025.png',
        weakness: null,
        attackId: 1,
      }
      prismaMock.type.findUnique.mockResolvedValue({ id: 1, name: 'Electric' })
      prismaMock.pokemonCard.findUnique.mockResolvedValue(existingPokemon)

      const response = await request(app)
        .patch('/pokemon-cards/1')
        .set('Authorization', 'Bearer mockedToken')
        .send(updatedPokemon)

      expect(response.status).toBe(400)
      expect(response.body.error).toEqual(
        `L'attaque avec l'id ${updatedPokemon.attackId} n'existe pas.`,
      )
    })
  })

  describe('DELETE /pokemon-cards/:id', () => {
    it('should delete a PokemonCard successfully', async () => {
      const existingPokemon = {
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
      }

      prismaMock.pokemonCard.findUnique.mockResolvedValue(existingPokemon)
      prismaMock.pokemonCard.delete.mockResolvedValue(existingPokemon)

      const response = await request(app)
        .delete('/pokemon-cards/1')
        .set('Authorization', 'Bearer mockedToken')

      expect(response.status).toBe(200)
      expect(response.text).toEqual('Le Pokémon a bien été supprimé')
    })

    it('should return 404 if PokemonCard does not exist', async () => {
      prismaMock.pokemonCard.findUnique.mockResolvedValue(null)

      const response = await request(app)
        .delete('/pokemon-cards/999')
        .set('Authorization', 'Bearer mockedToken')

      expect(response.status).toBe(404)
      expect(response.body.error).toEqual("Pas de Pokemon avec l'ID renseigné")
    })

    it('should return 500 if there is a database error', async () => {
      prismaMock.pokemonCard.findUnique.mockRejectedValue(
        new Error('Database error'),
      )

      const response = await request(app)
        .delete('/pokemon-cards/1')
        .set('Authorization', 'Bearer mockedToken')

      expect(response.status).toBe(500)
      expect(response.body).toEqual({ error: 'Database error' })
    })

    it('should return 401 if no token is provided', async () => {
      const response = await request(app).delete('/pokemon-cards/1')

      expect(response.status).toBe(401)
      expect(response.body).toEqual({})
    })
  })
})
