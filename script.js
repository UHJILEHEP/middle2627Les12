const url = 'https://uhjilehep.github.io/middle2627Les12/db.json'
const wrapper = document.querySelector('.produtcs')
const catrProd = document.querySelector('#cartProducts')
let productsList = []
let cartList = []

fetch(url)
.then(async (res)=>{
    let data = await res.json()
    console.log(data)
    drawCards(data)
})

function drawCards(data){
    data.products.forEach(element => {
    productsList.push(element)
    console.log(productsList)
        wrapper.innerHTML +=
        `<div class="card">
                <h2 class="productTitle">${element.title}</h2>
                <img class="productPhoto" src="${element.photoUrl}">
                <p class="productPrice">${element.price}</p>
                <button onclick="addProductToCart(${element.id})">Buy</button>
        </div>`
           
    }); 
}

function addProductToCart(id){
    console.log(id)
    let product = productsList.find(p=> {return p.id == id})
    
    cartList.push(product)
    console.log(cartList)
}

function openCart(){
    catrProd.classList.toggle('hide')
}

function drawCart(){
    
}