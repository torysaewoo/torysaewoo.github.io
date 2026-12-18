import { mkdir, writeFile } from 'node:fs/promises';

// Quiet 16:9 diagrams share the catalogue's colour and spacing system.
const palette = { bg: '#151c24', line: '#9ac7ef', faint: '#354a5d', panel: '#1d2935' };
const frame = (drawing) => `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="360" viewBox="0 0 640 360"><rect width="640" height="360" fill="${palette.bg}"/><g fill="none" stroke="${palette.line}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">${drawing}</g></svg>`;
const covers = {};
let surface = '';
for (let axis = 0; axis < 2; axis++) {
  for (let i = 0; i <= 12; i++) {
    const points = [];
    for (let j = 0; j <= 32; j++) {
      const u = (i - 6) / 6, v = (j - 16) / 16;
      const x = axis ? u : v, y = axis ? v : u;
      points.push(`${(320 + 100 * (x - y)).toFixed(1)},${(180 + 44 * (x + y) - 60 * (x * x - y * y)).toFixed(1)}`);
    }
    surface += `<polyline points="${points.join(' ')}" stroke-width="1.8"/>`;
  }
}
covers['shape-index-explained'] = surface;
covers['youtube-quiz'] = '<rect x="190" y="62" width="260" height="236" rx="12" stroke="#354a5d"/><path d="M226 88v184" stroke="#354a5d"/>' + [[1, 104], [3, 148], [0, 192], [2, 236]].map(([filled, y]) => [0, 1, 2, 3].map((i) => `<ellipse cx="${264 + i * 46}" cy="${y + 8}" rx="11" ry="15"${i === filled ? ' fill="#9ac7ef"' : ' stroke="#354a5d"'}/>`).join('')).join('');
covers['claude-code-lab'] = '<rect x="140" y="78" width="360" height="204" rx="16" stroke="#354a5d"/><path d="M140 122h360" stroke="#354a5d"/><circle cx="164" cy="100" r="3"/><circle cx="180" cy="100" r="3"/><path d="m190 166 26 22-26 22m48 0h44"/><path d="m392 159 9 30 30 9-30 9-9 30-9-30-30-9 30-9z" fill="#1d2935"/>';
covers['mixlab-flx4'] = '<rect x="110" y="90" width="420" height="180" rx="20" stroke="#354a5d"/><circle cx="215" cy="180" r="56"/><circle cx="215" cy="180" r="18" stroke="#354a5d"/><circle cx="425" cy="180" r="56"/><circle cx="425" cy="180" r="18" stroke="#354a5d"/><path d="M304 126v108m32-108v108" stroke="#354a5d"/><path d="M294 156h20m12 48h20" stroke-width="7"/>';
covers['fem-academy'] = '<path d="M130 260 210 110 320 95 420 130 510 260zM130 260l140-55 50-110 55 110 135 55M210 110l60 95h105l45-75M270 205l50 55 55-55M210 110l110 150 100-130" stroke-width="2"/><g fill="#9ac7ef" stroke="none"><circle cx="130" cy="260" r="5"/><circle cx="210" cy="110" r="5"/><circle cx="320" cy="95" r="5"/><circle cx="420" cy="130" r="5"/><circle cx="510" cy="260" r="5"/><circle cx="270" cy="205" r="5"/><circle cx="375" cy="205" r="5"/><circle cx="320" cy="260" r="5"/></g>';
covers['youtube-notes'] = '<rect x="142" y="95" width="232" height="166" rx="14" stroke="#354a5d"/><path d="m229 143 58 35-58 35z" fill="#1d2935"/><rect x="348" y="70" width="146" height="220" rx="13" fill="#151c24"/><path d="m370 115 8 8 14-16m12 9h63m-97 49 8 8 14-16m12 9h63m-97 49h97" stroke-width="3"/>';
covers['stock-chart-analysis'] = '<path d="M130 80v200h390M130 180h390M130 130h390M130 230h390" stroke="#354a5d"/><path d="M185 192v60m60-112v85m60-62v80m60-121v78m60-122v75m60-53v60"/><g fill="#1d2935"><rect x="176" y="207" width="18" height="30"/><rect x="236" y="158" width="18" height="45"/><rect x="296" y="180" width="18" height="45"/><rect x="356" y="134" width="18" height="45"/><rect x="416" y="94" width="18" height="40"/><rect x="476" y="116" width="18" height="31"/></g>';
covers['threads-choi-archive'] = '<rect x="160" y="72" width="320" height="216" rx="14" stroke="#354a5d"/><path d="M190 110h150m-150 45h260m-260 30h190m-190 30h260m-260 30h150"/><rect x="386" y="94" width="64" height="33" rx="6" fill="#1d2935" stroke="#354a5d"/>';
covers['html-effectiveness-kr'] = '<rect x="128" y="84" width="384" height="192" rx="14" stroke="#354a5d"/><path d="m258 138-48 42 48 42m124-84 48 42-48 42m-45-105-34 126" stroke-width="5"/>';
covers['richrichrich'] = '<path d="M140 270h360M170 270V155h85v115m28 0V95h85v175m28 0V175h70v95"/><path d="M192 180h40m-40 28h40m-40 28h40m75-115h37m-37 30h37m-37 30h37m-37 30h37m-37 30h37m73-37h27m-27 30h27" stroke="#354a5d"/>';
covers['earth-sim'] = '<circle cx="320" cy="180" r="112"/><ellipse cx="320" cy="180" rx="55" ry="112" stroke="#354a5d"/><ellipse cx="320" cy="180" rx="112" ry="48" stroke="#354a5d"/><path d="M208 180h224M320 68v224" stroke="#354a5d"/><path d="m243 114 36 13 7 32 32 12-8 31-22 6-8 44-21-28-6-35-24-16zm112-17 36 20 9 30-21 22-26-14-16-32z" fill="#1d2935" stroke-width="2"/>';

covers['morocco-egypt-trip'] = '<circle cx="455" cy="112" r="26"/><path d="M110 268 230 112l120 156zM300 268l85-108 85 108" fill="#1d2935"/><path d="M230 112v156M385 160v108" stroke="#354a5d"/><path d="M90 268h460" /><path d="M110 300q60-18 120 0t120 0 120 0 80-6" stroke="#354a5d"/><path d="M150 84h14m12 0h14m12 0h14" stroke="#354a5d" stroke-dasharray="2 10"/>';

covers['g2-docs-ko'] = '<rect x="118" y="120" width="170" height="112" rx="34"/><rect x="352" y="120" width="170" height="112" rx="34"/><path d="M288 164q32-22 64 0M118 150 78 132m444 18 40-18"/><path d="M150 158h74m-74 24h106m-106 24h58m176-48h74m-74 24h106m-106 24h58" stroke="#354a5d"/>';

covers['fem-giljabi'] = '<path d="M150 150h340v44H150" stroke="#354a5d" stroke-dasharray="6 8"/><path d="M150 150L209 152L267 159L325 169L382 182L439 197L496 212L484 256L427 241L371 226L315 213L260 203L205 196L150 194z" fill="#1d2935"/><path d="M209 152L205 196M267 159L260 203M325 169L315 213M382 182L371 226M439 197L427 241" stroke-width="2"/><path d="M150 96v160"/><path d="M150 112l-22 22m22 10-22 22m22 10-22 22m22 10-22 22m22 10-22 22" stroke="#354a5d"/><path d="M490 120v74m-13-16 13 16 13-16"/><g fill="#9ac7ef" stroke="none"><circle cx="150" cy="150" r="4.5"/><circle cx="150" cy="194" r="4.5"/><circle cx="209" cy="152" r="4.5"/><circle cx="205" cy="196" r="4.5"/><circle cx="267" cy="159" r="4.5"/><circle cx="260" cy="203" r="4.5"/><circle cx="325" cy="169" r="4.5"/><circle cx="315" cy="213" r="4.5"/><circle cx="382" cy="182" r="4.5"/><circle cx="371" cy="226" r="4.5"/><circle cx="439" cy="197" r="4.5"/><circle cx="427" cy="241" r="4.5"/><circle cx="496" cy="212" r="4.5"/><circle cx="484" cy="256" r="4.5"/></g>';

covers['pkg-reliability-lab'] = '<path d="M150 150h340" stroke="#354a5d" stroke-dasharray="6 8"/><path d="M170 150Q320 215 470 150L470 172Q320 237 170 172z" fill="#1d2935"/><path d="M170 172Q320 237 470 172L470 190Q320 255 170 190z"/><path d="M150 262h340" stroke="#354a5d"/><g fill="#9ac7ef" stroke="none"><circle cx="200" cy="212" r="7"/><circle cx="260" cy="227" r="7"/><circle cx="320" cy="232" r="7"/><circle cx="380" cy="227" r="7"/><circle cx="440" cy="212" r="7"/></g><path d="M320 96v40m-11-14 11 14 11-14"/>';

covers['warpage-ccx-learn'] = '<path d="M140 80v200h370" stroke="#354a5d"/><path d="M140 196h370" stroke="#354a5d" stroke-dasharray="6 8"/><path d="M165 250C250 248 290 246 320 232C360 212 372 196 392 186C430 168 460 160 495 154"/><g fill="#9ac7ef" stroke="none"><circle cx="165" cy="250" r="5.5"/><circle cx="245" cy="248" r="5.5"/><circle cx="320" cy="232" r="5.5"/><circle cx="376" cy="196" r="5.5"/><circle cx="436" cy="168" r="5.5"/><circle cx="495" cy="154" r="5.5"/></g><path d="M176 150Q226 178 276 150" stroke-width="5"/><path d="M400 262Q450 234 500 262" stroke-width="5"/>';

covers['blr-ccx-learn'] = '<rect x="170" y="104" width="300" height="52" rx="6" fill="#1d2935"/><rect x="120" y="212" width="400" height="36" rx="4"/><path d="M130 268h380" stroke="#354a5d"/><g stroke="#354a5d"><ellipse cx="270" cy="184" rx="24" ry="27"/><ellipse cx="320" cy="184" rx="24" ry="27"/><ellipse cx="370" cy="184" rx="24" ry="27"/></g><path d="M194 157C172 168 176 200 206 211h40C262 200 252 168 234 157z" fill="#9ac7ef" stroke="none"/><path d="M406 157C388 168 378 200 394 211h40C464 200 468 168 446 157z" fill="#9ac7ef" stroke="none"/><path d="M250 80h-70m16-12-16 12 16 12M390 80h70m-16-12 16 12-16 12"/>';

covers['mech-anki'] = '<rect x="250" y="84" width="230" height="150" rx="14" stroke="#354a5d"/><path d="M424 112h30m-30 22h18" stroke="#354a5d"/><rect x="160" y="126" width="230" height="150" rx="14" fill="#1d2935"/><path d="M192 250 226 178C258 166 300 158 360 156"/><g fill="#9ac7ef" stroke="none"><circle cx="226" cy="178" r="5.5"/><circle cx="360" cy="156" r="5.5"/></g><path d="M192 250h166" stroke="#354a5d"/>';

covers['interior-sim'] = '<path d="M150 84h340v192H150z" fill="#1d2935"/><path d="M290 84v84m0 44v64M150 190h80m32 0h28M400 276v-70h90" stroke="#354a5d"/><path d="M290 168q22 2 22 22" stroke="#354a5d"/><path d="M330 84h120" stroke-width="7"/><rect x="322" y="112" width="104" height="34" rx="8"/><path d="M322 124h104" stroke="#354a5d"/><rect x="350" y="166" width="48" height="24" rx="4" stroke="#354a5d"/><rect x="170" y="104" width="62" height="64" rx="6"/><path d="M170 124h62" stroke="#354a5d"/><g fill="#9ac7ef" stroke="none"><circle cx="196" cy="232" r="5.5"/><circle cx="352" cy="236" r="5.5"/></g><path d="M196 232h156" stroke-dasharray="2 10"/>';

covers['fem-basics'] = '<path d="M150 112v136"/><path d="M150 128l-22 22m22 14-22 22m22 14-22 22m22 14-22 22" stroke="#354a5d"/><path d="M150 180h20l10-22 20 44 20-44 20 44 20-44 20 44 10-22h8"/><path d="M322 180h8l10-22 20 44 20-44 20 44 20-44 20 44 10-22h8"/><circle cx="310" cy="180" r="12" fill="#1d2935"/><circle cx="470" cy="180" r="12" fill="#1d2935"/><path d="M482 180h56m-14-12 14 12-14 12"/><path d="M310 228v26m160-26v26M310 254h160" stroke="#354a5d"/><g fill="#9ac7ef" stroke="none"><circle cx="310" cy="180" r="4.5"/><circle cx="470" cy="180" r="4.5"/></g>';

covers['letting-go'] = '<path d="M210 196a110 110 0 0 0 220 0z" fill="#1d2935"/><circle cx="320" cy="104" r="26"/><path d="M320 150v20" stroke="#354a5d" stroke-dasharray="2 10"/><path d="M262 76q-26 28 0 56m-30-72q-40 44 0 88m146-72q26 28 0 56m30-72q40 44 0 88" stroke="#354a5d"/><g fill="#9ac7ef" stroke="none"><circle cx="320" cy="180" r="5.5"/></g>';

await mkdir('public/thumbs', { recursive: true });
for (const [id, drawing] of Object.entries(covers)) {
  await writeFile(`public/thumbs/${id}-cover.svg`, frame(drawing));
}
console.log(`Generated ${Object.keys(covers).length} simple covers.`);
