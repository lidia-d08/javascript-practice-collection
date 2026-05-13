let button = document.querySelector('.button');
let quote = document.querySelector('.quote');
let person = document.querySelector('.person');
const quotes=[
    {quote:'I have always depended on the kindness of strangers.',
    person:'Blanche Dubois'},
    {quote:'If you are going through hell, keep going.'	,
     person:'Winston Churchillqoute'},
     {
    quote:'I love the smell of napalm in the morning.',	
     person:'Lt. Kilgore'},
     {
    quote: 'If you want something done right, do it yourself.',
    person:'Charles-Guillaume Étienne'}
    ];
    window.addEventListener("DOMContentLoaded",function(){
        showPerson();
    
    });
    let currentItem=0;
    function showPerson(){
        let item=quotes[currentItem];
        quote.innerHTML=item.quote;
        person.innerHTML=item.person;
    };
    button.addEventListener('click',function(){
       currentItem ++;
       if(currentItem>quotes.length-1){
        currentItem=0;
       }
       showPerson();
    });
     /* let random = Math.floor(Math.random() * quotes.length);
        quote.innerText = quotes[random].quote;
        person.innerText = quotes[random].person;*/
    