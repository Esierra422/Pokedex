import {readAndWrite} from './csvScript.js'

const collection = await readAndWrite();

        //jquery suggestion feature
        $( async function() {
            var availableTags = await collection;
            $( "#searchName" ).autocomplete({
            source: availableTags
            });
        } );
