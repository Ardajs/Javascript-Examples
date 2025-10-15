// Decimal To Binary Conversion

convertDecimaToBinary(10);

function convertDecimaToBinary(number){
    let binary="";  // string tanımlandı
    while(true){
        binary+=(number%2).toString();
        number=Math.floor(number/2);
        if(number==1){
            //Artık bölmek yok döngüden çıkacağız
            binary+=1;
            break;
        }
    }
     let result= reverse(binary);
     console.log("Sonuç:"+ result);
    
}

function reverse(binary){
    let reverseBinary= "";
    for(let i = binary.length-1 ; i>=0;i--){
        reverseBinary+=binary.charAt(i);
    }
     return reverseBinary;
}

