import { getPlants } from "./api.js";
import { Display, calculatedKPIs } from "./ui.js";
import { validation } from "./validation.js";
const plantss = await getPlants();
const AddPlants= document.querySelector('#add-plant-btn')
const formDiv = document.querySelector("#plant-modal");
const CloseBtn= document.querySelector('#close-modal-btn')

Display(plantss);
calculatedKPIs(plantss);
validation(plantss);

/// afficher FORME if click of btn ajout de plant
    AddPlants.addEventListener("click", () =>{ 
    formDiv.classList.remove("hidden");
})

///// CLOSE FORME if click of 'X'
 CloseBtn.addEventListener('click',()=>{
        formDiv.classList.add("hidden");
 })

