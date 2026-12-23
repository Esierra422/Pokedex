//gets pokemon and their evolutions
async function fetchPokemon(){
    try{
        //get pokemon json file and print it out
        const searchName = document.getElementById("searchName").value.toLowerCase();
        const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${searchName}`);
        const data = await response.json();
        console.log(data);

        //sprite
        const sprite = data.sprites.front_default;
        const imgElement = document.getElementById("sprite");
        imgElement.src = sprite;
        imgElement.style.display = "block";

        //name
        const displayName = document.getElementById("name");
        displayName.textContent = data.name;

        //id
        const displayID = document.getElementById("id");
         let ID  = data.id.toString(); // just the id
         while (ID.length < 4){ //fill with 0s
            ID = "0" + ID;
         }
         displayID.textContent = ` #${ID}`;

        //creature types
        const displayTypes = document.getElementById("types");        
        let creatureTypes = data.types;
        displayTypes.textContent = creatureTypes
        .map(type => type.type.name)
        .join(" ");

        console.log(`Fetched ${data.name}'s info.`);

        //get evolutions
        let evolutions = await fetchEvolutions(data.id.toString());
        fetchEvolutionsHelper(evolutions);
      }

    catch(error){
        console.error(error);
    }
}

//creates an array containing all pokemon evolutions (if they exist)
async function fetchEvolutions(ID){
    try{
        //GET POKEMON EVOLUTION CHAIN
        const speciesRequest = await fetch(`https://pokeapi.co/api/v2/pokemon-species/${ID}`);
        const species = await speciesRequest.json();
        console.log(species);
        console.log("get species url to prepare evolution calls");
        
        const evolutionsReq = await fetch(species.evolution_chain.url);
        const evolutions = await evolutionsReq.json();
        console.log(evolutions);
        console.log("first evo call");

        //SOURCE: https://stackoverflow.com/questions/39112862/pokeapi-angular-how-to-get-pokemons-evolution-chain
        let evoChain = [];
        let evoData = await evolutions.chain;

        do {
        let numberOfEvolutions = await evoData.evolves_to.length;  

        evoChain.push({
            "species_name": evoData.species.name
        });

        if(numberOfEvolutions > 1) {
            for (let i = 1;i < numberOfEvolutions; i++) { 
            evoChain.push({
                "species_name": evoData.evolves_to[i].species.name
            });
            }
        }        

        evoData = await evoData.evolves_to[0];

        } while (!!evoData && evoData.hasOwnProperty('evolves_to'));

        let finalChain = await evoChain;

        console.log(finalChain);
        fetchEvolutionsHelper(finalChain);

    }
    catch(error){
        console.error(error);
    }
}

//makes api calls to get pokemon information using the list produced in fetchEvolution()
async function fetchEvolutionsHelper(evoChain){
    try{
        for (let i = 0; i < evoChain.length; i++){
            //get pokemon json file and print it out
            const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${evoChain[i].species_name}`);
            const data = await response.json();
            console.log(data);           
        }
    }
    catch(error){
        console.error(error);
    }
}


//parse the names.csv file and put names in one variable string. Then use parse() from '@vanillaes/csv' to convert it into an array of arrays.

/*
plan for autocorrect
1) get the names of EVERY POKEMON
2) keep them locally saved on a file
3) autocorrect searches through list to identify pokemon being typed

lazy matching 

autocorrect
*/