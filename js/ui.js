const cards = document.querySelector('#plants-container');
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



