// SLIDER
const slides = document.querySelectorAll(".slide");
let index = 0;

setInterval(()=>{
slides[index].classList.remove("active");
index = (index + 1) % slides.length;
slides[index].classList.add("active");
},4000);


// SCROLL ANIMATION
const cards = document.querySelectorAll(".card");

window.addEventListener("scroll",()=>{
cards.forEach(card=>{
if(card.getBoundingClientRect().top < window.innerHeight - 100){
card.classList.add("show");
}
});
});


// LANGUAGE SWITCH
function setLang(lang){

if(lang==="uk"){
document.documentElement.lang="uk";
heroText.innerText="Розкішні дивани для вашого дому";
heroBtn.innerText="Переглянути";
modelsTitle.innerText="Наші моделі";
callText.innerText="Для замовлення зателефонуйте";
document.querySelectorAll(".orderBtn").forEach(btn=>{
btn.innerText="Замовити";
});
}

if(lang==="en"){
document.documentElement.lang="en";
heroText.innerText="Luxury sofas for your home";
heroBtn.innerText="View Collection";
modelsTitle.innerText="Our Models";
callText.innerText="For orders call";
document.querySelectorAll(".orderBtn").forEach(btn=>{
btn.innerText="Order";
});
}

}
