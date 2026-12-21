function updatePanel() {
    const panel = document.querySelector('.checkout-panel');
    const link = document.querySelector('#checkout-link');
    const message = getNotificationText();

    panel.hidden = !cartItems().length;
    document.querySelector('#total').textContent = cartTotal() + ' ₽';
    document.querySelector('#hint').textContent = message;
    if (message) {
        link.removeAttribute('href');
        link.setAttribute('role', 'link');
        link.setAttribute('aria-disabled', 'true');
    } else {
        link.href = 'checkout.html';
        link.removeAttribute('role');
        link.removeAttribute('aria-disabled');
    }

    const keywords = cartItems().map(dish => dish.keyword);
    document.querySelectorAll('.dish').forEach(card => {
        const selected = keywords.includes(card.dataset.dish);
        card.classList.toggle('dish_selected', selected);
        card.querySelector('button').setAttribute('aria-pressed', selected);
    });
}

async function startMenu() {
    if (!await loadDishes()) {
        return;
    }
    displayDishes();
    watchCart(updatePanel);
    document.querySelector('.main').addEventListener('click', event => {
        const card = event.target.closest('.dish');
        if (card) {
            const dish = dishes.find(item => item.keyword === card.dataset.dish);
            selectedDishes[dish.category] = dish;
            saveCart();
            updatePanel();
        }
    });
}

startMenu();
