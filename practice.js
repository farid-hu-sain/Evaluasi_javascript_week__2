
let nama = "halo, saya Owo"
console.log(nama);


//  Cakupan Scope : 
//  let ("tidak bisa") 
//      {let x : 
//      {
//          let x = 10;
//      }
//  }


 function penilaian(nilai) {
     if (nilai >= 90) {
         console.log('Pintar');
     } else if (nilai >= 70) {
         console.log('Standart');
     } else if (nilai >= 50) {
         console.log('Kurang');
     } else if (nilai >= 1)
         console.log("Anda Tidak Lulus");
     else {
         console.log("Nilai Tidak Valid");
     }
}


 function menumakan (menu) {
    let listnya
    switch (menu){
    case 1 :
        listnya = "nasi goreng: Rp.15000"
        break;
    case 2 : 
        listnya = "Mie ayam: Rp.12000"
        break;
    case 3 :
        listnya = "soto: Rp.10000"
        break;
    case 4 :
        listnya = "es teh: Rp.5000"
        break;
    case 5 :
        listnya = "aqua botol: Rp.5000"
        break;
    default :
        listnya = "menu tidak ditemukan"
    }
return listnya
}
console.log(menumakan(1));
console.log(menumakan(5));




let dataSantri = [
    "bambang",
    "budi",
    "caca",
    "dodi",
]
 for (let start = 0; start <= dataSantri.length; start++) {
     console.log((start + 1)  + ". " + dataSantri[start]);  
 }


// Ilmu dan pengetahuan yang bisa saya dapatkan dari minggu kedua ialah:

let angka = [1, 2, 3, 4, 5]




let umur = [{nama: "adam", umur: 1000}, {nama: "nuh", umur: 700}]


angka.push(6, 7, 8)
console.log(angka)
let kali2 = angka.map((item) => item * 2)
console.log(kali2)


let binatang = ["ayam", "babi", "kambing"]
for (let i = 0; i < binatang.length; i++ ) {
    console.log( binatang[i]);
}




let buah = ["Apel", "Jeruk", "Mangga"];
console.table(...buah)


function hitung (...angka1){
    return angka1.reduce ((a, b) => a + b)}
console.log(hitung(1,2,3,4,5));







