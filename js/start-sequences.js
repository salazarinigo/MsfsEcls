// Simulation reference only; operator SOP and ground clearance take precedence.
(function(){
const sequences={
  "a320": [
    "BEFORE START",
    "1 (LEFT) → 2 (RIGHT) — preferred sim/FS2Crew sequence; Airbus FCTM normally prefers 2 → 1."
  ],
  "a340": [
    "BEFORE START",
    "1 + 2 → 3 + 4 (paired starts; stagger master selection per FCTM)."
  ],
  "a380": [
    "BEFORE START",
    "1 + 2 → 3 + 4 (paired starts)."
  ],
  "a350": [
    "BEFORE START",
    "1 (LEFT) → 2 (RIGHT); either order permitted."
  ],
  "a220": [
    "BEFORE START",
    "1 (LEFT) → 2 (RIGHT); operator SOP may differ."
  ],
  "b737": [
    "BEFORE START",
    "2 (RIGHT) → 1 (LEFT); typical SOP."
  ],
  "b777": [
    "BEFORE START",
    "2 (RIGHT) → 1 (LEFT); typical SOP."
  ],
  "b787": [
    "BEFORE START",
    "2 (RIGHT) → 1 (LEFT); typical SOP."
  ],
  "b747": [
    "BEFORE START",
    "4 → 3 → 2 → 1."
  ],
  "md11": [
    "BEFORE START",
    "3 (RIGHT) → 1 (LEFT) → 2 (TAIL); matches existing engine start checklist."
  ],
  "crj": [
    "PRE-START",
    "2 (RIGHT) → 1 (LEFT); typical Aerosoft procedure."
  ],
  "ejet": [
    "BEFORE START",
    "2 (RIGHT) → 1 (LEFT); simulation reference, operator SOP may differ."
  ],
  "cj4": [
    "BEFORE STARTING ENGINES",
    "Either engine first; repeat for the other engine (MSFS operator guide)."
  ],
  "concDc": [
    "BEFORE START",
    "3 → 4 → 2 → 1; pushback variant 3 → 2 on stand, then 4 → 1 clear of stand (Concorde reference; DC Designs implementation not verified)."
  ],
  "concFs": [
    "BEFORE START",
    "3 → 4 → 2 → 1; pushback variant 3 → 2 on stand, then 4 → 1 clear of stand."
  ],
  "atr": [
    "BEFORE PROPELLER ROTATION",
    "Hotel mode: 2 (RIGHT) first, then 1 (LEFT) as required; otherwise follow applicable start procedure."
  ],
  "sf50": [
    "BEFORE START",
    "Single engine — no sequence required."
  ],
  "fs2a320": [
    "PRE-FLIGHT EVENTS - PART 3",
    "1 (LEFT) → 2 (RIGHT); matches existing FS2Crew engine start calls."
  ]
};
for(const [aircraft,[title,note]] of Object.entries(sequences)){
 const page=Array.from(document.querySelectorAll('section.page')).find(s=>s.querySelector('a.nav')?.getAttribute('href')==='#'+aircraft && s.querySelector('h1')?.textContent===title);
 if(!page) {console.warn('Missing start sequence page',aircraft);continue;}
 const form=page.querySelector('form'); if(!form)continue;
 const row=document.createElement('div');row.className='item';row.style.cursor='default';
 const span=document.createElement('span'),label=document.createElement('strong');label.textContent='ENGINE START SEQUENCE';span.append(label,document.createElement('br'),document.createTextNode(note));row.append(span);form.after(row);
}
})();
