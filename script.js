document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('qr-form');
    const dataInput = document.getElementById('data-input');
    const ecLevel = document.getElementById('ec-level');
    const generateBtn = document.getElementById('generate-btn');
    const btnText = form.querySelector('.btn-text');
    const spinner = form.querySelector('.spinner');
    const qrContainer = document.getElementById('qr-container');
    const qrResult = document.getElementById('qr-result');
    const placeholderText = document.querySelector('.placeholder-text');
    const actionButtons = document.getElementById('action-buttons');
    const downloadBtn = document.getElementById('download-btn');
    const scaleInput = document.getElementById('scale-input');
    const logoInput = document.getElementById('logo-input');

    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        const data = dataInput.value.trim();
        if (!data) return;

        // UI Loading State
        generateBtn.disabled = true;
        btnText.classList.add('hidden');
        spinner.classList.remove('hidden');

        try {
            let errorCorrection = ecLevel.value;
            let scale = parseInt(scaleInput.value, 10);
            const hasLogo = logoInput && logoInput.files && logoInput.files[0];

            // Force High Error Correction if a logo is used
            if (hasLogo) {
                errorCorrection = 'H';
            }

            // Create an invisible canvas to draw the QR code
            const canvas = document.createElement('canvas');

            // Generate QR Code on the canvas
            await QRCode.toCanvas(canvas, data, {
                errorCorrectionLevel: errorCorrection,
                margin: 2,
                scale: scale, // size multiplier
                color: {
                    dark: '#000000',
                    light: '#ffffff'
                }
            });

            // If a logo is provided, draw it over the QR code
            if (hasLogo) {
                const ctx = canvas.getContext('2d');
                const p = new Promise((resolve, reject) => {
                    const reader = new FileReader();
                    reader.onload = (event) => {
                        const img = new Image();
                        img.onload = () => {
                            // Calculate logo size (roughly 25% of the QR code to ensure readability)
                            const logoSize = canvas.width * 0.25;
                            const x = (canvas.width - logoSize) / 2;
                            const y = (canvas.height - logoSize) / 2;

                            // Draw a small white background square behind the logo to ensure contrast
                            ctx.fillStyle = '#ffffff';
                            ctx.fillRect(x - 2, y - 2, logoSize + 4, logoSize + 4);

                            // Draw the logo image
                            ctx.drawImage(img, x, y, logoSize, logoSize);
                            resolve();
                        };
                        img.onerror = reject;
                        img.src = event.target.result;
                    };
                    reader.onerror = reject;
                    reader.readAsDataURL(logoInput.files[0]);
                });
                await p;
            }

            // Extract the result as a PNG data URL
            const imageUrl = canvas.toDataURL("image/png");

            // Display QR Code
            qrResult.src = imageUrl;

            // Wait for image to load before showing it
            qrResult.onload = () => {
                qrResult.classList.remove('hidden');
                qrContainer.classList.remove('empty');
                if (placeholderText) placeholderText.style.display = 'none';
                actionButtons.classList.remove('hidden');

                // Set download link
                downloadBtn.href = imageUrl;

                // Reset UI State
            };

        } catch (error) {
            console.error('Error:', error);
            alert('Error generating QR code: ' + error.message);
        } finally {
            // Reset UI State
            generateBtn.disabled = false;
            btnText.classList.remove('hidden');
            spinner.classList.add('hidden');
        }
    });

    // Automatically set EC Level to H if user adds a logo
    if (logoInput) {
        logoInput.addEventListener('change', () => {
            if (logoInput.files && logoInput.files.length > 0) {
                ecLevel.value = 'H';
            }
        });
    }
});
