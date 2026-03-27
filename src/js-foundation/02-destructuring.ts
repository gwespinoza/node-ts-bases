

// console.log( process.env );

const { TMP, npm_lifecycle_script } = process.env;


// console.table({ TMP, npm_lifecycle_script });

export const characters = ['Flash', 'Superman','Green Lantern', 'Batman'];

const [ , , , batman ] = characters;

// console.log({ batman });