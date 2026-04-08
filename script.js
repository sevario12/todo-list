document.addEventListener('DOMContentLoaded', () => {
    const taskInput = document.getElementById('taskInput');
    const addBtn = document.getElementById('addBtn');
    const taskList = document.getElementById('taskList');

    // Загружаем задачи из localStorage
    function loadTasks() {
        const tasks = JSON.parse(localStorage.getItem('tasks') || '[]');
        tasks.forEach(taskText => {
            createTaskElement(taskText);
        });
    }

    // Создаём DOM-элемент задачи
    function createTaskElement(taskText) {
        const li = document.createElement('li');
        li.innerHTML = `
            <span>${escapeHtml(taskText)}</span>
            <button class="delete-btn">✖ Удалить</button>
        `;
        li.querySelector('.delete-btn').addEventListener('click', () => {
            li.remove();
            saveTasks();
        });
        taskList.appendChild(li);
        return li;
    }

    // Сохраняем все задачи в localStorage
    function saveTasks() {
        const tasks = [];
        document.querySelectorAll('#taskList li span').forEach(span => {
            tasks.push(span.innerText);
        });
        localStorage.setItem('tasks', JSON.stringify(tasks));
    }

    // Добавление новой задачи
    function addTask() {
        const taskText = taskInput.value.trim();
        if (taskText === '') {
            alert('Введите задачу!');
            return;
        }
        createTaskElement(taskText);
        saveTasks();
        taskInput.value = '';
    }

    function escapeHtml(str) {
        return str.replace(/[&<>]/g, function(m) {
            if (m === '&') return '&amp;';
            if (m === '<') return '&lt;';
            if (m === '>') return '&gt;';
            return m;
        });
    }

    addBtn.addEventListener('click', addTask);
    taskInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') addTask();
    });

    loadTasks(); // загружаем сохранённые задачи при старте
});