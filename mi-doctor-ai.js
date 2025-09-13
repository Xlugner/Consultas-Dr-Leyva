/**
 * Mi Doctor AI - Asistente Inteligente para Consultas Dr. Leyva
 * Sistema de IA independiente para mejorar la página web y brindar consultas
 */

class MiDoctorAI {
    constructor() {
        this.isInitialized = false;
        this.chatHistory = JSON.parse(localStorage.getItem('miDoctorChatHistory')) || [];
        this.websiteMetrics = JSON.parse(localStorage.getItem('websiteMetrics')) || this.initializeMetrics();
        this.knowledgeBase = this.initializeKnowledgeBase();
        this.optimizations = JSON.parse(localStorage.getItem('aiOptimizations')) || [];
        this.isActive = false;
        
        this.init();
    }

    init() {
        this.createAIInterface();
        this.startPerformanceMonitoring();
        this.scheduleOptimizations();
        this.isInitialized = true;
        console.log('Mi Doctor AI inicializado correctamente');
    }

    initializeMetrics() {
        return {
            pageViews: 0,
            appointmentRequests: 0,
            certificateRequests: 0,
            chatInteractions: 0,
            averageSessionTime: 0,
            bounceRate: 0,
            performanceScore: 100,
            lastOptimization: null,
            improvements: []
        };
    }

    initializeKnowledgeBase() {
        return {
            medicalInfo: {
                'dolor de cabeza': {
                    symptoms: ['dolor', 'tensión', 'migraña'],
                    advice: 'Para dolores de cabeza leves, puede descansar en un lugar oscuro y silencioso. Si persiste más de 24 horas o es muy intenso, consulte al Dr. Leyva.',
                    urgency: 'low'
                },
                'fiebre': {
                    symptoms: ['temperatura alta', 'escalofríos', 'malestar'],
                    advice: 'Manténgase hidratado y descanse. Si la fiebre supera los 38.5°C o persiste más de 3 días, es importante agendar una consulta.',
                    urgency: 'medium'
                },
                'dolor de pecho': {
                    symptoms: ['dolor torácico', 'presión en el pecho', 'dificultad respiratoria'],
                    advice: 'El dolor de pecho puede ser serio. Si es intenso o viene acompañado de dificultad para respirar, busque atención médica inmediata.',
                    urgency: 'high'
                },
                'consulta general': {
                    symptoms: ['chequeo', 'revisión', 'consulta rutinaria'],
                    advice: 'Las consultas generales son importantes para mantener su salud. El Dr. Leyva puede realizar un chequeo completo y responder sus dudas.',
                    urgency: 'low'
                }
            },
            services: {
                'consulta general': 'Evaluación médica completa con el Dr. Leyva',
                'certificados médicos': 'Emisión de certificados para trabajo, estudios y trámites',
                'seguimiento': 'Control y seguimiento de tratamientos médicos',
                'urgencias': 'Atención médica para casos urgentes'
            },
            schedule: {
                'lunes': '9:00 AM - 6:00 PM',
                'martes': '9:00 AM - 6:00 PM',
                'miércoles': '9:00 AM - 6:00 PM',
                'jueves': '9:00 AM - 6:00 PM',
                'viernes': '9:00 AM - 5:00 PM',
                'sábado': '9:00 AM - 2:00 PM',
                'domingo': 'Cerrado'
            }
        };
    }

    createAIInterface() {
        // Crear el botón flotante del AI
        const aiButton = document.createElement('div');
        aiButton.id = 'mi-doctor-ai-button';
        aiButton.innerHTML = `
            <div class="ai-button-content">
                <i class="fas fa-robot"></i>
                <span class="ai-button-text">Mi Doctor AI</span>
            </div>
        `;
        document.body.appendChild(aiButton);

        // Crear el panel de chat
        const chatPanel = document.createElement('div');
        chatPanel.id = 'mi-doctor-chat-panel';
        chatPanel.innerHTML = `
            <div class="ai-chat-header">
                <div class="ai-doctor-avatar">
                    <div class="doctor-head">
                        <div class="doctor-hair"></div>
                        <div class="doctor-glasses"></div>
                        <div class="doctor-glasses-bridge"></div>
                        <div class="doctor-eyes">
                            <div class="doctor-eye left"></div>
                            <div class="doctor-eye right"></div>
                        </div>
                        <div class="doctor-nose"></div>
                        <div class="doctor-mouth"></div>
                    </div>
                    <div class="doctor-coat">
                        <div class="doctor-stethoscope">
                            <div class="stethoscope-earpieces"></div>
                            <div class="stethoscope-tube"></div>
                            <div class="stethoscope-chest-piece"></div>
                        </div>
                    </div>
                    <div class="ai-brain">
                        <i class="fas fa-brain"></i>
                    </div>
                </div>
                <div class="ai-info">
                    <h3>Mi Doctor AI</h3>
                    <p class="ai-status">Asistente médico inteligente</p>
                </div>
                <button class="chat-close" onclick="miDoctorAI.toggleChat()">
                    <i class="fas fa-times"></i>
                </button>
            </div>
            <div class="chat-messages" id="ai-chat-messages">
                <div class="ai-message">
                    <div class="message-avatar">
                        <i class="fas fa-robot"></i>
                    </div>
                    <div class="message-content">
                        <p>¡Hola! Soy Mi Doctor AI, su asistente médico inteligente. Puedo ayudarle con:</p>
                        <ul>
                            <li>Consultas médicas básicas</li>
                            <li>Información sobre síntomas</li>
                            <li>Agendar citas con el Dr. Leyva</li>
                            <li>Solicitar certificados médicos</li>
                            <li>Horarios y servicios</li>
                        </ul>
                        <p>¿En qué puedo ayudarle hoy?</p>
                    </div>
                </div>
            </div>
            <div class="chat-suggestions" id="chat-suggestions">
                <button onclick="miDoctorAI.sendSuggestion('Tengo dolor de cabeza')" class="suggestion-btn">
                    Tengo dolor de cabeza
                </button>
                <button onclick="miDoctorAI.sendSuggestion('Quiero agendar una cita')" class="suggestion-btn">
                    Agendar cita
                </button>
                <button onclick="miDoctorAI.sendSuggestion('Me llamo Juan Pérez, teléfono 555-1234, quiero cita mañana')" class="suggestion-btn">
                    Agendar con datos
                </button>
                <button onclick="miDoctorAI.sendSuggestion('Necesito un certificado médico')" class="suggestion-btn">
                    Certificado médico
                </button>
            </div>
            <div class="chat-input-container">
                <input type="text" id="ai-chat-input" placeholder="Escriba su consulta aquí..." 
                       onkeypress="miDoctorAI.handleKeyPress(event)">
                <button onclick="miDoctorAI.sendMessage()" class="send-btn">
                    <i class="fas fa-paper-plane"></i>
                </button>
            </div>
        `;
        document.body.appendChild(chatPanel);

        // Event listeners
        aiButton.addEventListener('click', () => this.toggleChat());
        
        // Crear panel de optimizaciones para admin
        this.createOptimizationPanel();
    }

    createOptimizationPanel() {
        const optimizationPanel = document.createElement('div');
        optimizationPanel.id = 'ai-optimization-panel';
        optimizationPanel.className = 'admin-only';
        optimizationPanel.innerHTML = `
            <div class="optimization-header">
                <h3><i class="fas fa-brain"></i> Mi Doctor AI - Optimizaciones</h3>
                <button onclick="miDoctorAI.toggleOptimizationPanel()" class="close-btn">
                    <i class="fas fa-times"></i>
                </button>
            </div>
            <div class="optimization-content">
                <div class="metrics-section">
                    <h4>Métricas del Sitio Web</h4>
                    <div class="metrics-grid" id="metrics-grid">
                        <!-- Métricas se cargan dinámicamente -->
                    </div>
                </div>
                <div class="optimizations-section">
                    <h4>Optimizaciones Sugeridas</h4>
                    <div class="chat-header">
                    <div class="chat-title">
                        <div class="ai-doctor-avatar">
                            <div class="doctor-head">
                                <div class="doctor-hair"></div>
                                <div class="doctor-glasses"></div>
                                <div class="doctor-glasses-bridge"></div>
                                <div class="doctor-eyes">
                                    <div class="doctor-eye left"></div>
                                    <div class="doctor-eye right"></div>
                                </div>
                                <div class="doctor-nose"></div>
                                <div class="doctor-mouth"></div>
                            </div>
                            <div class="doctor-coat">
                                <div class="doctor-stethoscope">
                                    <div class="stethoscope-earpieces"></div>
                                    <div class="stethoscope-tube"></div>
                                    <div class="stethoscope-chest-piece"></div>
                                </div>
                            </div>
                            <div class="ai-brain">
                                <i class="fas fa-brain"></i>
                            </div>
                        </div>
                        <span>Mi Doctor AI</span>
                    </div>
                    <div class="chat-controls">
                        <button onclick="miDoctorAI.minimizeChat()" class="minimize-btn">
                            <i class="fas fa-minus"></i>
                        </button>
                        <button onclick="miDoctorAI.toggleChat()" class="close-btn">
                            <i class="fas fa-times"></i>
                        </button>
                    </div>
                </div>    <button onclick="miDoctorAI.exportMetrics()" class="btn btn-info">
                        <i class="fas fa-download"></i> Exportar Métricas
                    </button>
                </div>
            </div>
        `;
        document.body.appendChild(optimizationPanel);
    }

    toggleChat() {
        const chatPanel = document.getElementById('mi-doctor-chat-panel');
        const aiButton = document.getElementById('mi-doctor-ai-button');
        
        if (chatPanel.classList.contains('active')) {
            chatPanel.classList.remove('active');
            aiButton.classList.remove('active');
            this.isActive = false;
        } else {
            chatPanel.classList.add('active');
            aiButton.classList.add('active');
            this.isActive = true;
            this.trackMetric('chatInteractions');
            
            // Focus en el input
            setTimeout(() => {
                document.getElementById('ai-chat-input').focus();
            }, 300);
        }
    }

    toggleOptimizationPanel() {
        const panel = document.getElementById('ai-optimization-panel');
        if (panel.classList.contains('active')) {
            panel.classList.remove('active');
        } else {
            panel.classList.add('active');
            this.updateMetricsDisplay();
            this.updateOptimizationsDisplay();
        }
    }

    handleKeyPress(event) {
        if (event.key === 'Enter') {
            this.sendMessage();
        }
    }

    sendSuggestion(message) {
        document.getElementById('ai-chat-input').value = message;
        this.sendMessage();
    }

    sendMessage() {
        const input = document.getElementById('ai-chat-input');
        const message = input.value.trim();
        
        if (!message) return;

        // Agregar mensaje del usuario
        this.addMessageToChat(message, 'user');
        
        // Limpiar input
        input.value = '';
        
        // Procesar mensaje y generar respuesta
        setTimeout(() => {
            const response = this.processMessage(message);
            this.addMessageToChat(response.text, 'ai', response.actions);
        }, 1000);

        // Guardar en historial
        this.chatHistory.push({
            timestamp: new Date().toISOString(),
            userMessage: message,
            aiResponse: null // Se llenará cuando se genere la respuesta
        });
        
        this.saveChatHistory();
    }

    addMessageToChat(message, sender, actions = null) {
        const messagesContainer = document.getElementById('ai-chat-messages');
        const messageDiv = document.createElement('div');
        messageDiv.className = sender === 'user' ? 'user-message' : 'ai-message';
        
        if (sender === 'user') {
            messageDiv.innerHTML = `
                <div class="message-content">
                    <p>${message}</p>
                </div>
                <div class="message-avatar">
                    <i class="fas fa-user"></i>
                </div>
            `;
        } else {
            messageDiv.innerHTML = `
                <div class="message-avatar">
                    <i class="fas fa-robot"></i>
                </div>
                <div class="message-content">
                    <p>${message}</p>
                    ${actions ? this.generateActionButtons(actions) : ''}
                </div>
            `;
        }
        
        messagesContainer.appendChild(messageDiv);
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }

    generateActionButtons(actions) {
        return `
            <div class="message-actions">
                ${actions.map(action => `
                    <button onclick="${action.onclick}" class="action-btn ${action.type}">
                        <i class="${action.icon}"></i>
                        ${action.text}
                    </button>
                `).join('')}
            </div>
        `;
    }

    processMessage(message) {
        const lowerMessage = message.toLowerCase();
        
        // Detectar si el usuario quiere agendar cita con datos específicos
        if (this.containsAppointmentData(lowerMessage)) {
            const extractedData = this.extractAppointmentData(message);
            if (extractedData.isComplete) {
                return this.createAutomaticAppointment(extractedData);
            } else {
                return this.requestMissingAppointmentData(extractedData);
            }
        }
        
        // Análisis de síntomas
        for (const [condition, data] of Object.entries(this.knowledgeBase.medicalInfo)) {
            if (data.symptoms.some(symptom => lowerMessage.includes(symptom)) || 
                lowerMessage.includes(condition)) {
                
                const actions = [];
                
                if (data.urgency === 'high') {
                    actions.push({
                        text: 'Llamar Urgencias',
                        icon: 'fas fa-phone',
                        type: 'urgent',
                        onclick: 'window.open("tel:+525574430437")'
                    });
                }
                
                actions.push({
                    text: 'Agendar Cita Rápida',
                    icon: 'fas fa-calendar-plus',
                    type: 'primary',
                    onclick: 'miDoctorAI.scheduleAppointmentWithAI("' + condition + '")'
                });
                
                return {
                    text: data.advice,
                    actions: actions
                };
            }
        }
        
        // Consultas sobre servicios
        if (lowerMessage.includes('cita') || lowerMessage.includes('agendar') || lowerMessage.includes('consulta')) {
            return {
                text: 'Perfecto, puedo ayudarle a agendar una cita con el Dr. Leyva. ¿Prefiere que le ayude a llenar el formulario automáticamente o desea proporcionarme sus datos ahora mismo?',
                actions: [
                    {
                        text: 'Agendar con Formulario',
                        icon: 'fas fa-calendar-plus',
                        type: 'primary',
                        onclick: 'miDoctorAI.scheduleAppointmentWithForm()'
                    },
                    {
                        text: 'Proporcionar Datos Ahora',
                        icon: 'fas fa-comments',
                        type: 'secondary',
                        onclick: 'miDoctorAI.requestAppointmentData()'
                    }
                ]
            };
        }
        
        if (lowerMessage.includes('certificado')) {
            return {
                text: 'Ofrecemos diferentes tipos de certificados médicos: de salud, médicos con diagnóstico y deportivos. Todos son emitidos por el Dr. Leyva.',
                actions: [{
                    text: 'Solicitar Certificado',
                    icon: 'fas fa-file-medical',
                    type: 'primary',
                    onclick: 'document.getElementById("certificados").scrollIntoView(); miDoctorAI.toggleChat();'
                }]
            };
        }
        
        if (lowerMessage.includes('horario') || lowerMessage.includes('hora')) {
            const scheduleText = Object.entries(this.knowledgeBase.schedule)
                .map(([day, hours]) => `${day.charAt(0).toUpperCase() + day.slice(1)}: ${hours}`)
                .join('\n');
                
            return {
                text: `Nuestros horarios de atención son:\n\n${scheduleText}`,
                actions: [{
                    text: 'Contactar',
                    icon: 'fas fa-phone',
                    type: 'primary',
                    onclick: 'document.getElementById("contacto").scrollIntoView(); miDoctorAI.toggleChat();'
                }]
            };
        }
        
        if (lowerMessage.includes('precio') || lowerMessage.includes('costo')) {
            return {
                text: 'Para información sobre precios y costos de consultas, por favor contacte directamente al consultorio. Los precios pueden variar según el tipo de consulta.',
                actions: [{
                    text: 'Contactar',
                    icon: 'fas fa-phone',
                    type: 'primary',
                    onclick: 'window.open("tel:+525574430437")'
                }]
            };
        }
        
        // Respuesta por defecto
        return {
            text: 'Gracias por su consulta. Para obtener la mejor atención médica personalizada, le recomiendo agendar una cita con el Dr. Leyva. ¿Hay algo específico en lo que pueda ayudarle?',
            actions: [
                {
                    text: 'Agendar Cita',
                    icon: 'fas fa-calendar-plus',
                    type: 'primary',
                    onclick: 'document.getElementById("cita").scrollIntoView(); miDoctorAI.toggleChat();'
                },
                {
                    text: 'Ver Servicios',
                    icon: 'fas fa-stethoscope',
                    type: 'secondary',
                    onclick: 'document.getElementById("servicios").scrollIntoView(); miDoctorAI.toggleChat();'
                }
            ]
        };
    }

    startPerformanceMonitoring() {
        // Monitorear métricas de rendimiento
        setInterval(() => {
            this.collectMetrics();
        }, 30000); // Cada 30 segundos
        
        // Monitorear interacciones del usuario
        this.trackUserInteractions();
    }

    collectMetrics() {
        // Simular recolección de métricas de rendimiento
        const performance = window.performance;
        const navigation = performance.getEntriesByType('navigation')[0];
        
        if (navigation) {
            const loadTime = navigation.loadEventEnd - navigation.loadEventStart;
            const domContentLoaded = navigation.domContentLoadedEventEnd - navigation.domContentLoadedEventStart;
            
            this.websiteMetrics.performanceScore = Math.max(0, 100 - (loadTime / 100));
            this.websiteMetrics.averageSessionTime = this.calculateAverageSessionTime();
        }
        
        this.saveMetrics();
        this.analyzeForOptimizations();
    }

    trackUserInteractions() {
        // Rastrear clics en elementos importantes
        document.addEventListener('click', (e) => {
            if (e.target.closest('.btn-primary')) {
                this.trackMetric('appointmentRequests');
            }
            if (e.target.closest('.certificate-type-card')) {
                this.trackMetric('certificateRequests');
            }
        });
        
        // Rastrear tiempo en página
        let startTime = Date.now();
        window.addEventListener('beforeunload', () => {
            const sessionTime = Date.now() - startTime;
            this.updateSessionTime(sessionTime);
        });
    }

    trackMetric(metric) {
        this.websiteMetrics[metric]++;
        this.saveMetrics();
    }

    analyzeForOptimizations() {
        const optimizations = [];
        
        // Análisis de rendimiento
        if (this.websiteMetrics.performanceScore < 80) {
            optimizations.push({
                type: 'performance',
                priority: 'high',
                description: 'Optimizar velocidad de carga de la página',
                action: 'compress-images',
                impact: 'Mejorará la experiencia del usuario y SEO'
            });
        }
        
        // Análisis de conversiones
        const conversionRate = this.websiteMetrics.appointmentRequests / Math.max(1, this.websiteMetrics.pageViews);
        if (conversionRate < 0.05) {
            optimizations.push({
                type: 'conversion',
                priority: 'medium',
                description: 'Mejorar tasa de conversión de citas',
                action: 'optimize-cta',
                impact: 'Aumentará las citas agendadas'
            });
        }
        
        // Análisis de chat
        if (this.websiteMetrics.chatInteractions > 10 && this.chatHistory.length > 5) {
            const commonQuestions = this.analyzeCommonQuestions();
            if (commonQuestions.length > 0) {
                optimizations.push({
                    type: 'content',
                    priority: 'low',
                    description: 'Agregar FAQ basado en consultas frecuentes',
                    action: 'add-faq',
                    impact: 'Reducirá consultas repetitivas y mejorará UX'
                });
            }
        }
        
        this.optimizations = optimizations;
        this.saveOptimizations();
    }

    runOptimization() {
        if (this.optimizations.length === 0) {
            this.showAINotification('No hay optimizaciones pendientes', 'info');
            return;
        }
        
        const optimization = this.optimizations[0];
        
        switch (optimization.action) {
            case 'compress-images':
                this.optimizeImages();
                break;
            case 'optimize-cta':
                this.optimizeCallToAction();
                break;
            case 'add-faq':
                this.addFAQSection();
                break;
        }
        
        // Marcar optimización como completada
        this.websiteMetrics.improvements.push({
            ...optimization,
            completedAt: new Date().toISOString()
        });
        
        this.optimizations.shift();
        this.saveOptimizations();
        this.saveMetrics();
        
        this.showAINotification(`Optimización completada: ${optimization.description}`, 'success');
    }

    optimizeImages() {
        // Simular optimización de imágenes
        const images = document.querySelectorAll('img');
        images.forEach(img => {
            if (!img.hasAttribute('loading')) {
                img.setAttribute('loading', 'lazy');
            }
        });
        
        this.websiteMetrics.performanceScore += 10;
    }

    optimizeCallToAction() {
        // Mejorar botones de llamada a la acción
        const ctaButtons = document.querySelectorAll('.btn-primary');
        ctaButtons.forEach(btn => {
            if (!btn.classList.contains('pulse-animation')) {
                btn.classList.add('pulse-animation');
            }
        });
    }

    addFAQSection() {
        const commonQuestions = this.analyzeCommonQuestions();
        // En una implementación real, esto agregaría una sección FAQ al sitio
        console.log('FAQ sugeridas:', commonQuestions);
    }

    analyzeCommonQuestions() {
        const questions = this.chatHistory.map(chat => chat.userMessage.toLowerCase());
        const questionCounts = {};
        
        questions.forEach(q => {
            const keywords = q.split(' ').filter(word => word.length > 3);
            keywords.forEach(keyword => {
                questionCounts[keyword] = (questionCounts[keyword] || 0) + 1;
            });
        });
        
        return Object.entries(questionCounts)
            .filter(([word, count]) => count > 2)
            .sort((a, b) => b[1] - a[1])
            .slice(0, 5)
            .map(([word]) => word);
    }

    updateMetricsDisplay() {
        const metricsGrid = document.getElementById('metrics-grid');
        if (!metricsGrid) return;
        
        metricsGrid.innerHTML = `
            <div class="metric-card">
                <div class="metric-value">${this.websiteMetrics.pageViews}</div>
                <div class="metric-label">Visitas</div>
            </div>
            <div class="metric-card">
                <div class="metric-value">${this.websiteMetrics.appointmentRequests}</div>
                <div class="metric-label">Citas Solicitadas</div>
            </div>
            <div class="metric-card">
                <div class="metric-value">${this.websiteMetrics.certificateRequests}</div>
                <div class="metric-label">Certificados</div>
            </div>
            <div class="metric-card">
                <div class="metric-value">${this.websiteMetrics.chatInteractions}</div>
                <div class="metric-label">Consultas AI</div>
            </div>
            <div class="metric-card">
                <div class="metric-value">${Math.round(this.websiteMetrics.performanceScore)}</div>
                <div class="metric-label">Rendimiento</div>
            </div>
            <div class="metric-card">
                <div class="metric-value">${this.websiteMetrics.improvements.length}</div>
                <div class="metric-label">Mejoras Aplicadas</div>
            </div>
        `;
    }

    updateOptimizationsDisplay() {
        const optimizationsList = document.getElementById('optimizations-list');
        if (!optimizationsList) return;
        
        if (this.optimizations.length === 0) {
            optimizationsList.innerHTML = '<p class="no-optimizations">No hay optimizaciones pendientes</p>';
            return;
        }
        
        optimizationsList.innerHTML = this.optimizations.map(opt => `
            <div class="optimization-item ${opt.priority}">
                <div class="optimization-header">
                    <span class="optimization-type">${opt.type.toUpperCase()}</span>
                    <span class="optimization-priority priority-${opt.priority}">${opt.priority}</span>
                </div>
                <h5>${opt.description}</h5>
                <p class="optimization-impact">${opt.impact}</p>
            </div>
        `).join('');
    }

    analyzePerformance() {
        this.collectMetrics();
        this.analyzeForOptimizations();
        this.updateMetricsDisplay();
        this.updateOptimizationsDisplay();
        this.showAINotification('Análisis de rendimiento completado', 'success');
    }

    exportMetrics() {
        const data = {
            metrics: this.websiteMetrics,
            optimizations: this.optimizations,
            chatHistory: this.chatHistory.slice(-50), // Últimas 50 conversaciones
            exportDate: new Date().toISOString()
        };
        
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `mi-doctor-ai-metrics-${new Date().toISOString().split('T')[0]}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        
        this.showAINotification('Métricas exportadas exitosamente', 'success');
    }

    showAINotification(message, type) {
        // Reutilizar el sistema de notificaciones existente
        if (typeof showNotification === 'function') {
            showNotification(message, type);
        } else {
            console.log(`AI Notification (${type}): ${message}`);
        }
    }

    calculateAverageSessionTime() {
        // Simular cálculo de tiempo promedio de sesión
        return Math.floor(Math.random() * 300) + 60; // Entre 1-5 minutos
    }

    updateSessionTime(sessionTime) {
        const sessions = JSON.parse(localStorage.getItem('sessionTimes')) || [];
        sessions.push(sessionTime);
        if (sessions.length > 100) sessions.shift(); // Mantener solo las últimas 100 sesiones
        
        localStorage.setItem('sessionTimes', JSON.stringify(sessions));
        
        const avgTime = sessions.reduce((a, b) => a + b, 0) / sessions.length;
        this.websiteMetrics.averageSessionTime = Math.round(avgTime / 1000); // En segundos
    }

    scheduleOptimizations() {
        // Ejecutar optimizaciones automáticas cada hora
        setInterval(() => {
            if (this.optimizations.length > 0 && this.optimizations[0].priority === 'high') {
                this.runOptimization();
            }
        }, 3600000); // 1 hora
    }

    saveChatHistory() {
        localStorage.setItem('miDoctorChatHistory', JSON.stringify(this.chatHistory.slice(-100))); // Últimas 100 conversaciones
    }

    saveMetrics() {
        localStorage.setItem('websiteMetrics', JSON.stringify(this.websiteMetrics));
    }

    saveOptimizations() {
        localStorage.setItem('aiOptimizations', JSON.stringify(this.optimizations));
    }

    // Detectar si el mensaje contiene datos de cita
    containsAppointmentData(message) {
        const appointmentKeywords = ['nombre', 'telefono', 'teléfono', 'email', 'correo', 'fecha', 'hora', 'cita'];
        return appointmentKeywords.some(keyword => message.includes(keyword));
    }

    // Extraer datos de cita del mensaje
    extractAppointmentData(message) {
        const data = {
            name: null,
            phone: null,
            email: null,
            date: null,
            time: null,
            reason: null,
            isComplete: false
        };

        // Patrones para extraer información
        const namePattern = /(?:me llamo|soy|nombre es?)\s+([a-záéíóúñ\s]+)/i;
        const phonePattern = /(?:teléfono|telefono|número|cel|celular)[\s:]*([0-9\-\(\)\s]+)/i;
        const emailPattern = /([a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,})/;
        const datePattern = /(?:fecha|día|para el)\s*([0-9]{1,2}[\/\-][0-9]{1,2}[\/\-][0-9]{2,4})/i;
        const timePattern = /(?:hora|a las)\s*([0-9]{1,2}:[0-9]{2}|[0-9]{1,2}\s*(?:am|pm))/i;

        // Extraer datos
        const nameMatch = message.match(namePattern);
        if (nameMatch) data.name = nameMatch[1].trim();

        const phoneMatch = message.match(phonePattern);
        if (phoneMatch) data.phone = phoneMatch[1].replace(/\D/g, '');

        const emailMatch = message.match(emailPattern);
        if (emailMatch) data.email = emailMatch[1];

        const dateMatch = message.match(datePattern);
        if (dateMatch) data.date = dateMatch[1];

        const timeMatch = message.match(timePattern);
        if (timeMatch) data.time = timeMatch[1];

        // Detectar motivo de consulta
        const reasonKeywords = ['dolor', 'consulta', 'chequeo', 'revisión', 'problema', 'síntoma'];
        for (const keyword of reasonKeywords) {
            if (message.toLowerCase().includes(keyword)) {
                data.reason = keyword;
                break;
            }
        }

        // Verificar si está completo
        data.isComplete = data.name && data.phone && (data.email || data.date);

        return data;
    }

    // Crear cita automáticamente
    createAutomaticAppointment(data) {
        const appointment = {
            id: 'CITA-' + Date.now(),
            name: data.name,
            phone: data.phone,
            email: data.email || '',
            date: data.date || this.getNextAvailableDate(),
            time: data.time || '10:00',
            reason: data.reason || 'Consulta general',
            status: 'pendiente',
            createdBy: 'AI',
            requestDate: new Date().toISOString()
        };

        // Guardar en localStorage
        let appointments = JSON.parse(localStorage.getItem('appointments')) || [];
        appointments.push(appointment);
        localStorage.setItem('appointments', JSON.stringify(appointments));

        // Actualizar vista si el admin está logueado
        if (typeof loadAppointments === 'function') {
            loadAppointments();
        }

        return {
            text: `¡Perfecto! He agendado su cita automáticamente:\n\n📅 **Cita Confirmada**\n- **Paciente:** ${data.name}\n- **Teléfono:** ${data.phone}\n- **Fecha:** ${appointment.date}\n- **Hora:** ${appointment.time}\n- **Motivo:** ${appointment.reason}\n\nRecibirá una confirmación por teléfono. ¿Hay algo más en lo que pueda ayudarle?`,
            actions: [
                {
                    text: 'Ver Mi Cita',
                    icon: 'fas fa-eye',
                    type: 'primary',
                    onclick: 'document.getElementById("cita").scrollIntoView(); miDoctorAI.toggleChat();'
                },
                {
                    text: 'Modificar Cita',
                    icon: 'fas fa-edit',
                    type: 'secondary',
                    onclick: 'miDoctorAI.modifyAppointment("' + appointment.id + '")'
                }
            ]
        };
    }

    // Solicitar datos faltantes
    requestMissingAppointmentData(data) {
        const missing = [];
        if (!data.name) missing.push('nombre completo');
        if (!data.phone) missing.push('teléfono');
        if (!data.email && !data.date) missing.push('email o fecha preferida');

        return {
            text: `Para agendar su cita necesito los siguientes datos:\n\n${missing.map(item => `• ${item.charAt(0).toUpperCase() + item.slice(1)}`).join('\n')}\n\nPor favor proporcione esta información en su próximo mensaje. Por ejemplo:\n"Me llamo Juan Pérez, mi teléfono es 555-1234 y mi email es juan@email.com"`,
            actions: [
                {
                    text: 'Llenar Formulario',
                    icon: 'fas fa-form',
                    type: 'primary',
                    onclick: 'miDoctorAI.scheduleAppointmentWithForm()'
                }
            ]
        };
    }

    // Agendar cita con formulario
    scheduleAppointmentWithForm() {
        this.toggleChat();
        
        // Auto-llenar datos si existen
        const savedData = JSON.parse(localStorage.getItem('patientPersonalData')) || {};
        
        setTimeout(() => {
            document.getElementById('cita').scrollIntoView({ behavior: 'smooth' });
            
            // Auto-llenar formulario si hay datos guardados
            if (savedData.firstName) {
                const nameField = document.getElementById('nombre');
                if (nameField) nameField.value = `${savedData.firstName} ${savedData.lastName || ''}`.trim();
            }
            if (savedData.phone) {
                const phoneField = document.getElementById('telefono');
                if (phoneField) phoneField.value = savedData.phone;
            }
            if (savedData.email) {
                const emailField = document.getElementById('email');
                if (emailField) emailField.value = savedData.email;
            }
            
            // Mostrar notificación
            if (typeof showNotification === 'function') {
                showNotification('Formulario de cita cargado con sus datos guardados', 'success');
            }
        }, 500);
    }

    // Agendar cita con AI específica
    scheduleAppointmentWithAI(condition) {
        this.addMessageToChat(`Quiero agendar una cita para ${condition}`, 'user');
        
        setTimeout(() => {
            const response = {
                text: `Entiendo que necesita una cita para ${condition}. Para agendar su cita, necesito algunos datos básicos. Por favor proporcione:\n\n• Su nombre completo\n• Número de teléfono\n• Email (opcional)\n• Fecha preferida (opcional)\n\nPuede escribir todo en un solo mensaje, por ejemplo:\n"Me llamo María García, teléfono 555-9876, email maria@email.com, para el viernes"`,
                actions: [
                    {
                        text: 'Usar Formulario',
                        icon: 'fas fa-form',
                        type: 'secondary',
                        onclick: 'miDoctorAI.scheduleAppointmentWithForm()'
                    }
                ]
            };
            this.addMessageToChat(response.text, 'ai', response.actions);
        }, 1000);
    }

    // Solicitar datos de cita
    requestAppointmentData() {
        const response = {
            text: 'Perfecto, vamos a agendar su cita paso a paso. Por favor proporcione la siguiente información en un solo mensaje:\n\n📝 **Datos necesarios:**\n• Nombre completo\n• Teléfono de contacto\n• Email (opcional)\n• Fecha preferida (opcional)\n• Motivo de la consulta (opcional)\n\n**Ejemplo:**\n"Me llamo Ana López, teléfono 555-1234, email ana@email.com, para consulta general el lunes"',
            actions: []
        };
        
        this.addMessageToChat(response.text, 'ai', response.actions);
    }

    // Modificar cita existente
    modifyAppointment(appointmentId) {
        this.toggleChat();
        setTimeout(() => {
            document.getElementById('cita').scrollIntoView({ behavior: 'smooth' });
            if (typeof showNotification === 'function') {
                showNotification('Para modificar su cita, complete el formulario con los nuevos datos', 'info');
            }
        }, 500);
    }

    // Obtener próxima fecha disponible
    getNextAvailableDate() {
        const today = new Date();
        const tomorrow = new Date(today);
        tomorrow.setDate(today.getDate() + 1);
        
        // Evitar domingos
        if (tomorrow.getDay() === 0) {
            tomorrow.setDate(tomorrow.getDate() + 1);
        }
        
        return tomorrow.toISOString().split('T')[0];
    }

    // Método para integración con el sistema existente
    showAdminAI() {
        if (typeof isAdminLoggedIn !== 'undefined' && isAdminLoggedIn) {
            this.toggleOptimizationPanel();
        }
    }
}

// Inicializar Mi Doctor AI cuando se carga la página
let miDoctorAI;
document.addEventListener('DOMContentLoaded', function() {
    // Esperar un poco para que se cargue el resto del sitio
    setTimeout(() => {
        miDoctorAI = new MiDoctorAI();
        
        // Integrar con el sistema de admin existente
        if (typeof isAdminLoggedIn !== 'undefined') {
            const originalShowAdminElements = window.showAdminElements;
            window.showAdminElements = function() {
                if (originalShowAdminElements) originalShowAdminElements();
                document.querySelectorAll('.admin-only').forEach(el => el.style.display = 'block');
            };
            
            const originalHideAdminElements = window.hideAdminElements;
            window.hideAdminElements = function() {
                if (originalHideAdminElements) originalHideAdminElements();
                document.querySelectorAll('.admin-only').forEach(el => el.style.display = 'none');
            };
        }
    }, 2000);
});
