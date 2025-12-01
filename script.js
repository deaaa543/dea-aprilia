document.getElementById('contactBtn').addEventListener('click', () => {
    const popup = document.getElementById('contactPopup');
    popup.classList.add('show');
    popup.classList.remove('hidden');
});

document.getElementById('closePopup').addEventListener('click', () => {
    const popup = document.getElementById('contactPopup');
    popup.classList.remove('show');
    popup.classList.add('hidden');
});