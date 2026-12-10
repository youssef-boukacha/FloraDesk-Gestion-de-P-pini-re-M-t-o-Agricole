import { getPlants, informationDeCity } from "./api.js";
import { Display, calculatedKPIs, afficherWeather, TotalPlante} from "./ui.js";
import { validation, setPlantToEditId } from "./validation.js";
export let plantss = await getPlants();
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
    const plantsCount = document.querySelector('#plants-count')
    export let plantToEditId = null;
    validation(plantss)
TotalPlante(plantss);
Display(plantss);
calculatedKPIs(plantss);


/// afficher FORME if click of btn ajout de plant
    AddPlants.addEventListener("click", () =>{ 
       setPlantToEditId(null);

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
        const confirmation = confirm("Voulez-vous vraiment supprimer cette plante ?");
        if (confirmation) {
        const index = plantss.findIndex(plant => plant.id == id);

        if (index !== -1) {
            plantss.splice(index, 1);
        }
         Display(plantss);
        calculatedKPIs(plantss);
        TotalPlante(plantss);
       

        }
}
 

function modifier(id) {
    const objectPlant = plantss.find(plant => plant.id === id);

    if (!objectPlant) return;

    setPlantToEditId(id);

    document.querySelector('#plant-name').value = objectPlant.name;
    document.querySelector('#scientific-name').value = objectPlant.scientificName;
    document.querySelector('#plant-price').value = objectPlant.price;
    document.querySelector('#plant-quantity').value = objectPlant.quantity;
    document.querySelector('#plant-image').value = objectPlant.image;
    document.querySelector('#plant-category').value = objectPlant.category;
    document.querySelector('#plant-exposure').value = objectPlant.exposition;

    formDiv.classList.remove('hidden');
}
/////////   RECHERCHE POUR METEO DE VILLE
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

function applyFilters (){
    let result =[...plantss]

        const valeur = searchBtn.value.toLowerCase().trim();
        if (valeur !== ""){
            result = result.filter(plant => plant.name.toLowerCase().includes(valeur))
        plantsCount.textContent= result.length;
        
        }
 
        // filter  BY categories 
        if (categoryFilter.value !== "all") {
        result = result.filter(plant =>  plant.category === categoryFilter.value);
          plantsCount.textContent= result.length;
  }   
 
 
    // 3. SORT
    if (sortSelect.value === "name-asc") {
        result.sort((a, b) => a.name.localeCompare(b.name));

    }

    else if (sortSelect.value === "name-desc") {
        result.sort((a, b) => b.name.localeCompare(a.name));

    }

    else if (sortSelect.value === "price-asc") {
        result.sort((a, b) => a.price - b.price);

    }

    else if (sortSelect.value === "price-desc") {
        result.sort((a, b) => b.price - a.price);

    }

    else if (sortSelect.value === "quantity-asc") {
        result.sort((a, b) => a.quantity - b.quantity);

    }

    else if (sortSelect.value === "quantity-desc") {
        result.sort((a, b) => b.quantity - a.quantity);

    }

    Display(result);
}

searchBtn.addEventListener("input", applyFilters);

categoryFilter.addEventListener("change", applyFilters);

sortSelect.addEventListener("change", applyFilters);


