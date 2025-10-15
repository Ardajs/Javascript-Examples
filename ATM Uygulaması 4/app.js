/*
   1-Bakiye Görüntüleme
   2-Para Çekme
   3-Para Yatırma
   4-Çıkış
*/

let yeniSatır = "\r\n";

let bakiye = 1000;

let metin = "1-Bakiye Görüntüleme" + yeniSatır
    + "2-Para Çekme" + yeniSatır
    + "3-Para Yatırma" + yeniSatır
    + "4-Çıkış" + yeniSatır
    + "Lütfen Yapmak İstediğiniz İşlemi Seçiniz:";

// alert(metin);

let secim = prompt(metin);
switch (secim) {
    case "1":
        alert("Bakiyeniz:" + bakiye);
        break;

    case "2":
        let cekilecekTutar = Number(prompt("Lütfen çekmek istediğiniz tutarı giriniz:"));
        if (cekilecekTutar < bakiye) {
            bakiye = bakiye - cekilecekTutar;
            alert("Kalan Bakiye:" + bakiye);
        }
        else {
            alert("Bakiyeniz Yeterli Değildir!" + yeniSatır
                + "Bakiyeniz:" + bakiye + " " + "Çekilecek Tutar:" +
                cekilecekTutar);
        }
        break;

    case "3":
        let yatırılacakTutar = Number(prompt("Yatırılacak Tutarı Giriniz:"));
        bakiye = bakiye + yatırılacakTutar;
        alert("Güncel Bakiyeniz:" + bakiye);
        break;

    case "4":
        console.log("Sistemden Çıkış Yapılmıştır" + yeniSatır
            + "İyi Günler Dileriz :)");
        break;

    default:
        console.log("Lütfen 1-4 araı değer giriniz!")
        break;

}