let allPlants = [];

let fetchData = () => {
    fetch('https://openapi.programming-hero.com/api/plants')
        .then((res) => res.json())
        .then((json) => {
            allPlants = json.plants;
            allPlantsDisplay(allPlants);
        })
}


const allPlantsDisplay = (plants) => {
    let treesCardContainer = document.getElementById("treesCard-container");
    treesCardContainer.innerHTML = "";

    if (plants.length === 0) {
        treesCardContainer.innerHTML = `<p class="text-red-500 text-lg">No plants available in this category.</p>`;
        return;
    }

    for (const plant of plants) {
        let cardsParentDiv = document.createElement("div");
        cardsParentDiv.innerHTML = `<div class="card bg-base-100 w-76 h-[500px] shadow-sm flex flex-col cursor-pointer">
    <figure onclick="openModal('${plant.image}', '${plant.name}', \`${plant.description}\`, '${plant.category}', '${plant.price}')" >
      <img src="${plant.image}" />
    </figure>
    <div class="card-body">
        <h2 class="card-title">${plant.name}</h2>
        <p class="line-clamp-3">${plant.description}</p>
      <div class="flex justify-between items-center pt-4 pb-2">
            <div class="">
        <a class="py-1 px-2 bg-[#DCFCE7] rounded-full">${plant.category}</a>
    </div>
    <div class="">
         <p class="font-bold">৳${plant.price}</p>
    </div>
         </div>
         <div class="card-actions justify-end">
            <button onclick="btnAc('${plant.name}', '${plant.price}')" class="btn bg-[#15803D] text-white rounded-full btn-block">Add to Cart</button>
        </div>
        </div>
     </div>`;
        ;
        treesCardContainer.appendChild(cardsParentDiv);
    }


}

// Category filter handler Start
document.addEventListener("click", function (tree) {
    if (tree.target.classList.contains("category-btn")) {
        let category = tree.target.getAttribute("data-category");
        if (category === "All") {
            allPlantsDisplay(allPlants);
        } else {
            let filtered = allPlants.filter(plant => plant.category === category);
            allPlantsDisplay(filtered);
        }
    }
});
// Category filter handler End


// Modal Open Start
function openModal(image, title, description, category, price) {
    document.getElementById("modalImage").src = image;
    document.getElementById("modalTitle").textContent = title;
    document.getElementById("modalDescription").textContent = description;
    document.getElementById("modalCategory").textContent = category;
    document.getElementById("modalPrice").textContent = "৳" + price;
    document.getElementById("plantModal").showModal();
}
// Modal Open End


// Right Side Cart 
// btnAc onclick function y plant api theke any dekhaitesy

let cart = {}; // global object to track plants

function btnAc(plantName, plantPrice) {
    let plantPriceConvert = parseInt(plantPrice);

    if (cart[plantName]) {
        // আগেই আছে → quantity বাড়াও
        cart[plantName].count += 1;
        cart[plantName].total = cart[plantName].count * plantPriceConvert;

        // div update
        const existingDiv = document.getElementById(`cart-${plantName}`);
        existingDiv.querySelector("span").textContent = `৳${plantPriceConvert} x ${cart[plantName].count}`;
    } else {
        // নতুন plant → div create
        cart[plantName] = { count: 1, total: plantPriceConvert };

        const hisabNikash = document.getElementById("hisabNikash");
        const siteCartParentDiv = document.createElement("div");
        siteCartParentDiv.id = `cart-${plantName}`; // unique id for later update
        siteCartParentDiv.innerHTML = `
            <div class="flex items-center justify-between pt-[8px] pr-[12px] pb-[8px] pl-[12px] bg-[#F0FDF4] rounded-lg mb-4">
                <div>
                    <h3>${plantName}</h3>
                    <span>৳${plantPriceConvert} x 1</span>
                </div>
                <div>
                    <i class="fa-solid fa-xmark"></i>
                </div>
            </div>
        `;
        hisabNikash.appendChild(siteCartParentDiv);
    }

    // total div show
    const div = document.getElementById("totalDiv");
    div.classList.remove("hidden");

    // total price sum of all plants
    let totalPrice = 0;
    for (let key in cart) {
        totalPrice += cart[key].total;
    }
    document.getElementById("totalPriceDiv").textContent = `৳${totalPrice}`;
}


fetchData();
