let daftarTugas =  JSON.parse(localStorage.getItem("tugas")) || [];
// [ 
//     {id: 1, teks: "Belajar JavaScript", selesai: false},
//     {id: 2, teks: "Kerjakan Tugas HTML", selesai: true}
// ];

let idBerikutnya = daftarTugas.length > 0
? Math.max(...daftarTugas.map((t) => t.id)) + 1
: 1 ;
// 3;

renderTugas(); //tampilkan data yang di muat
tampilkanTanggal(); //tampilkan tanggal hari ini di header

function renderTugas() {
    let ul = document.getElementById("daftarTugas");
    ul.innerHTML= ""

    daftarTugas.forEach((tugas) => {
        let li =document.createElement("li");

        let checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = tugas.selesai;
        checkbox.addEventListener("change", () => {
            //perintah
            toggLeSelesai(tugas.id);
        });

         let teksSpan = document.createElement("span");
        teksSpan.textContent = tugas.teks
         if  (tugas.selesai) {
         teksSpan.classList.add("selesai");  
        }

        let tombolHapus = document.createElement("button")
        tombolHapus.textContent = "Hapus";
        tombolHapus.addEventListener("click", () =>{
            hapusTugas(tugas.id);
        });

        li.appendChild(checkbox);
        li.appendChild(teksSpan);
        li.appendChild(tombolHapus);
        ul.appendChild(li);

    });

    perbaruiJudul(); //update judul besar "kamu punya X tugas"
}

function tambahTugas() {
    let input = document.getElementById("inputTugas");
    let teksBaru = input.value.trim(); // .trim() menghapus spasi kosong di awal/akhir

    if (teksBaru ==="") {
        alert("tugas tidak boleh kosong");
        return;
    }

    // push -> menambahlan data di akhor array

    daftarTugas.push({
        id: idBerikutnya,
        teks: teksBaru,
        selesai: false
    });

    idBerikutnya++; //siapkan id untuk tugas berikutnya

    input.value =""; //kosongkan input setelah di tambahkan
    simpanData();
    renderTugas(); //gambar ulang tampilan supaya tugas baru muncul
}

//update
function toggLeSelesai(id) {
    let tugas = daftarTugas.find((data) => data.id === id);
    tugas.selesai = !tugas.selesai;
    simpanData();
    renderTugas();
}

function hapusTugas(id) {
    daftarTugas = daftarTugas.filter((tugas) => tugas.id !== id);
    simpanData();
    renderTugas();
}

function simpanData() {
    localStorage.setItem("tugas", JSON.stringify(daftarTugas));
}

// ====== Bagian tampilan tambahan (tidak mengubah data/fungsi utama) ======

function perbaruiJudul() {
    let judul = document.getElementById("judulUtama");
    if (!judul) return;

    let belum = daftarTugas.filter((t) => !t.selesai).length;

    if (daftarTugas.length === 0) {
        judul.innerHTML = "DAFTAR<br>TUGAS SAYA";
    } else if (belum === 0) {
        judul.innerHTML = "SEMUA TUGAS<br>SUDAH <span class=\"angka\">SELESAI</span> 🎉";
    } else {
        judul.innerHTML = `KAMU PUNYA <span class="angka">${belum}</span><br>TUGAS TERSISA`;
    }
}

function tampilkanTanggal() {
    let el = document.getElementById("tanggalHariIni");
    if (!el) return;

    let hariIni = new Date();
    el.textContent = hariIni.toLocaleDateString("id-ID", {
        day: "numeric",
        month: "long"
    });
}
