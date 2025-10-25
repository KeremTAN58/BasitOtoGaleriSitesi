const cardContainer = document.getElementById("cardContainer");
const navLinks = document.querySelectorAll(".nav-links li");

let allCars = [];
let loadedCount = 0;
const loadStep = 6;


const sampleCars = [
  { name: "BMW X5", type: "SUV", img: "x5.jpg", price: "2.800.000 TL" },
  { name: "Audi A4", type: "Otomobil", img: "a4.png", price: "1.500.000 TL" },
  { name: "Volkswagen Caddy", type: "Ticari", img: "caddy.jpg", price: "950.000 TL" },
  { name: "Yamaha R6", type: "Motosiklet", img: "r6.jpg", price: "600.000 TL" },
  { name: "Range Rover Sport", type: "SUV", img: "640.jpg", price: "3.200.000 TL" },
  { name: "Mercedes C180", type: "Otomobil", img: "c180.jpeg", price: "1.800.000 TL" },
  { name: "Ford Transit", type: "Ticari", img: "transıt.jpg", price: "1.200.000 TL" },
  { name: "Kawasaki Ninja", type: "Motosiklet", img: "ninja6501.png", price: "700.000 TL" }, 
  { name: "Mercedes G63", type: "SUV", img: "mercedesg63.avif", price: "11.700.000 TL" }, 
  
];

function loadCars(category = "All") {
  const filtered = category === "All" ? sampleCars : sampleCars.filter(c => c.type === category);
  const carsToLoad = filtered.slice(loadedCount, loadedCount + loadStep);

  carsToLoad.forEach(car => {
    const card = document.createElement("div");
    card.classList.add("card");
    card.innerHTML = `
      <img src="${car.img}" alt="${car.name}" />
      <div class="card-content">
        <h3>${car.name}</h3>
        <p>${car.type}</p>
        <p><b>${car.price}</b></p>
      </div>
    `;
    cardContainer.appendChild(card);
    setTimeout(() => card.classList.add("show"), 100);
  });

  loadedCount += loadStep;
  allCars = filtered;
}


window.addEventListener("scroll", () => {
  if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 200) {
    loadCars(currentCategory);
  }
});


let currentCategory = "All";
navLinks.forEach(link => {
  link.addEventListener("click", () => {
    currentCategory = link.dataset.category;
    cardContainer.innerHTML = "";
    loadedCount = 0;
    loadCars(currentCategory);


    window.scrollTo({ top: 0, behavior: "smooth" });
  });
});


loadCars();
