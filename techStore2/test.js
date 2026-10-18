import { useState } from "react";

const fun = [1,2,2,23,4,5];
const arr = [{id: "1", name: "apple"},{id: "2"},{id: "3"}, {id: "4"}];

const [wishListed, setWishListed]=useState([])
function checkWisListed(productId)
{
    const wishlistedVaraible = arr.includes(productId);
    if(wishlistedVaraible){
    setWishListed(wishListed, arr.filter((id)=>{
       id !== productId
    }))
}else{
    setWishListed([...wishListed, ...productId])
}
}


// console.log(fun.includes(2));
// console.log(fun.find(e=>
// {
//     2%e === 0
// }))

// function toggel(productId)
// {
//     if(cartItems.includes(id))
//     {
//         setWishLsited(wishListed.filter(id =>{
//             id === productId
//         }))
//     }else
//     {
//         setWishListed([...wishListed, productId])
//     }
// }
// const sumFun = fun.reduce((acc, item)=>{
//     return acc + item
// }, 10);
// console.log(sumFun);
// function addToCart(product)
// {
//     const exist = cartItems.find(item=>
//     {
//         return item.id === product.id
//     }
//     );

//     if(exist)
//     {
//        setCartItems(cartItems.map(item=>{
//         item.id === product.id ?
//         {...item, quantity: item.quantity + 1}: item
//        }))
//     }else
//     {
//        setCartItems([...cartItems, {...product, quantity: 1}]);
//     }
// }

// const shall = [...fun];
// shall[1] = 300;
// console.log("shall", shall);
// console.log("fun", fun);
// const ne = [shall[0]];
// console.log("...fun[0]", ne);
// shall.push(20);
// console.log("shall + 20", shall);
// fun.push(200);
// console.log("fun+ 200", fun);
// console.log("shall", shall);

// function addToCart1(product)
// {
//    const exist = cartItems.find(item=>{
//     return item.id === product.id
//    });

//    if(!exist)
//    {
//      setCartItems([...cartItems, {...product, quantity : 1}])
//    }else
//    {
//     setCartItems(cartItems.map(item =>{
//         return item.id === product.id ? 
//         {...item, quantity: item.quantity + 1} : item

//     }))
//    }
// }



// function addToCart2(product)
// {
//     const existItem = cartItems.find(item =>{
//         return item.id === product.id
//     });

//     if(existItem)
//     {
//         setCartItems(cartItems.map(item =>{
//             return item.id === product.id ?
//             {...item, quantity: item.quantity + 1}: item
//         })
//     }else
//     {
//         setCartItems([...cartItems, {...product, quantity : 1} ])
//     }
// }

// const cartCounter = cartItems.reduce((total, item)=>{return
//     total + item.quantity
// }, 0);
// const fin = fun.find(item=>{
//     return item % 2== 0
// });
// console.log("fin", fin);

// if(fin)
// {
//     fun.filter(item =>{
//         return item - 2 == 2
//     })
//     console.log("fun is if", fun);
// }
// else{
//     fun.push(2222)
// }
// console.log("fun", fun);
// const fil0 = fun.filter(item=>{return item - 3 == 2});
// console.log("fil0", fil0);

// const foMap = fun.map(item=>{
//     fun[0]% 2== 0 ;
// });

// console.log("foMap", foMap);
// const fo = fun.find(item=>{return item %4 == 0});
// console.log("find fo : ", fo);
// const founded = arr.find(item=> item.id === "3");
// console.log( "find method", founded);

// const mapItems = arr.map(item => item /0);
// console.log( "map Method" , mapItems);

// const filterItem = arr.filter(item => item /2);
// console.log("filter method", filterItem)


// const totalPrice = cartItems.reduce((total, item)=>
// {
//     return total + (item.price)*(item.quantity)
// }, 0);

// const red = fun.reduce((accomlator, item)=>{
//     return accomlator + item
// }, 0)
// console.log("reduce : ",red);

// const red2 = fun.reduce((acc, item)=>
// {return acc + item}, 5)
// console.log("reduce2 : ",red2);

// const red3 = fun.reduce((acc, item)=>{return acc + item}, 0 );

// const fil = fun.filter((item)=>{
//     return item % 2 == 0;
// })

// console.log("filter", fil);

// const foun = fun.find((item)=>{
//     return item % 3 == 0;
// })

// console.log("found % 3 is", foun);

// const red4 = fun.reduce(( acc ,item)=>{
//     return acc + item
// }, 3);

// console.log("reduce 4 is ",red4);

// const fil2 = fun .filter((item)=>{
//     return item % 5 == 1;
// });

// console.log("filter2", fil2);

// const red5 = fun.reduce((acc, item) => {
//     return acc + item;
// }, 0);
// console.log("reduce 5", red5);

// const fil3 = fun.filter((item ) => {
//     return item - 3 
// });
// console.log("fil3 is", fil3);

// const arrMap = fun.map((item)=>{
//     return item*4
// })
// console.log("arrMap", arrMap);

// console.log("fun.includes(4)" ,fun.includes(4));


    // if(!existingItem)
    // {
    //     setCartItems([...cartItems, {...product, quantity : 1}])
     
    // }
    // else
    //   {
    //   //product not there
    //    setCartItems(cartItems.map(item => //[array of objects]
    //     item.id === product.id ? 
    //   {...item, quantity : item.quantity + 1} : item))
    //  }

