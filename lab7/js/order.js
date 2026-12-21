// Блоки категорий в разделе «Ваш заказ»
const summaryCategories = document.querySelectorAll('.order-summary__category');

// Выбранные блюда: ключ - категория, значение - объект блюда или null
const selectedDishes = {};
summaryCategories.forEach(function (block) {
    selectedDishes[block.dataset.category] = null;
});

// Перерисовывает раздел «Ваш заказ» и считает стоимость
function updateOrderSummary() {
    const emptyText = document.querySelector('.order-summary__empty');
    const totalBlock = document.querySelector('.order-summary__total');
    const totalValue = document.querySelector('.order-summary__total-value');

    let total = 0;
    let hasDishes = false;

    summaryCategories.forEach(function (block) {
        const dish = selectedDishes[block.dataset.category];
        const value = block.querySelector('.order-summary__value');
        const input = block.querySelector('input[type="hidden"]');

        if (dish) {
            value.textContent = dish.name + ' ' + dish.price + ' ₽';
            input.value = dish.keyword;
            total += dish.price;
            hasDishes = true;
        } else {
            value.textContent = block.dataset.empty;
            input.value = '';
        }
    });

    // Если ничего не выбрано - показываем только «Ничего не выбрано»
    emptyText.style.display = hasDishes ? 'none' : 'block';
    summaryCategories.forEach(function (block) {
        block.style.display = hasDishes ? 'block' : 'none';
    });
    totalBlock.style.display = hasDishes ? 'block' : 'none';
    totalValue.textContent = total + ' ₽';
}

// Добавляет блюдо в заказ по его keyword из data-dish
function addToOrder(card) {
    const dish = dishes.find(function (item) {
        return item.keyword === card.dataset.dish;
    });
    if (!dish) {
        return;
    }

    selectedDishes[dish.category] = dish;

    // В категории выделена рамкой только выбранная карточка
    card.closest('.dishes').querySelectorAll('.dish').forEach(function (item) {
        item.classList.remove('dish_selected');
    });
    card.classList.add('dish_selected');

    updateOrderSummary();
}

// Клик по кнопке «Добавить» в любой карточке
document.addEventListener('click', function (event) {
    const button = event.target.closest('.dish__button');
    if (button) {
        addToOrder(button.closest('.dish'));
    }
});

// Кнопка «Сбросить» очищает и выбранные блюда
document.querySelector('.order-form').addEventListener('reset', function () {
    Object.keys(selectedDishes).forEach(function (category) {
        selectedDishes[category] = null;
    });
    document.querySelectorAll('.dish_selected').forEach(function (card) {
        card.classList.remove('dish_selected');
    });
    // Ждём, пока браузер очистит поля, и перерисовываем заказ
    setTimeout(updateOrderSummary);
});

updateOrderSummary();
