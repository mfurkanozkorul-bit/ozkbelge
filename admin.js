const state = getData();

const siteForm = document.getElementById('siteForm');
const featureForm = document.getElementById('featureForm');
const courseForm = document.getElementById('courseForm');
const courseList = document.getElementById('courseList');
const adminNote = document.getElementById('adminNote');
const resetCourse = document.getElementById('resetCourse');

function note(message) {
  adminNote.textContent = message;
}

function fillForms() {
  siteForm.brand.value = state.site.brand;
  siteForm.registrationLabel.value = state.site.registrationLabel;
  siteForm.heroTitle.value = state.site.heroTitle;
  siteForm.heroDescription.value = state.site.heroDescription;
  siteForm.whatsappNumber.value = state.site.whatsappNumber;
  siteForm.footer.value = state.site.footer;

  featureForm.title.value = state.features.title;
  featureForm.description.value = state.features.description;
  featureForm.list.value = state.features.list.join('\n');
}

function renderCourseList() {
  if (!state.courses.length) {
    courseList.innerHTML = '<p>Henüz eğitim kartı yok.</p>';
    return;
  }

  courseList.innerHTML = '';
  state.courses.forEach((course) => {
    const item = document.createElement('article');
    item.className = 'course-admin-item';
    item.innerHTML = `
      <img src="${course.image}" alt="${course.title}" />
      <div>
        <h3>${course.title}</h3>
        <p>${course.description}</p>
        <small>${course.category} • ${course.duration} • ${course.mode}</small>
      </div>
      <div class="actions-row">
        <button class="btn btn-sm" data-edit="${course.id}">Düzenle</button>
        <button class="btn btn-outline btn-sm" data-delete="${course.id}">Sil</button>
      </div>
    `;
    courseList.append(item);
  });

  bindCourseActions();
}

function bindCourseActions() {
  document.querySelectorAll('[data-edit]').forEach((button) => {
    button.addEventListener('click', () => {
      const course = state.courses.find((item) => item.id === button.dataset.edit);
      if (!course) return;
      Object.keys(course).forEach((key) => {
        if (courseForm[key]) {
          courseForm[key].value = course[key];
        }
      });
      window.scrollTo({ top: 0, behavior: 'smooth' });
      note(`"${course.title}" düzenleme için forma yüklendi.`);
    });
  });

  document.querySelectorAll('[data-delete]').forEach((button) => {
    button.addEventListener('click', () => {
      state.courses = state.courses.filter((item) => item.id !== button.dataset.delete);
      saveData(state);
      renderCourseList();
      note('Eğitim kartı silindi.');
    });
  });
}

siteForm.addEventListener('submit', (event) => {
  event.preventDefault();
  state.site = {
    brand: siteForm.brand.value.trim(),
    registrationLabel: siteForm.registrationLabel.value.trim(),
    heroTitle: siteForm.heroTitle.value.trim(),
    heroDescription: siteForm.heroDescription.value.trim(),
    whatsappNumber: siteForm.whatsappNumber.value.trim(),
    footer: siteForm.footer.value.trim()
  };
  saveData(state);
  note('Site ayarları kaydedildi.');
});

featureForm.addEventListener('submit', (event) => {
  event.preventDefault();
  state.features = {
    title: featureForm.title.value.trim(),
    description: featureForm.description.value.trim(),
    list: featureForm.list.value
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean)
  };
  saveData(state);
  note('Neden Biz bilgileri kaydedildi.');
});

courseForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const formData = new FormData(courseForm);
  const id = formData.get('id') || `course-${Date.now()}`;

  const coursePayload = {
    id,
    badge: formData.get('badge').trim(),
    title: formData.get('title').trim(),
    category: formData.get('category').trim(),
    description: formData.get('description').trim(),
    duration: formData.get('duration').trim(),
    mode: formData.get('mode').trim(),
    certificate: formData.get('certificate').trim(),
    image: formData.get('image').trim()
  };

  const index = state.courses.findIndex((item) => item.id === id);
  if (index >= 0) {
    state.courses[index] = coursePayload;
  } else {
    state.courses.push(coursePayload);
  }

  saveData(state);
  courseForm.reset();
  renderCourseList();
  note('Eğitim kartı kaydedildi.');
});

resetCourse.addEventListener('click', () => {
  courseForm.reset();
  note('Eğitim formu temizlendi.');
});

fillForms();
renderCourseList();
