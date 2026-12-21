const colors = ['#ff8906', '#e53170', '#00f5d4', '#ffd6e5', '#fffffe'];

document.addEventListener('click', (e) => {
  // Jangan munculkan efek kalau yang diklik adalah tombol, link, atau swatch warna
  if (e.target.closest('a, button, .swatch')) return;

  const particleCount = 10; // Jumlah kotak pixel yang memercik

  for (let i = 0; i < particleCount; i++) {
    const pixel = document.createElement('span');
    pixel.classList.add('click-pixel');

    // Posisi awal di titik klik kursor
    pixel.style.left = `${e.clientX}px`;
    pixel.style.top = `${e.clientY}px`;

    // Pilih warna acak dari palet
    pixel.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];

    // Arah dan jarak lontaran acak
    const angle = (Math.PI * 2 * i) / particleCount + (Math.random() - 0.5) * 0.5;
    const distance = 35 + Math.random() * 45;
    const dx = Math.cos(angle) * distance;
    const dy = Math.sin(angle) * distance;

    pixel.style.setProperty('--dx', `${dx}px`);
    pixel.style.setProperty('--dy', `${dy}px`);

    document.body.appendChild(pixel);

    // Hapus elemen setelah animasi selesai agar HTML tetap ringan
    setTimeout(() => {
      pixel.remove();
    }, 650);
  }
});