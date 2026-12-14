// Фильтры блюд: в каждой секции свой блок с кнопками
document.querySelectorAll('.filters').forEach(function (filtersBlock) {
    const section = filtersBlock.closest('.menu-section');
    const buttons = filtersBlock.querySelectorAll('.filter');

    buttons.forEach(function (button) {
        button.addEventListener('click', function () {
            const wasActive = button.classList.contains('active');

            // Снимаем active со всех кнопок секции
            buttons.forEach(function (item) {
                item.classList.remove('active');
            });

            // Повторный клик по активному фильтру - показываем все блюда
            let kind = null;
            if (!wasActive) {
                button.classList.add('active');
                kind = button.dataset.kind;
            }

            // Прячем или показываем карточки. Выбор блюда при этом не сбрасывается
            section.querySelectorAll('.dish').forEach(function (card) {
                const dish = dishes.find(function (item) {
                    return item.keyword === card.dataset.dish;
                });
                if (kind === null || dish.kind === kind) {
                    card.style.display = '';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });
});
