import readAndWrite from 'api.js'

const collection = readAndWrite();

        //jquery suggestion feature
        $( function() {
            var availableTags = collection;
            $( "#searchName" ).autocomplete({
            source: availableTags
            });
        } );
