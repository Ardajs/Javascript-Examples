//Kelime sayısını bulma uygulaması

let metin="Şuanda Giresun'da Javascript çalışıyorum.";

let harf=prompt("Lütfen harfi giriniz:");

let sonuc=bul(harf);
alert("Harf sayısı :  " +sonuc);

function bul(harf){
    toplam=0;
    for (let i=0 ; i<metin.length ; i++){
        if(metin.charAt(i).toLowerCase()===harf.toLowerCase()){
            toplam++;
        }
    }
    return toplam;
}