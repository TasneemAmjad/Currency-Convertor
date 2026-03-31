const Base_URL = "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies"


const dropdowns = document.querySelectorAll(".dropdown select");
const btn = document.querySelector("form button");
const fromCur = document.querySelector(".from select");
const toCur = document.querySelector(".to select");
const msg = document.querySelector(".msg");



const updateExchangeRate = async () =>{
let amount = document.querySelector(".amount input");
    let amtVal = amount.value;
    console.log(amtVal);
    if(amtVal === "" || amtVal < 1){
        amtVal = 1;
        amount.value = "1";
    }
    // console.log(fromCur.value , toCur.value);
    const URL = `${Base_URL}/${fromCur.value.toLowerCase()}.json`;
    let respose = await fetch (URL);
    let data = await respose.json();
    let rate = data [fromCur.value.toLowerCase()][toCur.value.toLowerCase()];
    
    let finalAmount = amtVal * rate;
    msg.innerText = `${amtVal}${fromCur.value} = ${finalAmount}${toCur.value}`
}




for (let select of dropdowns) {
    for (currCode in countryList) {
        let newOption = document.createElement("option");
        newOption.innerText = currCode;
        newOption.value = currCode;
        if(select.name ==="from" && currCode === "USD"){
            newOption.selected = "selected";
        } else if(select.name === "to" && currCode === "PKR"){
            newOption.selected = "selected";
        }
        select.append(newOption);
    }
    select.addEventListener("change",(evt)=>{
        updateFlag(evt.target);
    });
    
}



const updateFlag = (element) =>{
    let currCode = element.value;
    let countryCode = countryList[currCode];
    let newSrc = `https://flagsapi.com/${countryCode}/flat/64.png`;
    let img = element.parentElement.querySelector("img");
    img.src = newSrc;
};

btn.addEventListener("click",  (evt)=>{
    evt.preventDefault();
    updateExchangeRate();
    
})



window.document.addEventListener("load", () =>{
    updateExchangeRate();
})


