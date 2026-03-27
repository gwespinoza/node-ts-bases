// const { getAgePlugin } = require('get-age');

export const getAge = (birthdate: string) => {
    // console.log({ currentYear: new Date().getFullYear() });

    if (!birthdate) {
        throw new Error('Birthdate is required to calculate age.');
    }
    // return getAgePlugin(birthdate);

    return new Date().getFullYear() - new Date(birthdate).getFullYear();
}
