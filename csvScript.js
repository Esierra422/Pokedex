import {parse} from '@vanillaes/csv'

export async function readAndWrite() {
    try {
        //get data from txt
        const response = await fetch('./suggestions.js');
        const text = await response.text();
        const array2 = parse(text);
        //console.log(array2);
        return array2;

    } catch (err) {
        console.error('error:', err);
    }
}