import {array} from './names.js';
//import {readAndWrite} from './csvScript.js'

//const collection = await readAndWrite();

        //jquery suggestion feature
        $( async function() {
            var availableTags = await array;
            $( "#searchName" ).autocomplete({
                source: function(request, response) {
                    var results = $.ui.autocomplete.filter(availableTags, request.term);
                    response(results.slice(0, 5));
                },
            minLength: 2,
            
            });
        } );