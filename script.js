document.addEventListener('DOMContentLoaded', function() {
    // Элементы
    const pages = document.querySelectorAll('.page');
    const dots = document.querySelectorAll('.dot');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const flipButton = document.getElementById('flipButton');
    const valentineCard = document.getElementById('valentineCard');
    
    // Элементы для конверта
    const envelopeBtn = document.getElementById('envelopeBtn');
    const envelope = document.querySelector('.envelope');
    const letterContainer = document.getElementById('letterContainer');
    
    // Элементы для модального окна
    const photoModal = document.getElementById('photoModal');
    const modalImg = document.querySelector('.modal-img');
    const modalCaption = document.querySelector('.modal-caption');
    const closeModal = document.querySelector('.close-modal');
    
    let currentPage = 1;
    const totalPages = pages.length; // Теперь 6 страниц
    let isMobile = window.innerWidth <= 480;
    let isCardFlipped = false;
    let isEnvelopeOpen = false;
    
    // Инициализация: показать первую страницу
    showPage(1);
    
    // Функция показа страницы
    function showPage(pageNumber) {
        // Скрыть все страницы и точки
        pages.forEach(page => page.classList.remove('active'));
        dots.forEach(dot => dot.classList.remove('active'));
        
        // Показать нужную страницу и точку
        pages[pageNumber - 1].classList.add('active');
        dots[pageNumber - 1].classList.add('active');
        
        // Обновить состояние кнопок
        currentPage = pageNumber;
        prevBtn.disabled = (currentPage === 1);
        nextBtn.disabled = (currentPage === totalPages);
        
        // Сбросить карточку при уходе со страницы 1
        if (currentPage !== 1 && isCardFlipped) {
            resetCard();
        }
        
        // Сбросить конверт при уходе со страницы 3
        if (currentPage !== 3 && isEnvelopeOpen) {
            closeEnvelope();
        }
    }
    
    // Сброс карточки
    function resetCard() {
        isCardFlipped = false;
        valentineCard.style.transform = 'rotateY(0deg)';
        if (flipButton) {
            const textEl = flipButton.querySelector('.flip-text');
            const iconEl = flipButton.querySelector('.flip-icon');
            if (textEl && iconEl) {
                textEl.textContent = 'Перевернуть';
                iconEl.textContent = '❤️';
            }
        }
    }
    
    // Открыть/закрыть конверт
    function toggleEnvelope() {
        if (isEnvelopeOpen) {
            closeEnvelope();
        } else {
            openEnvelope();
        }
    }
    
    // Открыть конверт
    function openEnvelope() {
        envelope.classList.add('open');
        letterContainer.classList.add('open');
        isEnvelopeOpen = true;
        
        // Добавляем задержку для плавности
        setTimeout(() => {
            envelopeBtn.style.transform = 'scale(1)';
        }, 100);
    }
    
    // Закрыть конверт
    function closeEnvelope() {
        envelope.classList.remove('open');
        letterContainer.classList.remove('open');
        isEnvelopeOpen = false;
        
        // Добавляем задержку для плавности
        setTimeout(() => {
            envelopeBtn.style.transform = 'scale(1)';
        }, 100);
    }
    
    // Обработчики точек
    dots.forEach(dot => {
        dot.addEventListener('click', function() {
            const page = parseInt(this.getAttribute('data-page'));
            showPage(page);
        });
    });
    
    // Обработчики кнопок
    prevBtn.addEventListener('click', function() {
        if (currentPage > 1) {
            showPage(currentPage - 1);
        }
    });
    
    nextBtn.addEventListener('click', function() {
        if (currentPage < totalPages) {
            showPage(currentPage + 1);
        }
    });
    
    // Переворот карточки
    if (flipButton && valentineCard) {
        flipButton.addEventListener('click', function() {
            isCardFlipped = !isCardFlipped;
            valentineCard.style.transform = isCardFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)';
            
            const textEl = this.querySelector('.flip-text');
            const iconEl = this.querySelector('.flip-icon');
            if (textEl && iconEl) {
                textEl.textContent = isCardFlipped ? 'Назад' : 'Перевернуть';
                iconEl.textContent = isCardFlipped ? '💌' : '❤️';
            }
        });
    }
    
    // Открытие конверта по клику
    if (envelopeBtn) {
        envelopeBtn.addEventListener('click', toggleEnvelope);
    }
    
    // Обработчик кликов на иконки воспоминаний (страница 2)
    document.querySelectorAll('.memory-card').forEach(card => {
        card.addEventListener('click', function() {
            const imgSrc = this.getAttribute('data-img');
            const caption = this.getAttribute('data-caption');
            
            if (imgSrc) {
                // Загружаем изображение и проверяем его наличие
                const img = new Image();
                img.src = imgSrc;
                img.onload = function() {
                    modalImg.src = imgSrc;
                    modalCaption.textContent = caption;
                    photoModal.style.display = 'flex';
                };
                img.onerror = function() {
                    alert('Фотография не найдена: ' + imgSrc + '\nПроверьте, что файл находится в папке images/');
                };
            }
        });
    });
    
    // Обработчик кликов на скрытые фотографии (страница 5)
    document.querySelectorAll('.secret-photo').forEach(photo => {
        photo.addEventListener('click', function() {
            // Показать фото на странице
            this.classList.add('revealed');
            
            // Открыть модальное окно
            const imgSrc = this.getAttribute('data-img');
            const caption = this.getAttribute('data-caption');
            
            if (imgSrc) {
                // Загружаем изображение и проверяем его наличие
                const img = new Image();
                img.src = imgSrc;
                img.onload = function() {
                    modalImg.src = imgSrc;
                    modalCaption.textContent = caption;
                    photoModal.style.display = 'flex';
                };
                img.onerror = function() {
                    alert('Фотография не найдена: ' + imgSrc + '\nПроверьте, что файл находится в папке images/');
                };
            }
        });
    });
    
    // Обработчик кликов на фотографии таймлайна (страница 6)
    document.querySelectorAll('.timeline-photo').forEach(photo => {
        photo.addEventListener('click', function(e) {
            // Предотвращаем клик на саму картинку (она уже загружена)
            if (e.target.classList.contains('timeline-img')) {
                return;
            }
            
            const imgSrc = this.getAttribute('data-img');
            const caption = this.getAttribute('data-caption');
            
            if (imgSrc) {
                // Загружаем изображение и проверяем его наличие
                const img = new Image();
                img.src = imgSrc;
                img.onload = function() {
                    modalImg.src = imgSrc;
                    modalCaption.textContent = caption;
                    photoModal.style.display = 'flex';
                };
                img.onerror = function() {
                    alert('Фотография не найдена: ' + imgSrc + '\nПроверьте, что файл находится в папке images/');
                };
            }
        });
    });
    
    // Закрытие модального окна
    closeModal.addEventListener('click', function() {
        photoModal.style.display = 'none';
    });
    
    window.addEventListener('click', function(event) {
        if (event.target === photoModal) {
            photoModal.style.display = 'none';
        }
    });
    
    // Показать кнопку переворота на мобильных
    if (isMobile && flipButton) {
        flipButton.style.display = 'flex';
    }
    
    // Обновление статуса мобильного
    window.addEventListener('resize', function() {
        isMobile = window.innerWidth <= 480;
        if (isMobile && flipButton) {
            flipButton.style.display = 'flex';
        }
    });
});