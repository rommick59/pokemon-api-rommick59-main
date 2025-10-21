import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcrypt'
const prisma = new PrismaClient()

async function main() {
  await prisma.pokemonCard.deleteMany()
  await prisma.pokemonAttack.deleteMany()
  await prisma.type.deleteMany()
  await prisma.user.deleteMany()
  await prisma.$executeRaw`DELETE FROM sqlite_sequence WHERE name='User'`
  await prisma.$executeRaw`DELETE FROM sqlite_sequence WHERE name='PokemonCard'`
  await prisma.$executeRaw`DELETE FROM sqlite_sequence WHERE name='Type'`
  await prisma.$executeRaw`DELETE FROM sqlite_sequence WHERE name='PokemonAttack'`
  await prisma.type.createMany({
    data: [
      { name: 'Normal' },
      { name: 'Fire' },
      { name: 'Water' },
      { name: 'Grass' },
      { name: 'Electric' },
      { name: 'Ice' },
      { name: 'Fighting' },
      { name: 'Poison' },
      { name: 'Ground' },
      { name: 'Flying' },
      { name: 'Psychic' },
      { name: 'Bug' },
      { name: 'Rock' },
      { name: 'Ghost' },
      { name: 'Dragon' },
      { name: 'Dark' },
      { name: 'Steel' },
      { name: 'Fairy' },
    ],
  })

  await prisma.pokemonAttack.createMany({
    data: [
      { name: 'Tackle', damages: 40, typeId: 1 },
      { name: 'Growl', damages: 0, typeId: 1 },
      { name: 'Ember', damages: 40, typeId: 2 },
      { name: 'Smokescreen', damages: 0, typeId: 2 },
      { name: 'Water Gun', damages: 40, typeId: 3 },
      { name: 'Absorb', damages: 20, typeId: 3 },
      { name: 'Vine Whip', damages: 45, typeId: 4 },
    ],
  })
  await prisma.pokemonCard.createMany({
    data: [
      {
        name: 'Bulbizarre',
        pokedexId: 1,
        typeId: 1,
        lifePoints: 45,
        weight: 6.9,
        size: 0.7,
        imageUrl:
          'https://assets.pokemon.com/assets/cms2/img/pokedex/full/001.png',
        weakness: 'Fire',
        attackId: 1,
      },
      {
        name: 'Herbizarre',
        pokedexId: 2,
        typeId: 1,
        lifePoints: 60,
        weight: 13.0,
        size: 1.0,
        imageUrl:
          'https://assets.pokemon.com/assets/cms2/img/pokedex/full/002.png',
        weakness: 'Fire',
        attackId: 1,
      },
      {
        name: 'Florizarre',
        pokedexId: 3,
        typeId: 1,
        lifePoints: 80,
        weight: 100.0,
        size: 2.0,
        imageUrl:
          'https://assets.pokemon.com/assets/cms2/img/pokedex/full/003.png',
        weakness: 'Fire',
        attackId: 1,
      },
      {
        name: 'Salamèche',
        pokedexId: 4,
        typeId: 2,
        lifePoints: 39,
        weight: 8.5,
        size: 0.6,
        imageUrl:
          'https://assets.pokemon.com/assets/cms2/img/pokedex/full/004.png',
        weakness: 'Water',
        attackId: 1,
      },
      {
        name: 'Reptincel',
        pokedexId: 5,
        typeId: 2,
        lifePoints: 58,
        weight: 19.0,
        size: 1.1,
        imageUrl:
          'https://assets.pokemon.com/assets/cms2/img/pokedex/full/005.png',
        weakness: 'Water',
        attackId: 1,
      },
      {
        name: 'Dracaufeu',
        pokedexId: 6,
        typeId: 2,
        lifePoints: 78,
        weight: 90.5,
        size: 1.7,
        imageUrl:
          'https://assets.pokemon.com/assets/cms2/img/pokedex/full/006.png',
        weakness: 'Water',
        attackId: 1,
      },
      {
        name: 'Carapuce',
        pokedexId: 7,
        typeId: 3,
        lifePoints: 44,
        weight: 9.0,
        size: 0.5,
        imageUrl:
          'https://assets.pokemon.com/assets/cms2/img/pokedex/full/007.png',
        weakness: 'Electric',
        attackId: 1,
      },
      {
        name: 'Carabaffe',
        pokedexId: 8,
        typeId: 3,
        lifePoints: 59,
        weight: 22.5,
        size: 1.0,
        imageUrl:
          'https://assets.pokemon.com/assets/cms2/img/pokedex/full/008.png',
        weakness: 'Electric',
        attackId: 1,
      },
      {
        name: 'Tortank',
        pokedexId: 9,
        typeId: 3,
        lifePoints: 79,
        weight: 85.5,
        size: 1.6,
        imageUrl:
          'https://assets.pokemon.com/assets/cms2/img/pokedex/full/009.png',
        weakness: 'Electric',
        attackId: 1,
      },
      {
        name: 'Chenipan',
        pokedexId: 10,
        typeId: 4,
        lifePoints: 45,
        weight: 2.9,
        size: 0.3,
        imageUrl:
          'https://assets.pokemon.com/assets/cms2/img/pokedex/full/010.png',
        weakness: 'Fire',
        attackId: 1,
      },
      {
        name: 'Chrysacier',
        pokedexId: 11,
        typeId: 4,
        lifePoints: 50,
        weight: 9.9,
        size: 0.7,
        imageUrl:
          'https://assets.pokemon.com/assets/cms2/img/pokedex/full/011.png',
        weakness: 'Fire',
        attackId: 1,
      },
      {
        name: 'Papilusion',
        pokedexId: 12,
        typeId: 4,
        lifePoints: 60,
        weight: 32.0,
        size: 1.1,
        imageUrl:
          'https://assets.pokemon.com/assets/cms2/img/pokedex/full/012.png',
        weakness: 'Fire',
        attackId: 1,
      },
      {
        name: 'Aspicot',
        pokedexId: 13,
        typeId: 5,
        lifePoints: 40,
        weight: 3.2,
        size: 0.3,
        imageUrl:
          'https://assets.pokemon.com/assets/cms2/img/pokedex/full/013.png',
        weakness: 'Fire',
        attackId: 1,
      },
      {
        name: 'Coconfort',
        pokedexId: 14,
        typeId: 5,
        lifePoints: 45,
        weight: 10.0,
        size: 0.6,
        imageUrl:
          'https://assets.pokemon.com/assets/cms2/img/pokedex/full/014.png',
        weakness: 'Fire',
        attackId: 1,
      },
      {
        name: 'Dardargnan',
        pokedexId: 15,
        typeId: 5,
        lifePoints: 65,
        weight: 29.5,
        size: 1.0,
        imageUrl:
          'https://assets.pokemon.com/assets/cms2/img/pokedex/full/015.png',
        weakness: 'Fire',
        attackId: 1,
      },
      {
        name: 'Roucool',
        pokedexId: 16,
        typeId: 6,
        lifePoints: 40,
        weight: 1.8,
        size: 0.3,
        imageUrl:
          'https://assets.pokemon.com/assets/cms2/img/pokedex/full/016.png',
        weakness: 'Electric',
        attackId: 1,
      },
      {
        name: 'Roucoups',
        pokedexId: 17,
        typeId: 6,
        lifePoints: 63,
        weight: 30.0,
        size: 1.1,
        imageUrl:
          'https://assets.pokemon.com/assets/cms2/img/pokedex/full/017.png',
        weakness: 'Electric',
        attackId: 1,
      },
      {
        name: 'Roucarnage',
        pokedexId: 18,
        typeId: 6,
        lifePoints: 83,
        weight: 39.5,
        size: 1.5,
        imageUrl:
          'https://assets.pokemon.com/assets/cms2/img/pokedex/full/018.png',
        weakness: 'Electric',
        attackId: 1,
      },
      {
        name: 'Rattata',
        pokedexId: 19,
        typeId: 7,
        lifePoints: 30,
        weight: 3.5,
        size: 0.3,
        imageUrl:
          'https://assets.pokemon.com/assets/cms2/img/pokedex/full/019.png',
        weakness: 'Fighting',
        attackId: 1,
      },
      {
        name: 'Rattatac',
        pokedexId: 20,
        typeId: 7,
        lifePoints: 55,
        weight: 18.5,
        size: 0.7,
        imageUrl:
          'https://assets.pokemon.com/assets/cms2/img/pokedex/full/020.png',
        weakness: 'Fighting',
        attackId: 1,
      },
    ],
  })
  const cryptedPassword = await bcrypt.hash('admin', 10)
  await prisma.user.createMany({
    data: [
      {
        email: 'admin@gmail.com',
        password: cryptedPassword,
      },
    ],
  })
}

main()
  .catch((e) => {
    throw e
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
