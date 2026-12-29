
import fs from 'fs/promises';
import {parse} from './vanillaesCSV/src/index.js';

async function generateFile(){
//access file (creates one if DNE)
        let fileHandler = await fs.open('names.js', 'w');

        //get data from csv
        const data = await fs.readFile('./names.csv', 'utf8');
        const array = parse(data);
        //console.log(array);

        await fileHandler.write('let array = [');
 
        //clean data and prepare for 2nd pass
        for (let i = 1; i < array.length; i++){
            let value = `"${array[i][1]}",`;
            await fileHandler.write(value);
        }
        await fileHandler.write('];');
        await fileHandler.close();
}

generateFile();