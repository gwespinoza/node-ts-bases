import { getPokemonById } from '../../src/js-foundation/06-promises';

describe('js-foundation/06-promises.ts', () => {

    test('getPokemonById should return a pokemon', async () => {
        const pokemonId = 1;
        const pokemonName = await getPokemonById(pokemonId);

        expect(pokemonName).toBe('bulbasaur');
    });

    test('getPokemonById should throw an error for non-existing pokemon', async () => {
        const pokemonId = 9999;
             
        try {
            await getPokemonById(pokemonId);
        } catch (error: any) {
            //expect(error).toBeInstanceOf(Error);
            expect(error.message).toBe(`Pokemon not found with id ${pokemonId}`);
        }
    });

});