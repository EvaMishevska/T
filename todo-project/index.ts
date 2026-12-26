
import type { Todo } from './types';

// Получаем HTML-элементы

const form = document.querySelector<HTMLFormElement>('.todo-form');
const input = document.querySelector<HTMLInputElement>('.todo-input');
const list = document.querySelector<HTMLUListElement>('.todo-list');

// Создаём массив задач

let todos: Todo[] = [];

// Функция отображения задач

function renderTodos(): void {
    if (!list) return;

    list.innerHTML = '';

    todos.forEach((todo) => {
        const li = document.createElement('li');
        const checkbox = document.createElement('input');
        const span = document.createElement('span');
        const deleteButton = document.createElement('button');

        // Checkbox

        checkbox.type = 'checkbox';
        checkbox.checked = todo.completed;

        checkbox.addEventListener('change', () => {
            todo.completed = checkbox.checked;

            renderTodos();
        });

        // Название задачи

        span.textContent = todo.title;

        // Выполненная задача

        if (todo.completed) {
            li.classList.add('completed');
        }

        // Кнопка удаления

        deleteButton.textContent = 'Удалить';
        deleteButton.classList.add('delete-button');

        deleteButton.addEventListener('click', () => {
            todos = todos.filter((item) => item.id !== todo.id);

            renderTodos();
        });

        // Добавляем элементы в список

        li.append(checkbox, span, deleteButton);
        list.append(li);
    });
}

// Функция добавления задачи

function addTodo(title: string): void {
    const newTodo: Todo = {
        id: Date.now(),
        title: title,
        completed: false
    };

    todos.push(newTodo);

    renderTodos();
}

// Обработка отправки формы

if (form && input) {
    form.addEventListener('submit', (event: SubmitEvent) => {
        event.preventDefault();

        const title = input.value.trim();

        if (title === '') return;

        addTodo(title);

        input.value = '';
    });
}
