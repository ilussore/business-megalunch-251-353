const keyName = 'megalunch-personal-key';

// Личный ключ можно указать, если сервер отклонит учебный.
function setupKey(onChange) {
    if (demoMode) {
        return;
    }
    const form = document.querySelector('#key-form');
    const input = document.querySelector('#api-key');
    const forget = document.querySelector('#forget-key');
    const status = document.querySelector('#key-status');
    const access = document.querySelector('.api-access');

    function displayKeyStatus() {
        const saved = Boolean(sessionStorage.getItem(keyName));
        access.hidden = !saved;
        forget.hidden = !saved;
        input.value = '';
        status.textContent = saved ? 'Личный ключ действует до закрытия вкладки.' :
            'Если учебный ключ не принят, введите ключ из СДО.';
    }

    form.addEventListener('submit', event => {
        event.preventDefault();
        if (input.value.trim()) {
            sessionStorage.setItem(keyName, input.value.trim());
            displayKeyStatus();
            onChange();
        }
    });
    forget.addEventListener('click', () => {
        sessionStorage.removeItem(keyName);
        displayKeyStatus();
        onChange();
    });
    displayKeyStatus();
}

// Отдельный режим для проверки интерфейса при сбое загрузки каталога.
// Ошибки POST, PUT и DELETE настоящего сервера сюда не перенаправляются.
function demoRequest(method, id, fields) {
    const key = 'megalunch-demo-orders-' + API_KEY;
    const orders = JSON.parse(sessionStorage.getItem(key) || '[]');
    if (method === 'GET') {
        return orders;
    }
    let result;
    if (method === 'POST') {
        if (orders.length >= 10) {
            throw new Error('В истории уже 10 заказов. Удалите один из них.');
        }
        result = { ...fields, id: Date.now(), created_at: new Date().toISOString() };
        orders.unshift(result);
    } else {
        const index = orders.findIndex(order => order.id === id);
        if (index === -1) {
            throw new Error('Заказ не найден.');
        }
        if (method === 'PUT') {
            result = Object.assign(orders[index], fields);
        } else if (method === 'DELETE') {
            result = orders.splice(index, 1)[0];
        }
    }
    sessionStorage.setItem(key, JSON.stringify(orders));
    return result;
}

async function requestOrders(method, id = null, fields = null) {
    if (demoMode) {
        return demoRequest(method, id, fields);
    }
    const key = sessionStorage.getItem(keyName) || API_KEY;
    const url = new URL(apiUrl + '/orders' + (id === null ? '' : '/' + id));
    url.searchParams.set('api_key', key);
    const options = {
        method, signal: AbortSignal.timeout(15000), redirect: 'error', cache: 'no-store'
    };
    if (fields) {
        options.headers = { 'Content-Type': 'application/json' };
        options.body = JSON.stringify(fields);
    }
    let response;
    try {
        response = await fetch(url, options);
    } catch {
        throw new Error('Сервер не ответил. Проверьте соединение и историю заказов перед повторной отправкой.');
    }
    const data = await response.json().catch(() => null);
    if (response.status === 401 || response.status === 403) {
        document.querySelector('.api-access').hidden = false;
        throw new Error('Сервер отклонил ключ. Введите ключ из СДО в блоке «Доступ к заказам».');
    }
    if (!response.ok || data?.error) {
        throw new Error(data?.error || data?.message || 'Ошибка сервера ' + response.status);
    }
    if (method !== 'DELETE' && (!data || (method === 'GET' ? !Array.isArray(data) : !data.id))) {
        throw new Error('Сервер вернул неполные данные. Проверьте историю заказов.');
    }
    return data;
}
