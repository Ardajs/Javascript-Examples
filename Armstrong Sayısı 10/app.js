// 153  -  370  -  407 vb sayılar armstrong sayılardır

//? 153 = 1*1*1 + 5*5*5 + 3*3*3 = 153 

let sayi=prompt("Sayıyı Giriniz:");  //string olarak tanımlandı

let toplam =0;

for(let i=0;i<sayi.length;i++){
    let rakam = sayi.charAt(i);
    toplam+=rakam*rakam*rakam;
}

if(Number(sayi)==toplam){
    alert(sayi +" ARMSTONG SAYISIDIR");
}
else{
    alert( sayi +" Armstrong Sayısı Değildir")
}