let BTN=document.querySelector('.BTN');
let colorId=document.querySelector('.colorId');
let colors=["#cb4591","#e22a2a"," #75bbeb","#4ff6ab","#d7f64f"];

BTN.addEventListener("click",function(){
    let random = Math.floor(Math.random() * colors.length);
    
        document.body.style.backgroundColor=colors[random];
        colorId.textContent=colors[random];
    
});