// Фильтрация по категориям - работает когда страница загрузилась
document.addEventListener('DOMContentLoaded', function() {
    // Находим все кнопки фильтров (с атрибутом data-category)
    const categoryLinks = document.querySelectorAll('.category-link[data-category]');
    // Находим все карточки товаров на странице
    const products = document.querySelectorAll('.product-card');
    
    // Проверяем, есть ли кнопки фильтров на странице
    if (categoryLinks.length > 0) {
        // Для каждой кнопки фильтра
        categoryLinks.forEach(link => {
            // Добавляем обработчик клика
            link.addEventListener('click', function(e) {
                e.preventDefault(); // Отменяем стандартное действие ссылки
                
                // Убираем выделение со всех кнопок
                categoryLinks.forEach(l => l.classList.remove('active'));
                // Добавляем выделение на нажатую кнопку
                this.classList.add('active');
                
                // Получаем категорию из data-category (например: 'dress', 'shoes', 'all')
                const category = this.getAttribute('data-category');
                
                // Перебираем все карточки товаров
                products.forEach(product => {
                    // Если выбрана категория 'all' или категория товара совпадает с выбранной
                    if (category === 'all' || product.getAttribute('data-category') === category) {
                        product.style.display = 'block'; // Показываем товар
                    } else {
                        product.style.display = 'none'; // Скрываем товар
                    }
                });
            });
        });
    }
});

// Кнопка "Наверх" - появляется при прокрутке
document.addEventListener('DOMContentLoaded', function() {
    // Находим кнопку "Наверх"
    const scrollBtn = document.querySelector('.scroll-to-top');
    
    // Если кнопка существует на странице
    if (scrollBtn) {
        // Следим за прокруткой страницы
        window.addEventListener('scroll', function() {
            // Если прокрутили больше 300px вниз
            if (window.pageYOffset > 300) {
                scrollBtn.classList.add('show'); // Показываем кнопку
            } else {
                scrollBtn.classList.remove('show'); // Скрываем кнопку
            }
        });
        
        // Обработчик клика по кнопке
        scrollBtn.addEventListener('click', function() {
            // Плавно прокручиваем страницу на самый верх
            window.scrollTo({
                top: 0, // На 0px от верха
                behavior: 'smooth' // Плавная анимация
            });
        });
    }
});

