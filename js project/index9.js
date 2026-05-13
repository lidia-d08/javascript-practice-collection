const List=[
    { 
    Id:'1',
    name:'Beef Burrito',
    price:'$15.60',
    Recipe:'Beef Burrito Recipe with Cheese and Fresh Toppings',
    image:'image/Beef Burrito Recipe with Cheese and Fresh Toppings.jpeg',
    category:'lunch'},
    {
        Id:'2',
    name:'Burger',
    price:'$18.00',
    Recipe:'Lipton Onion Soup Burger Recipe',
    image:'image/Lipton Onion Soup Burger Recipe.jpeg',
    category:'lunch'  
    },
    {
        Id:'3',
        name:'Donat',
        price:'$7.60',
        Recipe:'>Krispy Kreme’s',
        image:'image/Krispy Kreme’s 🍩.jpeg',
        category:'breakfast'   
    },
    {
        Id:'4',
        name:'Noodles',
        price:'$12.20',
        Recipe:'Easy Saucy Ramen Noodles (Vegan Recipe)',
        image:'image/Easy Saucy Ramen Noodles (Vegan Recipe).jpeg',
        category:'lunch'
    },
    {
        Id:'5',
        name:'Crêpes soufflées',
        price:'$10.00',
        Recipe:'japonaises traditionnelles moelleuses',
        image:'image/Crêpes soufflées japonaises traditionnelles moelleuses.jpeg',
        category:'breakfast'
    },
    {
        Id:'6',
        name:'Cake',
        price:'$5.90',
        Recipe:'Nutella Tiramisu',
        image:'image/Nutella Tiramisu.jpeg',
        category:'breakfast'
    },
    {
        Id:'7',
        name:'Frosting',
        price:'$20.00',
        Recipe:'Missys Red Velvet Cake W_cream Cheese Frosting',
        image:"image/Missy's Red Velvet Cake W_cream Cheese Frosting.jpeg",
        category:'lunch'
    },
    {
        Id:'8',
        name:'Vanilla Cupcakes',
        price:'$5.00',
        Recipe:'Vanilla Cupcakes with Sweet Buttercream Frosting',
        image:'image/Vanilla Cupcakes with Sweet Buttercream Frosting.jpeg',
        category:'breakfast'
    },
    {
        Id:'9',
        name:'Pizza',
        price:'$20.00',
        Recipe:'supreme No Yeast Pizza',
        image:'image/Overhead photo of supreme No Yeast Pizza.jpeg',
        category:'lunch'
    },
    {
        Id:'10',
        name:'Grilled Chicken',
        price:'$22.00',
        Recipe:'Paleo Grilled Chicken Cobb Salad',
        image:'image/Paleo Grilled Chicken Cobb Salad.jpeg',
        category:'lunch'
    }
]
let menu=document.querySelector('.menu');
function displayMenu(items){
    menu.innerHTML="";
    items.forEach(item=>{
        const html=`   <div class="Div">
        <div> 
           <img src="${item.image}">
        </div>
        <div>
            <div class="Name-Price">
                <p class="name">${item.name}</p>
                <P class="price">${item.price}</P>
            </div>
            <hr>
            <p class="Recipe">${item.Recipe}</p>
        </div>
    </div>`;
    menu.innerHTML+=html;
    });
};

function filterMenu(category){
    if(category==="all"){
        displayMenu(List);
    }else{
        const filtered=List.filter(item=>item.category === category);
        displayMenu(filtered);
    }
}
displayMenu(List);