// document.addEventListener('DOMContentLoaded', function() {
//     // Get DOM elements
//     const hamburger = document.getElementById('hamburger');
//     const navLinks = document.querySelector('.nav-links');
//     const navLinksItems = document.querySelectorAll('.nav-links a');
    
//     // Toggle mobile menu
//     hamburger.addEventListener('click', function() {
//         navLinks.classList.toggle('active');
//         hamburger.classList.toggle('active');
        
//         // Toggle aria-expanded for accessibility
//         const isExpanded = hamburger.getAttribute('aria-expanded') === 'true';
//         hamburger.setAttribute('aria-expanded', !isExpanded);
//     });
    
//     // Close menu when clicking on a link
//     navLinksItems.forEach(link => {
//         link.addEventListener('click', function() {
//             navLinks.classList.remove('active');
//             hamburger.classList.remove('active');
//             hamburger.setAttribute('aria-expanded', 'false');
//         });
//     });
    
//     // Close menu when clicking outside
//     document.addEventListener('click', function(event) {
//         const isClickInsideNav = navLinks.contains(event.target);
//         const isClickOnHamburger = hamburger.contains(event.target);
        
//         if (!isClickInsideNav && !isClickOnHamburger && navLinks.classList.contains('active')) {
//             navLinks.classList.remove('active');
//             hamburger.classList.remove('active');
//             hamburger.setAttribute('aria-expanded', 'false');
//         }
//     });
    
//     // Close menu when pressing Escape key
//     document.addEventListener('keydown', function(event) {
//         if (event.key === 'Escape' && navLinks.classList.contains('active')) {
//             navLinks.classList.remove('active');
//             hamburger.classList.remove('active');
//             hamburger.setAttribute('aria-expanded', 'false');
//         }
//     });
    
//     // Smooth scrolling for anchor links
//     document.querySelectorAll('a[href^="#"]').forEach(anchor => {
//         anchor.addEventListener('click', function(e) {
//             const href = this.getAttribute('href');
            
//             // Skip if it's just "#"
//             if (href === '#') return;
            
//             e.preventDefault();
            
//             const targetElement = document.querySelector(href);
//             if (targetElement) {
//                 const headerHeight = document.querySelector('.navbar').offsetHeight;
//                 const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - headerHeight;
                
//                 window.scrollTo({
//                     top: targetPosition,
//                     behavior: 'smooth'
//                 });
//             }
//         });
//     });
    
//     // Add scroll effect to navbar
//     let lastScrollTop = 0;
//     const navbar = document.querySelector('.navbar');
    
//     window.addEventListener('scroll', function() {
//         const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
//         if (scrollTop > lastScrollTop && scrollTop > 100) {
//             // Scrolling down
//             navbar.style.transform = 'translateY(-100%)';
//             navbar.style.transition = 'transform 0.3s ease';
//         } else {
//             // Scrolling up
//             navbar.style.transform = 'translateY(0)';
//             navbar.style.transition = 'transform 0.3s ease';
//         }
        
//         // Add/remove background on scroll
//         if (scrollTop > 50) {
//             navbar.style.backgroundColor = 'rgba(255, 255, 255, 0.95)';
//             navbar.style.backdropFilter = 'blur(10px)';
//         } else {
//             navbar.style.backgroundColor = '#fff';
//             navbar.style.backdropFilter = 'none';
//         }
        
//         lastScrollTop = scrollTop;
//     });
    
//     // Add animation to cards on scroll
//     const animateOnScroll = function() {
//         const cards = document.querySelectorAll('.mission-card, .service-card, .key-card');
//         const windowHeight = window.innerHeight;
        
//         cards.forEach(card => {
//             const cardPosition = card.getBoundingClientRect().top;
//             const animationPoint = 150;
            
//             if (cardPosition < windowHeight - animationPoint) {
//                 card.style.opacity = '1';
//                 card.style.transform = 'translateY(0)';
//             }
//         });
//     };
    
//     // Set initial state for animation
//     const cards = document.querySelectorAll('.mission-card, .service-card, .key-card');
//     cards.forEach(card => {
//         card.style.opacity = '0';
//         card.style.transform = 'translateY(20px)';
//         card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
//     });
    
//     // Run animation on load and scroll
//     window.addEventListener('load', animateOnScroll);
//     window.addEventListener('scroll', animateOnScroll);
    
//     // Counter animation for stats
//     const animateStats = function() {
//         const statsSection = document.querySelector('.mission-statement');
//         const stats = document.querySelectorAll('.stat-number');
        
//         if (!statsSection || !stats.length) return;
        
//         const sectionPosition = statsSection.getBoundingClientRect().top;
//         const windowHeight = window.innerHeight;
        
//         if (sectionPosition < windowHeight - 100) {
//             stats.forEach(stat => {
//                 const target = parseInt(stat.textContent);
//                 const increment = target / 50;
//                 let current = 0;
                
//                 const timer = setInterval(() => {
//                     current += increment;
//                     if (current >= target) {
//                         current = target;
//                         clearInterval(timer);
//                     }
//                     stat.textContent = Math.floor(current) + (stat.textContent.includes('+') ? '+' : '');
//                 }, 30);
//             });
            
//             // Remove event listener after animation runs once
//             window.removeEventListener('scroll', animateStats);
//         }
//     };
    
//     // Add stats animation on scroll
//     window.addEventListener('scroll', animateStats);
    
//     // Image lazy loading
//     const lazyLoadImages = function() {
//         const images = document.querySelectorAll('img[data-src]');
        
//         images.forEach(img => {
//             if (img.getBoundingClientRect().top < window.innerHeight + 100) {
//                 img.src = img.getAttribute('data-src');
//                 img.removeAttribute('data-src');
//             }
//         });
//     };
    
//     // Initialize lazy loading
//     window.addEventListener('load', lazyLoadImages);
//     window.addEventListener('scroll', lazyLoadImages);
    
//     // Add active class to current section in navigation
//     const updateActiveNav = function() {
//         const sections = document.querySelectorAll('section[id]');
//         const navLinks = document.querySelectorAll('.nav-links a');
        
//         let current = '';
        
//         sections.forEach(section => {
//             const sectionTop = section.offsetTop;
//             const sectionHeight = section.clientHeight;
//             const navbarHeight = document.querySelector('.navbar').offsetHeight;
            
//             if (window.scrollY >= sectionTop - navbarHeight - 50) {
//                 current = section.getAttribute('id');
//             }
//         });
        
//         navLinks.forEach(link => {
//             link.classList.remove('active');
//             if (link.getAttribute('href') === `#${current}`) {
//                 link.classList.add('active');
//             }
//         });
//     };
    
//     // Update active navigation on scroll
//     window.addEventListener('scroll', updateActiveNav);
// });

// Service Data
const serviceDetails = {
    'maintenance': {
        title: 'Fluiden Pentra Maintenance Services',
        subtitle: 'Comprehensive Maintenance Solutions for Industrial Operations',
        description: 'Our maintenance services ensure optimal performance and longevity of your industrial assets through proactive and responsive maintenance strategies.',
        content: `
            <div class="service-detail-content">
                <h3>Our Maintenance Services Include:</h3>
                <p>We provide total maintenance services on projects of any scale that align with your business goals and our professional commitment to excellence and safety.</p>
                
                <div class="service-features">
                    <div class="feature-item">
                        <h4>Preventive Maintenance</h4>
                        <p>Scheduled maintenance to prevent equipment failure and extend asset life</p>
                    </div>
                    <div class="feature-item">
                        <h4>Corrective Maintenance</h4>
                        <p>Immediate response to equipment breakdowns and failures</p>
                    </div>
                    <div class="feature-item">
                        <h4>Predictive Maintenance</h4>
                        <p>Advanced monitoring and analysis to predict potential failures</p>
                    </div>
                    <div class="feature-item">
                        <h4>Turn-around Maintenance</h4>
                        <p>Comprehensive plant shutdown maintenance services</p>
                    </div>
                </div>
                
                <h3>Our Approach</h3>
                <p>We believe maintenance is one of the tools to optimize production without compromising safety of operation. Our QHSE Management System Policy ensures excellent safety records throughout our entire operation.</p>
                
                <h3>Quality Assurance</h3>
                <p>We maintain a documented Quality System compliant with ISO 9001:2015 standards, effectively communicating the benefits to all employees and ensuring continuous improvement.</p>
            </div>
        `,
        cta: 'Request Maintenance Services'
    },
    'leak-repair': {
        title: 'Our Pipeline Leak Repairs',
        subtitle: 'Gold Standard Leak Repair Services',
        description: 'With over 11 years of experience and tens of thousands of online leak repairs, our technicians have set the gold standard in the industry.',
        content: `
            <div class="service-detail-content">
                <h3>Why Choose Our Leak Repair Services?</h3>
                <p>Leak repairs are the heart of our business, and our results have become the industry benchmark. Over the last 11 years, our technicians have performed tens of thousands of online leak repairs.</p>
                
                <div class="service-features">
                    <div class="feature-item">
                        <h4>Online Repairs</h4>
                        <p>Repairs conducted without shutdown, minimizing production losses</p>
                    </div>
                    <div class="feature-item">
                        <h4>Emergency Response</h4>
                        <p>24/7 emergency leak repair services</p>
                    </div>
                    <div class="feature-item">
                        <h4>Advanced Technology</h4>
                        <p>State-of-the-art leak detection and repair equipment</p>
                    </div>
                    <div class="feature-item">
                        <h4>Experienced Technicians</h4>
                        <p>Highly skilled teams with extensive field experience</p>
                    </div>
                </div>
                
                <h3>Our Expertise</h3>
                <p>We specialize in land/swamp flowline/pipelines construction and leak repair, construction of steel structures, steel storage tanks and vessels, cathodic protection design, construction, installation and maintenance.</p>
                
                <h3>Safety First</h3>
                <p>Our full-time safety manager coordinates our entire safety program, conducting pre-job safety planning meetings, regular inspections, and continuous enforcement of safety protocols.</p>
            </div>
        `,
        cta: 'Schedule Leak Repair'
    },
    'procurement': {
        title: 'Fluiden Pentra Procurement and Supply Process',
        subtitle: 'Efficient Supply Chain Management',
        description: 'Streamlined procurement and supply processes ensuring timely delivery of high-quality equipment and materials.',
        content: `
            <div class="service-detail-content">
                <h3>Our Procurement Services</h3>
                <p>We offer comprehensive procurement expediting services, material control, inspection, and construction management to ensure your projects stay on schedule and within budget.</p>
                
                <div class="service-features">
                    <div class="feature-item">
                        <h4>Vendor Management</h4>
                        <p>Strategic sourcing and vendor qualification</p>
                    </div>
                    <div class="feature-item">
                        <h4>Quality Control</h4>
                        <p>Rigorous inspection and testing procedures</p>
                    </div>
                    <div class="feature-item">
                        <h4>Logistics Coordination</h4>
                        <p>Efficient transportation and delivery management</p>
                    </div>
                    <div class="feature-item">
                        <h4>Inventory Management</h4>
                        <p>Optimal stock levels and material tracking</p>
                    </div>
                </div>
                
                <h3>Our Process</h3>
                <p>We follow a systematic procurement process: requirement analysis, supplier selection, negotiation, purchase order placement, expediting, inspection, and delivery coordination.</p>
                
                <h3>Substantial In-House Inventory</h3>
                <p>What sets us apart is our substantial in-house inventory for leak repairs, instrumentation, flowline construction and rehabilitation of onshore facilities, as well as our prompt after-sales support.</p>
                
                <h3>EPCIM Services</h3>
                <p>We provide Engineering, Procurement, Construction, Installation, and Management services, ensuring seamless project execution from concept to completion.</p>
            </div>
        `,
        cta: 'Request Procurement Services'
    },
    'feed': {
        title: 'Front End Engineering and Design (FEED) Solutions',
        subtitle: 'Meaningful Engineering Solutions',
        description: 'Comprehensive FEED services that lay the foundation for successful project execution and operational excellence.',
        content: `
            <div class="service-detail-content">
                <h3>Our FEED Services</h3>
                <p>We provide meaningful Front End Engineering and Design solutions that establish project scope, budget, and schedule while identifying potential risks and opportunities.</p>
                
                <div class="service-features">
                    <div class="feature-item">
                        <h4>Conceptual Design</h4>
                        <p>Developing initial project concepts and feasibility studies</p>
                    </div>
                    <div class="feature-item">
                        <h4>Process Design</h4>
                        <p>Detailed process flow diagrams and equipment specifications</p>
                    </div>
                    <div class="feature-item">
                        <h4>Cost Estimation</h4>
                        <p>Accurate project cost estimation and budgeting</p>
                    </div>
                    <div class="feature-item">
                        <h4>Risk Assessment</h4>
                        <p>Comprehensive risk identification and mitigation planning</p>
                    </div>
                </div>
                
                <h3>Our Approach</h3>
                <p>Our realistic and logistic approach coupled with safe, cost-effective and environmentally-friendly methods gives us the edge to achieve excellence in our projects.</p>
                
                <h3>Specialized Expertise</h3>
                <p>Highly specialized and equipped with an expert team committed to innovation and productivity, we established a strong foothold in the field of Instrumentations and Engineering Design.</p>
                
                <h3>Project Planning</h3>
                <p>When serving our clients, our first priority is to meet with all key individuals to review every aspect of the project and schedule each phase in line with the project completion date.</p>
            </div>
        `,
        cta: 'Discuss FEED Requirements'
    },
    'civil-construction': {
        title: 'We Have the Best Civil Construction Firm',
        subtitle: 'Comprehensive Civil Engineering Solutions',
        description: 'Expert civil construction services including building, renovation, road construction, and shoreline protection.',
        content: `
            <div class="service-detail-content">
                <h3>Our Civil Construction Services</h3>
                <p>We offer comprehensive civil construction design, building and renovation of existing structures, roads and highway construction, and shoreline protection structures.</p>
                
                <div class="service-features">
                    <div class="feature-item">
                        <h4>Building Construction</h4>
                        <p>Commercial, industrial, and residential building projects</p>
                    </div>
                    <div class="feature-item">
                        <h4>Infrastructure Development</h4>
                        <p>Roads, highways, and municipal infrastructure</p>
                    </div>
                    <div class="feature-item">
                        <h4>Marine Structures</h4>
                        <p>Jetty construction and shoreline protection</p>
                    </div>
                    <div class="feature-item">
                        <h4>Environmental Engineering</h4>
                        <p>Flood/erosion control and geotechnical engineering</p>
                    </div>
                </div>
                
                <h3>Additional Services</h3>
                <p>Our civil construction portfolio includes bond walls, steel and timber structural works, drainage and landscaping works, architectural designs, urban planning and municipal development studies, and civil engineering project feasibility and development studies.</p>
                
                <h3>Why We're the Best</h3>
                <p>Our experienced team of engineers, offshore personnel, and operations staff are in an endless endeavor to serve the markets with solutions for modern-day demands.</p>
                
                <h3>Project Excellence</h3>
                <p>We have exceeded our clients' expectations over the years, bringing resounding solutions to the way they do their businesses. We continue to serve and provide expert solutions in the industry as we grow together with our customers.</p>
            </div>
        `,
        cta: 'Start Your Construction Project'
    },
    'capacity': {
        title: 'Fluiden-Pentra Engineering Capacity',
        subtitle: 'Proven Engineering Capabilities',
        description: 'Demonstrating our extensive engineering capabilities and project execution excellence.',
        content: `
            <div class="service-detail-content">
                <h3>Our Engineering Capacity</h3>
                <p>Founded in 2020, the company was established with the focus of providing specialized services to the Marine and Offshore industries, especially for the upstream oil production sector.</p>
                
                <div class="service-features">
                    <div class="feature-item">
                        <h4>Technical Expertise</h4>
                        <p>Highly specialized team committed to innovation and productivity</p>
                    </div>
                    <div class="feature-item">
                        <h4>Project Management</h4>
                        <p>Comprehensive project planning, management, and support</p>
                    </div>
                    <div class="feature-item">
                        <h4>Resource Availability</h4>
                        <p>Substantial in-house inventory and equipment resources</p>
                    </div>
                    <div class="feature-item">
                        <h4>Geographic Reach</h4>
                        <p>Serving onshore and offshore industries throughout Nigeria</p>
                    </div>
                </div>
                
                <h3>Asset Management</h3>
                <p>We specialize in pipeline pigging operations, pressure testing/commissioning, pressure vessel cleaning, inspection and repairs, corrosion cleaning (grit blasting) and painting, and utility systems management.</p>
                
                <h3>Production Operations</h3>
                <p>We are highly specialized in supplying equipment in well head and flow stations operations division. We also provide services in the greasing of well heads and process valves.</p>
                
                <h3>Our Commitment</h3>
                <p>Fluiden Pentra Engineering Ltd believes that maintenance is one of the tools to optimize production without compromising safety of operation. Our clients can depend on us to provide total maintenance services on projects of any scale.</p>
            </div>
        `,
        cta: 'Explore Our Capabilities'
    }
};

document.addEventListener('DOMContentLoaded', function() {
    // Get DOM elements
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.querySelector('.nav-links');
    const navLinksItems = document.querySelectorAll('.nav-links a');
    const serviceModal = document.getElementById('serviceModal');
    const modalContent = document.getElementById('modalContent');
    const closeModal = document.querySelector('.close-modal');
    
    // Toggle mobile menu
    hamburger.addEventListener('click', function() {
        navLinks.classList.toggle('active');
        hamburger.classList.toggle('active');
        
        // Toggle aria-expanded for accessibility
        const isExpanded = hamburger.getAttribute('aria-expanded') === 'true';
        hamburger.setAttribute('aria-expanded', !isExpanded);
    });
    
    // Close menu when clicking on a link
    navLinksItems.forEach(link => {
        link.addEventListener('click', function() {
            navLinks.classList.remove('active');
            hamburger.classList.remove('active');
            hamburger.setAttribute('aria-expanded', 'false');
        });
    });
    
    // Close menu when clicking outside
    document.addEventListener('click', function(event) {
        const isClickInsideNav = navLinks.contains(event.target);
        const isClickOnHamburger = hamburger.contains(event.target);
        
        if (!isClickInsideNav && !isClickOnHamburger && navLinks.classList.contains('active')) {
            navLinks.classList.remove('active');
            hamburger.classList.remove('active');
            hamburger.setAttribute('aria-expanded', 'false');
        }
    });
    
    // Close menu when pressing Escape key
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape' && navLinks.classList.contains('active')) {
            navLinks.classList.remove('active');
            hamburger.classList.remove('active');
            hamburger.setAttribute('aria-expanded', 'false');
        }
    });
    
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Skip if it's just "#"
            if (href === '#') return;
            
            e.preventDefault();
            
            const targetElement = document.querySelector(href);
            if (targetElement) {
                const headerHeight = document.querySelector('.navbar').offsetHeight;
                const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Service Button Functionality
    document.querySelectorAll('.service-link-btn').forEach(button => {
        button.addEventListener('click', function() {
            const serviceType = this.getAttribute('data-service');
            showServiceDetails(serviceType);
        });
    });
    
    // Show service details in modal
    function showServiceDetails(serviceType) {
        if (serviceDetails[serviceType]) {
            const service = serviceDetails[serviceType];
            
            modalContent.innerHTML = `
                <div class="modal-body">
                    <div class="service-detail-header">
                        <h2>${service.title}</h2>
                        <p>${service.subtitle}</p>
                        <p><em>${service.description}</em></p>
                    </div>
                    ${service.content}
                    <div class="service-cta">
                        <a href="#contact" class="cta-button" onclick="closeServiceModal()">${service.cta}</a>
                    </div>
                </div>
            `;
            
            serviceModal.style.display = 'flex';
            document.body.style.overflow = 'hidden';
        }
    }
    
    // Close modal when clicking the X
    closeModal.addEventListener('click', function() {
        closeServiceModal();
    });
    
    // Close modal when clicking outside
    serviceModal.addEventListener('click', function(e) {
        if (e.target === serviceModal) {
            closeServiceModal();
        }
    });
    
    // Close modal with Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && serviceModal.style.display === 'flex') {
            closeServiceModal();
        }
    });
    
    // Close modal function
    window.closeServiceModal = function() {
        serviceModal.style.display = 'none';
        document.body.style.overflow = 'auto';
    };
    
    // Add scroll effect to navbar
    let lastScrollTop = 0;
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        if (scrollTop > lastScrollTop && scrollTop > 100) {
            // Scrolling down
            navbar.style.transform = 'translateY(-100%)';
            navbar.style.transition = 'transform 0.3s ease';
        } else {
            // Scrolling up
            navbar.style.transform = 'translateY(0)';
            navbar.style.transition = 'transform 0.3s ease';
        }
        
        // Add/remove background on scroll
        if (scrollTop > 50) {
            navbar.style.backgroundColor = 'rgba(255, 255, 255, 0.95)';
            navbar.style.backdropFilter = 'blur(10px)';
        } else {
            navbar.style.backgroundColor = '#fff';
            navbar.style.backdropFilter = 'none';
        }
        
        lastScrollTop = scrollTop;
    });
    
    // Add animation to cards on scroll
    const animateOnScroll = function() {
        const cards = document.querySelectorAll('.mission-card, .service-card, .key-card');
        const windowHeight = window.innerHeight;
        
        cards.forEach(card => {
            const cardPosition = card.getBoundingClientRect().top;
            const animationPoint = 150;
            
            if (cardPosition < windowHeight - animationPoint) {
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }
        });
    };
    
    // Set initial state for animation
    const cards = document.querySelectorAll('.mission-card, .service-card, .key-card');
    cards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    });
    
    // Run animation on load and scroll
    window.addEventListener('load', animateOnScroll);
    window.addEventListener('scroll', animateOnScroll);
    
    // Counter animation for stats
    const animateStats = function() {
        const statsSection = document.querySelector('.mission-statement');
        const stats = document.querySelectorAll('.stat-number');
        
        if (!statsSection || !stats.length) return;
        
        const sectionPosition = statsSection.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;
        
        if (sectionPosition < windowHeight - 100) {
            stats.forEach(stat => {
                const text = stat.textContent;
                const target = parseInt(text);
                const increment = target / 50;
                let current = 0;
                
                const timer = setInterval(() => {
                    current += increment;
                    if (current >= target) {
                        current = target;
                        clearInterval(timer);
                    }
                    stat.textContent = Math.floor(current) + (text.includes('+') ? '+' : '');
                }, 30);
            });
            
            // Remove event listener after animation runs once
            window.removeEventListener('scroll', animateStats);
        }
    };
    
    // Add stats animation on scroll
    window.addEventListener('scroll', animateStats);
    
    // Add active class to current section in navigation
    const updateActiveNav = function() {
        const sections = document.querySelectorAll('section[id]');
        const navLinks = document.querySelectorAll('.nav-links a');
        
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            const navbarHeight = document.querySelector('.navbar').offsetHeight;
            
            if (window.scrollY >= sectionTop - navbarHeight - 50) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    };
    
    // Update active navigation on scroll
    window.addEventListener('scroll', updateActiveNav);
});