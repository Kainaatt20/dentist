document.addEventListener('DOMContentLoaded', () => {
    // Check if we are on the AI page before initializing AI
    if (document.getElementById('chat-box')) {
        const aura = new AuraAI();
    }
});

/**
 * Aura AI Class - Context Aware Version
 */
class AuraAI {
    constructor() {
        this.synth = window.speechSynthesis;
        this.recognition = null;
        this.isListening = false;
        
        // DOM Elements
        this.chatBox = document.getElementById('chat-box');
        this.userInput = document.getElementById('user-input');
        this.sendBtn = document.getElementById('send-btn');
        this.micBtn = document.getElementById('mic-btn');
        this.statusBadge = document.querySelector('.ai-status');

        // Context Management
        this.context = 'initial'; // initial, triage, cosmetic, booking, emergency
        this.triageStep = 0;
        this.userData = {};

        this.initSpeechRecognition();
        this.addEventListeners();
    }

    initSpeechRecognition() {
        if ('webkitSpeechRecognition' in window) {
            this.recognition = new webkitSpeechRecognition();
            this.recognition.continuous = false;
            this.recognition.lang = 'en-US';

            this.recognition.onstart = () => {
                this.isListening = true;
                this.micBtn.classList.add('listening');
                this.updateStatus('Listening...', 'text-danger');
            };

            this.recognition.onend = () => {
                this.isListening = false;
                this.micBtn.classList.remove('listening');
                this.updateStatus('Processing...', 'text-warning');
            };

            this.recognition.onresult = (event) => {
                const transcript = event.results[0][0].transcript;
                this.userInput.value = transcript;
                this.handleUserMessage();
            };
        } else {
            this.micBtn.style.display = 'none';
            this.updateStatus('Text Only Mode', 'text-muted');
        }
    }

    addEventListeners() {
        this.sendBtn.addEventListener('click', () => this.handleUserMessage());
        
        this.userInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.handleUserMessage();
        });

        if (this.micBtn) {
            this.micBtn.addEventListener('click', () => {
                if (this.isListening) {
                    this.recognition.stop();
                } else {
                    this.recognition.start();
                }
            });
        }
    }

    updateStatus(text, colorClass) {
        if (this.statusBadge) {
            this.statusBadge.textContent = text;
        }
    }

    handleUserMessage() {
        const text = this.userInput.value.trim();
        if (!text) return;

        // User UI
        this.addMessage(text, 'user');
        this.userInput.value = '';

        // AI Thinking Delay
        setTimeout(() => {
            const response = this.processLogic(text);
            this.addMessage(response, 'ai');
            this.speak(response);
            this.updateStatus('Ready', 'text-success');
        }, 800);
    }

    addMessage(text, sender) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${sender === 'user' ? 'msg-user' : 'msg-ai'}`;
        messageDiv.textContent = text;
        this.chatBox.appendChild(messageDiv);
        this.chatBox.scrollTop = this.chatBox.scrollHeight;
    }

    speak(text) {
        if (this.synth.speaking) this.synth.cancel();
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.rate = 1.0;
        utterance.pitch = 1.1; // Slightly higher/friendly pitch
        this.synth.speak(utterance);
    }

    /**
     * CORE AI LOGIC ENGINE
     * Uses state machine (this.context) to determine flow
     */
    processLogic(input) {
        const lowerInput = input.toLowerCase();

        // 1. GLOBAL INTERRUPTS (Emergency, Reset, Booking)
        if (lowerInput.includes('emergency') || lowerInput.includes('blood') || lowerInput.includes('knocked out')) {
            this.context = 'emergency';
            return "This sounds urgent. If you are bleeding heavily or have lost a permanent tooth, please call our emergency line immediately at 555-0199. Would you like me to open the dialer for you?";
        }

        if (lowerInput.includes('start over') || lowerInput.includes('reset')) {
            this.context = 'initial';
            this.triageStep = 0;
            return "Okay, let's start fresh. How can I help you today?";
        }

        // 2. CONTEXT SWITCHING
        if (this.context === 'initial') {
            if (lowerInput.includes('pain') || lowerInput.includes('hurt') || lowerInput.includes('ache')) {
                this.context = 'triage';
                this.triageStep = 1;
                return "I'm sorry to hear you're in pain. On a scale of 1 to 10, how severe is it?";
            }
            if (lowerInput.includes('clean') || lowerInput.includes('checkup') || lowerInput.includes('appointment')) {
                this.context = 'booking';
                return "A regular checkup is a great idea. We have openings this Thursday at 2 PM or Friday at 10 AM. Which works better?";
            }
            if (lowerInput.includes('white') || lowerInput.includes('veneers') || lowerInput.includes('ugly')) {
                this.context = 'cosmetic';
                return "We specialize in smile makeovers! Are you interested in laser whitening or porcelain veneers?";
            }
        }

        // 3. CONTEXTUAL FLOWS
        if (this.context === 'triage') {
            if (this.triageStep === 1) {
                this.triageStep = 2;
                if (lowerInput.match(/[1-9]|10/)) {
                    const painLevel = parseInt(lowerInput.match(/[0-9]+/)[0]);
                    if (painLevel > 7) {
                        return "That is high pain. Is the tooth sensitive to hot or cold temperatures?";
                    } else {
                        return "Okay, manageable discomfort. Does it hurt when you chew?";
                    }
                }
                return "I understand. Is the pain sharp and shooting, or dull and throbbing?";
            }
            if (this.triageStep === 2) {
                this.context = 'booking'; // Move to booking after triage
                return "Based on your symptoms, I recommend seeing Dr. Smith within 24 hours. I can book you for a prioritized emergency slot tomorrow at 9 AM. Shall I confirm?";
            }
        }

        if (this.context === 'cosmetic') {
            if (lowerInput.includes('white')) {
                this.context = 'booking';
                return "Laser whitening takes just one hour and costs $299. Would you like to schedule a session?";
            }
            if (lowerInput.includes('veneer')) {
                this.context = 'booking';
                return "Veneers require a consultation first to design your new smile. Can I book a consultation for you?";
            }
        }

        if (this.context === 'booking') {
            if (lowerInput.includes('yes') || lowerInput.includes('sure') || lowerInput.includes('ok')) {
                this.context = 'initial'; // Reset
                // Simulate backend save here
                this.saveAppointmentStub(); 
                return "Perfect. I have tentatively reserved that slot. Please fill out the full details on the Contact page to finalize it. Is there anything else?";
            }
            if (lowerInput.includes('no')) {
                return "No problem. What date works best for you?";
            }
        }

        // Default Fallback
        return "I'm listening. Could you tell me a bit more about that?";
    }

    async saveAppointmentStub() {
        // This is where we would call the backend API
        // For now, we simulate a background save
        console.log("Simulating appointment reservation...");
    }
}
