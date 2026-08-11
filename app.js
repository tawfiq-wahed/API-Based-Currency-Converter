const Base_URL="https://api.frankfurter.dev/v2/";
const dropdowns=document.querySelectorAll(".dropdown select");
const btn=document.querySelector("form button");
// for(let code in countryList)
// {
//     console.log(code,countryList[code]);
// }
let message=document.querySelector(".msg");
const fromcur=document.querySelector(".From select");
const tocur=document.querySelector(".To select");
window.addEventListener("load",(event)=>{
  updateexchangerate();
});
for(let select of dropdowns)
{  for(let cur in countryList)
    {
    let newopt=document.createElement("option");
    newopt.innerText=cur;
    newopt.value=cur;
    select.append(newopt);
    if(select.name==="From" &&cur==="USD")
    {
       newopt.selected="selected";
    }
    else if(select.name==="To" &&cur==="BDT")
    {
       newopt.selected="selected";
    }
    }
    select.addEventListener("change",(event)=>{
        update(event.target);
    });
}
const update=(event)=>{
    let cur=event.value;
    let countrycode=countryList[cur];
    let newsrc=`https://flagsapi.com/${countrycode}/shiny/64.png`;
    let img=event.parentElement.querySelector("img");
    img.src=newsrc;
}

const updateexchangerate=async()=>{ let ammount=document.querySelector(".ammout input");
    let amnt=ammount.value;
    if(amnt==="" ||amnt<0)amnt=1,ammount.value="1";

    //console.log(fromcur.value,tocur.value);
   let URL=`${Base_URL}rate/${fromcur.value}/${tocur.value}`;
   let response=await fetch(URL);
   let data=await response.json();
   let rate=data.rate;
  // console.log(rate);
   let finalrate=amnt*rate;
   message.innerText=`${amnt} ${fromcur.value} = ${finalrate} ${tocur.value}`;
   
}
btn.addEventListener("click", (event)=>{
    event.preventDefault();
    updateexchangerate();
});
