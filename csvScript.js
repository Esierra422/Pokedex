import {parse} from './vanillaesCSV/csv-main/csv-main/src/index.js'

export async function readAndWrite() {
    try {
        // //access file (creates one if DNE)
        // let fileHandler = await fs.open('suggestions.txt', 'w');

        // //get data from csv
        // const data = await fs.readFile('./names.csv', 'utf8');
        // const array = parse(data);
        // //console.log(array);
 
        // //clean data and prepare for 2nd pass
        // for (let i = 1; i < array.length; i++){
        //     let value = `${array[i][1]}\n`;
        //     await fileHandler.write(value);
        // }

        //get data from txt
        const response = await fetch('./suggestions.txt');
        const text = await response.text();
        const array2 = parse(text);
        //console.log(array2);
        return array2;

    } catch (err) {
        console.error('error:', err);
    }
}