// Cart functionality
let cartCount = 0;
let cartItems = [];

// Add to Cart functionality
document.querySelectorAll('.add-to-cart').forEach(button => {
    button.addEventListener('click', function() {
        const productCard = this.closest('.product-card');
        const productName = productCard.querySelector('h3').textContent;
        const productPrice = productCard.querySelector('.price').textContent;

        cartItems.push({
            name: productName,
            price: productPrice
        });

        cartCount++;
        updateCartIcon();
        
        // Visual feedback
        this.textContent = 'Added!';
        this.style.backgroundColor = '#43e97b';
        
        setTimeout(() => {
            this.textContent = 'Add to Cart';
            this.style.backgroundColor = '';
        }, 2000);
    });
});

// Update cart icon
function updateCartIcon() {
    const cartIcon = document.querySelector('.cart-icon');
    let badge = document.querySelector('.cart-badge');
    
    if (!badge) {
        badge = document.createElement('span');
        badge.className = 'cart-badge';
        cartIcon.appendChild(badge);
        
        // Add styling for badge
        const style = document.createElement('style');
        style.textContent = `
            .cart-badge {
                position: absolute;
                top: -8px;
                right: -8px;
                background: #f5576c;
                color: white;
                border-radius: 50%;
                width: 20px;
                height: 20px;
                display: flex;
                align-items: center;
                justify-content: center;
                font-size: 0.75rem;
                font-weight: bold;
            }
            
            .cart-icon {
                position: relative;
                display: inline-flex;
            }
        `;
        document.head.appendChild(style);
    }
    
    badge.textContent = cartCount;
}

// Cart icon click to go to checkout
document.querySelector('.cart-icon').addEventListener('click', function() {
    window.location.href = 'checkout.html';
});

// Shop Now button
document.querySelector('.cta-button').addEventListener('click', function() {
    document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
});

// Contact Form submission
document.querySelector('.contact-form').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Show success message
    const originalButton = this.querySelector('button');
    const originalText = originalButton.textContent;
    
    originalButton.textContent = 'Message Sent! ✓';
    originalButton.style.backgroundColor = '#43e97b';
    
    // Reset form
    this.reset();
    
    // Restore button
    setTimeout(() => {
        originalButton.textContent = originalText;
        originalButton.style.backgroundColor = '';
    }, 3000);
});

// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// Add scroll animation to elements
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

document.querySelectorAll('.product-card, .feature').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});
