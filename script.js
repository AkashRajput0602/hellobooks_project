function showPage(page){

document.querySelectorAll(".page").forEach(p=>{
p.classList.remove("active");
})

document.getElementById(page).classList.add("active")

}



const ctx=document.getElementById("salesChart");

if(ctx){

new Chart(ctx,{
type:'line',
data:{
labels:["Mon","Tue","Wed","Thu","Fri","Sat","Sun"],
datasets:[{
label:"Revenue",
data:[12000,15000,18000,22000,20000,25000,30000],
borderColor:"blue",
fill:false
}]
}
})

}



function runAI(){

let input=document.getElementById("aiInput").value;
let output=document.getElementById("aiOutput");

if(input.includes("expense")){
output.innerText="Expense recorded successfully.";
}
else if(input.includes("revenue")){
output.innerText="Weekly revenue: ₹1,45,000";
}
else{
output.innerText="AI Assistant is processing...";
}

}

function startVoice(){

const recognition = new webkitSpeechRecognition();

recognition.lang = "en-IN";

recognition.onresult = function(event){

let voiceText = event.results[0][0].transcript;

document.getElementById("aiInput").value = voiceText;

runAI();

};

recognition.start();

}

function predictRevenue(){

let weeklySales=[12000,15000,18000,22000,20000];

let avg=weeklySales.reduce((a,b)=>a+b)/weeklySales.length;

let prediction=Math.round(avg*1.2);

document.getElementById("prediction").innerText="₹"+prediction;

}

predictRevenue();

let revenue=52430;
let orders=186;

function placeOrder(){

let price=document.getElementById("dish").value;

revenue+=parseInt(price);

orders++;

document.querySelector(".cards .card p").innerText="₹"+revenue;

}

function generateReport(){

let report=`
Restaurant Daily Summary

Revenue: ₹52,430
Orders: 186
Top Dish: Biryani
Inventory Alert: Tomatoes Low Stock
`;

document.getElementById("aiOutput").innerText=report;

}