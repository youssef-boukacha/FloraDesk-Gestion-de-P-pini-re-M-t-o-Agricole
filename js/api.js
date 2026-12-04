const url = "./data/plants.json";
const ApiCity = 'https://geocoding-api.open-meteo.com/v1';
const aPIMeteo= `https://api.open-meteo.com/v1`;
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


export async function informationDeCity (city){
    try{   
          const response = await fetch (`${ApiCity}/search?name=${city}`)

     if (!response.ok){
        throw new Error ("error de chargement")
     } 
     
     const dataMeteo = await response.json();

 if (!dataMeteo.results || dataMeteo.results.length === 0) {
            throw new Error("Ville introuvable.");
        }

     const citydata = dataMeteo.results[0];
  return  await  MeteoDeCity(citydata.latitude, citydata.longitude) 
    }
    catch  (error){
        throw error;
    }


}

export async function MeteoDeCity (latitude, longitude){
   
    try {
         const response= await fetch (`${aPIMeteo}/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,precipitation,wind_speed_10m`)
            if (!response.ok){
                throw new Error ("Impossible de récupérer les données météo. ")
            }
            const weather = await response.json();
            return weather;
    }
    catch(error){
         console.log("erreur", error);
        throw error;
    }

}

