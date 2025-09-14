// انتظار تحميل الصفحة بالكامل
document.addEventListener('DOMContentLoaded', function() {
    // بوت الدردشة
    const chatbotContainer = document.querySelector('.chatbot-container');
    const chatbotToggle = document.querySelector('.chatbot-toggle');
    const closeChatbot = document.querySelector('.close-chatbot');
    const chatInput = document.getElementById('chat-input');
    const sendButton = document.getElementById('send-message');
    const chatMessages = document.querySelector('.chatbot-messages');
    
    // نافذة العرض التفصيلي للمنتجات
    const productModal = document.createElement('div');
    productModal.className = 'product-modal';
    productModal.innerHTML = `
        <div class="modal-overlay"></div>
        <div class="modal-content">
            <div class="modal-header">
                <button class="close-modal"><i class="fas fa-times"></i></button>
                <h2 class="modal-title">تفاصيل المنتج</h2>
            </div>
            <div class="modal-body">
                <div class="modal-image">
                    <img src="" alt="صورة المنتج">
                </div>
                <div class="modal-info">
                    <h3 class="modal-product-title"></h3>
                    <p class="modal-product-description"></p>
                    <div class="modal-product-price"></div>
                    <div class="modal-product-details">
                        <h4>تفاصيل إضافية:</h4>
                        <ul>
                            <li>مكونات طبيعية 100%</li>
                            <li>مصنوعة يدوياً بأعلى جودة</li>
                            <li>مميزات خاصة بالمنتج</li>
                        </ul>
                    </div>
                    <div class="modal-actions">
                        <button class="btn add-to-cart">أضف للسلة</button>
                        <button class="btn order-now">اطلب الآن</button>
                    </div>
                </div>
            </div>
        </div>
    `;
    document.body.appendChild(productModal);
    
    const modalOverlay = productModal.querySelector('.modal-overlay');
    const modalContent = productModal.querySelector('.modal-content');
    const closeModal = productModal.querySelector('.close-modal');
    const modalImage = productModal.querySelector('.modal-image img');
    const modalTitle = productModal.querySelector('.modal-product-title');
    const modalDescription = productModal.querySelector('.modal-product-description');
    const modalPrice = productModal.querySelector('.modal-product-price');
    
    // فتح وإغلاق النافذة المنبثقة
    function openModal(item) {
        const img = item.querySelector('img');
        const title = item.querySelector('h3').textContent;
        const description = item.querySelector('p').textContent;
        const price = item.querySelector('.price').textContent;
        
        modalImage.src = img.src;
        modalImage.alt = img.alt;
        modalTitle.textContent = title;
        modalDescription.textContent = description;
        modalPrice.innerHTML = `<span class="price-label">السعر:</span> ${price}`;
        
        productModal.style.display = 'flex';
        setTimeout(() => {
            modalContent.classList.add('show');
        }, 10);
        document.body.style.overflow = 'hidden';
    }
    
    function closeModalFunc() {
        modalContent.classList.remove('show');
        setTimeout(() => {
            productModal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }, 300);
    }
    
    closeModal.addEventListener('click', closeModalFunc);
    modalOverlay.addEventListener('click', closeModalFunc);
    
    // إضافة مستمع للنقر على عناصر القائمة
    document.querySelectorAll('.menu-item').forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            openModal(this);
        });
    });
    
    // فتح/إغلاق بوت الدردشة
    chatbotToggle.addEventListener('click', function() {
        chatbotContainer.style.display = 'flex';
        chatbotToggle.style.display = 'none';
        chatInput.focus();
    });
    
    closeChatbot.addEventListener('click', function() {
        chatbotContainer.style.display = 'none';
        chatbotToggle.style.display = 'flex';
    });
    
    // إرسال رسالة
    function sendMessage() {
        const message = chatInput.value.trim();
        if (message === '') return;
        
        // إضافة رسالة المستخدم
        const userMessage = document.createElement('div');
        userMessage.className = 'chatbot-message user';
        userMessage.innerHTML = `<p>${message}</p>`;
        chatMessages.appendChild(userMessage);
        
        // مسح حقل الإدخال
        chatInput.value = '';
        
        // التمرير إلى أسفل
        chatMessages.scrollTop = chatMessages.scrollHeight;
        
        // محاكاة رد البوت
        setTimeout(() => {
            const botMessage = document.createElement('div');
            botMessage.className = 'chatbot-message bot';
            
            // ردود محددة مسبقاً
            let botResponse;
            if (message.includes('مرحبا') || message.includes('أهلا')) {
                botResponse = 'مرحباً بك في مقهى النهر الهادئ! كيف يمكنني مساعدتك اليوم؟';
            } else if (message.includes('قائمة') || message.includes('الطعام')) {
                botResponse = 'قمنا بتجهيز أفضل أنواع القهوة والشاي والمعجنات. يمكنك الاطلاع على القائمة الكاملة من قسم "القائمة" في الموقع.';
            } else if (message.includes('ساعات') || message.includes('وقت')) {
                botResponse = 'نحن مفتوحون من السبت إلى الخميس: 7 صباحاً - 11 مساءً، وفي الجمعة: 4 مساءً - 11 مساءً.';
            } else if (message.includes('عنوان') || message.includes('موقع')) {
                botResponse = 'موقعنا في شارع الملك فهد، حي النخيل، الرياض. يمكنك استخدام خرائط جوجل للوصول إلينا.';
            } else {
                botResponse = 'شكراً لرسالتك. هل هناك شيء آخر يمكنني مساعدتك فيه؟';
            }
            
            botMessage.innerHTML = `<p>${botResponse}</p>`;
            chatMessages.appendChild(botMessage);
            chatMessages.scrollTop = chatMessages.scrollHeight;
        }, 1000);
    }
    
    // إضافة مستمع للنقر على زر الإرسال
    sendButton.addEventListener('click', sendMessage);
    
    // إضافة مستمع لضغط Enter في حقل الإدخال
    chatInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            sendMessage();
        }
    });
    
    // تحسين القائمة المنسدلة
    const dropdowns = document.querySelectorAll('.dropdown');
    
    dropdowns.forEach(dropdown => {
        const dropdownContent = dropdown.querySelector('.dropdown-content');
        
        // إغلاق القائمة المنسدلة عند النقر خارجها
        document.addEventListener('click', function(event) {
            if (!dropdown.contains(event.target)) {
                dropdownContent.style.display = 'none';
            }
        });
        
        // فتح القائمة عند التمرير فوقها
        dropdown.addEventListener('mouseenter', function() {
            dropdownContent.style.display = 'block';
        });
        
        dropdown.addEventListener('mouseleave', function() {
            dropdownContent.style.display = 'none';
        });
    });

    // إضافة تأثير التمرير السلس
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();

            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 20,
                    behavior: 'smooth'
                });
            }
        });
    });

    // إضافة تأثير ظهور العناصر عند التمرير
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // تطبيق التأثير على العناصر
    document.querySelectorAll('.feature, .content').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
        observer.observe(el);
    });
});