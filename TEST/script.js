// var a=10;
// var a=20;
// console.log(a);

function myname(){
    let myname1="mohan";
    var a=10;
    console.log(a);
      console.log(myname1);
}

// myname();

// console.log(myname1);

{
    var c=20;
}

console.log(c);



// function changecolor(){
//     var parar1=document.getElementById("para1");
   
//      parar1.textContent="Hello Mohan";
//      parar1.classList.add('font');
// }

function chnageheight(){
     var parar1=document.getElementById("para1");
   
     parar1.textContent="Hii Mohan";
     parar1.classList.toggle('font');
}


let func=()=>{
    console.log("Fat Arrow Function");
}

function Callrest(...val){

}

Callrest(1,2,3,4,5,6,7,8,9,10);


// let h1=document.createElement("h1")
// h1.textContent="mohan";
// console.dir(h1);
// h1.style.color="red";
// h1.style.backgroundColor="blue";
// h1.style.fontSize="20px";

// document.body.append(h1);

// let lnk=document.createElement("a");
// lnk.setAttribute("href","www.google.com");
// lnk.setAttribute("texr","click here");
// console.dir(lnk);
// document.body.append(lnk);

//  let ul=document.querySelector('ul');
// console.log(ul);
// let li= document.createElement("li");
// li.textContent="HOME";
// li.classList.add("myli");
// ul.classList.add("myli");
// ul.append(li);


// const person={
//     StudentName:"Mohan",
//     Age:20,
// };
// person.Age=30;

// console.log(person);

//  let ul=document.querySelector('ul');

//  ul.addEventListener("click",function(e){
//      e.target.classList.toggle("clicked");
//  })


//   var a=document.getElementById('a');
//   var b=document.getElementById('b');
//   var c=document.getElementById('c');
//   var btn=document.querySelector('button');

// a.addEventListener("click",function(e){
//     alert(e.target.textContent);
// })
// b.addEventListener("click",function(e){
//     alert(e.target.textContent);
// })
// c.addEventListener("click",function(e){
//     alert(e.target.textContent);
// },true)

 var inp=document.querySelector('input');
 var count=document.getElementById('count');
 var text=document.getElementById('text');

 inp.addEventListener("input",function(){
    count.innerText=inp.value.length;
    text.innerText=inp.value;
    
 })  





