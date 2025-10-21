import { Request, Response } from 'express'
import prisma from '../client'

export const getPokemons = async (req: Request, res: Response) => {
  try {
    const pokemons = await prisma.pokemonCard.findMany()
    if (pokemons.length === 0) {
      res.status(204).send('pas de pokemons trouvés')
    } else {
      res.status(200).send(pokemons)
    }
  } catch (error: any) {
    res.status(500).send({ error: error.message })
  }
}

export const getPokemon = async (req: Request, res: Response) => {
  try {
    const pokemon = await prisma.pokemonCard.findUnique({
      where: { id: Number(req.params.pokemonCardId) },
    })
    if (!pokemon) {
      res.status(404).send("Il n'y a pas de Pokemon avec cet ID")
    } else {
      res.status(200).send(pokemon)
    }
  } catch (error: any) {
    res.status(500).send({ error: error.message })
  }
}

export const createPokemon = async (req: Request, res: Response) => {
  try {
    if (
      !req.body.name ||
      !req.body.pokedexId ||
      !req.body.typeId ||
      !req.body.lifePoints ||
      !req.body.attackId
    ) {
      res.status(400).send({
        error:
          'Le nom, le pokedexId, le typeId , les lifePoints et les attackId sont requis.',
      })
    } else {
      const existingPokemon = await prisma.pokemonCard.findFirst({
        where: {
          OR: [{ name: req.body.name }, { pokedexId: req.body.pokedexId }],
        },
      })
      const typeExists = await prisma.type.findUnique({
        where: { id: req.body.typeId },
      })
      const attackExists = await prisma.pokemonAttack.findUnique({
        where: { id: req.body.attackId },
      })

      if (existingPokemon) {
        res.status(400).send({
          error: 'Un Pokémon avec ce nom ou pokedexId existe déjà.',
        })
      } else if (!typeExists) {
        res.status(400).send({
          error: `Le type avec l'id ${req.body.typeId} n'existe pas.`,
        })
      } else if (!attackExists) {
        res.status(400).send({
          error: `L'attaque avec l'id ${req.body.attackId} n'existe pas.`,
        })
      } else {
        const pokemon = await prisma.pokemonCard.create({ data: req.body })
        res.status(201).send('Le Pokémon a bien été ajouté')
      }
    }
  } catch (error: any) {
    res.status(500).send({ error: error.message })
  }
}

export const updatePokemonCard = async (req: Request, res: Response) => {
  try {
    const pokemon = await prisma.pokemonCard.findUnique({
      where: { id: Number(req.params.pokemonCardId) },
    })
    if (!pokemon) {
      res.status(404).send({ error: "Pas de Pokemon avec l'ID renseigné" })
    } else {
      const existingPokemon = await prisma.pokemonCard.findFirst({
        where: {
          OR: [{ name: req.body.name }, { pokedexId: req.body.pokedexId }],
        },
      })

      if (
        !req.body.name ||
        !req.body.pokedexId ||
        !req.body.typeId ||
        !req.body.lifePoints ||
        !req.body.attackId
      ) {
        res.status(400).send({
          error:
            'Le nom, le pokedexId, le typeId , les lifePoints et les attackId sont requis.',
        })
      } else {
        const typeExists = await prisma.type.findUnique({
          where: { id: req.body.typeId },
        })
        const attackExists = await prisma.pokemonAttack.findUnique({
          where: { id: req.body.attackId },
        })
        if (!typeExists) {
          res.status(400).send({
            error: `Le type avec l'id ${req.body.typeId} n'existe pas.`,
          })
        } else if (!attackExists) {
          res.status(400).send({
            error: `L'attaque avec l'id ${req.body.attackId} n'existe pas.`,
          })
        } else if (
          existingPokemon &&
          existingPokemon.id !== Number(req.params.pokemonCardId)
        ) {
          res
            .status(400)
            .send({ error: 'Un Pokémon avec ce nom ou pokedexId existe déjà.' })
        } else {
          const updatedPokemon = await prisma.pokemonCard.update({
            where: { id: Number(req.params.pokemonCardId) },
            data: req.body,
          })
          res.status(200).send('Le Pokémon a bien été modifié')
        }
      }
    }
  } catch (error: any) {
    res.status(500).send({ error: error.message })
  }
}

export const deletePokemonCard = async (req: Request, res: Response) => {
  try {
    const pokemon = await prisma.pokemonCard.findUnique({
      where: { id: Number(req.params.pokemonCardId) },
    })
    if (!pokemon) {
      res.status(404).send({ error: "Pas de Pokemon avec l'ID renseigné" })
    } else {
      await prisma.pokemonCard.delete({
        where: { id: Number(req.params.pokemonCardId) },
      })
      res.status(200).send('Le Pokémon a bien été supprimé')
    }
  } catch (error: any) {
    res.status(500).send({ error: error.message })
  }
}
