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
