// function calc() {
//    console.log(document.getElementById("product").value);
//}

//function calc() {
//    const price = document.getElementById("product").value;
//    const number = document.getElementById("number").value;
//    window.alert('${price}But${number}Pieces. Subtotal is.${price * number}shillings');
//}

//function calc() {
//  const price = parseInt(document.getElementById("product").value);
//  const number = parseInt(document.getElementById("number").value);
//  window.alert(`${price}yenBut${number}Pieces. Subtotal is.${price + number}yenis`);
//}

const priceElement = document.getElementById("product");
const numberElement = document.getElementById("number");
let purchases = [];

function add() {
  const price = parseInt(priceElement.value);
  const number = parseInt(numberElement.value);
  let purchase = {
    price: price,
    number: number,
  };
  purchases.push(purchase);

}

function calc() {
  let sum = 0;
  let postage;
  for (let i=0; i< purchases.length; i++){
    sum += purchases[i].price * purchases[i].number;
  }

  if (sum == 0 || sum>= 3000){
    postage = 0;
  }
  else if (sum < 2000){
    postage = 500;
  }else {
    postage = 250
  }

  window.alert(`shipping fee are ${postage}Yen. The total is ${sum + postage}Yen.`);
  purchases = [];
  priceElement.value = "";
  numberElement.value = "";

}
