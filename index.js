const DEFAULT_TASKS = [
	"Сделать проектную работу",
	"Полить цветы",
	"Пройти туториал по Реакту",
	"Сделать фронт для своего проекта",
	"Прогуляться по улице в солнечный день",
	"Помыть посуду",
];

const STORAGE_KEY = "tasks";

const listElement = document.querySelector(".to-do__list");
const formElement = document.querySelector(".to-do__form");
const inputElement = document.querySelector(".to-do__input");
const templateElement = document.getElementById("to-do__item-template");

function loadTasks() {
	const savedTasks = localStorage.getItem(STORAGE_KEY);
	if (savedTasks !== null) {
		return JSON.parse(savedTasks);
	}
	return DEFAULT_TASKS.slice();
}

function saveTasks(tasks) {
	localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

function getTasksFromDOM() {
	const itemsNamesElements = listElement.querySelectorAll(".to-do__item-text");
	const tasks = [];
	itemsNamesElements.forEach((element) => {
		tasks.push(element.textContent);
	});
	return tasks;
}

function createItem(item) {
	const clone = templateElement.content.querySelector(".to-do__item").cloneNode(true);
	const textElement = clone.querySelector(".to-do__item-text");
	const editButton = clone.querySelector(".to-do__item-button_type_edit");
	const duplicateButton = clone.querySelector(".to-do__item-button_type_duplicate");
	const deleteButton = clone.querySelector(".to-do__item-button_type_delete");

	textElement.textContent = item;

	deleteButton.addEventListener("click", () => {
		clone.remove();
		saveTasks(getTasksFromDOM());
	});

	duplicateButton.addEventListener("click", () => {
		const itemName = textElement.textContent;
		const newItem = createItem(itemName);
		listElement.prepend(newItem);
		saveTasks(getTasksFromDOM());
	});

	editButton.addEventListener("click", () => {
		textElement.setAttribute("contenteditable", "true");
		textElement.focus();
	});

	textElement.addEventListener("blur", () => {
		textElement.setAttribute("contenteditable", "false");
		saveTasks(getTasksFromDOM());
	});

	return clone;
}

formElement.addEventListener("submit", (event) => {
	event.preventDefault();
	const item = inputElement.value.trim();
	if (!item) {
		return;
	}
	const newItem = createItem(item);
	listElement.prepend(newItem);
	saveTasks(getTasksFromDOM());
	inputElement.value = "";
});

loadTasks().forEach((item) => {
	listElement.append(createItem(item));
});