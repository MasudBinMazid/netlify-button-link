// Get all buttons with the link-button class
const buttons = document.querySelectorAll('.link-button');

// Add click event listener to each button
buttons.forEach(button => {
  button.addEventListener('click', function() {
    // Check if this is a coming-soon button
    if (this.classList.contains('coming-soon')) {
      showComingSoonPopup();
    } else {
      // Regular link button
      const link = this.getAttribute('data-link');
      if (link) {
        window.open(link, '_blank');
      }
    }
  });
});

// Function to show Coming Soon popup
function showComingSoonPopup() {
  // Create modal overlay
  const modal = document.createElement('div');
  modal.className = 'modal-overlay';
  
  // Create modal content
  const modalContent = document.createElement('div');
  modalContent.className = 'modal-content';
  
  // Create title
  const title = document.createElement('h2');
  title.textContent = 'Coming Soon';
  
  // Create message
  const message = document.createElement('p');
  message.textContent = 'This feature will be available soon. Please check back later!';
  
  // Create close button
  const closeBtn = document.createElement('button');
  closeBtn.className = 'modal-close-btn';
  closeBtn.textContent = 'Close';
  
  // Add elements to modal content
  modalContent.appendChild(title);
  modalContent.appendChild(message);
  modalContent.appendChild(closeBtn);
  
  // Add modal content to overlay
  modal.appendChild(modalContent);
  
  // Add modal to body
  document.body.appendChild(modal);
  
  // Close button handler
  closeBtn.addEventListener('click', function() {
    modal.remove();
  });
  
  // Close modal when clicking outside the content
  modal.addEventListener('click', function(e) {
    if (e.target === modal) {
      modal.remove();
    }
  });
}
