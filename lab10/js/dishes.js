// Путь указан в документации Food Construct API 1.1.
const apiUrl = 'https://api.rozetkaimg.me/labs/api';
// Один учебный UUID для работ 7–10. Личный ключ из СДО в этот файл не добавляем.
const API_KEY = '8b0abee6-e59b-47a7-8f15-9a56f1dfff84';
const storagePrefix = 'megalunch-lab10-';
let dishes = [];
let demoMode = false;

// Названия категорий у сервера и на странице могут отличаться.
function prepareDish(item) {
    const categories = {
        main_course: 'main', 'main-course': 'main',
        salads_starters: 'salad', beverage: 'drink'
    };
    const category = categories[item.category] || item.category;
    const image = new URL(item.image, new URL(apiUrl).origin);
    if (image.pathname.startsWith('/images/')) {
        image.host = new URL(apiUrl).host;
        image.protocol = 'https:';
    }
    return {
        ...item, category, image: image.href,
        keyword: item.keyword || 'dish-' + item.id,
        id: Number(item.id),
        price: Number(item.price)
    };
}

// Резервная копия меню из ЛР 6 нужна только при недоступности API.
// Загружаем отдельным скриптом, чтобы можно было открыть HTML с диска.
function loadBackup() {
    return new Promise(function (resolve, reject) {
        const script = document.createElement('script');
        script.src = 'js/backup.js';
        script.onload = () => resolve(window.backupDishes);
        script.onerror = () => reject(new Error('Не удалось открыть резервное меню.'));
        document.head.append(script);
    });
}

async function loadDishes() {
    const status = document.querySelector('#menu-status');
    const retry = document.querySelector('#retry');
    retry.addEventListener('click', function () {
        sessionStorage.removeItem(storagePrefix + 'demo');
        location.reload();
    });
    try {
        // После сбоя не заставляем ждать при каждом переходе в этой вкладке.
        if (sessionStorage.getItem(storagePrefix + 'demo')) {
            throw new Error('Включён режим проверки.');
        }
        const url = new URL(apiUrl + '/dishes');
        url.searchParams.set('api_key', API_KEY);
        const options = { signal: AbortSignal.timeout(6000), redirect: 'error' };
        let response = await fetch(url, options);
        // По документации каталог открыт. Если параметр не принят, запрашиваем его без ключа.
        if ([400, 401, 403, 422].includes(response.status)) {
            response = await fetch(apiUrl + '/dishes', options);
        }
        if (!response.ok) {
            throw new Error('Ошибка меню ' + response.status);
        }
        const data = await response.json();
        if (!Array.isArray(data) || !data.length) {
            throw new Error('Список блюд пуст.');
        }
        dishes = data.map(prepareDish);
        status.hidden = true;
    } catch {
        demoMode = true;
        retry.hidden = false;
        try {
            dishes = await loadBackup();
            sessionStorage.setItem(storagePrefix + 'demo', '1');
            status.querySelector('span').textContent =
                'Сервер меню недоступен. Режим проверки. Заказы сохраняются только в этой вкладке. Для проверки используйте вымышленные данные.';
        } catch (error) {
            status.querySelector('span').textContent = error.message;
            return false;
        }
    }
    return true;
}
