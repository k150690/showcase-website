// Mengaktifkan Scrollspy (Untuk Navigasi Aktif) - Opsional, Bootstrap sudah handle
document.addEventListener('DOMContentLoaded', function () {
    // Fungsi untuk memberikan feedback sederhana saat form Pre-Order di-submit
    const preorderForm = document.getElementById('preorderForm');

    if (preorderForm) {
        preorderForm.addEventListener('submit', function(event) {
            event.preventDefault(); // Mencegah form submit default

            // Simulasi pengiriman data
            console.log("Form Pre-Order disubmit!");

            // Tampilkan pesan sukses ke pengguna
            alert("Formulir Pre-Order Anda telah berhasil dikirim! Kami akan segera menghubungi Anda.");

            // Reset Form (Opsional)
            preorderForm.reset();
        });
    }
});

// Anda bisa menambahkan script untuk animasi scroll atau efek hover dinamis lainnya di sini.