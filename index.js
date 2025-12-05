const burgers = [
  {
    id: 1,
    name: "Bacon",
    price: 15.0,
    image: "https://images.pexels.com/photos/3742373/pexels-photo-3742373.jpeg",
  },
  {
    id: 2,
    name: "Cheese",
    price: 90.0,
    image: "https://images.pexels.com/photos/1639557/pexels-photo-1639557.jpeg",
  },
  {
    id: 3,
    name: "Hamburguer",
    price: 10.0,
    image:
      "https://images.pexels.com/photos/12573397/pexels-photo-12573397.jpeg",
  },
  {
    id: 4,
    name: "Hamburguer Suino",
    price: 20.0,
    image:
      "https://images.pexels.com/photos/11462882/pexels-photo-11462882.jpeg",
  },
];

const Menu_list = document.getElementById("menu-list");

// Função para criar e exibir os cards de hambúrgueres
function displayBurgers() {
  burgers.forEach((burger) => {
    // 1. Cria o elemento principal do card (a div)
    const cardDiv = document.createElement("div");
    cardDiv.classList.add("border");

    // 2. Cria a tag de imagem
    const img = document.createElement("img");
    img.src = burger.image;
    img.alt = burger.name;
    img.classList.add(
      "w-56",
      "bg-white",
      "shadow-lg",
      "rounded-lg",
      "p-4",
      "text-center"
    );

    // 3. Cria o título/nome
    const nameHeading = document.createElement("h3");
    nameHeading.textContent = burger.name;
    nameHeading.classList.add("burger-name");

    // 4. Cria o parágrafo do preço
    const priceParagraph = document.createElement("p");
    
    const formattedPrice = burger.price.toFixed(2).replace(".", ",");
    priceParagraph.textContent = `R$ ${formattedPrice}`;
    priceParagraph.classList.add("burger-price");

    // 5. Adiciona todos os elementos ao card principal (cardDiv)
    cardDiv.appendChild(img);
    cardDiv.appendChild(nameHeading);
    cardDiv.appendChild(priceParagraph);

    const addButton = document.createElement("button");
    addButton.textContent = "Order now";
    addButton.classList.add("bg-[#ff6b35]"," rounded-md" ,"text-white");
    cardDiv.appendChild(addButton);

    // 6. Adiciona o card completo ao elemento Menu_list no DOM
    Menu_list.appendChild(cardDiv);
  });
}

displayBurgers();
