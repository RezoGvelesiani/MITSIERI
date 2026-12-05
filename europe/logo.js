// MITSIERI logo: a qvevri cut by the ground line. Pure paths, no fonts.
window.MITSIERI_LOGO = {
  symbol(fill = "#b4432a", line = "#f4ede3", size = 64) {
    return `<svg width="${size}" height="${size}" viewBox="0 0 64 64" aria-label="MITSIERI symbol" role="img">
<path d="M26.5 4H37.5V7.5C37.5 10 49.5 14 49.5 27C49.5 41 38.5 52.5 32 61C25.5 52.5 14.5 41 14.5 27C14.5 14 26.5 10 26.5 7.5Z" fill="${fill}"/>
<rect x="6" y="22" width="52" height="2.4" fill="${line}"/>
<rect x="6" y="22" width="9.6" height="2.4" fill="${fill}"/><rect x="48.4" y="22" width="9.6" height="2.4" fill="${fill}"/>
</svg>`;
  },
  lockup(dark = false, size = 56) {
    const ink = dark ? "#f4ede3" : "#201a15", bg = dark ? "#201a15" : "#f4ede3";
    return `<span class="lockup" style="display:inline-flex;align-items:center;gap:${size * 0.28}px;color:${ink}">
${this.symbol("#b4432a", bg, size)}
<span style="display:grid;line-height:1">
<span style="font-family:'Noto Serif Georgian',serif;font-size:${size * 0.52}px;font-weight:600">მიწიერი</span>
<span style="font-family:Inter,sans-serif;font-size:${size * 0.2}px;letter-spacing:.32em;margin-top:${size * 0.12}px;font-weight:500">MITSIERI</span>
</span></span>`;
  }
};
