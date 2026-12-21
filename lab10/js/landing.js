const feedback = document.querySelector('#feedback');

feedback.addEventListener('submit', event => {
    event.preventDefault();
    const fields = new FormData(feedback);
    const text = fields.get('message').trim() + '\n\n' +
        fields.get('visitor').trim() + '\n' + fields.get('reply');
    const subject = encodeURIComponent('Вопрос о доставке ланча');
    const mail = document.querySelector('#email-link').href;
    document.querySelector('#feedback-status').textContent =
        'Завершите отправку в почтовой программе. Если она не открылась, скопируйте сообщение и адрес из раздела контактов.';
    window.location.href = mail + '?subject=' + subject + '&body=' + encodeURIComponent(text);
});
