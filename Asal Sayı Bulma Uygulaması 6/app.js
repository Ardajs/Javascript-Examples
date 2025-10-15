//ASAL SAYI BULMA UYGULAMASI

/*

2 3 5 7 13 93 .... Asal sayı örnekleridir

*/

// let a = Math.floor(7.9)  a=7 olur math.floor küsuratı atar

let sayi=Number(prompt("Lütfen Bir Sayı Giriniz:"));
let sonuc=true;

for(let i=2;i<=Math.floor(sayi/2);i++){
    if(sayi%i==0){
        //Asal değildir
        sonuc=false;
        break;
    }
}
if (sonuc){
    alert(sayi+" asaldır.");
}else{
    alert(sayi+" asal değildir!");
}