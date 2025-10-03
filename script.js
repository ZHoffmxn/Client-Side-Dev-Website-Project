document.addEventListener('DOMContentLoaded', function() {
    initThemeToggle();
    initHeroCarousel();
    initClassFilter();
    initTestimonialSlider();
    initWaitlistForms();
    initFooterYear();
    initCookieConsent();
});

// Theme Toggle Functionality
function initThemeToggle() {
    const themeToggle = document.getElementById('theme-toggle');
    if (!themeToggle) return; // Safety check
    
    const themeIcon = themeToggle.querySelector('i');
    
    if (localStorage.getItem('theme') === 'dark' || 
        (!localStorage.getItem('theme') && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
        document.body.classList.add('dark-mode');
        themeIcon.classList.remove('fa-moon');
        themeIcon.classList.add('fa-sun');
    }
    
    themeToggle.addEventListener('click', function() {
        document.body.classList.toggle('dark-mode');
        
        if (document.body.classList.contains('dark-mode')) {
            themeIcon.classList.remove('fa-moon');
            themeIcon.classList.add('fa-sun');
            localStorage.setItem('theme', 'dark');
        } else {
            themeIcon.classList.remove('fa-sun');
            themeIcon.classList.add('fa-moon');
            localStorage.setItem('theme', 'light');
        }
    });
}

    const navLinks = document.querySelectorAll('.nav-link, .dropdown-item');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            if (href && href.startsWith('#')) {
                e.preventDefault();
                const targetId = href.substring(1);
                const targetElement = document.getElementById(targetId);
                
                if (targetElement) {
                    mobileMenu.classList.remove('active');
                    
                    const icon = mobileMenuButton.querySelector('i');
                    if (icon) {
                        icon.classList.remove('fa-times');
                        icon.classList.add('fa-bars');
                    }
                    
                    window.scrollTo({
                        top: targetElement.offsetTop - 80,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });

// Hero Carousel Functionality
function initHeroCarousel() {
    const slides = document.querySelectorAll('.carousel-slide');
    const dots = document.querySelectorAll('.carousel-dot');
    
    if (!slides.length || !dots.length) return; // Safety check
    
    let currentSlide = 0;
    let slideInterval;
    
    function showSlide(index) {
        slides.forEach(slide => slide.classList.remove('active'));
        dots.forEach(dot => dot.classList.remove('active'));
        
        slides[index].classList.add('active');
        dots[index].classList.add('active');
        
        currentSlide = index;
    }
    
    function startSlideInterval() {
        slideInterval = setInterval(() => {
            const nextSlide = (currentSlide + 1) % slides.length;
            showSlide(nextSlide);
        }, 5000);
    }
    
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            clearInterval(slideInterval);
            showSlide(index);
            startSlideInterval();
        });
    });
    
    startSlideInterval();
}

// Class Filter Functionality
function initClassFilter() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const classCards = document.querySelectorAll('.class-card');
    
    if (!filterButtons.length || !classCards.length) return; // Safety check
    
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            filterButtons.forEach(btn => btn.classList.remove('active'));
            
            button.classList.add('active');
            
            const filter = button.getAttribute('data-filter');
            
            classCards.forEach(card => {
                if (filter === 'all' || card.getAttribute('data-category') === filter) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });
    
    const bookButtons = document.querySelectorAll('.book-class-btn');
    
    bookButtons.forEach(button => {
        button.addEventListener('click', function() {
            const className = this.parentElement.querySelector('h3').textContent;
        });
    });
}

// Testimonial Slider Functionality
function initTestimonialSlider() {
    const slides = document.querySelectorAll('.testimonial-slide');
    const prevButton = document.getElementById('prev-testimonial');
    const nextButton = document.getElementById('next-testimonial');
    const dots = document.querySelectorAll('.testimonial-dot');
    
    if (!slides.length || !prevButton || !nextButton || !dots.length) return; 
    
    let currentSlide = 0;

    function showTestimonial(index) {
        slides.forEach(slide => slide.classList.remove('active'));
        dots.forEach(dot => dot.classList.remove('active'));
        
        slides[index].classList.add('active');
        dots[index].classList.add('active');
        
        currentSlide = index;
    }
    
    prevButton.addEventListener('click', () => {
        const prevSlide = (currentSlide - 1 + slides.length) % slides.length;
        showTestimonial(prevSlide);
    });
    
    nextButton.addEventListener('click', () => {
        const nextSlide = (currentSlide + 1) % slides.length;
        showTestimonial(nextSlide);
    });
    
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            showTestimonial(index);
        });
    });
}

// Waitlist Forms Functionality
function initWaitlistForms() {
    const miniForm = document.getElementById('mini-waitlist-form');
    const mainForm = document.getElementById('waitlist-form');
    const submitBtn = document.getElementById('waitlist-submit-btn');
    
    if (miniForm) {
        miniForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = this.querySelector('input[name="email"]').value;
            
            showToast('Thank you for your interest! Please complete the full form below.', 'success');
            
            const mainFormElement = document.getElementById('waitlist');
            
            if (mainFormElement) {
                window.scrollTo({
                    top: mainFormElement.offsetTop - 80,
                    behavior: 'smooth'
                });
                
                const emailInput = document.getElementById('email');
                if (emailInput) {
                    emailInput.value = email;
                }
            }

            this.reset();
        });
    }
    
    // Main waitlist form
    if (mainForm && submitBtn) {
        mainForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';
            submitBtn.disabled = true;
            
            const formData = {
                firstName: document.getElementById('first-name').value,
                lastName: document.getElementById('last-name').value,
                email: document.getElementById('email').value,
                fitnessGoals: document.getElementById('fitness-goals').value
            };

            setTimeout(() => {

                submitBtn.innerHTML = '<i class="fas fa-check"></i> You\'re on the list!';
                submitBtn.classList.add('success');
                
                showToast('Thank you for joining our waitlist. We\'ll be in touch soon!', 'success');
                
                setTimeout(() => {
                    mainForm.reset();
                    submitBtn.innerHTML = 'Join the Waitlist';
                    submitBtn.disabled = false;
                    submitBtn.classList.remove('success');
                }, 3000);
            }, 1500);
        });
    }
}

// Footer Year
function initFooterYear() {
    const yearElement = document.getElementById('current-year');
    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }
}

// Class booking functionality
function initClassBooking() {
    const fitnessClasses = [
        {
            id: 1,
            name: "Power HIIT Fusion",
            description: "High-intensity interval training designed to maximize calorie burn and improve cardio endurance.",
            category: "hiit",
            duration: 45,
            maxCapacity: 20
        },
        {
            id: 2,
            name: "Ultimate Strength Training",
            description: "Build muscle and improve overall body strength with our expert-guided strength training sessions.",
            category: "strength",
            duration: 60,
            maxCapacity: 15
        },
        {
            id: 3,
            name: "Mind & Body Yoga",
            description: "Find balance, improve flexibility and reduce stress with our holistic yoga sessions.",
            category: "yoga",
            duration: 55,
            maxCapacity: 25
        }
    ];

    const classSchedules = [
        {
            id: 1,
            classId: 1,
            date: new Date("2025-04-10"),
            startTime: "09:00",
            bookings: 5
        },
        {
            id: 2,
            classId: 1,
            date: new Date("2025-04-11"),
            startTime: "18:00",
            bookings: 12
        },
        {
            id: 3,
            classId: 2,
            date: new Date("2025-04-10"),
            startTime: "11:00",
            bookings: 7
        },
        {
            id: 4,
            classId: 2,
            date: new Date("2025-04-12"),
            startTime: "10:00",
            bookings: 10
        },
        {
            id: 5,
            classId: 3,
            date: new Date("2025-04-11"),
            startTime: "08:00",
            bookings: 15
        },
        {
            id: 6,
            classId: 3,
            date: new Date("2025-04-12"),
            startTime: "16:00",
            bookings: 20
        }
    ];

    const bookClassButtons = document.querySelectorAll('.book-class-btn');
    
    bookClassButtons.forEach(button => {
        button.addEventListener('click', function() {
            const classCard = this.closest('.class-card');
            const classId = parseInt(classCard.getAttribute('data-class-id'));
            
            openBookingModal(classId);
        });
    });

    function openBookingModal(classId) {
        const fitnessClass = fitnessClasses.find(c => c.id === classId);
        if (!fitnessClass) return;
        
        let bookingModal = document.getElementById('booking-modal');
        
        if (!bookingModal) {
            bookingModal = document.createElement('div');
            bookingModal.id = 'booking-modal';
            bookingModal.className = 'booking-modal modal';
            
            document.body.appendChild(bookingModal);
        }
        
        let categoryClass = '';
        if (fitnessClass.category === 'hiit') categoryClass = 'red';
        if (fitnessClass.category === 'strength') categoryClass = 'blue';
        if (fitnessClass.category === 'yoga') categoryClass = 'green';
        
        const availableSchedules = classSchedules.filter(schedule => schedule.classId === classId);
        
        const schedulesByDate = {};
        const today = new Date();

        for (let i = 0; i < 7; i++) {
            const date = new Date(today);
            date.setDate(today.getDate() + i);
            const dateStr = date.toISOString().split('T')[0];
            schedulesByDate[dateStr] = [];
        }

        availableSchedules.forEach(schedule => {
            const dateStr = schedule.date.toISOString().split('T')[0];
            if (!schedulesByDate[dateStr]) {
              schedulesByDate[dateStr] = [];
            }
            schedulesByDate[dateStr].push(schedule);
        });
        
        let dateOptionsHtml = '';
        let firstDate = '';
        
        Object.keys(schedulesByDate).forEach((dateStr, index) => {
            const date = new Date(dateStr);
            const formattedDate = date.toLocaleDateString('en-US', { 
                weekday: 'short', 
                month: 'short', 
                day: 'numeric' 
            });
            
            const isSelected = index === 0;
            if (index === 0) firstDate = dateStr;
            
            dateOptionsHtml += `
                <div class="date-option ${isSelected ? 'selected' : ''}" data-date="${dateStr}">
                    <div class="day">${date.toLocaleDateString('en-US', { weekday: 'short' })}</div>
                    <div class="date">${date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</div>
                </div>
            `;
        });
        
        let timeOptionsHtml = '';
        
        if (firstDate && schedulesByDate[firstDate]) {
            schedulesByDate[firstDate].forEach(schedule => {
                const availableSpots = fitnessClass.maxCapacity - schedule.bookings;
                const isDisabled = availableSpots <= 0;
                
                timeOptionsHtml += `
                    <div class="time-option ${isDisabled ? 'disabled' : ''}" data-schedule-id="${schedule.id}">
                        <div class="time">${schedule.startTime}</div>
                        <div class="availability">${availableSpots} spots left</div>
                    </div>
                `;
            });
        }
        
        bookingModal.innerHTML = `
            <div class="booking-modal-content">
                <span class="close-modal">&times;</span>
                
                <div class="booking-class-details">
                    <h2 class="booking-class-title">${fitnessClass.name}</h2>
                    <span class="booking-class-tag ${categoryClass}">${fitnessClass.category}</span>
                    <p class="booking-class-description">${fitnessClass.description}</p>
                    <div class="booking-class-info">
                        <div class="booking-info-item">
                            <i class="fas fa-clock"></i>
                            <span>${fitnessClass.duration} minutes</span>
                        </div>
                        <div class="booking-info-item">
                            <i class="fas fa-users"></i>
                            <span>Max ${fitnessClass.maxCapacity} people</span>
                        </div>
                    </div>
                </div>
                
                <div class="booking-form">
                    <div class="booking-date-select">
                        <label>Select Date:</label>
                        <div class="date-grid">
                            ${dateOptionsHtml}
                        </div>
                    </div>
                    
                    <div class="time-select">
                        <label>Select Time:</label>
                        <div class="time-grid" id="time-options">
                            ${timeOptionsHtml}
                        </div>
                    </div>
                    
                    <div class="booking-details-form">
                        <div class="form-group">
                            <label for="booking-name">Full Name</label>
                            <input type="text" id="booking-name" name="booking-name" required>
                        </div>
                        <div class="form-group">
                            <label for="booking-email">Email Address</label>
                            <input type="email" id="booking-email" name="booking-email" required>
                        </div>
                        <button id="booking-submit-btn" class="booking-submit-btn" disabled>Book Class</button>
                    </div>
                </div>
            </div>
        `;
        
        openModal(bookingModal);
        
        const closeButton = bookingModal.querySelector('.close-modal');
        const dateOptions = bookingModal.querySelectorAll('.date-option');
        const timeOptions = bookingModal.querySelectorAll('.time-option');
        const bookingSubmitBtn = document.getElementById('booking-submit-btn');
        
        closeButton.addEventListener('click', function() {
            closeModal(bookingModal);
            showToast(`You've booked a ${className} class!`, 'success');
        });
        
        dateOptions.forEach(option => {
            option.addEventListener('click', function() {
                const selectedDate = this.getAttribute('data-date');
                
                dateOptions.forEach(opt => opt.classList.remove('selected'));
                
                this.classList.add('selected');

                updateTimeOptions(selectedDate, fitnessClass.id, fitnessClass.maxCapacity, schedulesByDate);
            });
        });
        
        timeOptions.forEach(option => {
            if (!option.classList.contains('disabled')) {
                option.addEventListener('click', function() {
                    timeOptions.forEach(opt => opt.classList.remove('selected'));
                    
                    this.classList.add('selected');
                    
                    bookingSubmitBtn.disabled = false;
                });
            }
        });
        
        bookingSubmitBtn.addEventListener('click', function() {
            const bookingName = document.getElementById('booking-name').value;
            const bookingEmail = document.getElementById('booking-email').value;
            const selectedTime = bookingModal.querySelector('.time-option.selected');
            
            if (!bookingName || !bookingEmail || !selectedTime) {
                showToast('Please fill in all required fields', 'error');
                return;
            }
            
            const scheduleId = parseInt(selectedTime.getAttribute('data-schedule-id'));
            
            processBooking(scheduleId, bookingName, bookingEmail, fitnessClass.name, classSchedules);
        });
    }

    function updateTimeOptions(dateStr, classId, maxCapacity, schedulesByDate) {
        const timeOptionsContainer = document.getElementById('time-options');
        if (!timeOptionsContainer) return;
    
        const schedules = schedulesByDate[dateStr] || [];
    
        let timeOptionsHtml = '';
    
        if (schedules.length === 0) {
            timeOptionsHtml = '<p class="no-slots">No classes available for this day.</p>';
        } else {
            schedules.forEach(schedule => {
                const availableSpots = maxCapacity - schedule.bookings;
                const isDisabled = availableSpots <= 0;
    
                timeOptionsHtml += `
                    <div class="time-option ${isDisabled ? 'disabled' : ''}" data-schedule-id="${schedule.id}">
                        <div class="time">${schedule.startTime}</div>
                        <div class="availability">${availableSpots} spots left</div>
                    </div>
                `;
            });
        }
    
        timeOptionsContainer.innerHTML = timeOptionsHtml;
    
        const timeOptions = timeOptionsContainer.querySelectorAll('.time-option');
        const bookingSubmitBtn = document.getElementById('booking-submit-btn');
    
        if (bookingSubmitBtn) bookingSubmitBtn.disabled = true;
    
        timeOptions.forEach(option => {
            if (!option.classList.contains('disabled')) {
                option.addEventListener('click', function () {
                    timeOptions.forEach(opt => opt.classList.remove('selected'));
                    this.classList.add('selected');
                    if (bookingSubmitBtn) bookingSubmitBtn.disabled = false;
                });
            }
        });
    }    

    function processBooking(scheduleId, customerName, customerEmail, className, classSchedules) {
        const schedule = classSchedules.find(s => s.id === scheduleId);
        if (!schedule) return;
        
        schedule.bookings += 1;
        
        const bookingModal = document.getElementById('booking-modal');
        closeModal(bookingModal);
        
        showToast(`You've booked a ${className} class!`, 'success');
    }

    function openModal(modal) {
        if (modal) {
            modal.style.display = 'block';
            document.body.style.overflow = 'hidden';
        }
    }

    function closeModal(modal) {
        if (modal) {
            modal.style.display = 'none';
            document.body.style.overflow = '';
        }
    }
}

document.addEventListener('DOMContentLoaded', function() {
    const bookClassButtons = document.querySelectorAll('.book-class-btn');
    if (bookClassButtons.length > 0) {
        initClassBooking();
    }
});