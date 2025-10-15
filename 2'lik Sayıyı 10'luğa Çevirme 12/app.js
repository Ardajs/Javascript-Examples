// Binary To Decimal Conversion 

let binary ="1011";

function convertBinaryToDecimal(_binary){
    let toplam=0;
    let ust=0;

    for(let i=_binary.length-1;i>=0;i--){
        toplam+=Number(_binary.charAt(i)*Math.pow(2,ust));
        ust++;
    }
    console.log("Sonuç:"+toplam);
}

convertBinaryToDecimal(binary);



//********************************************/

console.log("\r\n");



let ustAlmak=Math.pow(2,3);  //üs alma metodu

console.log(ustAlmak);