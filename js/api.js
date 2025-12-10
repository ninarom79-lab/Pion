// Использование API Центробанка России
class CurrencyAPI { // Создаем класс для работы с курсами валют
    constructor() { // Конструктор класса - запускается при создании объекта
        this.apiUrl = 'https://www.cbr-xml-daily.ru/daily_json.js'; // URL API Центробанка
        this.currencyContainer = document.getElementById('currency-rates'); // Находим элемент на странице где будем показывать курсы
    }
    
    async fetchCurrencyRates() { // Асинхронная функция для загрузки курсов
        try { // Пробуем выполнить код
            const response = await fetch(this.apiUrl); // Отправляем запрос к API
            if (!response.ok) throw new Error('Ошибка сети'); // Если ответ не OK - кидаем ошибку
            
            const data = await response.json(); // Преобразуем ответ в JSON формат
            this.displayCurrencyRates(data); // Показываем данные на странице
        } catch (error) { // Если произошла ошибка в try
            console.error('Ошибка при получении курсов валют:', error); // Пишем в консоль
            this.displayError(); // Показываем ошибку пользователю
        }
    }
    
    displayCurrencyRates(data) { // Функция для отображения курсов на странице
        if (!this.currencyContainer) return; // Если контейнера нет на странице - выходим
        
        // Получаем курсы валют и округляем до 2 знаков
        const usdRate = data.Valute.USD.Value.toFixed(2); // Курс доллара
        const eurRate = data.Valute.EUR.Value.toFixed(2); // Курс евро
        const gbpRate = data.Valute.GBP ? data.Valute.GBP.Value.toFixed(2) : "Н/Д"; // Курс фунта, если есть
        
        this.currencyContainer.innerHTML = ` 
            <h3>Курсы валют ЦБ РФ</h3> <!-- Заголовок -->
            <div class="currency-item">1 USD: ${usdRate} ₽</div> <!-- Доллар -->
            <div class="currency-item">1 EUR: ${eurRate} ₽</div> <!-- Евро -->
            <div class="currency-item">1 GBP: ${gbpRate} ₽</div> <!-- Фунт стерлингов -->
            <div class="currency-update">Обновлено: ${new Date().toLocaleTimeString()}</div> <!-- Время обновления -->
        `;
    }
    
    displayError() { // Функция для показа ошибки
        if (!this.currencyContainer) return; // Если контейнера нет - выходим
        
        this.currencyContainer.innerHTML = ` // Показываем сообщение об ошибке
            <div class="currency-error">Не удалось загрузить курсы валют</div>
            <div class="currency-error">Пожалуйста, попробуйте позже</div>
        `;
    }
}

// Инициализация при загрузке страницы
document.addEventListener('DOMContentLoaded', function() { // Когда страница загрузится
    const currencyAPI = new CurrencyAPI(); // Создаем объект для работы с валютами
    currencyAPI.fetchCurrencyRates(); // Сразу загружаем курсы
    
    // Обновляем каждые 5 минут (300000 миллисекунд = 5 минут)
    setInterval(() => currencyAPI.fetchCurrencyRates(), 300000); // Периодическое обновление
});