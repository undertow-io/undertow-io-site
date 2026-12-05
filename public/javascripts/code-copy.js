/**
 * Code block copy button functionality
 * Adds a copy button to all code blocks for easy copying
 */
(function() {
    'use strict';

    // Wait for DOM to be ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initCopyButtons);
    } else {
        initCopyButtons();
    }

    function initCopyButtons() {
        // Find all code blocks
        const codeBlocks = document.querySelectorAll('pre code, .listingblock pre');

        codeBlocks.forEach(function(codeBlock) {
            // Skip if already has a copy button
            const container = codeBlock.closest('pre') || codeBlock.parentElement;
            if (container.querySelector('.copy-button')) {
                return;
            }

            // Create copy button
            const button = document.createElement('button');
            button.className = 'copy-button';
            button.textContent = 'Copy';
            button.setAttribute('aria-label', 'Copy code to clipboard');

            // Add click handler
            button.addEventListener('click', function(e) {
                e.preventDefault();
                copyCode(codeBlock, button);
            });

            // Insert button
            const wrapper = codeBlock.closest('.listingblock') || container;
            wrapper.style.position = 'relative';
            wrapper.appendChild(button);
        });
    }

    function copyCode(codeBlock, button) {
        // Get the code text
        let code = codeBlock.textContent || codeBlock.innerText;

        // Copy to clipboard
        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(code).then(function() {
                showCopySuccess(button);
            }).catch(function(err) {
                console.error('Failed to copy code:', err);
                fallbackCopy(code, button);
            });
        } else {
            fallbackCopy(code, button);
        }
    }

    function fallbackCopy(text, button) {
        // Fallback for older browsers
        const textarea = document.createElement('textarea');
        textarea.value = text;
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();

        try {
            document.execCommand('copy');
            showCopySuccess(button);
        } catch (err) {
            console.error('Fallback copy failed:', err);
        }

        document.body.removeChild(textarea);
    }

    function showCopySuccess(button) {
        const originalText = button.textContent;
        button.textContent = 'Copied!';
        button.classList.add('copied');

        setTimeout(function() {
            button.textContent = originalText;
            button.classList.remove('copied');
        }, 2000);
    }
})();
