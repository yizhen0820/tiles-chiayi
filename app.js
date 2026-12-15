// ══════════════════════════════════════════════════════════════
// TILE GENERATOR — faithful to reference image style:
//   Rose tile: square outer frame, quatrefoil cutout corners,
//              cream inner field, realistic flower centre
//   Narcissus tile: blue border, mandala 8-petal background,
//              soft scalloped circle, botanical flower
// Each tile has TWO layers: background pattern + foreground motif
// ══════════════════════════════════════════════════════════════

function tileNew(key, size) {
  size = size || 140;
  var s = size, h = s / 2;
  var cfg = TILE_CFG[key] || TILE_CFG.rose;
  var bg = cfg.bg, frame = cfg.frame, inner = cfg.inner;

  // ── FRAME STYLE A: Quatrefoil (rose / warm tones)
  function frameQuatrefoil() {
    var bw = s * 0.072; // border width
    var r  = s * 0.22;  // lobe radius
    var cx = [h, h,     h - r * 1.42, h + r * 1.42];
    var cy = [h - r * 1.42, h + r * 1.42, h, h];
    // outer rect fill
    var out = '<rect width="' + s + '" height="' + s + '" fill="' + frame + '"/>';
    // inner cream field
    out += '<rect x="' + bw + '" y="' + bw + '" width="' + (s - bw * 2) + '" height="' + (s - bw * 2) + '" fill="' + inner + '"/>';
    // four corner cutout circles (create quatrefoil negative space)
    var cr = s * 0.2;
    out += '<circle cx="0" cy="0" r="' + cr + '" fill="' + frame + '"/>';
    out += '<circle cx="' + s + '" cy="0" r="' + cr + '" fill="' + frame + '"/>';
    out += '<circle cx="0" cy="' + s + '" r="' + cr + '" fill="' + frame + '"/>';
    out += '<circle cx="' + s + '" cy="' + s + '" r="' + cr + '" fill="' + frame + '"/>';
    // quatrefoil shape: 4 arc lobes inset
    var ql = s * 0.28; // lobe half-size
    var qPath = 'M ' + h + ' ' + (bw) +
      ' C ' + (h + ql) + ' ' + bw + ' ' + (h + ql) + ' ' + (h - ql) + ' ' + h + ' ' + h +
      ' C ' + h + ' ' + (h - ql) + ' ' + (s - bw - ql) + ' ' + bw + ' ' + (s - bw) + ' ' + bw +
      ' L ' + (s - bw) + ' ' + bw +
      ' C ' + (s - bw) + ' ' + (bw + ql) + ' ' + (h + ql) + ' ' + (h - ql) + ' ' + h + ' ' + h +
      ' C ' + (h + ql) + ' ' + (h + ql) + ' ' + (s - bw) + ' ' + (h - ql) + ' ' + (s - bw) + ' ' + h;
    // simpler: just draw the 4-lobe quatrefoil as a clipped field
    // Use path-based quatrefoil
    var lx = h, ly = h, lr = s * 0.3;
    var qr = lr * 0.7;
    // top, right, bottom, left lobes
    var lobes = [
      [lx, ly - lr], [lx + lr, ly], [lx, ly + lr], [lx - lr, ly]
    ];
    var qShape = '';
    lobes.forEach(function(lobe) {
      qShape += '<circle cx="' + lobe[0] + '" cy="' + lobe[1] + '" r="' + qr + '" fill="' + inner + '"/>';
    });
    // centre square overlap
    var sq = qr * 0.82;
    qShape += '<rect x="' + (h - sq) + '" y="' + (h - sq) + '" width="' + (sq * 2) + '" height="' + (sq * 2) + '" fill="' + inner + '"/>';
    return out + qShape;
  }

  // ── FRAME STYLE B: Mandala rings (narcissus / blue tones)
  function frameMandala() {
    var out = '<rect width="' + s + '" height="' + s + '" fill="' + inner + '"/>';
    // outer thick border
    out += '<rect x="0" y="0" width="' + s + '" height="' + s + '" fill="none" stroke="' + frame + '" stroke-width="' + (s * 0.055) + '"/>';
    // 4 overlapping circles creating mandala rings
    var rc = s * 0.32;
    var offsets = [[h, h - rc], [h, h + rc], [h - rc, h], [h + rc, h]];
    offsets.forEach(function(o) {
      out += '<circle cx="' + o[0] + '" cy="' + o[1] + '" r="' + rc + '" fill="none" stroke="' + cfg.ring1 + '" stroke-width="' + (s * 0.002) + '" opacity="0.55"/>';
      // filled version with low opacity
      out += '<circle cx="' + o[0] + '" cy="' + o[1] + '" r="' + rc + '" fill="' + cfg.ring1 + '" opacity="0.18"/>';
    });
    // 8 petal mandala
    for (var i = 0; i < 8; i++) {
      var ang = (i * 45) * Math.PI / 180;
      var px = h + Math.cos(ang) * s * 0.27;
      var py = h + Math.sin(ang) * s * 0.27;
      out += '<ellipse cx="' + h + '" cy="' + (h - s * 0.26) + '" rx="' + (s * 0.1) + '" ry="' + (s * 0.18) + '" fill="' + frame + '" opacity="0.75" transform="rotate(' + (i * 45) + ',' + h + ',' + h + ')"/>';
    }
    // centre scalloped circle
    var scr = s * 0.285;
    var scallops = 8;
    var scPath = '';
    for (var i = 0; i <= scallops; i++) {
      var a1 = ((i - 0.5) * 360 / scallops - 90) * Math.PI / 180;
      var a2 = (i * 360 / scallops - 90) * Math.PI / 180;
      var midA = ((i - 0.25) * 360 / scallops - 90) * Math.PI / 180;
      var outerR = scr;
      var innerR = scr * 0.82;
      if (i === 0) {
        scPath += 'M ' + (h + outerR * Math.cos(a2)) + ' ' + (h + outerR * Math.sin(a2));
      } else {
        scPath += ' A ' + (outerR * 0.28) + ' ' + (outerR * 0.28) + ' 0 0 1 ' +
          (h + outerR * Math.cos(a2)) + ' ' + (h + outerR * Math.sin(a2));
      }
    }
    scPath += ' Z';
    out += '<circle cx="' + h + '" cy="' + h + '" r="' + scr + '" fill="' + cfg.ring2 + '" opacity="0.88"/>';
    return out;
  }

  // ── FLOWER MOTIFS (realistic botanical style)
  function flowerRose() {
    // Spiral rose with white outline gaps between petals
    var petals = '';
    // Outer petals layer
    var outerR = s * 0.29, outerRy = s * 0.22;
    for (var i = 0; i < 5; i++) {
      var a = (i * 72 - 90) * Math.PI / 180;
      var a1 = (i * 72 - 90 - 30) * Math.PI / 180;
      var a2 = (i * 72 - 90 + 30) * Math.PI / 180;
      petals += '<path d="M ' + h + ' ' + h +
        ' Q ' + (h + outerR * 0.7 * Math.cos(a1)) + ' ' + (h + outerR * 0.7 * Math.sin(a1)) +
        ' ' + (h + outerR * Math.cos(a)) + ' ' + (h + outerR * Math.sin(a)) +
        ' Q ' + (h + outerR * 0.7 * Math.cos(a2)) + ' ' + (h + outerR * 0.7 * Math.sin(a2)) +
        ' ' + h + ' ' + h + ' Z" fill="' + cfg.p1 + '" stroke="white" stroke-width="' + (s * 0.01) + '" opacity="0.92"/>';
    }
    // Mid petals
    var midR = s * 0.2;
    for (var i = 0; i < 5; i++) {
      var a = (i * 72 - 54) * Math.PI / 180;
      var a1 = (i * 72 - 54 - 26) * Math.PI / 180;
      var a2 = (i * 72 - 54 + 26) * Math.PI / 180;
      petals += '<path d="M ' + h + ' ' + h +
        ' Q ' + (h + midR * 0.75 * Math.cos(a1)) + ' ' + (h + midR * 0.75 * Math.sin(a1)) +
        ' ' + (h + midR * Math.cos(a)) + ' ' + (h + midR * Math.sin(a)) +
        ' Q ' + (h + midR * 0.75 * Math.cos(a2)) + ' ' + (h + midR * 0.75 * Math.sin(a2)) +
        ' ' + h + ' ' + h + ' Z" fill="' + cfg.p2 + '" stroke="white" stroke-width="' + (s * 0.012) + '" opacity="0.95"/>';
    }
    // Inner spiral
    petals += '<circle cx="' + h + '" cy="' + h + '" r="' + (s * 0.1) + '" fill="' + cfg.p2 + '" stroke="white" stroke-width="' + (s * 0.01) + '"/>';
    petals += '<circle cx="' + h + '" cy="' + h + '" r="' + (s * 0.06) + '" fill="' + cfg.p3 + '"/>';
    // Spiral line
    petals += '<path d="M ' + h + ' ' + h + ' Q ' + (h + s * 0.04) + ' ' + (h - s * 0.04) + ' ' + (h + s * 0.03) + ' ' + (h - s * 0.08) + '" stroke="white" stroke-width="' + (s * 0.014) + '" fill="none" stroke-linecap="round" opacity="0.7"/>';
    // Leaves
    petals += '<ellipse cx="' + (h - s * 0.25) + '" cy="' + (h + s * 0.12) + '" rx="' + (s * 0.1) + '" ry="' + (s * 0.042) + '" fill="#5A8840" transform="rotate(-35,' + (h - s * 0.25) + ',' + (h + s * 0.12) + ')"/>';
    petals += '<path d="M ' + (h - s * 0.28) + ' ' + (h + s * 0.1) + ' Q ' + (h - s * 0.18) + ' ' + (h + s * 0.08) + ' ' + (h - s * 0.14) + ' ' + (h + s * 0.14) + '" stroke="#4A7030" stroke-width="' + (s * 0.008) + '" fill="none"/>';
    petals += '<ellipse cx="' + (h + s * 0.24) + '" cy="' + (h + s * 0.14) + '" rx="' + (s * 0.09) + '" ry="' + (s * 0.038) + '" fill="#5A8840" transform="rotate(30,' + (h + s * 0.24) + ',' + (h + s * 0.14) + ')"/>';
    return petals;
  }

  function flowerNarcissus() {
    // Botanical narcissus with stem, realistic petals, trumpet centre
    var cx = h, cy = h - s * 0.05;
    // stem
    var f = '<path d="M ' + cx + ' ' + cy + ' Q ' + (cx + s * 0.06) + ' ' + (cy + s * 0.22) + ' ' + (cx + s * 0.04) + ' ' + (cy + s * 0.38) + '" stroke="#4A7A28" stroke-width="' + (s * 0.022) + '" fill="none" stroke-linecap="round"/>';
    // leaves
    f += '<path d="M ' + (cx + s * 0.02) + ' ' + (cy + s * 0.18) + ' Q ' + (cx + s * 0.14) + ' ' + (cy + s * 0.22) + ' ' + (cx + s * 0.18) + ' ' + (cy + s * 0.32) + '" stroke="#5A8A30" stroke-width="' + (s * 0.018) + '" fill="none" stroke-linecap="round"/>';
    f += '<path d="M ' + (cx + s * 0.01) + ' ' + (cy + s * 0.24) + ' Q ' + (cx - s * 0.12) + ' ' + (cy + s * 0.28) + ' ' + (cx - s * 0.16) + ' ' + (cy + s * 0.38) + '" stroke="#5A8A30" stroke-width="' + (s * 0.016) + '" fill="none" stroke-linecap="round"/>';
    // 6 white petals
    for (var i = 0; i < 6; i++) {
      var a = (i * 60 - 80) * Math.PI / 180;
      var pr = s * 0.16;
      f += '<ellipse cx="' + (cx + Math.cos(a) * pr * 0.55) + '" cy="' + (cy + Math.sin(a) * pr * 0.55) + '" rx="' + (s * 0.065) + '" ry="' + (s * 0.145) + '" fill="#F5F2E8" stroke="#E8E0C8" stroke-width="' + (s * 0.007) + '" transform="rotate(' + (i * 60 - 80) + ',' + (cx + Math.cos(a) * pr * 0.55) + ',' + (cy + Math.sin(a) * pr * 0.55) + ')"/>';
    }
    // trumpet / corona
    f += '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + (s * 0.065) + '" ry="' + (s * 0.055) + '" fill="#E8A830" stroke="#C87818" stroke-width="' + (s * 0.01) + '"/>';
    // inner trumpet detail
    f += '<ellipse cx="' + cx + '" cy="' + (cy + s * 0.01) + '" rx="' + (s * 0.04) + '" ry="' + (s * 0.032) + '" fill="#C87818" opacity="0.7"/>';
    // stamens
    for (var i = 0; i < 4; i++) {
      var sa = (i * 90 - 45) * Math.PI / 180;
      f += '<line x1="' + cx + '" y1="' + cy + '" x2="' + (cx + Math.cos(sa) * s * 0.038) + '" y2="' + (cy + Math.sin(sa) * s * 0.038) + '" stroke="#8B5E0A" stroke-width="' + (s * 0.008) + '"/>';
      f += '<circle cx="' + (cx + Math.cos(sa) * s * 0.038) + '" cy="' + (cy + Math.sin(sa) * s * 0.038) + '" r="' + (s * 0.012) + '" fill="#8B5E0A"/>';
    }
    return f;
  }

  function flowerLotus() {
    var cx = h, cy = h;
    var f = '';
    // 8 petals in 2 layers
    for (var i = 0; i < 8; i++) {
      var a = (i * 45) * Math.PI / 180;
      var pr = s * 0.22;
      f += '<ellipse cx="' + (cx + Math.cos(a) * pr * 0.5) + '" cy="' + (cy + Math.sin(a) * pr * 0.5) + '" rx="' + (s * 0.075) + '" ry="' + (s * 0.165) + '" fill="' + cfg.p1 + '" stroke="' + cfg.p2 + '" stroke-width="' + (s * 0.008) + '" opacity="' + (i % 2 === 0 ? 0.9 : 0.65) + '" transform="rotate(' + (i * 45) + ',' + (cx + Math.cos(a) * pr * 0.5) + ',' + (cy + Math.sin(a) * pr * 0.5) + ')"/>';
    }
    // inner petals
    for (var i = 0; i < 5; i++) {
      var a = (i * 72 + 22) * Math.PI / 180;
      var pr2 = s * 0.13;
      f += '<ellipse cx="' + (cx + Math.cos(a) * pr2 * 0.45) + '" cy="' + (cy + Math.sin(a) * pr2 * 0.45) + '" rx="' + (s * 0.054) + '" ry="' + (s * 0.115) + '" fill="' + cfg.p2 + '" opacity="0.95" transform="rotate(' + (i * 72 + 22) + ',' + (cx + Math.cos(a) * pr2 * 0.45) + ',' + (cy + Math.sin(a) * pr2 * 0.45) + ')"/>';
    }
    f += '<circle cx="' + cx + '" cy="' + cy + '" r="' + (s * 0.085) + '" fill="' + cfg.p3 + '"/>';
    // stamens
    for (var i = 0; i < 6; i++) {
      var a = (i * 60) * Math.PI / 180;
      f += '<circle cx="' + (cx + Math.cos(a) * s * 0.046) + '" cy="' + (cy + Math.sin(a) * s * 0.046) + '" r="' + (s * 0.012) + '" fill="#F5EE80"/>';
    }
    return f;
  }

  function flowerChry() {
    var cx = h, cy = h;
    var f = '';
    for (var i = 0; i < 24; i++) {
      var a = (i * 15) * Math.PI / 180;
      var len = i % 2 === 0 ? s * 0.21 : s * 0.155;
      var w   = i % 2 === 0 ? s * 0.048 : s * 0.032;
      f += '<ellipse cx="' + (cx + Math.cos(a) * len * 0.52) + '" cy="' + (cy + Math.sin(a) * len * 0.52) + '" rx="' + w + '" ry="' + len + '" fill="' + (i % 2 === 0 ? cfg.p1 : cfg.p2) + '" stroke="' + cfg.p3 + '" stroke-width="' + (s * 0.005) + '" opacity="' + (i % 2 === 0 ? 0.88 : 0.62) + '" transform="rotate(' + (i * 15) + ',' + (cx + Math.cos(a) * len * 0.52) + ',' + (cy + Math.sin(a) * len * 0.52) + ')"/>';
    }
    f += '<circle cx="' + cx + '" cy="' + cy + '" r="' + (s * 0.1) + '" fill="' + cfg.p3 + '"/>';
    f += '<circle cx="' + cx + '" cy="' + cy + '" r="' + (s * 0.055) + '" fill="' + cfg.p2 + '"/>';
    return f;
  }

  function flowerPlum() {
    var f = '';
    // Branch
    f += '<path d="M ' + (h * 0.64) + ' ' + (s * 0.82) + ' Q ' + (h * 0.78) + ' ' + (h * 0.6) + ' ' + h + ' ' + h + ' Q ' + (h * 1.12) + ' ' + (h * 0.44) + ' ' + (h * 1.3) + ' ' + (s * 0.25) + '" stroke="#6A4020" stroke-width="' + (s * 0.022) + '" fill="none" stroke-linecap="round"/>';
    f += '<path d="M ' + h + ' ' + h + ' Q ' + (h * 1.2) + ' ' + (h * 0.82) + ' ' + (h * 1.36) + ' ' + (h * 0.86) + '" stroke="#6A4020" stroke-width="' + (s * 0.016) + '" fill="none" stroke-linecap="round"/>';
    // Blossoms
    var blossomPos = [[h * 1.3, s * 0.25], [h * 1.36, h * 0.86], [h, h], [h * 0.82, h * 0.62]];
    blossomPos.forEach(function(pos) {
      var bx = pos[0], by = pos[1];
      for (var i = 0; i < 5; i++) {
        var a = (i * 72) * Math.PI / 180;
        f += '<ellipse cx="' + (bx + Math.cos(a) * s * 0.065) + '" cy="' + (by + Math.sin(a) * s * 0.065) + '" rx="' + (s * 0.048) + '" ry="' + (s * 0.07) + '" fill="' + cfg.p1 + '" stroke="' + cfg.p2 + '" stroke-width="' + (s * 0.007) + '" transform="rotate(' + (i * 72) + ',' + (bx + Math.cos(a) * s * 0.065) + ',' + (by + Math.sin(a) * s * 0.065) + ')"/>';
      }
      f += '<circle cx="' + bx + '" cy="' + by + '" r="' + (s * 0.028) + '" fill="' + cfg.p3 + '"/>';
      for (var i = 0; i < 5; i++) {
        var sa = (i * 72) * Math.PI / 180;
        f += '<line x1="' + bx + '" y1="' + by + '" x2="' + (bx + Math.cos(sa) * s * 0.04) + '" y2="' + (by + Math.sin(sa) * s * 0.04) + '" stroke="#C87090" stroke-width="' + (s * 0.007) + '"/>';
        f += '<circle cx="' + (bx + Math.cos(sa) * s * 0.04) + '" cy="' + (by + Math.sin(sa) * s * 0.04) + '" r="' + (s * 0.01) + '" fill="#E8D000"/>';
      }
    });
    return f;
  }

  function flowerOrchid() {
    var cx = h, cy = h;
    var f = '';
    // 2 lateral sepals
    f += '<ellipse cx="' + (cx - s * 0.14) + '" cy="' + (cy - s * 0.06) + '" rx="' + (s * 0.12) + '" ry="' + (s * 0.065) + '" fill="' + cfg.p1 + '" stroke="' + cfg.p2 + '" stroke-width="' + (s * 0.007) + '" transform="rotate(-25,' + (cx - s * 0.14) + ',' + (cy - s * 0.06) + ')"/>';
    f += '<ellipse cx="' + (cx + s * 0.14) + '" cy="' + (cy - s * 0.06) + '" rx="' + (s * 0.12) + '" ry="' + (s * 0.065) + '" fill="' + cfg.p1 + '" stroke="' + cfg.p2 + '" stroke-width="' + (s * 0.007) + '" transform="rotate(25,' + (cx + s * 0.14) + ',' + (cy - s * 0.06) + ')"/>';
    // 3 petals
    f += '<ellipse cx="' + cx + '" cy="' + (cy - s * 0.175) + '" rx="' + (s * 0.075) + '" ry="' + (s * 0.15) + '" fill="' + cfg.p1 + '" stroke="' + cfg.p2 + '" stroke-width="' + (s * 0.007) + '"/>';
    f += '<ellipse cx="' + (cx - s * 0.14) + '" cy="' + (cy + s * 0.04) + '" rx="' + (s * 0.11) + '" ry="' + (s * 0.065) + '" fill="' + cfg.p1 + '" stroke="' + cfg.p2 + '" stroke-width="' + (s * 0.007) + '" transform="rotate(35,' + (cx - s * 0.14) + ',' + (cy + s * 0.04) + ')"/>';
    f += '<ellipse cx="' + (cx + s * 0.14) + '" cy="' + (cy + s * 0.04) + '" rx="' + (s * 0.11) + '" ry="' + (s * 0.065) + '" fill="' + cfg.p1 + '" stroke="' + cfg.p2 + '" stroke-width="' + (s * 0.007) + '" transform="rotate(-35,' + (cx + s * 0.14) + ',' + (cy + s * 0.04) + ')"/>';
    // Labellum (lip)
    f += '<ellipse cx="' + cx + '" cy="' + (cy + s * 0.12) + '" rx="' + (s * 0.1) + '" ry="' + (s * 0.085) + '" fill="' + cfg.p2 + '" stroke="' + cfg.p3 + '" stroke-width="' + (s * 0.008) + '"/>';
    f += '<ellipse cx="' + cx + '" cy="' + (cy + s * 0.12) + '" rx="' + (s * 0.052) + '" ry="' + (s * 0.044) + '" fill="' + cfg.p3 + '" opacity="0.6"/>';
    // column
    f += '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + (s * 0.035) + '" ry="' + (s * 0.055) + '" fill="' + cfg.p2 + '"/>';
    return f;
  }

  // ANIMAL MOTIFS
  function animalFish() {
    var f = '';
    var cx = h, cy = h;
    // body
    f += '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + (s * 0.23) + '" ry="' + (s * 0.14) + '" fill="' + cfg.a1 + '" stroke="' + cfg.a2 + '" stroke-width="' + (s * 0.01) + '"/>';
    // tail
    f += '<path d="M ' + (cx - s * 0.22) + ' ' + cy + ' L ' + (cx - s * 0.38) + ' ' + (cy - s * 0.14) + ' L ' + (cx - s * 0.38) + ' ' + (cy + s * 0.14) + ' Z" fill="' + cfg.a2 + '" opacity="0.85"/>';
    // scales arc
    for (var i = 0; i < 4; i++) {
      for (var j = 0; j < 3 - Math.floor(i / 2); j++) {
        f += '<path d="M ' + (cx - s * 0.02 + i * s * 0.07 - j * s * 0.035) + ' ' + (cy - s * 0.04 + j * s * 0.05) + ' Q ' + (cx + s * 0.02 + i * s * 0.07 - j * s * 0.035) + ' ' + (cy - s * 0.065 + j * s * 0.05) + ' ' + (cx + s * 0.04 + i * s * 0.07 - j * s * 0.035) + ' ' + (cy - s * 0.04 + j * s * 0.05) + '" fill="none" stroke="' + cfg.a2 + '" stroke-width="' + (s * 0.008) + '" opacity="0.5"/>';
      }
    }
    // fin top
    f += '<path d="M ' + (cx + s * 0.05) + ' ' + (cy - s * 0.13) + ' Q ' + (cx + s * 0.1) + ' ' + (cy - s * 0.24) + ' ' + (cx - s * 0.05) + ' ' + (cy - s * 0.13) + '" fill="' + cfg.a1 + '" stroke="' + cfg.a2 + '" stroke-width="' + (s * 0.008) + '" opacity="0.8"/>';
    // eye
    f += '<circle cx="' + (cx + s * 0.17) + '" cy="' + (cy - s * 0.04) + '" r="' + (s * 0.028) + '" fill="white"/>';
    f += '<circle cx="' + (cx + s * 0.17) + '" cy="' + (cy - s * 0.04) + '" r="' + (s * 0.016) + '" fill="#1C1C1C"/>';
    return f;
  }

  function animalCrane() {
    var f = '';
    var cx = h, cy = h;
    // body oval
    f += '<ellipse cx="' + cx + '" cy="' + (cy + s * 0.08) + '" rx="' + (s * 0.15) + '" ry="' + (s * 0.11) + '" fill="white" stroke="#C8C0B8" stroke-width="' + (s * 0.008) + '"/>';
    // neck curve
    f += '<path d="M ' + (cx + s * 0.06) + ' ' + (cy + s * 0.02) + ' Q ' + (cx + s * 0.1) + ' ' + (cy - s * 0.12) + ' ' + (cx + s * 0.06) + ' ' + (cy - s * 0.24) + '" stroke="white" stroke-width="' + (s * 0.09) + '" fill="none" stroke-linecap="round"/>';
    f += '<path d="M ' + (cx + s * 0.06) + ' ' + (cy + s * 0.02) + ' Q ' + (cx + s * 0.1) + ' ' + (cy - s * 0.12) + ' ' + (cx + s * 0.06) + ' ' + (cy - s * 0.24) + '" stroke="#C8C0B8" stroke-width="' + (s * 0.008) + '" fill="none" stroke-linecap="round"/>';
    // head
    f += '<ellipse cx="' + (cx + s * 0.06) + '" cy="' + (cy - s * 0.265) + '" rx="' + (s * 0.055) + '" ry="' + (s * 0.045) + '" fill="white" stroke="#C8C0B8" stroke-width="' + (s * 0.007) + '"/>';
    // red crown
    f += '<ellipse cx="' + (cx + s * 0.04) + '" cy="' + (cy - s * 0.3) + '" rx="' + (s * 0.022) + '" ry="' + (s * 0.016) + '" fill="#C84040"/>';
    // beak
    f += '<path d="M ' + (cx + s * 0.112) + ' ' + (cy - s * 0.265) + ' L ' + (cx + s * 0.2) + ' ' + (cy - s * 0.26) + ' L ' + (cx + s * 0.112) + ' ' + (cy - s * 0.248) + ' Z" fill="#8A7040"/>';
    // left wing spread
    f += '<path d="M ' + (cx - s * 0.04) + ' ' + (cy + s * 0.02) + ' Q ' + (cx - s * 0.24) + ' ' + (cy - s * 0.1) + ' ' + (cx - s * 0.32) + ' ' + (cy + s * 0.04) + ' Q ' + (cx - s * 0.18) + ' ' + (cy + s * 0.1) + ' ' + (cx - s * 0.04) + ' ' + (cy + s * 0.02) + ' Z" fill="white" stroke="#C8C0B8" stroke-width="' + (s * 0.007) + '"/>';
    // right wing (black tip)
    f += '<path d="M ' + (cx + s * 0.04) + ' ' + (cy + s * 0.06) + ' Q ' + (cx + s * 0.22) + ' ' + (cy - s * 0.06) + ' ' + (cx + s * 0.32) + ' ' + (cy + s * 0.06) + ' Q ' + (cx + s * 0.2) + ' ' + (cy + s * 0.14) + ' ' + (cx + s * 0.04) + ' ' + (cy + s * 0.06) + ' Z" fill="' + cfg.a2 + '" opacity="0.65"/>';
    // legs
    f += '<path d="M ' + (cx - s * 0.04) + ' ' + (cy + s * 0.19) + ' L ' + (cx - s * 0.06) + ' ' + (cy + s * 0.36) + ' M ' + (cx + s * 0.04) + ' ' + (cy + s * 0.19) + ' L ' + (cx + s * 0.02) + ' ' + (cy + s * 0.36) + '" stroke="' + cfg.a2 + '" stroke-width="' + (s * 0.01) + '" stroke-linecap="round"/>';
    return f;
  }

  function animalButterfly() {
    var f = '';
    var cx = h, cy = h;
    // upper wings
    f += '<path d="M ' + cx + ' ' + cy + ' Q ' + (cx - s * 0.18) + ' ' + (cy - s * 0.28) + ' ' + (cx - s * 0.32) + ' ' + (cy - s * 0.14) + ' Q ' + (cx - s * 0.28) + ' ' + (cy + s * 0.04) + ' ' + cx + ' ' + cy + ' Z" fill="' + cfg.a1 + '" stroke="' + cfg.a2 + '" stroke-width="' + (s * 0.009) + '" opacity="0.9"/>';
    f += '<path d="M ' + cx + ' ' + cy + ' Q ' + (cx + s * 0.18) + ' ' + (cy - s * 0.28) + ' ' + (cx + s * 0.32) + ' ' + (cy - s * 0.14) + ' Q ' + (cx + s * 0.28) + ' ' + (cy + s * 0.04) + ' ' + cx + ' ' + cy + ' Z" fill="' + cfg.a1 + '" stroke="' + cfg.a2 + '" stroke-width="' + (s * 0.009) + '" opacity="0.9"/>';
    // lower wings
    f += '<path d="M ' + cx + ' ' + cy + ' Q ' + (cx - s * 0.26) + ' ' + (cy + s * 0.08) + ' ' + (cx - s * 0.24) + ' ' + (cy + s * 0.26) + ' Q ' + (cx - s * 0.1) + ' ' + (cy + s * 0.28) + ' ' + cx + ' ' + cy + ' Z" fill="' + cfg.a1 + '" stroke="' + cfg.a2 + '" stroke-width="' + (s * 0.008) + '" opacity="0.8"/>';
    f += '<path d="M ' + cx + ' ' + cy + ' Q ' + (cx + s * 0.26) + ' ' + (cy + s * 0.08) + ' ' + (cx + s * 0.24) + ' ' + (cy + s * 0.26) + ' Q ' + (cx + s * 0.1) + ' ' + (cy + s * 0.28) + ' ' + cx + ' ' + cy + ' Z" fill="' + cfg.a1 + '" stroke="' + cfg.a2 + '" stroke-width="' + (s * 0.008) + '" opacity="0.8"/>';
    // wing patterns
    f += '<circle cx="' + (cx - s * 0.18) + '" cy="' + (cy - s * 0.1) + '" r="' + (s * 0.038) + '" fill="' + cfg.a2 + '" opacity="0.7"/>';
    f += '<circle cx="' + (cx + s * 0.18) + '" cy="' + (cy - s * 0.1) + '" r="' + (s * 0.038) + '" fill="' + cfg.a2 + '" opacity="0.7"/>';
    f += '<circle cx="' + (cx - s * 0.12) + '" cy="' + (cy - s * 0.2) + '" r="' + (s * 0.022) + '" fill="white" opacity="0.8"/>';
    f += '<circle cx="' + (cx + s * 0.12) + '" cy="' + (cy - s * 0.2) + '" r="' + (s * 0.022) + '" fill="white" opacity="0.8"/>';
    // body
    f += '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + (s * 0.022) + '" ry="' + (s * 0.16) + '" fill="#3A2820"/>';
    // antennae
    f += '<path d="M ' + cx + ' ' + (cy - s * 0.14) + ' Q ' + (cx - s * 0.06) + ' ' + (cy - s * 0.26) + ' ' + (cx - s * 0.1) + ' ' + (cy - s * 0.32) + '" stroke="#3A2820" stroke-width="' + (s * 0.01) + '" fill="none"/>';
    f += '<path d="M ' + cx + ' ' + (cy - s * 0.14) + ' Q ' + (cx + s * 0.06) + ' ' + (cy - s * 0.26) + ' ' + (cx + s * 0.1) + ' ' + (cy - s * 0.32) + '" stroke="#3A2820" stroke-width="' + (s * 0.01) + '" fill="none"/>';
    f += '<circle cx="' + (cx - s * 0.1) + '" cy="' + (cy - s * 0.32) + '" r="' + (s * 0.016) + '" fill="' + cfg.a2 + '"/>';
    f += '<circle cx="' + (cx + s * 0.1) + '" cy="' + (cy - s * 0.32) + '" r="' + (s * 0.016) + '" fill="' + cfg.a2 + '"/>';
    return f;
  }

  function animalDeer() {
    var f = '';
    var cx = h, cy = h;
    // body
    f += '<ellipse cx="' + (cx - s * 0.04) + '" cy="' + (cy + s * 0.1) + '" rx="' + (s * 0.2) + '" ry="' + (s * 0.13) + '" fill="' + cfg.a1 + '" stroke="' + cfg.a2 + '" stroke-width="' + (s * 0.008) + '"/>';
    // neck
    f += '<path d="M ' + (cx + s * 0.1) + ' ' + (cy + s * 0.02) + ' L ' + (cx + s * 0.14) + ' ' + (cy - s * 0.16) + '" stroke="' + cfg.a1 + '" stroke-width="' + (s * 0.1) + '" fill="none" stroke-linecap="round"/>';
    f += '<path d="M ' + (cx + s * 0.1) + ' ' + (cy + s * 0.02) + ' L ' + (cx + s * 0.14) + ' ' + (cy - s * 0.16) + '" stroke="' + cfg.a2 + '" stroke-width="' + (s * 0.008) + '" fill="none" stroke-linecap="round"/>';
    // head
    f += '<ellipse cx="' + (cx + s * 0.15) + '" cy="' + (cy - s * 0.2) + '" rx="' + (s * 0.07) + '" ry="' + (s * 0.055) + '" fill="' + cfg.a1 + '" stroke="' + cfg.a2 + '" stroke-width="' + (s * 0.007) + '"/>';
    // antlers
    f += '<path d="M ' + (cx + s * 0.12) + ' ' + (cy - s * 0.24) + ' L ' + (cx + s * 0.06) + ' ' + (cy - s * 0.36) + ' M ' + (cx + s * 0.06) + ' ' + (cy - s * 0.36) + ' L ' + (cx + s * 0.0) + ' ' + (cy - s * 0.42) + ' M ' + (cx + s * 0.06) + ' ' + (cy - s * 0.36) + ' L ' + (cx + s * 0.1) + ' ' + (cy - s * 0.42) + '" stroke="#6A4020" stroke-width="' + (s * 0.01) + '" fill="none" stroke-linecap="round"/>';
    f += '<path d="M ' + (cx + s * 0.18) + ' ' + (cy - s * 0.24) + ' L ' + (cx + s * 0.24) + ' ' + (cy - s * 0.36) + ' M ' + (cx + s * 0.24) + ' ' + (cy - s * 0.36) + ' L ' + (cx + s * 0.3) + ' ' + (cy - s * 0.42) + ' M ' + (cx + s * 0.24) + ' ' + (cy - s * 0.36) + ' L ' + (cx + s * 0.2) + ' ' + (cy - s * 0.42) + '" stroke="#6A4020" stroke-width="' + (s * 0.01) + '" fill="none" stroke-linecap="round"/>';
    // spots
    for (var i = 0; i < 5; i++) {
      f += '<circle cx="' + (cx - s * 0.1 + i * s * 0.06) + '" cy="' + (cy + s * 0.08) + '" r="' + (s * 0.016) + '" fill="#F0E8D0" opacity="0.8"/>';
    }
    // eye
    f += '<circle cx="' + (cx + s * 0.2) + '" cy="' + (cy - s * 0.2) + '" r="' + (s * 0.016) + '" fill="#3A2810"/>';
    // legs
    f += '<path d="M ' + (cx - s * 0.12) + ' ' + (cy + s * 0.22) + ' L ' + (cx - s * 0.14) + ' ' + (cy + s * 0.38) + ' M ' + (cx - s * 0.04) + ' ' + (cy + s * 0.22) + ' L ' + (cx - s * 0.04) + ' ' + (cy + s * 0.38) + ' M ' + (cx + s * 0.04) + ' ' + (cy + s * 0.22) + ' L ' + (cx + s * 0.06) + ' ' + (cy + s * 0.38) + ' M ' + (cx + s * 0.12) + ' ' + (cy + s * 0.22) + ' L ' + (cx + s * 0.14) + ' ' + (cy + s * 0.38) + '" stroke="' + cfg.a2 + '" stroke-width="' + (s * 0.01) + '" stroke-linecap="round"/>';
    return f;
  }

  // COMBINED MOTIFS (flower + animal on one tile)
  function combinedRoseCrane() {
    // Crane perched on a rose branch
    var f = '';
    var s2 = s;
    // Branch / stem from bottom
    f += '<path d="M ' + (h - s2 * 0.1) + ' ' + (s2 * 0.82) + ' Q ' + h + ' ' + (s2 * 0.6) + ' ' + (h + s2 * 0.06) + ' ' + (s2 * 0.42) + '" stroke="#7A5030" stroke-width="' + (s2 * 0.018) + '" fill="none" stroke-linecap="round"/>';
    // Small rose cluster at branch end
    for (var i = 0; i < 5; i++) {
      var a = (i * 72) * Math.PI / 180;
      f += '<ellipse cx="' + ((h + s2 * 0.06) + Math.cos(a) * s2 * 0.085) + '" cy="' + ((s2 * 0.42) + Math.sin(a) * s2 * 0.085) + '" rx="' + (s2 * 0.052) + '" ry="' + (s2 * 0.088) + '" fill="' + cfg.p1 + '" opacity="0.88" transform="rotate(' + (i * 72) + ',' + ((h + s2 * 0.06) + Math.cos(a) * s2 * 0.085) + ',' + ((s2 * 0.42) + Math.sin(a) * s2 * 0.085) + ')"/>';
    }
    f += '<circle cx="' + (h + s2 * 0.06) + '" cy="' + (s2 * 0.42) + '" r="' + (s2 * 0.04) + '" fill="' + cfg.p2 + '"/>';
    // Crane body upper portion
    var cx = h - s2 * 0.08, cy = h * 0.55;
    f += '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + (s2 * 0.13) + '" ry="' + (s2 * 0.09) + '" fill="white" stroke="#B8B0A8" stroke-width="' + (s2 * 0.007) + '"/>';
    f += '<path d="M ' + (cx + s2 * 0.06) + ' ' + (cy - s2 * 0.06) + ' Q ' + (cx + s2 * 0.1) + ' ' + (cy - s2 * 0.18) + ' ' + (cx + s2 * 0.06) + ' ' + (cy - s2 * 0.28) + '" stroke="white" stroke-width="' + (s2 * 0.08) + '" fill="none" stroke-linecap="round"/>';
    f += '<path d="M ' + (cx + s2 * 0.06) + ' ' + (cy - s2 * 0.06) + ' Q ' + (cx + s2 * 0.1) + ' ' + (cy - s2 * 0.18) + ' ' + (cx + s2 * 0.06) + ' ' + (cy - s2 * 0.28) + '" stroke="#B8B0A8" stroke-width="' + (s2 * 0.007) + '" fill="none" stroke-linecap="round"/>';
    f += '<ellipse cx="' + (cx + s2 * 0.06) + '" cy="' + (cy - s2 * 0.31) + '" rx="' + (s2 * 0.048) + '" ry="' + (s2 * 0.038) + '" fill="white" stroke="#B8B0A8" stroke-width="' + (s2 * 0.006) + '"/>';
    f += '<ellipse cx="' + (cx + s2 * 0.04) + '" cy="' + (cy - s2 * 0.34) + '" rx="' + (s2 * 0.018) + '" ry="' + (s2 * 0.013) + '" fill="#C84040"/>';
    f += '<path d="M ' + (cx + s2 * 0.104) + ' ' + (cy - s2 * 0.312) + ' L ' + (cx + s2 * 0.17) + ' ' + (cy - s2 * 0.307) + ' L ' + (cx + s2 * 0.104) + ' ' + (cy - s2 * 0.294) + ' Z" fill="#8A7040"/>';
    // wing
    f += '<path d="M ' + (cx - s2 * 0.02) + ' ' + cy + ' Q ' + (cx - s2 * 0.2) + ' ' + (cy - s2 * 0.08) + ' ' + (cx - s2 * 0.28) + ' ' + (cy + s2 * 0.04) + ' Q ' + (cx - s2 * 0.16) + ' ' + (cy + s2 * 0.1) + ' ' + (cx - s2 * 0.02) + ' ' + cy + ' Z" fill="white" stroke="#B8B0A8" stroke-width="' + (s2 * 0.006) + '"/>';
    // legs on branch
    f += '<path d="M ' + (cx - s2 * 0.04) + ' ' + (cy + s2 * 0.09) + ' L ' + (cx - s2 * 0.02) + ' ' + (cy + s2 * 0.2) + ' M ' + (cx + s2 * 0.02) + ' ' + (cy + s2 * 0.09) + ' L ' + (cx + s2 * 0.04) + ' ' + (cy + s2 * 0.2) + '" stroke="#8A7040" stroke-width="' + (s2 * 0.009) + '" stroke-linecap="round"/>';
    return f;
  }

  function combinedLotusFish() {
    var f = '';
    // Water ripple lines
    for (var i = 0; i < 3; i++) {
      f += '<ellipse cx="' + h + '" cy="' + (s * 0.74 + i * s * 0.04) + '" rx="' + (s * 0.3 - i * s * 0.05) + '" ry="' + (s * 0.03) + '" fill="none" stroke="' + cfg.ring1 + '" stroke-width="' + (s * 0.007) + '" opacity="' + (0.4 - i * 0.1) + '"/>';
    }
    // Fish swimming below
    var fx = h + s * 0.08, fy = s * 0.72;
    f += '<ellipse cx="' + fx + '" cy="' + fy + '" rx="' + (s * 0.16) + '" ry="' + (s * 0.085) + '" fill="' + cfg.a1 + '" stroke="' + cfg.a2 + '" stroke-width="' + (s * 0.008) + '"/>';
    f += '<path d="M ' + (fx - s * 0.15) + ' ' + fy + ' L ' + (fx - s * 0.26) + ' ' + (fy - s * 0.08) + ' L ' + (fx - s * 0.26) + ' ' + (fy + s * 0.08) + ' Z" fill="' + cfg.a2 + '" opacity="0.85"/>';
    f += '<circle cx="' + (fx + s * 0.12) + '" cy="' + (fy - s * 0.025) + '" r="' + (s * 0.02) + '" fill="white"/>';
    f += '<circle cx="' + (fx + s * 0.12) + '" cy="' + (fy - s * 0.025) + '" r="' + (s * 0.012) + '" fill="#1C1C1C"/>';
    // Lotus above water
    var lx = h, ly = h - s * 0.06;
    f += '<path d="M ' + lx + ' ' + (ly + s * 0.16) + ' L ' + lx + ' ' + (s * 0.72) + '" stroke="#4A7A28" stroke-width="' + (s * 0.018) + '" fill="none"/>';
    f += '<ellipse cx="' + (lx - s * 0.1) + '" cy="' + (ly + s * 0.1) + '" rx="' + (s * 0.1) + '" ry="' + (s * 0.04) + '" fill="#5A8840" transform="rotate(-20,' + (lx - s * 0.1) + ',' + (ly + s * 0.1) + ')"/>';
    for (var i = 0; i < 8; i++) {
      var a = (i * 45) * Math.PI / 180;
      var pr = s * 0.18;
      f += '<ellipse cx="' + (lx + Math.cos(a) * pr * 0.5) + '" cy="' + (ly + Math.sin(a) * pr * 0.5) + '" rx="' + (s * 0.06) + '" ry="' + (s * 0.14) + '" fill="' + cfg.p1 + '" stroke="' + cfg.p2 + '" stroke-width="' + (s * 0.006) + '" opacity="' + (i % 2 === 0 ? 0.9 : 0.65) + '" transform="rotate(' + (i * 45) + ',' + (lx + Math.cos(a) * pr * 0.5) + ',' + (ly + Math.sin(a) * pr * 0.5) + ')"/>';
    }
    f += '<circle cx="' + lx + '" cy="' + ly + '" r="' + (s * 0.07) + '" fill="' + cfg.p3 + '"/>';
    return f;
  }

  function combinedPlumButterfly() {
    var f = '';
    // Plum branch
    f += '<path d="M ' + (h * 0.7) + ' ' + (s * 0.85) + ' Q ' + (h * 0.8) + ' ' + (s * 0.55) + ' ' + h + ' ' + (s * 0.42) + ' Q ' + (h * 1.1) + ' ' + (s * 0.3) + ' ' + (h * 1.22) + ' ' + (s * 0.22) + '" stroke="#7A5030" stroke-width="' + (s * 0.02) + '" fill="none" stroke-linecap="round"/>';
    f += '<path d="M ' + h + ' ' + (s * 0.42) + ' Q ' + (h * 1.15) + ' ' + (s * 0.44) + ' ' + (h * 1.28) + ' ' + (s * 0.5) + '" stroke="#7A5030" stroke-width="' + (s * 0.015) + '" fill="none" stroke-linecap="round"/>';
    // Plum blossoms on branch
    [[h * 1.22, s * 0.22], [h, s * 0.42], [h * 0.84, s * 0.62], [h * 1.28, s * 0.5]].forEach(function(pt) {
      var bx = pt[0], by = pt[1];
      for (var i = 0; i < 5; i++) {
        var a = (i * 72) * Math.PI / 180;
        f += '<circle cx="' + (bx + Math.cos(a) * s * 0.055) + '" cy="' + (by + Math.sin(a) * s * 0.055) + '" r="' + (s * 0.042) + '" fill="' + cfg.p1 + '" stroke="' + cfg.p2 + '" stroke-width="' + (s * 0.006) + '" opacity="0.88"/>';
      }
      f += '<circle cx="' + bx + '" cy="' + by + '" r="' + (s * 0.022) + '" fill="#E8D000"/>';
    });
    // Butterfly hovering
    var bfx = h * 0.68, bfy = s * 0.3;
    f += '<path d="M ' + bfx + ' ' + bfy + ' Q ' + (bfx - s * 0.13) + ' ' + (bfy - s * 0.2) + ' ' + (bfx - s * 0.24) + ' ' + (bfy - s * 0.1) + ' Q ' + (bfx - s * 0.2) + ' ' + (bfy + s * 0.02) + ' ' + bfx + ' ' + bfy + ' Z" fill="' + cfg.a1 + '" stroke="' + cfg.a2 + '" stroke-width="' + (s * 0.008) + '" opacity="0.88"/>';
    f += '<path d="M ' + bfx + ' ' + bfy + ' Q ' + (bfx + s * 0.13) + ' ' + (bfy - s * 0.2) + ' ' + (bfx + s * 0.24) + ' ' + (bfy - s * 0.1) + ' Q ' + (bfx + s * 0.2) + ' ' + (bfy + s * 0.02) + ' ' + bfx + ' ' + bfy + ' Z" fill="' + cfg.a1 + '" stroke="' + cfg.a2 + '" stroke-width="' + (s * 0.008) + '" opacity="0.88"/>';
    f += '<path d="M ' + bfx + ' ' + bfy + ' Q ' + (bfx - s * 0.16) + ' ' + (bfy + s * 0.06) + ' ' + (bfx - s * 0.15) + ' ' + (bfy + s * 0.18) + ' Q ' + (bfx - s * 0.06) + ' ' + (bfy + s * 0.2) + ' ' + bfx + ' ' + bfy + ' Z" fill="' + cfg.a1 + '" stroke="' + cfg.a2 + '" stroke-width="' + (s * 0.007) + '" opacity="0.78"/>';
    f += '<path d="M ' + bfx + ' ' + bfy + ' Q ' + (bfx + s * 0.16) + ' ' + (bfy + s * 0.06) + ' ' + (bfx + s * 0.15) + ' ' + (bfy + s * 0.18) + ' Q ' + (bfx + s * 0.06) + ' ' + (bfy + s * 0.2) + ' ' + bfx + ' ' + bfy + ' Z" fill="' + cfg.a1 + '" stroke="' + cfg.a2 + '" stroke-width="' + (s * 0.007) + '" opacity="0.78"/>';
    f += '<circle cx="' + (bfx - s * 0.14) + '" cy="' + (bfy - s * 0.08) + '" r="' + (s * 0.028) + '" fill="' + cfg.a2 + '" opacity="0.7"/>';
    f += '<circle cx="' + (bfx + s * 0.14) + '" cy="' + (bfy - s * 0.08) + '" r="' + (s * 0.028) + '" fill="' + cfg.a2 + '" opacity="0.7"/>';
    f += '<ellipse cx="' + bfx + '" cy="' + bfy + '" rx="' + (s * 0.016) + '" ry="' + (s * 0.1) + '" fill="#3A2820"/>';
    f += '<path d="M ' + bfx + ' ' + (bfy - s * 0.08) + ' Q ' + (bfx - s * 0.05) + ' ' + (bfy - s * 0.18) + ' ' + (bfx - s * 0.08) + ' ' + (bfy - s * 0.22) + '" stroke="#3A2820" stroke-width="' + (s * 0.008) + '" fill="none"/>';
    f += '<path d="M ' + bfx + ' ' + (bfy - s * 0.08) + ' Q ' + (bfx + s * 0.05) + ' ' + (bfy - s * 0.18) + ' ' + (bfx + s * 0.08) + ' ' + (bfy - s * 0.22) + '" stroke="#3A2820" stroke-width="' + (s * 0.008) + '" fill="none"/>';
    return f;
  }

  function combinedOrchidButterfly() {
    var f = '';
    var cx = h, cy = h + s * 0.04;
    // Orchid
    f += '<path d="M ' + cx + ' ' + (cy + s * 0.14) + ' L ' + cx + ' ' + (s * 0.82) + '" stroke="#4A7A28" stroke-width="' + (s * 0.018) + '" fill="none"/>';
    f += '<ellipse cx="' + (cx - s * 0.12) + '" cy="' + (cy + s * 0.18) + '" rx="' + (s * 0.1) + '" ry="' + (s * 0.038) + '" fill="#5A8840" transform="rotate(-25,' + (cx - s * 0.12) + ',' + (cy + s * 0.18) + ')"/>';
    f += '<ellipse cx="' + (cx - s * 0.15) + '" cy="' + (cy - s * 0.04) + '" rx="' + (s * 0.12) + '" ry="' + (s * 0.06) + '" fill="' + cfg.p1 + '" stroke="' + cfg.p2 + '" stroke-width="' + (s * 0.007) + '" transform="rotate(-28,' + (cx - s * 0.15) + ',' + (cy - s * 0.04) + ')"/>';
    f += '<ellipse cx="' + (cx + s * 0.15) + '" cy="' + (cy - s * 0.04) + '" rx="' + (s * 0.12) + '" ry="' + (s * 0.06) + '" fill="' + cfg.p1 + '" stroke="' + cfg.p2 + '" stroke-width="' + (s * 0.007) + '" transform="rotate(28,' + (cx + s * 0.15) + ',' + (cy - s * 0.04) + ')"/>';
    f += '<ellipse cx="' + cx + '" cy="' + (cy - s * 0.18) + '" rx="' + (s * 0.075) + '" ry="' + (s * 0.15) + '" fill="' + cfg.p1 + '" stroke="' + cfg.p2 + '" stroke-width="' + (s * 0.007) + '"/>';
    f += '<ellipse cx="' + cx + '" cy="' + (cy + s * 0.1) + '" rx="' + (s * 0.1) + '" ry="' + (s * 0.085) + '" fill="' + cfg.p2 + '" stroke="' + cfg.p3 + '" stroke-width="' + (s * 0.008) + '"/>';
    f += '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + (s * 0.032) + '" ry="' + (s * 0.048) + '" fill="' + cfg.p2 + '"/>';
    // Butterfly hovering top-right
    var bfx = cx + s * 0.2, bfy = cy - s * 0.28;
    f += '<path d="M ' + bfx + ' ' + bfy + ' Q ' + (bfx - s * 0.1) + ' ' + (bfy - s * 0.16) + ' ' + (bfx - s * 0.2) + ' ' + (bfy - s * 0.06) + ' Q ' + (bfx - s * 0.14) + ' ' + bfy + ' ' + bfx + ' ' + bfy + ' Z" fill="' + cfg.a1 + '" opacity="0.85"/>';
    f += '<path d="M ' + bfx + ' ' + bfy + ' Q ' + (bfx + s * 0.1) + ' ' + (bfy - s * 0.16) + ' ' + (bfx + s * 0.2) + ' ' + (bfy - s * 0.06) + ' Q ' + (bfx + s * 0.14) + ' ' + bfy + ' ' + bfx + ' ' + bfy + ' Z" fill="' + cfg.a1 + '" opacity="0.85"/>';
    f += '<path d="M ' + bfx + ' ' + bfy + ' Q ' + (bfx - s * 0.1) + ' ' + (bfy + s * 0.08) + ' ' + (bfx - s * 0.1) + ' ' + (bfy + s * 0.16) + ' Q ' + (bfx - s * 0.04) + ' ' + (bfy + s * 0.17) + ' ' + bfx + ' ' + bfy + ' Z" fill="' + cfg.a1 + '" opacity="0.75"/>';
    f += '<path d="M ' + bfx + ' ' + bfy + ' Q ' + (bfx + s * 0.1) + ' ' + (bfy + s * 0.08) + ' ' + (bfx + s * 0.1) + ' ' + (bfy + s * 0.16) + ' Q ' + (bfx + s * 0.04) + ' ' + (bfy + s * 0.17) + ' ' + bfx + ' ' + bfy + ' Z" fill="' + cfg.a1 + '" opacity="0.75"/>';
    f += '<ellipse cx="' + bfx + '" cy="' + bfy + '" rx="' + (s * 0.012) + '" ry="' + (s * 0.08) + '" fill="#3A2820"/>';
    return f;
  }

  // ── PICK FRAME + MOTIF
  var frameHTML = cfg.frameStyle === 'mandala' ? frameMandala() : frameQuatrefoil();
  var motifHTML = '';
  var mt = cfg.motif;
  if (mt === 'rose') motifHTML = flowerRose();
  else if (mt === 'narcissus') motifHTML = flowerNarcissus();
  else if (mt === 'lotus') motifHTML = flowerLotus();
  else if (mt === 'chrysanthemum') motifHTML = flowerChry();
  else if (mt === 'plum') motifHTML = flowerPlum();
  else if (mt === 'orchid') motifHTML = flowerOrchid();
  else if (mt === 'fish') motifHTML = animalFish();
  else if (mt === 'crane') motifHTML = animalCrane();
  else if (mt === 'butterfly') motifHTML = animalButterfly();
  else if (mt === 'deer') motifHTML = animalDeer();
  else if (mt === 'rose_crane') motifHTML = combinedRoseCrane();
  else if (mt === 'lotus_fish') motifHTML = combinedLotusFish();
  else if (mt === 'plum_butterfly') motifHTML = combinedPlumButterfly();
  else if (mt === 'orchid_butterfly') motifHTML = combinedOrchidButterfly();
  else motifHTML = flowerRose();

  return '<svg width="' + s + '" height="' + s + '" viewBox="0 0 ' + s + ' ' + s + '" xmlns="http://www.w3.org/2000/svg">' + frameHTML + motifHTML + '</svg>';
}

// ══════════════════════════════════════════
// TILE CONFIGS — colour palettes per design
// ══════════════════════════════════════════
var TILE_CFG = {
  // ── Warm / Quatrefoil style (rose image)
  rose: {
    frameStyle:'quatrefoil', motif:'rose',
    bg:'#F5F0E8', frame:'#A89888', inner:'#FAF6F0',
    p1:'#C87878', p2:'#A85858', p3:'#883838',
    ring1:'#A89888', ring2:'#FAF6F0'
  },
  peony: {
    frameStyle:'quatrefoil', motif:'rose',
    bg:'#F8EEF2', frame:'#B88898', inner:'#FDF5F8',
    p1:'#D090A0', p2:'#B86880', p3:'#8A4060',
    ring1:'#B88898', ring2:'#FDF5F8'
  },
  camellia: {
    frameStyle:'quatrefoil', motif:'rose',
    bg:'#F5F0F0', frame:'#A89090', inner:'#FBF7F7',
    p1:'#C07878', p2:'#A05060', p3:'#782040',
    ring1:'#A89090', ring2:'#FBF7F7'
  },
  // ── Cool / Mandala style (narcissus image)
  narcissus: {
    frameStyle:'mandala', motif:'narcissus',
    bg:'#EEF2F8', frame:'#8898B0', inner:'#F2F6FC',
    ring1:'#B0BED0', ring2:'#DDE6F0',
    p1:'#F5F2E8', p2:'#F5F2E8', p3:'#E8A830'
  },
  lotus: {
    frameStyle:'mandala', motif:'lotus',
    bg:'#F5EEF8', frame:'#A888B8', inner:'#FAF4FC',
    ring1:'#C0A8D0', ring2:'#EAD8F5',
    p1:'#DDA0C0', p2:'#C078A8', p3:'#E8C060'
  },
  orchid: {
    frameStyle:'mandala', motif:'orchid',
    bg:'#EEF8F2', frame:'#80A890', inner:'#F2FCF6',
    ring1:'#A8C8B0', ring2:'#D0EDDA',
    p1:'#A0D0B0', p2:'#68A880', p3:'#3A7850',
    a1:'#A0D0B0', a2:'#3A7850'
  },
  wisteria: {
    frameStyle:'mandala', motif:'orchid',
    bg:'#F0EEF8', frame:'#9888C0', inner:'#F6F4FC',
    ring1:'#B8A8D8', ring2:'#DDD0F0',
    p1:'#C0A8E0', p2:'#9070B8', p3:'#5A3888',
    a1:'#C0A8E0', a2:'#5A3888'
  },
  chrysanthemum: {
    frameStyle:'quatrefoil', motif:'chrysanthemum',
    bg:'#F8F4EC', frame:'#A89060', inner:'#FDF8F0',
    p1:'#E8C860', p2:'#D0A040', p3:'#A07010',
    ring1:'#A89060', ring2:'#FDF8F0'
  },
  plum: {
    frameStyle:'quatrefoil', motif:'plum',
    bg:'#F4F0F8', frame:'#9080B0', inner:'#F9F6FD',
    p1:'#D0A8D8', p2:'#A070B0', p3:'#703088',
    ring1:'#9080B0', ring2:'#F9F6FD'
  },
  jasmine: {
    frameStyle:'mandala', motif:'narcissus',
    bg:'#EEF8F0', frame:'#88A888', inner:'#F2FCF4',
    ring1:'#A8C8A8', ring2:'#D0EDD4',
    p1:'#FFFFFF', p2:'#FFFFFF', p3:'#F0D060'
  },
  osmanthus: {
    frameStyle:'quatrefoil', motif:'chrysanthemum',
    bg:'#FBF5EC', frame:'#B09060', inner:'#FEF9F2',
    p1:'#F0C870', p2:'#D8A050', p3:'#A87020',
    ring1:'#B09060', ring2:'#FEF9F2'
  },
  sunflower: {
    frameStyle:'quatrefoil', motif:'chrysanthemum',
    bg:'#FBF8E8', frame:'#A89840', inner:'#FEFCF0',
    p1:'#F0D060', p2:'#D8A030', p3:'#805000',
    ring1:'#A89840', ring2:'#FEFCF0'
  },
  hibiscus: {
    frameStyle:'quatrefoil', motif:'rose',
    bg:'#FBF0EE', frame:'#C08070', inner:'#FEF6F4',
    p1:'#E08870', p2:'#C06050', p3:'#A03030',
    ring1:'#C08070', ring2:'#FEF6F4'
  },
  // ── Animal tiles (quatrefoil)
  fish: {
    frameStyle:'quatrefoil', motif:'fish',
    bg:'#EEF5F5', frame:'#7898A8', inner:'#F4FAFA',
    a1:'#F0A840', a2:'#C87020',
    p1:'#F0A840', p2:'#C87020', p3:'#C87020',
    ring1:'#7898A8', ring2:'#F4FAFA'
  },
  crane: {
    frameStyle:'quatrefoil', motif:'crane',
    bg:'#F2F4F8', frame:'#8090A8', inner:'#F8F9FC',
    a1:'white', a2:'#4A5060',
    p1:'white', p2:'#C84040', p3:'#8A7040',
    ring1:'#8090A8', ring2:'#F8F9FC'
  },
  butterfly: {
    frameStyle:'mandala', motif:'butterfly',
    bg:'#F5EEF8', frame:'#A080B8', inner:'#FAF5FD',
    ring1:'#C0A8D8', ring2:'#E8D8F5',
    a1:'#D0A0E0', a2:'#7040A0',
    p1:'#D0A0E0', p2:'#7040A0', p3:'#7040A0'
  },
  deer: {
    frameStyle:'quatrefoil', motif:'deer',
    bg:'#F5F0EC', frame:'#A08870', inner:'#FBF8F5',
    a1:'#D4A870', a2:'#8A5830',
    p1:'#D4A870', p2:'#8A5830', p3:'#8A5830',
    ring1:'#A08870', ring2:'#FBF8F5'
  },
  // ── Combined (flower + animal)
  rose_crane: {
    frameStyle:'mandala', motif:'rose_crane',
    bg:'#F5F0F5', frame:'#9888A8', inner:'#FAF6FA',
    ring1:'#C0B0D0', ring2:'#EDE0F0',
    p1:'#C87878', p2:'#A85858', p3:'#883838',
    a1:'white', a2:'#6060A0'
  },
  lotus_fish: {
    frameStyle:'mandala', motif:'lotus_fish',
    bg:'#EEF5F8', frame:'#80A0B8', inner:'#F4FAFC',
    ring1:'#A8C0D0', ring2:'#D8EDF5',
    p1:'#DDA0C0', p2:'#C078A8', p3:'#E8C060',
    a1:'#F0A840', a2:'#C87020'
  },
  plum_butterfly: {
    frameStyle:'quatrefoil', motif:'plum_butterfly',
    bg:'#F4F0F8', frame:'#9080B0', inner:'#F9F6FD',
    p1:'#D0A8D8', p2:'#A070B0', p3:'#703088',
    a1:'#E0C0E8', a2:'#8050A8'
  },
  orchid_butterfly: {
    frameStyle:'mandala', motif:'orchid_butterfly',
    bg:'#EEF8F4', frame:'#80A898', inner:'#F4FCF8',
    ring1:'#A8C8B8', ring2:'#D0EDE4',
    p1:'#A0D0B0', p2:'#68A880', p3:'#3A7850',
    a1:'#D0B0E0', a2:'#7050A0'
  },
  // ── 新增六款
  daisy: {
    frameStyle:'quatrefoil', motif:'chrysanthemum',
    bg:'#FBF8EC', frame:'#B0A070', inner:'#FFFDF4',
    p1:'#FFFFFF', p2:'#F0E8D0', p3:'#F0C020',
    ring1:'#B0A070', ring2:'#FFFDF4'
  },
  morningglory: {
    frameStyle:'mandala', motif:'lotus',
    bg:'#EEF0FA', frame:'#7888C0', inner:'#F4F6FD',
    ring1:'#A8B4DC', ring2:'#D8DEF4',
    p1:'#8098E0', p2:'#5870C0', p3:'#F0F0FF'
  },
  orangelily: {
    frameStyle:'mandala', motif:'lotus',
    bg:'#FDF3E8', frame:'#C08850', inner:'#FFF9F1',
    ring1:'#D8B088', ring2:'#F8E0C8',
    p1:'#F0A050', p2:'#D87028', p3:'#8A3A10'
  },
  peachblossom: {
    frameStyle:'quatrefoil', motif:'plum',
    bg:'#FEF1F0', frame:'#C88890', inner:'#FFF8F7',
    p1:'#F4B0B8', p2:'#E08090', p3:'#B04860',
    ring1:'#C88890', ring2:'#FFF8F7'
  },
  begonia: {
    frameStyle:'quatrefoil', motif:'rose',
    bg:'#FDEFF2', frame:'#C07088', inner:'#FFF6F8',
    p1:'#E890A8', p2:'#C85878', p3:'#902848',
    ring1:'#C07088', ring2:'#FFF6F8'
  },
  sakura: {
    frameStyle:'quatrefoil', motif:'plum',
    bg:'#FEF4F6', frame:'#C898A8', inner:'#FFFAFB',
    p1:'#FAD0DA', p2:'#EEA0B8', p3:'#C86888',
    ring1:'#C898A8', ring2:'#FFFAFB'
  }
};

// ── 手繪花磚 PNG 對照表
var TILE_IMGS = {
  orchid:    'orchid.png.PNG',
  lotus:     'lotus.png.PNG',
  wisteria:  'wisteria.png.PNG',
  rose:      'rose.png.PNG',
  osmanthus: 'osmanthus.png.PNG',
  hibiscus:  'hibiscus.png.PNG',
  sunflower: 'sunflower.png.PNG',
  narcissus: 'narcissus.png.PNG',
  chrysanthemum: 'chrysanthemum.png.PNG',
  fish:          'koi.png.PNG',
  butterfly:     'Colorful Butterfly.png.PNG',
  // ── 新版手繪花磚（原有圖鑑換圖）
  jasmine:          'jasmine.png.PNG',
  plum:             'plumblossom.png.PNG',
  peony:            'peony.png.PNG',
  crane:            'crane.png.PNG',
  deer:             'sikadeer.png.PNG',
  orchid_butterfly: 'orchidbutterfly.png.PNG',
  rose_crane:       'rosecrane.png.PNG',
  plum_butterfly:   'plumblossombutterfly.png.PNG',
  lotus_fish:       'lotuskoi.png.PNG',
  // ── 新增六款手繪花磚
  daisy:         'daisy.png.PNG',
  morningglory:  'morningglory.png.PNG',
  orangelily:    'orangelily.png.PNG',
  peachblossom:  'peachblossom.png.PNG',
  begonia:       'begonia.png.PNG',
  sakura:        'sakula.png.PNG'
};

// ── 所有 tileNew() 呼叫優先用PNG，失敗退回SVG
var _origTileNew = tileNew;
tileNew = function(key, size) {
  size = size || 130;
  if (TILE_IMGS[key]) {
    // 小方框(≤140px)用 360px 小圖、大方框用 800px 中圖；找不到時退回原圖，再退回 SVG
    var dir = size <= 140 ? 'tiles/s/' : 'tiles/';
    return '<div style="width:'+size+'px;height:'+size+'px;display:inline-block;overflow:hidden;box-shadow:0 2px 12px rgba(44,30,15,0.15);">'
      +'<img src="'+encodeURI(dir+TILE_IMGS[key])+'" alt="'+key+'" decoding="async" style="width:100%;height:100%;object-fit:cover;display:block;" '
      +'onerror="_tileImgFail(this,\''+key+'\','+size+')"/>'
      +'</div>';
  }
  return _origTileNew(key, size);
};

function _tileImgFail(img, key, size) {
  if (!img.getAttribute('data-orig')) {            // 第一次失敗：改用資料夾外的原圖
    img.setAttribute('data-orig', '1');
    img.src = encodeURI(TILE_IMGS[key]);
  } else {                                          // 還是失敗：退回 SVG 花磚
    img.parentNode.outerHTML = _origTileNew(key, size);
  }
}

// ── legacy wrapper
function tile(key, size) {
  size = size || 130;
  var mapped = TILE_CFG[key] ? key : 'rose';
  return tileNew(mapped, size);
}

// ══════════════════════════════════════════
// FLOWER / ANIMAL DATA  (keep same as before)
// ══════════════════════════════════════════
var FD = {
  lotus:{name:'蓮花',latin:'Nelumbo nucifera',category:'flower',cfgKey:'lotus',
    c:{bg:'#F8F2F6',inner_bg:'#EED8E8',frame:'#9E6B7A',frame_light:'#C9A0B0',petal:'#D4A0BC',center:'#C85FA3',accent:'#7A2A6E',stroke:'#9E5080',leaf:'#3A7048'},
    花語:['純淨','重生','靈性覺醒','出淤泥而不染'],
    象徵:'蓮花自古是東方最神聖的花卉，在泥土中生根，卻開出無暇的花朵，象徵在逆境中保持自身的純粹。佛教視它為覺悟的象徵，在傳統文化中，蓮花也常被用來象徵重生與轉化。',
    典故:'蓮花在傳統吉祥圖案中常取「蓮」與「連」「和」的諧音，寓意連連順利、和諧圓滿；與魚、鳥等圖案組合，另有「連年有餘」等祝福。花磚常見蓮花入畫，正是借用這些民間祝福。',
    情緒:'你的情緒流動如水。即使有情緒波動，也能很快回到自己的中心。你的情緒傾向是「安定型」，能給身邊的人一種難以言喻的定靜感。',
    幸運色:'淡玫與深紫',lc:['#F0C8DF','#7A2A6E'],相配:['水仙','蘭花'],trait:'靈性 · 純粹 · 重生',
    big5_dim:'O',big5_body:'你對靈性與內在世界充滿好奇，對外在的壓力有相當的抵抗力，情緒穩定是你的核心優勢。'},
  chrysanthemum:{name:'菊花',latin:'Chrysanthemum morifolium',category:'flower',cfgKey:'chrysanthemum',
    c:{bg:'#FDF8EE',inner_bg:'#F5EED8',frame:'#A88040',frame_light:'#D4B870',petal:'#E8CC70',center:'#D4900C',accent:'#8A5A00',stroke:'#B07820',leaf:'#4A7830'},
    花語:['長壽','堅韌','君子之德','秋日之美'],
    象徵:'菊花是傳統「四君子」之一，代表在寒冷秋風中依然傲然綻放的堅毅。陶淵明「採菊東籬下，悠然見南山」的意境，說的正是這份與世無爭的清高。',
    典故:'菊在中國文人傳統中是「四君子」之一，象徵高潔；「菊」又與「久」諧音，常被用來寄託長壽、長久的期盼，因此也是傳統吉祥圖案中常見的題材。',
    情緒:'你的情緒模式是「低調持久型」。你善於把情緒轉化為行動力，不讓情緒成為阻礙，而是讓它成為推進自己的燃料。',
    幸運色:'金黃與深茶',lc:['#F5D978','#8A5A00'],相配:['梅花','蘭花'],trait:'堅韌 · 清高 · 內斂',
    big5_dim:'C',big5_body:'你有強大的自律與毅力，傾向獨立完成目標，不需要外界認可來驅動自己。安靜是你的力量源泉。'},
  peony:{name:'牡丹',latin:'Paeonia suffruticosa',category:'flower',cfgKey:'peony',
    c:{bg:'#FFF0F4',inner_bg:'#FADDEA',frame:'#B04060',frame_light:'#E090A8',petal:'#F0A0B8',center:'#D24B68',accent:'#8A1530',stroke:'#B03050',leaf:'#3A6E40'},
    花語:['富貴圓滿','熱情奔放','愛的王者','傾城之美'],
    象徵:'牡丹被譽為「花中之王」，在台灣傳統花磚中常出現在廳堂最重要的位置，代表家族的榮耀與祝福。古人以「國色天香」形容牡丹，那是一種連語言都幾乎無法盛放的美麗。',
    典故:'牡丹自古被稱為「花王」，在傳統吉祥圖案中象徵富貴榮華。花磚價格昂貴、是屋主展現財力的裝飾，牡丹便成為最適合貼在門面的圖案之一。',
    情緒:'你的情緒是「熱烈外放型」。你不壓抑情緒，你相信情感需要被充分地表達。這讓你顯得特別真實。',
    幸運色:'深玫紅與金',lc:['#D24B68','#C49A0A'],相配:['玫瑰','向日葵'],trait:'熱情 · 富貴 · 王者之姿',
    big5_dim:'E',big5_body:'你天生帶有磁性，在人群中能量高漲，創意豐沛，對新體驗充滿渴望，是帶動氛圍的核心人物。'},
  plum:{name:'梅花',latin:'Prunus mume',category:'flower',cfgKey:'plum',
    c:{bg:'#F8F2FC',inner_bg:'#EAD8F5',frame:'#7050A0',frame_light:'#B090D8',petal:'#C8AAE8',center:'#8860AC',accent:'#4A2870',stroke:'#7050A0',leaf:'#3A6040'},
    花語:['清高孤潔','傲雪凌霜','堅貞不屈','先機之美'],
    象徵:'梅花在眾花凋零的嚴冬開放，是毅力與先見的象徵。「梅花，梅花滿天下，越冷它越開花」——寒冷不是阻礙，而是它開放的條件。',
    典故:'梅花在寒冬綻放，與蘭、竹、菊並稱「四君子」，象徵堅毅與高潔。「梅」亦與「眉」「媒」諧音，在傳統圖案中常寓意喜上眉梢，是民間喜愛的吉祥題材。',
    情緒:'你的情緒是「深沉蘊積型」。表面上你顯得冷靜，但內心有一套複雜而細膩的情感世界，一旦信任了某人，你的情感深度會讓對方驚訝。',
    幸運色:'淡紫與皓白',lc:['#D8CAEC','#F8F6FF'],相配:['菊花','水仙'],trait:'孤高 · 堅貞 · 先知先覺',
    big5_dim:'C',big5_body:'你有很強的原則與標準，不輕易妥協，對自己和他人都有很高的期待，獨立思考是你最大的特質。'},
  orchid:{name:'蘭花',latin:'Cymbidium sinense',category:'flower',cfgKey:'orchid',
    c:{bg:'#EEF9F4',inner_bg:'#D8F0E4',frame:'#307858',frame_light:'#70B898',petal:'#90CCB0',center:'#3A9E6E',accent:'#1A5E3C',stroke:'#307858',leaf:'#206040'},
    花語:['君子之風','空谷幽蘭','高雅氣節','深藏不露'],
    象徵:'蘭花是「四君子」中最內斂的一員，不爭奇鬥豔，卻有最持久的芬芳。「蘭生幽谷，不以無人而不芳」，這是一種無關於被看見的自我完整。',
    典故:'蘭花是「四君子」之一，在傳統文化中象徵高雅與君子之德，「蘭章」「蘭交」更用來比喻美好的友誼與文章。以蘭入圖，是希望居家雅致、品德清芬。',
    情緒:'你的情緒是「沉靜內省型」。你很少有激烈的情緒起伏，卻有非常豐富的內在感受。你擅長在獨處中整理自己的情緒，自給自足。',
    幸運色:'翠綠與象牙白',lc:['#3A9E6E','#F5FFF7'],相配:['蓮花','菊花'],trait:'幽雅 · 深邃 · 君子之風',
    big5_dim:'A',big5_body:'你對美、音樂、文學有強烈的感受力，同時對他人充滿同理心，能在關係中給予深度的理解與陪伴。'},
  rose:{name:'玫瑰',latin:'Rosa chinensis',category:'flower',cfgKey:'rose',
    c:{bg:'#FFF0F4',inner_bg:'#F8DAE2',frame:'#A03050',frame_light:'#D07090',petal:'#E89AAA',center:'#D43050',accent:'#8A0820',stroke:'#B04060',leaf:'#3A6030'},
    花語:['熾烈的愛','熱情如火','你是我的一切','無懼的心'],
    象徵:'玫瑰是全人類共通的愛情語言。它的刺與它的美並存，提醒人們：真實的愛從不完全無痛，而每一道痛，都是愛過的印記。',
    典故:'玫瑰在中國傳統中又稱「月季」，因四季開花，常用來寄託長春、平安的祝福。西洋裝飾風格盛行之後，玫瑰成為花磚圖案中融合東西審美的常見花卉。',
    情緒:'你的情緒是「熱烈投入型」。你愛得深，因此有時也傷得深。你不喜歡曖昧，一旦打開，就是全心全意。',
    幸運色:'深紅與銀',lc:['#D43050','#C0C0C0'],相配:['牡丹','向日葵'],trait:'熾烈 · 勇敢 · 全力以赴',
    big5_dim:'E',big5_body:'你情感豐沛，表達直接有力，在關係中投入全部的自己，對刺激與新鮮感有強烈的渴望。'},
  sunflower:{name:'向日葵',latin:'Helianthus annuus',category:'flower',cfgKey:'sunflower',
    c:{bg:'#FFFBEC',inner_bg:'#F8EEC8',frame:'#9A6820',frame_light:'#D4A848',petal:'#EECE60',center:'#E09010',accent:'#A05800',stroke:'#B07820',leaf:'#4A7020'},
    花語:['永恆的仰慕','朝陽之心','治癒的力量','我只看向你'],
    象徵:'向日葵永遠朝著陽光生長，象徵一種積極且專注的生命態度。它常被用來象徵光明、希望與向上的力量。',
    典故:'向日葵總是朝向陽光，在現代常被用來象徵積極、忠誠與希望。它是近代才普遍進入裝飾圖案的花卉，在這個網站中用來呼應「向著光走」的樂觀特質。',
    情緒:'你的情緒是「溫暖外向型」。你天生對生活有一種熱情，即使在低潮時，你也傾向於尋找光亮的那一面，你的正向情緒具有感染力。',
    幸運色:'金黃與天藍',lc:['#FFE070','#87CEEB'],相配:['玫瑰','茉莉花'],trait:'溫暖 · 樂觀 · 治癒系',
    big5_dim:'E',big5_body:'你活力充沛、樂觀積極，對他人充滿善意，是天生的鼓勵者，讓周圍的人感受到溫暖和可能性。'},
  osmanthus:{name:'桂花',latin:'Osmanthus fragrans',category:'flower',cfgKey:'osmanthus',
    c:{bg:'#FFF8F0',inner_bg:'#F5E8D0',frame:'#9A6030',frame_light:'#C89060',petal:'#E0B070',center:'#D07830',accent:'#8A4010',stroke:'#A06030',leaf:'#4A6830'},
    花語:['溫柔芬芳','月宮之香','思念的味道','低調的美麗'],
    象徵:'桂花的香氣飄散卻難以捕捉，台灣中秋節的桂花香是許多人共同的記憶，月宮中種有桂樹，讓它帶著一份遙遠又親近的詩意。',
    典故:'桂花以香氣聞名；「桂」與「貴」諧音，「折桂」更是科舉高中的典故，常用來祝福功名順利、富貴吉祥，因此桂花也是傳統吉祥圖案中討喜的題材。',
    情緒:'你的情緒是「細水長流型」。你沒有劇烈的情緒起伏，但你對情感的感受是持久而深沉的，善於把情緒藏在日常的細節裡。',
    幸運色:'橙金與乳白',lc:['#D07830','#FFF8DC'],相配:['茉莉花','蘭花'],trait:'芬芳 · 細膩 · 久久難忘',
    big5_dim:'A',big5_body:'你溫柔可靠，在關係中給予細膩的照顧，對周圍人的需求有高度的感知力，是讓人安心的重要存在。'},
  jasmine:{name:'茉莉花',latin:'Jasminum sambac',category:'flower',cfgKey:'jasmine',
    c:{bg:'#F0FAF4',inner_bg:'#D8F0E0',frame:'#307840',frame_light:'#70B880',petal:'#A8D8B0',center:'#3A9848',accent:'#1A6028',stroke:'#307840',leaf:'#1A6028'},
    花語:['純真清新','友誼長存','親切溫暖','潔白的心意'],
    象徵:'茉莉花香氣清幽，自古是製茶和薰香的珍品。茉莉花雖小，卻有強大的香氣穿透力——力量不在於外表的大小，在於是否真實。',
    典故:'茉莉花香氣清雅，在華人社會中象徵純潔與芬芳。因為花期長、氣味宜人，常被用來比喻溫柔、親切又堅持本色的人。',
    情緒:'你的情緒是「清澈穩定型」。你有很強的情緒自我管理能力，能清楚分辨自己當下的感受，讓你成為身邊人在情緒困擾時第一個想找的人。',
    幸運色:'純白與嫩綠',lc:['#FFFFFF','#B0DEB8'],相配:['桂花','向日葵'],trait:'清純 · 真誠 · 安定人心',
    big5_dim:'A',big5_body:'你安定、真誠，不容易因外在壓力而失去自己的重心，對他人充滿無條件的善意，是眾人信任的港灣。'},
  wisteria:{name:'紫藤',latin:'Wisteria sinensis',category:'flower',cfgKey:'wisteria',
    c:{bg:'#F8F0FC',inner_bg:'#E8D8F5',frame:'#7040A0',frame_light:'#A878D0',petal:'#C0A0E0',center:'#9050B8',accent:'#5A1C80',stroke:'#7040A0',leaf:'#3A6040'},
    花語:['沉醉的愛','歡迎歸來','纏綿的思念','夢幻之美'],
    象徵:'紫藤垂墜的花串如同一簾夢境，台灣老建築常見紫藤爬牆，是歲月感與詩意並存的象徵。',
    典故:'紫藤的花穗垂墜、枝蔓攀纏，在裝飾圖案中常被用來象徵綿延與連結。它柔中帶韌的姿態，也成為這個網站用來描述細膩、重視關係的性格意象。',
    情緒:'你的情緒是「深情沉浸型」。你很容易被一首歌、一個場景深深打動，你的情感世界像深海，別人只看到平靜的表面，卻不知道下面有多少暗潮在流動。',
    幸運色:'深紫與銀灰',lc:['#9050B8','#A8A8A8'],相配:['梅花','蓮花'],trait:'夢幻 · 深情 · 感受力超強',
    big5_dim:'N',big5_body:'你對美感、詩意、情感的感受力超乎常人，內心世界豐富而細膩，同時也比一般人更容易因情境而感到波動。'},
  narcissus:{name:'水仙',latin:'Narcissus tazetta',category:'flower',cfgKey:'narcissus',
    c:{bg:'#EEF4FC',inner_bg:'#D8E8F8',frame:'#3060A8',frame_light:'#78A8D8',petal:'#A8C8F0',center:'#3880C0',accent:'#104A80',stroke:'#3060A8',leaf:'#306838'},
    花語:['自省自知','冬日芬芳','清醒的美','你是唯一'],
    象徵:'水仙在嚴寒中默默開放，只需一盆清水就能綻放，象徵一種不依附他人的獨立精神。認識自己，才能真正認識世界。',
    典故:'水仙冬末開花，正值農曆新年前後，民間因此視它為迎春、團圓的年花，有「凌波仙子」的美稱，象徵清雅與吉祥。',
    情緒:'你的情緒是「理性自省型」。你很少讓情緒主導決定，習慣在情緒發生後，先給自己一段思考的時間，善於獨自消化情緒。',
    幸運色:'水藍與霧白',lc:['#3880C0','#EEEEF8'],相配:['梅花','蘭花'],trait:'清醒 · 自知 · 不妥協的自我',
    big5_dim:'N',big5_body:'你有強烈的自我意識與清醒的判斷力，對自己的目標與價值觀非常明確，行動前會仔細思考，很少衝動。'},
  hibiscus:{name:'扶桑花',latin:'Hibiscus rosa-sinensis',category:'flower',cfgKey:'hibiscus',
    c:{bg:'#FFF4F0',inner_bg:'#FAE0D0',frame:'#A04020',frame_light:'#D07050',petal:'#F0A080',center:'#E0502A',accent:'#A02010',stroke:'#C05030',leaf:'#3A6828'},
    花語:['勇於展現','熱帶活力','微妙的美麗','今日之花'],
    象徵:'扶桑花只開一天，每天都是新的花。這種「活在當下」的生命哲學，象徵對當下的珍惜與感恩，毫不掩飾自己。',
    典故:'扶桑花（朱槿）原產於熱帶與亞熱帶，台灣隨處可見，花色鮮豔、花期長，常被用來象徵熱情與朝氣。這份熱情也是它在網站中對應的性格意象。',
    情緒:'你的情緒是「即時釋放型」。你的喜怒哀樂都寫在臉上，不太會把情緒藏著，你不會為過去的情緒太久懊惱，因為你太忙著活在當下了。',
    幸運色:'珊瑚橘與明黃',lc:['#E0502A','#FFD700'],相配:['向日葵','玫瑰'],trait:'活力 · 當下 · 灼灼其華',
    big5_dim:'E',big5_body:'你活在當下，不喜歡被計劃束縛，對新體驗充滿渴望，有強大的感染力，能輕易帶動周圍的人的情緒。'},
  // Animals
  fish:{name:'錦鯉',latin:'Cyprinus carpio',category:'animal',cfgKey:'fish',
    c:{bg:'#EEF8F0',inner_bg:'#D4EED8',frame:'#386848',frame_light:'#70A878',petal:'#C8E8A8',center:'#E0702A',accent:'#A04000',stroke:'#386848',leaf:'#386848'},
    花語:['年年有餘','吉祥如意','財運亨通','生生不息'],
    象徵:'鯉魚在台灣傳統文化中象徵豐盛、吉祥與財富。「鯉躍龍門」的故事代表努力可以化劣為優。',
    典故:'魚與「餘」同音，是傳統吉祥圖案中最常見的動物之一。「年年有餘」「金玉滿堂」等祝福都借用魚的形象，花磚中的魚紋也承載著這樣的期盼。',
    情緒:'你的情緒如魚得水——你能在各種環境中找到適應的方式，不輕易被外在所困，傾向於順勢而為，而非逆流硬撐。',
    幸運色:'橙紅與翠綠',lc:['#E0702A','#70A878'],相配:['蓮花','向日葵'],trait:'豐盛 · 靈活 · 年年有餘',
    big5_dim:'E',big5_body:'你適應力強，對新環境的感知靈敏，能在不同的社交場合找到自己的角色，行動力充沛。'},
  crane:{name:'仙鶴',latin:'Grus japonensis',category:'animal',cfgKey:'crane',
    c:{bg:'#F8F8FC',inner_bg:'#E8E8F5',frame:'#6070A0',frame_light:'#9898C8',petal:'#C0C0D8',center:'#8090B8',accent:'#4050A0',stroke:'#6070A0',leaf:'#3A6040'},
    花語:['長壽','高雅','仙風道骨','一鳴驚人'],
    象徵:'仙鶴在台灣傳統文化中是長壽與高潔的象徵，常與松樹搭配，形成「松鶴延年」。鶴的優雅姿態也象徵高尚的品格。',
    典故:'仙鶴在傳統文化中被視為長壽的象徵，「松鶴延年」是常見的吉祥圖案。鶴的姿態優雅、獨立，也象徵高潔與出塵。',
    情緒:'你的情緒是「優雅克制型」。你不喜歡在公開場合顯露太多情緒，但私底下你是非常感性的人。你對「美」和「高尚」有強烈的感受。',
    幸運色:'白與墨藍',lc:['#E8E8F5','#4050A0'],相配:['蘭花','水仙'],trait:'高雅 · 長壽 · 仙風道骨',
    big5_dim:'C',big5_body:'你有高雅的品味和嚴格的自我標準，傾向於品質而非數量，在關係和工作中都追求精緻和意義。'},
  butterfly:{name:'彩蝶',latin:'Papilio memnon',category:'animal',cfgKey:'butterfly',
    c:{bg:'#FFF0F8',inner_bg:'#F0D8EC',frame:'#904880',frame_light:'#C080A8',petal:'#D8A0C0',center:'#B06090',accent:'#7030A0',stroke:'#904880',leaf:'#3A7040'},
    花語:['蛻變','自由','無拘無束','靈魂的翅膀'],
    象徵:'蝴蝶是台灣最豐富的自然資源之一，台灣有「蝴蝶王國」的美稱。花磚上的蝴蝶圖案代表靈魂的自由與蛻變。',
    典故:'蝴蝶的「蝶」與「耋」（高壽之意）同音，在傳統圖案中常寓意長壽；成雙的蝴蝶也象徵美滿的姻緣。蝶翼的繽紛色彩，很適合用花磚的彩釉表現。',
    情緒:'你的情緒是「靈動轉換型」。你的情感很豐富，也很容易轉換，你可以在不同的情緒狀態間自如切換，如蝴蝶翩翩起舞。',
    幸運色:'玫紫與翠綠',lc:['#B06090','#3A7040'],相配:['紫藤','茉莉花'],trait:'蛻變 · 自由 · 翩翩',
    big5_dim:'O',big5_body:'你對美感和變化有強烈的感受力，喜歡在不同的情境中探索，對固定的模式感到受限，需要流動的空間。'},
  deer:{name:'梅花鹿',latin:'Cervus nippon taiouanus',category:'animal',cfgKey:'deer',
    c:{bg:'#FDF8F0',inner_bg:'#F0E4D0',frame:'#906030',frame_light:'#C09060',petal:'#D4A870',center:'#B07840',accent:'#804020',stroke:'#906030',leaf:'#4A7030'},
    花語:['吉祥瑞獸','溫柔優雅','與自然共融','福祿壽喜'],
    象徵:'梅花鹿是台灣的特有亞種，在台灣原住民族文化中也具有重要地位。花磚上的梅花鹿象徵溫柔、優雅與與大自然的和諧共處。',
    典故:'鹿與「祿」同音，在傳統吉祥圖案中象徵俸祿與福氣，常與鶴、松等圖案搭配。梅花鹿也是台灣原生的動物，身上的斑點像盛開的梅花而得名。',
    情緒:'你的情緒是「溫柔敏感型」。你對環境的感知很細膩，容易被周圍的氣氛影響，看起來溫和安靜，但其實內心有著細膩的感受。',
    幸運色:'暖棕與金',lc:['#8A5A2B','#D9A441'],相配:['向日葵','桂花'],trait:'溫柔 · 靈動 · 瑞氣祥和',
    big5_dim:'A',big5_body:'你對自然、動物、人際關係充滿溫柔的愛，善於感知他人的情緒，在社交中以溫暖和包容贏得信任。'},
  // Combined tiles
  rose_crane:{name:'玫瑰·仙鶴',latin:'Rosa & Grus japonensis',category:'combined',cfgKey:'rose_crane',
    c:{bg:'#F5F0F5',inner_bg:'#EDE0F0',frame:'#9888A8',frame_light:'#C0B0D0',petal:'#C87878',center:'#A85858',accent:'#883838',stroke:'#9888A8',leaf:'#3A6040'},
    花語:['愛與長壽並存','高貴的情深','優雅的熱情','永恆守護'],
    象徵:'玫瑰的熾烈與仙鶴的高雅在同一塊磚上相遇，象徵在深情之中保有自身的尊嚴與品格——不因愛而失去自我，不因高雅而失去溫度。',
    典故:'這款磚將玫瑰與仙鶴合為一幅：玫瑰象徵長春平安，仙鶴象徵長壽，組合起來寄託平安長壽的祝福。這是網站中把兩種吉祥圖案合併的組合磚。',
    情緒:'你同時擁有玫瑰的熱情與仙鶴的沉穩——你愛得深，同時也懂得如何在愛中保持優雅。你的情緒有深度，有溫度，也有分寸。',
    幸運色:'胭脂與靛藍',lc:['#C87878','#4050A0'],相配:['牡丹','蘭花'],trait:'熱情 · 高雅 · 深情守護',
    big5_dim:'E',big5_body:'你情感豐沛又有自我要求，在人際關係中既能投入全力，又能維持自己的風格和原則。'},
  lotus_fish:{name:'蓮花·錦鯉',latin:'Nelumbo & Cyprinus',category:'combined',cfgKey:'lotus_fish',
    c:{bg:'#EEF5F8',inner_bg:'#D8EDF5',frame:'#80A0B8',frame_light:'#A8C0D0',petal:'#DDA0C0',center:'#C078A8',accent:'#7A2A6E',stroke:'#80A0B8',leaf:'#3A7048'},
    花語:['清淨中的豐盛','水中的靈魂','生生不息的純粹','福慧雙修'],
    象徵:'蓮花出淤泥而不染，錦鯉在水中自在游弋——同一片水域，兩種截然不同的生命哲學在此交匯：清高與靈活，純粹與豐盛，相互映照。',
    典故:'蓮與「連」、魚與「餘」諧音，蓮花與魚合在一起，在傳統圖案中稱為「連年有餘」，是民間最受歡迎的吉祥組合之一。',
    情緒:'你能在情緒的清澈中找到豐盛，不因純粹而貧乏，不因靈活而失去初心。你的情緒有一種罕見的「純粹中的生命力」。',
    幸運色:'藕粉與橙金',lc:['#DDA0C0','#E0702A'],相配:['蓮花','錦鯉'],trait:'靈活 · 純粹 · 生機盎然',
    big5_dim:'O',big5_body:'你對生命的多樣性充滿好奇，能在不同的環境中找到美，既有深度的內省，也有靈動的適應力。'},
  plum_butterfly:{name:'梅花·彩蝶',latin:'Prunus & Papilio',category:'combined',cfgKey:'plum_butterfly',
    c:{bg:'#F4F0F8',inner_bg:'#E8D8F5',frame:'#9080B0',frame_light:'#B8A8D0',petal:'#D0A8D8',center:'#A070B0',accent:'#703088',stroke:'#9080B0',leaf:'#3A6040'},
    花語:['在寒冬中蛻變','孤高中的自由','堅貞的靈魂','傲骨與翩翩'],
    象徵:'梅花在冬日傲然開放，蝴蝶在春暖花開時翩然而至——這塊磚說的是一種生命的歷程：先要在逆境中守住自己，才能在對的時機優雅飛翔。',
    典故:'梅花象徵堅毅，蝴蝶象徵長壽與美滿，合為一幅，寄託的是歷經寒冬仍然美好的祝福。這是網站中把兩種圖案合併的組合磚。',
    情緒:'你的情緒像梅花——在最難的時候開放；又像蝴蝶——在對的時刻自由飛翔。你知道如何等待，也知道如何起飛。',
    幸運色:'霧紫與薄荷',lc:['#D0A8D8','#A0C8A8'],相配:['梅花','紫藤'],trait:'傲骨 · 蛻變 · 靈動高潔',
    big5_dim:'N',big5_body:'你對生命有細膩的感受力，能在逆境中看見美，在轉變中找到自由，情感的深度是你最珍貴的特質。'},
  orchid_butterfly:{name:'蘭花·彩蝶',latin:'Cymbidium & Papilio',category:'combined',cfgKey:'orchid_butterfly',
    c:{bg:'#EEF8F4',inner_bg:'#D0EDE4',frame:'#80A898',frame_light:'#A8C8B8',petal:'#A0D0B0',center:'#68A880',accent:'#3A7850',stroke:'#80A898',leaf:'#3A7850'},
    花語:['幽雅中的蛻變','空谷中的自由','深藏不露的翅膀','君子的飛翔'],
    象徵:'蘭花在幽谷中散發芬芳，蝴蝶在花間輕盈飛舞——這是一種關於「存在本身就是美麗」的哲學。不需要被看見，卻讓一切都因此而生動。',
    典故:'蘭花代表高雅，蝴蝶代表長壽與美滿，合為一幅，帶有清雅而長久的祝福之意。這是網站中把兩種圖案合併的組合磚。',
    情緒:'你的情緒是「深藏不露又自由流動」的。人們看見你的沉靜，卻不知道你的內心有多豐富。等待真正懂你的人，你的世界才會完全打開。',
    幸運色:'翡翠與薰衣草',lc:['#68A880','#B090D0'],相配:['蘭花','彩蝶'],trait:'幽雅 · 自由 · 深藏的美',
    big5_dim:'A',big5_body:'你同時擁有蘭花的君子之風與蝴蝶的自由精神，對美有極高的感受力，在人際中給予深度的陪伴與理解。'},
  // ── 新增六款花磚
  daisy:{name:'雛菊',latin:'Bellis perennis',category:'flower',cfgKey:'daisy',
    c:{bg:'#FFFDF2',inner_bg:'#FAF2D0',frame:'#A89848',frame_light:'#DCCB78',petal:'#FFFFFF',center:'#E8B410',accent:'#8A6A00',stroke:'#B09A40',leaf:'#4A7A30'},
    花語:['純真','希望','藏在心底的愛','簡單的快樂'],
    象徵:'雛菊的英文 daisy 源自 day\'s eye，意思是「白晝之眼」，因為它隨日出綻放、日落闔上。花瓣小而樸素，卻開得毫不費力，象徵不需要被刻意雕琢的天真與樂觀。',
    典故:'雛菊是西洋傳統中的小花，常用來象徵純真與希望，在西洋裝飾圖案中十分常見，後來也成為花磚與現代圖案中討喜的題材。',
    情緒:'你的情緒是「輕盈樂觀型」。你不太會把煩惱放太久，遇到小事能很快笑開，這份簡單的快樂讓你身邊的人覺得放鬆，也容易被信任。',
    幸運色:'奶白與明黃',lc:['#FFFFFF','#E8B410'],相配:['向日葵','茉莉花'],trait:'純真 · 樂觀 · 輕盈',
    big5_dim:'A',big5_body:'你坦率真誠，對人沒有太多防備，在關係中帶著單純的善意，讓人感到輕鬆自在，是團體裡最溫暖的存在。'},
  morningglory:{name:'牽牛花',latin:'Ipomoea nil',category:'flower',cfgKey:'morningglory',
    c:{bg:'#EEF0FC',inner_bg:'#D8DEF6',frame:'#4A5CA8',frame_light:'#8898D8',petal:'#8098E0',center:'#4058B8',accent:'#243480',stroke:'#4A5CA8',leaf:'#3A6A44'},
    花語:['短暫而堅定','清晨的約定','牽繫','愛的羈絆'],
    象徵:'牽牛花在清晨盛開、午後就闔上，花期短得像一個約定。它的藤蔓會順著任何支點向上纏繞，象徵一種在有限時間裡，仍然努力向上、緊緊牽住重要事物的生命態度。',
    典故:'牽牛花清晨開放、午後即謝，在東亞文化中常用來比喻短暫而珍貴的美好，提醒人把握當下的時光。',
    情緒:'你的情緒是「清晨初醒型」。你對當下的感受很敏銳，尤其在安靜的時刻特別容易被觸動，你珍惜短暫的美好，也懂得把握眼前的片刻。',
    幸運色:'晨藍與靛紫',lc:['#8098E0','#4058B8'],相配:['紫藤','水仙'],trait:'短暫 · 專注 · 向上牽繫',
    big5_dim:'N',big5_body:'你對時間與情緒的流動特別敏感，容易被細小的變化觸動，也因此更懂得珍惜與把握當下，情感細膩而真摯。'},
  orangelily:{name:'橘百合',latin:'Lilium lancifolium',category:'flower',cfgKey:'orangelily',
    c:{bg:'#FFF4E8',inner_bg:'#FADFC0',frame:'#B8681C',frame_light:'#E8A060',petal:'#F4A04C',center:'#C85A10',accent:'#8A3A08',stroke:'#C06820',leaf:'#4A7A30'},
    花語:['自信','熱烈的祝福','百年好合','驕傲而明亮'],
    象徵:'橘百合（卷丹）的花瓣向後翻捲、帶著深色斑點，姿態大方而張揚。百合在華人文化中取「百合」的諧音，象徵夫妻和睦、百年好合，橘色則更添一份明亮、勇敢的生命力。',
    典故:'百合的名稱有「百年好合」的吉祥寓意，常用於婚嫁祝福；橘色的百合則更添溫暖與活力的意象。',
    情緒:'你的情緒是「明亮自信型」。你不太掩飾自己的熱情與想法，也敢於站到舞台中央，你的存在本身就帶著能量，讓周圍的人想靠近。',
    幸運色:'橘金與深褐',lc:['#F4A04C','#8A3A08'],相配:['牡丹','向日葵'],trait:'自信 · 明亮 · 熱烈祝福',
    big5_dim:'E',big5_body:'你自信、表達力強，敢於展現自己，在人群中自然成為焦點，用熱情與行動感染身邊的人。'},
  peachblossom:{name:'桃花',latin:'Prunus persica',category:'flower',cfgKey:'peachblossom',
    c:{bg:'#FFF2F2',inner_bg:'#FADCDC',frame:'#B8606C',frame_light:'#E498A0',petal:'#F4B0B8',center:'#D86078',accent:'#8A2C40',stroke:'#C06070',leaf:'#4A7A38'},
    花語:['春日人緣','溫柔靈動','美好際遇','桃之夭夭'],
    象徵:'桃花開在早春，粉嫩而繁盛，象徵人際的緣分與生命的生機。《詩經》以「桃之夭夭，灼灼其華」形容新嫁娘的青春與喜悅，桃花也因此成為美好際遇的象徵。',
    典故:'桃花盛開於春天，在民間常與姻緣、好運連結；桃子在傳統圖案中則象徵長壽，因此「桃」是兼具喜氣與長壽寓意的吉祥題材。',
    情緒:'你的情緒是「柔軟親和型」。你容易與人拉近距離，情緒像春天一樣溫和流動，懂得用輕鬆的方式化解尷尬，也讓人願意向你敞開心。',
    幸運色:'桃粉與嫩綠',lc:['#F4B0B8','#A8D098'],相配:['梅花','茉莉花'],trait:'人緣 · 溫柔 · 春日生機',
    big5_dim:'A',big5_body:'你親切好相處，擅長營造輕鬆的氛圍，在人際中自然流露善意與包容，是讓人願意靠近的人。'},
  begonia:{name:'海棠花',latin:'Malus spectabilis',category:'flower',cfgKey:'begonia',
    c:{bg:'#FFF0F4',inner_bg:'#F8D8E2',frame:'#B04C6C',frame_light:'#DC88A4',petal:'#E890A8',center:'#C0486C',accent:'#802040',stroke:'#B85078',leaf:'#4A7A3A'},
    花語:['溫和美好','淡淡的思念','惜時','含蓄的深情'],
    象徵:'海棠色澤柔和、花朵成簇，不豔麗卻耐看，象徵含蓄而綿長的情感。古典詩詞中常以海棠寄託惜春與思念，例如李清照「知否，知否？應是綠肥紅瘦」，寫的正是海棠在雨後的樣子。',
    典故:'海棠自古是詩詞中常見的春天意象，「海棠春睡」形容嬌柔溫潤的姿態；「棠」與「堂」諧音，與玉蘭、牡丹並列則有「玉堂富貴」的吉祥寓意。',
    情緒:'你的情緒是「含蓄深情型」。你不輕易說出口，卻把在乎都放在細節裡；你對時間與季節的流轉特別有感，常在安靜時回想那些溫柔的片刻。',
    幸運色:'海棠紅與淺粉',lc:['#E890A8','#F8D8E2'],相配:['玫瑰','紫藤'],trait:'含蓄 · 深情 · 惜時',
    big5_dim:'N',big5_body:'你情感細膩、重視回憶與細節，對關係懷抱深厚的在乎，雖然不常直接表達，卻用行動默默守護著重要的人。'},
  sakura:{name:'櫻花',latin:'Prunus campanulata',category:'flower',cfgKey:'sakura',
    c:{bg:'#FFF3F6',inner_bg:'#FADCE6',frame:'#B8607E',frame_light:'#E898B4',petal:'#FAD0DA',center:'#D8688C',accent:'#8A2C50',stroke:'#C06884',leaf:'#4A7A3A'},
    花語:['短暫的美','珍惜當下','新的開始','純粹的心'],
    象徵:'櫻花盛開時滿樹繁花，不久便隨風飄落，這份「盛開即是告別」的短暫，讓人學會珍惜眼前。它也象徵春天與新的開始，是許多人在畢業、轉變時刻特別有感的一種花。',
    典故:'櫻花在日本文化中象徵美麗與無常，花期短暫而燦爛。日治時期台灣受日本文化影響，櫻花也因此成為人們熟悉的花卉意象。',
    情緒:'你的情緒是「敏感珍惜型」。你對「正在發生」的事特別有感，也容易被離別、轉變牽動；但正因為如此，你比一般人更懂得把握每一個值得紀念的瞬間。',
    幸運色:'櫻粉與月白',lc:['#FAD0DA','#F4F4FA'],相配:['桃花','蓮花'],trait:'短暫 · 珍惜 · 全新開始',
    big5_dim:'O',big5_body:'你對美與變化有高度的感受力，願意擁抱新的開始，也懂得在轉變中看見價值，是善於從平凡時刻裡發現詩意的人。'}
};

// ══════════════════════════════════════════
// Quiz Questions (Big5 based)
// ══════════════════════════════════════════
var QZ = [
  {text:'一個週末完全自由，你最想怎麼過？',ctx:'【開放性探索】不同的選擇反映你對新體驗的渴望程度。',
   opts:[{t:'嘗試一件從沒做過的事，或去一個陌生的地方',d:'O'},{t:'把計劃已久的事情一項一項完成',d:'C'},{t:'找一堆朋友出去玩，行程熱鬧才好',d:'E'},{t:'在家陪重要的人，安靜地待在一起',d:'A'}]},
  {text:'遇到一件棘手的問題，你的第一反應是？',ctx:'【盡責性測量】你面對問題的方式透露你的組織性與自律程度。',
   opts:[{t:'先把問題拆解，列出步驟，有條理地一步步解決',d:'C'},{t:'找人商量，聽聽別人的觀點再決定',d:'A'},{t:'先靜下來，等情緒平復再想辦法',d:'N'},{t:'立刻行動，先試試看，邊做邊調整',d:'E'}]},
  {text:'你的朋友通常怎麼形容你？',ctx:'【外向性探測】你在他人眼中的能量狀態是很重要的人格指標。',
   opts:[{t:'「跟你在一起很開心，你讓氣氛變好」',d:'E'},{t:'「你很靠得住，答應的事一定做到」',d:'C'},{t:'「你很有深度，越了解越有意思」',d:'O'},{t:'「你很體貼，總是記得別人的需求」',d:'A'}]},
  {text:'在人際關係中，什麼對你最重要？',ctx:'【親和性探索】你在關係中的核心需求揭露了你的情感模式。',
   opts:[{t:'彼此理解，不需要解釋太多就能懂',d:'O'},{t:'對方說到做到，關係裡有承諾和規律',d:'C'},{t:'有點刺激感，對方讓我感到新鮮與活力',d:'E'},{t:'溫暖的陪伴，有對方在就覺得安心',d:'A'}]},
  {text:'你最深層的恐懼是什麼？',ctx:'【神經質指標】你的恐懼模式反映了你的情緒敏感度。',
   opts:[{t:'被誤解，拚命解釋還是說不清楚',d:'N'},{t:'失去重要的人或美好的事物',d:'N'},{t:'在無聊中虛度，生命失去激情',d:'E'},{t:'事情失控，超出我能掌握的範圍',d:'C'}]},
  {text:'面對一個全新的創意挑戰，你的感受是？',ctx:'【開放性深測】對創意與變化的態度是開放性最核心的指標。',
   opts:[{t:'興奮！這正是我喜歡的，迫不及待想開始',d:'O'},{t:'謹慎，先想清楚再行動，不想留下遺憾',d:'C'},{t:'有點緊張，但我喜歡被推出舒適圈的感覺',d:'E'},{t:'如果有人一起，我會更有動力投入',d:'A'}]},
  {text:'你覺得「美」是什麼？',ctx:'【美感感知】你對美的定義折射出你獨特的內在世界觀。',
   opts:[{t:'歷經滄桑後，依然保有的那份純淨',d:'N'},{t:'盛大開放、不遮掩、不道歉的那種',d:'E'},{t:'若有似無，難以捕捉卻久久留在記憶的',d:'O'},{t:'細節裡的用心，那種讓人感到被在乎的溫度',d:'A'}]},
  {text:'你有一個重要的截止日期快到了，你通常怎麼做？',ctx:'【盡責性行為測量】你在壓力下的行為模式是最直接的人格反映。',
   opts:[{t:'早在幾週前就開始準備，進度清楚分明',d:'C'},{t:'有一定計劃，但也允許彈性',d:'O'},{t:'靠截止日期的壓力才能激發最大效率',d:'N'},{t:'邊做邊請朋友給意見，大家一起衝',d:'E'}]},
  {text:'如果可以選擇，你希望自己被人記住的方式是？',ctx:'【核心價值】你希望留下的遺產，透露了你最深層的自我認同。',
   opts:[{t:'「他/她是個有深度、有創意的人」',d:'O'},{t:'「他/她是個可靠、值得信賴的人」',d:'C'},{t:'「他/她讓我的生活變得更有活力」',d:'E'},{t:'「他/她讓我感覺被溫柔地理解了」',d:'A'}]},
  {text:'情緒低落的時候，你最需要什麼？',ctx:'【神經質與應對方式】你在情緒谷底的應對方式揭示了你的情緒管理模式。',
   opts:[{t:'一個人安靜待著，慢慢整理自己',d:'N'},{t:'找信任的人說說話，被聽見就好了',d:'A'},{t:'做一件讓自己有成就感的事，重新找回狀態',d:'C'},{t:'做任何讓身體動起來的事：運動、散步、煮飯',d:'E'}]}
];

// Big5 → Tile mapping (including combined tiles)
var B5Flowers = {
  O: ['lotus_fish', 'butterfly', 'orchid_butterfly', 'lotus'],
  C: ['chrysanthemum', 'plum', 'crane', 'narcissus'],
  E: ['peony', 'rose_crane', 'rose', 'sunflower'],
  A: ['jasmine', 'osmanthus', 'orchid', 'deer'],
  N: ['plum_butterfly', 'wisteria', 'narcissus', 'orchid_butterfly']
};

// Big5 × 今日色彩情緒 → 花磚對應（所有26種花磚都可能出現）
// mood groups: warm(red/orange/yellow), cool(green/teal/blue), deep(purple/grey/brown/black), soft(pink/white)
var B5ColorFlowers = {
  O: { warm: 'lotus_fish',      cool: 'butterfly',   deep: 'lotus',          soft: 'orchid_butterfly' },
  C: { warm: 'chrysanthemum',   cool: 'crane',        deep: 'plum',           soft: 'narcissus'        },
  E: { warm: 'peony',           cool: 'rose_crane',   deep: 'wisteria',       soft: 'rose'             },
  A: { warm: 'sunflower',       cool: 'osmanthus',    deep: 'orchid',         soft: 'jasmine'          },
  N: { warm: 'hibiscus',        cool: 'fish',         deep: 'plum_butterfly', soft: 'deer'             }
};
// 新增六款：與原本花磚共用同一個「大五 × 今日顏色」格子，符合時隨機二選一
var B5ColorExtra = {
  O: { soft: ['sakura'] },
  E: { warm: ['orangelily'] },
  A: { warm: ['peachblossom'], soft: ['daisy'] },
  N: { cool: ['morningglory'], soft: ['begonia'] }
};
var B5Names = {O:'開放性（Openness）',C:'盡責性（Conscientiousness）',E:'外向性（Extraversion）',A:'親和性（Agreeableness）',N:'神經質（Neuroticism）'};
var B5Desc  = {O:'富想像力，對新體驗充滿好奇，善於感受美感與創造力。',C:'自律、有條理，對目標持之以恆，注重細節與品質。',E:'精力充沛，善於社交，在人群中獲得能量，表達力強。',A:'溫柔體貼，重視和諧，對他人充滿同理心與關懷。',N:'情感細膩，感受力強，對環境變化高度敏感，內省深沉。'};

// ══════════════════════════════════════════
// QUIZ STATE + LOGIC
// ══════════════════════════════════════════
// ══════════════════════════════════════════
// TODAY COLOR DATA
// ══════════════════════════════════════════
var COLOR_OPTIONS = [
  {id:'red',    hex:'#C87070', name:'火紅', desc:'熱情、憤怒、或強烈的想要。你今天能量很高，情緒在表面。'},
  {id:'orange', hex:'#E09050', name:'橙燦', desc:'活力充沛、有點焦躁或興奮。你想動起來，想表達。'},
  {id:'yellow', hex:'#D4B840', name:'晴黃', desc:'輕快、有點喜悅，也可能是焦慮偽裝的開朗。'},
  {id:'green',  hex:'#6A9860', name:'草綠', desc:'平靜、修復中。你今天需要安靜與空間。'},
  {id:'teal',   hex:'#5090A0', name:'青碧', desc:'沉著、理性、有點疏離。你今天想清醒地看事情。'},
  {id:'blue',   hex:'#5878B0', name:'深藍', desc:'憂鬱、沉思或需要被理解。今天情緒比較深。'},
  {id:'purple', hex:'#9070B8', name:'紫夢', desc:'感性、富有想像，或有點迷惘找不到方向。'},
  {id:'pink',   hex:'#C08098', name:'玫粉', desc:'溫柔、需要被照顧，或對某件事帶著柔軟的期待。'},
  {id:'grey',   hex:'#909098', name:'霧灰', desc:'疲憊、麻木或暫時關機。你今天需要被允許什麼都不做。'},
  {id:'brown',  hex:'#907858', name:'沉褐', desc:'踏實、有點沉重。你在消化某件事，還沒想清楚。'},
  {id:'white',  hex:'#E8E4DC', name:'皓白', desc:'空白、清淡。今天的你像一張等待的紙。'},
  {id:'black',  hex:'#484450', name:'暗沉', desc:'低落、壓抑或在積蓄力量。很多感受藏在裡面。'}
];

// Bridge messages: [big5_dim][color_mood_group]
// mood groups: warm(red/orange/yellow), cool(green/teal/blue), deep(purple/grey/brown/black), soft(pink/white)
var BRIDGE_MSG = {
  O: {
    warm: '今天的你像一朵正在盛放的花——你平常的好奇心今天帶著強烈的溫度。記得把這股能量引導進創造，而不是讓它把你燒完。',
    cool: '你的底色是探索者，但今天你選擇了往內走。這沒有不好——有時候收斂，是為了下一次更遠的出發。',
    deep: '今天你的世界比平常更沉。開放性高的你，感受也特別豐富，低落時會更低。允許自己今天只是存在，不需要好奇任何事。',
    soft: '今天你溫柔而安靜。你的天性是往外探索，但今天像是把翅膀輕輕收起來了。這是充電，不是放棄。'
  },
  C: {
    warm: '今天能量很高的你，記得盡責性人格在興奮時容易衝動跳過細節。讓熱情帶你出發，但計劃依然是你的朋友。',
    cool: '今天沉著的你和你的底色非常契合。這是你最能深度工作、做出好決定的狀態。好好利用它。',
    deep: '你平常靠結構和計劃感到安全，但今天那個安全感可能不在。允許自己休息，明天再把計劃撿回來。',
    soft: '今天柔和的你，提醒自己：高盡責性的人很少允許自己「只是放鬆」。今天試試看，不需要完成任何事。'
  },
  E: {
    warm: '今天的你和你的底色完美疊合——你在最自然的狀態裡。記得這種高能量之後會需要一點安靜來補充。',
    cool: '外向的你今天安靜了。這不常見，代表你今天需要的不是更多刺激，而是被好好理解一次。找一個真的懂你的人說話。',
    deep: '外向人格在低潮時容易用「更多社交」來蓋過情緒，但今天試試看做相反的事——安靜下來，感受你真正在想什麼。',
    soft: '今天柔軟的你，像是把外向的盔甲暫時放下了。這個狀態讓人看見你更真實的樣子，不用急著恢復能量。'
  },
  A: {
    warm: '今天充滿能量的你，記得親和性人格在高能量時容易忘了自己的需求，都用來照顧別人了。今天先問問自己要什麼。',
    cool: '今天的你和你的底色一樣沉靜——你在照顧自己。這很好。親和性人格最難做到的，就是今天你正在做的事。',
    deep: '你一直在給予，今天好像沒力氣了。這正是你的情緒在告訴你：先吸氧。允許今天只接受，不付出。',
    soft: '今天溫柔的你，是最自然的你。記得把這份溫柔的一小部分，也給自己。'
  },
  N: {
    warm: '今天情緒很熱的你，感受力強的人在高峰時特別需要注意不要做重要決定。讓情緒先流動，再行動。',
    cool: '今天沉著的你，是你最能夠清醒看自己的時刻。試著把今天感受到的事情寫下來——這樣的你，說的話最真。',
    deep: '今天很深很暗。你的感受力讓你比別人更容易觸底，但也讓你更容易理解自己。今天不需要解決任何事，只需要讓自己被看見。',
    soft: '今天你很輕，很柔。這種狀態在高感受力的人身上，往往是某種情緒剛剛過去之後的平靜。好好待在這裡。'
  }
};

// SEL tasks: [big5_dim][color_mood_group]
var TASKS = {
  O: {
    warm: {task:'今天找一件你從來沒試過的小事做——可以是一條沒走過的路、一種沒吃過的食物，或隨手翻開一本陌生的書。不需要有意義，只需要讓你好奇。', why:'高能量＋開放性：你今天的狀態最適合「新體驗輸入」。把這股熱情導向探索，而不是讓它找不到出口變成焦躁。'},
    cool: {task:'今天花10分鐘靜靜觀察一件你平常忽略的事——窗外的光、水流過杯子的聲音、人走路的方式。只是觀察，不需要思考或分析。', why:'收斂的開放性需要用「深度感知」代替「廣度探索」，讓安靜的你依然保持和世界的連結。'},
    deep: {task:'今天只做一件讓你感到微小喜悅的事。不用有創造力，不用有意義——一首歌、一杯好喝的飲料、讓自己睡久一點都算。', why:'情緒低落時，高開放性的人容易在「沒有靈感」中更加沮喪。先從最小的感官愉悅開始重啟自己。'},
    soft: {task:'今天寫下三件你想在某一天嘗試的事，不管多荒唐都可以。不用現在做，只是讓那些想法存在。', why:'柔軟的你今天適合播種，不適合耕耘。讓想像力輕輕飄著，不需要它立刻落地。'}
  },
  C: {
    warm: {task:'今天選一件事，允許它不完美就完成。不用修改，不用再看一遍，完成了就放手。', why:'高能量的盡責性人格今天最需要練習的是「完成比完美重要」——讓熱情帶動執行，而不是被完美主義卡住。'},
    cool: {task:'今天做你計劃已久的一件事，完成後停下來，感受那個成就感30秒，不要立刻切換到下一件。', why:'盡責性人格的正向情緒常常被「繼續前進」的衝動蓋過。讓大腦好好記錄這個成功，它是你下一次出發的燃料。'},
    deep: {task:'今天的任務只有一個：休息。具體來說，做一件完全沒有生產力的事，至少30分鐘。', why:'計劃和結構是你的安全感來源，但今天先把它們放下。身體的休息，才是明天繼續前進的基礎。'},
    soft: {task:'今天告訴一個你信任的人，你最近完成了什麼、有什麼讓你覺得有點驕傲的事。', why:'盡責性人格習慣低調，但分享成就是情緒連結的重要方式。今天的你柔軟，正適合讓別人看見你的努力。'}
  },
  E: {
    warm: {task:'今天主動約一個人，不用有目的，就只是相聚。去感受那種「因為你，今天變得不一樣」的能量交換。', why:'外向高能量：你今天就是要和人在一起。讓這股社交能量有去處，充分釋放，也充分接收。'},
    cool: {task:'今天找一個你真的在乎的人，只聽他說話，不說自己的事。全程不插嘴，結束後問他「你還好嗎？」', why:'外向人格的SEL練習：今天你沉靜，正好是練習「深度傾聽」的時機。這不是你的慣用模式，所以做到了特別有價值。'},
    deep: {task:'今天拿一張紙，把現在腦子裡所有在轉的事情都寫下來——不用整理，不用解決，只是倒出來。', why:'外向人格在低潮時容易「向外逃」，但今天試著向內。把情緒從腦袋搬到紙上，會減輕大腦的負擔。'},
    soft: {task:'今天給自己一段不需要娛樂別人、不需要有趣的時間。可以什麼都不做，可以獨自散步，讓自己在沒有觀眾的時候存在。', why:'外向人格很少允許自己「不表演」。今天柔軟的你，正好練習和自己在一起，不需要有人看見。'}
  },
  A: {
    warm: {task:'今天選一件你想做但一直排在「等別人不需要我的時候再做」清單上的事，現在去做它。', why:'高親和性人格在高能量時最容易全部給出去。今天的任務是把能量的一部分，給自己。'},
    cool: {task:'今天對一個請求說「不」——或者至少說「我需要想一想」。不需要解釋，不需要道歉。', why:'親和性人格的SEL練習核心：學習邊界不是冷漠，是永續的照顧。今天你沉著，正好練習溫柔但清楚地說不。'},
    deep: {task:'今天只做讓你自己舒服的事，不考慮別人的感受或需求。哪怕只有一個小時。', why:'你一直在給，今天沒力了。情緒耗竭的親和性人格最需要的，是被允許暫時「只照顧自己」。'},
    soft: {task:'今天寫一封信給自己，說你這段時間做得很好的地方。不給任何人看，只是說給自己聽。', why:'照顧別人的人，常常忘了也需要被照顧。今天，你就是那個給自己照顧的人。'}
  },
  N: {
    warm: {task:'今天在說任何重要的話或做任何重要的決定之前，先深呼吸三次，等情緒降溫5%再開口。', why:'高情感敏感度在高能量時最需要「暫停鍵」。今天的任務不是壓制情緒，是讓它流動慢一點點。'},
    cool: {task:'今天用一句話精確說出你現在的情緒——不是「還好」「不太好」，而是具體的情緒詞：委屈、疲倦、期待、失落……可以說給自己聽，也可以說給信任的人。', why:'情緒命名是SEL最核心的自我覺察練習。一般認為，精確命名情緒能降低25%的情緒強度。今天的你清醒，最適合做這個練習。'},
    deep: {task:'今天做5-4-3-2-1接地練習：說出5個你看見的東西、4個你摸到的、3個你聽到的、2個你聞到的、1個你嚐到的。', why:'當情緒太深、太滿，把注意力拉回感官是最快的「情緒緊急煞車」。你不需要解決任何事，只需要回到當下這一秒。'},
    soft: {task:'今天睡前花5分鐘，把今天所有的情緒都寫下來，然後在每個情緒旁邊寫：「謝謝你告訴我___」。', why:'把情緒視為訊息而不是敵人，是高感受力人格最重要的SEL轉化。這個練習讓你從「情緒受害者」變成「情緒偵探」。'}
  }
};

function getColorMood(colorId) {
  if (['red','orange','yellow'].includes(colorId)) return 'warm';
  if (['green','teal','blue'].includes(colorId)) return 'cool';
  if (['purple','grey','brown','black'].includes(colorId)) return 'deep';
  return 'soft';
}

// ══════════════════════════════════════════
// QUIZ STATE
// ══════════════════════════════════════════
var qCur = 0, qScore = {O:0,C:0,E:0,A:0,N:0};
var todayColorId = null;

// ── COLOR PICKER
(function initColorPicker(){
  var grid = document.getElementById('color-picker');
  if (!grid) return;
  COLOR_OPTIONS.forEach(function(col) {
    var div = document.createElement('div');
    div.className = 'cp-item';
    div.innerHTML = '<div class="cp-swatch" style="background:'+col.hex+'"></div><div class="cp-label">'+col.name+'</div>';
    div.onclick = function() {
      document.querySelectorAll('.cp-item').forEach(function(el){ el.classList.remove('selected'); });
      div.classList.add('selected');
      todayColorId = col.id;
      var info = document.getElementById('color-info');
      var swatch = document.getElementById('csi-swatch');
      var nameEl = document.getElementById('csi-name');
      var descEl = document.getElementById('csi-desc');
      if (info) { info.style.display = 'flex'; swatch.style.background = col.hex; nameEl.textContent = col.name; descEl.textContent = col.desc; }
      var btn = document.getElementById('color-next-btn');
      if (btn) { btn.disabled = false; btn.style.opacity = '1'; }
    };
    grid.appendChild(div);
  });
})();

// 精準捲動：停在目前顯示中的那個白色大方框（色彩選擇／題目／結果／花磚牆）
function _absTop(el) {            // 不受 fadeUp 動畫 transform 影響的絕對位置
  var t = 0;
  while (el) { t += el.offsetTop; el = el.offsetParent; }
  return t;
}
function scrollToQuiz() {
  setTimeout(function(){
    var scr = document.querySelector('.qscreen.active');
    var el = (scr && (scr.querySelector('.qcard') || scr)) || document.getElementById('quiz');
    if (!el) return;
    var nv=document.querySelector('nav'); window.scrollTo({top: _absTop(el) - ((nv?nv.offsetHeight:60)+12), behavior: 'smooth'});
  }, 120);
}

// 封面「開始測驗」：直接停在「今天的你，最像哪個顏色？」的方框
function startFromCover(e) {
  if (e) e.preventDefault();
  var c = document.getElementById('qs-color');
  if (c && c.classList.contains('active')) { scrollToQuiz(); }
  else { restartQuiz(); }
}

function goToQuiz() {
  if (!todayColorId) return;
  var dot = document.getElementById('today-dot');
  if (dot) { var col = COLOR_OPTIONS.find(function(c){return c.id===todayColorId;}); if(col) dot.style.background = col.hex; }
  switchScreen('qs-color', 'qs-quiz');
  qCur = 0; qScore = {O:0,C:0,E:0,A:0,N:0};
  renderQ();
  scrollToQuiz();
}

function startQuiz() { goToQuiz(); }

function renderQ() {
  var q = QZ[qCur];
  document.getElementById('q-num').textContent = '第 '+(qCur+1)+' 題';
  document.getElementById('q-of').textContent  = '共 '+QZ.length+' 題';
  document.getElementById('q-prog').style.width = ((qCur/QZ.length)*100)+'%';
  document.getElementById('q-ctx').textContent  = q.ctx;
  document.getElementById('q-text').textContent = q.text;
  var lbls = ['A','B','C','D'];
  document.getElementById('q-opts').innerHTML = q.opts.map(function(o,i){
    return '<button class="opt-btn" onclick="pickQ('+i+')"><span class="opt-lbl">'+lbls[i]+'</span>'+o.t+'</button>';
  }).join('');
  var bk=document.getElementById('q-back'); if(bk) bk.style.visibility = qCur>0 ? 'visible':'hidden';
}

var qAns = [];
function prevQ() {
  if (qCur <= 0 || !qAns.length) return;
  var d = qAns.pop();
  qScore[d] = Math.max(0,(qScore[d]||0) - 1);
  qCur--;
  renderQ();
}
function pickQ(idx) {
  var d = QZ[qCur].opts[idx].d;
  qScore[d] = (qScore[d]||0) + 1;
  qAns.push(d);
  qCur++;
  if (qCur >= QZ.length) { showResult(); return; }
  var card = document.getElementById('qcard-main');
  card.style.cssText = 'opacity:0;transform:translateX(-16px);transition:none';
  requestAnimationFrame(function(){
    card.style.transition = 'opacity .3s ease,transform .3s ease';
    card.style.opacity = '1'; card.style.transform = 'translateX(0)';
    renderQ();
  });
}

function switchScreen(from, to) {
  var f = document.getElementById(from), t = document.getElementById(to);
  if (f) f.classList.remove('active');
  if (t) t.classList.add('active');
}

// ══════════════════════════════════════════
// SEL DATA — per big5 dimension
// ══════════════════════════════════════════
var SEL_DATA = {
  O: {
    color_names: ['靛藍','薰衣草紫'],
    color_hex: ['#4050A8','#C0A0D8'],
    color_meanings: ['靛藍象徵直覺、創造與深層思維，能刺激大腦的探索欲望，與你對未知事物的高度開放性共鳴。','薰衣草紫代表夢想力與敏感度，幫助整合感性與理性，讓想像力不失方向。'],
    color_psych: '色彩一般認為，高開放性的人對藍紫色系有特別強烈的情感共鳴——這類色彩能同時啟動「探索」與「沉澱」兩種心理狀態，正是你在面對新事物時最自然的內在節奏。',
    triggers: [
      {situation:'面對枯燥重複的任務',emotion:'煩悶 · 低度焦慮',speed:2,tip:'你的情緒反應較慢但持久。可嘗試在任務中加入微小的變化或美感元素，幫助重新找回投入感。'},
      {situation:'遇見一個充滿創意的人或想法',emotion:'興奮 · 靈感湧現',speed:5,tip:'情緒升溫非常快。這是你的「充電模式」，充分擁抱它，同時注意不要因過度興奮而跳過執行步驟。'},
      {situation:'被要求「照規定來，不要有意見」',emotion:'壓抑 · 挫折感',speed:3,tip:'反應速度中等，情緒蓄積後容易爆發。練習在當下說出「我有一個想法，可以聽我說一分鐘嗎？」能有效疏導。'}
    ],
    sel: {
      自我覺察: 82,
      自我管理: 55,
      社會覺察: 70,
      關係技巧: 65,
      負責決策: 72
    },
    sel_note: '你的自我覺察能力很強——你清楚自己在想什麼、感受什麼。相對弱的是自我管理，特別是在無聊或受限的情境下情緒調節比較費力。',
    reg_intro: '高開放性的人情緒豐富、感受快，但有時難以「收回來」。以下建議特別針對你的情緒模式設計：',
    regs: [
      {title:'創意轉移法',body:'當情緒卡住時，給自己5分鐘畫圖、寫幾個字、或換一首音樂。用另一種感官管道疏導情緒，比強迫冷靜更有效。'},
      {title:'「好奇心重框」',body:'把困擾的情境改成一個問題：「這件事在教我什麼？」你的好奇心是天然的情緒解毒劑。'},
      {title:'結構化的創意時間',body:'每天留出固定的「自由探索」時段，讓高度的想像力有出口，避免情緒因長期壓抑而累積。'}
    ]
  },
  C: {
    color_names: ['深藍灰','霧白'],
    color_hex: ['#607080','#F0F0F5'],
    color_meanings: ['深藍灰代表秩序、穩定與深度思考，讓空間感覺可靠而有結構，呼應你對計劃與系統的天然傾向。','霧白象徵清晰、純粹與未受干擾的思維空間，幫助你在複雜情境中保持頭腦清醒。'],
    color_psych: '一般認為高盡責性的人偏好低飽和度、高明度的色彩——這類色彩能降低環境噪音感，讓大腦專注在目標上。過度鮮豔的色彩環境反而會讓你感到焦慮或分心。',
    triggers: [
      {situation:'計畫被臨時打亂',emotion:'焦慮 · 挫折',speed:4,tip:'情緒反應偏快且強。在情境發生的前30秒深呼吸，提醒自己「計劃是為了目標，不是目標本身」，能有效降低焦慮峰值。'},
      {situation:'完成一項困難的長期任務',emotion:'深度滿足 · 自我肯定',speed:2,tip:'你的正向情緒反應較慢，但品質很高。不要跳過這個「停下來感受成就」的時刻——它是你重要的情緒補給站。'},
      {situation:'看見他人對工作漫不經心',emotion:'輕微憤怒 · 不耐',speed:3,tip:'這是你最容易被觸發的情境。練習區分「我的標準」與「他人的標準」，提醒自己不同的節奏也能抵達目標。'}
    ],
    sel: {
      自我覺察: 68,
      自我管理: 88,
      社會覺察: 60,
      關係技巧: 62,
      負責決策: 85
    },
    sel_note: '你的自我管理與負責決策是最強的兩個維度——你行動前會思考，承諾後會兌現。需要刻意練習的是社會覺察，也就是感受他人情緒狀態的能力。',
    reg_intro: '高盡責性的人很擅長管理行為，但情緒感受有時會被「目標達成模式」壓過去。以下建議幫助你重新連結情緒：',
    regs: [
      {title:'身體掃描練習',body:'每天花3分鐘閉眼，從頭到腳感受身體哪裡有緊繃。盡責性人格常把情緒「存」在身體裡，身體是最誠實的情緒溫度計。'},
      {title:'「夠好了」練習',body:'選一件事允許自己只做到80分就停。完美主義帶來的慢性壓力是你最需要管理的情緒來源。'},
      {title:'彈性計劃法',body:'在每個計劃中預留一個「緩衝格」，當突發事件發生時，你可以把它放進緩衝格，而不是感覺計劃崩潰。'}
    ]
  },
  E: {
    color_names: ['珊瑚紅','暖橙'],
    color_hex: ['#D05060','#E09050'],
    color_meanings: ['珊瑚紅結合了紅色的熱情與橙色的親切感，能提升社交能量與自信，與你在人群中的自然活力共鳴。','暖橙代表溫暖、樂觀與連結感，刺激社交驅動力，讓你在互動中感到充電而非消耗。'],
    color_psych: '色彩心理學一般認為，外向型人格對暖色系有顯著的正向情緒激活效果——暖紅橙色能提升多巴胺分泌，強化你在社交場合中的「在場感」與活力輸出。',
    triggers: [
      {situation:'長時間獨處或缺乏社交互動',emotion:'無聊 · 焦躁 · 情緒低落',speed:4,tip:'你的情緒能量來自外界。情緒下降時主動安排一個小型社交活動，哪怕只是打個電話，都能快速充電。'},
      {situation:'站上台前或成為焦點',emotion:'興奮 · 能量高漲',speed:5,tip:'你的情緒反應極快且強烈。學習在高能量狀態下留意身旁的人——「發光」的同時，確保不蓋過他人的聲音。'},
      {situation:'被忽視或意見未被重視',emotion:'受傷 · 失落感',speed:3,tip:'情緒升溫中等速度。練習在情緒升起的當下問自己：「我是真的不被重視，還是對方只是還沒表達？」減少解讀誤差。'}
    ],
    sel: {
      自我覺察: 65,
      自我管理: 60,
      社會覺察: 78,
      關係技巧: 88,
      負責決策: 62
    },
    sel_note: '你的關係技巧是最突出的能力——你天生善於建立連結、讀懂氣氛。需要加強的是自我管理，特別是在高度刺激的情境下如何在行動前多停一拍。',
    reg_intro: '外向型人格情緒感染力強，快樂時讓全場都快樂；但情緒受衝擊時也容易外溢影響他人。以下策略幫助你建立更穩定的情緒核心：',
    regs: [
      {title:'情緒「暫停鍵」',body:'在說話前練習「深吸一口氣」的習慣。這個小動作能讓情緒反應從即時切換到半秒後，給理性一個插入的空隙。'},
      {title:'獨處充電時間',body:'每週安排至少一段安靜的獨處時光。外向者以為獨處讓自己消耗，其實適度的安靜能讓情緒系統重置，讓你再次出發時更穩。'},
      {title:'情緒日記（口說版）',body:'不用寫，用手機錄音，每天說30秒「今天我感受到什麼」。說出口的過程本身就是情緒整理，適合你的溝通型學習風格。'}
    ]
  },
  A: {
    color_names: ['嫩綠','溫米白'],
    color_hex: ['#70A878','#F5EED8'],
    color_meanings: ['嫩綠代表成長、和諧與修復力，在心理上能降低攻擊性與競爭感，強化你對關係與和諧的天然渴望。','溫米白帶來安全感與包容性，象徵一個「什麼都可以說」的空間，呼應你給予他人的溫暖容器感。'],
    color_psych: '高親和性的人對自然色系（綠、米、米白）有特別強的平靜響應——這些色彩能降低皮質醇（壓力荷爾蒙）分泌，讓你進入最自然的照顧與同理狀態，而不是防禦或競爭模式。',
    triggers: [
      {situation:'身邊的人在爭吵或衝突',emotion:'不安 · 想要「修復」的衝動',speed:5,tip:'你的情緒反應極快且強烈。提醒自己：不是所有衝突都需要被立刻解決，有時讓人把話說完比馬上介入更有效。'},
      {situation:'被人拒絕請求或說「不」',emotion:'輕微受傷 · 自我懷疑',speed:3,tip:'情緒反應中等。練習把「對方說不」與「對方不喜歡我」分開，拒絕是針對這件事，不是針對你這個人。'},
      {situation:'幫助某人成功解決困難',emotion:'深度滿足 · 溫暖感',speed:3,tip:'這是你最重要的情緒補給來源。允許自己充分享受這種滿足感，它不是自大，而是你的情緒燃料。'}
    ],
    sel: {
      自我覺察: 72,
      自我管理: 70,
      社會覺察: 90,
      關係技巧: 85,
      負責決策: 65
    },
    sel_note: '你的社會覺察能力極高——你能在別人還沒開口前就感受到情緒的變化。需要注意的是有時過度感知他人情緒，會讓你忽略自己本身的需求。',
    reg_intro: '高親和性的人是天生的情緒支持者，但長期給予而不補充，容易形成「情緒耗竭」。以下建議幫助你在照顧他人的同時守護自己：',
    regs: [
      {title:'「先吸氧」原則',body:'飛機上說：先戴好自己的氧氣罩，再幫別人。每天給自己10分鐘不需要照顧任何人的時間，這不是自私，是永續。'},
      {title:'學習說「我需要時間想一想」',body:'不需要立刻答應每個請求。「讓我想一下」是完全合理的回應，能讓你從反射性答應轉為有意識的選擇。'},
      {title:'情緒邊界練習',body:'每週記下一件「我不想做但還是做了」的事，問自己：我可以怎麼說？逐漸建立溫柔但清晰的邊界。'}
    ]
  },
  N: {
    color_names: ['靛紫','霧藍'],
    color_hex: ['#7050A0','#8090C0'],
    color_meanings: ['靛紫代表深度感受力與內在探索，能強化自我覺察與情緒辨識，與你豐富細膩的內心世界共振。','霧藍帶來一種「情緒被接住」的安全感，在心理上能降低焦慮的激活程度，讓情緒有空間慢慢沉澱。'],
    color_psych: '高神經質（高情感敏感度）的人對藍紫色系有特別強的情緒調節效果——這類色彩能降低杏仁核的活化反應（大腦的情緒警報器），讓你在情緒浪頭上感受到一種「有人陪著」的穩定感。',
    triggers: [
      {situation:'不確定性或等待結果的狀態',emotion:'焦慮 · 反覆思考',speed:5,tip:'你的情緒反應速度很快。當「反覆思考模式」啟動，試著把擔心的事全部寫下來，讓大腦從「不斷提醒」切換到「已記錄，可以放下」。'},
      {situation:'被深深地理解或被看見',emotion:'強烈的感動 · 安心',speed:4,tip:'這是你最珍貴的情緒體驗。主動創造讓自己被理解的機會——告訴信任的人「我現在的感受是___」。'},
      {situation:'感受到批評或否定',emotion:'受傷 · 長時間情緒餘波',speed:4,tip:'情緒上升快，下降慢。給自己「情緒冷靜期」，在情緒最高點時刻意不做重要決定，等24小時後再回應。'}
    ],
    sel: {
      自我覺察: 90,
      自我管理: 52,
      社會覺察: 75,
      關係技巧: 68,
      負責決策: 60
    },
    sel_note: '你的自我覺察能力是五個維度中最突出的——你對自己情緒的感知幾乎是即時的。挑戰在於自我管理：感受到了情緒之後，如何讓它成為資訊而不是控制者。',
    reg_intro: '高情感敏感度是禮物，也是挑戰。你的感受比大多數人更豐富、更細膩，以下建議幫助你讓這份敏感成為優勢，而不是負擔：',
    regs: [
      {title:'情緒命名法',body:'當情緒升起時，嘗試精確地為它命名：不只說「我不舒服」，而是說「我感到__（失落/委屈/焦慮/嫉妒）」。一般認為光是精確命名情緒，就能降低25%的情緒強度。'},
      {title:'5-4-3-2-1 接地練習',body:'情緒過強時：說出5個看到的東西、4個摸到的、3個聽到的、2個聞到的、1個嚐到的。把注意力拉回當下感官，能快速中斷情緒反芻迴圈。'},
      {title:'「情緒是訊息」重框',body:'把每一次情緒反應視為身體在告訴你某件重要的事。問自己：「這個情緒在提醒我什麼需求沒有被滿足？」從「情緒受害者」轉換為「情緒偵探」。'}
    ]
  }
};

// SEL bar colours per level
function selBarColor(val) {
  if (val >= 80) return 'var(--rose)';
  if (val >= 65) return 'var(--blue)';
  return 'var(--sage)';
}

function renderSEL(topDim, accentColor) {
  var sd = SEL_DATA[topDim];
  if (!sd) return;

  // ③ Color block
  var colorRow = document.getElementById('r-color-row');
  var colorDesc = document.getElementById('r-color-desc');
  if (colorRow) {
    var FD_key = B5Flowers[topDim][0];
    var lc = sd.color_hex || FD[FD_key].lc;
    colorRow.innerHTML = lc.map(function(hex, i) {
      return '<div class="sel-color-item"><div class="sel-color-chip">'
        + '<div class="sel-color-swatch" style="background:'+hex+'"></div>'
        + '<div class="sel-color-name">'+sd.color_names[i]+'</div>'
        + '</div>'
        + '<div class="sel-color-meaning">'+sd.color_meanings[i]+'</div></div>';
    }).join('');
  }
  if (colorDesc) colorDesc.textContent = sd.color_psych;

  // ④ Triggers
  var trigsEl = document.getElementById('r-triggers');
  if (trigsEl) {
    trigsEl.innerHTML = sd.triggers.map(function(t) {
      var dots = '';
      for (var i = 1; i <= 5; i++) {
        dots += '<div class="sel-speed-dot'+(i <= t.speed ? ' active' : '')+'"></div>';
      }
      var speedLabel = t.speed >= 4 ? '快速觸發' : t.speed >= 3 ? '中等速度' : '緩慢累積';
      return '<div class="sel-trigger">'
        + '<div class="sel-trigger-situation">情 境</div>'
        + '<div class="sel-trigger-emotion">'+t.emotion+'</div>'
        + '<div class="sel-trigger-speed"><div class="sel-speed-dots">'+dots+'</div>反應速度：'+speedLabel+'</div>'
        + '<div class="sel-trigger-tip">✧ '+t.tip+'</div>'
        + '<div style="font-size:10px;letter-spacing:2px;color:var(--ink2);opacity:0.5;margin-top:8px;">觸發情境：'+t.situation+'</div>'
        + '</div>';
    }).join('');
  }

  // ⑤ SEL bars
  var barsEl = document.getElementById('r-sel-bars');
  var noteEl = document.getElementById('r-sel-note');
  if (barsEl) {
    var barHTML = Object.keys(sd.sel).map(function(label) {
      var val = sd.sel[label];
      return '<div class="sel-bar-row">'
        + '<div class="sel-bar-label">'+label+'</div>'
        + '<div class="sel-bar-track"><div class="sel-bar-fill" style="width:0%;background:'+selBarColor(val)+'" data-val="'+val+'"></div></div>'
        + '<div class="sel-bar-val">'+val+'</div>'
        + '</div>';
    }).join('');
    // add note below bars
    barHTML += '<div style="margin-top:14px;font-size:12px;line-height:1.9;color:var(--ink2);opacity:0.7;padding:10px 14px;background:var(--paper);">'+sd.sel_note+'</div>';
    barsEl.innerHTML = barHTML;
    // animate bars after paint
    setTimeout(function() {
      barsEl.querySelectorAll('.sel-bar-fill').forEach(function(el) {
        el.style.width = el.getAttribute('data-val') + '%';
      });
    }, 120);
  }

  // ⑥ Regulation
  var regIntroEl = document.getElementById('r-reg-intro');
  var regsEl = document.getElementById('r-regs');
  if (regIntroEl) regIntroEl.textContent = sd.reg_intro;
  if (regsEl) {
    regsEl.innerHTML = sd.regs.map(function(r, i) {
      return '<div class="sel-reg">'
        + '<div class="sel-reg-num">0'+(i+1)+'</div>'
        + '<div class="sel-reg-title">'+r.title+'</div>'
        + '<div class="sel-reg-body">'+r.body+'</div>'
        + '</div>';
    }).join('');
  }
}

function _hueName(hex) {
  var h = hex.replace('#',''), r = parseInt(h.substr(0,2),16)/255, g = parseInt(h.substr(2,2),16)/255, b = parseInt(h.substr(4,2),16)/255;
  var mx = Math.max(r,g,b), mn = Math.min(r,g,b), l = (mx+mn)/2, d = mx-mn, s = d===0 ? 0 : d/(1-Math.abs(2*l-1)), hh = 0;
  if (d) { if (mx===r) hh = ((g-b)/d)%6; else if (mx===g) hh = (b-r)/d+2; else hh = (r-g)/d+4; hh = (hh*60+360)%360; }
  var n;
  if (d < 0.05) n = l > 0.85 ? '白' : (l < 0.3 ? '黑' : '灰');
  else if (hh < 15 || hh >= 345) n = l > 0.7 ? '粉' : '紅';
  else if (hh < 40) n = l < 0.5 ? '棕' : '橙';
  else if (hh < 65) n = '黃';
  else if (hh < 165) n = '綠';
  else if (hh < 200) n = '青';
  else if (hh < 255) n = '藍';
  else if (hh < 300) n = '紫';
  else n = l > 0.65 ? '粉' : '紫紅';
  var pre = (d >= 0.05 && l > 0.78) ? '淡' : (l < 0.3 ? '深' : (s < 0.35 && l <= 0.78 ? '柔' : ''));
  return pre + n;
}
function showResult() {
  var R = window.__restore; window.__restore = null;
  var topDim = 'O', topVal = -1;
  ['O','C','E','A','N'].forEach(function(d){ if((qScore[d]||0)>topVal){topVal=qScore[d]||0;topDim=d;} });
  // 結合今日色彩情緒與Big5維度，從26種花磚中選出最符合的一種
  var mood;
  if (todayColorId) {
    mood = getColorMood(todayColorId);
  } else {
    // 若未選顏色，根據Big5分數分布隨機選一個mood
    var moods = ['warm','cool','deep','soft'];
    mood = moods[Math.floor(Math.random() * moods.length)];
  }
  var best = (B5ColorFlowers[topDim] && B5ColorFlowers[topDim][mood]) || B5Flowers[topDim][0];
  var extra = B5ColorExtra[topDim] && B5ColorExtra[topDim][mood];
  if (extra && extra.length) {
    var pool = [best].concat(extra);
    best = pool[Math.floor(Math.random() * pool.length)];
  }
  if (R) { best = R.best; topDim = R.topDim; }
  currentResult = best;
  currentTopDim = topDim;
  try { sessionStorage.setItem('tile_last_result', JSON.stringify({best:best, topDim:topDim, color:todayColorId})); } catch(e){}
  var f = FD[best], cfgKey = f.cfgKey, c = f.c;
  switchScreen('qs-quiz', 'qs-result');
  var _c0 = document.getElementById('qs-color'); if (_c0) _c0.classList.remove('active');
  scrollToQuiz();

  // Tile + basics
  document.getElementById('r-tile').innerHTML = tileNew(cfgKey, 220);
  document.getElementById('r-name').textContent = f.name;
  document.getElementById('r-name').style.color = c.accent;
  document.getElementById('r-latin').textContent = f.latin;
  document.getElementById('r-latin').style.color = c.center||c.frame;
  document.getElementById('r-traits').innerHTML = f.trait.split(' · ').map(function(t){
    return '<span class="r-trait" style="color:'+(c.center||c.frame)+'">'+t+'</span>';
  }).join('');

  // Big5 box
  document.getElementById('r-b5').textContent = '主導維度：'+B5Names[topDim];
  document.getElementById('r-b5-body').textContent = f.big5_body;
  document.getElementById('r-emo-colors').innerHTML = f.lc.map(function(lc){
    return '<span class="emo-dot" style="background:'+lc+'"></span>';
  }).join('') + '<span style="font-size:12px;color:var(--ink2);letter-spacing:1px;margin-left:6px;">'+f.幸運色+'</span>';

  // 花語 + 象徵
  document.getElementById('r-fl').innerHTML = f.花語.map(function(w){
    return '<span class="fl-tag" style="color:'+(c.center||c.frame)+';border-color:'+(c.center||c.frame)+'">'+w+'</span>';
  }).join('');
  document.getElementById('r-sym').textContent = f.象徵;

  // ── DYNAMIC BRIDGE (大五底色 × 今日色彩)
  var colorObj = COLOR_OPTIONS.find(function(x){return x.id===todayColorId;}) || COLOR_OPTIONS[4];
  var mood = getColorMood(colorObj.id);
  var bridgeMsg = (BRIDGE_MSG[topDim]||BRIDGE_MSG.O)[mood];
  var dbColors = document.getElementById('db-colors');
  var dbText   = document.getElementById('db-text');
  if (dbColors) {
    var _mixHex = mixColors(f.lc[0],colorObj.hex);
    var _baseName = (f.幸運色 || '').split('與')[0];
    var _rgb = function(h){h=h.replace('#','');return [0,2,4].map(function(i){return parseInt(h.substr(i,2),16);});};
    var _m = _rgb(_mixHex), _best = null, _bd = 1e9;
    COLOR_OPTIONS.forEach(function(o){ var r=_rgb(o.hex), d=Math.pow(r[0]-_m[0],2)+Math.pow(r[1]-_m[1],2)+Math.pow(r[2]-_m[2],2); if(d<_bd){_bd=d;_best=o;} });
    var _mixName = _hueName(_mixHex);
    dbColors.innerHTML =
      '<div class="db-c"><div class="db-c-swatch" style="background:'+f.lc[0]+'"></div><div class="db-c-lbl">你的底色<br>'+_baseName+'</div></div>'
      + '<div class="db-arrow">×</div>'
      + '<div class="db-c"><div class="db-c-swatch" style="background:'+colorObj.hex+'"></div><div class="db-c-lbl">今日釉色<br>'+colorObj.name+'</div></div>'
      + '<div class="db-arrow">=</div>'
      + '<div class="db-c"><div class="db-c-swatch" style="background:'+mixColors(f.lc[0],colorObj.hex)+'"></div><div class="db-c-lbl">今天的你<br>'+_mixName+'</div></div>';
  }
  if (dbText) dbText.textContent = bridgeMsg;

  // 情緒 / 歷史 / 幸運色 / 相配
  document.getElementById('r-emo').textContent = f.情緒;
  document.getElementById('r-hist').textContent = f.典故;
  document.getElementById('r-lucky').innerHTML = f.lc.map(function(lc){
    return '<span class="lucky-dot" style="background:'+lc+'"></span>';
  }).join('') + '<span style="font-size:12px;color:var(--ink2);letter-spacing:1px;">&ensp;'+f.幸運色+'</span>';
  document.getElementById('r-compat').innerHTML = f.相配.map(function(n){
    return '<span style="color:'+(c.center||c.frame)+';font-size:13px;letter-spacing:1.5px;">✦ '+n+'</span>';
  }).join('<span style="opacity:0.2;padding:0 4px;">|</span>');
  ['rt1','rt2','rt3','rt4','rt5','rt6'].forEach(function(id){
    document.getElementById(id).style.color = c.center||c.frame;
  });
  document.querySelectorAll('.sel-block-title,.sel-icon').forEach(function(el){
    el.style.color = c.center||c.frame;
  });

  // Combined banner
  var isCombined = (f.category === 'combined');
  var cb = document.getElementById('r-combined-banner');
  if (cb) {
    cb.style.display = isCombined ? 'block' : 'none';
    if (isCombined) {
      cb.style.background = 'linear-gradient(135deg,var(--rose-pale),var(--blue-pale))';
      cb.innerHTML = '<div style="font-size:9px;letter-spacing:5px;color:'+(c.center||c.frame)+';margin-bottom:8px;opacity:0.8;">你 的 專 屬 花 磚</div>'
        + '<div style="font-size:12.5px;line-height:1.9;color:var(--ink2);">你的花磚是一塊<strong>花與生命的組合磚</strong>——這是最高工藝等級的訂製磚，象徵你性格中的多元層次，難以被單一圖案所概括。</div>';
    }
  }

  // ── TODAY SEL TASK
  var taskData = (TASKS[topDim]||TASKS.O)[mood];
  var ttbSub = document.getElementById('ttb-sub');
  var ttbTask = document.getElementById('ttb-task');
  var ttbWhy  = document.getElementById('ttb-why');
  if (ttbSub)  ttbSub.textContent  = '根據你今天的【'+colorObj.name+'】× 你的底色【'+f.name+'】';
  if (ttbTask) ttbTask.textContent = '"'+taskData.task+'"';
  if (ttbWhy)  ttbWhy.textContent  = '為什麼這個任務：'+taskData.why;
  var doneBtn = document.querySelector('.ttb-done-btn');
  if (doneBtn) { doneBtn.textContent = '✓ 我完成了今天的任務'; doneBtn.classList.remove('done'); }

  // SEL sections
  renderSEL(topDim, c.center||c.frame);
}

// mix two hex colours simply for the "today" composite swatch
function mixColors(hex1, hex2) {
  function parse(h){h=h.replace('#','');return[parseInt(h.slice(0,2),16),parseInt(h.slice(2,4),16),parseInt(h.slice(4,6),16)];}
  var a=parse(hex1),b=parse(hex2);
  var r=Math.round((a[0]+b[0])/2),g=Math.round((a[1]+b[1])/2),bl=Math.round((a[2]+b[2])/2);
  return '#'+[r,g,bl].map(function(v){return v.toString(16).padStart(2,'0');}).join('');
}

function completeTask() {
  var btn = document.querySelector('.ttb-done-btn');
  if (btn) { btn.textContent = '✓ 完成了！加入花磚牆記錄你的今天'; btn.classList.add('done'); }
}

// ── WALL LOGIC
var wallRecords = JSON.parse(localStorage.getItem('tile_wall') || '[]');

function goToWall() {
  // save today's record
  var dateStr = new Date().toLocaleDateString('zh-TW',{month:'2-digit',day:'2-digit'});
  var col = COLOR_OPTIONS.find(function(c){return c.id===todayColorId;}) || COLOR_OPTIONS[4];
  var record = {date:dateStr, key:currentResult, colorHex:col.hex, colorName:col.name, ts:Date.now()};
  // avoid exact duplicate within same day
  wallRecords = wallRecords.filter(function(r){ return r.date !== dateStr; });
  wallRecords.push(record);
  if (wallRecords.length > 30) wallRecords = wallRecords.slice(-30);
  try { localStorage.setItem('tile_wall', JSON.stringify(wallRecords)); } catch(e){}
  var b=document.getElementById('wall-add-btn');
  if(b){ b.innerHTML='✓ &nbsp; 已 加 入 今 天 的 花 磚 牆'; b.disabled=true; b.style.opacity='.7'; }
  var l=document.getElementById('wall-add-link'); if(l) l.style.display='block';
}

function showWallOnly() {
  wallRecords = JSON.parse(localStorage.getItem('tile_wall') || '[]');
  renderWall();
  ['qs-color','qs-quiz','qs-result'].forEach(function(id){
    var el=document.getElementById(id); if(el) el.classList.remove('active');
  });
  var w=document.getElementById('qs-wall'); if(w) w.classList.add('active');
  scrollToQuiz();
}

function renderWall() {
  var grid = document.getElementById('wall-grid');
  var stats = document.getElementById('wall-stats');
  if (!grid) return;
  if (wallRecords.length === 0) {
    grid.innerHTML = '<div class="wall-empty">還沒有記錄。<br>完成一次測驗，加入你的第一塊磚。</div>';
    if (stats) stats.style.display = 'none';
    return;
  }
  grid.innerHTML = wallRecords.map(function(r) {
    var f = FD[r.key]||FD.lotus;
    var tileSVG = tileNew(f.cfgKey, 80);
    return '<div class="wall-brick" title="'+r.date+' · '+f.name+' · '+r.colorName+'">'
      + tileSVG
      + '<div style="display:flex;align-items:center;gap:4px;">'
      + '<div class="wall-brick-color" style="background:'+r.colorHex+'"></div>'
      + '<div class="wall-brick-date">'+r.date+'</div>'
      + '</div>'
      + '</div>';
  }).join('');
  // Stats
  if (stats) {
    stats.style.display = 'block';
    // most frequent color mood
    var moodCounts = {};
    wallRecords.forEach(function(r){
      var m = getColorMood(COLOR_OPTIONS.findIndex(function(c){return c.hex===r.colorHex;}) >= 0
        ? COLOR_OPTIONS.find(function(c){return c.hex===r.colorHex;}).id : 'blue');
      moodCounts[m] = (moodCounts[m]||0)+1;
    });
    var topMood = Object.keys(moodCounts).sort(function(a,b){return moodCounts[b]-moodCounts[a];})[0];
    var moodLabels = {warm:'溫暖活躍',cool:'沉靜清醒',deep:'深沉內省',soft:'柔和平靜'};
    stats.innerHTML = '<div class="ws-title">你 的 情 緒 統 計</div><div class="ws-row">'
      + '<div class="ws-item"><div class="ws-num">'+wallRecords.length+'</div><div class="ws-lbl">已記錄天數</div></div>'
      + '<div class="ws-item"><div class="ws-num">'+(moodLabels[topMood]||'—')+'</div><div class="ws-lbl">最常出現的情緒傾向</div></div>'
      + '<div class="ws-item"><div class="ws-num">'+(function(){var s={};wallRecords.forEach(function(r){s[r.key]=(s[r.key]||0)+1;});return Object.keys(s).length;})()+'</div><div class="ws-lbl">出現過的花磚種數</div></div>'
      + '</div>';
  }
}

function restartQuiz() {
  todayColorId = null;
  qCur = 0; qAns = []; qScore = {O:0,C:0,E:0,A:0,N:0};
  document.querySelectorAll('.cp-item').forEach(function(el){el.classList.remove('selected');});
  var info = document.getElementById('color-info'); if(info) info.style.display='none';
  var btn = document.getElementById('color-next-btn'); if(btn){btn.disabled=true;btn.style.opacity='0.4';}
  ['qs-quiz','qs-result','qs-wall'].forEach(function(id){
    var el=document.getElementById(id); if(el) el.classList.remove('active');
  });
  document.getElementById('qs-color').classList.add('active');
  scrollToQuiz();
}

// ══════════════════════════════════════════
// BUILD COLLECTION GRID
// ══════════════════════════════════════════
function buildCollection() {
  Object.keys(FD).forEach(function(k) {
    var f = FD[k];
    var cat = f.category === 'flower' ? 'flowers' : f.category === 'animal' ? 'animals' : f.category === 'combined' ? 'museum' : 'museum';
    var grid = document.getElementById('tab-' + cat);
    if (!grid) return;
    var div = document.createElement('div');
    div.className = 'tile-card';
    div.innerHTML = tileNew(f.cfgKey, 120) +
      '<div class="tc-name">' + f.name + '</div>' +
      '<div class="tc-latin">' + f.latin + '</div>' +
      '<div class="tc-tags' + (f.花語.slice(0,2).join('').length > 9 ? ' tight' : '') + '">' + f.花語.slice(0,2).map(function(w){
        return '<span class="tc-tag" style="color:'+(f.c.accent||f.c.frame)+';border-color:'+(f.c.accent||f.c.frame)+'">'+w+'</span>';
      }).join('') + '</div>';
    div.onclick = function() { openLB(k); };
    grid.appendChild(div);
  });
}

// Update tab label for museum → combined
function switchTab(name, btn) {
  document.querySelectorAll('.tab-btn').forEach(function(b){b.classList.remove('active');});
  document.querySelectorAll('.tab-content').forEach(function(c){c.classList.remove('active');});
  btn.classList.add('active');
  document.getElementById('tab-'+name).classList.add('active');
}

// ══════════════════════════════════════════
// LIGHTBOX
// ══════════════════════════════════════════
function openLB(key) {
  var f = FD[key], c = f.c;
  document.getElementById('lb-tile').innerHTML = tileNew(f.cfgKey, 180);
  document.getElementById('lb-name').textContent = f.name;
  document.getElementById('lb-name').style.color = c.accent || c.frame;
  document.getElementById('lb-latin').textContent = f.latin;
  document.getElementById('lb-fl').innerHTML = f.花語.map(function(w){
    return '<span style="color:'+(c.center||c.frame)+';border-color:'+(c.center||c.frame)+'">'+w+'</span>';
  }).join('');
  document.getElementById('lb-emo').textContent = f.情緒;
  document.getElementById('lb-colors').innerHTML = f.lc.map(function(lc){
    return '<span class="lb-dot" style="background:'+lc+'"></span>';
  }).join('') + '<span style="font-size:12px;color:var(--ink2);letter-spacing:1px;">'+f.幸運色+'</span>';
  document.getElementById('lb-sym').textContent = f.象徵;
  document.getElementById('lb-hist').textContent = f.典故;
  document.getElementById('lb-compat').innerHTML = f.相配.map(function(n){
    return '<span style="color:'+(c.center||c.frame)+';font-size:13px;letter-spacing:1.5px;">✦ '+n+'</span>';
  }).join('<span style="opacity:0.2;padding:0 6px;">|</span>');
  document.getElementById('lightbox').classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeLightbox() { document.getElementById('lightbox').classList.remove('open'); document.body.style.overflow = ''; }
function closeLBOutside(e) { if (e.target.id === 'lightbox') closeLightbox(); }

// ══════════════════════════════════════════
// BUILD BIG5 PANEL
// ══════════════════════════════════════════
var Big5Cards = [
  {trait:'開放性',en:'Openness',key:'lotus_fish',desc:'富想像力，對新體驗充滿好奇，善於感受美感與創造力。',flowers:['蓮花·錦鯉','彩蝶']},
  {trait:'盡責性',en:'Conscientiousness',key:'chrysanthemum',desc:'自律、有條理，對目標持之以恆，注重細節與品質。',flowers:['菊花','梅花']},
  {trait:'外向性',en:'Extraversion',key:'rose_crane',desc:'精力充沛，善於社交，在人群中獲得能量，表達力強。',flowers:['玫瑰·仙鶴','牡丹']},
  {trait:'親和性',en:'Agreeableness',key:'jasmine',desc:'溫柔體貼，重視和諧，對他人充滿同理心與關懷。',flowers:['茉莉花','蘭花']},
  {trait:'神經質',en:'Neuroticism',key:'plum_butterfly',desc:'情感細膩，感受力強，對環境變化高度敏感，內省深沉。',flowers:['梅花·彩蝶','紫藤']}
];
function buildB5() {
  var panel = document.getElementById('b5-panel');
  if (!panel) return;
  Big5Cards.forEach(function(b) {
    var f = FD[b.key], c = f.c;
    var div = document.createElement('div'); div.className = 'b5-cell';
    div.innerHTML = tileNew(f.cfgKey, 70) +
      '<div style="font-size:9px;letter-spacing:4px;color:'+(c.center||c.frame)+';margin:8px 0 4px;opacity:0.8;">' + b.trait + '</div>' +
      '<div style="font-size:10px;font-weight:700;letter-spacing:1px;color:var(--ink);">' + b.en + '</div>' +
      '<div style="font-size:10.5px;line-height:1.7;color:var(--ink2);margin-top:6px;opacity:0.65;">' + b.desc + '</div>' +
      '<div style="display:flex;flex-wrap:wrap;gap:3px;justify-content:center;margin-top:8px;">' +
      b.flowers.map(function(n){
        return '<span style="font-size:9px;padding:2px 6px;border:1px solid '+(c.center||c.frame)+';color:'+(c.center||c.frame)+';letter-spacing:1px;opacity:0.7;">'+n+'</span>';
      }).join('') + '</div>';
    panel.appendChild(div);
  });
}

// ══════════════════════════════════════════
// BUILD BIG5 CARD PANEL (QR page)
// ══════════════════════════════════════════
var Big5CardsQR = [
  {trait:'開放性',en:'Openness',key:'lotus_fish',desc:'富想像力，對新體驗充滿好奇。',flowers:['蓮花·錦鯉','彩蝶']},
  {trait:'盡責性',en:'Conscientiousness',key:'chrysanthemum',desc:'自律、有條理，注重細節與品質。',flowers:['菊花','梅花']},
  {trait:'外向性',en:'Extraversion',key:'rose_crane',desc:'精力充沛，善於社交，表達力強。',flowers:['玫瑰·仙鶴','牡丹']},
  {trait:'親和性',en:'Agreeableness',key:'jasmine',desc:'溫柔體貼，重視和諧與關懷。',flowers:['茉莉花','蘭花']},
  {trait:'神經質',en:'Neuroticism',key:'plum_butterfly',desc:'情感細膩，感受力強，內省深沉。',flowers:['梅花·彩蝶','紫藤']}
];
function buildBig5Cards() {
  var g = document.getElementById('big5-grid-v');
  if (!g) return;
  Big5CardsQR.forEach(function(b) {
    var f = FD[b.key], c = f.c;
    var d = document.createElement('div'); d.className = 'big5-card-v';
    d.innerHTML = '<div style="margin:0 auto 12px;">' + tileNew(f.cfgKey, 78) + '</div>' +
      '<div class="big5-trait-v" style="color:'+(c.center||c.frame)+'">' + b.trait + '</div>' +
      '<div class="big5-name-v">' + b.en + '</div>' +
      '<div class="big5-desc-v">' + b.desc + '</div>' +
      '<div class="big5-flowers-v">' + b.flowers.map(function(n){
        return '<span class="big5-flower-tag-v" style="color:'+(c.center||c.frame)+';border-color:'+(c.center||c.frame)+'">'+n+'</span>';
      }).join('') + '</div>';
    g.appendChild(d);
  });
}

// ══════════════════════════════════════════
// QR CODE BUILDER
// ══════════════════════════════════════════

// ══════════════════════════════════════════
// HERO BACKGROUND
// ══════════════════════════════════════════
function buildHero() {
  var bg = document.getElementById('hero-bg'); if (!bg) return;
  var keys = ['rose','narcissus','lotus','chrysanthemum','plum','orchid','rose_crane','lotus_fish','plum_butterfly','wisteria','crane','butterfly','osmanthus','peony','deer','sunflower','jasmine','orchid_butterfly','daisy','morningglory','orangelily','peachblossom','begonia','sakura'];
  for (var i = 0; i < 35; i++) {
    var d = document.createElement('div');
    d.innerHTML = tileNew(keys[i % keys.length], 88);
    bg.appendChild(d);
  }
  var it = document.getElementById('q-intro-tiles');
  if (it) {
    ['lotus','rose','orchid_butterfly','narcissus','plum_butterfly','rose_crane'].forEach(function(k) {
      var d = document.createElement('div');
      d.style.cssText = 'opacity:0.75;transition:opacity 0.2s,transform 0.2s;';
      d.innerHTML = tileNew(k, 52);
      d.onmouseenter = function(){d.style.opacity='1';d.style.transform='scale(1.12)';};
      d.onmouseleave = function(){d.style.opacity='0.75';d.style.transform='';};
      it.appendChild(d);
    });
  }
}

// ══════════════════════════════════════════
// INIT
// ══════════════════════════════════════════
var io = new IntersectionObserver(function(es){
  es.forEach(function(e){if(e.isIntersecting)e.target.classList.add('visible');});
},{threshold:0.1});

var currentResult = null;
var currentTopDim = null;

// ══════════════════════════════════════════
// 花磚卡牌下載（PNG 圖片 / PDF 列印檔，63 × 88 mm）
// ══════════════════════════════════════════
var SITE_URL = 'https://yizhen0820.github.io/tiles-chiayi/';
var QR_ROWS = '11111110000000100010001111111,10000010110100001010001000001,10111010101100000010101011101,10111010101101001100001011101,10111010011111001001101011101,10000010010000001000101000001,11111110101010101010101111111,00000000100100101000000000000,10000010100011100101011001110,01101001110000111011000110110,10100111001000011110100010000,00000001101000110011110001000,00001010010100010011101100001,11111101000011111111101110011,01110110011010011100001001100,10001001000000000011000000101,11001011000111110101010101100,10111100011101011111011110111,11010110001101111111111011001,10111101100000101000000000000,10011110001001000100111110111,00000000101101110111100011000,11111110010101111101101011100,10000010001100100000100010001,10111010001001101011111111010,10111010000101011110100001101,10111010011110010100001111110,10000010011100100001000111101,11111110111101011100010001100'.split(',');   // 網站網址的 QR code（29×29）

function _cardRR(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y); ctx.lineTo(x + w - r, y); ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r); ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h); ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r); ctx.quadraticCurveTo(x, y, x + r, y); ctx.closePath();
}
function _cardWrap(ctx, text, maxW) {
  var lines = [], cur = '';
  for (var i = 0; i < text.length; i++) {
    var t = cur + text[i];
    // 標點符號不要單獨掉到下一行（避免行首出現「。」「，」）
    if (ctx.measureText(t).width > maxW && cur && '，。、；：！？）」』”…—,.;:!?)'.indexOf(text[i]) < 0) { lines.push(cur); cur = text[i]; } else { cur = t; }
  }
  if (cur) lines.push(cur);
  return lines;
}
function _hexA(hex, a) {
  hex = hex.replace('#', '');
  return 'rgba(' + parseInt(hex.slice(0,2),16) + ',' + parseInt(hex.slice(2,4),16) + ',' + parseInt(hex.slice(4,6),16) + ',' + a + ')';
}
function _loadTileImg(key, small) {
  return new Promise(function(resolve) {
    var file = TILE_IMGS[key];
    if (!file) { resolve(null); return; }
    var urls = [encodeURI((small ? 'tiles/s/' : 'tiles/') + file), encodeURI('tiles/' + file), encodeURI(file)], i = 0;
    (function tryNext() {
      if (i >= urls.length) { resolve(null); return; }
      var img = new Image();
      img.onload = function() { resolve(img); };
      img.onerror = function() { i++; tryNext(); };
      img.src = urls[i];
    })();
  });
}

function _drawCard(f, cfg, topDim, colorObj, taskData, tileImg, compat, scale) {
  var W = 630, H = 880, S = scale || 2;
  var cv = document.createElement('canvas');
  cv.width = W * S; cv.height = H * S;
  var ctx = cv.getContext('2d');
  ctx.scale(S, S);
  var SERIF = '"Noto Serif TC", "Songti TC", serif';
  var fr = cfg.frame, accent = (f.c && f.c.accent) || fr, ink = '#3A3530';
  var sd = SEL_DATA[topDim] || {};
  var lx = 36, bw = W - 72, lineH = 19;

  // 先量好各區塊高度，花磚大小依剩餘空間自動調整
  ctx.font = '400 13px ' + SERIF;
  var tLines = _cardWrap(ctx, taskData.task, bw - 28);
  if (tLines.length > 3) { tLines = tLines.slice(0, 3); tLines[2] = tLines[2].slice(0, -1) + '…'; }
  var hLines = _cardWrap(ctx, f.典故 || '', bw - 28);
  if (hLines.length > 4) { hLines = hLines.slice(0, 4); hLines[3] = hLines[3].slice(0, -1) + '…'; }
  var tbh = 34 + tLines.length * lineH + 8, hbh = 34 + hLines.length * lineH + 8;
  var n = QR_ROWS.length, m = 3, q = 2, qs = (n + 2 * q) * m;
  var ty = 60, ts = Math.min(296, H - ty - (272 + tbh + hbh + qs));
  var tx = (W - ts) / 2;

  // 背景 + 雙層邊框
  ctx.fillStyle = cfg.bg; ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = _hexA(fr, 0.55); ctx.lineWidth = 2; _cardRR(ctx, 16, 16, W - 32, H - 32, 14); ctx.stroke();
  ctx.strokeStyle = _hexA(fr, 0.22); ctx.lineWidth = 1; _cardRR(ctx, 24, 24, W - 48, H - 48, 9); ctx.stroke();
  ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic';
  ctx.font = '400 12px ' + SERIF; ctx.fillStyle = _hexA(fr, 0.6);
  ctx.fillText('T A I W A N   ·   花 磚 性 格 卡 牌', W / 2, 46);

  // 花磚
  ctx.save(); ctx.shadowColor = 'rgba(44,30,15,0.22)'; ctx.shadowBlur = 16; ctx.shadowOffsetY = 4;
  if (tileImg) { ctx.drawImage(tileImg, tx, ty, ts, ts); }
  else { ctx.fillStyle = cfg.inner; ctx.fillRect(tx, ty, ts, ts); }
  ctx.restore();

  // 花名 + 學名
  var y = ty + ts + 50;
  ctx.font = '900 46px ' + SERIF; ctx.fillStyle = accent; ctx.fillText(f.name, W / 2, y);
  y += 24; ctx.font = 'italic 15px Georgia, serif'; ctx.fillStyle = _hexA(fr, 0.75); ctx.fillText(f.latin, W / 2, y);

  // 花語 tags
  y += 14; var tags = f.花語.slice(0, 4);
  ctx.font = '400 13px ' + SERIF;
  var tw = tags.map(function(t) { return ctx.measureText(t).width + 22; });
  var total = tw.reduce(function(a, b) { return a + b; }, 0) + 8 * (tags.length - 1);
  var x = (W - total) / 2;
  tags.forEach(function(t, i) {
    ctx.fillStyle = _hexA(fr, 0.1); _cardRR(ctx, x, y, tw[i], 26, 4); ctx.fill();
    ctx.strokeStyle = _hexA(fr, 0.45); ctx.lineWidth = 0.8; _cardRR(ctx, x, y, tw[i], 26, 4); ctx.stroke();
    ctx.fillStyle = accent; ctx.fillText(t, x + tw[i] / 2, y + 17);
    x += tw[i] + 8;
  });
  y += 26 + 14;

  // 底色（大五）｜今日釉色
  var ph = 78, lw = 352, rx = 400, rw = W - 36 - rx;
  ctx.fillStyle = _hexA(fr, 0.08); _cardRR(ctx, lx, y, lw, ph, 8); ctx.fill(); _cardRR(ctx, rx, y, rw, ph, 8); ctx.fill();
  ctx.textAlign = 'left';
  ctx.font = '400 11px ' + SERIF; ctx.fillStyle = _hexA(ink, 0.55);
  ctx.fillText('底 色 · 你 的 天 性', lx + 14, y + 20);
  ctx.fillText(colorObj.rep ? '代 表 釉 色' : '今 日 釉 色', rx + 14, y + 20);
  ctx.font = '700 17px ' + SERIF; ctx.fillStyle = accent;
  ctx.fillText((B5Names[topDim] || '').replace('（', ' ').replace('）', ''), lx + 14, y + 44);
  var cx2 = lx + 14, cy2 = y + 63;
  (sd.color_hex || []).forEach(function(hex, i) {
    ctx.fillStyle = hex; ctx.beginPath(); ctx.arc(cx2 + 6, cy2 - 4, 6, 0, 6.2832); ctx.fill();
    ctx.strokeStyle = 'rgba(0,0,0,0.15)'; ctx.lineWidth = 0.6; ctx.stroke();
    ctx.font = '400 13px ' + SERIF; ctx.fillStyle = _hexA(ink, 0.75);
    var nm = (sd.color_names || [])[i] || ''; ctx.fillText(nm, cx2 + 18, cy2);
    cx2 += 18 + ctx.measureText(nm).width + 16;
  });
  ctx.fillStyle = colorObj.hex; ctx.beginPath(); ctx.arc(rx + 28, y + 52, 14, 0, 6.2832); ctx.fill();
  ctx.strokeStyle = 'rgba(0,0,0,0.15)'; ctx.lineWidth = 0.6; ctx.stroke();
  ctx.font = '700 18px ' + SERIF; ctx.fillStyle = accent; ctx.fillText(colorObj.name, rx + 52, y + 58);
  y += ph + 10;

  // 今日 SEL 任務
  ctx.fillStyle = _hexA(fr, 0.12); _cardRR(ctx, lx, y, bw, tbh, 8); ctx.fill();
  ctx.font = '700 12px ' + SERIF; ctx.fillStyle = accent; ctx.fillText(colorObj.rep ? '✦  代 表 SEL 任 務' : '✦  今 日 SEL 任 務', lx + 14, y + 22);
  ctx.font = '400 13px ' + SERIF; ctx.fillStyle = ink;
  tLines.forEach(function(ln, i) { ctx.fillText(ln, lx + 14, y + 43 + i * lineH); });
  y += tbh + 10;

  // 花磚歷史典故
  ctx.fillStyle = _hexA(fr, 0.12); _cardRR(ctx, lx, y, bw, hbh, 8); ctx.fill();
  ctx.font = '700 12px ' + SERIF; ctx.fillStyle = accent; ctx.fillText('✦  花 磚 歷 史 典 故', lx + 14, y + 22);
  ctx.font = '400 13px ' + SERIF; ctx.fillStyle = ink;
  hLines.forEach(function(ln, i) { ctx.fillText(ln, lx + 14, y + 43 + i * lineH); });

  // 底部：QR（左）｜與你相配的花磚（右）
  var qy = H - 34 - qs;
  ctx.fillStyle = '#FFFFFF'; _cardRR(ctx, lx, qy, qs, qs, 5); ctx.fill();
  ctx.fillStyle = '#1C1C1C';
  for (var r = 0; r < n; r++) for (var c = 0; c < n; c++) {
    if (QR_ROWS[r][c] === '1') ctx.fillRect(lx + (q + c) * m, qy + (q + r) * m, m, m);
  }
  var x0 = lx + qs + 18;
  ctx.font = '700 12px ' + SERIF; ctx.fillStyle = accent; ctx.fillText('✦  與 你 相 配 的 花 磚', x0, qy + 12);
  var tsz = 54, colW = (W - 36 - x0) / Math.max(1, (compat || []).length);
  (compat || []).forEach(function(cm, i) {
    var cxp = x0 + i * colW, cyp = qy + 22;
    ctx.save(); ctx.shadowColor = 'rgba(44,30,15,0.2)'; ctx.shadowBlur = 6; ctx.shadowOffsetY = 2;
    if (cm.img) { ctx.drawImage(cm.img, cxp, cyp, tsz, tsz); }
    else { ctx.fillStyle = _hexA(fr, 0.15); ctx.fillRect(cxp, cyp, tsz, tsz); }
    ctx.restore();
    ctx.font = '700 16px ' + SERIF; ctx.fillStyle = accent;
    ctx.fillText(cm.name, cxp + tsz + 10, cyp + tsz / 2 + 6);
  });
  ctx.font = '400 12px ' + SERIF; ctx.fillStyle = _hexA(ink, 0.6);
  ctx.fillText('掃描 QR，找到你的花磚', x0, qy + qs - 2);
  return cv;
}

function _saveBlob(blob, name) {
  var url = URL.createObjectURL(blob);
  var ua = navigator.userAgent || '';
  var mobile = /iPhone|iPad|iPod|Android|Line\/|FBAN|FBAV|Instagram|MicroMessenger/i.test(ua) || (navigator.maxTouchPoints > 1 && /Mac/.test(ua));
  if (mobile) {
    var old = document.getElementById('save-overlay'); if (old) old.remove();
    var ov = document.createElement('div'); ov.id = 'save-overlay';
    ov.style.cssText = 'position:fixed;inset:0;z-index:9999;background:rgba(28,24,20,.88);display:flex;flex-direction:column;align-items:center;justify-content:center;padding:20px;overflow:auto;';
    ov.innerHTML = '<div style="color:#fff;font-size:15px;letter-spacing:2px;line-height:1.9;text-align:center;margin-bottom:14px;">長按下方圖片 → 選「加入照片」或「儲存圖片」</div>'
      + '<img src="' + url + '" alt="' + name + '" style="max-width:100%;max-height:68vh;box-shadow:0 8px 30px rgba(0,0,0,.5);">'
      + '<button style="margin-top:18px;padding:12px 32px;background:#9E6B7A;color:#fff;border:none;font-family:inherit;font-size:14px;letter-spacing:4px;" onclick="document.getElementById(\'save-overlay\').remove()">關 閉</button>';
    document.body.appendChild(ov);
    return;
  }
  var a = document.createElement('a');
  a.href = url; a.download = name;
  document.body.appendChild(a); a.click(); document.body.removeChild(a);
  setTimeout(function() { URL.revokeObjectURL(url); }, 2000);
}

// 主頁「領取卡牌」的 QR code：導向卡牌頁
var CARDS_QR_ROWS = '111111100100011010011101001111111,100000100000111110001000001000001,101110101101010010100100001011101,101110101101001011011010001011101,101110101111000100111001001011101,100000101010101110000010001000001,111111101010101010101010101111111,000000001001100100100100100000000,101111100110111101010000101111100,010010010100000001111111001101111,101101111110000110001110100010110,110001011011001010011100110011110,110001110110000001000011110111010,110000000000101111111101011000111,011101111000101000100100011001010,011010001101000010111101111110100,001110110001001001010000110110001,010000001101101011011011011101101,100010110100110110000110101110110,010101010111010100111101110111100,111000111010011010110011110111011,111011011110100100110001001001001,100100110101100110000100001101110,101100011111111100001101010111111,101011110100100101000001111110010,000000001000010010110011100010101,111111100010001100100101101010110,100000101110111010100111100011110,101110101100010000101010111111001,101110101100111110111111110010111,101110101111000001101000001101000,100000100000100010110100001011100,111111101111101001101000110100010'.split(',');
function buildCardsQR() {
  var container = document.getElementById('qr-container-v');
  if (!container) return;
  var n = CARDS_QR_ROWS.length, cell = 5, q = 4, size = (n + 2 * q) * cell, rects = '';
  for (var r = 0; r < n; r++) for (var c = 0; c < n; c++) {
    if (CARDS_QR_ROWS[r][c] === '1') rects += '<rect x="'+((q+c)*cell)+'" y="'+((q+r)*cell)+'" width="'+cell+'" height="'+cell+'" fill="#1C1C1C"/>';
  }
  container.innerHTML = '<svg width="'+size+'" height="'+size+'" viewBox="0 0 '+size+' '+size+'" xmlns="http://www.w3.org/2000/svg" shape-rendering="crispEdges" style="max-width:100%;height:auto;"><rect width="'+size+'" height="'+size+'" fill="#FFFFFF"/>'+rects+'</svg>';
}

function _fontsReady() {
  return (document.fonts && document.fonts.load)
    ? Promise.all([document.fonts.load('900 20px "Noto Serif TC"'), document.fonts.load('700 20px "Noto Serif TC"'), document.fonts.load('400 20px "Noto Serif TC"')]).catch(function(){})
    : Promise.resolve();
}
function _renderCard(f, cfg, topDim, colorObj, taskData, scale, small) {
  var compatKeys = (f.相配 || []).map(function(nm) {
    var hit = Object.keys(FD).filter(function(k) { return FD[k].name === nm; })[0];
    return {name: nm, key: hit};
  });
  return Promise.all([
    _loadTileImg(f.cfgKey, small), _fontsReady(),
    Promise.all(compatKeys.map(function(c) { return c.key ? _loadTileImg(FD[c.key].cfgKey, small) : Promise.resolve(null); }))
  ]).then(function(res) {
    var compat = compatKeys.map(function(c, i) { return {name: c.name, img: res[2][i]}; });
    return _drawCard(f, cfg, topDim, colorObj, taskData, res[0], compat, scale);
  });
}

// 測驗結果頁：下載「我的」卡牌
function downloadCard() {
  if (!currentResult) { alert('請先完成測驗再下載卡牌！'); return; }
  var f = FD[currentResult], cfg = TILE_CFG[f.cfgKey];
  var topDim = currentTopDim || (f.big5_dim || 'O');
  var colorObj = COLOR_OPTIONS.find(function(x){ return x.id === todayColorId; }) || COLOR_OPTIONS[4];
  var taskData = (TASKS[topDim] || TASKS.O)[getColorMood(colorObj.id)];
  _renderCard(f, cfg, topDim, colorObj, taskData, 2, false).then(function(cv) {
    cv.toBlob(function(blob) { _saveBlob(blob, '花磚卡牌_' + f.name + '.png'); }, 'image/png');
  });
}

// 圖鑑式卡牌：依「大五維度 × 顏色」格子，替每款花磚配出對應的底色、釉色與任務
function _cardInfoForKey(key) {
  var f = FD[key], dim = null, mood = null;
  Object.keys(B5ColorFlowers).forEach(function(d) {
    Object.keys(B5ColorFlowers[d]).forEach(function(m) { if (B5ColorFlowers[d][m] === key) { dim = d; mood = m; } });
  });
  Object.keys(B5ColorExtra).forEach(function(d) {
    Object.keys(B5ColorExtra[d]).forEach(function(m) { if (B5ColorExtra[d][m].indexOf(key) >= 0) { dim = d; mood = m; } });
  });
  if (!dim) { dim = f.big5_dim || 'O'; mood = 'soft'; }
  var cid = {warm: 'red', cool: 'green', deep: 'purple', soft: 'pink'}[mood];
  var colorObj = COLOR_OPTIONS.find(function(x){ return x.id === cid; }) || COLOR_OPTIONS[4];
  return {f: f, cfg: TILE_CFG[f.cfgKey], topDim: dim, colorObj: Object.assign({rep: true}, colorObj), taskData: (TASKS[dim] || TASKS.O)[mood]};
}
function downloadCardByKey(key) {
  var i = _cardInfoForKey(key);
  _renderCard(i.f, i.cfg, i.topDim, i.colorObj, i.taskData, 2, false).then(function(cv) {
    cv.toBlob(function(blob) { _saveBlob(blob, '花磚卡牌_' + i.f.name + '.png'); }, 'image/png');
  });
}
function buildCardGallery() {
  var grid = document.getElementById('cg-grid');
  if (!grid) return;
  var keys = Object.keys(FD);
  keys.forEach(function(k) {
    var cell = document.createElement('div');
    cell.className = 'cg-item';
    cell.innerHTML = '<div class="cg-thumb" id="cg-thumb-' + k + '"></div>'
      + '<div class="cg-name">' + FD[k].name + '</div>'
      + '<button class="cg-btn" onclick="downloadCardByKey(\'' + k + '\')">↓ &nbsp; 下 載</button>';
    grid.appendChild(cell);
  });
  var started = false;
  function renderAll() {
    if (started) return; started = true;
    var chain = Promise.resolve();
    keys.forEach(function(k) {
      chain = chain.then(function() {
        var i = _cardInfoForKey(k);
        return _renderCard(i.f, i.cfg, i.topDim, i.colorObj, i.taskData, 0.7, true).then(function(cv) {
          var box = document.getElementById('cg-thumb-' + k);
          if (box) box.appendChild(cv);
        });
      }).catch(function(){});
    });
  }
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function(es, ob) {
      if (es.some(function(e) { return e.isIntersecting; })) { renderAll(); ob.disconnect(); }
    }, {rootMargin: '300px'}).observe(grid);
  } else { renderAll(); }
}

// ══════════════════════════════════════════
// 小遊戲：花磚配對
// ══════════════════════════════════════════
var MG_LEVELS = [
  {n:6,  name:'入 門', cols:[4,4]},
  {n:9,  name:'初 級', cols:[6,5]},
  {n:12, name:'進 階', cols:[6,5]},
  {n:16, name:'中 級', cols:[8,6]},
  {n:20, name:'高 手', cols:[8,6]},
  {n:26, name:'大 師', cols:[8,6]}
];
var mgLv = 0, mgOpen = [], mgLock = false, mgMoves = 0, mgDone = 0, mgTimer = null, mgT0 = 0, mgStarted = false;
function mgFmt(t){ return Math.floor(t/60)+':'+('0'+(t%60)).slice(-2); }
function mgBestGet(i){ try{ return parseInt(localStorage.getItem('mg_best_'+i)||'0',10)||0; }catch(e){ return 0; } }
function mgBestSet(i,v){ try{ localStorage.setItem('mg_best_'+i,String(v)); }catch(e){} }
function mgBuildLevels(){
  var box = document.getElementById('mg-levels'); if(!box) return;
  box.innerHTML = MG_LEVELS.map(function(l,i){
    return '<button class="mg-lv" id="mg-lv-'+i+'" onclick="mgStart('+i+')">'+l.name+'<small>'+l.n+' 對 · '+(l.n*2)+' 張</small></button>';
  }).join('');
  mgStart(0);
}
function mgStart(i){
  mgLv = i; var L = MG_LEVELS[i];
  clearInterval(mgTimer); mgStarted = false; mgOpen = []; mgLock = false; mgMoves = 0; mgDone = 0;
  MG_LEVELS.forEach(function(_,k){ var b=document.getElementById('mg-lv-'+k); if(b) b.classList.toggle('on',k===i); });
  var keys = Object.keys(FD).sort(function(){return Math.random()-0.5;}).slice(0,L.n);
  var deck = keys.concat(keys).sort(function(){return Math.random()-0.5;});
  var board = document.getElementById('mg-board');
  var mobile = window.innerWidth < 560;
  board.style.setProperty('--cols', L.cols[mobile?1:0]);
  board.style.setProperty('--bw', (L.cols[0]*118)+'px');
  board.innerHTML = '';
  deck.forEach(function(k){
    var d = document.createElement('div'); d.className = 'mg-card'; d.setAttribute('data-k',k);
    d.innerHTML = '<div class="mg-in"><div class="mg-back">❀</div><div class="mg-face">'+tileNew(FD[k].cfgKey,120)+'</div></div>';
    d.onclick = function(){ mgFlip(d); };
    board.appendChild(d);
  });
  document.getElementById('mg-win').classList.remove('show');
  document.getElementById('mg-msg').textContent = '點任一張卡牌開始';
  mgUpdate();
}
function mgUpdate(){
  var L = MG_LEVELS[mgLv], b = mgBestGet(mgLv);
  document.getElementById('mg-moves').textContent = mgMoves;
  document.getElementById('mg-pairs').textContent = mgDone+'/'+L.n;
  document.getElementById('mg-best').textContent = b ? b+' 步' : '—';
  if (!mgStarted) document.getElementById('mg-time').textContent = '0:00';
}
function mgFlip(c){
  if (mgLock || c.classList.contains('open') || c.classList.contains('done')) return;
  if (!mgStarted) {
    mgStarted = true; mgT0 = Date.now();
    mgTimer = setInterval(function(){ document.getElementById('mg-time').textContent = mgFmt(Math.floor((Date.now()-mgT0)/1000)); }, 500);
  }
  c.classList.add('open'); mgOpen.push(c);
  if (mgOpen.length < 2) return;
  mgMoves++; mgLock = true;
  var a = mgOpen[0], b = mgOpen[1], k = a.getAttribute('data-k');
  if (k === b.getAttribute('data-k')) {
    setTimeout(function(){
      a.classList.add('done'); b.classList.add('done'); a.classList.remove('open'); b.classList.remove('open');
      mgOpen = []; mgLock = false; mgDone++;
      document.getElementById('mg-msg').textContent = '配對成功：' + FD[k].name + ' · ' + FD[k].花語[0];
      mgUpdate();
      if (mgDone === MG_LEVELS[mgLv].n) mgWin();
    }, 450);
  } else {
    document.getElementById('mg-msg').textContent = '不一樣，再試試看';
    setTimeout(function(){
      a.classList.remove('open'); b.classList.remove('open'); mgOpen = []; mgLock = false;
    }, 850);
    mgUpdate();
  }
}
function mgWin(){
  clearInterval(mgTimer);
  var sec = Math.floor((Date.now()-mgT0)/1000), best = mgBestGet(mgLv), L = MG_LEVELS[mgLv];
  var txt = '「' + L.name.replace(/ /g,'') + '」關卡完成！共 ' + mgMoves + ' 步、' + mgFmt(sec) + '。';
  if (!best || mgMoves < best) { mgBestSet(mgLv, mgMoves); txt += '<br>刷新個人最佳紀錄 ✦'; }
  document.getElementById('mg-win-text').innerHTML = txt;
  document.getElementById('mg-next').style.display = mgLv < MG_LEVELS.length-1 ? '' : 'none';
  document.getElementById('mg-win').classList.add('show');
  document.getElementById('mg-msg').textContent = '';
  mgUpdate();
}
function mgNext(){ if (mgLv < MG_LEVELS.length-1) mgStart(mgLv+1); }

// ══════════════════════════════════════════
// 圖鑑：搜尋與花語篩選
// ══════════════════════════════════════════
function buildCollSearch() {
  var inp = document.getElementById('cs-input'); if (!inp) return;
  var cand = ['熱情','溫柔','美麗','長壽','自由','思念','吉祥','祝福','愛情','高雅','純潔','堅強','幸福','富貴'];
  var box = document.getElementById('cs-chips'), pick = [];
  cand.forEach(function(w){
    var n = Object.keys(FD).filter(function(k){ var f = FD[k]; return (f.name + f.花語.join('') + (f.情緒||'') + (f.象徵||'') + (f.幸運色||'')).indexOf(w) >= 0; }).length;
    if (n >= 2 && pick.length < 9) pick.push(w);
  });
  box.innerHTML = pick.map(function(w){ return '<button class="cs-chip" onclick="csPick(\'' + w + '\')">' + w + '</button>'; }).join('');
  Object.keys(FD).forEach(function(k){});
  document.querySelectorAll('.tile-card').forEach(function(el){
    var nm = el.querySelector('.tc-name'); if (!nm) return;
    var key = Object.keys(FD).filter(function(k){ return FD[k].name === nm.textContent; })[0];
    if (key) el.setAttribute('data-k', key);
  });
  inp.addEventListener('input', csRun);
}
function csPick(w) { var i = document.getElementById('cs-input'); i.value = (i.value === w ? '' : w); csRun(); }
var CS_CARDS = [];
function csRun() {
  var q = document.getElementById('cs-input').value.replace(/\s+/g,'').toLowerCase();
  var wrap = document.getElementById('coll-wrap'), res = document.getElementById('cs-results'), n = 0;
  document.querySelectorAll('.cs-chip').forEach(function(c){ c.classList.toggle('on', q && c.textContent === q); });
  if (!CS_CARDS.length) document.querySelectorAll('.tile-card').forEach(function(el){
    el.setAttribute('data-home', el.parentNode.id); CS_CARDS.push(el);
  });
  wrap.classList.toggle('coll-search-on', !!q);
  res.innerHTML = '';
  var titles = {'tab-flowers':'花 卉 磚','tab-animals':'動 物 磚','tab-museum':'組 合 磚 ｜ 花 ＋ 動 物'}, last = '';
  CS_CARDS.forEach(function(el){
    var f = FD[el.getAttribute('data-k')], home = el.getAttribute('data-home');
    if (!f) return;
    var hay = (f.name + f.latin + f.花語.join('') + (f.情緒||'') + (f.象徵||'') + (f.幸運色||'')).replace(/\s+/g,'').toLowerCase();
    var hit = q && hay.indexOf(q) >= 0;
    if (hit) {
      if (home !== last) { var h = document.createElement('div'); h.className = 'cs-group'; h.textContent = titles[home] || ''; res.appendChild(h); last = home; }
      res.appendChild(el); n++;
    } else if (el.parentNode !== document.getElementById(home)) {
      document.getElementById(home).appendChild(el);
    }
  });
  // 還原時維持原本順序
  if (!q) CS_CARDS.forEach(function(el){ document.getElementById(el.getAttribute('data-home')).appendChild(el); });
  var msg = document.getElementById('cs-msg');
  msg.textContent = !q ? '' : (n ? '找到 ' + n + ' 款花磚' : '找不到符合的花磚，換個關鍵字試試');
}

// ══════════════════════════════════════════
// 測驗結果：下載分享圖（9:16 限動尺寸）
// ══════════════════════════════════════════
var SHARE_QR = '111111100110110101010111001111111,100000101010001110111101101000001,101110100011011101101000001011101,101110100110111011100011001011101,101110101110101010101101001011101,100000100110111111110011101000001,111111101010101010101010101111111,000000000110010101010101100000000,101010100110010011001110100010010,110100010011010001001010111100001,110110111110101000100110101100111,111000000011111011101101000010000,011001110110001110101111011001011,111010001001001110110100101001001,100010110011010110101010010111011,011111001001011011011101001111010,001111110001010111011110111000000,101001010010010010101010101100011,001001110101110001001100100000111,000010011111011100001100000110010,011001101101010100011101011001010,001110011110111101001000111000111,101010111010011000000010000011111,011011010101101101111100100110001,101011110010100011011111111110001,000000001110000011000010100011011,111111100101000010101011101010111,100000100001101011110100100010000,101110101110000110101100111111000,101110100001001111101110000011001,101110101011110111101110000011001,100000100000001011011101111010010,111111101100011111100110111010011';
function downloadShare() {
  if (!currentResult) return;
  var f = FD[currentResult], topDim = currentTopDim || f.big5_dim || 'O';
  var colorObj = COLOR_OPTIONS.find(function(x){ return x.id === todayColorId; }) || COLOR_OPTIONS[4];
  Promise.all([_loadTileImg(f.cfgKey, false), _fontsReady()]).then(function(r) {
    var img = r[0], W = 1080, H = 1920, cv = document.createElement('canvas');
    cv.width = W; cv.height = H; var ctx = cv.getContext('2d');
    var SERIF = '"Noto Serif TC", "Songti TC", serif', acc = f.c.accent || f.c.frame || '#8A4A60', fr = f.c.frame || acc;
    ctx.fillStyle = '#F3EEE5'; ctx.fillRect(0, 0, W, H);
    var g = ctx.createLinearGradient(0, 0, 0, H * 0.55); g.addColorStop(0, _hexA(f.c.inner_bg || fr, 0.55)); g.addColorStop(1, _hexA(f.c.inner_bg || fr, 0));
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = _hexA(fr, 0.6); ctx.lineWidth = 3; ctx.strokeRect(40, 40, W - 80, H - 80);
    ctx.strokeStyle = _hexA(fr, 0.25); ctx.lineWidth = 1.5; ctx.strokeRect(56, 56, W - 112, H - 112);
    ctx.textAlign = 'center';
    ctx.font = 'italic 700 34px "Playfair Display", serif'; ctx.fillStyle = _hexA(fr, 0.85);
    ctx.fillText('Taiwan Tiles', W/2, 140);
    ctx.font = '400 26px ' + SERIF; ctx.fillStyle = _hexA('#3C3530', 0.55);
    ctx.fillText('今 天 的 我 ， 是 哪 一 塊 花 磚 ？', W/2, 196);
    var ts = 640, tx = (W - ts)/2, ty = 260;
    ctx.save(); ctx.shadowColor = 'rgba(44,30,15,0.28)'; ctx.shadowBlur = 40; ctx.shadowOffsetY = 18;
    ctx.fillStyle = '#fff'; ctx.fillRect(tx, ty, ts, ts); ctx.restore();
    if (img) { var s = Math.min(img.width, img.height), sx = (img.width - s)/2, sy = (img.height - s)/2; ctx.drawImage(img, sx, sy, s, s, tx, ty, ts, ts); }
    ctx.fillStyle = '#3C3530'; ctx.font = '900 112px ' + SERIF;
    ctx.fillText(f.name, W/2, ty + ts + 150);
    ctx.font = 'italic 400 36px "Playfair Display", serif'; ctx.fillStyle = acc;
    ctx.fillText(f.latin, W/2, ty + ts + 208);
    var tags = f.花語.slice(0, 4), y = ty + ts + 290;
    ctx.font = '700 32px ' + SERIF;
    var wds = tags.map(function(t){ return ctx.measureText(t).width + 56; });
    var rows = [[], []], rw = [0, 0], ri = 0;
    tags.forEach(function(t, i){ if (rw[ri] + wds[i] + 18 > W - 220 && ri === 0) ri = 1; rows[ri].push(i); rw[ri] += wds[i] + 18; });
    rows.forEach(function(row, ri2){
      var total = row.reduce(function(a, i){ return a + wds[i] + 18; }, -18), x = (W - total)/2;
      row.forEach(function(i){
        ctx.fillStyle = _hexA(acc, 0.1); _cardRR(ctx, x, y - 38 + ri2*74, wds[i], 56, 28); ctx.fill();
        ctx.strokeStyle = _hexA(acc, 0.5); ctx.lineWidth = 2; ctx.stroke();
        ctx.fillStyle = acc; ctx.fillText(tags[i], x + wds[i]/2, y + ri2*74); x += wds[i] + 18;
      });
    });
    var iy = y + 150;
    ctx.fillStyle = _hexA('#3C3530', 0.55); ctx.font = '400 28px ' + SERIF;
    ctx.fillText('底 色 ｜ ' + (B5Names[topDim] || '').replace('（', ' ').replace('）', ''), W/2, iy);
    ctx.fillStyle = colorObj.hex; ctx.beginPath(); ctx.arc(W/2 - 100, iy + 62, 22, 0, Math.PI*2); ctx.fill();
    ctx.fillStyle = '#3C3530'; ctx.textAlign = 'left'; ctx.font = '700 34px ' + SERIF;
    ctx.fillText('今日釉色  ' + colorObj.name, W/2 - 62, iy + 74);
    ctx.textAlign = 'center';
    // QR + 邀請
    var n = SHARE_QR.split(',').length, rowsQ = SHARE_QR.split(','), cell = 7, qs = (n + 4) * cell, qx = W/2 - qs/2, qy = H - 470;
    ctx.fillStyle = '#fff'; ctx.fillRect(qx, qy, qs, qs); ctx.fillStyle = '#2c2418';
    for (var a = 0; a < n; a++) for (var b = 0; b < n; b++) if (rowsQ[a][b] === '1') ctx.fillRect(qx + (b+2)*cell, qy + (a+2)*cell, cell, cell);
    ctx.fillStyle = acc; ctx.font = '700 30px ' + SERIF; ctx.fillText('掃 描 ， 測 測 你 是 哪 一 塊 花 磚', W/2, qy + qs + 56);
    ctx.fillStyle = _hexA('#3C3530', 0.5); ctx.font = '400 22px ' + SERIF; ctx.fillText('台灣花磚 · Taiwan Tile', W/2, qy + qs + 100);
    cv.toBlob(function(blob){ _saveBlob(blob, '花磚分享圖_' + f.name + '.png'); }, 'image/png');
  });
}

// ══════════════════════════════════════════
// 小遊戲：花語猜猜
// ══════════════════════════════════════════
function gmTab(w) {
  document.getElementById('gm-flip').style.display = w === 'flip' ? '' : 'none';
  document.getElementById('gm-quiz').style.display = w === 'quiz' ? '' : 'none';
  document.getElementById('gt-flip').classList.toggle('on', w === 'flip');
  document.getElementById('gt-quiz').classList.toggle('on', w === 'quiz');
  if (w === 'quiz' && !QZG.list.length) qzStart();
}
var QZG = {i:0, score:0, streak:0, list:[], lock:false};
function _shuf(a) { return a.slice().sort(function(){ return Math.random() - 0.5; }); }
function qzStart() {
  QZG.list = _shuf(Object.keys(FD)).slice(0, 10); QZG.i = 0; QZG.score = 0; QZG.streak = 0;
  document.getElementById('qz-win').classList.remove('show');
  document.getElementById('qz-box').style.display = '';
  qzRender();
}
function qzStat() {
  document.getElementById('qz-n').textContent = Math.min(QZG.i + 1, 10) + '/10';
  document.getElementById('qz-s').textContent = QZG.score;
  document.getElementById('qz-st').textContent = QZG.streak;
}
function qzRender() {
  QZG.lock = false; qzStat();
  var k = QZG.list[QZG.i], f = FD[k], box = document.getElementById('qz-box'), others = Object.keys(FD).filter(function(x){ return x !== k; });
  var h;
  if (QZG.i % 2 === 0) {
    var right = f.花語[Math.floor(Math.random() * f.花語.length)], pool = [];
    _shuf(others).forEach(function(o){ FD[o].花語.forEach(function(w){ if (f.花語.indexOf(w) < 0 && pool.indexOf(w) < 0) pool.push(w); }); });
    var opts = _shuf([right].concat(_shuf(pool).slice(0, 3)));
    h = '<div class="qz-tile">' + tileNew(f.cfgKey, 150) + '</div><div class="qz-q">這塊花磚的花語是？</div><div class="qz-opts">' +
      opts.map(function(w){ return '<button class="qz-opt" data-ok="' + (w === right ? 1 : 0) + '" onclick="qzAns(this)">' + w + '</button>'; }).join('') + '</div>';
  } else {
    var word = f.花語[Math.floor(Math.random() * f.花語.length)];
    var wrong = _shuf(others.filter(function(o){ return FD[o].花語.indexOf(word) < 0; })).slice(0, 3);
    var ks = _shuf([k].concat(wrong));
    h = '<div class="qz-q" style="margin-top:6px;">哪一塊花磚的花語是「' + word + '」？</div><div class="qz-opts tiles">' +
      ks.map(function(o){ return '<button class="qz-opt qz-t" data-ok="' + (o === k ? 1 : 0) + '" onclick="qzAns(this)">' + tileNew(FD[o].cfgKey, 120) + '<span>' + FD[o].name + '</span></button>'; }).join('') + '</div>';
  }
  box.innerHTML = h + '<div class="qz-fb" id="qz-fb"></div>';
}
function qzAns(btn) {
  if (QZG.lock) return; QZG.lock = true;
  var ok = btn.getAttribute('data-ok') === '1', f = FD[QZG.list[QZG.i]];
  document.querySelectorAll('.qz-opt').forEach(function(b){ b.classList.add(b.getAttribute('data-ok') === '1' ? 'right' : (b === btn ? 'wrong' : 'dim')); });
  if (ok) { QZG.score++; QZG.streak++; } else { QZG.streak = 0; }
  qzStat();
  var last = QZG.i === 9;
  document.getElementById('qz-fb').innerHTML = '<div class="qz-res ' + (ok ? 'ok' : 'no') + '">' + (ok ? '答對了 ✦' : '再接再厲') + '</div>' +
    '<div class="qz-exp"><b>' + f.name + '</b>　' + f.花語.join('、') + '<br>' + (f.象徵 || '').split('。')[0] + '。</div>' +
    '<button class="qz-next" onclick="qzNext()">' + (last ? '看結果' : '下一題 →') + '</button>';
}
function qzNext() { QZG.i++; if (QZG.i >= 10) qzEnd(); else qzRender(); }
function qzEnd() {
  var sc = QZG.score, t = sc >= 9 ? '花磚達人' : sc >= 6 ? '花磚玩家' : '花磚新手', best = 0;
  try { best = parseInt(localStorage.getItem('qz_best') || '0', 10) || 0; if (sc > best) { localStorage.setItem('qz_best', String(sc)); best = sc; } } catch (e) {}
  document.getElementById('qz-box').style.display = 'none';
  document.getElementById('qz-win-text').innerHTML = '答對 ' + sc + ' / 10　獲得稱號「' + t + '」' + (best ? '<br>個人最佳：' + best + ' / 10' : '');
  document.getElementById('qz-win').classList.add('show');
  document.getElementById('qz-n').textContent = '10/10';
}

// ══════════════════════════════════════════
// 首頁入口卡片
// ══════════════════════════════════════════
function buildHomeEntries() {
  document.querySelectorAll('[data-tile]').forEach(function(el){ el.innerHTML = tileNew(el.getAttribute('data-tile'), 96); });
}

function _safe(fn){ try{ fn(); }catch(e){ if(window.console) console.error(e); } }
_safe(buildCollection); _safe(buildB5); _safe(buildHero); _safe(buildBig5Cards); _safe(buildCardsQR); _safe(buildCardGallery); _safe(buildCollSearch); _safe(buildHomeEntries);
if (document.getElementById('mg-levels')) { _safe(mgBuildLevels); }
if (document.getElementById('wall-grid')) { _safe(renderWall); }
(function buildFlowTiles(){
  ['plum','rose_crane','lotus_fish'].forEach(function(k, i){
    var el = document.getElementById('cfs-tile-' + (i+1));
    if (el) el.innerHTML = tileNew(k, 80);
  });
})();
document.querySelectorAll('.fade-in,.tl-item').forEach(function(el){io.observe(el);});


/* 手機選單 */
document.addEventListener('DOMContentLoaded',function(){
  var t=document.querySelector('.nav-toggle'), n=document.querySelector('nav');
  if(t&&n){ t.addEventListener('click',function(){ var o=n.classList.toggle('open'); t.setAttribute('aria-expanded',o?'true':'false'); t.querySelector('span').textContent=o?'✕':'☰'; }); }
});

/* 從花磚牆回到剛才的結果 */
document.addEventListener('DOMContentLoaded',function(){
  var raw=null; try{ raw=sessionStorage.getItem('tile_last_result'); }catch(e){}
  if(location.hash==='#result' && raw && document.getElementById('qs-result')){
    try{ var r=JSON.parse(raw); todayColorId=r.color; window.__restore=r; showResult();
      var b=document.getElementById('wall-add-btn'); if(b){ b.innerHTML='✓ &nbsp; 已 加 入 今 天 的 花 磚 牆'; b.disabled=true; b.style.opacity='.7'; }
      var l=document.getElementById('wall-add-link'); if(l) l.style.display='block';
    }catch(e){}
  }
  var back=document.getElementById('back-to-result');
  if(back && raw) back.style.display='block';
});
