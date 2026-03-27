
// import { getPokemonById } from "./js-foundation/06-promises";
// import { buildLogger } from "./plugins/logger.plugin";

// const { getAge, getUUID } = require('./plugins');


// const { emailTemplate } = require('./js-foundation/01-template');
// require('./js-foundation/02-destructuring');
// const { getUserById } =require('./js-foundation/03-callbacks');
// const { getUserById } =require('./js-foundation/04-arrow');
// const { buildMakePerson } = require('./js-foundation/05-factory');

// const getPokemonById = require('./js-foundation/06-promises');



// const logger = buildLogger('app.ts');
// logger.log('Hola mundo');
// logger.error('Esto es algo malo');

// console.log(getPokemonById(1));

// getPokemonById(4)
// .then(pokemon => console.log({ pokemon }))
// .catch(error => console.error( error.message ))
// .finally(() => console.log('Finalmente'));

// token de acceso
// Públicas



// console.log(getUserById(1));
// const id = 2;

// getUserById(id, (error, user) => {
//     if (error) {
//         throw new Error(error);
//     }
//     console.log({ user });
// });

// const obj = {
//     name: 'John',
//     birthdate: '1986-06-22'
// };

//! Referencia a la función factory y uso
// const makePerson = buildMakePerson({ getUUID, getAge});

// const john = makePerson(obj);

// console.log({ john });