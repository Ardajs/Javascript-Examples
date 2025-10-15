//Beden Kitle Endeksi Hesaplama

let kilo=Number(prompt("Lütfen Kilonuzu Giriniz"));

let boy=Number(prompt("Lütfen Boyunuzu Giriniz:"));


let sonuc=kilo/(boy*2);

if(sonuc<18.5){
    console.log("İdeal Kilonun Altında , Endeksiniz: " + sonuc);
}
else if(sonuc>=18.5 && sonuc<=24.9){
    console.log("İdeal Kilonun Altında , Endeksiniz: " + sonuc);
}
else if(sonuc>=25 && sonuc<=29.9){
    console.log("İdeal Kiloda , Endeksiniz: " + sonuc);
}
else if(sonuc>=30&&sonuc<=39.9){
    console.log("İdeal Kilonun Üstünde , Endeksiniz: " + sonuc);

}
else if(sonuc>=40){
    console.log("İdeal Kilonun Çok Üstünde , Endeksiniz: " + sonuc);
}