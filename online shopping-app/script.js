"use strict";
//element refenrneces
const productsContainer=document.getElementById("productsContainer");
const cartContainer=document.getElementById("cartContainer");
const feedbackElement=document.getElementById("Feedback");
const clearCartBtn=document.getElementById("clearCartBtn");
const sortByPriceBtn=document.getElementById("sortByPriceBtn");

const testingBtn=document.getElementById("testingBtn");
//Default products
const products=[
   { id:1,
    name:"Laptop",
    price:50000,
   },
   { id:2,
    name:"phone",
    price:20000,
   },
    { id:3,
    name:"Tablet",
    price:5000,
   },
    { id:4,
    name:"Smartwatch",
    price:10000,
   },
    { id:5,
    name:"headphones",
    price:500,
   },
]
const cart=[];


// products.forEach(function(product){
//const{id:productId,name,price}=product;
// const productRow=`<div class="product-row">
// <p>${name} - ₹${price}</p>
// <button onclick="addToCart(${productId})">Add to Cart</button>
// </div>`;
// productsContainer.insertAdjacentHTML("beforeend",productRow);
// })
    //(or)
    
products.forEach(function(product){
    const{id:productId,name,price}=product;
const divEle=document.createElement("div");
divEle.className="product-row";
divEle.innerHTML=`<p> ${name} - ₹${price}</p>
// <button onclick="addToCart(${productId})">Add to Cart</button>`
productsContainer.appendChild(divEle);
console.log(product);
})

function addToCart(id){
    //check if the product is already in the cart
    const isProductAvailable=cart.find((product)=>product.id===id);
    if(isProductAvailable) {
        const productToAdd=products.find(function(product){
return product.id===id;
  })
    updateUserFeedback(`${productToAdd.name} is already in the cart`,"error");
        return;
    }
  const productToAdd=products.find(function(product){
return product.id===id;
  })
  console.log(productToAdd);
  cart.push(productToAdd);
renderCartDetails();
  
//feedbackElement.textContent=`${name} added to the cart`;
updateUserFeedback(`${productToAdd.name} added to the cart`,"success");
}

function renderCartDetails(){
    cartContainer.innerHTML=""; //clear previous cart details
    cart.forEach(function(product){
const{id:productId,name,price}=product;

  const cartItemRow=`<div class="product-row">
<p>${name} - ₹${price}</p>
<button onclick="removeFromCart(${productId})">Remove</button>
</div>`;
cartContainer.insertAdjacentHTML("beforeend",cartItemRow);
    })
    // 
   const totalAmount=cart.reduce(function(accum,product){
return accum + product.price;
    },0)

    document.getElementById("totalAmt").textContent=`Total Amount: ₹${totalAmount}`;
}
function removeFromCart(id){
       const product=products.find(product=>product.id===id);
    const productIndex=cart.findIndex((product)=>product.id===id);
    cart.splice(productIndex,1);
    //const product=products.find(product=>product.id===id);
    updateUserFeedback(`${product.name} removed from the cart`,"error");
    renderCartDetails();
}

let timerId;
function updateUserFeedback(msg,type){
    clearInterval(timerId);
    feedbackElement.style.display="block";
    if(type==="success"){
        feedbackElement.style.backgroundColor="green";
    }
    if(type==="error"){
        feedbackElement.style.backgroundColor="red";
    }
    //success(green) error(red)
    feedbackElement.textContent=msg

    timerId=setTimeout(function(){
        feedbackElement.style.display="none";
    },3000)
};

clearCartBtn.addEventListener("click",()=>{
 cart.length=0;
 renderCartDetails();
 updateUserFeedback("Cart cleared successfully","success");
})

sortByPriceBtn.addEventListener("click",()=>{
    cart.sort(function(item1,item2){
        return item1.price - item2.price;
    });
renderCartDetails();
})
