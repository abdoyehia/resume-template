// Print functionality
document.addEventListener('DOMContentLoaded', function() {
    const printButton = document.getElementById('print-btn');
    
    if (printButton) {
        printButton.addEventListener('click', function() {
            window.print();
        });
    }

    // Add smooth scroll behavior for any internal links (if added in the future)
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Hide print button when printing
    window.addEventListener('beforeprint', function() {
        if (printButton) {
            printButton.style.display = 'none';
        }
    });

    window.addEventListener('afterprint', function() {
        if (printButton) {
            printButton.style.display = 'flex';
        }
    });

    // Optional: Add keyboard shortcut for printing (Ctrl+P or Cmd+P is default, but we can add custom ones)
    document.addEventListener('keydown', function(e) {
        // Ctrl/Cmd + Shift + P for print
        if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key === 'P') {
            e.preventDefault();
            window.print();
        }
    });
});

// Optional: Add a simple animation on page load
window.addEventListener('load', function() {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.3s ease-in';
    
    setTimeout(function() {
        document.body.style.opacity = '1';
    }, 50);
});

// Export for potential future use
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        // Exportable functions can be added here if needed
    };
}
