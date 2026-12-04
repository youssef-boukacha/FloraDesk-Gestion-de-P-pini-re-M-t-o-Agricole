import { getPlants, informationDeCity } from "./api.js";
import { Display, calculatedKPIs, afficherWeather} from "./ui.js";
import { validation } from "./validation.js";
let plantss = await getPlants();
const AddPlants= document.querySelector('#add-plant-btn')
const formDiv = document.querySelector("#plant-modal");
const CloseBtn= document.querySelector('#close-modal-btn')
const annulerBtn = document.querySelector("#cancel-modal-btn")
const forme = document.querySelector('#plant-form');
const spanErrors = document.querySelectorAll('.errors');
const carteDePlante = document.querySelector('#plants-container')
const BtnRecherche = document.querySelector('#search-city-btn')
const searchBtn = document.querySelector('#search-input');
const categoryFilter = document.querySelector('#category-filter');
const sortSelect = document.querySelector('#sort-select');
 
Display(plantss);
calculatedKPIs(plantss);
validation(plantss);


/// afficher FORME if click of btn ajout de plant
    AddPlants.addEventListener("click", () =>{ 
    formDiv.classList.remove("hidden");
      forme.reset();

})

///// CLOSE FORME if click of 'X'
 CloseBtn.addEventListener('click',()=>{
        formDiv.classList.add("hidden");
 })


annulerBtn.addEventListener('click',()=>{
    forme.reset();
       
    spanErrors.forEach(span =>{
        span.textContent="";
    })
    formDiv.classList.add("hidden");


})

carteDePlante.addEventListener('click',(event)=>{

const boutton = event.target.closest("[data-action]")
if(!boutton){
    return;
}

const id = boutton.closest("[data-id]").dataset.id;


if (boutton.dataset.action === "modifier"){
modifier(id);
}
if (boutton.dataset.action === "supprimer"){
SupprimerPlante(id);
}
})

 function SupprimerPlante (id){
    
    plantss= plantss.filter(plant => plant.id != id);
    Display(plantss);
    calculatedKPIs(plantss);
}

function modifier (id){
  
 
    
 const objectPlant = plantss.find (plant =>plant.id === id)

 document.querySelector('#plant-name').value = objectPlant.name;
    document.querySelector('#scientific-name').value = objectPlant.scientificName;
    document.querySelector('#plant-price').value = objectPlant.price;
    document.querySelector('#plant-quantity').value = objectPlant.quantity;
    document.querySelector('#plant-image').value = objectPlant.image;
    document.querySelector('#plant-category').value = objectPlant.category;
    document.querySelector('#plant-exposure').value = objectPlant.exposition;
  
  formDiv.classList.remove('hidden')

    
}
/////////  de RECHERCHE
BtnRecherche.addEventListener('click', async()=>{
const weatherError = document.querySelector('#weather-error')
    const searchCity= document.querySelector('#city-input').value;
     weatherError.textContent = "";
  try {
        const weather = await informationDeCity(searchCity);

        afficherWeather(weather);

    } catch (error) {
 weatherError.textContent = error.message;    }

})


searchBtn.addEventListener('input', ()=>{

const existPlante = plantss.filter(plant=> plant.name.toLowerCase().includes(searchBtn.value.toLowerCase()))
if(existPlante.length > 0)  {
       return  Display(existPlante)    }
     
       else {return Display(plantss)}

    }
)

categoryFilter.addEventListener('change',()=>{
    const plantCtegories = plantss.filter(plant => plant.category === categoryFilter.value)


Display(plantCtegories)


})
    

sortSelect.addEventListener('change',()=>{
   
    if(sortSelect.value === 'name-asc'){
     plantss.sort((a, b)=> a.name.localeCompare(b.name))
    Display(plantss);}

    else if (sortSelect.value==='name-desc'){
        plantss.sort((a, b)=> b.name.localeCompare(a.name))
    Display(plantss)
    }

     else if (sortSelect.value==='price-asc'){
        plantss.sort((a, b)=> b.price - a.price)
    Display(plantss)
    }
    
     else if (sortSelect.value==='price-desc'){
        plantss.sort((a, b)=> a.price - b.price)
    Display(plantss)
    }

    else if (sortSelect.value==='quantity-asc'){
        plantss.sort((a, b)=> b.quantity - a.quantity)
    Display(plantss)
    }

    else {
        plantss.sort((a, b) => a.quantity- b.quantity) 
        Display(plantss)
    }
})