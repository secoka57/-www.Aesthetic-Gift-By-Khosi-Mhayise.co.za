// ================= Section Navigation ================= 
document.addEventListener('DOMContentLoaded', function() {
    
    // Get all navigation links (sidebar and top nav)
    const sidebarLinks = document.querySelectorAll('aside ul li a');
    const navLinks = document.querySelectorAll('.nav-links a');
    const allLinks = [...sidebarLinks, ...navLinks];
    const sections = document.querySelectorAll('section');

    // Function to show a specific section
    function showSection(targetId) {
        // Remove active class from all sections
        sections.forEach(section => {
            section.classList.remove('active');
        });

        // Add active class to target section
        const targetSection = document.getElementById(targetId);
        if (targetSection) {
            targetSection.classList.add('active');
            
            // Scroll to top of the section
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        }

        // Update active state on sidebar links
        sidebarLinks.forEach(link => {
            if (link.dataset.target === targetId) {
                link.classList.add('active');
            } else {
                link.classList.remove('active');
            }
        });
    }

    // Add click event to all navigation links
    allLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Get target from data-target or href
            let targetId = this.dataset.target || this.getAttribute('href').substring(1);
            
            // Show the target section
            showSection(targetId);
        });
    });

    // ================= Get Quote Button ================= 
    const getQuoteBtn = document.getElementById('getQuoteBtn');
    if (getQuoteBtn) {
        getQuoteBtn.addEventListener('click', function() {
            showSection('contact');
        });
    }

    // ================= Service Request Quote Buttons ================= 
    const serviceButtons = document.querySelectorAll('.service-btn');
    serviceButtons.forEach(button => {
        button.addEventListener('click', function() {
            const serviceName = this.dataset.service;
            
            // Navigate to contact section
            showSection('contact');
            
            // Pre-fill the service select dropdown
            setTimeout(() => {
                const serviceSelect = document.getElementById('serviceSelect');
                if (serviceSelect) {
                    // Set the value to match the service
                    serviceSelect.value = serviceName;
                }
            }, 300);
        });
    });

    // ================= Contact Form Submission ================= 
    const contactForm = document.getElementById('contactForm');
    const formMessage = document.getElementById('formMessage');

    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();

            // Get form data
            const formData = {
                name: this.elements.name.value,
                email: this.elements.email.value,
                phone: this.elements.phone.value,
                service: this.elements.service.value,
                message: this.elements.message.value
            };

            // Basic validation
            if (!formData.name || !formData.email || !formData.message) {
                showFormMessage('Please fill in all required fields.', 'error');
                return;
            }

            // Email validation
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(formData.email)) {
                showFormMessage('Please enter a valid email address.', 'error');
                return;
            }

            // Here you would normally send the data to a server
            // For now, we'll simulate a successful submission
            
            // Create mailto link with form data
            const subject = encodeURIComponent(`Contact Form: ${formData.service || 'General Inquiry'}`);
            const body = encodeURIComponent(
                `Name: ${formData.name}\n` +
                `Email: ${formData.email}\n` +
                `Phone: ${formData.phone || 'Not provided'}\n` +
                `Service Interest: ${formData.service || 'Not specified'}\n\n` +
                `Message:\n${formData.message}`
            );
            
            const mailtoLink = `mailto:secoka@cokaandbrothers.co.za?subject=${subject}&body=${body}`;
            
            // Open email client
            window.location.href = mailtoLink;

            // Show success message
            showFormMessage(
                'Thank you for your message! Your default email client should open. If not, please email us directly at secoka@cokaandbrothers.co.za',
                'success'
            );

            // Reset form
            contactForm.reset();

            // Also send via WhatsApp as an alternative
            setTimeout(() => {
                if (confirm('Would you also like to send this message via WhatsApp?')) {
                    const whatsappMessage = encodeURIComponent(
                        `Hi, I'm ${formData.name}.\n\n` +
                        `Service Interest: ${formData.service || 'General Inquiry'}\n\n` +
                        `${formData.message}\n\n` +
                        `Email: ${formData.email}\n` +
                        `Phone: ${formData.phone || 'Not provided'}`
                    );
                    window.open(`https://wa.me/27827344414?text=${whatsappMessage}`, '_blank');
                }
            }, 1000);
        });
    }

    // Function to show form messages
    function showFormMessage(message, type) {
        formMessage.textContent = message;
        formMessage.className = 'form-message ' + type;
        formMessage.style.display = 'block';

        // Hide message after 5 seconds
        setTimeout(() => {
            formMessage.style.display = 'none';
        }, 5000);
    }

    // ================= Smooth Scrolling for Hash Links ================= 
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href !== '#') {
                e.preventDefault();
                const targetId = href.substring(1);
                showSection(targetId);
            }
        });
    });

    // ================= Handle Direct URL Hash Navigation ================= 
    function handleHashChange() {
        const hash = window.location.hash.substring(1);
        if (hash) {
            showSection(hash);
        }
    }

    // Listen for hash changes
    window.addEventListener('hashchange', handleHashChange);

    // Handle initial hash on page load
    if (window.location.hash) {
        handleHashChange();
    } else {
        // Show home section by default
        showSection('home');
    }

    // ================= Active Link Highlighting ================= 
    function updateActiveLinks() {
        const currentHash = window.location.hash.substring(1) || 'home';
        
        sidebarLinks.forEach(link => {
            if (link.dataset.target === currentHash) {
                link.classList.add('active');
            } else {
                link.classList.remove('active');
            }
        });
    }

    // Update active links on hash change
    window.addEventListener('hashchange', updateActiveLinks);
    updateActiveLinks();

    // ================= Mobile Menu Toggle (Optional Enhancement) ================= 
    // If you want to add a mobile menu toggle button in the future
    const createMobileMenuToggle = () => {
        if (window.innerWidth <= 768) {
            const aside = document.querySelector('aside');
            if (aside && !document.querySelector('.mobile-menu-toggle')) {
                const toggleBtn = document.createElement('button');
                toggleBtn.className = 'mobile-menu-toggle';
                toggleBtn.innerHTML = '<i class="bx bx-menu"></i>';
                toggleBtn.style.cssText = `
                    position: fixed;
                    top: 1rem;
                    left: 1rem;
                    z-index: 1001;
                    background: #f39c12;
                    color: white;
                    border: none;
                    padding: 0.8rem;
                    border-radius: 8px;
                    font-size: 1.5rem;
                    cursor: pointer;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                `;
                
                document.body.appendChild(toggleBtn);
                
                toggleBtn.addEventListener('click', () => {
                    aside.style.display = aside.style.display === 'none' ? 'block' : 'none';
                });
            }
        }
    };

    // Call on load and resize
    createMobileMenuToggle();
    window.addEventListener('resize', createMobileMenuToggle);

    // ================= Console Welcome Message ================= 
    console.log('%c Welcome to Coka & Brothers Africa Projects! ', 
        'background: #1a1a2e; color: #f39c12; font-size: 20px; padding: 10px;');
    console.log('%c Events | Marketing | Security ', 
        'background: #f39c12; color: white; font-size: 14px; padding: 5px;');
    console.log('Contact us: secoka@cokaandbrothers.co.za | +27 82 734 4414');

});
const chatToggle = document.getElementById('chat-toggle');
const aiChatbot = document.getElementById('ai-chatbot');
const chatClose = document.getElementById('chat-close');
const sendMessage = document.getElementById('sendMessage');
const userMessageInput = document.getElementById('userMessage');
const chatMessages = document.getElementById('chat-messages');

// Show/hide chatbot
chatToggle.addEventListener('click', () => aiChatbot.style.display = 'flex');
chatClose.addEventListener('click', () => aiChatbot.style.display = 'none');

// Append messages in chat
function appendMessage(text, sender) {
    const msg = document.createElement('div');
    msg.textContent = text;
    msg.style.padding = '6px 10px';
    msg.style.borderRadius = '10px';
    msg.style.maxWidth = '80%';
    msg.style.wordWrap = 'break-word';
    msg.style.alignSelf = sender === 'bot' ? 'flex-start' : 'flex-end';
    msg.style.background = sender === 'bot' ? 'rgba(255,255,255,0.1)' : 'rgba(255,215,0,0.3)';
    msg.style.color = sender === 'bot' ? '#fff' : '#111';
    chatMessages.appendChild(msg);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Generate PDF quotation
function generatePDFQuotation(data) {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();
    doc.setFontSize(16);
    doc.text("Coka & Brothers Africa Projects (Pty) Ltd", 20, 20);
    doc.setFontSize(14);
    doc.text("Quotation", 20, 40);
    doc.setFontSize(12);
    doc.text(`Client Name: ${data.name}`, 20, 55);
    doc.text(`Email: ${data.email}`, 20, 63);
    doc.text(`Phone: ${data.phone}`, 20, 71);
    doc.text(`Service: ${data.service}`, 20, 85);
    doc.text(`Estimated Amount: R${data.amount}`, 20, 93);
    doc.text(`Date: ${new Date().toLocaleDateString()}`, 20, 105);
    doc.text("Contact us:", 20, 120);
    doc.text("Email: secoka@cokaandbrothers.co.za", 20, 128);
    doc.text("WhatsApp: +27 82 734 4414", 20, 136);
    doc.save(`Quotation_${data.service}.pdf`);
}

// Bot reply logic
function botReply(message, clientData) {
    message = message.toLowerCase();
    let reply = "Sorry, I didn't understand that. Try typing: quote [service] [amount]";

    if(message.includes('hello') || message.includes('hi')) {
        reply = "Hello! You can ask for a quotation by typing: quote [service] [amount]. For example: quote event 25000";
    } else if(message.startsWith('quote')) {
        const parts = message.split(' ');
        if(parts.length >= 3) {
            clientData.service = parts[1];
            clientData.amount = parts[2];
            generatePDFQuotation(clientData);
            reply = `✅ PDF quotation generated for ${clientData.service} with an estimated R${clientData.amount}`;
        } else {
            reply = "Please type in this format: quote [service] [amount], e.g., quote event 25000";
        }
    } else if(message.includes('event')) {
        reply = "We provide Events Management services. Ask for a quotation by typing: quote event [amount]";
    } else if(message.includes('marketing')) {
        reply = "Our Marketing & Branding team can provide a quotation. Type: quote marketing [amount]";
    } else if(message.includes('security')) {
        reply = "Security services available. Type: quote security [amount] to get a PDF quotation.";
    } else if(message.includes('contact')) {
        reply = "You can contact us at secoka@cokaandbrothers.co.za or WhatsApp +27 82 734 4414.";
    }

    setTimeout(() => appendMessage(reply, 'bot'), 500);
}

// Track client info
let clientData = { name: '', email: '', phone: '', service:'', amount:'' };

// Send message handler
sendMessage.addEventListener('click', () => {
    const message = userMessageInput.value.trim();
    if(!message) return;

    appendMessage(message, 'user');
    userMessageInput.value = '';

    // Ask for client info first if not provided
    if(!clientData.name) clientData.name = prompt("Enter your name (optional):", "Client Name");
    if(!clientData.email) clientData.email = prompt("Enter your email (optional):", "client@example.com");
    if(!clientData.phone) clientData.phone = prompt("Enter your phone (optional):", "+27...");

    botReply(message, clientData);
});

// Enter key to send
userMessageInput.addEventListener('keypress', (e) => {
    if(e.key === 'Enter') sendMessage.click();
});
