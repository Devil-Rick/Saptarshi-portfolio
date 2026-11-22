import { useLayoutEffect, useRef, useState } from 'react';
import { projects, filters, matchesFilter } from '../data';
import ProjectArtwork from './ProjectArtwork';

export function Tags({ values }) {
  return <div className="tg2">{values.map(value => <span key={value}>{value}</span>)}</div>;
}

export function ProjectGrid({ indices, onOpen, showArtwork = false }) {
  return <div className="g3 grid grid-cols-1 min-[641px]:grid-cols-2 min-[1001px]:grid-cols-3 gap-[18px] items-stretch">
    {indices.map(index => {
      const p = projects[index];
      return <article key={index} className="card pc rv" tabIndex={0} role="button" aria-label={`View details: ${p[0]}`}
        onClick={() => onOpen(indices, index)} onKeyDown={event => {
          if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); onOpen(indices, index); }
        }}>
        <div className={showArtwork ? 'v project-cover' : `v v${p[5]}`}>
          {showArtwork && <ProjectArtwork index={index} />}
          {p[9] && <span className="per">{p[9]}</span>}
        </div>
        <div className="pb"><span className={`org o-${p[7]}`}><i />{p[6]}</span>
          <h3>{p[0]}</h3><p>{p[3]}</p><Tags values={p[4]} />
          <div className="mt"><span>{p[2]}</span><span className="go">Details →</span></div>
        </div>
      </article>;
    })}
  </div>;
}

export function ProjectBrowser({ onOpen }) {
  const [filter, setFilter] = useState('all');
  const container = useRef(null);
  const indices = projects.flatMap((p, i) => matchesFilter(p, filter) ? [i] : []);
  useLayoutEffect(() => {
    const move = () => {
      const button = container.current?.querySelector('button.on');
      const indicator = container.current?.querySelector('.seg-ind');
      if (button && indicator) {
        indicator.style.width = `${button.offsetWidth}px`;
        indicator.style.height = `${button.offsetHeight}px`;
        indicator.style.transform = `translate(${button.offsetLeft}px, ${button.offsetTop}px)`;
      }
    };
    move();
    const observer = new ResizeObserver(move);
    observer.observe(container.current);
    document.fonts?.ready.then(move);
    return () => observer.disconnect();
  }, [filter]);
  return <>
    <div className="tb"><div ref={container} className="seg" role="group" aria-label="Filter projects" onKeyDown={event => {
      if (!['ArrowRight', 'ArrowLeft', 'Home', 'End'].includes(event.key)) return;
      event.preventDefault();
      let i = filters.findIndex(([id]) => id === filter);
      i = event.key === 'Home' ? 0 : event.key === 'End' ? filters.length - 1 : (i + (event.key === 'ArrowRight' ? 1 : -1) + filters.length) % filters.length;
      setFilter(filters[i][0]);
      container.current.querySelectorAll('button')[i].focus();
    }}>
      <span className="seg-ind" aria-hidden="true" />
      {filters.map(([id, label]) => <button key={id} type="button" aria-pressed={filter === id} className={filter === id ? 'on' : ''} onClick={() => setFilter(id)}>
        {label}<em>{projects.filter(p => matchesFilter(p, id)).length}</em>
      </button>)}
    </div></div>
    <p className="cnt" aria-live="polite">Showing {indices.length} of {projects.length} projects</p>
    <ProjectGrid indices={indices} onOpen={onOpen} showArtwork />
  </>;
}
