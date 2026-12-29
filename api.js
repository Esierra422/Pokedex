let evolutionContainer;
//gets pokemon and their evolutions
async function fetchPokemon(name = null){
    try{
        let searchName;
        if (name != null){
            searchName = name;
        } else {
            searchName = await document.getElementById("searchName").value.toLowerCase();
        }
        //get pokemon json file and print it out
        const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${searchName}`);
        const data = await response.json();
        console.log(data);

        //sprite
        const sprite = await data.sprites.front_default;
        const imgElement = document.getElementById("sprite");
        imgElement.src = sprite;
        imgElement.style.display = "block";

        //name
        const displayName = document.getElementById("name");
        displayName.textContent = await data.name;

        //id
        const displayID = document.getElementById("id");
         let ID  = data.id.toString(); // just the id
         while (ID.length < 4){ //fill with 0s
            ID = "0" + ID;
         }
         displayID.textContent = ` #${ID}`;

        //creature types
        const displayTypes = document.getElementById("types");        
        let creatureTypes = await data.types;
        displayTypes.textContent = await creatureTypes
        .map(type => type.type.name)
        .join(" ");

        //cries
        const sound = await data.cries.latest;
        if (sound){
            const audio = new Audio(sound);
            audio.volume = 0.5;
            audio.play();
        }

        console.log(`Fetched ${data.name}'s info.`);

        //get evolutions
        let evolutions = await fetchEvolutions(data.id.toString());
        await fetchEvolutionsHelper(evolutions);
        evolutionContainer.innerHTML = "";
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

        let finalChain = evoChain;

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
        //1. create evolution elements in html
        evolutionContainer = document.getElementById("evolutionChain");

        if (evoChain.length > 1){
                    //2. make API calls to fetch pokemon data for each pokeDiv
            for (let i = 0; i < evoChain.length; i++){
                //get pokemon json file and print it out
                const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${evoChain[i].species_name}`);
                const data = await response.json();
                console.log(data);   
                
                //display each pokemon on screen
                const pokeDiv = document.createElement("div");

                //sprite
                const imgElement = document.createElement("img");
                const sprite = data.sprites.front_default;
                imgElement.src = sprite;
                imgElement.style.display = "block";

                //create name
                const displayName = document.createElement("name");
                displayName.textContent = data.name;

                //append elements
                pokeDiv.appendChild(imgElement);
                pokeDiv.appendChild(displayName);

                //append container to evolution chain
                evolutionContainer.appendChild(pokeDiv);

                console.log(`Fetched ${data.name}'s info.`);

                pokeDiv.addEventListener("click", () => {
                    fetchPokemon(data.name);
                });
            }
        }
    }
    catch(error){
        console.error(error);
    }
}

//random number generator to make a random id between [1,1025].
function getRandomInt(min, max) {
  const minCeiled = Math.ceil(min);
  const maxFloored = Math.floor(max);
  return Math.floor(Math.random() * (maxFloored - minCeiled) + minCeiled); // The maximum is exclusive and the minimum is inclusive
}

//generates a random id that matches a pokemon name, searches for it, and displays it in the pokeAPI.
async function fetchRandom(){

    try{
        //generate a number
        const randomID = await getRandomInt(1,1026);

        await fetchPokemon(randomID);
    }

    catch(error){
        console.error(error);
    }

}