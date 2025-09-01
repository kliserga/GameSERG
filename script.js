// Объявляем глобальные переменные, чтобы они были доступны во всех функциях
let randomNumber;
let attempts;
let gamesPlayed = 0;
let gamesWon = 0;
let totalPoints = 0;
const maxAttempts = 10;

// Находим элементы на странице по их ID и сохраняем в переменные
const guessInput = document.getElementById('guess-input');
const guessButton = document.getElementById('guess-button');
const playAgainButton = document.getElementById('play-again-button');
const messageArea = document.getElementById('message-area');
const gamesPlayedSpan = document.getElementById('games-played');
const gamesWonSpan = document.getElementById('games-won');
const totalPointsSpan = document.getElementById('total-points');

// Запускаем игру при загрузке страницы
window.onload = startGame;

// Функция начала игры
function startGame() {
    // Загадываем новое случайное число
    randomNumber = Math.floor(Math.random() * 100) + 1;
    attempts = 0; // Сбрасываем счетчик попыток для новой игры

    // Очищаем поле ввода и сообщения
    guessInput.value = '';
    messageArea.textContent = 'Я загадал число от 1 до 100. Попробуй угадать его!';
    messageArea.style.color = '#333';

    // Прячем кнопку "Сыграть еще раз" и показываем поле ввода и кнопку "Проверить"
    playAgainButton.style.display = 'none';
    guessInput.disabled = false;
    guessButton.disabled = false;

    // Обновляем статистику на странице
    updateStats();
}

// Функция обработки попытки угадать
function handleGuess() {
    // Получаем значение из поля ввода и преобразуем его в число
    const userGuess = Number(guessInput.value);

    // Проверяем, что введено корректное число от 1 до 100
    if (isNaN(userGuess) || userGuess < 1 || userGuess > 100) {
        messageArea.textContent = 'Пожалуйста, введите число от 1 до 100!';
        messageArea.style.color = 'red';
        return; // Прерываем выполнение функции
    }

    // Увеличиваем счетчик попыток
    attempts++;

    // Проверяем guess
    if (userGuess === randomNumber) {
        // Победа!
        gamesPlayed++;
        gamesWon++;
        const pointsEarned = calculatePoints(attempts);
        totalPoints += pointsEarned;

        messageArea.innerHTML = `
            <span style="color: green; font-size: 1.2em;">🎉 Поздравляю! Вы угадали число ${randomNumber}!</span>
            <br>Вы использовали ${attempts} попыток.
            <br>Вы заработали <strong>${pointsEarned}</strong> баллов!
        `;
        endGame();
    } else if (attempts >= maxAttempts) {
        // Проигрыш - закончились попытки
        gamesPlayed++;
        messageArea.innerHTML = `
            <span style="color: red;">😢 Вы исчерпали все ${maxAttempts} попыток!</span>
            <br>Загаданное число было: <strong>${randomNumber}</strong>
        `;
        endGame();
    } else {
        // Даем подсказку и очищаем поле ввода для следующей попытки
        if (userGuess < randomNumber) {
            messageArea.textContent = 'Слишком низкое число. Попробуйте еще раз.';
            messageArea.style.color = 'blue';
        } else {
            messageArea.textContent = 'Слишком высокое число. Попробуйте еще раз.';
            messageArea.style.color = 'orange';
        }
        guessInput.value = ''; // Очищаем поле ввода
        guessInput.focus(); // Возвращаем курсор в поле ввода
    }

    // Обновляем статистику на странице после каждой попытки
    updateStats();
}

// Функция завершения игры
function endGame() {
    // Блокируем поле ввода и кнопку "Проверить"
    guessInput.disabled = true;
    guessButton.disabled = true;

    // Показываем кнопку "Сыграть еще раз"
    playAgainButton.style.display = 'block';
}

// Функция обновления статистики на странице
function updateStats() {
    gamesPlayedSpan.textContent = gamesPlayed;
    gamesWonSpan.textContent = gamesWon;
    totalPointsSpan.textContent = totalPoints;
}

// Функция расчета очков (остается без изменений)
function calculatePoints(attemptsUsed) {
    switch (attemptsUsed) {
        case 1: return 10;
        case 2: return 9;
        case 3: return 8;
        case 4: return 7;
        case 5: return 6;
        case 6: return 5;
        case 7: return 4;
        case 8: return 3;
        case 9: return 2;
        case 10: return 1;
        default: return 0;
    }
}

// Добавляем "слушатели" событий

// 1. Слушаем клик по кнопке "Проверить!"
guessButton.addEventListener('click', handleGuess);

// 2. Слушаем нажатие клавиши Enter в поле ввода
guessInput.addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
        handleGuess();
    }
});

// 3. Слушаем клик по кнопке "Сыграть еще раз!"
playAgainButton.addEventListener('click', startGame);