let searchBTN=document.querySelector('.searchBTN');
let bar=document.querySelector('.bar');
let input=document.querySelector('.input');
let micIcon=document.querySelector('.mic-icon');
let sideBar=document.querySelector('.sideBar');
let BTN=document.querySelector('.icon');
let times=document.querySelector('.BTN');
BTN.addEventListener("click",function(){
    sideBar.style.display ='flex';
});
times.addEventListener("click",function(){
    sideBar.style.display ='none';
});

searchBTN.addEventListener("click",function(){
    bar.classList.toggle("active");
    input.classList.toggle("active");
    micIcon.classList.toggle("active");
});
