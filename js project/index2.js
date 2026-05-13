let firstBtn=document.querySelector('.firstBtn');
let container=document.querySelector('.container');
let btn=document.querySelector('.btn');

firstBtn.addEventListener('click',function(){
    container.style.display='block';
});

btn.addEventListener('click',function(){
    container.style.display='none';
});
window.addEventListener('click',function(e){
    if(e.target===container){
        container.style.display='none'; 
    }
    
});