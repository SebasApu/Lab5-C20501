// ============================================
// TO-DO APP (Puro DOM, sin arreglos)
// El DOM es la única fuente de datos
// ============================================

// ========== BÚSQUEDA EN EL DOM ==========
// Usamos querySelector (método moderno) en vez de getElement* (legacy)
const form = document.querySelector("#task-form");
const input = document.querySelector("#task-input");
const taskList = document.querySelector("#task-list");
const counter = document.querySelector("#counter");
const errorMessage = document.querySelector("#error-message");
const template = document.querySelector("#task-template");

// ========== FUNCIONES ==========

/**
 * Cuenta las tareas pendientes DESDE EL DOM
 * Usa querySelectorAll con selector :not() para elementos sin la clase "completed"
 */
const updateCounter = () => {
  // Buscamos en el DOM los .task-item que NO estén completados
  const pending = taskList.querySelectorAll(".task-item:not(.completed)");
  // .length es propiedad del NodeList (visto en clase de DOM)
  counter.textContent = pending.length;
};

/**
 * Muestra un mensaje de error temporal en el DOM
 */
const showError = (message) => {
  errorMessage.textContent = message;
  // Limpiar error después de 2.5 segundos
  setTimeout(() => {
    errorMessage.textContent = "";
  }, 2500);
};

/**
 * Crea el elemento HTML de una tarea usando la etiqueta <template>
 * (técnica vista en la presentación de DOM)
 */
const createTaskElement = (textoTarea) => {
  // Clonamos el contenido del template
  const html = template.content.cloneNode(true);

  // Buscamos los elementos dentro del clon
  const li = html.querySelector(".task-item");
  const checkbox = html.querySelector(".task-checkbox");
  const text = html.querySelector(".task-text");
  const btnDelete = html.querySelector(".btn-delete");

  // Seteamos el texto usando .textContent (preferido sobre innerHTML)
  text.textContent = textoTarea;

  // ===== EVENTOS =====

  // Evento: marcar como completada (actúa directo sobre el DOM con classList.toggle)
  checkbox.addEventListener("change", () => {
    li.classList.toggle("completed");
    updateCounter();
  });

  // Evento: eliminar tarea (actúa directo sobre el DOM con .remove())
  btnDelete.addEventListener("click", () => {
    li.remove();
    updateCounter();
  });

  return html;
};

/**
 * Agrega una nueva tarea directamente al DOM
 */
const addTask = (text) => {
  // Validación: no permitir vacío ni solo espacios
  // Usamos .trim() (método de String visto en clase)
  const cleanText = text.trim();

  if (cleanText === "") {
    showError("⚠️ No podés agregar una tarea vacía");
    return;
  }

  if (cleanText.length < 3) {
    showError("⚠️ La tarea debe tener al menos 3 caracteres");
    return;
  }

  // Creamos el elemento y lo agregamos al DOM con .append() (moderno)
  const element = createTaskElement(cleanText);
  taskList.append(element);

  // Actualizamos el contador leyendo el DOM
  updateCounter();

  // Limpiamos el input
  input.value = "";
  input.focus();
};

// ========== EVENTO PRINCIPAL: SUBMIT DEL FORMULARIO ==========
form.addEventListener("submit", (event) => {
  event.preventDefault(); // Evita recargar la página
  addTask(input.value);
});

// ========== INICIALIZACIÓN ==========
updateCounter();