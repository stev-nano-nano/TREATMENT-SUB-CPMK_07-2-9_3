// Array penampung data (state global sementara)
let dataPengajuan = [];

// Seleksi elemen DOM
const formLayanan = document.getElementById('formLayanan');
const namaInput = document.getElementById('nama');
const layananInput = document.getElementById('layanan');
const tabelBody = document.getElementById('tabelBody');
const btnSubmit = document.getElementById('btnSubmit');
const editIndexInput = document.getElementById('editIndex');

// 1 & 3. Event Handling pada tombol submit/form
formLayanan.addEventListener('submit', function(event) {
    event.preventDefault(); // Mencegah reload halaman

    // Tangkap data dari input form
    const nama = namaInput.value.trim();
    const layanan = layananInput.value;
    const currentEditIndex = editIndexInput.value;

    if (nama === '' || layanan === '') return;

    if (currentEditIndex === '') {
        // Mode Tambah Data Baru
        dataPengajuan.push({ nama, layanan });
    } else {
        // Mode Edit Data yang Sudah Ada
        dataPengajuan[currentEditIndex] = { nama, layanan };
        editIndexInput.value = ''; // Reset index edit
        btnSubmit.textContent = 'Kirim Pengajuan';
        btnSubmit.style.backgroundColor = '#28a745';
    }

    formLayanan.reset(); // Kosongkan form input
    renderTabel();       // Render ulang tabel
});

// 2 & 3. Manipulasi DOM untuk menampilkan/memperbarui baris tabel
function renderTabel() {
    tabelBody.innerHTML = ''; // Kosongkan isi tabel terlebih dahulu

    dataPengajuan.forEach((item, index) => {
        const tr = document.createElement('tr');

        // Isi kolom/baris tabel
        tr.innerHTML = `
            <td>${index + 1}</td>
            <td>${item.nama}</td>
            <td>${item.layanan}</td>
            <td>
                <button class="btn-edit" onclick="editData(${index})">Edit</button>
                <button class="btn-hapus" onclick="hapusData(${index})">Hapus</button>
            </td>
        `;

        tabelBody.appendChild(tr);
    });
}

// 4. Fitur Edit Data
window.editData = function(index) {
    const data = dataPengajuan[index];
    namaInput.value = data.nama;
    layananInput.value = data.layanan;
    editIndexInput.value = index; // Simpan index data yang sedang diedit

    // Ubah tampilan tombol biar user tahu kalau ini mode edit
    btnSubmit.textContent = 'Simpan Perubahan';
    btnSubmit.style.backgroundColor = '#ffc107';
};

// 4. Fitur Hapus Data
window.hapusData = function(index) {
    if (confirm('Apakah Anda yakin ingin menghapus data ini?')) {
        dataPengajuan.splice(index, 1); // Hapus 1 data berdasarkan index
        renderTabel(); // Render ulang setelah dihapus
        
        // Jaga-jaga jika sedang mengedit data yang dihapus
        formLayanan.reset();
        editIndexInput.value = '';
        btnSubmit.textContent = 'Kirim Pengajuan';
        btnSubmit.style.backgroundColor = '#28a745';
    }
};