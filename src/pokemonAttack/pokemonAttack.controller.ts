import { Request, Response } from 'express'
import prisma from '../client'

export const getAllAttacks = async (req: Request, res: Response) => {
  try {
    const attacks = await prisma.pokemonAttack.findMany()
    if (attacks.length === 0) {
      res.status(204).send({ error: "Pas d'attaque trouvée" })
    } else {
      res.status(200).send(attacks)
    }
  } catch (error: any) {
    res.status(500).send({ error: error.message })
  }
}

export const getAttackById = async (req: Request, res: Response) => {
  const { id } = req.params
  try {
    const attack = await prisma.pokemonAttack.findUnique({
      where: { id: parseInt(id) },
    })

    if (!attack) {
      res.status(404).send({ error: 'Attaque non trouvée' })
    } else {
      res.status(200).send(attack)
    }
  } catch (error: any) {
    res.status(500).send({ error: error.message })
  }
}

export const createAttack = async (req: Request, res: Response) => {
  const { name, damages, typeId } = req.body

  try {
    if (!name || !damages || !typeId) {
      res.status(400).send({ error: 'Tous les champs sont requis' })
    } else {
      const typeExists = await prisma.type.findUnique({ where: { id: typeId } })
      const attackExisting = await prisma.pokemonAttack.findFirst({
        where: { name: name },
      })

      if (attackExisting) {
        res.status(400).send({ error: 'Attaque déjà existante' })
      } else if (!typeExists) {
        res.status(400).send({ error: "Type d'attaque non trouvé" })
      } else {
        const attack = await prisma.pokemonAttack.create({
          data: { name, damages, typeId },
        })

        res.status(201).send(attack)
      }
    }
  } catch (error: any) {
    res.status(500).send({ error: error.message })
  }
}

export const updateAttack = async (req: Request, res: Response) => {
  try {
    const { id } = req.params
    const { name, damages, typeId } = req.body

    const attack = await prisma.pokemonAttack.findUnique({
      where: { id: parseInt(id) },
    })

    if (!name || !damages || !typeId) {
      res.status(400).send({ error: 'Tous les champs sont requis' })
    } else if (!attack) {
      res.status(404).send({ error: 'Attaque non trouvée' })
    } else {
      const attackExisting = await prisma.pokemonAttack.findFirst({
        where: {
          name: name,
          id: { not: attack.id },
        },
      })

      const typeExists = await prisma.type.findUnique({ where: { id: typeId } })

      if (!typeExists) {
        res.status(400).send({ error: 'Type non trouvé' })
      } else if (attackExisting) {
        res.status(400).send({ error: 'Attaque déjà existante' })
      } else {
        const attackUpdated = await prisma.pokemonAttack.update({
          where: { id: parseInt(id) },
          data: { name, damages, typeId },
        })

        res.status(200).send(attackUpdated)
      }
    }
  } catch (error: any) {
    res.status(500).send({ error: error.message })
  }
}

export const deleteAttack = async (req: Request, res: Response) => {
  const { id } = req.params

  try {
    const attack = await prisma.pokemonAttack.findUnique({
      where: { id: parseInt(id) },
    })

    if (!attack) {
      res.status(404).send({ error: 'Attaque non trouvée' })
    } else {
      const pokemonExisting = await prisma.pokemonCard.findFirst({
        where: {
          attackId: { equals: attack.id },
        },
      })

      if (pokemonExisting) {
        res.status(400).send({ error: 'Attaque utilisée par un Pokémon' })
      } else {
        await prisma.pokemonAttack.delete({
          where: { id: parseInt(id) },
        })
        res.status(200).send('Attaque supprimée avec succès')
      }
    }
  } catch (error: any) {
    res.status(500).send({ error: error.message })
  }
}
