document.addEventListener('DOMContentLoaded', () => {

    // 1. Счётчик кликов
    let count = 0;
    const btnCount = document.getElementById('btn-count');
    const counterDisplay = document.getElementById('counter');
    btnCount.addEventListener('click', () => {
        count++;
        counterDisplay.textContent = count;
    });

    // 2. Приветствие
    const btnGreet = document.getElementById('btn-greet');
    const nameInput = document.getElementById('name-input');
    btnGreet.addEventListener('click', () => {
        const name = nameInput.value;
        if (name) {
            console.log(`Привет, ${name}!`);
            alert(`Привет, ${name}!`); // Добавил алерт, чтобы на скрине было видно результат
        }
    });

    // 3. Переключатель темы
    const themeBtn = document.getElementById('theme-toggle');
    themeBtn.addEventListener('click', () => {
        // Переключаем класс или меняем стили напрямую через body.style
        if (document.body.style.backgroundColor === 'rgb(51, 51, 51)') {
            document.body.style.backgroundColor = 'white';
            document.body.style.color = 'black';
        } else {
            document.body.style.backgroundColor = '#333';
            document.body.style.color = 'white';
        }
    });

    // 4. Список дел
    const taskInput = document.getElementById('task-input');
    const addBtn = document.getElementById('add-task');
    const todoList = document.getElementById('todo-list');
    addBtn.addEventListener('click', () => {
        if (taskInput.value.trim() !== "") {
            const li = document.createElement('li'); // Создаем элемент
            li.textContent = taskInput.value;
            todoList.appendChild(li); // Добавляем в список
            taskInput.value = ""; // Очищаем поле
        }
    });

    // 5. Управление размером
    const box = document.getElementById('resize-box');
    const plusBtn = document.getElementById('plus');
    const minusBtn = document.getElementById('minus');
    let currentSize = 100;

    plusBtn.addEventListener('click', () => {
        currentSize += 10;
        box.style.width = currentSize + 'px';
        box.style.height = currentSize + 'px';
    });

    minusBtn.addEventListener('click', () => {
        if (currentSize > 10) { // Чтобы блок не исчез совсем
            currentSize -= 10;
            box.style.width = currentSize + 'px';
            box.style.height = currentSize + 'px';
        }
    });
});
