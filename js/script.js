/* 
    This is our JavaScript file.
    JavaScript adds interactivity and dynamic behavior to web pages.
    It can respond to user actions, manipulate the DOM, and more.
*/

/* 
    DOMContentLoaded Event
    This ensures our JavaScript runs only after the HTML is fully loaded.
    This is important because we need the HTML elements to exist before we can interact with them.
*/
document.addEventListener('DOMContentLoaded', function() {
    /* 
        document.addEventListener listens for events on the page.
        'DOMContentLoaded' fires when the HTML is fully loaded and parsed.
        The function inside is called a "callback" - it runs when the event occurs.
    */
    
    // ============================================
    // MOBILE MENU TOGGLE
    // ============================================
    /* 
        This code handles the mobile menu (hamburger menu).
        When the user clicks the menu button, it shows/hides the navigation menu.
    */
    
    // Get references to the menu button and menu
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    /* 
        document.querySelector() finds the first element matching the CSS selector.
        It's like CSS selectors but in JavaScript.
    */
    const navMenu = document.querySelector('.nav-menu');
    
    // Check if both elements exist (defensive programming)
    if (mobileMenuToggle && navMenu) {
        /* 
            We check if elements exist before using them.
            This prevents errors if the HTML structure changes.
        */
        
        // Add click event listener to the menu button
        mobileMenuToggle.addEventListener('click', function() {
            /* 
                addEventListener('click') listens for mouse clicks.
                When clicked, the function runs.
            */
            
            // Toggle the 'active' class on the menu
            navMenu.classList.toggle('active');
            /* 
                classList.toggle() adds a class if it's not there,
                or removes it if it is. This is perfect for show/hide functionality.
            */
        });
        
        // Close menu when clicking on a link (mobile)
        const navLinks = document.querySelectorAll('.nav-menu a');
        /* 
            querySelectorAll() finds ALL elements matching the selector.
            It returns a list (NodeList) of elements.
        */
        
        navLinks.forEach(function(link) {
            /* 
                forEach() loops through each item in the list.
                It's a modern way to iterate over arrays/NodeLists.
            */
            link.addEventListener('click', function() {
                // Close the menu when a link is clicked
                navMenu.classList.remove('active');
                /* 
                    classList.remove() removes a class from an element.
                */
            });
        });
    }
    
    // ============================================
    // SMOOTH SCROLLING FOR ANCHOR LINKS
    // ============================================
    /* 
        This makes clicking navigation links scroll smoothly to sections.
        Modern browsers support this with CSS, but we add it here for older browsers.
    */
    
    // Get all anchor links (links that start with #)
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    /* 
        a[href^="#"] is a CSS selector that finds all <a> tags
        where the href attribute starts with "#".
    */
    
    anchorLinks.forEach(function(link) {
        link.addEventListener('click', function(event) {
            /* 
                event is automatically passed to the function.
                It contains information about the click event.
            */
            
            const href = link.getAttribute('href');
            /* 
                getAttribute() gets the value of an HTML attribute.
            */
            
            // Only handle links that point to sections (not empty #)
            if (href !== '#' && href.length > 1) {
                const targetId = href.substring(1);
                /* 
                    substring(1) removes the first character (#).
                    So "#home" becomes "home".
                */
                const targetElement = document.getElementById(targetId);
                /* 
                    getElementById() finds an element by its id attribute.
                */
                
                if (targetElement) {
                    // Prevent default link behavior
                    event.preventDefault();
                    /* 
                        preventDefault() stops the browser's default action.
                        Normally, clicking a link jumps immediately to the section.
                        We want smooth scrolling instead.
                    */
                    
                    // Calculate the position to scroll to
                    const offsetTop = targetElement.offsetTop - 70;
                    /* 
                        offsetTop gives the distance from the top of the page.
                        We subtract 70px to account for the fixed navbar height.
                    */
                    
                    // Smooth scroll to the target
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                        /* 
                            behavior: 'smooth' creates a smooth scrolling animation.
                            Without this, it would jump instantly.
                        */
                    });
                }
            }
        });
    });
    
    // ============================================
    // NAVBAR SCROLL EFFECT
    // ============================================
    /* 
        This adds a shadow effect to the navbar when scrolling.
        It makes the navbar more prominent when the user scrolls down.
    */
    
    const navbar = document.querySelector('.navbar');
    
    // Listen for scroll events
    window.addEventListener('scroll', function() {
        /* 
            The scroll event fires whenever the user scrolls the page.
            This can fire many times per second, so be careful with heavy operations.
        */
        
        if (navbar) {
            // Check if user has scrolled down
            if (window.scrollY > 50) {
                /* 
                    window.scrollY is the number of pixels scrolled from the top.
                */
                navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.15)';
                /* 
                    We can change styles directly with element.style.
                    This adds a stronger shadow when scrolled.
                */
            } else {
                // Reset shadow when at top
                navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
            }
        }
    });
    
    // ============================================
    // CONSOLE MESSAGE (FOR LEARNING)
    // ============================================
    /* 
        This is just a friendly message in the browser console.
        Open Developer Tools (F12) to see it.
        This is useful for debugging and learning.
    */
    console.log('Website loaded successfully! 🎉');
    console.log('Open Developer Tools (F12) to see this message and explore the code.');
    /* 
        console.log() outputs messages to the browser's developer console.
        It's very useful for debugging and learning.
    */
});

/* 
    ============================================
    ADDITIONAL NOTES FOR BEGINNERS
    ============================================
    
    1. VARIABLES:
       - const: Used for values that won't change
       - let: Used for values that might change
       - var: Older way (avoid using in modern code)
    
    2. FUNCTIONS:
       - Functions are reusable blocks of code
       - They can take parameters (inputs) and return values (outputs)
       - Arrow functions (() => {}) are a modern shorthand
    
    3. EVENTS:
       - Events are things that happen (clicks, scrolls, etc.)
       - We "listen" for events and respond to them
       - addEventListener() is how we set up event listeners
    
    4. DOM (Document Object Model):
       - The DOM is the HTML structure as JavaScript sees it
       - We can find elements, change them, add new ones, etc.
       - querySelector() and getElementById() are common ways to find elements
    
    5. COMMENTS:
       - // for single-line comments
       - /* */ for multi-line comments
       - Comments help explain what code does (very important!)
*/

