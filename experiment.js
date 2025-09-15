let obj6 = {
    dataSantri : {
        nama : "Bambang",
        alamat : "Tangsel",
        umur : 17,
        wa : "089512345678",
        email : "zidanucup@gmail.com" 
    },
    dataWalisantri : {
        nama : "Wali Bambang",
        alamat : "Jakrta",
        umur : 99,
        wa : "089123456789",
        email : "bambangkucinta@gmail.com"
    },
    dataUstadz : {
         nama : "Ustadz Bambang",
        alamat : "Jakrta",
        umur : 99,
        wa : "089123456789",
        email : "sayaustadz@gmail.com"
    },
    dataStaff : {
         nama : "Staff Bambang",
        alamat : "Jakrta",
        umur : 99,
        wa : "089123456789",
        email : "sayastaff@gmail.com"
    },
    dataProperty : {
        lt3 : {
            kelas1 : {
                meja : "Meja Putih",
                kursi : "Kursi Kondangan",
            },
            kelas2 : {
                meja : "Meja Putih",
                kursi : "Kursi Kondangan",
            }
        },
        lt2 : {
            kantor : {
                ac : "LG",
                kursi : "Kursi Kantor Hitam",
                totalSPA : 90,
                isActive :  true,
            }
        }
    }
}
// membuat object berisikan berbagai Key dan Value yang biasa disebut nested object 


for (let a in obj6) {
    if (typeof obj6[a] == "object") {
        for (let aa in obj6[a]) {
            if (typeof obj6[a][aa] == 'object') {
                for (let aaa in obj6[a][aa]) {
                    if (typeof obj6[a][aa][aaa] == 'object') {
                        for (let aaaa in obj6[a][aa][aaa]) {
                            console.log(`Ini adalah AAAA sebagai key => (${aaaa}) 
                            Ini adalah Value dari (${aaaa}) => ${obj6[a][aa][aaa][aaaa]} \n`);
                        }
                    } else {
                        console.log(`Ini adalah AAA sebagai key => (${aaa}) 
                        Ini adalah Value dari (${aaa}) => ${obj6[a][aa][aaa]} \n`);
                    }
                }
            } else {
                console.log(`Ini adalah AA sebagai key => (${aa}) 
                Ini adalah Value dari (${aa}) => ${obj6[a][aa]} \n`);
            }
        }
    } else {
        console.log(`Ini adalah A sebagai key => (${a}) 
        Ini adalah Value dari (${a}) => ${obj6[a]} \n`);
    }
}
// for (let a in obj6) => melakukan looping pada object obj6  
// if (typeof obj6[a] == "object") melakukan kondisi perbandingan jika item dalam obj6 adalah objek
//      for (let aa in obj6[a]) {
//          if (typeof obj6[a][aa] == 'object') => melakukan pengkondisian pada objekyang lebih dalam 
// dan seterusnya sampai  "if (typeof obj6[a][aa][aaa] == 'object') {""
                        // "for (let aaaa in obj6[a][aa][aaa])"
// console.log(`Ini adalah AAAA sebagai key => (${aaaa}) 
                            // Ini adalah Value dari (${aaaa}) => ${obj6[a][aa][aaa][aaaa]} \n`); => melakukan output untuk menampilkan hasil dari looping
// else { => melakukan pemograman pada kondisi yang lain
        // console.log(`Ini adalah A sebagai key => (${a}) 
        // Ini adalah Value dari (${a}) => ${obj6[a]} \n`);