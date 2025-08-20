const inputSlider=document.querySelector("[data-lengthslider]");
const LengthDisplay= document.querySelector('[data-length-number]');

const PasswordDisplay=document.querySelector("[data-passwordDisplay]");
const Copybtn=document.querySelector("[data-copybutton]");
const Copymsg=document.querySelector("[data-copyMsg]");
const DataLengthNumber=document.querySelector("[data-length-number]");
const UpperCaseCheck=document.getElementById("uppercase");
const LowerCaseCheck=document.getElementById("lowercase");
const NumberCheck=document.getElementById("numbers");
const SymbolCheck=document.getElementById("Symbols");
const Indicator=document.querySelector("[data-indicator]");
const generatebtn=document.querySelector('.generatebutton');
const allcheckBox = document.querySelectorAll("input[type=checkbox]");

const symbol='!@#$%^&*()_+-=}{|\?/><';

let password="";
let PasswordLength=10;
let checkCount=0;
handleSlider();
handleCheckboxChanged();
setindicator("#ccc");

// set password length

function handleSlider(){
    inputSlider.value=PasswordLength;
    LengthDisplay.innerText=PasswordLength;
    const min=inputSlider.min;
    const max=inputSlider.max;
    inputSlider.style.backgroundSize = ( (PasswordLength-min)*100/(max-min) ) + "% 100%"; 

}

// set indicator

function setindicator(color){
    Indicator.style.backgroundColor = color;
    Indicator.style.boxShadow = `0px 0px 12px 1px ${color}`;
}

function generateinteger(min,max){
  return Math.floor(Math.random() * (max-min)) + min;
}

function generaterandomnumber(){
    return generateinteger(0,9);
}

function generateLowercase(){
   return String.fromCharCode(generateinteger(97,123))
}

function generateUpperCase(){
  return  String.fromCharCode(generateinteger(65,91))
}

function generateSymbol(){
    const randNum=generateinteger(0,symbol.length);
    return symbol.charAt(randNum);
}

function calcstrength(){
    let hasupper=false;
    let haslower = false;
    let hasnum= false;
    let hassym= false;

    if(UpperCaseCheck.checked) hasupper = true;
    if(LowerCaseCheck.checked) haslower = true;
    if(NumberCheck.checked) hasnum = true;
    if(SymbolCheck.checked) hassym = true;

    if(hasupper && haslower && (hasnum || hassym) && PasswordLength>=8){
        setindicator("#0f0");

    }else if(
        (haslower || hasupper) && (hasnum || hassym) && PasswordLength>=6
    ){
        setindicator("#ff0");
    }else{
        setindicator("#f00");
    }

}


async function copycontent(){
    try{
        await navigator.clipboard.writeText(PasswordDisplay.value);
        Copymsg.innerText = "Coppied";
    }
    catch(e){
        Copymsg.innerText = "failed";
    }

    Copymsg.classList.add = ("active");
    console.log("class added");

    setTimeout(() => {
        Copymsg.classList.remove("active");
        console.log("class removed");
    }, 2000 );
    
}


function shuffulepassword(array){
    for(let i=array.length-1;i>0;i--){
        const j=Math.floor(Math.random() * ( i + 1 ))
        const temp=array[i];
        array[i]=array[j];
        array[j]=temp;

    }

    let str="";
    array.forEach( (el) => (str+= el))
    return str;
}

function handleCheckboxChanged() {
    checkCount = 0;
    allcheckBox.forEach((checkbox) => {
        if (checkbox.checked) {
            checkCount++;
        }
    });
    
  

    

   
    if (PasswordLength < checkCount) {
        PasswordLength = checkCount;
        handleSlider(); 
    }
}


allcheckBox.forEach((checkbox) => {
    checkbox.addEventListener('change', handleCheckboxChanged);
});


inputSlider.addEventListener('input',(e) =>{
    PasswordLength=e.target.value;
    handleSlider();
})

Copybtn.addEventListener('click',() => {
    if(PasswordDisplay.value){
        copycontent();
    }
})

// generatebtn.addEventListener('click', () =>{
  
//     if(checkCount==0){
//         return;
//     }

//     if(PasswordLength<checkCount){
//         PasswordLength=checkCount;
//         handleSlider();
//     }

//     let funArr = [];

//     if(UpperCaseCheck.checked){
//         funArr.push(generateUpperCase)
//     }
//     console.log("check box 2 ");
//     if(LowerCaseCheck.checked){
//         funArr.push(generateLowercase)
//     }

//     console.log("check box 3 ");
//     if(NumberCheck.checked){
//         funArr.push(generaterandomnumber)
//     }
//     console.log("check box 3 ");
//     if(SymbolCheck.checked){
//         funArr.push(generateSymbol)
//     }
//     console.log("check box 4 ");
//     for(let i=0;i<=funArr.length;i++){
//         password+=funArr[i]();
//     }

//     console.log("check box 5 ");
//     for(let i=0;i<=PasswordLength-funArr.length;i++){
//         let rendonindex = generateinteger(0,funArr.length);
//         password+=funArr[rendonindex]();
//     }


//     password = shuffulepassword(array.from(password));
//     console.log("check box 6 ");
//     PasswordDisplay.value=password;
//     calcstrength();


// })


generatebtn.addEventListener('click', () => {
  
    PasswordDisplay.value = "";
   
    if (checkCount == 0) {
        
        return;
    }
    
    if (PasswordLength < checkCount) {
        PasswordLength = checkCount;
        handleSlider();
    }
    
    let funArr = [];

    if (UpperCaseCheck.checked) {
        funArr.push(generateUpperCase);
    }

   

    if (LowerCaseCheck.checked) {
        funArr.push(generateLowercase);
    }
    
     
    

    if (NumberCheck.checked) {
        funArr.push(generaterandomnumber);
    }

    

    if (SymbolCheck.checked) {
        funArr.push(generateSymbol);
    }

    

    // Fix the loop condition to avoid going out of bounds
    for (let i = 0; i < funArr.length; i++) {
        password += funArr[i]();
    }

    
    // Fix the loop condition to avoid going out of bounds
    for (let i = 0; i < PasswordLength - funArr.length; i++) {
        let rendonindex = generateinteger(0, funArr.length - 1);
        password += funArr[rendonindex]();
    }

    password = shuffulepassword(Array.from(password)); // Correct 'array.from' to 'Array.from'
   
    
    PasswordDisplay.value = password;
    calcstrength();
});














