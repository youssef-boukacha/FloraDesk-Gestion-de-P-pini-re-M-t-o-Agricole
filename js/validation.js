const Form = document.querySelector('#plant-form')
const Nom = document.querySelector('#plant-id');
const NomScientifique= document.querySelector('#scientific-name');
const Price= document.querySelector('#plant-price');
const Quantity= document.querySelector('#plant-quantity');
const Image = document.querySelector('#plant-image');
const categories = document.querySelector('#plant-category');
const Exposition = document.querySelector('#plant-exposure');

const RegexNom=/^[A-Za-zÀ-ÿ\s'-]+$/;
const RegexNomScientifique=  /^[A-Z][a-z]+(\s[a-z]+)+$/;
const RegexPrice= /^\d+(\.\d{1,2})?$/;
const RegexQuantity=/^\d+$/;
const regexImage = /^https?:\/\/.+\.(jpg|jpeg|png|webp)(\?.*)?$/i;



Form.addEventListener ("submit", (event)=>{

    event.preventDefault();
    

if ( Nom.value.trim() === ""||!RegexNom.test(Nom.value)){
 document.querySelector('#name-error').textContent="Le nom est invalide";
    
}
if (NomScientifique.value.trim()=== "" || !RegexNomScientifique.test(NomScientifique.value)){
document.querySelector("#nameScientifique-error").textContent="Le nom scientifique invalid"
}

if (categories.value ==="" ){
document.querySelector('#categories-id').textContent="choisis une categories"
}

if (Exposition.value ===""){
document.querySelector('plant-exposure').textContent="choisis une exposition"  
}

if (Quantity.value.trim() ==="" || !RegexQuantity.test(Quantity.value)){
    document.querySelector('#quantity-error').textContent=("La quantité est obligatoire")
}

if (Price.value.trim()==="" || !RegexPrice.test(Price.value)){
    document.querySelector('#prix-error').textContent=("Le prix doit être un nombre positif ou nul.");
}

if (Image.value.trim()===""){
    errors.push("entrez lien de photo");
}

else if ( !regexImage.test(Image.value)){
    errors.push("L'URL de l'image est invalide.");
}


})
