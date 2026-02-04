/* 
    JAVASCRIPT TESTING & DEBUGGING GUIDE
    Portfolio Website - Debug Console Tests
    Last Updated: February 4, 2026
*/

==========================================================
ENABLE DEBUG MODE
==========================================================

To enable detailed console logging, open script.js and change:
    const DEBUG_MODE = true;  // Set to true for debugging

Then reload the page and open the browser DevTools (F12) Console tab.

==========================================================
TESTING CHECKLIST
==========================================================

✓ HAMBURGER MENU FUNCTIONALITY
────────────────────────────────
1. Desktop View (>768px):
   - Menu should NOT appear
   - Hamburger button should be hidden
   - Navigation should be visible in horizontal layout

2. Mobile View (<768px):
   - Click hamburger icon - menu should appear/hide
   - Check console for: "[HAMBURGER] Hamburger clicked"
   - Click navigation links - menu should close
   - Click outside menu - menu should close
   - aria-expanded attribute should toggle between true/false

Console Output Examples:
   ✓ [HAMBURGER] Hamburger menu elements found
   ✓ [HAMBURGER] Hamburger clicked
   ✓ [HAMBURGER] Menu toggled {isExpanded: true}
   ✓ [HAMBURGER] Nav link 0 clicked: About Me
   ✓ [HAMBURGER] Closing menu: click outside detected


✓ SMOOTH SCROLLING
────────────────────────────────
1. Click any navigation link (Home, About Me, Projects, Skills, Contact)
2. Page should scroll smoothly to that section
3. Check console for: "[SCROLL] Smooth scroll link X clicked"
4. Verify target element found message

Console Output Examples:
   ✓ [SCROLL] Smooth scroll links found: 6
   ✓ [SCROLL] Smooth scroll link 1 clicked: #about-me
   ✓ [SCROLL] Target element found, scrolling to: #about-me


✓ PROJECT FILTERING
────────────────────────────────
1. Filter Buttons Visible:
   - All Projects (should be active by default)
   - Frontend
   - Full Stack
   - Tools & Apps

2. Click Each Filter:
   - Button should highlight as active
   - Correct projects should show/hide
   - Check console for filter activity

3. Default View:
   - All projects visible
   - "All Projects" button should be active

Test Procedure:
   1. Reload page - all 3 projects should be visible
   2. Click "Frontend" - only Portfolio Website visible
   3. Click "Full Stack" - only Weather App visible
   4. Click "Tools & Apps" - only Todo List visible
   5. Click "All Projects" - all 3 visible again

Console Output Examples:
   ✓ [FILTER] Filter elements initialized {buttons: 4, cards: 3}
   ✓ [FILTER] Filter button 0 clicked: All Projects
   ✓ [FILTER] Filtering projects by category: all
   ✓ [FILTER] Card 0 (frontend) shown
   ✓ [FILTER] Card 1 (fullstack) shown
   ✓ [FILTER] Filtering complete - 3 projects visible


✓ LIGHTBOX FUNCTIONALITY
────────────────────────────────
1. Image Click:
   - Click any project image
   - Modal should open with image, title, description
   - Background should darken/blur
   - Body scroll should be disabled

2. Navigation:
   - Click "Next" button or press Right Arrow
   - Image should change to next project
   - Click "Previous" button or press Left Arrow
   - Image should change to previous project

3. Close Lightbox:
   - Click X button in top right
   - Click outside image area (on backdrop)
   - Press ESC key
   - Modal should close, scroll should be restored

4. Keyboard Navigation:
   - Left Arrow: Previous image
   - Right Arrow: Next image
   - ESC: Close lightbox

Console Output Examples:
   ✓ [LIGHTBOX] Lightbox elements initialized {modal: true, ...}
   ✓ [LIGHTBOX] Initialized with 3 images
   ✓ [LIGHTBOX] Image 0 clicked, opening lightbox
   ✓ [LIGHTBOX] Lightbox opened - Image: Portfolio Website {index: 0}
   ✓ [LIGHTBOX] Arrow Right pressed
   ✓ [LIGHTBOX] Next image: 1
   ✓ [LIGHTBOX] Lightbox closed


✓ FORM VALIDATION
────────────────────────────────
1. Name Field Tests:
   ✗ Leave empty → "Name is required"
   ✗ Enter "A" → "Name must be at least 2 characters"
   ✗ Enter "123" → "Name can only contain letters..."
   ✓ Enter "John Doe" → Success checkmark appears

2. Email Field Tests:
   ✗ Leave empty → "Email is required"
   ✗ Enter "invalid" → "Please enter a valid email"
   ✓ Enter "user@example.com" → Success checkmark appears

3. Subject Field Tests:
   ✗ Leave empty → "Subject is required"
   ✗ Enter "Hi" → "Subject must be at least 3 characters"
   ✓ Enter "Hello World" → Success checkmark appears

4. Message Field Tests:
   ✗ Leave empty → "Message is required"
   ✗ Enter "Short msg" → "Message must be at least 10 characters"
   ✓ Enter long valid message → Success checkmark appears
   - Character counter should update in real-time
   - Should not exceed 500 characters

5. Form Submission:
   - Invalid: Form shows error banner, no reset
   - Valid: Success message appears, form resets after 1 second
   - Focus shifts to first invalid field on error

Console Output Examples:
   ✓ [FORM] Form validation elements initialized {form: true, ...}
   ✓ [FORM] Validating field: name {valid: false}
   ✓ [FORM] Validating field: name {valid: true}
   ✓ [FORM] Form submission initiated
   ✓ [FORM] Validation results {name: true, email: true, ...}
   ✓ [FORM] Form validation passed - showing success message
   ✓ [FORM] Form reset after successful submission


==========================================================
DEBUGGING WITH BROWSER DEVTOOLS
==========================================================

1. OPEN DEVTOOLS
   - Windows/Linux: F12 or Ctrl+Shift+I
   - Mac: Cmd+Option+I
   - Right-click page → Inspect

2. CONSOLE TAB
   - View all console.log() messages
   - Watch for errors (red text with [ERROR] prefix)
   - Filter by typing in search box

3. COMMON ERRORS & SOLUTIONS

   Error: "Cannot read property 'classList' of null"
   → Solution: Element not found in DOM
   → Check: Element ID matches HTML
   → Debug: Add null checks before accessing properties

   Error: "addEventListener is not a function"
   → Solution: Trying to add listener to null/undefined
   → Check: Element exists in DOM
   → Debug: Add if (element) check before adding listeners

   Error: "Unexpected token in JSON at position X"
   → Solution: JSON parsing failed (not relevant here)
   → Check: Data format is correct

4. CONSOLE FILTERING
   - Type in filter box: "HAMBURGER" to see menu events
   - Type: "FILTER" to see project filtering
   - Type: "LIGHTBOX" to see image modal events
   - Type: "FORM" to see form validation
   - Type: "ERROR" to see only errors

5. BREAKPOINTS (Optional)
   - Click line number in Sources tab to set breakpoint
   - Code pauses at that line
   - Inspect variables in Scope panel
   - Step through code with Step Over (F10)

6. WATCH EXPRESSIONS (Optional)
   - In DevTools Debugger → Watch section
   - Type expression to monitor:
     - contactForm.classList
     - nameInput.value
     - projectImages.length
   - Values update as code runs


==========================================================
MANUAL TESTING PROCEDURE
==========================================================

Complete Test (10-15 minutes):

1. Load page in Chrome
   - Check console for init messages
   - No errors should appear

2. Desktop Mode Testing
   - Resize to 1200px width
   - Test smooth scrolling to each section
   - Verify form validation on all fields

3. Mobile Mode Testing
   - Resize to 375px width (iPhone SE)
   - Test hamburger menu open/close
   - Test smooth scrolling
   - Test form on mobile size

4. Feature Testing
   - Filter: Test all 4 filter buttons
   - Lightbox: Click images, navigate, keyboard
   - Form: Submit valid/invalid data
   - Verify all console logs appear

5. Browser Testing
   - Chrome (Latest)
   - Firefox (Latest)
   - Edge (Latest)
   - Safari (if available)


==========================================================
QUICK DEBUG COMMANDS
==========================================================

Run these in Console to test functions manually:

// Test hamburger menu toggle
document.getElementById('hamburger-menu').click();

// Test form validation
validateEmail('test@example.com');
validateName('John Doe');

// Filter to Frontend projects
document.querySelector('[data-filter="frontend"]').click();

// Open lightbox
document.querySelector('.project-image').click();

// Check how many project images exist
document.querySelectorAll('.project-image').length;

// Check form state
console.log({
    name: nameInput.value,
    email: emailInput.value,
    subject: subjectInput.value,
    message: messageInput.value
});


==========================================================
EXPECTED BEHAVIOR SUMMARY
==========================================================

Feature               | Expected Result
──────────────────────────────────────────────────────
Hamburger Menu        | Toggle on mobile, stays hidden on desktop
Smooth Scroll         | Smooth animation to section
Project Filter        | Shows/hides projects by category
Lightbox Image        | Opens modal with navigation
Form Validation       | Real-time field validation
Error Messages        | Inline red text with specific errors
Success Indicator     | Green checkmark on valid fields
Form Submission       | Success message or error banner
Character Counter     | Updates as user types


==========================================================
DISABLE DEBUG MODE FOR PRODUCTION
==========================================================

Before deploying to production:

1. Open script.js
2. Change: const DEBUG_MODE = false;
3. This removes all console.log statements from output
4. Saves bandwidth and improves performance

