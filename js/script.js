const list = [
  {
    id: 1,
    text: 'Esse é um exemplo',
    checked: false,
  },
];

//funcao de contador de lista
const updateTodoCount = () => {
  const todoButton = document.getElementById('btn-contador');
  const todoCount = list.reduce((count) => count + 1, 0);
  todoButton.textContent = `Total: ${todoCount}`;
};

const updateCompletedCount = () => {
  const completedBtn = document.getElementById('btn-contador-completo');
  const completedCount = list.filter((item) => item.checked).length;
  completedBtn.textContent = `Concluidos: ${completedCount}`;
};

const containerList = document.getElementById('todo');
//função para renderizar os itens
const renderList = (tasksToRender) => {
  containerList.innerHTML = '';

  let isEmpty = true;
  tasksToRender.forEach(() => {
    isEmpty = false;
  });

  if (isEmpty) {
    containerList.innerHTML =
      '<li class="text-center text-white">Nenhuma tarefa adicionada.</li>';
    updateTodoCount();
    updateCompletedCount();
    return;
  }

  const liElements = tasksToRender.map((item) => {
    const li = document.createElement('li');
    const bgContainer = item.id % 2 === 0 ? 'text-bg-dark' : 'bg-secondary';
    li.className = `my-3 d-flex gap-3 align-items-center justify-content-between p-3 border-2 ${bgContainer} rounded ${
      item.checked ? ' opacity-75' : ''
    }`;

    li.innerHTML = `
    <div class="d-flex gap-2 align-items-center">
      <input type="checkbox"
          id="form-check-${item.id}"
          class="form-check-input mb-1"
          ${item.checked ? 'checked' : ''}
          onclick="itemChecked(${item.id})">

      <p id="paragraph-text-${item.id}" 
      class="text-break ${
        item.checked ? ' text-decoration-line-through' : ''
      }">${item.text}
      </p>
    </div>
    <div>
        <button type="button" class="btn px-1" onclick="editList(${item.id})">
          <i data-lucide="pencil" class="icon icon-pencil"></i>
        </button>
        <button type="button" class="btn px-1" onclick="deleteList(${item.id})">
          <i data-lucide="trash" class="icon icon-trash"></i>
        </button>
    </div>
    `;
    return li; // Retorna o elemento <li> criado
  });

  // O forEach adiciona cada <li> ao container
  liElements.forEach((li) => {
    containerList.appendChild(li);
  });

  lucide.createIcons();
  updateTodoCount();
  updateCompletedCount();
};

// Função para mostrar todas as tarefas
const showAllTasks = () => renderList(list);

// Função para mostrar apenas as tarefas concluídas (checked: true)
const showCompletedTasks = () =>
  renderList(list.filter((item) => item.checked));

// Função para mostrar apenas as tarefas pendentes (checked: false)
const showPendingTasks = () => renderList(list.filter((item) => !item.checked));

//função para adicionar um item na lista
const addItemList = (e) => {
  e.preventDefault();
  const id = list.length ? list[list.length - 1].id + 1 : 1;
  const text = document.getElementById('input-text').value;

  list.push({ id, text, checked: false });
  showAllTasks();
  document.getElementById('form-list').reset();
};

document.getElementById('form-list').addEventListener('submit', addItemList);

//função para editar um item da lista
const editList = (id) => {
  const listIndex = list.findIndex((item) => item.id === id);

  if (listIndex > -1) {
    const item = list[listIndex];
    document.getElementById('input-text').value = item.text;

    document
      .getElementById('form-list')
      .removeEventListener('submit', addItemList);

    const updateItemList = (e) => {
      e.preventDefault();
      list[listIndex].text = document.getElementById('input-text').value;
      showAllTasks();
      document.getElementById('form-list').reset();
      document
        .getElementById('form-list')
        .removeEventListener('submit', updateItemList);
      document
        .getElementById('form-list')
        .addEventListener('submit', addItemList);
    };
    document
      .getElementById('form-list')
      .addEventListener('submit', updateItemList);
  }
};

//função para deleter um item da lista
const deleteList = (id) => {
  const index = list.findIndex((item) => item.id === id);
  if (index > -1) {
    list.splice(index, 1);
    showAllTasks();
  }
};

//renderize a lista ao abrir o link pela primeira vez
showAllTasks();

function fetchimage() {
  const bodyDom = document.body;
  const width = 1920;
  const height = 1080;
  const fetchImageUrl = `https://picsum.photos/${width}/${height}?r=${Math.random()}/grayscale`;

  const img = new Image();
  img.src = fetchImageUrl;

  img.onload = () => {
    bodyDom.style.backgroundImage = `linear-gradient(rgba(0, 0, 0, 0.85)), url(${fetchImageUrl})`;
  };
}

setInterval(fetchimage, 10000);

//funcao para tirar destaque caso o item for concluido, ela é ativada ao preencher o checkbox
const itemChecked = (id) => {
  const item = list.findIndex((item) => id === item.id);
  const inputCheck = document.getElementById(`form-check-${id}`);

  if (item > -1) {
    list[item].checked = inputCheck.checked;
    const paragraphText = document.getElementById(`paragraph-text-${id}`);
    const container = inputCheck.closest('li');
    if (inputCheck.checked) {
      container.classList.add('opacity-75');
      paragraphText.classList.add('text-decoration-line-through');
    } else {
      container.classList.remove('opacity-75');
      paragraphText.classList.remove('text-decoration-line-through');
    }
    updateCompletedCount();
  }
};
