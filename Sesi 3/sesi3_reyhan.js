// jumlah baris segitiga
let tinggi = 4;

// loop untuk membuat segitiga
for (let i = 1; i <= tinggi; i++) {
  let bintang = "";

  for (let j = 1; j <= i; j++) {
    bintang += "*";
  }

  console.log(bintang);
}
