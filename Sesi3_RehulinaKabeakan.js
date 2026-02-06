// 1.Buatlah segitia dengan menggunakan loop statement
// 2.Simpan dengan nama file sesi3_nama.js



// 1. For Each 

// let i = ["*", "**", "***", "****"]; // => Membuat sebuah array benama i dan isinya adalah string (tanda bintang) yg jumlahnya bertambah

// i.forEach(function (bintang) {    // -> for each digunakan untuk mengulang setiap elemen dalam array i
//   console.log(bintang);  // -> menampilkan nilai bintang 
// }); 



// 2. For

// for (let i = 1; i <= 4; i++) {  // -> Nilai awal i adalah 1 Loop dan menentukan jumlah baris yang akan dicetak (4 baris)
//   let baris = ""; // -> Membuat variabel baris dengan nilai awal string kosong untuk menampung bintang di satu baris.
//     for (let j = 1; j <= i; j++) { // -> Membuat perulangan kedua dengan variabel j dimulai dari 1 sampai nilai i untuk menentukan jumlah bintang di baris tersebut.
//       baris += "*"; // -> Menambahkan satu karakter * ke variabel baris setiap kali loop dalam dijalankan.
//     }
//     console.log(baris); // -> Menampilkan nilai i
//   }


// 3. Do while

let i = 1; // Menambahkan baris pada variabel
do {
  let j = 1; // Variabel Mengontrol bintang pada baris
  let baris = ""; // variabel untuk mengontrol baris
  
  do {
  baris += "*"; // Tambahkan bintang ke baris
    j++; // Increment untuk Bintang
  } while (j <= i); // melakukan perulangan sebanyak nomor baris saat ini (jika i sudah = 4 baris)

  console.log(baris);
  i++; // Increment untuk Baris
} while (i <= 4); // melakukan perulangan hingga mencapai baris yang ditentukan (4 baris) 