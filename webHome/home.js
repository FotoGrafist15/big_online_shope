// Бургер меню - товары

const menuBurger = document.querySelector('.menu__burger');
const burgerMenu = document.querySelector('.burger__menu');
const menuPages = document.querySelector('.menu__pages');
const heroText = document.querySelector('.hero__text');
const footerPhone = document.querySelector('.footer__phone');
const burger = document.querySelector('.burger')
const menuBlockPhone = document.querySelector('.menu__block-phone');
const menuIcons = document.querySelector('.menu__icons');
const overlay = document.querySelector('.overlay');
const body = document.querySelector('body');

// 

// Главное меню
const menuItems = [
    { name: 'Главная', href: 'javascript:void(0);' },
    { name: 'О компании', href: 'javascript:void(0);' },
    { name: 'Лицензии', href: 'javascript:void(0);' },
    { name: 'Партнеры', href: 'javascript:void(0);' },
    { name: 'Услуги', href: 'javascript:void(0);' },
    { name: 'Премиум доступ', href: 'javascript:void(0);' },
    { name: 'Отзывы', href: 'javascript:void(0);' },
    { name: 'Контакты', href: 'javascript:void(0);' },
	{ name: 'Сменить тему', href: 'javascript:void(0);', id: 'changeBgBtn', isButton: true },
    { name: 'Ваш аккаунт', href: 'javascript:void(0);', isAccountLink: true }
];

function renderMenu(menuItems) {
    const menuList = document.createElement('ul');
    menuList.classList.add('menu__list');

    menuItems.forEach(item => {
        const menuItem = document.createElement('li');
        menuItem.classList.add('menu__item');

        let menuElement;

        if (item.isButton) {
            menuElement = document.createElement('button');
            menuElement.classList.add('menu__theme');
            menuElement.id = item.id;
            menuElement.setAttribute('aria-label', item.name);
        } else if (item.isAccountLink) {
            menuElement = document.createElement('a');
            menuElement.classList.add('menu__acc');
            menuElement.href = item.href;
            menuElement.textContent = item.name;
        } else {
            menuElement = document.createElement('a');
            menuElement.classList.add('menu__link');
            menuElement.href = item.href;
            menuElement.textContent = item.name;
        }

        menuItem.appendChild(menuElement);
        menuList.appendChild(menuItem);
    });

    const nav = document.querySelector('.menu__pages');
    nav.appendChild(menuList);
    
    const themeButton = document.getElementById('changeBgBtn');
    if (themeButton) {
        themeButton.addEventListener('click', toggleTheme);
    }
}

function toggleTheme() {
    document.body.classList.toggle('phone-theme');
}

renderMenu(menuItems);
// 

// Вывод меню с товарами

const burgerList = document.querySelector('.burger__list');

const arrayCardsWinter = [

	{
		name: 'Свитеры',
		src: './images/products/Свитер.jpeg',
		id: 1,
	},

	{
		name: 'Шапки',
		src: './images/products/Шапка.jpeg',
		id: 2,
	},

	{
		name: 'Шарфы',
		src: './images/products/Шарф.jpeg',
		id: 3,
	},

	{
		name: 'Куртки',
		src: './images/products/Куртка.jpeg',
		id: 4,
	},

	{
		name: 'Штаны',
		src: './images/products/Штаны.webp',
		id:5,
	},

	{
		name: 'Носки',
		src: './images/products/Носки.jpeg',
		id: 6,
	},

	{
		name: 'Толстовки',
		src: './images/products/Толстовка.jpeg',
		id: 7,
	},

	{
		name: 'Маски',
		src: './images/products/Маска.jpeg',
		id: 8,
	},

	{
		name: 'Перчатки',
		src: './images/products/Перчатки.jpeg',
		id: 9,
	},

]

const arrayCardsSummer = [

	{
		name: 'Футболки',
		src: './images/products/Футболка.webp',
		id: 1,
	},

	{
		name: 'Кепки',
		src: './images/products/Кепка.jpeg',
		id: 2,
	},

	{
		name: 'Банданы',
		src: './images/products/Бандана.jpeg',
		id: 3,
	},

	{
		name: 'Ветровки',
		src: './images/products/Ветровка.jpeg',
		id: 4,
	},

	{
		name: 'Шорты',
		src: './images/products/Шорты.jpeg',
		id: 5,
	},

	{
		name: 'Носки',
		src: './images/products/Носки2.webp',
		id: 6,
	},

	{
		name: 'Рубашки',
		src: './images/products/Рубашка.jpeg',
		id: 7,
	},

	{
		name: 'Повязки',
		src: './images/products/Повязка.webp',
		id: 8,
	},

	{
		name: 'Браслеты',
		src: './images/products/Браслет.webp',
		id: 9,
	},
]

let currentArray = arrayCardsWinter;

function createCard({name, src}) {
    const burgerCard = document.createElement('div');
    burgerCard.classList.add('burger__card');

    const cardBlock = document.createElement('li');
    cardBlock.classList.add('card__block');
	
    const cardImage = document.createElement('img');
    cardImage.classList.add('card__image');
    cardImage.src = src;
    
    const cardName = document.createElement('a');
    cardName.classList.add('card__name');
    cardName.textContent = name;

    cardBlock.appendChild(cardImage);
    burgerCard.appendChild(cardBlock);
    burgerCard.appendChild(cardName);
    
    return burgerCard;
}

function renderArray(cardsArray) {
    burgerList.innerHTML = '';
    cardsArray.forEach(card => {
        const cardElement = createCard(card);
        burgerList.appendChild(cardElement);
    });
}

renderArray(currentArray);
//

// Смена фона и товаров

let isNewArray = false;

function toggleBackgroundAndRender() {
    document.body.classList.toggle('background__light');

    currentArray = isNewArray ? arrayCardsWinter : arrayCardsSummer;
    isNewArray = !isNewArray;

    renderArray(currentArray);
}

const changeBgBtn = document.getElementById('changeBgBtn');
if (changeBgBtn) {
    changeBgBtn.onclick = toggleBackgroundAndRender;
}

//

// Убрать скролл


//

// Появление и скрытие меню при нажатии на кнопку, а также скрытие при нажатии вне меню

const elementsToToggle = [menuBurger, body, overlay, burgerMenu, menuPages, heroText, footerPhone];
menuBurger.addEventListener('click', function() {
	elementsToToggle.forEach(element => element.classList.toggle('active'));
});

function closeMenu() {
	overlay.addEventListener('click', function() {
		elementsToToggle.forEach(element => element.classList.remove('active'));
	});
}

closeMenu();

//