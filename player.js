let player = null;
try { player = JSON.parse(localStorage.getItem('player')); } catch {}

if (!player) {
  location.replace('register.html');
} else {
  const set = (id, text) => (document.getElementById(id).textContent = text);
  set('name', player.name);
  set('club', player.club || 'لاعب حر');
  set('pos', player.position);
  set('nation', player.nation || '—');
  for (const key of ['pac', 'sho', 'pas', 'dri', 'def', 'phy']) set(key, player[key] || '—');
  set('number', `رقم ${player.number}`);
  set('pid', player.id);
  set('ovr', `OVR ${player.ovr ?? '—'}`);
  for (const key of ['matches', 'goals', 'assists']) set(key, player[key] ?? 0);
  set('birth', player.birth);
  set('body', `${player.height} سم · ${player.weight} كجم`);
  if (player.photo) {
    const img = new Image();
    img.src = player.photo;
    img.alt = player.name;
    img.style.cssText = 'width:100%;height:100%;object-fit:cover;border-radius:inherit';
    document.getElementById('photo').replaceChildren(img);
  }
}

document.getElementById('delete').addEventListener('click', () => {
  if (!confirm('متأكد إنك عايز تمسح الأكونت؟ كل البيانات هتتمسح ومش هترجع.')) return;
  localStorage.removeItem('player');
  location.replace('register.html');
});