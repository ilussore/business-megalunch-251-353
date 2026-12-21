const historyTable = document.querySelector('.history');
const notice = document.querySelector('#orders-status');
const dialog = document.querySelector('#order-dialog');
const modalForm = document.querySelector('#modal-form');
const modalError = document.querySelector('#modal-error');
const orderLabels = {
    soup_id: 'Суп', main_course_id: 'Главное блюдо', salad_id: 'Салат или стартер',
    drink_id: 'Напиток', dessert_id: 'Десерт'
};
let orders = [];
let currentOrder;
let saving = false;

function dateText(value) {
    return new Date(value).toLocaleString('ru-RU', {
        timeZone: 'Europe/Moscow', day: '2-digit', month: '2-digit',
        year: 'numeric', hour: '2-digit', minute: '2-digit'
    }).replace(',', '');
}

function timeText(order) {
    return order.delivery_type === 'by_time' ? order.delivery_time.slice(0, 5) :
        'Как можно скорее (с 7:00 до 23:00)';
}

// Имена и цены получаем из того же каталога, что и на странице меню.
function orderItems(order) {
    const items = [];
    for (const [field, label] of Object.entries(orderLabels)) {
        if (order[field]) {
            const dish = dishes.find(item => item.id === Number(order[field]));
            items.push({ label, name: dish?.name || 'Блюдо недоступно', price: dish?.price });
        }
    }
    return items;
}

function priceText(items) {
    if (items.some(item => !Number.isFinite(item.price))) {
        return 'Нет данных';
    }
    return items.reduce((sum, item) => sum + item.price, 0) + ' ₽';
}

function showStatus(text) {
    notice.textContent = text;
    notice.hidden = !text;
}

function renderOrders() {
    const body = historyTable.tBodies[0];
    const headings = historyTable.querySelectorAll('th');
    body.replaceChildren();
    historyTable.hidden = !orders.length;
    document.querySelector('#no-orders').hidden = orders.length !== 0;

    orders.sort((a, b) => new Date(b.created_at) - new Date(a.created_at) || b.id - a.id);
    orders.forEach((order, index) => {
        const items = orderItems(order);
        const row = body.insertRow();
        const values = [index + 1, dateText(order.created_at),
            items.map(item => item.name).join(', '), priceText(items), timeText(order)];
        values.forEach((value, column) => {
            const cell = row.insertCell();
            cell.dataset.title = headings[column].textContent;
            cell.textContent = value;
        });

        const actions = row.insertCell();
        actions.dataset.title = 'Действия';
        actions.append(document.querySelector('#actions').content.cloneNode(true));
        actions.querySelectorAll('button').forEach(button => {
            button.addEventListener('click', () => openDialog(order, button.dataset.action));
        });
    });
}

async function loadOrders() {
    historyTable.hidden = true;
    document.querySelector('#no-orders').hidden = true;
    const keyForm = document.querySelector('#key-form');
    keyForm.inert = true;
    showStatus('Загружаем заказы…');
    try {
        orders = await requestOrders('GET');
        renderOrders();
        showStatus('');
    } catch (error) {
        showStatus(error.message);
    } finally {
        keyForm.inert = false;
    }
}

function addRow(list, label, value) {
    const term = document.createElement('dt');
    const description = document.createElement('dd');
    term.textContent = label;
    description.textContent = value;
    list.append(term, description);
}

function showInfo(order, editing) {
    document.querySelector('#order-date').textContent = dateText(order.created_at);
    const recipient = document.querySelector('#recipient');
    recipient.hidden = editing;
    document.querySelector('#edit-fields').hidden = !editing;
    if (editing) {
        const inputs = modalForm.elements;
        for (const name of ['full_name', 'delivery_address', 'phone', 'email', 'comment', 'delivery_type']) {
            inputs[name].value = order[name] || '';
        }
        inputs.delivery_time.value = order.delivery_time?.slice(0, 5) || '';
        syncTime(modalForm);
    } else {
        recipient.replaceChildren();
        addRow(recipient, 'Имя получателя', order.full_name);
        addRow(recipient, 'Адрес доставки', order.delivery_address);
        addRow(recipient, 'Время доставки', timeText(order));
        addRow(recipient, 'Телефон', order.phone);
        addRow(recipient, 'Email', order.email);
        addRow(recipient, 'Комментарий', order.comment || 'Нет комментария');
    }
    const list = document.querySelector('#order-items');
    list.replaceChildren();
    const items = orderItems(order);
    items.forEach(item => {
        const price = item.price === undefined ? '' : ' (' + item.price + ' ₽)';
        addRow(list, item.label, item.name + price);
    });
    document.querySelector('#order-price').textContent = 'Стоимость заказа ' + priceText(items);
}

function openDialog(order, action) {
    currentOrder = order;
    dialog.dataset.action = action;
    const titles = {view: 'Просмотр заказа', edit: 'Редактирование заказа', delete: 'Удаление заказа'};
    const labels = {view: 'Ок', edit: 'Сохранить', delete: 'Да'};
    document.querySelector('#modal-title').textContent = titles[action];
    document.querySelector('#confirm').textContent = labels[action];
    document.querySelector('#cancel').hidden = action === 'view';
    document.querySelector('#order-info').hidden = action === 'delete';
    document.querySelector('#confirm-delete').hidden = action !== 'delete';
    modalError.hidden = true;
    if (action !== 'delete') {
        showInfo(order, action === 'edit');
    }
    dialog.showModal();
    dialog.scrollTop = 0;
}

async function confirmAction(event) {
    event.preventDefault();
    const action = dialog.dataset.action;
    if (action === 'view') {
        dialog.close();
        return;
    }
    const editing = action === 'edit';
    const fields = editing ? deliveryFields(modalForm) : null;
    if (saving || (editing && !fields)) {
        return;
    }
    saving = true;
    modalError.hidden = true;
    dialog.querySelectorAll('button').forEach(button => button.disabled = true);
    try {
        if (editing) {
            const result = await requestOrders('PUT', currentOrder.id, fields);
            Object.assign(currentOrder, fields, result);
        } else {
            await requestOrders('DELETE', currentOrder.id);
            orders = orders.filter(order => order.id !== currentOrder.id);
        }
        dialog.close();
        renderOrders();
        showStatus(editing ? 'Заказ успешно изменён.' : 'Заказ успешно удалён.');
    } catch (error) {
        modalError.textContent = error.message;
        modalError.hidden = false;
        modalError.scrollIntoView({block: 'center'});
    } finally {
        saving = false;
        dialog.querySelectorAll('button').forEach(button => button.disabled = false);
    }
}

async function startHistory() {
    if (!await loadDishes()) {
        return;
    }
    setupKey(loadOrders);
    setupDelivery(modalForm);
    dialog.querySelector('.close').addEventListener('click', () => dialog.close());
    document.querySelector('#cancel').addEventListener('click', () => dialog.close());
    dialog.addEventListener('cancel', event => {
        if (saving) {
            event.preventDefault();
        }
    });
    modalForm.addEventListener('submit', confirmAction);
    window.addEventListener('pageshow', event => {
        if (event.persisted) {
            loadOrders();
        }
    });
    await loadOrders();
}

startHistory();
