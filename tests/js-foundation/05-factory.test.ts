import { buildMakePerson } from '../../src/js-foundation/05-factory';


describe('js-foundation/05-factory.ts', () => {
    const getUUID = () => '123e4567-e89b-12d3-a456-426614174000';
    const getAge = () => 39;

    test('buildMakePerson should return a function', () => {
        const makePerson = buildMakePerson({getUUID, getAge});
        expect(typeof makePerson).toBe('function');
    });

    test('makePerson should return a person', () => {
        const makePerson = buildMakePerson({getUUID, getAge});
        const person = makePerson({ name: 'John Doe', birthdate: '1986-06-22' });
        console.log(person);
        expect(person).toEqual({
            id: '123e4567-e89b-12d3-a456-426614174000',
            name: 'John Doe',
            birthdate: '1986-06-22',
            age: 39
        });
    });
});