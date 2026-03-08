let flashcards = JSON.parse(localStorage.getItem('flashcards')) || [
    { question: "What is the capital of France?", answer: "Paris" },
    { question: "What is 2 + 2?", answer: "4" },
    { question: "Who wrote Romeo and Juliet?", answer: "Shakespeare" }
];
let currentIndex = 0;

function updateCard() {
    document.getElementById('question').textContent = flashcards[currentIndex].question;
    document.getElementById('answer').textContent = flashcards[currentIndex].answer;
    document.getElementById('answer').style.display = 'none';
    localStorage.setItem('flashcards', JSON.stringify(flashcards));
}

document.getElementById('showAnswer').addEventListener('click', () => {
    document.getElementById('answer').style.display = 'block';
});

document.getElementById('next').addEventListener('click', () => {
    currentIndex = (currentIndex + 1) % flashcards.length;
    updateCard();
});

document.getElementById('previous').addEventListener('click', () => {
    currentIndex = (currentIndex - 1 + flashcards.length) % flashcards.length;
    updateCard();
});

document.getElementById('addCard').addEventListener('click', () => {
    const q = document.getElementById('newQuestion').value;
    const a = document.getElementById('newAnswer').value;
    if (q && a) {
        flashcards.push({ question: q, answer: a });
        document.getElementById('newQuestion').value = '';
        document.getElementById('newAnswer').value = '';
        updateCard();
    }
});

document.getElementById('editCard').addEventListener('click', () => {
    const q = document.getElementById('newQuestion').value;
    const a = document.getElementById('newAnswer').value;
    if (q && a) {
        flashcards[currentIndex] = { question: q, answer: a };
        updateCard();
    }
});

document.getElementById('deleteCard').addEventListener('click', () => {
    if (flashcards.length > 1) {
        flashcards.splice(currentIndex, 1);
        currentIndex = Math.max(0, currentIndex - 1);
        updateCard();
    }
});

updateCard();