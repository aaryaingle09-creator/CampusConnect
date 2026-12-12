/* ===================================================
   CAMPUSCONNECT - INTERACTIVE SCRIPTS
   Pure Vanilla JavaScript - Zero External Dependencies
=================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // DOM Elements
  const searchInput = document.getElementById('searchInput');
  const clearSearchBtn = document.getElementById('clearSearch');
  const filterButtons = document.querySelectorAll('.filter-btn');
  const eventCards = document.querySelectorAll('.event-card');
  const noResults = document.getElementById('noResults');

  const registrationSection = document.getElementById('register');
  const registerCard = document.getElementById('registerCard');
  const registrationForm = document.getElementById('registrationForm');
  const studentNameInput = document.getElementById('studentName');
  const studentEmailInput = document.getElementById('studentEmail');
  const eventSelect = document.getElementById('eventSelect');
  const registerButtons = document.querySelectorAll('.register-btn');

  const successModal = document.getElementById('successModal');
  const closeModalBtn = document.getElementById('closeModalBtn');
  const modalUserName = document.getElementById('modalUserName');
  const modalEventName = document.getElementById('modalEventName');
  const modalUserEmail = document.getElementById('modalUserEmail');

  const menuToggle = document.getElementById('menuToggle');
  const menuIconBars = document.getElementById('menuIconBars');
  const menuIconClose = document.getElementById('menuIconClose');
  const navLinks = document.getElementById('navLinks');
  const allNavLinks = document.querySelectorAll('.nav-link');

  let activeCategory = 'all';

  /* ================= 1. MOBILE NAVIGATION TOGGLE ================= */
  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('show');
      menuIconBars.style.display = isOpen ? 'none' : 'block';
      menuIconClose.style.display = isOpen ? 'block' : 'none';
    });

    allNavLinks.forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('show');
        menuIconBars.style.display = 'block';
        menuIconClose.style.display = 'none';
      });
    });
  }

  /* ================= 2. ACTIVE NAVIGATION ON SCROLL ================= */
  window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section[id]');
    const scrollY = window.pageYOffset;

    sections.forEach(current => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop - 120;
      const sectionId = current.getAttribute('id');

      if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
        document.querySelectorAll(`.nav-link[href*=${sectionId}]`).forEach(link => {
          link.classList.add('active');
        });
      } else {
        document.querySelectorAll(`.nav-link[href*=${sectionId}]`).forEach(link => {
          link.classList.remove('active');
        });
      }
    });
  });

  /* ================= 3. SEARCH & CATEGORY FILTERS ================= */
  function filterAndSearchEvents() {
    const query = searchInput.value.toLowerCase().trim();
    let visibleCount = 0;

    clearSearchBtn.style.display = query.length > 0 ? 'inline-flex' : 'none';

    eventCards.forEach(card => {
      const category = card.getAttribute('data-category');
      const title = card.querySelector('.event-title').textContent.toLowerCase();
      const desc = card.querySelector('.event-desc').textContent.toLowerCase();

      const matchesCategory = (activeCategory === 'all' || category.toLowerCase() === activeCategory.toLowerCase());
      const matchesSearch = title.includes(query) || desc.includes(query);

      if (matchesCategory && matchesSearch) {
        card.style.display = 'flex';
        visibleCount++;
      } else {
        card.style.display = 'none';
      }
    });

    noResults.style.display = visibleCount === 0 ? 'block' : 'none';
  }

  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      filterButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeCategory = btn.getAttribute('data-category');
      filterAndSearchEvents();
    });
  });

  searchInput.addEventListener('input', filterAndSearchEvents);

  clearSearchBtn.addEventListener('click', () => {
    searchInput.value = '';
    filterAndSearchEvents();
    searchInput.focus();
  });

  /* ================= 4. AUTOMATIC EVENT SELECTION & SCROLL ================= */
  function selectEventAndScroll(targetEventName) {
    if (!eventSelect) return;

    const cleanTarget = targetEventName.trim();
    let matched = false;

    // Iterate through dropdown options and select the exact event
    for (let i = 0; i < eventSelect.options.length; i++) {
      if (eventSelect.options[i].value === cleanTarget) {
        eventSelect.selectedIndex = i;
        matched = true;
        break;
      }
    }

    // Fallback: match partial text if exact value differs
    if (!matched) {
      for (let i = 0; i < eventSelect.options.length; i++) {
        if (eventSelect.options[i].value.toLowerCase().includes(cleanTarget.toLowerCase())) {
          eventSelect.selectedIndex = i;
          matched = true;
          break;
        }
      }
    }

    // Remove any previous error indicators
    eventSelect.parentElement.classList.remove('has-error');

    // Smooth scroll down to the registration form
    if (registrationSection) {
      registrationSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    // Visually highlight registration card to guide the student
    if (registerCard) {
      registerCard.classList.add('card-highlight');
      setTimeout(() => {
        registerCard.classList.remove('card-highlight');
      }, 1200);
    }

    // Auto-focus on student name field
    setTimeout(() => {
      if (studentNameInput) studentNameInput.focus();
    }, 400);
  }

  // Attach click handler to all 6 event card Register buttons
  registerButtons.forEach(button => {
    button.addEventListener('click', (e) => {
      e.preventDefault();
      const eventName = button.getAttribute('data-event');
      selectEventAndScroll(eventName);
    });
  });

  /* ================= 5. FORM VALIDATION & CONFIRMATION MESSAGE ================= */
  function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(String(email).toLowerCase());
  }

  registrationForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const nameVal = studentNameInput.value.trim();
    const emailVal = studentEmailInput.value.trim();
    const eventVal = eventSelect.value;
    let isValid = true;

    // Validate Name
    if (nameVal === '') {
      studentNameInput.parentElement.classList.add('has-error');
      isValid = false;
    } else {
      studentNameInput.parentElement.classList.remove('has-error');
    }

    // Validate Email
    if (emailVal === '' || !validateEmail(emailVal)) {
      studentEmailInput.parentElement.classList.add('has-error');
      isValid = false;
    } else {
      studentEmailInput.parentElement.classList.remove('has-error');
    }

    // Validate Event Selection
    if (!eventVal || eventVal === '') {
      eventSelect.parentElement.classList.add('has-error');
      isValid = false;
    } else {
      eventSelect.parentElement.classList.remove('has-error');
    }

    if (isValid) {
      // Populate confirmation modal with student details
      modalUserName.textContent = nameVal;
      modalEventName.textContent = eventVal;
      modalUserEmail.textContent = emailVal;

      // Show confirmation modal
      successModal.classList.add('active');

      // Reset form
      registrationForm.reset();
    }
  });

  // Clear validation styling dynamically on input
  [studentNameInput, studentEmailInput, eventSelect].forEach(input => {
    input.addEventListener('input', () => {
      if (input.parentElement.classList.contains('has-error')) {
        input.parentElement.classList.remove('has-error');
      }
    });
  });

  /* ================= 6. MODAL DISMISSAL ================= */
  function closeModal() {
    successModal.classList.remove('active');
  }

  if (closeModalBtn) {
    closeModalBtn.addEventListener('click', closeModal);
  }

  window.addEventListener('click', (e) => {
    if (e.target === successModal) closeModal();
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && successModal.classList.contains('active')) {
      closeModal();
    }
  });
});