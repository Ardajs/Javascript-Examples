//*FAKTÖRİYEL HESAPLAMA 

// 5!=5.4.3.2.1=120;


let num=Number(prompt("Please enter a number:"));
let multi=1;

for(let i=1;i<=num;i++){
    multi*=i;
}
console.log(num+"!"+"="+multi);