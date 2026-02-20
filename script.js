const data = getData();
const chips = document.querySelectorAll('.chip');
const courseGrid = document.getElementById('courseGrid');
const statsSection = document.getElementById('istatistik');
const courseSelect = document.getElementById('courseSelect');
const form = document.getElementById('applicationForm');
const formNote = document.getElementById('formNote');

function renderSiteContent() {
  document.getElementById('brandName').textContent = data.site.brand;
  document.getElementById('registrationLabel').textContent = data.site.registrationLabel;
  document.getElementById('heroTitle').textContent = data.site.heroTitle;
  document.getElementById('heroDescription').textContent = data.site.heroDescription;
  document.getElementById('featuresTitle').textContent = data.features.title;
  document.getElementById('featuresDescription').textContent = data.features.description;
  document.getElementById('footerText').textContent = data.site.footer;

  const featuresList = document.getElementById('featuresList');
  featuresList.innerHTML = '';
  data.features.list.forEach((item) => {
    const li = document.createElement('li');
    li.textContent = `✅ ${item}`;
    featuresList.append(li);
  });
}

function renderStats() {
  statsSection.innerHTML = '';
  data.stats.forEach((stat) => {
    const card = document.createElement('article');
    card.innerHTML = `<h2>${stat.value}</h2><p>${stat.label}</p>`;
    statsSection.append(card);
  });
}

function renderCourses(filter = 'all') {
  courseGrid.innerHTML = '';
  const filtered = data.courses.filter((course) => filter === 'all' || course.category === filter);

  filtered.forEach((course) => {
    const article = document.createElement('article');
    article.className = 'course-card';
    article.dataset.category = course.category;

    const message = `Merhaba, ${course.title} eğitimi hakkında bilgi almak istiyorum.`;
    const whatsappLink = createWhatsAppLink(data.site.whatsappNumber, message);

    article.innerHTML = `
      <img class="course-image" src="${course.image}" alt="${course.title}" loading="lazy" />
      <span class="badge">${course.badge}</span>
      <h3>${course.title}</h3>
      <p>${course.description}</p>
      <ul>
        <li>${course.duration}</li>
        <li>${course.mode}</li>
        <li>${course.certificate}</li>
      </ul>
      <div class="card-actions">
        <a class="btn btn-sm" href="#basvuru" data-course="${course.title}">Başvuru Formu</a>
        <a class="btn btn-outline btn-sm" href="${whatsappLink}" target="_blank" rel="noopener noreferrer">WhatsApp</a>
      </div>
    `;

    courseGrid.append(article);
  });

  bindCourseButtons();
}

function renderSelectOptions() {
  courseSelect.innerHTML = '<option value="">Eğitim seçin</option>';
  data.courses.forEach((course) => {
    const option = document.createElement('option');
    option.value = course.title;
    option.textContent = course.title;
    courseSelect.append(option);
  });
}

function bindCourseButtons() {
  document.querySelectorAll('[data-course]').forEach((button) => {
    button.addEventListener('click', () => {
      courseSelect.value = button.dataset.course;
    });
  });
}

chips.forEach((chip) => {
  chip.addEventListener('click', () => {
    chips.forEach((button) => button.classList.remove('active'));
    chip.classList.add('active');
    renderCourses(chip.dataset.filter);
  });
});

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const formData = new FormData(form);
  const fullName = formData.get('fullname');
  const course = formData.get('course');

  formNote.textContent = `Teşekkürler ${fullName}! ${course} için ön başvurun alındı. Eğitim danışmanımız en kısa sürede sizinle iletişime geçecek.`;
  form.reset();
});

renderSiteContent();
renderStats();
renderSelectOptions();
renderCourses();
