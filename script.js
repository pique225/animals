// بيانات الحيوانات (تخزين مؤقت)
let pets = [];

const gallery = document.getElementById('galleryContainer');
const addPetForm = document.getElementById('addPetForm');
const addTipForm = document.getElementById('addTipForm');
const userTipsContainer = document.getElementById('userTipsContainer');

// عرض الكارت
function createPetCard(pet) {
  const card = document.createElement('div');
  card.className = 'pet-card';
  card.innerHTML = `
    <img src="${pet.img}" alt="${pet.name}">
    <h3>${pet.name}</h3>
    <p class="category">${pet.category}</p>
    <p class="purpose">${pet.purpose}</p>
    <button class="contact-btn" onclick="window.open('https://wa.me/${pet.contact}', '_blank')">اتصل بالمالك</button>
  `;
  gallery.appendChild(card);
}

// معالجة رفع الصورة
function getBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result);
    reader.onerror = error => reject(error);
  });
}

// إضافة حيوان جديد
addPetForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  
  const name = document.getElementById('petName').value;
  const category = document.getElementById('petCategory').value;
  const purpose = document.getElementById('petPurpose').value;
  const contact = document.getElementById('contactInfo').value.replace(/\D/g, ''); // رقم فقط
  const fileInput = document.getElementById('petImage');
  
  if (!fileInput.files[0]) {
    alert('الرجاء اختيار صورة');
    return;
  }
  
  const imgBase64 = await getBase64(fileInput.files[0]);
  
  const newPet = { name, category, purpose, img: imgBase64, contact };
  pets.push(newPet);
  createPetCard(newPet);
  
  addPetForm.reset();
  alert('تمت إضافة الحيوان بنجاح!');
});

// إضافة نصيحة طبية
addTipForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const tip = document.getElementById('tipContent').value;
  const tipDiv = document.createElement('div');
  tipDiv.className = 'tip-card';
  tipDiv.innerHTML = `<p>${tip}</p>`;
  userTipsContainer.appendChild(tipDiv);
  addTipForm.reset();
  alert('تمت إضافة النصيحة!');
});

// تحميل الحيوانات الأولية (اختياري)
document.addEventListener('DOMContentLoaded', () => {
  // يمكنك إضافة حيوانات تجريبية هنا إذا أردت
});