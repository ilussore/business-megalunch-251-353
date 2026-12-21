// Создаёт HTML-карточку одного блюда
function createDishCard(dish, buttonText = 'Добавить') {
    const card = document.createElement('div');
    card.classList.add('dish');
    card.dataset.dish = dish.keyword;
    card.dataset.kind = dish.kind;

    const img = document.createElement('img');
    // Если сервер изображений недоступен, пробуем файл из ЛР 6.
    img.addEventListener('error', function () {
        const name = dish.image.split('/').pop().split('?')[0].replace(/\.jpg$/, '');
        const folder = {soup: 'soups', main: 'main_course', salad: 'salads',
            drink: 'drinks', dessert: 'desserts'}[dish.category];
        img.onerror = () => {
            img.onerror = null;
            img.src = 'images/icons/' + dish.category + '.png';
        };
        img.src = 'images/menu/' + folder + '/' + encodeURIComponent(name) + '.jpg';
    }, {once: true});
    img.src = dish.image;
    img.alt = dish.name;
    img.classList.add('dish__img');

    const price = document.createElement('p');
    price.classList.add('dish__price');
    price.textContent = dish.price + ' ₽';

    const name = document.createElement('p');
    name.classList.add('dish__name');
    name.textContent = dish.name;

    const weight = document.createElement('p');
    weight.classList.add('dish__weight');
    weight.textContent = dish.count;

    const button = document.createElement('button');
    button.type = 'button';
    button.classList.add('dish__button');
    button.textContent = buttonText;

    card.append(img, price, name, weight, button);
    return card;
}

// Сортирует блюда по алфавиту и выводит каждое в свою секцию
function displayDishes() {
    dishes.sort(function (a, b) {
        return a.name.localeCompare(b.name);
    });

    dishes.forEach(function (dish) {
        const container = document.querySelector(
            '.dishes[data-category="' + dish.category + '"]'
        );
        if (container) {
            container.append(createDishCard(dish));
        }
    });
}
