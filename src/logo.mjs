// Shared outlines from Azmain_Elahi_Interactive.svg. Keep the letters out of the motion layer.
const capitalA = 'M12 480 112 201H178L278 480H209L190 424H98L79 480ZM115 370H173L144 280Z';
const capitalE = 'M1296 201H1480V257H1361V310H1470V365H1361V424H1483V480H1296Z';
const ribbonAxis = 'M979 231C991 118 1185 7 1290 30 1372 48 1445 149 1550 126 1658 105 1729 65 1849 88 1942 105 2012 150 2031 230';

export function monogram(name) {
  return `<a class="monogram" aria-label="${name}, home" href="/">
    <svg viewBox="10 198 558 285" aria-hidden="true" fill-rule="evenodd">
      <path d="${capitalA}"/>
      <path transform="translate(-1000 0)" d="${capitalE}"/>
      <rect class="ae-terminal" x="502" y="417" width="63" height="63" rx="4"/>
    </svg>
  </a>`;
}

// Scope paint servers to this instance. The text heading also works without scripting.
export function wordmark(name, id = 'hero-heading') {
  return `<div class="wordmark is-forming" data-wordmark>
    <h1 id="${id}"><span class="sr-only">${name}</span>
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 2160 502" width="1080" height="251"
        preserveAspectRatio="xMidYMid meet" aria-hidden="true" focusable="false">
        <defs>
          <linearGradient id="${id}-arch" gradientUnits="userSpaceOnUse" x1="972" y1="207" x2="1340" y2="16">
            <stop stop-color="#163cb9"/><stop offset=".53" stop-color="#2256f6"/><stop offset="1" stop-color="#367cfa"/>
          </linearGradient>
          <linearGradient id="${id}-turn" gradientUnits="userSpaceOnUse" x1="1250" y1="38" x2="1565" y2="143">
            <stop stop-color="#007a97"/><stop offset=".36" stop-color="#00acb8"/><stop offset=".7" stop-color="#11c8bf"/><stop offset="1" stop-color="#00989d"/>
          </linearGradient>
          <linearGradient id="${id}-arc" gradientUnits="userSpaceOnUse" x1="1450" y1="146" x2="2023" y2="146">
            <stop stop-color="#142da9"/><stop offset=".4" stop-color="#164cf0"/><stop offset=".74" stop-color="#326bfc"/><stop offset="1" stop-color="#163bc6"/>
          </linearGradient>
          <mask id="${id}-reveal" maskUnits="userSpaceOnUse" x="890" y="-80" width="1250" height="400">
            <path class="ae-reveal" d="${ribbonAxis}" fill="none" pathLength="1000" stroke="white" stroke-width="164"/>
          </mask>
        </defs>
        <g class="ae-ink" fill="#101b30" fill-rule="evenodd" aria-hidden="true">
          <path d="${capitalA}"/>
          <path d="M292 277H455V321L366 429H457V480H288V437L378 328H292Z"/>
          <path d="M474 480V277H534V302C546 283 567 272 592 272 619 272 637 284 647 305 661 284 682 272 708 272 749 272 773 300 773 347V480H710V360C710 338 700 326 682 326 663 326 654 340 654 361V480H592V360C592 338 583 326 565 326 546 326 536 340 536 361V480Z" transform="translate(57.6 0) scale(.87 1)"/>
          <path d="M751 339C755 295 790 272 840 272 896 272 925 298 925 347V480H866V457C854 475 834 485 808 485 770 485 744 462 744 426 744 386 772 367 820 360L864 354V347C864 328 855 319 837 319 820 319 810 326 808 341ZM864 393 833 398C814 401 805 408 805 421 805 432 814 440 829 440 849 440 864 427 864 405Z"/>
          <path d="M947 277H1011V480H947Z"/>
          <path d="M1033 480V277H1094V305C1107 283 1130 272 1156 272 1202 272 1227 303 1227 352V480H1164V366C1164 340 1154 327 1132 327 1110 327 1096 343 1096 369V480Z"/>
          <path d="${capitalE}"/>
          <path d="M1504 197H1567V480H1504Z"/>
          <path transform="translate(838 0)" d="M751 339C755 295 790 272 840 272 896 272 925 298 925 347V480H866V457C854 475 834 485 808 485 770 485 744 462 744 426 744 386 772 367 820 360L864 354V347C864 328 855 319 837 319 820 319 810 326 808 341ZM864 393 833 398C814 401 805 408 805 421 805 432 814 440 829 440 849 440 864 427 864 405Z"/>
          <path d="M1784 480V197H1847V303C1860 283 1881 272 1907 272 1953 272 1978 303 1978 352V480H1915V366C1915 340 1905 327 1883 327 1861 327 1847 343 1847 369V480Z"/>
          <path d="M1999 277H2063V480H1999Z"/>
        </g>
        <g class="ae-fold" mask="url(#${id}-reveal)">
          <g class="ae-ribbon">
            <path fill="url(#${id}-arc)" d="M1432 95C1520 117 1658 26 1806 54 1924 74 2009 134 2031 218 1987 137 1900 110 1804 105 1685 99 1617 145 1535 144 1494 143 1458 126 1432 95Z"/>
            <path fill="url(#${id}-turn)" d="M1232 33C1358 -5 1393 59 1484 106 1525 127 1550 141 1580 140 1496 159 1406 127 1347 85 1304 54 1277 37 1232 33Z"/>
            <path fill="url(#${id}-arch)" d="M976 221C996 69 1193 -25 1340 30 1252 8 1149 81 1088 114 1034 143 995 176 976 221Z"/>
          </g>
          <g class="ae-sweep" fill="none" stroke-linecap="round" opacity="0">
            <path id="${id}-pulse" pathLength="1000" d="${ribbonAxis}"/>
            <use href="#${id}-pulse" stroke="#b4ffff" stroke-width="11" stroke-dasharray="0 1050 50 0" opacity=".53"/>
            <use href="#${id}-pulse" stroke="#f5ffff" stroke-width="18" stroke-dasharray="1 1100"/>
          </g>
        </g>
        <g class="ae-node" fill="#184cdb" aria-hidden="true">
          <circle cx="979" cy="230" r="32"/>
          <circle cx="2031" cy="230" r="32"/>
          <rect class="ae-terminal" x="2084" y="417" width="63" height="63" rx="4"/>
        </g>
      </svg>
    </h1>
    <button type="button" class="wordmark-replay" aria-label="Replay the protein ribbon animation" hidden></button>
  </div>`;
}
