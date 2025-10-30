document.addEventListener('DOMContentLoaded', () => {
    // 1. Fungsi Like
    const likeButton = document.getElementById('like-button');
    const likeCountSpan = document.getElementById('like-count');
    let likeCount = parseInt(localStorage.getItem('meprofarmLikes')) || 0; // Mengambil dari local storage
    likeCountSpan.textContent = likeCount;

    likeButton.addEventListener('click', () => {
        likeCount++;
        likeCountSpan.textContent = likeCount;
        localStorage.setItem('meprofarmLikes', likeCount);
        // Visual feedback
        likeButton.style.backgroundColor = '#00796b';
        setTimeout(() => {
            likeButton.style.backgroundColor = ''; // Kembali ke warna CSS
        }, 300);
    });

    // 2. Fungsi Komentar
    const commentForm = document.getElementById('comment-form');
    const commentsList = document.getElementById('comments-list');

    // Fungsi untuk menampilkan komentar
    const addCommentToDOM = (name, text) => {
        const commentEntry = document.createElement('div');
        commentEntry.classList.add('comment-entry');
        const timestamp = new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });

        commentEntry.innerHTML = `
            <p>
                <strong>${name}</strong> <span>(${timestamp}):</span><br>
                ${text}
            </p>
        `;
        // Tambahkan di paling atas
        commentsList.prepend(commentEntry);
    };

    // Load komentar awal dari Local Storage (simulasi persistence)
    let storedComments = JSON.parse(localStorage.getItem('meprofarmComments')) || [];
    storedComments.forEach(comment => addCommentToDOM(comment.name, comment.text));

    // Handler saat formulir dikirim
    commentForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const nameInput = document.getElementById('comment-name');
        const textInput = document.getElementById('comment-text');
        
        const name = nameInput.value.trim();
        const text = textInput.value.trim();

        if (name && text) {
            addCommentToDOM(name, text);
            
            // Simpan komentar baru ke Local Storage
            const newComment = { name, text };
            storedComments.unshift(newComment); // Tambahkan ke awal array
            localStorage.setItem('meprofarmComments', JSON.stringify(storedComments));

            // Bersihkan form dan sembunyikan
            nameInput.value = '';
            textInput.value = '';
            commentForm.classList.add('hidden');
        }
    });
});