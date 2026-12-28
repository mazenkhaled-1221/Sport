
const TIERS = [
  { name: 'برونزي', matches: 20, points: 14, cleans: 0, ovr: 65 },
  { name: 'فضي', matches: 40, points: 36, cleans: 0, ovr: 85 },
  { name: 'ذهبي', matches: 50, points: 40, cleans: 0, ovr: 90 },
  { name: 'أسطوري', matches: 75, points: 60, cleans: 0, ovr: 98 },
];

if (player) {
  const defensive = ['GK', 'CB', 'LB', 'RB', 'LWB', 'RWB'].includes(player.position);
  const points = defensive
    ? Number(player.cleans || 0)
    : Number(player.goals || 0) + Number(player.assists || 0);
  const need = (t) => (defensive ? t.cleans : t.points);
  document.getElementById('cleansBox').hidden = !defensive;
  document.getElementById('cleans').textContent = player.cleans || 0;
  const passes = (t) => Number(player.matches || 0) >= t.matches && points >= need(t) && Number(player.ovr || 0) >= t.ovr;
  let level = 0;
  while (level + 1 < TIERS.length && passes(TIERS[level + 1])) level++;

  const card = document.getElementById('fcard');
  const show = (i, animate) => {
    card.dataset.tier = i;
    document.getElementById('tier').textContent = TIERS[i].name;
    if (animate) {
      card.classList.remove('upgrade');
      void card.offsetWidth;
      card.classList.add('upgrade');
    }
  };

  const seen = Number(player.tier || 0);
  show(seen, false);
  setTimeout(() => show(level, level > seen), 600);
  if (level !== seen) {
    player.tier = level;
    try { localStorage.setItem('player', JSON.stringify(player)); } catch {}
  }

  const next = TIERS[level + 1];
  document.getElementById('next').textContent = next
    ? `للترقية لـ ${next.name}: ${next.matches} مباراة، ${need(next)} ${defensive ? 'شباك نظيفة' : '(أهداف + تمريرات)'}، OVR ${next.ovr}`
    : 'وصلت لأعلى مستوى';

  let shown = level;
  document.getElementById('preview').addEventListener('click', () => {
    shown = (shown + 1) % TIERS.length;
    show(shown, true);
  });
}