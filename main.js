const clothes = [
  {
    id: 1,
    image: "./images/cloth1.png",
    name: "Gradient Graphic T-shirt",
    price: 145,
    size: "Large",
    color: "white",
  },
  {
    id: 2,
    image: "./images/cloth2.png",
    name: "Polo with Tipping Details",
    price: 180,
    size: "Large",
    color: "pink",
  },
  {
    id: 3,
    image: "./images/cloth3.png",
    name: "Black Striped T-shirt",
    price: 120,
    size: "Large",
    color: "white",
  },
  {
    id: 4,
    image: "./images/cloth4.png",
    name: "SKINNY FIT JEANS",
    price: 240,
    size: "Large",
    color: "Blue",
  },
  {
    id: 5,
    image: "./images/cloth5.png",
    name: "CHECKERED SHIRT",
    price: 180,
    size: "Medium",
    color: "red",
  },
  {
    id: 6,
    image: "./images/cloth7.png",
    name: "SLEEVE STRIPED T-SHIRT",
    price: 130,
    size: "Small",
    color: "orange",
  },
  {
    id: 7,
    image: "./images/cloth8.png",
    name: "VERTICAL STRIPED SHIRT",
    price: 212,
    size: "Large",
    color: "green",
  },
  {
    id: 8,
    image: "./images/cloth9.png",
    name: "COURAGE GRAPHIC T-SHIRT",
    price: 145,
    size: "Small",
    color: "orange",
  },
  {
    id: 9,
    image: "./images/cloth10.png",
    name: "LOOSE FIT BERMUDA SHORTS",
    price: 80,
    size: "Large",
    color: "blue",
  },
];

const productsHtml = document.querySelector(".products");
const cartButton = document.querySelector(".cart_logo");
const cartElement = document.querySelector(".cart");

clothes.forEach((item) => {
  productsHtml.innerHTML += `<div class="products">
        <div class="card">
          <img class="product_img" src="${item.image}" alt="" />
          <p class="name">${item.name}
        </div>
        <div class="wrapper">
          <span class="price">$${item.price}</span>
          <button class="add_btn" name='${item.id}'>add to cart</button>
        </div>
      </div>`;
});

cartButton.addEventListener("click", () => {
  cartElement.classList.toggle("hidden");
});

productsHtml.addEventListener("click", (e) => {
  if (e.target.getAttribute("class") === "add_btn");
  {
    const ID = e.target.getAttribute("name");

    console.log(ID);
  }
});
