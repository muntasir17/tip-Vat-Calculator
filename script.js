// let scrollRevealOption = {
//     distance: "15px",
//     duration: 500,
// };
// ScrollReveal().reveal(".conta", {
//     ...scrollRevealOption,
//     origin: "top",
// });
// ScrollReveal().reveal(".conta", {
//      ...scrollRevealOption,
//      delay: 500,
// });

let inp1 = document.querySelector(".inp1");
let btn = document.querySelector(".btn");
let totalBill = document.querySelector(".TotalBill");
let tip = document.querySelector(".tip");
let vat = document.querySelector(".vat");
let final = document.querySelector(".final");
let amount;
btn.addEventListener("click",()=>{
let input = Number(inp1.value);
if(input === + ""){
    totalBill.innerHTML = "Enter Amount";
}else{
    let firstResult = input;
    totalBill.innerHTML = `Food Item : ${firstResult} Taka`;
    amount = firstResult.toFixed(0);
    let secondResult = (input / 100) * 7;
    amount = secondResult.toFixed(0);
    tip.innerHTML = `Tip : ${amount} Taka`;
    let thirsdResult = (input / 100) * 2.5;
    amount = thirsdResult.toFixed(0);
    vat.innerHTML = `Vat : ${amount} Taka`;
    let finalResult = firstResult + secondResult + thirsdResult;
    amount = finalResult.toFixed(0)
    final.innerHTML = `You have to pay : ${amount} Taka`;
}
});

