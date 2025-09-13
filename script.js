// DOM Elements
const appointmentForm = document.getElementById('appointmentForm');
const successModal = document.getElementById('successModal');
const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
const nav = document.querySelector('.nav');

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeDateInput();
    initializeFormValidation();
    initializeSmoothScrolling();
    initializeMobileMenu();
    initializeAnimations();
});

// Set minimum date to today for the date input
function initializeDateInput() {
    const dateInput = document.getElementById('fecha');
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    
    const minDate = tomorrow.toISOString().split('T')[0];
    dateInput.setAttribute('min', minDate);
    
    // Disable Sundays
    dateInput.addEventListener('change', function() {
        const selectedDate = new Date(this.value);
        const dayOfWeek = selectedDate.getDay();
        
        if (dayOfWeek === 0) { // Sunday
            alert('Los domingos no hay atención. Por favor selecciona otro día.');
            this.value = '';
        }
    });
}

// Form validation and submission
function initializeFormValidation() {
    appointmentForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        if (validateForm()) {
            submitAppointment();
        }
    });
    
    // Real-time validation
    const inputs = appointmentForm.querySelectorAll('input, select, textarea');
    inputs.forEach(input => {
        input.addEventListener('blur', validateField);
        input.addEventListener('input', clearFieldError);
    });
}

// Validate individual field
function validateField(e) {
    const field = e.target;
    const value = field.value.trim();
    
    clearFieldError(e);
    
    switch(field.id) {
        case 'nombre':
            if (!value) {
                showFieldError(field, 'El nombre es requerido');
                return false;
            }
            if (value.length < 2) {
                showFieldError(field, 'El nombre debe tener al menos 2 caracteres');
                return false;
            }
            break;
            
        case 'telefono':
            if (!value) {
                showFieldError(field, 'El teléfono es requerido');
                return false;
            }
            if (!/^[\d\s\-\+\(\)]{10,}$/.test(value)) {
                showFieldError(field, 'Ingresa un número de teléfono válido');
                return false;
            }
            break;
            
        case 'email':
            if (value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
                showFieldError(field, 'Ingresa un email válido');
                return false;
            }
            break;
            
        case 'fecha':
            if (!value) {
                showFieldError(field, 'La fecha es requerida');
                return false;
            }
            
            const selectedDate = new Date(value);
            const today = new Date();
            today.setHours(0, 0, 0, 0);
            
            if (selectedDate <= today) {
                showFieldError(field, 'Selecciona una fecha futura');
                return false;
            }
            
            if (selectedDate.getDay() === 0) {
                showFieldError(field, 'Los domingos no hay atención');
                return false;
            }
            break;
            
        case 'hora':
            if (!value) {
                showFieldError(field, 'La hora es requerida');
                return false;
            }
            break;
            
        case 'servicio':
            if (!value) {
                showFieldError(field, 'Selecciona un tipo de consulta');
                return false;
            }
            break;
    }
    
    return true;
}

// Show field error
function showFieldError(field, message) {
    field.style.borderColor = '#D32F2F';
    
    // Remove existing error message
    const existingError = field.parentNode.querySelector('.error-message');
    if (existingError) {
        existingError.remove();
    }
    
    // Add new error message
    const errorDiv = document.createElement('div');
    errorDiv.className = 'error-message';
    errorDiv.style.color = '#D32F2F';
    errorDiv.style.fontSize = '0.875rem';
    errorDiv.style.marginTop = '0.25rem';
    errorDiv.textContent = message;
    
    field.parentNode.appendChild(errorDiv);
}

// Clear field error
function clearFieldError(e) {
    const field = e.target;
    field.style.borderColor = '#F5F5F5';
    
    const errorMessage = field.parentNode.querySelector('.error-message');
    if (errorMessage) {
        errorMessage.remove();
    }
}

// Validate entire form
function validateForm() {
    const requiredFields = ['nombre', 'telefono', 'fecha', 'hora', 'servicio'];
    let isValid = true;
    
    requiredFields.forEach(fieldId => {
        const field = document.getElementById(fieldId);
        const fieldValid = validateField({ target: field });
        if (!fieldValid) {
            isValid = false;
        }
    });
    
    // Validate email if provided
    const emailField = document.getElementById('email');
    if (emailField.value.trim()) {
        const emailValid = validateField({ target: emailField });
        if (!emailValid) {
            isValid = false;
        }
    }
    
    return isValid;
}

// Submit appointment
function submitAppointment() {
    // Show loading state
    const submitBtn = appointmentForm.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Enviando...';
    submitBtn.disabled = true;
    
    // Simulate API call
    setTimeout(() => {
        // Reset button
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
        
        // Store appointment data
        const appointmentData = {
            id: Date.now().toString(),
            nombre: document.getElementById('nombre').value,
            telefono: document.getElementById('telefono').value,
            email: document.getElementById('email').value,
            fecha: document.getElementById('fecha').value,
            hora: document.getElementById('hora').value,
            servicio: document.getElementById('servicio').value,
            motivo: document.getElementById('motivo').value,
            status: 'pending',
            timestamp: new Date().toISOString()
        };
        
        // Save to localStorage
        saveAppointment(appointmentData);
        
        // Show success modal
        showSuccessModal();
        
        // Reset form
        appointmentForm.reset();
        
        console.log('Cita agendada:', appointmentData);
        
    }, 2000);
}

// Show success modal
function showSuccessModal() {
    successModal.classList.add('show');
    document.body.style.overflow = 'hidden';
}

// Close modal
function closeModal() {
    successModal.classList.remove('show');
    document.body.style.overflow = 'auto';
}

// Close modal when clicking outside
successModal.addEventListener('click', function(e) {
    if (e.target === successModal) {
        closeModal();
    }
});

// Close modal with Escape key
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && successModal.classList.contains('show')) {
        closeModal();
    }
});

// Smooth scrolling for navigation links
function initializeSmoothScrolling() {
    const navLinks = document.querySelectorAll('a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = targetSection.offsetTop - headerHeight - 20;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
                
                // Close mobile menu if open
                if (nav.classList.contains('active')) {
                    toggleMobileMenu();
                }
            }
        });
    });
}

// Mobile menu functionality
function initializeMobileMenu() {
    mobileMenuToggle.addEventListener('click', toggleMobileMenu);
    
    // Close menu when clicking outside
    document.addEventListener('click', function(e) {
        if (!nav.contains(e.target) && !mobileMenuToggle.contains(e.target)) {
            if (nav.classList.contains('active')) {
                toggleMobileMenu();
            }
        }
    });
}

function toggleMobileMenu() {
    nav.classList.toggle('active');
    mobileMenuToggle.classList.toggle('active');
    
    // Update icon
    const icon = mobileMenuToggle.querySelector('i');
    if (nav.classList.contains('active')) {
        icon.className = 'fas fa-times';
    } else {
        icon.className = 'fas fa-bars';
    }
}

// Initialize animations and scroll effects
function initializeAnimations() {
    // Intersection Observer for fade-in animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe elements for animation
    const animatedElements = document.querySelectorAll('.service-card, .info-card, .contact-item');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
    
    // Header scroll effect
    let lastScrollTop = 0;
    const header = document.querySelector('.header');
    
    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        if (scrollTop > lastScrollTop && scrollTop > 100) {
            // Scrolling down
            header.style.transform = 'translateY(-100%)';
        } else {
            // Scrolling up
            header.style.transform = 'translateY(0)';
        }
        
        lastScrollTop = scrollTop;
    });
}

// Form auto-save functionality (saves to localStorage)
function initializeAutoSave() {
    const formFields = appointmentForm.querySelectorAll('input, select, textarea');
    
    // Load saved data
    formFields.forEach(field => {
        const savedValue = localStorage.getItem(`appointment_${field.id}`);
        if (savedValue && field.type !== 'date') {
            field.value = savedValue;
        }
    });
    
    // Save data on input
    formFields.forEach(field => {
        field.addEventListener('input', function() {
            localStorage.setItem(`appointment_${this.id}`, this.value);
        });
    });
    
    // Clear saved data on successful submission
    appointmentForm.addEventListener('submit', function() {
        formFields.forEach(field => {
            localStorage.removeItem(`appointment_${field.id}`);
        });
    });
}

// Initialize auto-save
initializeAutoSave();

// Utility functions
function formatDate(date) {
    return new Date(date).toLocaleDateString('es-ES', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
}

function formatTime(time) {
    const [hours, minutes] = time.split(':');
    const hour = parseInt(hours);
    const ampm = hour >= 12 ? 'PM' : 'AM';
    const displayHour = hour % 12 || 12;
    return `${displayHour}:${minutes} ${ampm}`;
}

// Add some interactive features
document.addEventListener('DOMContentLoaded', function() {
    // Add hover effects to buttons
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(btn => {
        btn.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px)';
        });
        
        btn.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
    
    // Add click effect to service cards
    const serviceCards = document.querySelectorAll('.service-card');
    serviceCards.forEach(card => {
        card.addEventListener('click', function() {
            // Scroll to appointment section
            document.getElementById('agendar').scrollIntoView({
                behavior: 'smooth'
            });
            
            // Pre-select the service if possible
            const cardTitle = this.querySelector('h3').textContent;
            const serviceSelect = document.getElementById('servicio');
            const options = serviceSelect.querySelectorAll('option');
            
            options.forEach(option => {
                if (option.textContent.includes(cardTitle)) {
                    serviceSelect.value = option.value;
                }
            });
        });
    });
});

// Add loading animation for the page
window.addEventListener('load', function() {
    document.body.classList.add('loaded');
});

// Appointments Management Functions
let appointments = [];
let currentFilter = 'all';

// Load appointments from localStorage
function loadAppointments() {
    const stored = localStorage.getItem('appointments');
    appointments = stored ? JSON.parse(stored) : [];
    displayAppointments();
}

// Save appointment to localStorage
function saveAppointment(appointmentData) {
    appointments.unshift(appointmentData);
    localStorage.setItem('appointments', JSON.stringify(appointments));
    displayAppointments();
}

// Display appointments based on current filter
function displayAppointments() {
    const appointmentsList = document.getElementById('appointmentsList');
    const noAppointments = document.getElementById('noAppointments');
    
    if (!appointmentsList) return;
    
    let filteredAppointments = appointments;
    
    if (currentFilter !== 'all') {
        filteredAppointments = appointments.filter(apt => apt.status === currentFilter);
    }
    
    if (filteredAppointments.length === 0) {
        appointmentsList.innerHTML = noAppointments.outerHTML;
        return;
    }
    
    appointmentsList.innerHTML = filteredAppointments.map(appointment => 
        createAppointmentCard(appointment)
    ).join('');
}

// Create appointment card HTML
function createAppointmentCard(appointment) {
    const statusText = {
        pending: 'Pendiente',
        confirmed: 'Confirmada',
        completed: 'Completada'
    };
    
    const statusIcon = {
        pending: 'clock',
        confirmed: 'check-circle',
        completed: 'check-double'
    };
    
    return `
        <div class="appointment-card ${appointment.status}" data-id="${appointment.id}">
            <div class="appointment-header">
                <div class="appointment-info">
                    <h4>${appointment.nombre}</h4>
                    <div class="appointment-date">
                        ${formatDate(appointment.fecha)} - ${formatTime(appointment.hora)}
                    </div>
                    <div class="appointment-service">${appointment.servicio}</div>
                </div>
                <div class="appointment-status ${appointment.status}">
                    <i class="fas fa-${statusIcon[appointment.status]}"></i>
                    ${statusText[appointment.status]}
                </div>
            </div>
            
            <div class="appointment-details">
                <div class="appointment-detail">
                    <i class="fas fa-phone"></i>
                    <span>${appointment.telefono}</span>
                </div>
                ${appointment.email ? `
                <div class="appointment-detail">
                    <i class="fas fa-envelope"></i>
                    <span>${appointment.email}</span>
                </div>
                ` : ''}
                ${appointment.motivo ? `
                <div class="appointment-detail">
                    <i class="fas fa-note-medical"></i>
                    <span>${appointment.motivo}</span>
                </div>
                ` : ''}
                <div class="appointment-detail">
                    <i class="fas fa-calendar-plus"></i>
                    <span>Agendada: ${new Date(appointment.timestamp).toLocaleDateString('es-ES')}</span>
                </div>
            </div>
            
            <div class="appointment-actions">
                ${appointment.status === 'pending' ? `
                    <button class="btn btn-primary" onclick="updateAppointmentStatus('${appointment.id}', 'confirmed')">
                        <i class="fas fa-check"></i>
                        Confirmar
                    </button>
                ` : ''}
                ${appointment.status === 'confirmed' ? `
                    <button class="btn btn-secondary" onclick="updateAppointmentStatus('${appointment.id}', 'completed')">
                        <i class="fas fa-check-double"></i>
                        Completar
                    </button>
                ` : ''}
                <button class="btn btn-danger" onclick="deleteAppointment('${appointment.id}')">
                    <i class="fas fa-trash"></i>
                    Eliminar
                </button>
            </div>
        </div>
    `;
}

// Update appointment status
function updateAppointmentStatus(appointmentId, newStatus) {
    const appointmentIndex = appointments.findIndex(apt => apt.id === appointmentId);
    if (appointmentIndex !== -1) {
        appointments[appointmentIndex].status = newStatus;
        localStorage.setItem('appointments', JSON.stringify(appointments));
        displayAppointments();
        
        const statusMessages = {
            confirmed: '¡Cita confirmada exitosamente!',
            completed: '¡Cita marcada como completada!'
        };
        
        showNotification(statusMessages[newStatus], 'success');
    }
}

// Delete appointment
function deleteAppointment(appointmentId) {
    if (confirm('¿Estás seguro de que deseas eliminar esta cita?')) {
        appointments = appointments.filter(apt => apt.id !== appointmentId);
        localStorage.setItem('appointments', JSON.stringify(appointments));
        displayAppointments();
        showNotification('Cita eliminada correctamente', 'info');
    }
}

// Filter appointments
function filterAppointments(filter) {
    currentFilter = filter;
    
    // Update filter buttons
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    document.querySelector(`[data-filter="${filter}"]`).classList.add('active');
    
    displayAppointments();
}

// Export appointments to CSV
function exportAppointments() {
    if (appointments.length === 0) {
        alert('No hay citas para exportar');
        return;
    }
    
    const csvContent = [
        ['Nombre', 'Teléfono', 'Email', 'Fecha', 'Hora', 'Servicio', 'Estado', 'Motivo'],
        ...appointments.map(apt => [
            apt.nombre,
            apt.telefono,
            apt.email || '',
            apt.fecha,
            apt.hora,
            apt.servicio,
            apt.status,
            apt.motivo || ''
        ])
    ].map(row => row.join(',')).join('\n');
    
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `citas_dr_leyva_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
    
    showNotification('Archivo exportado correctamente', 'success');
}

// Clear all appointments
function clearAllAppointments() {
    if (confirm('¿Estás seguro de que deseas eliminar todas las citas? Esta acción no se puede deshacer.')) {
        appointments = [];
        localStorage.removeItem('appointments');
        displayAppointments();
        showNotification('Historial de citas eliminado', 'info');
    }
}

// Show notification
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
        ${message}
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.classList.add('show');
    }, 100);
    
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Admin Authentication sistema
let isAdminLoggedIn = false;
const ADMIN_CREDENTIALS = {
    username: 'drleyva',
    password: 'admin2024'
};

// Check admin session on page load
function checkAdminSession() {
    const adminSession = localStorage.getItem('adminSession');
    if (adminSession) {
        const session = JSON.parse(adminSession);
        const now = new Date().getTime();
        
        // Session expires after 2 hours
        if (now - session.timestamp < 2 * 60 * 60 * 1000) {
            isAdminLoggedIn = true;
            showAdminElements();
        } else {
            localStorage.removeItem('adminSession');
        }
    }
}

// Show admin login modal
function showAdminLogin() {
    const modal = document.getElementById('adminLoginModal');
    modal.classList.add('show');
    document.body.style.overflow = 'hidden';
    
    // Clear previous values
    document.getElementById('adminUsername').value = '';
    document.getElementById('adminPassword').value = '';
    document.getElementById('loginError').style.display = 'none';
}

// Close admin login modal
function closeAdminLogin() {
    const modal = document.getElementById('adminLoginModal');
    modal.classList.remove('show');
    document.body.style.overflow = 'auto';
}

// Attempt admin login
function attemptAdminLogin() {
    const username = document.getElementById('adminUsername').value;
    const password = document.getElementById('adminPassword').value;
    const errorDiv = document.getElementById('loginError');
    
    if (username === ADMIN_CREDENTIALS.username && password === ADMIN_CREDENTIALS.password) {
        isAdminLoggedIn = true;
        
        // Save session
        const session = {
            timestamp: new Date().getTime(),
            user: username
        };
        localStorage.setItem('adminSession', JSON.stringify(session));
        
        showAdminElements();
        closeAdminLogin();
        showNotification('¡Bienvenido, Dr. Leyva!', 'success');
        
        // Scroll to appointments section
        setTimeout(() => {
            document.getElementById('mis-citas').scrollIntoView({ behavior: 'smooth' });
        }, 500);
        
    } else {
        errorDiv.textContent = 'Usuario o contraseña incorrectos';
        errorDiv.style.display = 'block';
        
        // Clear password field
        document.getElementById('adminPassword').value = '';
    }
}

// Show admin elements
function showAdminElements() {
    document.querySelectorAll('.admin-only').forEach(element => {
        element.style.display = element.tagName === 'SECTION' ? 'block' : 'inline-block';
    });
    
    // Replace login button with logout button
    const loginBtn = document.querySelector('.admin-login-btn');
    if (loginBtn) {
        loginBtn.outerHTML = `
            <button class="admin-logout-btn" onclick="adminLogout()">
                <i class="fas fa-sign-out-alt"></i>
                Cerrar Sesión
            </button>
        `;
    }
}

// Admin logout
function adminLogout() {
    if (confirm('¿Estás seguro de que deseas cerrar sesión?')) {
        isAdminLoggedIn = false;
        localStorage.removeItem('adminSession');
        
        // Update admin UI elements visibility
        const adminElements = document.querySelectorAll('.admin-only');
        adminElements.forEach(el => el.style.display = 'none');
        
        // Remove AI optimization panel button
        const aiOptimizationBtn = document.querySelector('.ai-admin-btn');
        if (aiOptimizationBtn) {
            aiOptimizationBtn.remove();
        }
        
        // Replace logout button with login button
        const logoutBtn = document.querySelector('.admin-logout-btn');
        if (logoutBtn) {
            logoutBtn.outerHTML = `
                <button class="admin-login-btn" onclick="showAdminLogin()">
                    <i class="fas fa-user-shield"></i>
                    Admin
                </button>
            `;
        }
        
        showNotification('Sesión cerrada correctamente', 'info');
        
        // Scroll to top
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}

// Mobile menu functionality
function toggleMobileMenu() {
    const nav = document.querySelector('.nav');
    const toggle = document.querySelector('.mobile-menu-toggle i');
    
    nav.classList.toggle('active');
    
    if (nav.classList.contains('active')) {
        toggle.classList.remove('fa-bars');
        toggle.classList.add('fa-times');
        document.body.style.overflow = 'hidden';
    } else {
        toggle.classList.remove('fa-times');
        toggle.classList.add('fa-bars');
        document.body.style.overflow = 'auto';
    }
}

// Close mobile menu when clicking on a link
function closeMobileMenu() {
    const nav = document.querySelector('.nav');
    const toggle = document.querySelector('.mobile-menu-toggle i');
    
    if (nav.classList.contains('active')) {
        nav.classList.remove('active');
        toggle.classList.remove('fa-times');
        toggle.classList.add('fa-bars');
        document.body.style.overflow = 'auto';
    }
}

// Medical Certificates Management
let certificates = JSON.parse(localStorage.getItem('medicalCertificates')) || [];

// Show certificate form modal
function showCertificateForm(type) {
    const modal = document.getElementById('certificateModal');
    const title = document.getElementById('certificateModalTitle');
    const typeInput = document.getElementById('certType');
    
    const titles = {
        'salud': 'Solicitar Certificado de Salud',
        'medico': 'Solicitar Certificado Médico',
        'deportivo': 'Solicitar Certificado Deportivo'
    };
    
    title.textContent = titles[type] || 'Solicitar Certificado Médico';
    typeInput.value = type;
    
    modal.classList.add('show');
    document.body.style.overflow = 'hidden';
    
    // Clear form
    document.getElementById('certificateForm').reset();
    document.getElementById('certOtherPurpose').style.display = 'none';
}

// Close certificate modal
function closeCertificateModal() {
    const modal = document.getElementById('certificateModal');
    modal.classList.remove('show');
    document.body.style.overflow = 'auto';
}

// Handle purpose selection change
document.addEventListener('change', function(e) {
    if (e.target.id === 'certPurpose') {
        const otherPurpose = document.getElementById('certOtherPurpose');
        if (e.target.value === 'otro') {
            otherPurpose.style.display = 'block';
            document.getElementById('certOtherPurposeText').required = true;
        } else {
            otherPurpose.style.display = 'none';
            document.getElementById('certOtherPurposeText').required = false;
        }
    }
});

// Auto-fill patient data from localStorage
function autoFillPatientData() {
    const savedData = JSON.parse(localStorage.getItem('patientPersonalData')) || {};
    
    if (Object.keys(savedData).length === 0) {
        showNotification('No hay datos guardados. Complete el formulario y sus datos se guardarán automáticamente.', 'info');
        return;
    }
    
    // Fill personal data
    if (savedData.firstName) document.getElementById('certPatientFirstName').value = savedData.firstName;
    if (savedData.lastName) document.getElementById('certPatientLastName').value = savedData.lastName;
    if (savedData.age) document.getElementById('certPatientAge').value = savedData.age;
    if (savedData.id) document.getElementById('certPatientId').value = savedData.id;
    if (savedData.address) document.getElementById('certPatientAddress').value = savedData.address;
    if (savedData.phone) document.getElementById('certPatientPhone').value = savedData.phone;
    if (savedData.email) document.getElementById('certPatientEmail').value = savedData.email;
    
    // Fill medical data if available
    if (savedData.weight) document.getElementById('certPatientWeight').value = savedData.weight;
    if (savedData.height) document.getElementById('certPatientHeight').value = savedData.height;
    if (savedData.temperature) document.getElementById('certPatientTemperature').value = savedData.temperature;
    if (savedData.systolic) document.getElementById('certPatientSystolic').value = savedData.systolic;
    if (savedData.diastolic) document.getElementById('certPatientDiastolic').value = savedData.diastolic;
    
    // Calculate BMI if weight and height are available
    if (savedData.weight && savedData.height) {
        calculateBMI();
    }
    
    showNotification('Datos personales cargados exitosamente', 'success');
}

// Calculate BMI automatically
function calculateBMI() {
    const weight = parseFloat(document.getElementById('certPatientWeight').value);
    const height = parseFloat(document.getElementById('certPatientHeight').value);
    
    if (weight && height && weight > 0 && height > 0) {
        const heightInMeters = height / 100;
        const bmi = weight / (heightInMeters * heightInMeters);
        const bmiField = document.getElementById('certPatientBMI');
        
        bmiField.value = bmi.toFixed(1);
        
        // Remove existing BMI status
        const existingStatus = bmiField.parentNode.querySelector('.bmi-status');
        if (existingStatus) {
            existingStatus.remove();
        }
        
        // Add BMI status indicator
        const bmiStatus = document.createElement('span');
        bmiStatus.className = 'bmi-status';
        
        if (bmi < 18.5) {
            bmiStatus.className += ' underweight';
            bmiStatus.textContent = 'Bajo peso';
        } else if (bmi >= 18.5 && bmi < 25) {
            bmiStatus.className += ' normal';
            bmiStatus.textContent = 'Normal';
        } else if (bmi >= 25 && bmi < 30) {
            bmiStatus.className += ' overweight';
            bmiStatus.textContent = 'Sobrepeso';
        } else {
            bmiStatus.className += ' obese';
            bmiStatus.textContent = 'Obesidad';
        }
        
        bmiField.parentNode.appendChild(bmiStatus);
    }
}

// Save patient data to localStorage
function savePatientData(formData) {
    const patientData = {
        firstName: formData.get('patientFirstName'),
        lastName: formData.get('patientLastName'),
        age: formData.get('patientAge'),
        id: formData.get('patientId'),
        address: formData.get('patientAddress'),
        phone: formData.get('patientPhone'),
        email: formData.get('patientEmail'),
        weight: formData.get('patientWeight'),
        height: formData.get('patientHeight'),
        temperature: formData.get('patientTemperature'),
        systolic: formData.get('patientSystolic'),
        diastolic: formData.get('patientDiastolic'),
        lastUpdated: new Date().toISOString()
    };
    
    localStorage.setItem('patientPersonalData', JSON.stringify(patientData));
}

// Submit certificate request
function submitCertificateRequest() {
    const form = document.getElementById('certificateForm');
    const formData = new FormData(form);
    
    if (!form.checkValidity()) {
        form.reportValidity();
        return;
    }
    
    // Save patient data for future use
    savePatientData(formData);
    
    const certificate = {
        id: 'CERT-' + Date.now(),
        type: formData.get('certificateType'),
        patientFirstName: formData.get('patientFirstName'),
        patientLastName: formData.get('patientLastName'),
        patientFullName: `${formData.get('patientFirstName')} ${formData.get('patientLastName')}`,
        patientAge: formData.get('patientAge'),
        patientId: formData.get('patientId'),
        patientAddress: formData.get('patientAddress'),
        patientPhone: formData.get('patientPhone'),
        patientEmail: formData.get('patientEmail'),
        patientWeight: formData.get('patientWeight') || '',
        patientHeight: formData.get('patientHeight') || '',
        patientTemperature: formData.get('patientTemperature') || '',
        patientBMI: formData.get('patientBMI') || '',
        patientSystolic: formData.get('patientSystolic') || '',
        patientDiastolic: formData.get('patientDiastolic') || '',
        purpose: formData.get('purpose'),
        otherPurpose: formData.get('otherPurpose') || '',
        notes: formData.get('notes') || '',
        status: 'pendiente',
        requestDate: new Date().toISOString(),
        completedDate: null
    };
    
    certificates.push(certificate);
    localStorage.setItem('medicalCertificates', JSON.stringify(certificates));
    
    closeCertificateModal();
    showNotification('Solicitud de certificado enviada exitosamente. Te contactaremos pronto.', 'success');
    
    if (isAdminLoggedIn) {
        loadCertificates();
    }
}

// Load certificates for admin
function loadCertificates() {
    const certificatesList = document.getElementById('certificates-list');
    if (!certificatesList) return;
    
    if (certificates.length === 0) {
        certificatesList.innerHTML = `
            <div class="no-certificates">
                <i class="fas fa-file-medical"></i>
                <p>No hay solicitudes de certificados</p>
            </div>
        `;
        return;
    }
    
    certificatesList.innerHTML = certificates.map(cert => `
        <div class="certificate-card ${cert.status}" data-status="${cert.status}">
            <div class="certificate-header">
                <div class="certificate-info">
                    <span class="certificate-type">${getCertificateTypeName(cert.type)}</span>
                    <h4>${cert.patientFullName}</h4>
                </div>
                <span class="certificate-status ${cert.status}">${cert.status}</span>
            </div>
            
            <div class="certificate-details">
                <div class="certificate-detail">
                    <i class="fas fa-id-card"></i>
                    <span>ID: ${cert.patientId}</span>
                </div>
                <div class="certificate-detail">
                    <i class="fas fa-birthday-cake"></i>
                    <span>Edad: ${cert.patientAge} años</span>
                </div>
                <div class="certificate-detail">
                    <i class="fas fa-map-marker-alt"></i>
                    <span>${cert.patientAddress}</span>
                </div>
                <div class="certificate-detail">
                    <i class="fas fa-phone"></i>
                    <span>${cert.patientPhone}</span>
                </div>
                <div class="certificate-detail">
                    <i class="fas fa-envelope"></i>
                    <span>${cert.patientEmail}</span>
                </div>
                ${cert.patientWeight ? `
                <div class="certificate-detail">
                    <i class="fas fa-weight"></i>
                    <span>Peso: ${cert.patientWeight} kg</span>
                </div>` : ''}
                ${cert.patientHeight ? `
                <div class="certificate-detail">
                    <i class="fas fa-ruler-vertical"></i>
                    <span>Talla: ${cert.patientHeight} cm</span>
                </div>` : ''}
                ${cert.patientBMI ? `
                <div class="certificate-detail">
                    <i class="fas fa-calculator"></i>
                    <span>IMC: ${cert.patientBMI}</span>
                </div>` : ''}
                ${cert.patientTemperature ? `
                <div class="certificate-detail">
                    <i class="fas fa-thermometer-half"></i>
                    <span>Temperatura: ${cert.patientTemperature}°C</span>
                </div>` : ''}
                ${cert.patientSystolic && cert.patientDiastolic ? `
                <div class="certificate-detail">
                    <i class="fas fa-heartbeat"></i>
                    <span>Tensión: ${cert.patientSystolic}/${cert.patientDiastolic} mmHg</span>
                </div>` : ''}
                <div class="certificate-detail">
                    <i class="fas fa-clipboard-list"></i>
                    <span>Propósito: ${getPurposeName(cert.purpose, cert.otherPurpose)}</span>
                </div>
                <div class="certificate-detail">
                    <i class="fas fa-calendar"></i>
                    <span>Solicitado: ${formatDate(cert.requestDate)}</span>
                </div>
            </div>
            
            ${cert.notes ? `<div class="certificate-notes"><strong>Observaciones:</strong> ${cert.notes}</div>` : ''}
            
            <div class="certificate-actions">
                ${cert.status === 'pendiente' ? `
                    <button class="btn btn-success" onclick="completeCertificate('${cert.id}')">
                        <i class="fas fa-check"></i>
                        Completar
                    </button>
                ` : ''}
                <button class="btn btn-primary" onclick="downloadCertificate('${cert.id}')">
                    <i class="fas fa-download"></i>
                    Descargar PDF
                </button>
                <button class="btn btn-danger" onclick="deleteCertificate('${cert.id}')">
                    <i class="fas fa-trash"></i>
                    Eliminar
                </button>
            </div>
        </div>
    `).join('');
}

// Get certificate type name
function getCertificateTypeName(type) {
    const names = {
        'salud': 'Certificado de Salud',
        'medico': 'Certificado Médico',
        'deportivo': 'Certificado Deportivo'
    };
    return names[type] || 'Certificado Médico';
}

// Get purpose name
function getPurposeName(purpose, otherPurpose) {
    const names = {
        'trabajo': 'Trabajo',
        'estudios': 'Estudios',
        'tramites': 'Trámites Oficiales',
        'deportes': 'Actividades Deportivas',
        'viaje': 'Viaje',
        'otro': otherPurpose || 'Otro'
    };
    return names[purpose] || purpose;
}

// Complete certificate
function completeCertificate(id) {
    const certIndex = certificates.findIndex(cert => cert.id === id);
    if (certIndex !== -1) {
        certificates[certIndex].status = 'completado';
        certificates[certIndex].completedDate = new Date().toISOString();
        localStorage.setItem('medicalCertificates', JSON.stringify(certificates));
        loadCertificates();
        showNotification('Certificado marcado como completado', 'success');
    }
}

// Delete certificate
function deleteCertificate(id) {
    if (confirm('¿Estás seguro de que deseas eliminar este certificado?')) {
        certificates = certificates.filter(cert => cert.id !== id);
        localStorage.setItem('medicalCertificates', JSON.stringify(certificates));
        loadCertificates();
        showNotification('Certificado eliminado', 'info');
    }
}

// Download certificate as PDF (placeholder)
function downloadCertificate(id) {
    const cert = certificates.find(c => c.id === id);
    if (!cert) return;
    
    // Create a simple text-based certificate content
    const content = `
CERTIFICADO MÉDICO
==================

Dr. Leyva - Consultas Médicas
Teléfono: +52 (55) 7443-0437

Tipo: ${getCertificateTypeName(cert.type)}
Fecha: ${formatDate(new Date().toISOString())}

DATOS DEL PACIENTE:
- Nombre: ${cert.patientFullName}
- Edad: ${cert.patientAge} años
- Identificación: ${cert.patientId}
- Dirección: ${cert.patientAddress}
- Teléfono: ${cert.patientPhone}
- Email: ${cert.patientEmail}

DATOS MÉDICOS:
${cert.patientWeight ? `- Peso: ${cert.patientWeight} kg` : ''}
${cert.patientHeight ? `- Talla: ${cert.patientHeight} cm` : ''}
${cert.patientBMI ? `- IMC: ${cert.patientBMI}` : ''}
${cert.patientTemperature ? `- Temperatura: ${cert.patientTemperature}°C` : ''}
${cert.patientSystolic && cert.patientDiastolic ? `- Tensión Arterial: ${cert.patientSystolic}/${cert.patientDiastolic} mmHg` : ''}

Propósito: ${getPurposeName(cert.purpose, cert.otherPurpose)}

${cert.notes ? `Observaciones: ${cert.notes}` : ''}

Este certificado se emite para los fines solicitados.

_________________________
Dr. Leyva
Cédula Profesional: 12345678
    `;
    
    // Create and download file
    const blob = new Blob([content], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Certificado_${cert.patientFullName.replace(/\s+/g, '_')}_${cert.id}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
    
    showNotification('Certificado descargado', 'success');
}

// Filter certificates
function filterCertificates(status) {
    const cards = document.querySelectorAll('.certificate-card');
    const filterBtns = document.querySelectorAll('.certificates-filters .filter-btn');
    
    // Update active filter button
    filterBtns.forEach(btn => {
        btn.classList.remove('active');
        if (btn.dataset.filter === status) {
            btn.classList.add('active');
        }
    });
    
    // Show/hide cards based on filter
    cards.forEach(card => {
        if (status === 'all' || card.dataset.status === status) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}

// Export certificates to CSV
function exportCertificates() {
    if (certificates.length === 0) {
        showNotification('No hay certificados para exportar', 'info');
        return;
    }
    
    const headers = ['ID', 'Tipo', 'Paciente', 'Edad', 'Identificación', 'Teléfono', 'Email', 'Propósito', 'Estado', 'Fecha Solicitud', 'Fecha Completado', 'Observaciones'];
    const csvContent = [
        headers.join(','),
        ...certificates.map(cert => [
            cert.id,
            getCertificateTypeName(cert.type),
            cert.patientName,
            cert.patientAge,
            cert.patientId,
            cert.patientPhone,
            cert.patientEmail,
            getPurposeName(cert.purpose, cert.otherPurpose),
            cert.status,
            formatDate(cert.requestDate),
            cert.completedDate ? formatDate(cert.completedDate) : '',
            cert.notes || ''
        ].map(field => `"${field}"`).join(','))
    ].join('\n');
    
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `certificados_medicos_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    showNotification('Certificados exportados exitosamente', 'success');
}

// Clear all certificates
function clearAllCertificates() {
    if (confirm('¿Estás seguro de que deseas eliminar todos los certificados? Esta acción no se puede deshacer.')) {
        certificates = [];
        localStorage.removeItem('medicalCertificates');
        loadCertificates();
        showNotification('Todos los certificados han sido eliminados', 'info');
    }
}

// Initialize appointments when page loads
document.addEventListener('DOMContentLoaded', function() {
    checkAdminSession();
    loadAppointments();
    loadCertificates();
    
    // Add event listeners for filter buttons (appointments)
    document.querySelectorAll('.appointments-filters .filter-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            filterAppointments(this.dataset.filter);
        });
    });
    
    // Add event listeners for filter buttons (certificates)
    document.querySelectorAll('.certificates-filters .filter-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            filterCertificates(this.dataset.filter);
        });
    });
    
    // Add BMI calculation listeners
    document.getElementById('certPatientWeight').addEventListener('input', calculateBMI);
    document.getElementById('certPatientHeight').addEventListener('input', calculateBMI);
    
    // Add Enter key support for admin login
    document.getElementById('adminLoginForm').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            e.preventDefault();
            attemptAdminLogin();
        }
    });
    
    // Mobile menu toggle
    document.querySelector('.mobile-menu-toggle').addEventListener('click', toggleMobileMenu);
    
    // Close mobile menu when clicking on nav links
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', closeMobileMenu);
    });
    
    // Close mobile menu when clicking admin buttons
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('admin-login-btn') || e.target.classList.contains('admin-logout-btn')) {
            closeMobileMenu();
        }
    });
    
    // Handle window resize
    window.addEventListener('resize', function() {
        if (window.innerWidth > 768) {
            const nav = document.querySelector('.nav');
            const toggle = document.querySelector('.mobile-menu-toggle i');
            
            nav.classList.remove('active');
            toggle.classList.remove('fa-times');
            toggle.classList.add('fa-bars');
            document.body.style.overflow = 'auto';
        }
    });
});

// Console welcome message
console.log(`
🏥 Consultas Dr. Leyva - Sistema de Citas
====================================
Versión: 1.0.0
Desarrollado con ❤️ para brindar la mejor experiencia médica
`);
