// Minimal interactions for hero page
document.addEventListener('DOMContentLoaded', ()=>{
	// Smooth scroll for anchors
	document.querySelectorAll('a[href^="#"]').forEach(a=>{
		a.addEventListener('click', (e)=>{
			const href = a.getAttribute('href');
			if(href === '#') return;
			const tgt = document.querySelector(href);
			if(tgt){
				e.preventDefault();
				tgt.scrollIntoView({behavior:'smooth',block:'start'});
			}
		});
	});

	// Hamburger toggle for mobile nav
	const hamburger = document.getElementById('hamburger');
	const topnav = document.getElementById('topnav');

	if(hamburger && topnav){
		hamburger.addEventListener('click', ()=>{
			topnav.classList.toggle('is-open');
			hamburger.classList.toggle('is-active');
		});

		// Close menu when a link is clicked
		topnav.querySelectorAll('a').forEach(a=>{
			a.addEventListener('click', ()=>{
				topnav.classList.remove('is-open');
				hamburger.classList.remove('is-active');
			});
		});
	}

	// Ensure mobile nav is closed on resize/orientation change (prevents it from covering content)
	window.addEventListener('resize', ()=>{
		if(topnav) topnav.classList.remove('is-open');
		if(hamburger) hamburger.classList.remove('is-active');
	});

	window.addEventListener('orientationchange', ()=>{
		if(topnav) topnav.classList.remove('is-open');
		if(hamburger) hamburger.classList.remove('is-active');
	});
});

//  ⭐⭐ FAQ SECTION
// FAQ accordion toggle
document.querySelectorAll('.faq-question').forEach(q=>{
  q.addEventListener('click', ()=>{
    const item = q.parentElement;

    // Close other open items (optional, for single-open behavior)
    document.querySelectorAll('.faq-item').forEach(i=>{
      if(i !== item) i.classList.remove('open');
    });

    // Toggle current item
    item.classList.toggle('open');
  });
});

// ⭐⭐ Contact 
// Contact form validation
const contactForm = document.querySelector('.contact-form');

if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    const name = contactForm.querySelector('#name');
    const phone = contactForm.querySelector('#phone');
    const email = contactForm.querySelector('#email');

    let valid = true;

    // Simple validation checks
    [name, phone, email].forEach(field => {
      if (!field.value.trim()) {
        field.style.borderColor = 'red';
        valid = false;
      } else {
        field.style.borderColor = '#ccc';
      }
    });

    if (!valid) {
      e.preventDefault();
      alert('Please fill in all required fields.');
    } else {
      alert('Form submitted! Our team will contact you soon.');
    }
  });
}
