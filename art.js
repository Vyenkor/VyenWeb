// Hand-drawn covers share a baseline and ink weight.
const covers=[
  // Folder
  `<path fill="#222" d="M51 106 42 33 86 29 98 40 162 35 168 107Z"/>
   <path fill="white" d="M58 97 56 32 130 18 148 33 154 90Z M130 19l2 18 16-4"/>
   <path d="m73 46 33-6m-31 14 47-9"/>
   <path fill="#fff" d="M51 106q3-27 12-46l108-8q-10 30-11 52Z"/>
   <path fill="#222" d="m97 71 31-2-2 14-31 2Z"/>
   <path stroke="white" d="m103 77 16-1"/>
   <path d="m34 26-8-8m20 1-2-10m-15 30-14-3M58 101l6-6m1 6 6-6m0 6 6-6"/> `,
  // Terminal
  `<path fill="#222" d="M42 81 40 25q0-8 8-8l104 4 14 10-2 59-55 15Z"/>
   <path fill="white" d="M42 86 40 24q0-8 8-7l102 4q7 0 6 8l-2 60Z"/>
   <path fill="#222" d="M49 76 48 26l100 3-2 50Z"/>
   <path stroke="white" d="m65 42 11 9-11 10m19 0h15"/>
   <path fill="white" d="M42 86 154 89l28 15-2 5-113-1-25-16Z"/>
   <path d="m44 87 24 16 112 1m-111-1-1 5m4-15 70 1m-60 4 36 1M172 26l11-13m-8 23 17-4m-29-13 2-12"/> `,
  // Open book
  `<path fill="#222" d="M25 38q45-13 83 7 35-19 80-8l-6 68q-38-9-73 5-42-13-77-6Z"/>
   <path fill="white" d="M31 31q40-14 76 8 34-23 75-9l-7 67q-36-9-66 8-33-16-72-9Z"/>
   <path d="m107 40 2 64M47 43q25-6 46 4M48 54q24-6 45 4M49 65q20-6 35 1M123 48q16-11 42-8M123 60q15-10 40-8M123 71q13-7 26-7"/>
   <path fill="#222" d="M146 26q6-1 13 0l-3 52-7-7-8 8Z"/>
   <path d="m101 20-5-13m16 14 5-11M89 24l-11-8"/> `,
  // Pet
  `<path fill="white" d="M63 66C52 3 150-4 153 56S69 118 63 66Z"/>
   <path fill="#222" d="M82 54c-2-14 7-16 7-3s-7 11-7 3m34 0c-1-13 7-14 7-2s-6 12-7 2"/>
   <path d="M93 69q10 14 20-1m-61 4q-15-5-14-25m127 24q19-12 11-28M69 20l-7-12m-2 20-12-6"/> `,
  // Chat
  `<path fill="#222" d="M98 62q0-34 42-30 46 3 45 33 0 19-20 27l6 17-26-11q-45 2-47-36Z"/>
   <path fill="white" d="M34 49C30 2 141 0 143 49q0 40-67 38L48 99l7-20Q34 72 34 49Z"/>
   <path stroke-width="9" d="M65 52h1m21-1h1m20-1h1"/> `,
  // XML document
  `<path fill="#222" d="m72 23 60-6 27 22-1 68-83 3Z"/>
   <path fill="white" d="m65 14 61-4 24 24-1 66-81 5Z"/>
   <path d="m126 12-1 24 24-2M92 49 79 63l14 10m24-24 16 11-14 12m-10-28-9 37m60-63 9-11m-2 21 14-4"/> `
];
function illustration(index){
  return `<svg class="drawing" viewBox="0 0 210 124" aria-hidden="true">
    <path stroke-width="1.8" d="M28 111q73-4 158 0m-45 5 29-1m-125 1h21"/>
    <path stroke-width="2.2" d="M20 71q0 9-7 10 7 1 7 9 2-8 8-9-7-2-8-10Zm167-14q0 8-6 10 6 1 6 8 1-6 7-8-7-1-7-10Z"/>
    ${covers[index]}
  </svg>`;
}

// Original line drawings for repositories without interface screenshots.
const repositorySketches={
  'TIA-Portal-SiemensLibrary':`
    <path class="solid" d="M29 49 171 45l8 9-2 24-149 2Z"/>
    <g transform="rotate(-2 100 60)">
      <path class="paper" d="M47 26h56v72H46ZM104 26h28v72h-28ZM133 26h28v72h-28Z"/>
      <path class="yellow" d="M47 38h114v9H47Z"/>
      <path d="M53 32h42m15 0h16m13 0h16M48 84h112M55 90h38m18 0h14m15 0h14"/>
      <path class="solid" d="M55 54h38v22H55Z"/>
      <path class="signal" stroke="#ffdb55" d="M60 66h6v-7h8v11h8v-6h6"/>
      <path stroke-dasharray="1 7" d="M113 55v25m10-25v25m19-25v25m10-25v25"/>
    </g>
    <path d="m36 27-8-5m16-5-4-9m129 82 8 4m-10 3 3 7"/> `,
  'TIA-Portal-V21MCP':`
    <path class="link-wire" stroke-dasharray="4 7" d="M41 33h56l-5 58h77M44 89h62l10-56h51"/>
    <g class="paper">
      <rect x="17" y="20" width="38" height="26" rx="5"/>
      <rect x="152" y="77" width="38" height="26" rx="5"/>
      <circle cx="35" cy="89" r="13"/><circle cx="170" cy="33" r="13"/>
    </g>
    <path d="M25 28h22m-21 9h9m126 48h20m-20 9h8M30 89h10m-5-5v10m130-61h10"/>
    <circle class="solid" cx="107" cy="64" r="31"/>
    <circle class="yellow" cx="103" cy="60" r="31"/>
    <path stroke="#202020" d="M95 47 83 59l12 11m16-22 12 11-12 12m-4-28-8 32"/>
    <path d="M80 21l-5-8m15 5-1-9m44 87 7 7m-18-3 2 9"/> `,
  'TIA-Export-Fb2Xml':`
    <g transform="rotate(-7 75 61)">
      <path class="solid" d="M50 22h49v79H50Z"/>
      <path class="paper" d="M42 18h50v78H42Z"/>
      <path class="yellow" d="M42 31h50v10H42Z"/>
      <path d="M51 53h29M51 64h18m-18 9h23"/>
    </g>
    <g transform="rotate(5 143 60)">
      <path class="paper" d="M119 19h35l15 16v64h-50Z"/>
      <path d="M154 20v16h15m-36 16-9 9 9 8m21-17 9 9-9 8m-7-23-8 30"/>
    </g>
    <g class="transfer">
      <path class="yellow" d="M78 48h24V36l24 20-24 19V63H78Z"/>
      <path d="M112 83H82l9-8m-9 8 9 7"/>
    </g>`,
  'Vyen-Web':`
    <g transform="rotate(-3 105 62)">
      <rect class="solid" x="43" y="23" width="131" height="80" rx="9"/>
      <rect class="paper" x="37" y="18" width="131" height="80" rx="9"/>
      <path d="M38 36h129m-119-9h1m8 0h1m8 0h1"/>
      <path stroke="#ffdc55" stroke-width="9" d="m66 76 76-7"/>
      <g transform="translate(54 41) scale(.29)"><path class="autograph" stroke-width="12" pathLength="1" d="M26 32Q31 75 48 106Q82 42 125 9M104 62C78 125 128 92 145 57C119 157 54 164 80 135C101 112 182 89 192 65C202 40 157 56 158 84C159 117 212 87 231 55L219 94C239 59 275 31 261 70C243 116 300 74 316 56"/></g>
      <path class="yellow" d="m145 78 28 13-12 3 7 13-8 4-6-14-8 9Z"/>
    </g>
    <path d="m24 28-10-4m16-5-8-10m156 26 10-7m-7 18 12-2"/>`
};

function repositoryArt(repo){
  const sketch=repositorySketches[repo];
  if(!sketch)return illustration(1);
  return `<svg class="repo-art" viewBox="0 0 210 124" aria-hidden="true">
    <path stroke-width="1.6" d="M39 110q74-3 130 0m-42 5 27-1m-100 1h17"/>
    ${sketch}
  </svg>`;
}
