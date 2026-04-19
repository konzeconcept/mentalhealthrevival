// Mobile menu toggle
document.getElementById('mobileMenuBtn').addEventListener('click', function() {
    const navMenu = document.getElementById('navMenu');
    navMenu.classList.toggle('active');
    
    // Change icon
    const icon = this.querySelector('i');
    if (icon.classList.contains('fa-bars')) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-times');
    } else {
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
    }
});

// Close mobile menu when clicking a link
document.querySelectorAll('#navMenu a').forEach(link => {
    link.addEventListener('click', () => {
        document.getElementById('navMenu').classList.remove('active');
        document.querySelector('#mobileMenuBtn i').classList.remove('fa-times');
        document.querySelector('#mobileMenuBtn i').classList.add('fa-bars');
    });
});

// Form submission with email sending
document.getElementById('contactForm').addEventListener('submit', async function(e) {
    e.preventDefault();
    
    // Get form elements
    const submitBtn = document.getElementById('submitBtn');
    const submitText = document.getElementById('submitText');
    const loadingSpinner = document.getElementById('loadingSpinner');
    const formAlert = document.getElementById('formAlert');
    
    // Get form values
    const formData = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value || 'Not provided',
        service: document.getElementById('service').value,
        message: document.getElementById('message').value,
        to_email: 'owuamalamchinonso3@gmail.com' // Your email address
    };
    
    // Validate form
    if (!formData.name || !formData.email || !formData.service || !formData.message) {
        showAlert('Please fill in all required fields.', 'error');
        return;
    }
    
    // Show loading state
    submitText.style.display = 'none';
    loadingSpinner.style.display = 'inline';
    submitBtn.disabled = true;
    
    try {
        // Send email using EmailJS or similar service
        const isSuccess = await sendEmailToServer(formData);
        
        if (isSuccess) {
            showAlert('Thank you! Your message has been sent successfully. We will respond within 24 hours.', 'success');
            // Reset form
            this.reset();
        } else {
            throw new Error('Failed to send message');
        }
    } catch (error) {
        console.error('Error sending message:', error);
        showAlert('Sorry, there was an error sending your message. Please try again or contact us directly at owuamalamchinonso3@gmail.com', 'error');
    } finally {
        // Reset button state
        submitText.style.display = 'inline';
        loadingSpinner.style.display = 'none';
        submitBtn.disabled = false;
    }
});

// Function to show alert messages
function showAlert(message, type) {
    const formAlert = document.getElementById('formAlert');
    formAlert.textContent = message;
    formAlert.className = 'alert';
    
    if (type === 'success') {
        formAlert.classList.add('alert-success');
    } else if (type === 'error') {
        formAlert.classList.add('alert-error');
    }
    
    formAlert.style.display = 'block';
    
    // Auto-hide success messages after 5 seconds
    if (type === 'success') {
        setTimeout(() => {
            formAlert.style.display = 'none';
        }, 5000);
    }
}

// Simulated email sending function
// In production, replace this with actual email sending
async function sendEmailToServer(formData) {
    // This is a simulated function
    // For actual email sending, you have several options:
    
    // Option 1: Use EmailJS (free tier available)
    // 1. Sign up at https://www.emailjs.com/
    // 2. Create an email template
    // 3. Replace this function with EmailJS code
    
    // Option 2: Use a backend server with nodemailer or similar
    // 3. Create a simple backend API that sends emails
    
    // Option 3: Use Formspree (free for basic use)
    // 1. Sign up at https://formspree.io/
    // 2. Create a form and use their endpoint
    
    // For now, we'll simulate success
    console.log('Email would be sent to:', formData.to_email);
    console.log('Message content:', formData);
    
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Return simulated success
    return true;
}

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if(targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if(targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

// YouTube video data - you can replace these with your actual video IDs
const youtubeVideos = [
    {
        id: '1-nGkhD2rGs',
        title: 'Understanding Anxiety',
        description: 'Learn about anxiety symptoms, causes, and effective coping strategies.'
    },
    {
        id: 'z-IR48Mb3W0',
        title: 'Mindfulness Meditation Guide',
        description: 'A 10-minute guided meditation to help reduce stress and increase focus.'
    },
    {
        id: 'F2hc2FLOdhI',
        title: 'Building Emotional Resilience',
        description: 'Strategies to build resilience and bounce back from life\'s challenges.'
    },

     {
        id: '1-nGkhD2rGs',
        title: 'Understanding Anxiety',
        description: 'Learn about anxiety symptoms, causes, and effective coping strategies.'
    },
    {
        id: 'z-IR48Mb3W0',
        title: 'Mindfulness Meditation Guide',
        description: 'A 10-minute guided meditation to help reduce stress and increase focus.'
    },
    {
        id: 'F2hc2FLOdhI',
        title: 'Building Emotional Resilience',
        description: 'Strategies to build resilience and bounce back from life\'s challenges.'
    }
];

// Function to load YouTube videos
function loadYouTubeVideos() {
    const container = document.getElementById('videosContainer');
    
    // Clear existing content if any
    container.innerHTML = '';
    
    youtubeVideos.forEach(video => {
        const videoCard = document.createElement('div');
        videoCard.className = 'video-card';
        
        videoCard.innerHTML = `
            <div class="video-wrapper">
                <iframe src="https://www.youtube.com/embed/${video.id}" 
                        title="${video.title}" 
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                        allowfullscreen></iframe>
            </div>
            <div class="video-info">
                <h3>${video.title}</h3>
                <p>${video.description}</p>
            </div>
        `;
        
        container.appendChild(videoCard);
    });
}

// Load videos when page loads
document.addEventListener('DOMContentLoaded', loadYouTubeVideos);


// Button click handler
document.addEventListener('DOMContentLoaded', function() {
    const actionLink = document.querySelector('.action-link');
    
    if (actionLink) {
        actionLink.addEventListener('click', function(e) {
            // For demo purposes, we'll show a message if the link points to example.com
            if (this.getAttribute('href').includes('example.com')) {
                e.preventDefault();
                alert("This is a demonstration. In a real website, this button would link to your contact page or a detailed services page.\n\nFor this demo, the link would normally go to: " + this.getAttribute('href'));
                
                // You can change the href attribute to your actual link:
                // this.setAttribute('href', 'https://your-website.com/your-page');
            }
        });
    }
    
    // Optional: Add some interactivity to the image
    const imageSection = document.querySelector('.image-section');
    
    if (imageSection) {
        imageSection.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.02)';
            this.style.transition = 'transform 0.5s ease';
        });
        
        imageSection.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    }
});



// EmailJS Integration - Uncomment and configure for actual email sending
/*
// Replace the sendEmailToServer function with this for EmailJS:
async function sendEmailToServer(formData) {
    try {
        const templateParams = {
            to_email: formData.to_email,
            from_name: formData.name,
            from_email: formData.email,
            phone: formData.phone,
            service: formData.service,
            message: formData.message
        };
        
        // Send email using EmailJS
        const response = await emailjs.send(
            'YOUR_SERVICE_ID', // Replace with your EmailJS service ID
            'YOUR_TEMPLATE_ID', // Replace with your EmailJS template ID
            templateParams
        );
        
        return response.status === 200;
    } catch (error) {
        console.error('EmailJS error:', error);
        return false;
    }
}
*/


// service section
// Alternative implementation
class ExpandableCards {
    constructor() {
        this.init();
    }
    
    init() {
        const cards = document.querySelectorAll('.expandable-card');
        
        cards.forEach(card => {
            // Remove any existing listeners
            const newCard = card.cloneNode(true);
            card.parentNode.replaceChild(newCard, card);
            
            // Add fresh listener
            newCard.addEventListener('click', (e) => this.handleClick(e, newCard));
            newCard.style.cursor = 'pointer';
        });
        
        console.log('Cards initialized');
    }
    
    handleClick(e, card) {
        // Only prevent if clicking the link
        if (e.target.tagName === 'A' && e.target.classList.contains('learn-more-btn')) {
            return; // Allow link navigation
        }
        
        if (e.target.classList.contains('learn-more-btn')) {
            return; // Allow link navigation
        }
        
        // Toggle the card
        const isExpanded = card.classList.contains('expanded');
        card.classList.toggle('expanded');
        
        // Update ARIA attribute
        card.setAttribute('aria-expanded', (!isExpanded).toString());
        
        // Close other cards
        document.querySelectorAll('.expandable-card').forEach(otherCard => {
            if (otherCard !== card && otherCard.classList.contains('expanded')) {
                otherCard.classList.remove('expanded');
                otherCard.setAttribute('aria-expanded', 'false');
            }
        });
    }
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => new ExpandableCards());
} else {
    new ExpandableCards();
}