// Selectors in js :
// 1. Class Selector
// 2. Id Selector
// 3. Tag Selector
//  4. Query Selector

// Id Selector
// let id=document.getElementById('first')
// console.log(id)
// console.log(id.innerHTML)
// console.log(id.innerText)
// id.innerText="Sipalaya Info Tech"
// id.innerHTML="<h1>Sipalaya Info Tech</h1>"

// Class Selector
// let cls=document.getElementsByClassName('first')
// console.log(cls)
// console.log(cls[0].innerHTML)

// Tag selector
// let cls=document.getElementsByTagName('div')
// console.log(cls)

// Query Selector
// let id=document.querySelector('#box')
// console.log(id)
// let cls=document.querySelector('.first')
// let cls=document.querySelectorAll('.first')
// console.log(cls)


// const box=document.querySelector("#box")
// // console.log(box.innerText)
// // box.innerHTML="<h1>This is from js</h1>"
// const h1=document.createElement('h1')
// h1.innerText="hello this is from js and this is h1"
// h1.classList.add("class_from_js")
// box.appendChild(h1)

// box.style.border="2px solid black"
// box.style.backgroundColor="red"
// box.style.color="white"
// box.style.height="500px"

// Events

// Event Handler-inline(onclick,onchange)
// Event listener-external(click,change)


// function info(){
//     alert("info")
// }

// const btn=document.getElementById("btn")

// btn.addEventListener("click",() =>{
//     alert("addEventlistener")
// })

// const first=document.getElementById("box");
// const btn=document.getElementById("btn");
// let isTrue= true;{
//     btn.addEventListener("click",()=>{
//         if(isTrue){
//             first.classList.add("class_from_js");
//             btn.innerText="change to white";
//             isTrue=false;
//         }
//         else{
//             first.classList.remove("class_from_js")
//             btn.innerText="change to red"
//             isTrue=true
//         }
//     })
// }


const first=document.getElementById("box")
const btn=document.getElementById("btn")

let isTrue= true;{
    btn.addEventListener("click",()=>{
        if(isTrue){
            first.classList.add("class_from_js");
            btn.innerText="See less";
            isTrue=false;
        }
        else{
            first.classList.remove("class_from_js")
            btn.innerText="See More"
            isTrue=true
        }
    })
}