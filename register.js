const form = document.getElementById('form');
const photoInput = document.getElementById('photoInput');

function load() {
  try { return JSON.parse(localStorage.getItem('player')) || {}; }
  catch { return {}; }
}
const old = load();
const proofInput = document.getElementById('proofInput');
if (old.id) {
  document.getElementById('title').textContent = 'تعديل البيانات';
  document.getElementById('submit').textContent = 'حفظ التعديلات';
  const stats = document.getElementById('stats');
  stats.hidden = stats.disabled = false;
}

function checkProof() {
  proofInput.required = !old.proof || form.elements.ovr.value !== old.ovr;
}
for (const [key, value] of Object.entries(old)) {
  if (form.elements[key]) form.elements[key].value = value;
}
form.elements.ovr.addEventListener('input', checkProof);
checkProof();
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
    player.proof = proof ? await readPhoto(proof, 1000) : old.proof;
    player.matches ??= '0';
    player.goals ??= '0';
    player.assists ??= '0';
    player.id = old.id || 'ID-' + String(Date.now()).slice(-6);
    localStorage.setItem('player', JSON.stringify(player));
    location.href = 'index.html';
  } catch {
    alert('معرفناش نحفظ البيانات، جرّب صورة تانية.');
  }
});