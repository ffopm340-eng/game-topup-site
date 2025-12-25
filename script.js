document.getElementById('topup-form').addEventListener('submit', function(e) {
    e.preventDefault();
    const game = document.getElementById('game').value;
    const amount = document.getElementById('amount').value;
    // Integrasi API pembayaran (ganti dengan API key Anda)
    fetch('https://api.midtrans.com/v2/charge', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': 'Basic ' + btoa('your-server-key:') },
        body: JSON.stringify({
            payment_type: 'bank_transfer',
            transaction_details: { order_id: 'order-' + Date.now(), gross_amount: amount },
            item_details: [{ name: game + ' Top Up', price: amount, quantity: 1 }]
        })
    }).then(res => res.json()).then(data => {
        alert('Link pembayaran: ' + data.redirect_url);
    });
});
