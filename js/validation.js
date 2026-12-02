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

const errors = [];

if ( Nom.value.trim() === ""||!RegexNom.test(Nom.value)){
    errors.push("Input Invalid");
// const span = document.querySelector('#name-error').textContent="Input Invalid"
    
}
if (NomScientifique.value.trim()=== "" || !RegexNomScientifique.test(NomScientifique.value)){
    errors.push("le nom Scientifique Invalid");
}

if (categories.value ==="" ){
    errors.push('choisis une categories')
}

if (Exposition.value ===""){
    errors.push("choisis un exposition");
    
}

if (Quantity.value.trim() ==="" || !RegexQuantity.test(Quantity.value)){
    errors.push("La quantité est obligatoire")
}

if (Price.value.trim()==="" || !RegexPrice.test(Price.value)){
    errors.push("Le prix doit être un nombre positif ou nul.");
}

if (Image.value.trim()===""){
    errors.push("entrez lien de photo");
}

if ( !regexImage.test(Image.value)){
    errors.push("L'URL de l'image est invalide.");
}

