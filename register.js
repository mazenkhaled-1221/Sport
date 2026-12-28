const form = document.getElementById('form');
const photoInput = document.getElementById('photoInput');

function load() {
  try { return JSON.parse(localStorage.getItem('player')) || {}; }
  catch { return {}; }
}
const old = load();
// قائمة الجنسيات بالعربي
const countryNames = new Intl.DisplayNames(['ar'], { type: 'region' });
'EG SA AE QA KW BH OM YE IQ SY JO LB PS SD LY TN DZ MA MR SO DJ KM FR ES DE IT GB PT NL BE HR CH DK SE NO PL RS TR BR AR UY CO CL MX US CA NG GH CM SN CI ML ZA KE ET JP KR CN IR IN AU'
  .split(' ')
  .map((code) => countryNames.of(code))
  .sort((a, b) => a.localeCompare(b, 'ar'))
  .forEach((name) => document.getElementById('nationSelect').add(new Option(name, name)));
const proofInput = document.getElementById('proofInput');
if (old.id) {
  document.getElementById('title').textContent = 'تعديل البيانات';
  document.getElementById('submit').textContent = 'حفظ التعديلات';
  const stats = document.getElementById('stats');
  stats.hidden = stats.disabled = false;
}
for (const [key, value] of Object.entries(old)) {
  if (form.elements[key]) form.elements[key].value = value;
}
form.elements.birth.max = new Date().toISOString().slice(0, 10);

async function readPhoto(file, size = 400) {
  const img = await createImageBitmap(file);
  const scale = Math.min(1, size / Math.max(img.width, img.height));
  const canvas = document.createElement('canvas');
  canvas.width = img.width * scale;
  canvas.height = img.height * scale;
  canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
  return canvas.toDataURL('image/jpeg', 0.8);
}

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  try {
    const player = Object.fromEntries(new FormData(form));
    const file = photoInput.files[0];
    player.photo = file ? await readPhoto(file) : old.photo || '';
    const proof = proofInput.files[0];
    
    player.proof = proof ? await readPhoto(proof, 1000) : (player.ovr === old.ovr ? old.proof : '') || '';
    player.club = player.club.trim() || 'لاعب حر';
    player.matches ??= '0';
    player.goals ??= '0';
    player.assists ??= '0';
    player.cleans ??= '0';
    player.id = old.id || 'ID-' + String(Date.now()).slice(-6);
    localStorage.setItem('player', JSON.stringify(player));
    location.href = 'index.html';
  } catch {
    alert('معرفناش نحفظ البيانات، جرّب صورة تانية.');
  }
});