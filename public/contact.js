// Contact Form Handler
document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.getElementById('contactForm');
    const successMessage = document.getElementById('successMessage');
    const errorMessage = document.getElementById('errorMessage');

    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            
            // Get form data
            const formData = {
                firstName: document.getElementById('firstName').value,
                lastName: document.getElementById('lastName').value,
                company: document.getElementById('company').value,
                title: document.getElementById('title').value,
                email: document.getElementById('email').value,
                phone: document.getElementById('phone').value,
                region: document.getElementById('region').value,
                industry: document.getElementById('industry').value,
                contactDept: document.getElementById('contactDept').value,
                comments: document.getElementById('comments').value,
                newsletter: document.getElementById('newsletter').value,
                priority: document.getElementById('priority').value,
                subject: document.getElementById('subject').value
            };


            // Hide previous messages
            successMessage.style.display = 'none';
            errorMessage.style.display = 'none';

            // Simulate form submission
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            submitBtn.disabled = true;
            submitBtn.textContent = 'Submitting...';

            // Simulate API call
            setTimeout(() => {
                // Here you would normally send the data to a server
                console.log('Form data:', formData);

                // Show success message
                successMessage.style.display = 'block';
                submitBtn.disabled = false;
                submitBtn.textContent = originalText;

                // Reset form
                contactForm.reset();

                // Hide success message after 3 seconds
                setTimeout(() => {
                    successMessage.style.display = 'none';
                }, 4000);
            }, 1500);
        });
    }

    // Smooth scroll to form
    const formLinks = document.querySelectorAll('a[href="#form"]');
    formLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            //e.preventDefault();
            const formSection = document.getElementById('form');
            if (formSection) {
                formSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
});
