const teams = [
  ['Brock of Cheese', 9, 1568.52, 60.28, 0],
  ['BAHHHHH', 8, 1711.74, 86.86, 1],
  ['Chesus Mevis', 8, 1589.96, 120.48, 2],
  ['Bailey Cheese', 7, 1506.02, 131.54, 5],
  ['Mr Fish', 7, 1470.02, 67.00, 3],
  ['Miles The Mouse', 6, 1621.94, 99.56, 4],
  ['The Cheese People', 6, 1592.66, 169.12, 7],
  ['Cheese Brown', 6, 1454.58, 106.32, 8],
  ['CeeDee Cheese', 5, 1748.72, 117.82, 6],
  ['King Cheese', 3, 1241.70, 90.30, 9]
].map(([name, wins, points, score, avatar], index) => ({
  name, record: `${wins}–${13 - wins}`, points, score, avatar, rank: index + 1
}));

const games = [[7,4],[5,0],[2,6],[8,9],[1,3]].map(pair =>
  pair.map(id => teams.find(team => team.avatar === id))
);
const fmt = new Intl.NumberFormat('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2});
const avatar = team => `<img class="avatar" src="team-${team.avatar}.webp" width="34" height="34" alt="">`;
const teamButton = team => `<button type="button" class="team" data-team="${team.rank}">${avatar(team)}<span>${team.name}</span></button>`;

function standings() {
  return `<table><thead><tr><th scope="col">Rank</th><th scope="col">Team</th><th scope="col">W–L</th><th scope="col">Points for</th></tr></thead><tbody>${teams.map(team =>
    `${team.rank === 7 ? '<tr class="cut"><td colspan="4">PLAYOFF CUTOFF</td></tr>' : ''}<tr class="${team.avatar === 7 ? 'my-team' : ''}"><td>${team.rank}</td><th scope="row">${teamButton(team)}</th><td>${team.record}</td><td>${fmt.format(team.points)}</td></tr>`
  ).join('')}</tbody></table>`;
}

function matchup(game) {
  return `<article class="game" aria-label="${game[0].name} vs ${game[1].name}">${game.map((team, index) =>
    `<div class="scoreline ${team.score > game[1-index].score ? 'winner' : ''}">${teamButton(team)}<strong>${fmt.format(team.score)}</strong></div>`
  ).join('')}</article>`;
}

function race(list) {
  return list.map(team => `<div class="race-row"><span class="seed">${team.rank}</span>${teamButton(team)}<span>${team.record}</span></div>`).join('');
}

document.querySelector('#summary-standings').innerHTML = standings();
document.querySelector('#full-standings').innerHTML = standings();
document.querySelector('#summary-scores').innerHTML = games.slice(0,3).map(matchup).join('');
document.querySelector('#full-scores').innerHTML = games.map(game => `<div class="panel match-card"><span class="pill">FINAL</span>${matchup(game)}<p>Margin · ${fmt.format(Math.abs(game[0].score - game[1].score))} pts</p></div>`).join('');
document.querySelector('#seeds').innerHTML = race(teams.slice(0,6));
document.querySelector('#bubble').innerHTML = race(teams.slice(6));

const pages = [...document.querySelectorAll('[data-page]')];
function route() {
  const active = pages.find(page => '#' + page.id === location.hash) || pages[0];
  pages.forEach(page => { page.hidden = page !== active; });
  document.querySelectorAll('nav a').forEach(link => {
    if (link.hash === '#' + active.id) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
  window.scrollTo(0, 0);
}
window.addEventListener('hashchange', route);
route();

const dialog = document.querySelector('#team-dialog');
document.addEventListener('click', event => {
  const button = event.target.closest('[data-team]');
  if (!button) return;
  const team = teams[Number(button.dataset.team)-1];
  const opponent = games.find(game => game.includes(team)).find(other => other !== team);
  document.querySelector('#team-detail').innerHTML = `${avatar(team)}<p class="eyebrow">RANK ${team.rank} · ${team.record}</p><h2 id="team-title">${team.name}</h2><dl><div><dt>Season points for</dt><dd>${fmt.format(team.points)}</dd></div><div><dt>Week 13 vs ${opponent.name}</dt><dd>${team.score > opponent.score ? 'W' : 'L'} ${fmt.format(team.score)}–${fmt.format(opponent.score)}</dd></div></dl>`;
  dialog.showModal();
});
dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
