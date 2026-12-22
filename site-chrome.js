/* GeoProof shared site chrome — favicon, top nav under the Knovay strip, footer, per-visual prev/next,
   shared favorites, and a dark-mode toggle. Include once per page with:
   <script defer src="site-chrome.js"></script>. Overlays via fixed positioning. */
(function(){
  if(window.__gpChrome) return; window.__gpChrome=true;
  var EMBED = /[?&]embed(?:=|&|$)/.test(location.search) || (function(){ try{ return window.top!==window.self; }catch(e){ return true; } })();
  if(EMBED){ try{ document.documentElement.classList.add('gp-embed'); }catch(e){} }
  var ORDER=[["AnglesAroundPoint-Visual.html", "Angles Around a Point"], ["CompSuppAngles-Visual.html", "Complementary & Supplementary"], ["VerticalAngles-Visual.html", "Vertical Angles"], ["ParallelTransversal-Visual.html", "Parallel Lines & Transversal"], ["TriangleAngleSum-Visual.html", "Triangle Angle Sum"], ["ExteriorAngle-Visual.html", "Exterior Angle Theorem"], ["TriangleInequality-Visual.html", "Triangle Inequality"], ["Isosceles-Visual.html", "Isosceles Triangle"], ["PerpBisector-Visual.html", "Perpendicular Bisector"], ["AngleBisectorLocus-Visual.html", "Angle Bisector (Locus)"], ["DistanceMidpoint-Visual.html", "Distance & Midpoint"], ["Midsegment-Visual.html", "Triangle Midsegment"], ["PolygonAngleSum-Visual.html", "Angle Sum of Polygons"], ["PolygonExteriorAngleSum-Visual.html", "Sum of Exterior Angles"], ["TangentRadius-Visual.html", "Tangent ⟂ Radius"], ["GeoProof-Visual.html", "Pythagorean Theorem"], ["Reflection-Visual.html", "Reflection"], ["Rotation-Visual.html", "Rotation"], ["Translation-Visual.html", "Translation"], ["Dilation-Visual.html", "Dilation (Scaling)"], ["ArcSector-Visual.html", "Arc Length & Sector Area"], ["LawOfCosines-Visual.html", "Law of Cosines"], ["InscribedAngle-Visual.html", "Inscribed Angle Theorem"], ["AngleBisector-Visual.html", "Angle Bisector Theorem"], ["BasicProportionality-Visual.html", "Basic Proportionality"], ["AASimilarity-Visual.html", "AA Similarity"], ["SASSimilarity-Visual.html", "SAS Similarity"], ["CentroidMedians-Visual.html", "Centroid & the 2:1 Median"], ["Incircle-Visual.html", "Incenter & Incircle"], ["Circumcircle-Visual.html", "Circumcenter & Circumcircle"], ["Orthocenter-Visual.html", "Orthocenter"], ["Heron-Visual.html", "Heron's Formula"], ["Shoelace-Visual.html", "Shoelace Formula"], ["RegularPolygonArea-Visual.html", "Regular Polygon Area"], ["TriangleAreaSine-Visual.html", "Triangle Area (sine)"], ["AreaInradius-Visual.html", "Area = r·s"], ["EqualTangents-Visual.html", "Equal Tangents"], ["ChordBisector-Visual.html", "Chord & Center"], ["EqualChords-Visual.html", "Equal Chords"], ["TangentChordAngle-Visual.html", "Tangent–Chord Angle"], ["CyclicQuadrilateral-Visual.html", "Cyclic Quadrilateral"], ["PowerOfAPoint-Visual.html", "Power of a Point"], ["IntersectingChordsAngle-Visual.html", "Intersecting Chords Angle"], ["SecantsAngle-Visual.html", "Intersecting Secants Angle"], ["TangentTangentAngle-Visual.html", "Tangent–Tangent Angle"], ["Viviani-Visual.html", "Viviani's Theorem"], ["BritishFlag-Visual.html", "British Flag Theorem"], ["TrapezoidMidsegment-Visual.html", "Trapezoid Midsegment"], ["ParallelogramDiagonals-Visual.html", "Diagonals Bisect"], ["RhombusDiagonals-Visual.html", "Rhombus Diagonals"], ["ParallelogramLaw-Visual.html", "Parallelogram Law"], ["Varignon-Visual.html", "Varignon's Theorem"], ["GeometricMean-Visual.html", "Geometric Mean"], ["RightMedian-Visual.html", "Median to Hypotenuse"], ["StarAngleSum-Visual.html", "Star Angle Sum"], ["LawOfSinesCircumradius-Visual.html", "Sine Rule & 2R"], ["AreaCircumradius-Visual.html", "Area = abc/4R"], ["TwoReflections-Visual.html", "Two Reflections"], ["GlideReflection-Visual.html", "Glide Reflection"], ["Ptolemy-Visual.html", "Ptolemy's Theorem"], ["Ceva-Visual.html", "Ceva's Theorem"], ["Menelaus-Visual.html", "Menelaus' Theorem"], ["Stewart-Visual.html", "Stewart's Theorem"], ["NinePointCircle-Visual.html", "Nine-Point Circle"], ["EulerLine-Visual.html", "Euler Line"], ["SimsonLine-Visual.html", "Simson Line"], ["Napoleon-Visual.html", "Napoleon's Theorem"], ["Morley-Visual.html", "Morley's Trisector"], ["Pitot-Visual.html", "Pitot's Theorem"], ["Brahmagupta-Visual.html", "Brahmagupta's Formula"], ["CarnotTheorem-Visual.html", "Carnot's Theorem"], ["EulerInequality-Visual.html", "Euler's Inequality"], ["Picks-Visual.html", "Pick's Theorem"], ["SpaceDiagonal-Visual.html", "Space Diagonal of a Box"], ["EulerPolyhedra-Visual.html", "Euler's Polyhedron Formula"], ["PlatonicSolids-Visual.html", "The Platonic Solids"], ["ArchimedesRatio-Visual.html", "Archimedes' Cone, Sphere & Cylinder"]];

  // ---- related-explorers data (shape/topic categories per visual) ----
  var CAT={
    'GeoProof-Visual.html':['triangle'],'InscribedAngle-Visual.html':['circle','angle'],
    'LawOfCosines-Visual.html':['triangle'],'PolygonAngleSum-Visual.html':['polygon','angle'],
    'PolygonExteriorAngleSum-Visual.html':['polygon','angle'],'TriangleInequality-Visual.html':['triangle'],
    'AngleBisector-Visual.html':['triangle','angle'],'BritishFlag-Visual.html':['quadrilateral'],
    'Viviani-Visual.html':['triangle'],'PowerOfAPoint-Visual.html':['circle'],
    'Ptolemy-Visual.html':['quadrilateral','circle'],'Ceva-Visual.html':['triangle'],
    'NinePointCircle-Visual.html':['triangle','circle'],'Varignon-Visual.html':['quadrilateral'],
    'Menelaus-Visual.html':['triangle'],'TangentChordAngle-Visual.html':['circle','angle'],
    'SecantsAngle-Visual.html':['circle','angle'],'CentroidMedians-Visual.html':['triangle'],
    'BasicProportionality-Visual.html':['triangle'],'Napoleon-Visual.html':['triangle'],
    'Morley-Visual.html':['triangle','angle'],'Pitot-Visual.html':['quadrilateral','circle'],
    'EulerLine-Visual.html':['triangle'],'SimsonLine-Visual.html':['triangle','circle'],
    'Brahmagupta-Visual.html':['quadrilateral','circle'],'Heron-Visual.html':['triangle'],
    'Incircle-Visual.html':['triangle','circle'],'Circumcircle-Visual.html':['triangle','circle'],
    'Orthocenter-Visual.html':['triangle'],'Midsegment-Visual.html':['triangle'],
    'ExteriorAngle-Visual.html':['triangle','angle'],'ParallelTransversal-Visual.html':['angle'],
    'TriangleAngleSum-Visual.html':['triangle','angle'],'VerticalAngles-Visual.html':['angle'],
    'Isosceles-Visual.html':['triangle','angle'],'PerpBisector-Visual.html':['triangle'],
    'AngleBisectorLocus-Visual.html':['angle'],'CompSuppAngles-Visual.html':['angle'],
    'TangentRadius-Visual.html':['circle','angle'],'EqualTangents-Visual.html':['circle'],
    'AnglesAroundPoint-Visual.html':['angle'],'DistanceMidpoint-Visual.html':['triangle'],
    'Reflection-Visual.html':['transformation'],'Rotation-Visual.html':['transformation'],
    'Translation-Visual.html':['transformation'],'Dilation-Visual.html':['transformation'],
    'ArcSector-Visual.html':['circle'],'Shoelace-Visual.html':['polygon'],
    'RegularPolygonArea-Visual.html':['polygon'],'AASimilarity-Visual.html':['triangle'],
    'CyclicQuadrilateral-Visual.html':['quadrilateral','circle','angle'],'Stewart-Visual.html':['triangle'],
    'GeometricMean-Visual.html':['triangle'],'IntersectingChordsAngle-Visual.html':['circle','angle'],
    'ParallelogramLaw-Visual.html':['quadrilateral'],'Picks-Visual.html':['polygon'],
    'TriangleAreaSine-Visual.html':['triangle'],'AreaInradius-Visual.html':['triangle','circle'],
    'ChordBisector-Visual.html':['circle'],'StarAngleSum-Visual.html':['polygon','angle'],
    'TrapezoidMidsegment-Visual.html':['quadrilateral'],'ParallelogramDiagonals-Visual.html':['quadrilateral'],
    'LawOfSinesCircumradius-Visual.html':['triangle','circle'],'RhombusDiagonals-Visual.html':['quadrilateral'],
    'EqualChords-Visual.html':['circle'],'TwoReflections-Visual.html':['transformation'],
    'AreaCircumradius-Visual.html':['triangle','circle'],'RightMedian-Visual.html':['triangle'],
    'GlideReflection-Visual.html':['transformation'],'SASSimilarity-Visual.html':['triangle'],
    'TangentTangentAngle-Visual.html':['circle','angle'],'CarnotTheorem-Visual.html':['triangle','circle'],
    'EulerInequality-Visual.html':['triangle','circle'],
    'SpaceDiagonal-Visual.html':['solid'],'EulerPolyhedra-Visual.html':['solid'],'PlatonicSolids-Visual.html':['solid'],'ArchimedesRatio-Visual.html':['solid']
  };
  var TITLE={}, OIDX={};
  ORDER.forEach(function(e,i){ TITLE[e[0]]=e[1]; OIDX[e[0]]=i; });
  function titleOf(f){ return TITLE[f]||f; }
  function relatedFor(file){
    var cats=CAT[file]||[]; if(!cats.length) return [];
    var oi=(file in OIDX)?OIDX[file]:0, scored=[];
    for(var f in CAT){ if(f===file) continue;
      var c=CAT[f], inter=0;
      for(var i=0;i<cats.length;i++){ if(c.indexOf(cats[i])>=0) inter++; }
      if(inter<=0) continue;
      var jac=inter/(cats.length+c.length-inter);
      scored.push({f:f,jac:jac,d:Math.abs(((f in OIDX)?OIDX[f]:0)-oi)});
    }
    scored.sort(function(a,b){ if(Math.abs(b.jac-a.jac)>1e-9) return b.jac-a.jac; return a.d-b.d; });
    return scored.slice(0,4).map(function(x){ return x.f; });
  }

  // ---- theme (set ASAP to limit flash) ----
  var TK='gp:theme';
  function sysDark(){ return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches; }
  // knovay.com/settings/ keeps one look for every Knovay site in the kv_look cookie ("<device|light|dark>-<size>");
  // it wins over this lab's own choice, and the Dark/Light button here changes it for every site.
  function lookCookie(){ try{ var m=document.cookie.match(/(?:^|;\s*)kv_look=([^;]*)/); return m?decodeURIComponent(m[1]).split('-'):[]; }catch(e){ return []; } }
  function curTheme(){ var c=lookCookie()[0]; if(c==='dark'||c==='light') return c; if(c==='device') return sysDark()?'dark':'light';
    try{var t=localStorage.getItem(TK); if(t==='dark'||t==='light') return t;}catch(e){} return 'light'; }
  function saveLook(t){ try{ localStorage.setItem(TK,t); }catch(e){} try{ var z=lookCookie()[1]||'100'; document.cookie='kv_look='+t+'-'+z+'; Domain=knovay.com; Path=/; Max-Age=31536000; SameSite=Lax; Secure'; }catch(e){} }
  function applyTheme(t){ document.documentElement.setAttribute('data-theme',t); }
  applyTheme(curTheme());
  function themeIco(t){ return t==='dark'?'☀':'☾'; }
  function themeTxt(t){ return t==='dark'?'Light':'Dark'; }
  function paintTheme(b,t){ b.innerHTML='<span class="gp-th-i" aria-hidden="true">'+themeIco(t)+'</span><span class="gp-th-t">'+themeTxt(t)+'</span>'; b.setAttribute('aria-label','Switch to '+themeTxt(t).toLowerCase()+' mode'); }

  // ---- favicons ----
  if(!document.querySelector('link[rel~="icon"]')){
    var i1=document.createElement('link'); i1.rel='icon'; i1.type='image/svg+xml'; i1.href='favicon.svg'; document.head.appendChild(i1);
    var i2=document.createElement('link'); i2.rel='alternate icon'; i2.href='favicon.ico'; i2.setAttribute('sizes','any'); document.head.appendChild(i2);
  }

  // ---- favorites ----
  var FK='gp:favorites';
  function favGet(){try{return JSON.parse(localStorage.getItem(FK))||[];}catch(e){return [];}}
  function favHas(f){return favGet().indexOf(f)>=0;}
  function favToggle(f){var a=favGet(),i=a.indexOf(f);if(i>=0)a.splice(i,1);else a.push(f);try{localStorage.setItem(FK,JSON.stringify(a));}catch(e){}try{window.dispatchEvent(new CustomEvent('gp:favchange'));}catch(e){}return i<0;}
  window.gpFav={get:favGet,has:favHas,toggle:favToggle};
  function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');}

  // ---- styles ----
  var light=[
    '.gp-header{position:fixed;top:0;left:0;right:0;height:60px;z-index:1000;display:flex;align-items:center;',
      'justify-content:space-between;padding:0 max(24px,calc(50% - 558px));background:#ffffff;',
      'border-bottom:1px solid #D9DEE5;font-family:"Source Sans 3","Segoe UI",Roboto,Helvetica,Arial,sans-serif;box-sizing:border-box;}',
    'html.gp-has-strip .gp-header{top:40px;}',
    '.gp-header *{font-family:inherit;}',
    '.gp-brand{display:flex;align-items:center;gap:10px;text-decoration:none;color:#1C2430;font-weight:800;font-size:21px;letter-spacing:-0.01em;}',
    '.gp-brand svg{display:block;width:32px;height:32px;}','.gp-brand:hover span{text-decoration:underline;text-decoration-color:#1F6FB2;text-decoration-thickness:2px;text-underline-offset:4px;}',
    '.gp-nav{display:flex;align-items:center;gap:20px;}',
    '.gp-nav a{text-decoration:none;color:#4A5565;font-size:16px;font-weight:600;}','.gp-nav a:hover{color:#1C2430;}',
    '.gp-links{display:flex;align-items:center;gap:18px;}',
    '.gp-more{display:none;align-items:center;justify-content:center;border:1.5px solid #D9DEE5;background:#fff;cursor:pointer;font-size:16px;line-height:1;color:#1C2430;padding:8px 11px;border-radius:6px;font-family:inherit;}',
    '.gp-more:hover{border-color:#1a1a1a;}',
    '@media(max-width:820px){.gp-more{display:inline-flex;}',
      '.gp-links{display:none;position:absolute;top:calc(100% + 6px);right:12px;flex-direction:column;align-items:stretch;gap:2px;min-width:190px;',
      'background:#fff;border:1px solid #e6e6e8;border-radius:12px;box-shadow:0 16px 42px -12px rgba(0,0,0,.28);padding:6px;z-index:1100;}',
      '.gp-nav.gp-more-open .gp-links{display:flex;}',
      '.gp-links a,.gp-links .gp-acct-wrap{padding:10px 12px;border-radius:8px;text-align:left;}','.gp-links a:hover{background:#f2f2f4;}',
      '.gp-nav .gp-links a.gp-hide-sm{display:block !important;}',
      '.gp-links .gp-acct-wrap{display:flex;align-items:center;justify-content:space-between;gap:10px;border-top:1px solid #eeeef0;margin-top:4px;padding:6px 0 0;border-radius:0;}',
      '.gp-links .gp-acct-name{padding:10px 12px;}','.gp-links .gp-acct-out{margin-right:8px;}','.gp-links .gp-acct-in{flex:1;}}',
    '.gp-switch{position:relative;display:inline-flex;}',
    '.gp-switch-btn{display:inline-flex;align-items:center;gap:8px;border:1.5px solid #D9DEE5;background:#fff;cursor:pointer;font-size:15px;font-weight:600;line-height:1;color:#1C2430;padding:6px 12px 6px 7px;border-radius:6px;font-family:inherit;}',
    '.gp-switch-btn:hover{border-color:#1F6FB2;}','.gp-switch-btn svg{display:block;width:22px;height:22px;}','.gp-switch-chev{font-size:10px;color:#8a8a8f;transition:transform .15s;}',
    '.gp-switch.open .gp-switch-chev{transform:rotate(180deg);}',
    '.gp-switch-menu{position:absolute;top:calc(100% + 8px);left:0;min-width:200px;background:#fff;border:1px solid #D9DEE5;border-radius:8px;box-shadow:0 16px 42px -12px rgba(0,0,0,.28);padding:6px;display:none;z-index:1100;}',
    '.gp-switch.open .gp-switch-menu{display:block;}',
    '.gp-switch-menu a{display:flex !important;align-items:center;gap:10px;padding:8px 10px;border-radius:6px;text-decoration:none;color:#1C2430 !important;font-size:15.5px;font-weight:600;}',
    '.gp-switch-menu a:hover{background:#F3F5F8;}',
    '.gp-sw-ic{width:24px;height:24px;border-radius:7px;display:grid;place-items:center;font-size:13px;flex:none;line-height:1;}',
    '.gp-sw-current{font-weight:700 !important;}','.gp-sw-current .gp-sw-tick{margin-left:auto;color:#1F6FB2;font-size:13px;}',
    '.gp-theme{display:inline-flex;align-items:center;gap:7px;border:1.5px solid #D9DEE5;background:#ffffff;cursor:pointer;font-size:15px;font-weight:600;line-height:1;color:#1C2430;padding:9px 14px;border-radius:6px;font-family:inherit;}',
    '.gp-theme:hover{border-color:#1F6FB2;color:#1C2430;}',
    '.gp-footer{flex:0 0 100%;display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:6px 10px;margin-top:40px;',
      'padding:18px 24px 20px;background:#0B1F3A;font-family:"Source Sans 3","Segoe UI",Roboto,Helvetica,Arial,sans-serif;font-size:14.5px;color:#9FB0C8;box-sizing:border-box;}',
    '.gp-footer a{color:#E6ECF5;text-decoration:underline;text-underline-offset:2px;}','.gp-footer a:hover{color:#fff;text-decoration:underline;}',
    '.gp-footer b{color:#fff;font-weight:700;}','.gp-footer svg{width:20px;height:20px;display:block;}','.gp-foot-mark{display:inline-flex;align-items:center;gap:8px;}',
    '.gp-dot{color:#3B5378;}',
    'html:not(.gp-embed) body{padding-top:60px !important;padding-bottom:0 !important;flex-wrap:wrap;}',
    'html.gp-has-strip:not(.gp-embed) body{padding-top:100px !important;}',
    'html.gp-has-strip .kv-strip{position:absolute;top:0;left:0;right:0;}',
    'html.gp-embed .kv-strip{display:none;}',
    '@media(max-width:700px){.gp-footer{padding-bottom:76px;}.gp-header{padding:0 14px;}}',
    '.handle:focus{outline:none;}',
    '.handle:focus-visible{stroke-width:3.6px;filter:drop-shadow(0 0 2.5px rgba(26,26,26,0.55));}',
    '.gp-exnav{display:flex;align-items:center;gap:10px;justify-content:space-between;margin:24px auto 8px;',
      'padding:11px 14px;border:1px solid #e6e6e8;border-radius:12px;background:#ffffff;font-family:system-ui,-apple-system,sans-serif;}',
    '.gp-exnav a{text-decoration:none;color:#555;font-size:13px;font-weight:600;display:flex;align-items:center;gap:5px;min-width:0;}',
    '.gp-exnav a:hover{color:#1a1a1a;}','.gp-ex-prev,.gp-ex-next{max-width:34%;}',
    '.gp-ex-t{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}',
    '.gp-ex-mid{display:flex;align-items:center;gap:10px;flex:none;}','.gp-ex-all{color:#66666c !important;font-weight:700;}',
    '.gp-ex-fav{border:1px solid #d8d8d8;background:#fff;border-radius:999px;padding:6px 13px;font-size:13px;font-weight:600;color:#555;cursor:pointer;font-family:inherit;white-space:nowrap;}',
    '.gp-ex-fav:hover{border-color:#b3b3b3;}','.gp-ex-fav.saved{background:#fff7e6;border-color:#f0c674;color:#9a6b00;}',
    '.gp-related{margin:18px auto 8px;}',
    '.gp-related-h{font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:.05em;color:#5f6368;text-align:center;margin-bottom:10px;}',
    '.gp-related-list{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;}',
    '.gp-related-list a{text-decoration:none;color:#1a1a1a;font-size:13px;font-weight:600;border:1px solid #e2e2e2;background:#ffffff;border-radius:10px;padding:8px 13px;transition:border-color .12s ease,box-shadow .12s ease;}',
    '.gp-related-list a:hover{border-color:#b9bcc4;box-shadow:0 4px 12px rgba(0,0,0,0.06);}',
    '.gp-share{display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin:16px auto 4px;}',
    '.gp-share-btn{border:1px solid #d8d8d8;background:#ffffff;color:#444444;border-radius:999px;padding:7px 15px;font-size:13px;font-weight:600;cursor:pointer;font-family:inherit;}',
    '.gp-share-btn:hover{border-color:#1a1a1a;color:#1a1a1a;}',
    '.gp-share-btn:disabled{color:#1e7a3c;border-color:#9ed6b0;background:#f0faf3;cursor:default;}',
    '.gp-keys{position:fixed;inset:0;z-index:2000;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,0.4);}',
    '.gp-keys-box{background:#ffffff;border-radius:14px;padding:22px 24px;max-width:360px;width:90%;box-shadow:0 20px 60px rgba(0,0,0,0.3);font-family:system-ui,-apple-system,sans-serif;color:#1a1a1a;}',
    '.gp-keys-box b{font-size:15px;display:block;margin-bottom:12px;}',
    '.gp-keys-row{display:flex;align-items:center;justify-content:space-between;gap:14px;font-size:13.5px;color:#555555;margin:9px 0;}',
    '.gp-keys kbd{display:inline-block;min-width:20px;text-align:center;background:#f0f0f2;border:1px solid #d8d8d8;border-bottom-width:2px;border-radius:6px;padding:2px 7px;font-family:inherit;font-size:12px;font-weight:700;color:#333333;}',
    '.gp-keys-hint{margin-top:14px;font-size:11.5px;color:#999999;text-align:center;}',
    '@media(max-width:520px){.gp-nav{gap:13px;}.gp-hide-sm{display:none !important;}.gp-footer{font-size:13.5px;gap:4px 8px;}',
      '.gp-foot-sm{display:none !important;}.gp-ex-t{display:none;}.gp-ex-prev,.gp-ex-next{max-width:none;}',
      '.gp-th-t{display:none;}.gp-theme{padding:8px 11px;font-size:16px;}}',
    '.gp-zoom-host{position:relative;overflow:hidden;}',
    '.gp-zoom-ctrl{position:absolute;right:10px;bottom:10px;display:flex;flex-direction:column;gap:6px;z-index:8;}',
    '.gp-zoom-ctrl button{width:34px;height:34px;border-radius:9px;border:1px solid #d8d8d8;background:rgba(255,255,255,0.92);color:#1a1a1a;font-size:19px;font-weight:700;line-height:1;cursor:pointer;display:flex;align-items:center;justify-content:center;box-shadow:0 1px 4px rgba(0,0,0,0.08);}',
    '.gp-zoom-ctrl button:hover{border-color:#1a1a1a;background:#fff;}',
    '.gp-zoom-ctrl button:active{transform:scale(0.94);}',
    '.gp-zoom-ctrl .gp-zr{font-size:14px;}'
  ];
  var D='html[data-theme=dark] ';
  var dark=[
    D+'body:not(.lab-home){background:#14151a !important;color:#e6e6e8 !important;}',
    D+'.gp-header{background:#152130 !important;border-bottom-color:#2A3748 !important;}',
    D+'.gp-brand,'+D+'.gp-brand span{color:#f0f0f2 !important;}',
    
    D+'.gp-nav a{color:#aeb2bb !important;}',D+'.gp-nav a:hover{color:#fff !important;}',
    D+'.gp-more{background:#2a2d35 !important;border-color:#3a3d45 !important;color:#e6e6e8 !important;}',
    D+'.gp-links{background:transparent;}','@media(max-width:820px){'+D+'.gp-links{background:#1f2127 !important;border-color:#2e3138 !important;box-shadow:0 16px 42px -12px rgba(0,0,0,.6) !important;}'+D+'.gp-links a:hover{background:#2a2d35 !important;}'+D+'.gp-links .gp-acct-wrap{border-top-color:#2e3138 !important;}}',
    D+'.gp-theme{background:#2a2d35 !important;border-color:#3a3d45 !important;color:#e6e6e8 !important;}',
    D+'.gp-theme:hover{border-color:#6b6f78 !important;}',
    D+'.gp-switch-btn{background:#2a2d35 !important;border-color:#3a3d45 !important;color:#e6e6e8 !important;}',
    D+'.gp-switch-btn:hover{border-color:#6b6f78 !important;}',D+'.gp-switch-chev{color:#9aa0a6 !important;}',
    D+'.gp-switch-menu{background:#1f2127 !important;border-color:#2e3138 !important;box-shadow:0 16px 42px -12px rgba(0,0,0,.6) !important;}',
    D+'.gp-switch-menu a{color:#e6e6e8 !important;}',D+'.gp-switch-menu a:hover{background:#2a2d35 !important;}',
    D+'.gp-footer{background:#0B1F3A !important;color:#9FB0C8 !important;}',
    D+'.gp-footer a{color:#E6ECF5 !important;}',D+'.gp-dot{color:#3B5378 !important;}',
    D+'.gp-exnav{background:#1f2127 !important;border-color:#2e3138 !important;}',
    D+'.gp-exnav a{color:#aeb2bb !important;}',D+'.gp-exnav a:hover{color:#fff !important;}',
    D+'.gp-ex-fav{background:#2a2d35 !important;border-color:#3a3d45 !important;color:#cfd2d8 !important;}',
    D+'.gp-ex-fav.saved{background:#3a2f12 !important;border-color:#7a5e1e !important;color:#f0c674 !important;}',
    // generic surfaces
    D+'.card,'+D+'.widget,'+D+'.stage,'+D+'.drawer,'+D+'.info-drawer{background:#1f2127 !important;border-color:#2e3138 !important;}',
    D+'.stage{box-shadow:none !important;}',
    // diagram canvas stays light so the geometry colors render as designed
    D+'.gp-canvas{background:#ffffff !important;border-radius:8px;}',
    // controls
    D+'.toggle-btn{background:#2a2d35 !important;color:#aeb2bb !important;border-color:#3a3d45 !important;}',
    D+'.toggle-btn.active{background:#e9e9ee !important;color:#16171c !important;border-color:#e9e9ee !important;}',
    D+'.ref-btn{background:#2a2d35 !important;border-color:#3a3d45 !important;}',
    D+'.side-input,'+D+'.slider{background:#2a2d35 !important;color:#e6e6e8 !important;border-color:#3a3d45 !important;}',
    D+'.info-btn,'+D+'.info-toggle{background:#2a2d35 !important;color:#e6e6e8 !important;border-color:#3a3d45 !important;}',
    D+'.info-close,'+D+'.drawer .close{background:#2a2d35 !important;color:#cfd2d8 !important;border-color:#3a3d45 !important;}',
    D+'.formula-box{background:#2a2d35 !important;color:#e9e9ee !important;}',
    D+'.info-drawer h3,'+D+'.drawer h2{color:#f0f0f2 !important;}',
    D+'.info-drawer h4{color:#9aa0a6 !important;}',
    D+'.info-drawer p,'+D+'.drawer p{color:#c2c4ca !important;}',
    D+'.readout{background:#181920 !important;border-color:#2e3138 !important;}',
    D+'h1,'+D+'.sub{color:#e6e6e8 !important;}',D+'.sub{color:#9aa0a6 !important;}',
    // index hero + grid + filters
    D+'.hero h1,'+D+'.hero-lede b{color:#f4f4f6 !important;}',D+'.hero-lede{color:#9aa0a6 !important;}',
    D+'.hero-eyebrow,'+D+'.filter-label,'+D+'.pcount{color:#9aa0a6 !important;}',
    D+'.hero-stats{background:#1f2127 !important;border-color:#2e3138 !important;}',
    D+'.hero-stats .stat{border-color:#2e3138 !important;}',D+'.hero-stats .num{color:#f0f0f2 !important;}',
    D+'.btn-primary{background:#e9e9ee !important;color:#16171c !important;}',
    D+'.btn-ghost{background:#2a2d35 !important;color:#e6e6e8 !important;border-color:#3a3d45 !important;}',
    D+'.search-wrap input{background:#1f2127 !important;color:#e6e6e8 !important;border-color:#3a3d45 !important;}',
    D+'.search-wrap input::placeholder{color:#6b6f78 !important;}',
    D+'.chip{background:#2a2d35 !important;color:#aeb2bb !important;border-color:#3a3d45 !important;}',
    D+'.chip.active{background:#e9e9ee !important;color:#16171c !important;border-color:#e9e9ee !important;}',
    D+'.panel{background:#1f2127 !important;border-color:#2e3138 !important;}',
    D+'.panel h2{color:#f0f0f2 !important;}',D+'.panel p{color:#9aa0a6 !important;}',
    D+'.panel.active:hover{box-shadow:0 10px 22px rgba(0,0,0,0.45) !important;border-color:#3a3d45 !important;}',
    D+'.cat-pill{background:#2a2d35 !important;color:#aeb2bb !important;}',
    D+'.cat-star{background:rgba(36,38,46,0.9) !important;}',
    D+'.panel-icon{background:#ffffff !important;border-radius:9px;}',
    D+'.gp-related-h{color:#a2a6af !important;}',
    D+'.gp-related-list a{background:#1f2127 !important;border-color:#2e3138 !important;color:#e6e6e8 !important;}',
    D+'.gp-related-list a:hover{border-color:#3a3d45 !important;box-shadow:0 4px 12px rgba(0,0,0,0.4) !important;}',
    D+'.path-card{background:#1f2127 !important;border-color:#2e3138 !important;}',
    D+'.paths-wrap h1,'+D+'.path-h{color:#f0f0f2 !important;}',
    D+'.lead,'+D+'.path-desc{color:#c2c4ca !important;}',
    D+'.paths-wrap .eyebrow{color:#9aa0a6 !important;}',
    D+'.path-steps li{border-top-color:#2a2d33 !important;}',
    D+'.path-steps li::before{background:#2a2d35 !important;color:#aeb2bb !important;}',
    D+'.path-steps a{color:#e6e6e8 !important;}',
    D+'.path-steps a:hover{color:#7fb2ec !important;}',
    D+'.path-start{background:#e9e9ee !important;color:#16171c !important;}',
    D+'.foot{color:#9aa0a6 !important;}',
    D+'.quiz-card{background:#1f2127 !important;border-color:#2e3138 !important;}',
    D+'.quiz-wrap h1,'+D+'.q-text{color:#f0f0f2 !important;}',
    D+'.quiz-wrap .eyebrow,'+D+'.q-top,'+D+'.q-best{color:#9aa0a6 !important;}',
    D+'.quiz-wrap .lead,'+D+'.q-msg{color:#c2c4ca !important;}',
    D+'.progress-bar{background:#2a2d33 !important;}',D+'.progress-fill{background:#e9e9ee !important;}',
    D+'.q-choice{background:#26282f !important;border-color:#3a3d45 !important;color:#e6e6e8 !important;}',
    D+'.q-choice:hover:not(:disabled){border-color:#6b6f78 !important;}',
    D+'.q-choice.correct{background:#16301f !important;border-color:#2f7a45 !important;color:#7fd49b !important;}',
    D+'.q-choice.wrong{background:#331717 !important;border-color:#7a2f2f !important;color:#f0a0a0 !important;}',
    D+'.q-explain{background:#181920 !important;color:#c2c4ca !important;}',
    D+'.q-explain a{color:#7fb2ec !important;}',
    D+'.q-next{background:#e9e9ee !important;color:#16171c !important;}',
    D+'.q-ghost{background:#26282f !important;border-color:#3a3d45 !important;color:#e6e6e8 !important;}',
    D+'.gp-share-btn{background:#2a2d35 !important;border-color:#3a3d45 !important;color:#cfd2d8 !important;}',
    D+'.gp-share-btn:hover{border-color:#6b6f78 !important;color:#ffffff !important;}',
    D+'.gp-share-btn:disabled{color:#7fd49b !important;border-color:#2f7a45 !important;background:#16301f !important;}',
    D+'.gp-keys-box{background:#1f2127 !important;color:#e6e6e8 !important;}',
    D+'.gp-keys-box b{color:#f0f0f2 !important;}',
    D+'.gp-keys-row{color:#aeb2bb !important;}',
    D+'.gp-keys kbd{background:#2a2d35 !important;border-color:#3a3d45 !important;color:#cfd2d8 !important;}',
    D+'.gp-keys-hint{color:#9aa0a6 !important;}',
    D+'.pager button{background:#1f2127 !important;color:#aeb2bb !important;border-color:#3a3d45 !important;}',
    D+'.pager button.current{background:#e9e9ee !important;color:#16171c !important;border-color:#e9e9ee !important;}',
    D+'.pager .gap{color:#6b6f78 !important;}',
    D+'.no-results{color:#9aa0a6 !important;}',
    // about page
    D+'.about h1,'+D+'.about h2,'+D+'.feature h3{color:#f0f0f2 !important;}',
    D+'.about p,'+D+'.lead{color:#c2c4ca !important;}',
    D+'.feature,'+D+'.callout,'+D+'.stat-strip .s{background:#1f2127 !important;border-color:#2e3138 !important;}',
    D+'.feature p{color:#9aa0a6 !important;}',D+'.stat-strip .l{color:#a2a6af !important;}',D+'.cta{background:#e9e9ee !important;color:#16171c !important;}',D+'hr{border-top-color:#2e3138 !important;}',
    // neutral inline text (readout rows etc.) — keep semantic colored spans intact
    D+'[style*="color:#1a1a1a"]{color:#e6e6e8 !important;}',
    D+'[style*="color:#333"]{color:#c2c4ca !important;}',
    D+'[style*="color:#444"]{color:#bcc0c8 !important;}',
    D+'[style*="color:#555"]{color:#aeb2bb !important;}',
    D+'[style*="color:#666"]{color:#a2a6af !important;}',
    D+'[style*="color:#777"]{color:#9aa0a6 !important;}',
    D+'[style*="color:#888"]{color:#8a8f98 !important;}',
    // text colours darkened for light-mode contrast (tools/a11y/text-contrast.py): original shades on dark surfaces
    D+'[style*="color:#13795b" i]:not([style*="background"]),'+D+'[style*="rgb(19, 121, 91)"]:not([style*="background"]){color:#1d9e75 !important;}',
    D+'[style*="color:#c8302f" i]:not([style*="background"]){color:#f07170 !important;}',
    D+'[style*="color:#5f6368" i]:not([style*="background"]){color:#9aa0a6 !important;}',
    // semantic readout colours (dark shades written for the light theme) lightened, same hue, to 4.6:1 on the dark surfaces;
    // elements with their own (light) inline background, such as status badges, keep their dark text
    D+'[style*="color:#185fa5" i]:not([style*="background"]),'+D+'[style*="color: #185fa5" i]:not([style*="background"]),'+D+'[style*="rgb(24, 95, 165)"]:not([style*="background"]){color:#4d9ae5 !important;}',
    D+'[style*="color:#993556" i]:not([style*="background"]),'+D+'[style*="color: #993556" i]:not([style*="background"]),'+D+'[style*="rgb(153, 53, 86)"]:not([style*="background"]){color:#d27c98 !important;}',
    D+'[style*="color:#8a5710" i]:not([style*="background"]),'+D+'[style*="color: #8a5710" i]:not([style*="background"]),'+D+'[style*="rgb(138, 87, 16)"]:not([style*="background"]){color:#d38518 !important;}',
    D+'[style*="color:#13694e" i]:not([style*="background"]),'+D+'[style*="color: #13694e" i]:not([style*="background"]),'+D+'[style*="rgb(19, 105, 78)"]:not([style*="background"]){color:#1faa7e !important;}',
    D+'[style*="color:#2f7d12" i]:not([style*="background"]),'+D+'[style*="color: #2f7d12" i]:not([style*="background"]),'+D+'[style*="rgb(47, 125, 18)"]:not([style*="background"]){color:#41ae19 !important;}',
    D+'[style*="color:#b4471f" i]:not([style*="background"]),'+D+'[style*="color: #b4471f" i]:not([style*="background"]),'+D+'[style*="rgb(180, 71, 31)"]:not([style*="background"]){color:#e17953 !important;}',
    D+'[style*="color:#a23b3b" i]:not([style*="background"]),'+D+'[style*="color: #a23b3b" i]:not([style*="background"]),'+D+'[style*="rgb(162, 59, 59)"]:not([style*="background"]){color:#d18181 !important;}',
    D+'[style*="color:#b22a28" i]:not([style*="background"]),'+D+'[style*="color: #b22a28" i]:not([style*="background"]),'+D+'[style*="rgb(178, 42, 40)"]:not([style*="background"]){color:#e07675 !important;}',
    D+'[style*="color:#c02f5e" i]:not([style*="background"]),'+D+'[style*="color: #c02f5e" i]:not([style*="background"]),'+D+'[style*="rgb(192, 47, 94)"]:not([style*="background"]){color:#de7798 !important;}',
    D+'[style*="color:#3b6d11" i]:not([style*="background"]),'+D+'[style*="color: #3b6d11" i]:not([style*="background"]),'+D+'[style*="rgb(59, 109, 17)"]:not([style*="background"]){color:#5cab1b !important;}',
    D+'[style*="color:#0f5a3d" i]:not([style*="background"]),'+D+'[style*="color: #0f5a3d" i]:not([style*="background"]),'+D+'[style*="rgb(15, 90, 61)"]:not([style*="background"]){color:#1dad75 !important;}',
    D+'[style*="color:#1e7a3c" i]:not([style*="background"]),'+D+'[style*="color: #1e7a3c" i]:not([style*="background"]),'+D+'[style*="rgb(30, 122, 60)"]:not([style*="background"]){color:#2aab54 !important;}',
    D+'[style*="color:#5b3886" i]:not([style*="background"]),'+D+'[style*="color: #5b3886" i]:not([style*="background"]),'+D+'[style*="rgb(91, 56, 134)"]:not([style*="background"]){color:#a889ce !important;}',
    D+'[style*="color:#378add" i]:not([style*="background"]),'+D+'[style*="color: #378add" i]:not([style*="background"]),'+D+'[style*="rgb(55, 138, 221)"]:not([style*="background"]){color:#569ce2 !important;}',
    D+'[style*="color:#ba7517" i]:not([style*="background"]),'+D+'[style*="color: #ba7517" i]:not([style*="background"]),'+D+'[style*="rgb(186, 117, 23)"]:not([style*="background"]){color:#d5861a !important;}',
    D+'[style*="color:#6e59c7" i]:not([style*="background"]),'+D+'[style*="color: #6e59c7" i]:not([style*="background"]),'+D+'[style*="rgb(110, 89, 199)"]:not([style*="background"]){color:#998bd8 !important;}',
    D+'[style*="color:#1f6fb2" i]:not([style*="background"]),'+D+'[style*="color: #1f6fb2" i]:not([style*="background"]),'+D+'[style*="rgb(31, 111, 178)"]:not([style*="background"]){color:#489bdf !important;}',
    D+'.legend,'+D+'.legend span{color:#c2c4ca !important;}',
    D+'.euler-sub,'+D+'.setup-label{color:#a2a6af !important;}',D+'.val,'+D+'.euler-eq{color:#e6e6e8 !important;}',
    D+'.gp-fallback{color:#3d3d42 !important;background:#ffffff;}',
    // reference buttons (e.g. Law of Cosines): inactive labels use the light text colour on the dark button; the coloured border keeps the coding
    D+'.ref-btn[style]{color:#e6e6e8 !important;}',
    // explorer paths page
    D+'.foot a{color:#7fb2ec !important;}',
    D+'.gp-ex-all{color:#9aa0a6 !important;}',D+'.eyebrow{color:#9aa0a6 !important;}'
  ];
  var st=document.createElement('style'); st.id='gp-chrome-style'; st.textContent=light.join('')+dark.join(''); document.head.appendChild(st);

  var logo="<svg viewBox='0 0 64 64' aria-hidden='true'><rect width='64' height='64' rx='14' fill='#1F6FB2'/><path d='M16 48 L48 48 L16 16 Z' fill='none' stroke='#fff' stroke-width='5' stroke-linejoin='round'/><rect x='16' y='39' width='9' height='9' fill='#F2B632'/><path d='M16 48 L48 48 L16 16 Z' fill='none' stroke='#fff' stroke-width='5' stroke-linejoin='round'/></svg>";

  // Central zoom (+/- and reset) for every 2-D diagram. Scales the SVG within a clipped
  // wrapper so it never overlaps the controls below. Drag/keyboard handles keep working
  // because pointer mapping uses getBoundingClientRect, which scales with the transform.
  function injectZoom(){
    if(document.querySelector('.gp-zoom-host')) return;
    var svg=document.querySelector('.stage svg:not(.panel-icon)');
    if(!svg) return;                       // non-diagram pages and 3-D (canvas) pages: skip
    var host=document.createElement('div'); host.className='gp-zoom-host';
    svg.parentNode.insertBefore(host, svg); host.appendChild(svg);
    svg.style.transformOrigin='center center';
    svg.style.transition='transform .12s ease';
    var scale=1;
    function apply(){ svg.style.transform = (scale===1) ? '' : 'scale('+scale.toFixed(3)+')'; }
    var ctrl=document.createElement('div'); ctrl.className='gp-zoom-ctrl';
    ctrl.innerHTML='<button type="button" data-z="in" aria-label="Zoom in">+</button>'
      +'<button type="button" data-z="out" aria-label="Zoom out">−</button>'
      +'<button type="button" data-z="reset" class="gp-zr" aria-label="Reset zoom" title="Reset zoom">⟲</button>';
    host.appendChild(ctrl);
    ctrl.addEventListener('click',function(e){
      var b=e.target.closest && e.target.closest('button'); if(!b) return;
      var z=b.getAttribute('data-z');
      if(z==='in') scale=Math.min(3,scale*1.25);
      else if(z==='out') scale=Math.max(0.6,scale/1.25);
      else scale=1;
      apply();
    });
  }

  function ready(fn){ if(document.body) fn(); else document.addEventListener('DOMContentLoaded',fn); }

  // ---- cross-product "labs" switcher (Knovay hub and every Knovay lab) ----
  function labSwitcherHTML(current){
    function item(href, name, ic, col, tint){
      var cur = (name === current);
      return '<a role="menuitem"' + (cur ? ' class="gp-sw-current" aria-current="page"' : '') + ' href="' + href + '">'
        + '<span class="gp-sw-ic" style="background:' + tint + ';color:' + col + '">' + ic + '</span>' + name
        + (cur ? '<span class="gp-sw-tick">✓</span>' : '') + '</a>';
    }
    return '<div class="gp-switch" id="gp-switch">'
      + '<button type="button" class="gp-switch-btn" id="gp-switch-btn" aria-haspopup="true" aria-expanded="false" aria-label="' + current + ': switch labs">'
      + logo
      + '<span>' + current + '</span><span class="gp-switch-chev">▾</span></button>'
      + '<div class="gp-switch-menu" role="menu">'
      + item('https://knovay.com/',          'Knovay home', '<svg viewBox="0 0 64 64" width="24" height="24" aria-hidden="true" style="display:block"><rect width="64" height="64" rx="14" fill="#12305A"/><ellipse cx="32" cy="32" rx="23" ry="9" transform="rotate(-25 32 32)" fill="none" stroke="#fff" stroke-width="2.6"/><polygon points="32,19 34.55,29.45 45,32 34.55,34.55 32,45 29.45,34.55 19,32 29.45,29.45" fill="#F2B632" stroke="#12305A" stroke-width="2" stroke-linejoin="round"/><circle cx="51.95" cy="27.66" r="3.8" fill="#fff" stroke="#12305A" stroke-width="1.6"/></svg>', '#12305a', 'transparent')
      + item('https://geoproof.knovay.com/', 'GeoProof', '<svg viewBox="0 0 64 64" width="24" height="24" aria-hidden="true" style="display:block"><rect width="64" height="64" rx="14" fill="#1F6FB2"/><path d="M16 48 L48 48 L16 16 Z" fill="none" stroke="#fff" stroke-width="5" stroke-linejoin="round"/><rect x="16" y="39" width="9" height="9" fill="#F2B632"/><path d="M16 48 L48 48 L16 16 Z" fill="none" stroke="#fff" stroke-width="5" stroke-linejoin="round"/></svg>', '#378ADD', 'transparent')
      + item('https://physica.knovay.com/',  'Physica', '<svg viewBox="0 0 64 64" width="24" height="24" aria-hidden="true" style="display:block"><rect width="64" height="64" rx="14" fill="#6C46D6"/><path d="M14 13 H50" stroke="#fff" stroke-width="4.5" stroke-linecap="round"/><path d="M32 13 L43 42" stroke="#fff" stroke-width="3.2" stroke-linecap="round"/><path d="M19 40 A30 30 0 0 0 45 40" fill="none" stroke="#fff" stroke-width="2.2" stroke-dasharray="3 4" stroke-linecap="round" opacity=".8"/><circle cx="43" cy="43" r="7.5" fill="#F2B632" stroke="#6C46D6" stroke-width="2"/></svg>', '#a774f4', 'transparent')
      + item('https://calculo.knovay.com/',  'Calculo', '<svg viewBox="0 0 64 64" width="24" height="24" aria-hidden="true" style="display:block"><rect width="64" height="64" rx="14" fill="#0E8A67"/><path d="M10 47 C22 47 26 19 54 17" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/><path d="M13.3 46.8 L38.7 16.1" stroke="#F2B632" stroke-width="3.4" stroke-linecap="round"/><circle cx="26" cy="31.75" r="5.4" fill="#F2B632" stroke="#0E8A67" stroke-width="2"/></svg>', '#12b886', 'transparent')
      + item('https://knovay.com/linear-algebra/', 'Linearia', '<svg viewBox="0 0 64 64" width="24" height="24" aria-hidden="true" style="display:block"><rect width="64" height="64" rx="14" fill="#5A7A0A"/><path d="M14 48 L36 40 L50 14 L28 22 Z" fill="#fff" fill-opacity=".22" stroke="#fff" stroke-width="2.2" stroke-linejoin="round"/><path d="M14 48 L36 40" stroke="#F2B632" stroke-width="5" stroke-linecap="round"/><path d="M14 48 L28 22" stroke="#fff" stroke-width="5" stroke-linecap="round"/></svg>', '#5a7a0a', 'transparent')
      + item('https://uil.knovay.com/',      'UIL Practice', '<svg viewBox="0 0 64 64" width="24" height="24" aria-hidden="true" style="display:block"><g transform="scale(2)"><rect width="32" height="32" rx="7" fill="#f7c600"/><path d="M8.5 23.5 L20.5 11.5 L23.5 14.5 L11.5 26.5 L7.5 27.5 Z" fill="#141518"/><path d="M21.8 10.2 L23.3 8.7 L26.3 11.7 L24.8 13.2 Z" fill="#d1121f"/></g></svg>', '#c99400', 'transparent')
      + item('https://knovay.com/games/',    'Math Games', '<svg viewBox="0 0 64 64" width="24" height="24" aria-hidden="true" style="display:block"><rect width="64" height="64" rx="14" fill="#A63D3D"/><rect x="14" y="14" width="16" height="16" rx="3.5" fill="#fff"/><rect x="34" y="14" width="16" height="16" rx="3.5" fill="#F2B632"/><rect x="14" y="34" width="16" height="16" rx="3.5" fill="#fff"/><rect x="34" y="34" width="16" height="16" rx="3.5" fill="#fff"/></svg>', '#d05a5a', 'transparent')
      + item('https://knovay.com/settings/', 'Settings',    '<svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true" focusable="false" style="display:block"><path fill="currentColor" fill-rule="evenodd" stroke="currentColor" stroke-width="1" stroke-linejoin="round" d="M10.23 4.61 L10.43 1.52 L13.57 1.52 L13.77 4.61 L15.97 5.52 L18.31 3.48 L20.52 5.69 L18.48 8.03 L19.39 10.23 L22.48 10.43 L22.48 13.57 L19.39 13.77 L18.48 15.97 L20.52 18.31 L18.31 20.52 L15.97 18.48 L13.77 19.39 L13.57 22.48 L10.43 22.48 L10.23 19.39 L8.03 18.48 L5.69 20.52 L3.48 18.31 L5.52 15.97 L4.61 13.77 L1.52 13.57 L1.52 10.43 L4.61 10.23 L5.52 8.03 L3.48 5.69 L5.69 3.48 L8.03 5.52 Z M15.7 12 A3.7 3.7 0 1 0 8.3 12 A3.7 3.7 0 1 0 15.7 12 Z"/></svg>', '#4a5565', 'rgba(74,85,101,.14)')
      + '</div></div>';
  }
  function wireLabSwitcher(){
    var sw = document.getElementById('gp-switch'), btn = document.getElementById('gp-switch-btn');
    if(!sw || !btn) return;
    btn.addEventListener('click', function(e){ e.stopPropagation(); var open = sw.classList.toggle('open'); btn.setAttribute('aria-expanded', open ? 'true' : 'false'); });
    document.addEventListener('click', function(e){ if(sw.classList.contains('open') && !sw.contains(e.target)){ sw.classList.remove('open'); btn.setAttribute('aria-expanded','false'); } });
    document.addEventListener('keydown', function(e){ if(e.key === 'Escape' && sw.classList.contains('open')){ sw.classList.remove('open'); btn.setAttribute('aria-expanded','false'); } });
  }

  // narrow screens: Paths, Quiz, About and the account link fold into a menu behind the ☰ button
  function wireMoreMenu(){
    var nav = document.querySelector('.gp-nav'), btn = document.getElementById('gp-more-btn');
    if(!nav || !btn) return;
    function close(){ nav.classList.remove('gp-more-open'); btn.setAttribute('aria-expanded','false'); }
    btn.addEventListener('click', function(e){ e.stopPropagation(); var open = nav.classList.toggle('gp-more-open'); btn.setAttribute('aria-expanded', open ? 'true' : 'false'); });
    document.addEventListener('click', function(e){ var l = document.getElementById('gp-links'); if(nav.classList.contains('gp-more-open') && !(l && l.contains(e.target)) && e.target !== btn) close(); });
    document.addEventListener('keydown', function(e){ if(e.key === 'Escape' && nav.classList.contains('gp-more-open')){ close(); btn.focus(); } });
  }

  ready(function(){
    // these run in every mode (incl. embed): light diagram canvas + keyboard a11y
    Array.prototype.forEach.call(document.querySelectorAll('svg:not(.panel-icon)'),function(s){ if(s.closest && s.closest('.kv-strip,.gp-header,.gp-footer,.lab-home')) return; s.classList.add('gp-canvas'); });
    setupKeyboardHandles();
    injectZoom();       // zoom in/out control on every 2-D diagram (3-D pages bring their own)
    if(EMBED) return;   // embedded widget: no header/footer/nav/share
    if(document.querySelector('.kv-strip')){
      document.documentElement.classList.add('gp-has-strip');
      var placeHeader=function(){ var h=document.querySelector('.gp-header'); if(h) h.style.top=Math.max(0,40-(window.pageYOffset||0))+'px'; };
      window.addEventListener('scroll',placeHeader,{passive:true}); window.addEventListener('resize',placeHeader);
      setTimeout(placeHeader,0);
    }
    if(!document.querySelector('.gp-header')){
      var header=document.createElement('header'); header.className='gp-header';
      header.innerHTML='<a class="gp-brand" href="index.html">'+logo+'<span>GeoProof</span></a>'
        +'<nav class="gp-nav">'+labSwitcherHTML('GeoProof')
        +'<div class="gp-links" id="gp-links"><a class="gp-hide-sm" href="index.html">All explorers</a><a href="paths.html">Paths</a><a href="quiz.html">Quiz</a><a href="about.html">About</a></div>'
        +'<button class="gp-more" id="gp-more-btn" type="button" aria-label="More pages" aria-expanded="false" aria-controls="gp-links">&#9776;</button>'
        +'<button class="gp-theme" id="gp-theme-btn" type="button" aria-label="Toggle dark mode"></button></nav>';
      document.body.insertBefore(header, document.body.firstChild);
      wireLabSwitcher();
      wireMoreMenu();

      if(!document.querySelector('.lh-foot')){
        var footer=document.createElement('footer'); footer.className='gp-footer';
        footer.innerHTML='<span class="gp-foot-mark">'+logo+'<b>GeoProof</b></span>'
          +'<span class="gp-foot-sm">part of <a href="https://knovay.com/">Knovay</a></span>'
          +'<span class="gp-dot gp-foot-sm">&middot;</span><span class="gp-foot-sm">&copy; 2026</span>'
          +'<span class="gp-dot gp-foot-sm">&middot;</span><span class="gp-foot-sm">Press ? for shortcuts</span>'
          +'<span class="gp-dot">&middot;</span><a href="https://knovay.com/privacy.html">Privacy</a>';
        // full width even when the page body has side padding
        var bs=getComputedStyle(document.body), px=function(k){ return parseFloat(bs[k])||0; };
        footer.style.marginLeft=-(px('paddingLeft')+px('marginLeft'))+'px'; footer.style.marginRight=-(px('paddingRight')+px('marginRight'))+'px';
        footer.style.marginBottom=-px('marginBottom')+'px';
        footer.style.flexBasis='calc(100% + '+(px('paddingLeft')+px('marginLeft')+px('paddingRight')+px('marginRight'))+'px)';
        document.body.appendChild(footer);
      }

      var tb=document.getElementById('gp-theme-btn'); paintTheme(tb,curTheme());
      tb.addEventListener('click',function(){
        var t=document.documentElement.getAttribute('data-theme')==='dark'?'light':'dark';
        applyTheme(t); saveLook(t); paintTheme(tb,t);
      });
    }
    // account control (Sign in / Log out) + usage counter — Firebase-backed.
    // Loads as a module; it is a no-op until firebase-config.js is filled in.
    if(!document.getElementById('gp-auth-mod')){
      var am=document.createElement('script'); am.type='module'; am.src='auth.js'; am.id='gp-auth-mod';
      document.head.appendChild(am);
    }
    // "Report an issue" button (floating, opens a comment box that emails the team)
    if(!document.getElementById('gp-report-mod')){
      window.REPORT_SITE='GeoProof'; window.REPORT_ACCENT='#1F6FB2'; window.REPORT_BOTTOM='18px';
      var rm=document.createElement('script'); rm.src='report-issue.js'; rm.id='gp-report-mod'; rm.defer=true;
      document.head.appendChild(rm);
    }
    injectExplorerNav();
    injectRelated();
    injectShare();
  });

  function injectExplorerNav(){
    var file=(location.pathname.split('/').pop()||'');
    if(!/-Visual\.html$/i.test(file)) return;
    if(document.querySelector('.gp-exnav')) return;
    var idx=-1; for(var i=0;i<ORDER.length;i++){ if(ORDER[i][0]===file){ idx=i; break; } }
    var host=document.querySelector('.wrap,.widget,.about,.page') || document.body;
    var n=ORDER.length;
    var nav=document.createElement('nav'); nav.className='gp-exnav';
    function arrow(j,dir){
      var e=ORDER[(j%n+n)%n], a=document.createElement('a'); a.href=e[0];
      a.className=dir<0?'gp-ex-prev':'gp-ex-next';
      a.innerHTML=dir<0 ? '&lsaquo; <span class="gp-ex-t">'+esc(e[1])+'</span>' : '<span class="gp-ex-t">'+esc(e[1])+'</span> &rsaquo;';
      return a;
    }
    if(idx>=0) nav.appendChild(arrow(idx-1,-1));
    var mid=document.createElement('div'); mid.className='gp-ex-mid';
    var fav=document.createElement('button'); fav.type='button'; fav.className='gp-ex-fav';
    function paint(){ var s=favHas(file); fav.textContent=s?'★ Saved':'☆ Save'; fav.classList.toggle('saved',s); }
    paint(); fav.addEventListener('click',function(){ favToggle(file); paint(); });
    var all=document.createElement('a'); all.href='index.html'; all.className='gp-ex-all'; all.textContent='⊞ All';
    mid.appendChild(fav); mid.appendChild(all); nav.appendChild(mid);
    if(idx>=0) nav.appendChild(arrow(idx+1,1));
    host.appendChild(nav);
  }

  function injectRelated(){
    var file=(location.pathname.split('/').pop()||'');
    if(!/-Visual\.html$/i.test(file)) return;
    if(document.querySelector('.gp-related')) return;
    var rel=relatedFor(file); if(!rel.length) return;
    var host=document.querySelector('.wrap,.widget,.about,.page') || document.body;
    var wrap=document.createElement('div'); wrap.className='gp-related';
    var h=document.createElement('div'); h.className='gp-related-h'; h.textContent='Related explorers'; wrap.appendChild(h);
    var list=document.createElement('div'); list.className='gp-related-list';
    rel.forEach(function(f){ var a=document.createElement('a'); a.href=f; a.textContent=titleOf(f); list.appendChild(a); });
    wrap.appendChild(list); host.appendChild(wrap);
  }

  // ---- share + copy-embed ----
  function copyText(text,btn,okMsg){
    function done(){ var old=btn.textContent; btn.textContent='✓ '+okMsg; btn.disabled=true; setTimeout(function(){ btn.textContent=old; btn.disabled=false; },1600); }
    function fb(){ try{ var ta=document.createElement('textarea'); ta.value=text; ta.style.position='fixed'; ta.style.opacity='0'; document.body.appendChild(ta); ta.focus(); ta.select(); document.execCommand('copy'); document.body.removeChild(ta); done(); }catch(e){} }
    if(navigator.clipboard&&navigator.clipboard.writeText){ navigator.clipboard.writeText(text).then(done,fb); } else fb();
  }
  function injectShare(){
    var file=(location.pathname.split('/').pop()||'');
    if(!/-Visual\.html$/i.test(file)) return;
    if(document.querySelector('.gp-share')) return;
    var BASE='https://geoproof.knovay.com/', pageUrl=BASE+file;
    var snippet='<iframe src="'+pageUrl+'?embed=1" title="'+(document.title||'GeoProof explorer')+'" width="680" height="800" loading="lazy" style="max-width:100%;border:1px solid #e2e2e2;border-radius:14px;"></iframe>';
    var host=document.querySelector('.wrap,.widget,.about,.page') || document.body;
    var bar=document.createElement('div'); bar.className='gp-share';
    var sBtn=document.createElement('button'); sBtn.type='button'; sBtn.className='gp-share-btn'; sBtn.textContent='↗ Share';
    sBtn.addEventListener('click',function(){
      if(navigator.share){ navigator.share({title:document.title,url:pageUrl}).catch(function(){}); }
      else copyText(pageUrl,sBtn,'Link copied');
    });
    var eBtn=document.createElement('button'); eBtn.type='button'; eBtn.className='gp-share-btn'; eBtn.textContent='</> Copy embed';
    eBtn.addEventListener('click',function(){ copyText(snippet,eBtn,'Embed copied'); });
    bar.appendChild(sBtn); bar.appendChild(eBtn); host.appendChild(bar);
  }

  // ---- global keyboard shortcuts ----
  function gpIndex(){ var f=location.pathname.split('/').pop()||''; for(var i=0;i<ORDER.length;i++){ if(ORDER[i][0]===f) return i; } return -1; }
  function gpGo(dir){ var i=gpIndex(); if(i<0) return; var n=ORDER.length; location.href=ORDER[((i+dir)%n+n)%n][0]; }
  function gpRandom(){ location.href=ORDER[Math.floor(Math.random()*ORDER.length)][0]; }
  function gpShortcuts(){
    var ex=document.getElementById('gp-keys'); if(ex){ ex.parentNode.removeChild(ex); return; }
    function row(keys,label){ return '<div class="gp-keys-row"><span>'+keys+'</span><span>'+label+'</span></div>'; }
    var o=document.createElement('div'); o.id='gp-keys'; o.className='gp-keys';
    o.innerHTML='<div class="gp-keys-box"><b>Keyboard shortcuts</b>'
      +row('<kbd>&larr;</kbd> <kbd>&rarr;</kbd>','Previous / next explorer')
      +row('<kbd>R</kbd>','Random explorer')
      +row('<kbd>/</kbd>','Search (home page)')
      +row('<kbd>T</kbd>','Toggle dark mode')
      +row('<kbd>Tab</kbd> + <kbd>arrows</kbd>','Move a diagram point')
      +'<div class="gp-keys-hint">Press Esc or ? to close</div></div>';
    o.addEventListener('click',function(e){ if(e.target===o){ o.parentNode.removeChild(o); } });
    document.body.appendChild(o);
  }
  document.addEventListener('keydown',function(e){
    if(EMBED) return;
    if(e.ctrlKey||e.metaKey||e.altKey) return;
    var t=e.target, tag=(t&&t.tagName)||'';
    if(/^(INPUT|TEXTAREA|SELECT)$/.test(tag) || (t&&t.isContentEditable)) return;
    if(t&&t.classList&&t.classList.contains('handle')) return;   // arrows nudge a focused handle
    var k=e.key;
    if(k==='?'){ gpShortcuts(); e.preventDefault(); return; }
    if(k==='Escape'){ var ke=document.getElementById('gp-keys'); if(ke){ ke.parentNode.removeChild(ke); } return; }
    if(k==='t'||k==='T'){ var nt=document.documentElement.getAttribute('data-theme')==='dark'?'light':'dark'; applyTheme(nt); saveLook(nt); var b=document.getElementById('gp-theme-btn'); if(b) paintTheme(b,nt); e.preventDefault(); return; }
    if(k==='r'||k==='R'){ gpRandom(); e.preventDefault(); return; }
    var isVisual=/-Visual\.html$/i.test(location.pathname.split('/').pop()||'');
    if(isVisual){
      if(k==='ArrowLeft'){ gpGo(-1); e.preventDefault(); }
      else if(k==='ArrowRight'){ gpGo(1); e.preventDefault(); }
    } else if(k==='/'){ var s=document.getElementById('search'); if(s){ s.focus(); e.preventDefault(); } }
  });

  // ---- keyboard accessibility: arrow-key nudging of diagram handles ----
  function setupKeyboardHandles(){
    if(!window.PointerEvent) return;   // needs synthetic pointer events
    Array.prototype.forEach.call(document.querySelectorAll('svg:not(.panel-icon)'),function(svg){
      if(!svg.querySelector('.handle')) return;
      // Knovay 2.0 M1.5: the diagram's handles are focusable buttons, so the diagram must not be aria-hidden.
      if(svg.getAttribute('aria-hidden')==='true'){ svg.removeAttribute('aria-hidden'); }
      if(!svg.getAttribute('role')){ svg.setAttribute('role','group'); svg.setAttribute('aria-label','Interactive diagram. Tab to a point, then use the arrow keys to move it; hold Shift for fine steps.'); }
      function tag(){
        Array.prototype.forEach.call(svg.querySelectorAll('.handle'),function(h,i){
          if(h.getAttribute('tabindex')!=='0'){
            h.setAttribute('tabindex','0'); h.setAttribute('role','button');
            var name=h.id.replace(/^(handle-|h-?)(?=[A-Z]$)/,'');
            if(!/^[A-Z]$/.test(name)) name=String(i+1);
            if(!h.getAttribute('aria-label')) h.setAttribute('aria-label','Point '+name+'. Use arrow keys to move'+(svg.dataset.gridStep?' one step.':'. Hold Shift for fine steps.'));
            h.setAttribute('aria-keyshortcuts','ArrowLeft ArrowRight ArrowUp ArrowDown');
          }
        });
      }
      tag();
      if(window.MutationObserver){ try{ new MutationObserver(tag).observe(svg,{childList:true,subtree:true}); }catch(e){} }
      svg.addEventListener('keydown',function(e){
        var h=e.target; if(!h||!h.classList||!h.classList.contains('handle')) return;
        // A sub-grid movement snaps straight back on integer lattices.
        var step=Number(svg.dataset.gridStep) || (e.shiftKey?1:5), dx=0, dy=0;
        if(e.key==='ArrowLeft')dx=-step; else if(e.key==='ArrowRight')dx=step;
        else if(e.key==='ArrowUp')dy=-step; else if(e.key==='ArrowDown')dy=step; else return;
        e.preventDefault(); nudgeHandle(svg,h,dx,dy);
      });
    });
  }
  function nudgeHandle(svg,h,dxU,dyU){
    var hb=h.getBoundingClientRect(), cx=hb.left+hb.width/2, cy=hb.top+hb.height/2;
    var sb=svg.getBoundingClientRect(), vb=svg.viewBox&&svg.viewBox.baseVal;
    var sx=sb.width/((vb&&vb.width)||680), sy=sb.height/((vb&&vb.height)||560);
    var tx=cx+dxU*sx, ty=cy+dyU*sy;
    function fire(el,type,x,y){ try{ el.dispatchEvent(new PointerEvent(type,{clientX:x,clientY:y,bubbles:true,cancelable:true,pointerId:2147483646,pointerType:'mouse',isPrimary:true})); }catch(e){} }
    fire(h,'pointerdown',cx,cy);   // page's handler sets the active handle
    fire(svg,'pointermove',tx,ty); // page's handler moves it (bubbles to window too)
    fire(svg,'pointerup',tx,ty);   // release
    try{ h.focus({preventScroll:true}); }catch(e){ try{ h.focus(); }catch(_){} }
  }
})();
