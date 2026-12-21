const checkoutForm = document.querySelector('.order-form');
const submitButton = checkoutForm.querySelector('[type="submit"]');
const cart = document.querySelector('#cart');

function renderCheckout() {
    const items = cartItems();
    document.querySelector('#empty-cart').hidden = items.length > 0;
    cart.replaceChildren();
    for (const dish of items) {
        const card = createDishCard(dish, 'Удалить');
        card.querySelector('button').addEventListener('click', () => {
            delete selectedDishes[dish.category];
            saveCart();
            renderCheckout();
        });
        cart.append(card);
    }
    document.querySelectorAll('.order-summary__category').forEach(block => {
        const dish = selectedDishes[block.dataset.category];
        block.querySelector('.order-summary__value').textContent =
            dish ? dish.name + ' ' + dish.price + ' ₽' : block.dataset.empty;
    });
    document.querySelector('.order-summary__total-value').textContent = cartTotal() + ' ₽';
}

function clearOrder() {
    localStorage.removeItem(cartKey());
    restoreCart();
    renderCheckout();
    setTimeout(() => syncTime(checkoutForm));
}

async function sendOrder(event) {
    event.preventDefault();
    const message = getNotificationText();
    if (message) {
        showNotification(message);
        return;
    }
    const fields = deliveryFields(checkoutForm);
    if (!fields) {
        return;
    }
    fields.subscribe = Number(checkoutForm.elements.subscribe.checked);
    for (const dish of cartItems()) {
        fields[dishFields[dish.category]] = dish.id;
    }

    submitButton.disabled = true;
    const reset = checkoutForm.querySelector('[type="reset"]');
    reset.disabled = true;
    cart.inert = true;
    try {
        await requestOrders('POST', null, fields);
        checkoutForm.reset();
        showNotification(demoMode ? 'Проверочный заказ сохранён только в этой вкладке.' :
            'Заказ успешно оформлен!');
    } catch (error) {
        showNotification(error.message);
    } finally {
        submitButton.disabled = false;
        reset.disabled = false;
        cart.inert = false;
    }
}

async function startCheckout() {
    if (!await loadDishes()) {
        return;
    }
    setupKey(() => {});
    setupDelivery(checkoutForm);
    watchCart(renderCheckout);
    checkoutForm.addEventListener('reset', clearOrder);
    checkoutForm.addEventListener('submit', sendOrder);
    submitButton.disabled = false;
    if (demoMode) {
        submitButton.textContent = 'Сохранить в этой вкладке';
    }
}

startCheckout();
