# DentAI - The Future of Smart Dentistry

DentAI is a state-of-the-art, multi-page website featuring a "Talking AI Dentist" that provides context-aware triage, a modern "Medical Tech" design, and full backend data integration.

## 🚀 Key Features

### 1. 🤖 Context-Aware AI Dentist (The "Talking" Feature)
- **Location**: `ai-dentist.html`
- **Capabilities**: 
    - **Voice Interaction**: Uses Web Speech API to listen and speak back.
    - **Triage Logic**: Recognizes keywords like "pain", "bleeding", "whitening".
    - **Context Switching**: Remembers if you are in a "pain" context (asks for severity) vs. a "cosmetic" context (offers prices).
    - **Emergency Detection**: Detects urgent words ("blood", "knocked out") and advises immediate action.

### 2. 🎨 Modern "Medical Tech" Design
- **Theme**: Clean Slate Blue (`#2C3E50`) & Turquoise (`#1ABC9C`).
- **Structure**: Multi-page layout (`index`, `services`, `ai-dentist`, `contact`).
- **Animations**:
    - `AOS` (Animate On Scroll) for scroll-triggered entry effects.
    - Custom CSS keyframes for "floating" elements and "pulsing" buttons.
    - Glassmorphism effects in the Navbar.

### 3. 📅 Backend Appointment System
- **Database**: Stores appointments in the `appointments` table.
- **Integration**: The Contact page (`contact.html`) posts data directly to the RESTful Table API.
- **Fields**: Name, Email, Phone, Date, Message.

## 📂 File Structure

- **index.html**: Hero section, features, testimonials.
- **ai-dentist.html**: Dedicated full-screen chat interface for the AI.
- **services.html**: Detailed pricing and treatment descriptions.
- **contact.html**: Booking form and Google Maps integration.
- **css/style.css**: extensive custom styling, variables, and animations.
- **js/main.js**: Contains the `AuraAI` class and logic.

## 💡 How to Test the AI
1. Go to the **Talk to AI** page.
2. Click the **Microphone** button (allow permissions).
3. Say: **"I have a toothache."** -> AI will ask for pain level.
4. Say: **"It's about a 8."** -> AI will ask if it's sensitive to heat/cold.
5. Say: **"I want veneers."** -> AI will switch context to cosmetic and explain the process.
6. Say: **"Emergency!"** -> AI will provide urgent contact info.

## 📱 Compatibility
- **Voice Features**: Best on Chrome/Edge/Safari (Desktop & Android). iOS Safari requires user interaction trigger (touch) for speech synthesis.
- **Responsive**: Fully optimized for Mobile, Tablet, and Desktop.
