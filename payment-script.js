// VIP Diosss TL — Payment Page Script
// Handles form validation, file preview, and submission

document.addEventListener('DOMContentLoaded', () => {

  // ----------------------------------------
  // GET PAKET FROM URL PARAMETER
  // ----------------------------------------
  const urlParams = new URLSearchParams(window.location.search);
  const paketParam = urlParams.get('paket');
  
  const paketInput = document.getElementById('paket');
  if (paketParam && paketInput) {
    paketInput.value = paketParam;
  }

  // ----------------------------------------
  // FILE UPLOAD PREVIEW
  // ----------------------------------------
  const fileInput = document.getElementById('bukti');
  const filePreview = document.getElementById('filePreview');

  if (fileInput && filePreview) {
    fileInput.addEventListener('change', (e) => {
      const file = e.target.files[0];
      
      if (file) {
        // Validate file type
        const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif'];
        if (!validTypes.includes(file.type)) {
          alert('⚠️ Format file tidak valid! Gunakan JPG, PNG, atau GIF.');
          fileInput.value = '';
          return;
        }

        // Validate file size (max 5MB)
        const maxSize = 5 * 1024 * 1024;
        if (file.size > maxSize) {
          alert('⚠️ Ukuran file terlalu besar! Maksimal 5MB.');
          fileInput.value = '';
          return;
        }

        // Show preview
        const reader = new FileReader();
        reader.onload = (e) => {
          filePreview.innerHTML = `
            <img src="${e.target.result}" alt="Preview bukti transfer">
          `;
          filePreview.classList.add('active');
        };
        reader.readAsDataURL(file);
      } else {
        filePreview.classList.remove('active');
        filePreview.innerHTML = '';
      }
    });
  }

  // ----------------------------------------
  // FORM SUBMISSION
  // ----------------------------------------
  const paymentForm = document.getElementById('paymentForm');
  const paymentSuccess = document.querySelector('.payment__success');
  const paymentGrid = document.querySelector('.payment__grid');

  if (paymentForm) {
    paymentForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      // Get form data
      const formData = new FormData(paymentForm);
      const data = {
        paket: formData.get('paket'),
        email: formData.get('email'),
        telepon: formData.get('telepon'),
        telegramId: formData.get('telegramId'),
        bukti: formData.get('bukti')
      };

      // Validate required field (bukti transfer)
      if (!data.bukti || !data.bukti.size) {
        alert('⚠️ Upload bukti transfer terlebih dahulu!');
        return;
      }

      // Prepare message for admin
      let message = `🎉 *Pembayaran Baru - VIP Diosss TL*\n\n`;
      message += `📦 Paket: *${data.paket}*\n`;
      message += `💰 Harga: Rp15.000\n\n`;
      
      if (data.email) {
        message += `📧 Email: ${data.email}\n`;
      }
      if (data.telepon) {
        message += `📱 WhatsApp: ${data.telepon}\n`;
      }
      if (data.telegramId) {
        message += `✈️ Telegram: ${data.telegramId}\n`;
      }
      
      message += `\n✅ Bukti transfer sudah diupload`;
      message += `\n\n_Mohon diproses, terima kasih!_`;

      // Show success message
      if (paymentGrid) {
        paymentGrid.style.display = 'none';
      }
      
      if (paymentSuccess) {
        paymentSuccess.classList.add('active');
        
        // Auto redirect to Telegram after 2 seconds
        setTimeout(() => {
          const adminTelegram = 'https://t.me/nnndioss';
          const encodedMessage = encodeURIComponent(message);
          window.location.href = `${adminTelegram}?text=${encodedMessage}`;
        }, 2000);
      }

      // Optional: Send to email (if you have backend)
      // You can implement fetch() to your backend API here
      // Example:
      /*
      try {
        const response = await fetch('/api/payment', {
          method: 'POST',
          body: formData
        });
        
        if (response.ok) {
          // Show success
        }
      } catch (error) {
        console.error('Error:', error);
        alert('⚠️ Terjadi kesalahan. Silakan hubungi admin langsung.');
      }
      */

      console.log('Payment data:', data);
      console.log('Message for admin:', message);
    });
  }

  // ----------------------------------------
  // CONSOLE LOG
  // ----------------------------------------
  console.log('💳 Payment page loaded successfully!');

});