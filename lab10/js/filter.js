// Повторное нажатие снимает фильтр только в текущем разделе.
document.querySelectorAll('.filters').forEach(function (filters) {
    const section = filters.closest('.menu-section');
    const buttons = filters.querySelectorAll('.filter');

    buttons.forEach(function (button) {
        button.setAttribute('aria-pressed', 'false');
        button.addEventListener('click', function () {
            const active = !button.classList.contains('active');
            buttons.forEach(function (item) {
                const selected = item === button && active;
                item.classList.toggle('active', selected);
                item.setAttribute('aria-pressed', selected);
            });
            section.querySelectorAll('.dish').forEach(function (card) {
                card.hidden = active && card.dataset.kind !== button.dataset.kind;
            });
        });
    });
});
