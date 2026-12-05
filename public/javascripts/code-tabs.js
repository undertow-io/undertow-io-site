/**
 * Code tabs functionality
 * Switches between different code examples
 */
(function() {
    'use strict';

    // Wait for DOM to be ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initCodeTabs);
    } else {
        initCodeTabs();
    }

    function initCodeTabs() {
        const tabButtons = document.querySelectorAll('.code-tab-button');

        tabButtons.forEach(function(button) {
            button.addEventListener('click', function() {
                const tabName = this.getAttribute('data-tab');
                const tabsContainer = this.closest('.code-tabs');

                // Remove active class from all buttons and contents in this container
                tabsContainer.querySelectorAll('.code-tab-button').forEach(function(btn) {
                    btn.classList.remove('active');
                });
                tabsContainer.querySelectorAll('.code-tab-content').forEach(function(content) {
                    content.classList.remove('active');
                });

                // Add active class to clicked button and corresponding content
                this.classList.add('active');
                const targetContent = tabsContainer.querySelector('#tab-' + tabName);
                if (targetContent) {
                    targetContent.classList.add('active');
                }
            });
        });
    }
})();
