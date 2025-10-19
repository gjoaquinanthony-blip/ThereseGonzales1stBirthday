// app.js
// Expects WEB_APP_URL to be set in config.js
const form = document.getElementById('rsvpForm');
const statusDiv = document.getElementById('status');
const entriesTableBody = document.querySelector('#entriesTable tbody');
const summaryDiv = document.getElementById('summary');

if (typeof WEB_APP_URL === 'undefined' || !WEB_APP_URL) {
  statusDiv.innerHTML = '<span style="color:#b94a6a">⚠️ No WEB_APP_URL set. Open config.js and paste your Google Apps Script Web App URL.</span>';
}

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  if (!WEB_APP_URL) return;

  const name = document.getElementById('name').value.trim();
  const attend = document.querySelector('input[name="attend"]:checked').value;
  const guests = document.getElementById('guests').value || 0;
  const message = document.getElementById('message').value.trim();
  const payload = { name, attend, guests, message };

  try {
    statusDiv.textContent = 'Sending...';
    const res = await fetch(WEB_APP_URL, {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    if (res.ok) {
      statusDiv.textContent = '✅ RSVP recorded. Thank you!';
      form.reset();
      fetchEntries(); // refresh the list
    } else {
      statusDiv.innerHTML = 'Error: ' + (data.error || JSON.stringify(data));
    }
  } catch (err) {
    statusDiv.innerHTML = 'Network error — check your WEB_APP_URL and spreadsheet deployment.';
    console.error(err);
  }
});

async function fetchEntries(){
  if (!WEB_APP_URL) return;
  try {
    const res = await fetch(WEB_APP_URL + '?action=get');
    const data = await res.json();
    renderEntries(data);
  } catch (err) {
    console.error(err);
    summaryDiv.textContent = 'Unable to load entries.';
  }
}

function renderEntries(rows){
  entriesTableBody.innerHTML = '';
  if (!Array.isArray(rows) || rows.length === 0){
    summaryDiv.textContent = 'No responses yet.';
    return;
  }
  let totalYes = 0, totalNo = 0;
  rows.slice().reverse().forEach(row => {
    const tr = document.createElement('tr');
    tr.innerHTML = `<td>${escapeHtml(row.name)}</td>
                    <td>${escapeHtml(row.attend)}</td>
                    <td>${escapeHtml(row.guests)}</td>
                    <td>${escapeHtml(row.message)}</td>
                    <td>${escapeHtml(row.timestamp)}</td>`;
    entriesTableBody.appendChild(tr);
    if (String(row.attend).toLowerCase().startsWith('y')) totalYes += Number(row.guests || 0) + 1;
    else totalNo += 1;
  });
  summaryDiv.textContent = `${totalYes} attending · ${totalNo} not attending (count includes respondents and their guests).`;
}

function escapeHtml(str){
  if (str === null || str === undefined) return '';
  return String(str).replace(/[&<>"']/g, s => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[s]));
}

// Poll every 5 seconds to mimic "real-time" updates
setInterval(fetchEntries, 5000);
fetchEntries();
