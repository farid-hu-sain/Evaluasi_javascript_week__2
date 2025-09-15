// penjelasan: 
// let nama => membuat variabel nama
// "halo, saya Owo" => isi daari variabel tersebut
// console.log(nama); => memunculkan output dari variabel nama


// penjelasan:
//  ketika let didalam sebuah scope atau istilah mudahnya "ruangan". dia tidak bisa dipanggil dari ruangan yang berbeda meskipun kita ingin memanggilnya
// var ("bisa")
//     {var x : 
//     {
//         var x = 10;
//     }
//     }
// penjelasan:
// ketika var didalam sebuah scope atau istilah mudahnya "ruangan". dia bisa dipanggil dari ruangan yang berbeda


// penjelasan:
// function penilaian(nilai) => sturuktur yang digunakan untuk membuat suatu function

// if (nilai >= 90) { => ketika kondisi angka nilai lebih atau sama dari 90 
     //  console.log('Pintar');} => maka akan muncul output 'Pintar'

// else if (nilai >= 70) { => kondisi lain ketika angka nilai lebih atau sama dari 70
    //  console.log('Standart'); => maka akan muncul output 'Standart'

// else { => utnuk membuat opsi terakhir ketika kondisi diluar syarat syarat sebelumnya
    //console.log("Nilai Tidak Valid"); => maka akan keluar output "Nilai Tidak Valid"
    //  }
// {} => peletakan tanda ini harus sesuai guna memmbuat program semakin terstruktur


// function menumakan (menu) => sturuktur yang digunakan untuk membuat suatu function
// let listnya => membuat variabel untuk menampung output program
// switch (menu) => memulai program switch
// case 1 : => pada kasus pertama
        // listnya = "nasi goreng: Rp.15000" => membuat isi dari variabel listnya
        // break; => menghentikan pemograman pada case
    // pada kasus ini case 1 - case 5 memiliki pemjelasan yang sama namun hanya beda urutannya dan isi dari variabelnya saja
// default : => memuat hasil ketika input yang dimasukkan tidak sesuai dengan yang disediakan 
// return listnya => membailikkan isi dari variabel list ke luar function
// console.log(menumakan(1)); => memunculkan hasil output dari function menukaan pada case 1 


// let dataSantri = => membuat variabel dataSantri 
// "bambang", "budi", "caca", "dodi", => item dari variabel tersebut
// [] => kurung siku array digunakan untuk menampung isi dari variabel dataSantri
//  for (let start = 0; start <= dataSantri.length; start++) => melakukan looping pada variabel dataSantri dari awal item hingga akhir item
//   console.log((start + 1)  + ". " + dataSantri[start]);  memunculkan hasil dari looping dan menambahkan beberapa output
// (start + 1) menambahkan angka tiap kali di looping


// let angka => membuat variabel 
// 1, 2, 3, 4, 5 => isi dari Array tersebut
// [] => menampung isi dari Array 

// let umur => membuat variabel 
// nama: "adam", umur: 1000 
// [] : memuat isi dari berbagai Key dan value
// {} : memuat isi dari Key dan value


// angka.push(6, 7, 8) => memasukkan item kedalam variabel angka pada urutan terakhir
// console.log(angka) => mengecek hasil dari variabel angka yang telah dimodifikasi
// let kali2 => membuat variabel baru untuk menampung operasi 
// angka.map((item) => item * 2) => menghasilkan array baru dengan perintah mengkali duakan setiap item yang ada
// console.log(kali2) => menampilkan isi dari variabel kali2


// let  => membuat variabel dataSantri 
// "ayam", "babi", "kambing" => item dari variabel tersebut
// [] => kurung siku array digunakan untuk menampung isi dari variabel binatang
//  for (let start = 0; start <= binatang; start++) => melakukan looping pada variabel dataSantri dari awal item hingga akhir item
//  console.log( binatang[i]); => memunculkan hasil dari looping 


// let buah  => membuat variabel bernama buah
// ["Apel", "Jeruk", "Mangga"] => isi dari variabel buah 
// console.table(...buah) => memunculkan output dari variabel buah dan menampilkannya dalam bentuk tabel

//  function hitung (...angka1) => struktur yang digunakan untuk melakukan pemograman function
// return angka1.reduce ((a, b) => a + b) => menghasilkan output yang telah dimodifikasi oleh reduce dengan menambahkan setiap angka yang dimasukkan
// console.log(hitung(1,2,3,4,5)); => memasukkan ankgka ke dalam function dan menampilkan output dari hasil modifikasi item tersebut

