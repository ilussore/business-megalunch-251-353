// Одна позиция на категорию. Для резервного и серверного меню наборы ID разные.
const selectedDishes = {};
const dishFields = {
    soup: 'soup_id',
    main: 'main_course_id',
    salad: 'salad_id',
    drink: 'drink_id',
    dessert: 'dessert_id'
};

function cartKey() {
    return storagePrefix + (demoMode ? 'demo-cart' : 'cart');
}

function cartItems() {
    return Object.keys(dishFields).map(category => selectedDishes[category]).filter(Boolean);
}

function cartTotal() {
    return cartItems().reduce((sum, dish) => sum + dish.price, 0);
}

function saveCart() {
    const ids = cartItems().map(dish => dish.id);
    if (ids.length) {
        localStorage.setItem(cartKey(), JSON.stringify(ids));
    } else {
        localStorage.removeItem(cartKey());
    }
}

function restoreCart() {
    for (const category of Object.keys(dishFields)) {
        delete selectedDishes[category];
    }
    let ids;
    try {
        ids = JSON.parse(localStorage.getItem(cartKey()));
    } catch {
        return;
    }
    if (!Array.isArray(ids)) {
        return;
    }
    for (const id of ids) {
        const dish = dishes.find(item => item.id === id);
        if (dish) {
            selectedDishes[dish.category] = dish;
        }
    }
}

// При возврате кнопкой «Назад» браузер может восстановить старую страницу из памяти.
function watchCart(render) {
    function refresh() {
        restoreCart();
        render();
    }

    window.addEventListener('pageshow', event => {
        if (event.persisted) {
            refresh();
        }
    });
    window.addEventListener('storage', event => {
        if (event.key === cartKey() || event.key === null) {
            refresh();
        }
    });
    refresh();
}
