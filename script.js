//Langkah 1 : Ambil element HTML yang akan di pakai
// ===================================================


const bagianForm = document.getElementById("bagianForm");
const formBooking = document.getElementById("formBooking");
const bagianInvoice = document.getElementById("bagianInvoice");
const pesanError = document.getElementById("pesanError");


//Ambil element dari form
const inputNama = document.getElementById("nama");
const inputPaket = document.getElementById("paket");
const inputJumlah = document.getElementById("jumlah");
const inputBerangkat = document.getElementById("berangkat");


//Data paket wisata
const dataPaket = {
     "Bali Escape" : { durasi : "3 Hari 2 Malam", malam : 2, harga : 2400000},
     "Bromo Sunrise Trip" : { durasi : "2 Hari 1 Malam", malam : 1, harga : 1350000},
     "Raja Ampat Discovery" : { durasi : "4 Hari 3 Malam", malam : 3, harga : 5750000},
     "Labuan Bajo Explorer" : { durasi : "3 Hari 2 Malam", malam : 2, harga : 3950000},
}


//Langkah 2 : Formating
// Mengubah angka 2450000 menjadi "Rp 2.450.000"
function formatRupiah(angka) {
  return "Rp " + angka.toLocaleString("id-ID");
}


// Mengubah tanggal (objek Date) menjadi teks "20 November 2026"
function formatTanggal(tanggal) {
  return tanggal.toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric"
  });
}


//Langkah 3 : Perintah saat form di submit
formBooking.addEventListener("submit", function(event){
     //cegah halaman relaod (kebiasaan bawaan form adalah reload)
     event.preventDefault();

     //ambil nilai value dari setiap form
     const nama = inputNama.value;
     const paket = inputPaket.value;
     const jumlah = Number(inputJumlah.value);  //Ubah text menjadi angka/number
     const berangkat = inputBerangkat.value;

     //validasi form
     //semua pesan error dikumpulkan di dalam array ini
     const daftarError = [];


     //mengubah string "2026-11-18" menjadi object date Javascript
     // dengan begitu kita bisa melakukan operasi tanggal
     const tglBrangkat = new Date(berangkat);

     //tanggal hari ini (jamnya dibuang, sisakan tanggal saja)
     const hariIni = new Date();
     hariIni.setHours(0, 0, 0, 0);


     // 1. Nama : tidak boleh kosong, min 3 karakter
     // ===================================================
     if(nama === "") {
          daftarError.push("Nama pemesan wajib diisi!");
     } else if (nama.length < 3) {
          daftarError.push("Nama pemesan minimal 3 karakter");
     }
     //push : digunakan untuk menambahkan data ke dalam array


     // 2. Paket : tidak boleh kosong
     // ===================================================
     if(paket === "") {
          daftarError.push("Paket Wisata Wajib dipilih!");
     }


     // 3. Jumlah : tidak boleh kosong, min 1 orang
     // Jumlah orang < 1, maka tampilkan error "Jumlah orang minimal 1 orang"
     // Jumlah orang > 20. jumlah orang maksimal 20 orang, tampilkan error "Jumlah orang maksimal 20 orang"
     // ===================================================
     if(inputJumlah.value === "") {
          daftarError.push("Jumlah orang tidak boleh kosong!");
     } else if(jumlah < 1) {
          daftarError.push("Jumlah orang minimal 1 orang");
     } else if(jumlah > 20) {
          daftarError.push("Jumlah orang maksimal 20 orang");
     }


     // 4. Tanggal berangkat : tidak boleh kosong, tidak boleh kurang dari hari ini
     // ===================================================
     if(berangkat === "") {
          daftarError.push("Tanggal berangkat tidak boleh kosong!");
     } else if(tglBrangkat < hariIni) {
          daftarError.push("Tanggal berangkat tidak boleh kurang dari hari ini!");
     }
     

     //Error di tampilkan
     if(daftarError.length > 0) {
          pesanError.innerHTML = daftarError.join("<br>");  //gabungkan semua error menjadi satu string
          pesanError.classList.remove("d-none");  
          return;  //hentikan disini, dan invoice tidak ditampilkan  
     }


     // textContent : digunakan untuk menampilkan teks di dalam element HTML
     //innerhTML : membaca element HTML


     //ambil data paket yang dipilih, lalu dihitung total harga
     const detail = dataPaket[paket];

     //total = harga per orang * jumlah orang
     const total = detail.harga * jumlah;

     //tampilkan data ke invoice
     //nama, paket, durasi, jumlah orang, tanggal berangkat, total harga
     document.getElementById("outNama").textContent = nama;
     document.getElementById("outPaket").textContent = paket;
     document.getElementById("outDurasi").textContent = detail.durasi;
     document.getElementById("outPeserta").textContent = jumlah + " orang";
     document.getElementById("outHarga").textContent = formatRupiah(detail.harga);
     document.getElementById("outBerangkat").textContent = formatTanggal(tglBrangkat);
     document.getElementById("outTotal").textContent = formatRupiah(total);


     //sembunyikan form, tampilkan invoice
     bagianForm.classList.add("d-none");
     bagianInvoice.classList.remove("d-none");

});
