// --- DATA MENU ---
const menuData = [
    { id: 1, name: "Terang Bulan Coklat Keju", category: "terangbulan", price: "45.000", img: "https://images.unsplash.com/photo-1567172088761-98f493532454?w=500" },
    { id: 2, name: "Martabak Telur Daging", category: "martabak", price: "85.000", img: "https://images.unsplash.com/photo-1602081308115-e4262e21815a?w=500" },
    { id: 3, name: "Terang Bulan Red Velvet", category: "terangbulan", price: "55.000", img: "https://images.unsplash.com/photo-1626263468009-f96dd3161c00?w=500" },
    { id: 4, name: "Martabak Mozzarella", category: "martabak", price: "75.000", img: "https://images.unsplash.com/photo-1511690656952-34342bb7c2f2?w=500" }
];

document.addEventListener('DOMContentLoaded', () => { renderMenu('all'); });

// --- RENDER MENU ---
function renderMenu(category) {
    const container = document.getElementById('menu-list');
    if(container) {
        container.innerHTML = '';
        const filtered = category === 'all' ? menuData : menuData.filter(item => item.category === category);
        
        filtered.forEach(item => {
            container.innerHTML += `
                <div class="card">
                    <img src="${item.img}" alt="${item.name}">
                    <div class="card-content">
                        <h3>${item.name}</h3>
                        <span class="price-tag">Rp ${item.price}</span>
                        <button class="btn-gold full-width" onclick="bukaModalPesan('${item.name}')">Pesan</button>
                    </div>
                </div>`;
        });
    }
}

function filterMenu(cat) {
    document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
    renderMenu(cat);
}

// --- FUNGSI PESAN (MODAL) ---
function bukaModalPesan(menu) {
    document.getElementById('order-item').value = menu;
    document.getElementById('orderModal').style.display = 'flex';
}

function closeModal(id) {
    document.getElementById(id).style.display = 'none';
}

// --- FUNGSI KIRIM KE DATABASE & WA (VERSI ANTI-MACET) ---
function kirimKeDatabaseDanWA(event) {
    event.preventDefault(); // Mencegah reload

    // Ambil Data
    const nama = document.getElementById('order-nama').value;
    const item = document.getElementById('order-item').value;
    const alamat = document.getElementById('order-alamat').value;
    const nomorWA = "6289638216020"; // Ganti nomor Anda

    // Siapkan Link WhatsApp Dulu
    const text = `Halo, saya pesan:%0ANama: ${nama}%0AMenu: ${item}%0AAlamat: ${alamat}`;
    const urlWA = `https://wa.me/${nomorWA}?text=${text}`;

    // Kirim ke PHP (Database)
    fetch('simpan_pesanan.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nama: nama, menu: item, alamat: alamat })
    })
    .then(response => response.text()) // Pakai .text() dulu biar tidak error JSON
    .then(rawResult => {
        console.log("Respon Server:", rawResult); // Cek error di Console
        
        // Coba buka WhatsApp (Apapun yang terjadi)
        window.open(urlWA, '_blank');
        
        // Tutup Modal
        closeModal('orderModal');
    })
    .catch(error => {
        console.error('Error:', error);
        alert("Koneksi Database Bermasalah, tapi lanjut ke WhatsApp...");
        
        // TETAP BUKA WHATSAPP WALAU ERROR
        window.open(urlWA, '_blank');
        closeModal('orderModal');
    });
}

// Tutup modal jika klik di luar area
window.onclick = function(e) {
    if(e.target.classList.contains('modal-overlay')) e.target.style.display = 'none';
}