// Класс для слайдера
class Slider {
    constructor(containerSelector) {
        // Находим слайды и кнопки
        this.slides = document.querySelectorAll(`${containerSelector} .slide`);
        this.prevBtn = document.querySelector(`${containerSelector} .prev-btn`);
        this.nextBtn = document.querySelector(`${containerSelector} .next-btn`);
        this.currentSlide = 0; // Текущий слайд
        
        this.init(); // Начинаем работу
    }
    
    init() {
        // Вешаем клики на кнопки
        if (this.nextBtn) {
            this.nextBtn.addEventListener('click', () => this.nextSlide());
        }
        
        if (this.prevBtn) {
            this.prevBtn.addEventListener('click', () => this.prevSlide());
        }
        
        // Показываем первый слайд
        this.showSlide(0);
        
        // Автопрокрутка каждые 5 секунд
        setInterval(() => this.nextSlide(), 5000);
    }
    
    showSlide(index) {
        // Прячем все слайды
        this.slides.forEach(slide => slide.classList.remove('active'));
        // Показываем нужный слайд
        this.slides[index].classList.add('active');
    }
    
    nextSlide() {
        // Следующий слайд, если конец - сначала
        this.currentSlide = (this.currentSlide + 1) % this.slides.length;
        this.showSlide(this.currentSlide);
    }
    
    prevSlide() {
        // Предыдущий слайд, если начало - последний
        this.currentSlide = (this.currentSlide - 1 + this.slides.length) % this.slides.length;
        this.showSlide(this.currentSlide);
    }
}

// Запускаем слайдер при загрузке страницы
document.addEventListener('DOMContentLoaded', () => {
    new Slider('.slider');
});