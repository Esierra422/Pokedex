async function fetchData(request){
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