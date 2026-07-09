/**
 * ==========================================
 * ScholarSync Sidebar
 * sidebar.js
 * ==========================================
 */

const sidebar = document.querySelector(".sidebar");

const toggleBtn = document.getElementById("menuToggle");

const menuItems =

document.querySelectorAll(".sidebar li");

/* ==========================================
   Collapse
========================================== */

export function toggleSidebar(){

sidebar.classList.toggle("collapsed");

}

/* ==========================================
   Active Menu
========================================== */

export function setActive(item){

menuItems.forEach(menu=>{

menu.classList.remove("active");

});

item.classList.add("active");

}

/* ==========================================
   Mobile
========================================== */

export function mobileMenu(){

sidebar.classList.toggle("show");

}

/* ==========================================
   Events
========================================== */

if(toggleBtn){

toggleBtn.addEventListener(

"click",

mobileMenu

);

}

menuItems.forEach(item=>{

item.addEventListener(

"click",

()=>{

setActive(item);

if(window.innerWidth<768){

sidebar.classList.remove("show");

}

}

);

});

/* ==========================================
   Resize
========================================== */

window.addEventListener(

"resize",

()=>{

if(window.innerWidth>768){

sidebar.classList.remove("show");

}

}

);

/* ==========================================
   Export
========================================== */

export default{

toggleSidebar,

mobileMenu,

setActive

};