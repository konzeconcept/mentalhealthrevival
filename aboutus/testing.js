// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    // Get the expandable card and expanded content elements
    const expandableCard = document.getElementById('expandableCard');
    const expandedContent = document.getElementById('expandedContent');
    
    // Check if elements exist before adding event listener
    if (expandableCard && expandedContent) {
        // Add click event listener to the entire card
        expandableCard.addEventListener('click', function() {
            // Toggle the 'expanded' class on the card
            expandableCard.classList.toggle('expanded');
            
            // Toggle the 'show' class on the expanded content
            expandedContent.classList.toggle('show');
        });
    } else {
        console.error('Required elements not found');
    }
});

console.log('Script loaded');

document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM loaded');
    
    const cards = document.querySelectorAll('.expandable-card');
    console.log('Found', cards.length, 'cards');
    
    cards.forEach((card, index) => {
        console.log('Setting up card', index);
        
        card.addEventListener('click', function(e) {
            console.log('Card', index, 'clicked');
            console.log('Target:', e.target.tagName);
            
            // Simple toggle
            const content = this.querySelector('.expanded-content');
            const isExpanded = this.classList.contains('expanded');
            
            if (!isExpanded) {
                this.classList.add('expanded');
                content.classList.add('show');
            } else {
                this.classList.remove('expanded');
                content.classList.remove('show');
            }
        });
    });
});