let headerActions=document.querySelector('.header-actions')
let navbar=document.querySelector('nav')
let navbarList=document.querySelector('.navbar-list')
let navbarLinks=document.querySelectorAll('.navbar-list li a')
headerActions.addEventListener('click',()=>{
navbar.classList.toggle('active')
navbarList.classList.toggle('active')
   navbarLinks.forEach(element => {
     if(element.addEventListener('click',()=>{
         navbar.classList.remove('active')
         navbarList.classList.remove('active')

     })){
    }
   });


})