const cards = document.querySelector('#plants-container');
const KPI1 = document.querySelector('#total-references');
const KPI2= document.querySelector('#total-quantity');
const KPI3= document.querySelector('#total-value');
const temperature = document.querySelector('#temperature')
const windspeed = document.querySelector('#wind-speed')
const winter =document.querySelector('#precipitation')

export function Display (plants){
    cards.innerHTML="";
    plants.forEach(card => {
        cards.innerHTML += `<article class ="carte bg-white  rounded-2xl border border-gray-100 shadow-sm" data-id=${card.id}>
                            <div>
                            <img class="w-full h-48 object-cover rounded-2xl"
                            src = "${card.image}" 
                            alt ="${card.name}">
                             </div>
                            <h2 class = "font-bold"> ${card.name}</h2>
                              ${card.quantity <= 5
                    ? `<span class="inline-block bg-red-100 text-red-600 px-3 py-1 rounded-full text-xs font-semibold">
                        Stock faible
                       </span>`
                    : ""}

                            <div class= "flex flex-col-2 justify-between gap-3">
                            <p class ="font-normal text-black"> Quantity:${card.quantity}</p>
                            <p class = "font-bold"> prix: ${card.price}DH </p>
                          </div>
                           
                          <div class= "flex flex-col-2 justify-between pt-4 gap-2">
                            <button type="button" data-action= "modifier" class= "bg-[#E7FFDB] rounded-md shadow-md h-8"> Modifier</button>
                            <button type="button" data-action= "supprimer" class= "bg-[#FF0000] rounded-md shadow-md h-8"> Supprimer</button>
                            </div>
                            </article>
                            `
    });
}
                            //// FUNCTION FOR CALCULATED KPIs ////
                           
 export function calculatedKPIs (data){                                        
    /// KPI TOTALE DE REFERENCE
    let totaleOfReference = data.filter(element => element.quantity > 0)
    const totaleReference = totaleOfReference.length;
    KPI1.textContent= `${totaleReference}`;
    
    //// KPI QUANTITE TOTALE
    let quantiteTotale= data.reduce((totale, plant) =>
        { return totale + plant.quantity;},0)
    KPI2.textContent= `${quantiteTotale}`;
    
    //// Valeur de l'inventaire
   const valeurLinventaire = data.reduce((totale, plant)=>
    {return totale+plant.price},0)
   KPI3.textContent=`${valeurLinventaire} DH`
}

 export function afficherWeather  (weather){
     
    temperature.textContent = weather.current.temperature_2m+" °C" ;

    winter.textContent = weather.current.precipitation +  "mm" ;

    windspeed.textContent = weather.current.wind_speed_10m+ " km/h";

    }
