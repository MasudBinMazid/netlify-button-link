// Get all buttons with the link-button class
const buttons = document.querySelectorAll('.link-button');

// Add click event listener to each button
buttons.forEach(button => {
  button.addEventListener('click', function() {
    const link = this.getAttribute('data-link');
    if (link) {
      window.open(link, '_blank');
    }
  });
});
