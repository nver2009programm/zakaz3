document.getElementById('menu').addEventListener('click', function() {
    const navMenu = document.querySelector('.nav-menu');
    navMenu.style = `
        width: 100%;
        height: 100vh; 
        position: fixed; 
        top: 0; left: 0;
        background-color: rgba(0, 0, 0, 0.9);
        display: flex; 
        flex-direction: column;
        align-items: center;
        justify-content: center; 
        z-index: 1000;
    `;

    const x = document.getElementById('x');
    x.style = `
        display: block; 
        position: fixed;
        top: 20px;
        right: 20px;
        color: white;
        cursor: pointer;
    `;
});
const mediaQuery = window.matchMedia('(min-width: 481px) and (max-width: 767px)');

function handleTabletMode(e) {
    if (e.matches) {
        // 📱 Код, который работает только для экранов 481–767px
        console.log('Планшетный режим активен');

        // Например — изменить стили меню
        const navMenu = document.querySelector('.nav-menu');
        navMenu.style.flexDirection = 'column';
        navMenu.style.gap = '20px';

        // Или изменить размер текста
        document.querySelectorAll('.nav-text a').forEach(link => {
            link.style.fontSize = '20px';
        });
    } else {
        // 🖥 Возврат к стандартным стилям
        console.log('Выход из планшетного режима');
        const navMenu = document.querySelector('.nav-menu');
        navMenu.style.flexDirection = '';
        document.querySelectorAll('.nav-text a').forEach(link => {
            link.style.fontSize = '';
        });
    }
}

// При загрузке
handleTabletMode(mediaQuery);

// При изменении ширины окна
mediaQuery.addEventListener('change', handleTabletMode);

document.getElementById('x').addEventListener('click', function() {
    const navMenu = document.querySelector('.nav-menu');
    navMenu.style.display = "none";

    const x = document.getElementById('x');
    x.style.display = "none";
});

// Один раз объявляем navLinks
const navLinks = document.querySelectorAll('.nav-text a');
const sections = document.querySelectorAll('section');

// Плавная подсветка активной ссылки
window.addEventListener('scroll', () => {
    let scrollPos = window.scrollY + 100; // учитываем высоту шапки

    sections.forEach(section => {
        if (scrollPos >= section.offsetTop && scrollPos < section.offsetTop + section.offsetHeight) {
            navLinks.forEach(link => {
                link.style.color = '#FFFFFF'; // цвет по умолчанию
                if (link.getAttribute('href') === '#' + section.id) {
                    link.style.color = '#C20A2F'; // активная ссылка
                }
            });
        }
    });
});
