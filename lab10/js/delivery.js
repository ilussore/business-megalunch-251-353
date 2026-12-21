// Одинаковые правила действуют при создании и изменении заказа.
function syncTime(form) {
    const time = form.elements.delivery_time;
    time.disabled = form.elements.delivery_type.value !== 'by_time';
    time.required = !time.disabled;
    time.setCustomValidity('');
}

function setupDelivery(form) {
    form.addEventListener('change', event => {
        if (event.target.name === 'delivery_type') {
            syncTime(form);
        }
    });
    form.addEventListener('input', event => event.target.setCustomValidity(''));
    syncTime(form);
}

function deliveryFields(form) {
    const fields = {};
    for (const name of ['full_name', 'email', 'phone', 'delivery_address', 'comment']) {
        const input = form.elements[name];
        fields[name] = input.value.trim();
        input.setCustomValidity(input.required && !fields[name] ? 'Заполните поле.' : '');
    }
    const time = form.elements.delivery_time;
    fields.delivery_type = form.elements.delivery_type.value;
    syncTime(form);
    if (!time.disabled) {
        fields.delivery_time = time.value;
        const now = new Date().toLocaleTimeString('ru-RU', {
            timeZone: 'Europe/Moscow', hour: '2-digit', minute: '2-digit'
        });
        if (time.value && time.value < now) {
            time.setCustomValidity('Укажите время не раньше текущего по Москве или выберите «Как можно скорее».');
        }
    }
    return form.reportValidity() ? fields : null;
}
