const cards = document.querySelector('#plants-container');
const KPI1 = document.querySelector('#total-references');
const KPI2= document.querySelector('#total-quantity');
const KPI3= document.querySelector('#total-value');
import { getPlants } from "./api.js";
export function Display (plants){
    cards.innerHTML="";
    plants.forEach(card => {
        cards.innerHTML += `<article class ="id="${card.id}" bg-white  rounded-2xl border border-gray-100 shadow-sm">
                            <div>
                            <img class="w-full h-48 object-cover rounded-2xl"
                            src = "${card.image}" 
                            alt ="${card.name}">
                             </div>
                            <h2 class = "font-bold"> ${card.name}</h2>
                            <div class= "flex flex-col-2 justify-between gap-3">
                            <p class ="font-normal text-black"> Quantity:${card.quantity}</p>
                            <p class = "font-bold"> prix: ${card.price}DH </p>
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

