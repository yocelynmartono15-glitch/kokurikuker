document.addEventListener('DOMContentLoaded', function() {
    
    // --- ELEMEN MODAL UTAMA ---
    const modal = document.getElementById('modal');
    const closeBtn = document.querySelector('.close-btn');
    const modalBody = document.getElementById('modal-body');
    
    // Tutup modal
    closeBtn.onclick = function() {
        modal.style.display = "none";
        modalBody.innerHTML = ''; 
    }

    // Tutup modal saat klik di luar
    window.onclick = function(event) {
        if (event.target === modal) {
            modal.style.display = "none";
            modalBody.innerHTML = ''; 
        }
    }
    
    // Fungsi umum untuk menampilkan modal dengan gambar
    function showModal(title, content, imageURL) {
        let imageHtml = '';
        if (imageURL) {
            imageHtml = `<img src="${imageURL}" alt="${title}" class="modal-image" loading="lazy">`;
        }

        modalBody.innerHTML = `
            <h4 style="color: var(--primary-color); margin-bottom: 15px; text-align: center;">${title}</h4>
            ${imageHtml}
            <div style="text-align: left; font-size: 1.1em; margin-top: 20px;">${content}</div>
        `;
        modal.style.display = "block";
    }

    // ===========================================
    // 1. FUNGSI TAB CONTENT (Dapur Budaya)
    // ===========================================
    const tabButtons = document.querySelectorAll('.tab-button');
    const tabContents = document.querySelectorAll('.tab-content');

    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));
            button.classList.add('active');
            const targetId = button.getAttribute('data-tab');
            document.getElementById(targetId).classList.add('active');
        });
    });

    // ===========================================
    // 2. DATA FITUR (Pusat Data Pop-up + Foto Placeholder)
    // ===========================================
    const featureData = {
        'cakalele': {
            title: 'Tarian Perang Cakalele',
            content: `
                <p><strong>Cakalele</strong> adalah tarian perang yang penuh energi dan semangat, melambangkan kepahlawanan dan pertahanan tanah adat. Penari menggunakan parang dan salawaku (perisai).</p>
                <p><strong>Nilai Budaya:</strong> Menunjukkan keberanian, loyalitas, dan identitas Maluku sebagai "Raja Laut".</p>
                <p><strong>Fitur Terkait:</strong> Kunjungi laman Seni Pertunjukan untuk menonton video lengkap.</p>
            `,
            imageURL: 'cakalele.jpg' 
        },
        'katreji': {
            title: 'Tari Katreji (Pergaulan)',
            content: `
                <p><strong>Katreji</strong> adalah tarian pergaulan yang unik karena merupakan akulturasi budaya lokal Maluku dengan tari-tari Eropa (Portugis/Belanda). Dibawakan berpasangan, tarian ini ceria dan diiringi musik yang memadukan biola, ukulele, dan tifa.</p>
                <p><strong>Fungsi:</strong> Tampil dalam acara-acara sosial, pesta adat, dan pernikahan sebagai simbol kebahagiaan.</p>
            `,
            imageURL: 'katreji.jpg' 
        },
        'lenso': {
            title: 'Tari Lenso (Persahabatan)',
            content: `
                <p><strong>Lenso</strong>, yang berarti 'sapu tangan', adalah tarian persahabatan dan pergaulan yang lebih lembut dan santai. Tarian ini biasanya melibatkan semua peserta pesta untuk menari bersama, menunjukkan keakraban antar masyarakat.</p>
                <p><strong>Filosofi:</strong> Sederhana, inklusif, dan menggambarkan keramahan khas Ambon.</p>
            `,
            imageURL: 'lenso.jpg' 
        },
        'pela-gandong': {
            title: 'Pela Gandong: Ikatan Abadi',
            content: `
                <p><strong>Pela Gandong</strong> adalah ikatan persaudaraan tradisional yang mengikat dua negeri (desa) atau lebih, seringkali berbeda agama (Kristen dan Islam). Ikatan ini bersifat sakral dan dipegang teguh selama ratusan tahun, menjadi pilar utama kerukunan di Maluku.</p>
                <p><strong>Bentuk Bantuan:</strong> Negeri yang terikat Pela wajib saling membantu saat bencana atau upacara besar.</p>
            `,
            imageURL: 'pelagandong.jpg' 
        },
        'cuci-negeri': {
            title: 'Upacara Cuci Negeri',
            content: `
                <p><strong>Cuci Negeri</strong> (atau Cuci Baileo) adalah upacara pembersihan negeri (desa) yang bertujuan membersihkan secara spiritual dari segala pengaruh buruk, serta memperbaharui ikatan batin dengan leluhur dan alam. Biasanya dilakukan sebelum musim panen atau pergantian tahun adat.</p>
                <p><strong>Peran:</strong> Dipimpin oleh Raja atau tokoh adat setempat dengan ritual yang sakral.</p>
            `,
            imageURL: 'cuci.jpg' 
        },
        'ukiran-tifa': {
            title: 'Seni Ukir Tifa dan Motifnya',
            content: `
                <p><strong>Tifa</strong> adalah alat musik tabuh khas Maluku. Ukirannya bukan sekadar hiasan, melainkan memiliki makna filosofis tentang kehidupan laut, alam, dan leluhur. Setiap motif dapat menceritakan silsilah atau kejadian di negeri pembuatnya.</p>
                <p><strong>Fitur Terkait:</strong> Tonton proses pembuatannya di Galeri Video kami!</p>
            `,
            imageURL: 'ukiran.jpg' 
        },
        'portugis-1512': {
            title: 'Sejarah 1512: Kedatangan Portugis',
            content: `
                <p>Tahun 1512 menandai kedatangan bangsa Eropa pertama, Portugis, di Ambon. Mereka tertarik oleh kekayaan rempah-rempah Maluku, terutama cengkeh dan pala. Mereka membangun benteng untuk mengamankan perdagangan, yang menjadi awal era kolonialisme.</p>
                <p><strong>Peninggalan:</strong> Benteng-benteng awal dan pengaruh pada tarian (Katreji) dan bahasa.</p>
            `,
            imageURL: 'portugis.jpg' 
        },
        'voc-1605': {
            title: 'Sejarah 1605: Pengambilalihan VOC',
            content: `
                <p>VOC (Vereenigde Oostindische Compagnie) Belanda berhasil merebut Benteng Victoria di Ambon dari Portugis. Belanda kemudian menerapkan sistem monopoli yang kejam, memicu perlawanan rakyat. Ambon menjadi pusat kekuasaan VOC di timur hingga masa perlawanan Pattimura.</p>
                <p><strong>Dampak:</strong> Penghancuran tanaman rempah (ekstirpasi) untuk mempertahankan harga monopoli.</p>
            `,
            imageURL: 'voc.jpg' 
        },
        'pattimura-1817': {
            title: 'Sejarah 1817: Perjuangan Pattimura',
            content: `
                <p>Kapitan Pattimura (Thomas Matulessy) memimpin perlawanan besar rakyat Maluku melawan pemerintahan kolonial Belanda yang semakin menindas. Meskipun perlawanan ini akhirnya dipadamkan, semangat juangnya menjadi lambang kemerdekaan bagi Maluku.</p>
                <p><strong>Pahlawan Terkait:</strong> Martha Christina Tiahahu, seorang pejuang wanita yang gagah berani.</p>
            `,
            imageURL: 'patimura.jpg' 
        },
        'ikan-kuah-kuning': {
            title: 'Ikan Kuah Kuning: Keasaman Rempah',
            content: `
                <p><strong>Ikan Kuah Kuning</strong> adalah hidangan wajib saat menyantap Papeda. Kuahnya kaya akan kunyit, jahe, bawang merah, dan terutama, asam belimbing wuluh atau asam jawa yang memberikan rasa asam segar yang khas.</p>
                <p><strong>Tips:</strong> Paling nikmat disajikan panas dengan taburan daun kemangi segar.</p>
            `,
            imageURL: 'ikan.jpg' 
        },
        'papeda': {
            title: 'Papeda: Makanan Pokok Sagu',
            content: `
                <p><strong>Papeda</strong> adalah bubur sagu yang lengket, bening, dan tidak berasa. Makanan ini dimakan dengan cara diseruput (ditelan langsung) bersama lauk berkuah. Sagu adalah sumber karbohidrat utama yang diperoleh dari pohon sagu.</p>
                <p><strong>Cara Menyantap:</strong> Gunakan dua garpu atau sumpit untuk menggulung Papeda sebelum diseruput.</p>
            `,
            imageURL: 'papeda.jpg' 
        },
        'bubur-sagu': {
            title: 'Bubur Sagu (Sinole): Dessert Tradisional',
            content: `
                <p><strong>Sinole</strong> atau Bubur Sagu adalah makanan penutup yang membuktikan fleksibilitas sagu. Sagu dimasak dengan gula merah (gula aren) dan parutan kelapa, menghasilkan rasa manis gurih yang khas dan mengenyangkan.</p>
                <p><strong>Varian:</strong> Ada banyak varian makanan ringan dari sagu, termasuk sagu lempeng.</p>
            `,
            imageURL: 'bubur.jpg' 
        },
        'video-tari': {
            title: 'Video Cuplikan Tarian Tradisional',
            content: `
                <div style="position: relative; padding-bottom: 56.25%; height: 0; overflow: hidden; max-width: 100%;">
                    <iframe style="position: absolute; top: 0; left: 0; width: 100%; height: 100%;" src="https://www.youtube.com/embed/dDLsSW0sU2I" 
                        title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen>
                    </iframe>
                </div>
                <p style="margin-top: 15px;">Video ini menampilkan gabungan tarian Katreji dan Lenso dalam salah satu festival budaya di Ambon.</p>
            `,
            imageURL: '' 
        }
    };

    // ===========================================
    // 3. EVENT LISTENER UNTUK SEMUA FEATURE-CARD
    // ===========================================

    const featureCards = document.querySelectorAll('.feature-card');

    featureCards.forEach(card => {
        card.addEventListener('click', function() {
            const featureKey = this.getAttribute('data-feature');
            const data = featureData[featureKey];

            if (data) {
                showModal(data.title, data.content, data.imageURL);
            }
        });
    });
    
    // Menargetkan tombol video khusus
    const videoModalOpenBtn = document.querySelector('.js-video-modal-open');
    if (videoModalOpenBtn) {
        videoModalOpenBtn.addEventListener('click', function() {
            const data = featureData['video-tari'];
            if (data) {
                showModal(data.title, data.content, data.imageURL);
            }
        });
    }

    // ===========================================
    // 4. FUNGSI KUIS BAHASA
    // ===========================================
    const kuisBahasaBtn = document.querySelector('.js-bahasa-kuis');
    if (kuisBahasaBtn) {
        kuisBahasaBtn.addEventListener('click', () => {
            modalBody.innerHTML = `
                <h4 style="color: var(--primary-color); text-align: center;">Kuis Katong Pung Bahasa (Level Dasar)</h4>
                <div style="text-align: left;">
                    <p><strong>Soal 1:</strong> Apa arti kata 'Ale' dalam Bahasa Melayu Ambon?</p>
                    <input type="radio" name="jawaban" value="saya"> Saya<br>
                    <input type="radio" name="jawaban" value="kamu"> Kamu<br>
                    <input type="radio" name="jawaban" value="dia"> Dia<br>
                    <button onclick="checkKuis()" class="btn-primary" style="margin-top: 20px;">Cek Jawaban</button>
                    <p id="hasil-kuis" style="margin-top: 15px; font-weight: bold;"></p>
                </div>
            `;
            modal.style.display = "block";
        });
    }

    // Fungsi cek jawaban kuis (ditempatkan di window agar bisa diakses dari onclick di HTML)
    window.checkKuis = function() {
        const jawaban = document.querySelector('input[name="jawaban"]:checked');
        const hasil = document.getElementById('hasil-kuis');

        if (jawaban && jawaban.value === 'kamu') {
            hasil.textContent = 'Betul sekali! "Ale" berarti kamu/Anda. Katong samua bangga!';
            hasil.style.color = '#2E7D32'; 
        } else if (jawaban) {
            hasil.textContent = 'Salah. Coba lagi. "Ale" berarti kamu/Anda.';
            hasil.style.color = 'red';
        } else {
            hasil.textContent = 'Pilih salah satu jawaban dulu.';
            hasil.style.color = '#FFC107';
        }
    }


    // ===========================================
    // 5. VALIDASI FORM RELAWAN
    // ===========================================
    const formRelawan = document.getElementById('form-relawan');

    if (formRelawan) {
        formRelawan.addEventListener('submit', function(e) {
            e.preventDefault(); 
            const emailInput = this.querySelector('input[type="email"]').value;

            if (emailInput && emailInput.includes('@')) {
                alert(`Terima kasih, ${emailInput}! Anda telah terdaftar sebagai Relawan Digital. Katong sambut baik!`);
                this.reset();
            } else {
                alert('Mohon masukkan alamat email yang valid.');
            }
        });
    }
});