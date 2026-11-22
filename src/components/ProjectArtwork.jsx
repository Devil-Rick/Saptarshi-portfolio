// Local vector illustrations stay crisp at every screen size and follow both themes.
const titles = [
  'AI gateway routing requests to multiple models', 'Connected agents and secure tools',
  'Documents retrieved from a vector database', 'Load-testing throughput and latency dashboard',
  'Automated test suite with passing checks', 'AI generating and reviewing test cases',
  'Billing records validated against a database', 'Portfolio website design and code',
  'AI composing a professional social post', 'Exploratory data analysis charts',
  'Extract, transform and load data pipeline',
];

function Window({ x, y, width = 120, height = 100, children }) {
  return <g transform={`translate(${x} ${y})`}>
    <rect width={width} height={height} rx="10" className="art-panel" />
    <path d={`M0 22H${width}`} className="art-line" />
    {[12, 23, 34].map(cx => <circle key={cx} cx={cx} cy="11" r="2.5" className="art-gold" />)}
    {children}
  </g>;
}
function Database({ x, y }) {
  return <g transform={`translate(${x} ${y})`} className="art-stroke">
    <path d="M0 12v54c0 16 68 16 68 0V12" className="art-panel" />
    <ellipse cx="34" cy="12" rx="34" ry="12" className="art-panel" />
    <path d="M0 30c0 16 68 16 68 0M0 48c0 16 68 16 68 0" />
  </g>;
}
function Document({ x, y, checked = false }) {
  return <g transform={`translate(${x} ${y})`}>
    <rect width="54" height="68" rx="7" className="art-panel" />
    <path d="M12 17h28M12 27h23M12 37h28M12 47h16" className="art-line" />
    {checked && <g><circle cx="47" cy="57" r="13" className="art-panel" /><path d="m40 57 5 5 9-10" className="art-accent" /></g>}
  </g>;
}
function Spark({ x, y }) {
  return <path transform={`translate(${x} ${y})`} d="M0-15 4-4 15 0 4 4 0 15-4 4-15 0-4-4Z" className="art-gold" />;
}

export default function ProjectArtwork({ index }) {
  let scene;
  switch (index) {
    case 0:
      scene = <><path d="M102 106h64m68 0h45M279 106V57h47M279 106v49h47" className="art-wire" />
        <Window x={40} y={72} width={62} height={68}><path d="m23 34-9 8 9 8m13-16 9 8-9 8" className="art-accent" /></Window>
        <rect x="166" y="72" width="68" height="68" rx="18" className="art-panel" /><Spark x={200} y={106} />
        {[39,88,137].map(y => <g key={y}><rect x="326" y={y} width="43" height="36" rx="9" className="art-panel" /><circle cx="347" cy={y+18} r="6" className="art-accent" /></g>)}</>;
      break;
    case 1:
      scene = <><path d="M200 110 98 64m102 46 102-46m-102 46-102 46m102-46 102 46" className="art-wire" />
        {[[98,64],[302,64],[98,156],[302,156]].map(([x,y]) => <g key={`${x}-${y}`}><rect x={x-24} y={y-22} width="48" height="44" rx="12" className="art-panel" /><circle cx={x-8} cy={y-3} r="3" className="art-gold" /><circle cx={x+8} cy={y-3} r="3" className="art-gold" /><path d={`M${x-8} ${y+8}h16`} className="art-line" /></g>)}
        <path d="m200 76 28 12v25c0 17-28 31-28 31s-28-14-28-31V88Z" className="art-panel" /><path d="m188 109 9 9 16-19" className="art-accent" /></>;
      break;
    case 2:
      scene = <><path d="M116 110h47m69 0h48" className="art-wire" /><Document x={58} y={76} /><Database x={165} y={70} /><Window x={280} y={72} width={72} height={82}><circle cx="32" cy="47" r="13" className="art-accent" /><path d="m42 57 13 13" className="art-accent" /></Window><Spark x={248} y={61} /></>;
      break;
    case 3:
      scene = <><Window x={67} y={46} width={266} height={133}><path d="M22 98H244M22 75H244M22 52H244" className="art-grid" /><path d="m22 97 28-13 23 5 30-37 25 15 29-27 24 19 30-24 33 7" className="art-accent" /><path d="m22 111 35-6 29 6 28-16 39 7 28-18 33 5 30-10" className="art-gold-line" /></Window></>;
      break;
    case 4:
      scene = <><Window x={79} y={44} width={242} height={138}>{[43,70,97].map(y => <g key={y}><rect x="20" y={y-7} width="17" height="17" rx="4" className="art-panel" /><path d={`m24 ${y+1} 4 4 6-8`} className="art-accent" /><path d={`M51 ${y+1}h${y===70?115:146}`} className="art-line" /></g>)}</Window><Spark x={336} y={65} /></>;
      break;
    case 5:
      scene = <><Window x={53} y={62} width={112} height={100}><path d="M18 43h73M18 58h52M18 73h65" className="art-line" /></Window><path d="M168 111h60" className="art-wire" /><Spark x={199} y={81} /><Document x={243} y={57} checked /><Document x={308} y={95} checked /></>;
      break;
    case 6:
      scene = <><Document x={60} y={78} checked /><path d="M128 112h54m68 0h40" className="art-wire" /><Database x={183} y={71} /><circle cx="320" cy="112" r="28" className="art-panel" /><path d="m306 111 10 10 20-23" className="art-accent" /></>;
      break;
    case 7:
      scene = <><Window x={58} y={43} width={224} height={137}><rect x="16" y="37" width="99" height="9" rx="4" className="art-gold" /><path d="M16 60h84M16 72h65" className="art-line" />{[16,83,150].map(x => <rect key={x} x={x} y="91" width="56" height="30" rx="5" className="art-panel" />)}<circle cx="174" cy="58" r="21" className="art-accent" /></Window><Window x={267} y={85} width={73} height={101}><path d="m25 43-10 10 10 10m22-20 10 10-10 10" className="art-accent" /></Window></>;
      break;
    case 8:
      scene = <><Window x={119} y={40} width={167} height={145}><circle cx="30" cy="45" r="11" className="art-accent" /><path d="M50 41h59M50 50h41M20 76h126M20 90h111M20 104h118" className="art-line" /><rect x="20" y="119" width="47" height="9" rx="4" className="art-gold" /></Window><Spark x={91} y={91} /><Spark x={315} y={130} /></>;
      break;
    case 9:
      scene = <><Window x={54} y={47} width={292} height={131}>{[32,55,78,101].map((x,i) => <rect key={x} x={x} y={105-i*17} width="14" height={i*17+6} rx="3" className={i%2?'art-gold':'art-fill'} />)}<circle cx="172" cy="75" r="30" className="art-accent" /><path d="M172 45v30h30" className="art-gold-line" />{[[235,96],[246,72],[267,80],[260,54],[226,61],[275,42]].map(([x,y]) => <circle key={x} cx={x} cy={y} r="4" className="art-fill" />)}</Window></>;
      break;
    default:
      scene = <><Database x={51} y={72} /><path d="M121 110h50m58 0h49" className="art-wire" /><rect x="171" y="82" width="58" height="58" rx="13" className="art-panel" /><path d="m185 97 15 15 15-15m-30 15 15 15 15-15" className="art-accent" /><Database x={280} y={72} /><Spark x={315} y={55} /></>;
  }
  return <svg className="project-art" viewBox="0 0 400 220" role="img" aria-label={titles[index]}>
    <circle cx="200" cy="110" r="91" className="art-halo" />
    <ellipse cx="200" cy="187" rx="146" ry="9" className="art-shadow" />
    {scene}
    <circle cx="35" cy="52" r="2" className="art-gold" /><circle cx="365" cy="170" r="3" className="art-fill" />
  </svg>;
}
