const url = "./data/plants.json";
 

export async function getPlants (){

    try {
        const response = await fetch (url);
        
        if (!response.ok){
            throw new   Error ("Error de chargement");
        }
        const data = await  response.json();

    return data.plants;
}

catch(error){
    console.log("Erreur", error);
    throw error;
}
}

