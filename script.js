// Mobile Menu

const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {

if(navLinks.style.display === "flex"){

navLinks.style.display = "none";

}else{

navLinks.style.display = "flex";
navLinks.style.flexDirection = "column";

}

});

// Back To Top

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", () => {

if(window.scrollY > 400){

topBtn.style.display = "block";

}else{

topBtn.style.display = "none";

}

});

topBtn.addEventListener("click", () => {

window.scrollTo({
top:0,
behavior:"smooth"
});

});

// FAQ Accordion

const faqItems =
document.querySelectorAll(".faq-item");

faqItems.forEach(item => {

const btn =
item.querySelector(".faq-question");

btn.addEventListener("click", () => {

item.classList.toggle("active");

});

});

// Testimonial Slider

const testimonials =
document.querySelectorAll(".testimonial");

let current = 0;

function showTestimonial(){

testimonials.forEach(testimonial => {

testimonial.classList.remove("active");

});

testimonials[current].classList.add("active");

current++;

if(current >= testimonials.length){

current = 0;

}

}

setInterval(showTestimonial,3000);

// Animated Counters

const counters =
document.querySelectorAll(".counter");

counters.forEach(counter => {

const updateCounter = () => {

const target =
+counter.getAttribute("data-target");

const count =
+counter.innerText;

const speed = target / 100;

if(count < target){

counter.innerText =
Math.ceil(count + speed);

setTimeout(updateCounter,20);

}else{

counter.innerText = target;

}

};

updateCounter();

});

// Contact Form

const contactForm =
document.querySelector(".contact-form");

contactForm.addEventListener("submit",(e)=>{

e.preventDefault();

alert("Message Sent Successfully!");

});

// Newsletter

const newsletter =
document.querySelector(".newsletter form");

newsletter.addEventListener("submit",(e)=>{

e.preventDefault();

alert("Thanks For Subscribing!");

});