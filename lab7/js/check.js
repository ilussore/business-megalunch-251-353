// Возвращает текст уведомления или пустую строку, если заказ подходит под комбо
function getNotificationText() {
    const soup = selectedDishes.soup;
    const main = selectedDishes.main;
    const salad = selectedDishes.salad;
    const drink = selectedDishes.drink;
    const dessert = selectedDishes.dessert;

    if (!soup && !main && !salad && !drink && !dessert) {
        return 'Ничего не выбрано. Выберите блюда для заказа';
    }
    if (soup && !main && !salad) {
        return 'Выберите главное блюдо/салат/стартер';
    }
    if (salad && !soup && !main) {
        return 'Выберите суп или главное блюдо';
    }
    if (!soup && !main && !salad) {
        return 'Выберите главное блюдо';
    }
    if (!drink) {
        return 'Выберите напиток';
    }
    return '';
}

// Создаёт уведомление поверх страницы
function showNotification(text) {
    const old = document.querySelector('.notification');
    if (old) {
        old.remove();
    }

    const notification = document.createElement('dialog');
    notification.classList.add('notification');

    const message = document.createElement('p');
    message.classList.add('notification__text');
    message.textContent = text;

    const button = document.createElement('button');
    button.type = 'button';
    button.classList.add('notification__button');
    button.textContent = 'Окей 👌';
    button.addEventListener('click', function () {
        notification.close();
    });

    notification.append(message, button);
    notification.addEventListener('close', () => notification.remove());
    document.body.append(notification);
    notification.showModal();
}

// Проверка при отправке формы
document.querySelector('.order-form').addEventListener('submit', function (event) {
    const text = getNotificationText();
    if (text !== '') {
        event.preventDefault();
        showNotification(text);
    }
});
