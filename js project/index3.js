let container=document.getElementsByClassName('container');
for(i=0;container.length;i++){
    container[i].addEventListener('click',function(){
        this.classList.toggle('active');
    })
};