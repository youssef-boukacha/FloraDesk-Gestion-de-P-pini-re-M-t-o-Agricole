const Form = document.querySelector('#plant-form')

export const Nom = document.querySelector('#plant-name');
export const NomScientifique= document.querySelector('#scientific-name');
export const Price= document.querySelector('#plant-price');
export const Quantity= document.querySelector('#plant-quantity');
export const Image = document.querySelector('#plant-image');
export const categories = document.querySelector('#plant-category');
export const Exposition = document.querySelector('#plant-exposure');
export let plantToEditId = null;
const RegexNom=/^[A-Za-zÀ-ÿ\s'-]+$/;
const RegexNomScientifique=  /^[A-Z][a-z]+(\s[a-z]+)+$/;
const RegexPrice= /^\d+(\.\d{1,2})?$/;
const RegexQuantity=/^\d+$/;
const regexImage = /^(https?:\/\/)?[^\s]+$/i;


import { Display,TotalPlante,calculatedKPIs} from "./ui.js";
export function setPlantToEditId(id) {
    plantToEditId = id;
}
export function validation (plants){
    Form.addEventListener ("submit", (event)=>{
        console.log(plants.length)

 const formDiv = document.querySelector("#plant-modal");

    event.preventDefault();
 document.querySelector('#name-error').textContent = "";
document.querySelector('#nameScientifique-error').textContent = "";
document.querySelector('#categories-errors').textContent = "";
document.querySelector('#Exposition-errors').textContent = "";
document.querySelector('#quantity-error').textContent = "";
document.querySelector('#prix-error').textContent = "";
document.querySelector('#img-error').textContent = "";
 
let isValid = "true";

if ( Nom.value.trim()===""){
 document.querySelector('#name-error').textContent="entrez une nom";
 isValid = "false";

}


else if ((!RegexNom.test(Nom.value))){
 
    document.querySelector('#name-error').textContent="Le nom est invalide";
isValid = "false";
}

if (NomScientifique.value.trim()=== ""){
document.querySelector("#nameScientifique-error").textContent="entrez une nom scientifique"
isValid = "false";
}

else if (  !RegexNomScientifique.test(NomScientifique.value)){
    document.querySelector("#nameScientifique-error").textContent="Le nom scientifique invalid"
isValid = "false";
}

if (categories.value ==="" ){
document.querySelector('#categories-errors').textContent="choisis une categories"
isValid = "false";
}

if (Exposition.value ===""){
document.querySelector('#Exposition-errors').textContent="choisis une exposition" 
isValid = "false"; 
}

if (Quantity.value.trim() ==="") {
    document.querySelector('#quantity-error').textContent= "La quantité est obligatoire."
    isValid = "false";
}
else if (!RegexQuantity.test(Quantity.value)){
        document.querySelector('#quantity-error').textContent="La quantité doit être un nombre entier positif ou nul."
        isValid = "false";
}

if ( !RegexPrice.test(Price.value)){
    document.querySelector('#prix-error').textContent=("Le prix doit être un nombre positif ou nul.");
    isValid = "false";
}

// if (Image.value.trim()===""){
//     document.querySelector('#img-error').textContent=("entrez lien de photo");
//     isValid = "false";
// }

// else if ( !regexImage.test(Image.value)){
//    document.querySelector('#img-error').textContent=("L'URL de l'image est invalide.");
//    isValid = "false";
// }
 
 if (isValid === "true")
    {
const newPlant = {
   
    id :`plt-${Date.now()}`,
    name: Nom.value.trim(),
    scientificName: NomScientifique.value.trim(),
    category: categories.value,
    exposition: Exposition.value,
    quantity: Number(Quantity.value),
    price: Number(Price.value),
    image: Image.value.trim()
};
if (plantToEditId === null) {
    // Ajouter une nouvelle plante
    plants.push(newPlant);
} else {
    // Modifier une plante existante
    const index = plants.findIndex(
        plant => plant.id === plantToEditId
    );

    if (index !== -1) {
        newPlant.id = plantToEditId;
        plants[index] = newPlant;
    }

    plantToEditId = null;
}

calculatedKPIs(plants);
TotalPlante(plants);
Display(plants);

Form.reset();
formDiv.classList.add("hidden");
   Form.reset(); 
    formDiv.classList.add("hidden");
}
})
}
