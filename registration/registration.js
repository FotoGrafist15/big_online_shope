const app = {
    userInput: '',
    userRepeatInput: '',
    
    saveInput() {
        const userPass = document.querySelector('.form__userPass');
        this.userInput = userPass.value;
    },

    togglePasswordVisibility(passwordInput, showPassword) {
        const isPasswordVisible = passwordInput.type === 'password';

        passwordInput.type = isPasswordVisible ? 'text' : 'password';
        showPassword.textContent = isPasswordVisible ? 'Скрыть' : 'Показать';
    }
};

function setupPasswordToggle(form) {
    const passwordInput = form.querySelector('.form__userPass');
    const showPassword = form.querySelector('.form__showPassword');

    showPassword.addEventListener('click', () => app.togglePasswordVisibility(passwordInput, showPassword));
}

document.addEventListener('DOMContentLoaded', () => {
    updatePageTitle('Страница авторизации');
    setupPasswordToggle(document.querySelector('.window__autorisation'));
});

document.getElementById('switchToRegister').addEventListener('click', function(e) {
    e.preventDefault();
    document.querySelector('.window__autorisation').style.display = 'none';
    document.querySelector('.window__registration').style.display = 'block';
    updatePageTitle('Страница регистрации');

    setupPasswordToggle(document.querySelector('.window__registration'));

});

document.getElementById('switchToLogin').addEventListener('click', function(e) {
    e.preventDefault();
    document.querySelector('.window__registration').style.display = 'none';
    document.querySelector('.window__autorisation').style.display = 'block';
    updatePageTitle('Страница авторизации');

    setupPasswordToggle(document.querySelector('.window__autorisation'));
});

function updatePageTitle(title) {
    document.title = title;
}