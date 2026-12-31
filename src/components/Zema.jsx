import React from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { collections } from '../data/zema';

import Calendar from './Calendar';
import { calendarMonth, todayEC } from '../data/calendar';

const Readings = React.lazy(() => import('./Readings'));

function DailyReadings() {
    const { year, month, day } = todayEC();
    const selected = calendarMonth(year, month)[day - 1];
    return (
        <div className="daily-library">
            <h2 className="collection-heading">{selected.date.toLocaleDateString('en-US', { dateStyle: 'full', timeZone: 'UTC' })}</h2>
            <React.Suspense fallback={<p>Loading readings…</p>}>
                <Readings month={month} selected={selected} />
            </React.Suspense>
        </div>
    );
}

const chants = collections.filter(item => !item.readingsOnly);
const readings = [
    { id: 'daily', title: 'Daily Readings', am: 'የዕለቱ ንባባት', readingsOnly: true },
    {
        id: 'bible', title: 'Ethiopian Orthodox Bible', am: 'መጽሐፍ ቅዱስ', readingsOnly: true,
        description: 'Ethiopian Orthodox Bible · ሰማንያ አሐዱ መጽሐፍ ቅዱስ',
        items: [],
    },
    ...collections.filter(item => item.readingsOnly || item.books || item.bookGroups || item.slides)
];

function libraryUrl(isReading, id) {
    const query = new URLSearchParams();
    if (isReading) query.set('view', 'readings');
    if (id) query.set('collection', id);
    return '/spirit' + (query.size ? '?' + query : '');
}

export default function Zema() {
    const [params] = useSearchParams();
    const calendar = params.get('view') === 'calendar';
    const selected = [...readings, ...chants].find(item => item.id === params.get('collection'));
    // Older bookmarks only specify a collection.
    const isReading = params.get('view') === 'readings' || Boolean(selected?.readingsOnly);
    const library = isReading ? readings : chants;
    const current = library.includes(selected) ? selected : library[0];
    const shared = !calendar && chants.includes(current) && readings.includes(current) ? current.id : null;
    return (
        <section className="selected-work spirit-page">
            <div className="spirit-mural" aria-hidden="true" />
            <h1 className="section-title">Ethiopian Orthodox Tewahedo</h1>
            <nav className="spirit-views" aria-label="Spirit">
                <Link to={libraryUrl(false, shared)} aria-current={!calendar && !isReading ? 'page' : undefined}>Zema <span lang="am">ዜማ</span></Link>
                <Link to={libraryUrl(true, shared)} aria-current={!calendar && isReading ? 'page' : undefined}>Readings <span lang="am">ንባባት</span></Link>
                <Link to="/spirit?view=calendar" aria-current={calendar ? 'page' : undefined}>Calendar <span lang="am">ቀን መቁጠሪያ</span></Link>
            </nav>
            {calendar ? <Calendar /> : <Library current={current} library={library} isReading={isReading} />}
        </section>
    );
}

function Library({ current, library, isReading }) {
    const navigate = useNavigate();
    const title = item => (isReading && item.readingTitle) || item.title;
    const showItems = !isReading || current.readingsOnly;
    return (
        <>
            <select className="collection-picker" aria-label={isReading ? 'Choose a reading collection' : 'Choose a Zema collection'}
                value={current.id} onChange={event => navigate(libraryUrl(isReading, event.target.value))}>
                {library.map(item => (
                    <option key={item.id} value={item.id}>{title(item)} · {item.am}</option>
                ))}
            </select>
            <nav className={isReading ? "collections reading-collections" : "collections"} aria-label={isReading ? 'Reading collections' : 'Zema and study collections'}>
                {library.map(item => (
                    <Link key={item.id} to={libraryUrl(isReading, item.id)}
                        aria-current={current === item ? 'page' : undefined}>
                        {title(item)} <span lang="am">{item.am}</span>
                    </Link>
                ))}
            </nav>
            <div aria-live="polite">
                {current.id === 'daily' && <DailyReadings />}
                {current.id === 'bible' && <BibleReader />}
                {isReading && current.id !== 'diresane-michael' && <CollectionPdfReader key={current.id} collection={current} />}
                {current.id === 'diresane-michael' && <MichaelReader items={current.items} />}
                {isReading && current.readingMedia && <Resources title="Listen" items={current.readingMedia} />}
                {isReading && current.bookGroups && <Notation groups={current.bookGroups} />}
                {isReading && current.books && <Resources title={title(current) + ' · ' + current.am} items={current.books} />}
                {isReading && current.slides && <Resources title="Divine Liturgy slides in English" items={current.slides} />}
                {showItems && current.archive && <Resources title={current.archiveTitle} items={current.archive} />}
                {showItems && current.additional && <Resources title="Seasons, commemorations and Mehatew" items={current.additional} />}
                {showItems && current.items && <Resources title={current.description} items={current.items} />}
                {current.note && <p className="cal-note">{current.note}</p>}
            </div>
        </>
    );
}

function BibleReader() {
    return (
        <section className="bible-reader" aria-label="Ethiopian Orthodox Bible reference">
            <h3 className="collection-heading">Ethiopian Orthodox Bible · <span lang="am">መጽሐፍ ቅዱስ</span></h3>
            <p>The Ethiopian Orthodox Tewahedo Church describes its canon as 81 books.</p>
            <a href="https://www.ethiopianorthodox.org/english/canonical/books.html" target="_blank" rel="noopener noreferrer">
                Church reference · Canon of Scripture ↗
            </a>
            <p>A verified complete digital edition has not yet been added to this reader.</p>
        </section>
    );
}

function CollectionPdfReader({ collection }) {
    const documents = [
        ...(collection.books || []),
        ...(collection.slides || []),
        ...(collection.bookGroups || []).flatMap(group => group.items),
        ...(collection.items || []),
        ...(collection.archive || []),
        ...(collection.additional || [])
    ].filter(item => /\.pdf(?:$|[?#])/i.test(item.url));
    const unique = [...new Map(documents.map(item => [item.url, item])).values()];
    const [index, setIndex] = React.useState(0);
    const selected = unique[index];
    if (!selected) return null;
    return (
        <section className="michael-reader" aria-label="Collection PDF reader">
            <h3 className="collection-heading">PDF reader · <span lang="am">መጽሐፍ</span></h3>
            {unique.length > 1 && <>
                <label htmlFor="collection-pdf">Choose a document</label>
                <select id="collection-pdf" value={index} onChange={event => setIndex(Number(event.target.value))}>
                    {unique.map((item, i) => <option key={item.url} value={i}>{item.title} {item.am}</option>)}
                </select>
            </>}
            <p>{selected.title} {selected.am}</p>
            <object key={selected.url} data={selected.url} type="application/pdf" aria-label={selected.title + ' PDF'}>
                <p>Preview unavailable. <a href={selected.url} target="_blank" rel="noopener noreferrer">Open PDF</a></p>
            </object>
            <a href={selected.url} target="_blank" rel="noopener noreferrer">Open PDF in a new tab ↗</a>
        </section>
    );
}

function MichaelReader({ items }) {
    const [month, setMonth] = React.useState(0);
    const selected = items[month];
    return (
        <section className="michael-reader" aria-label="Homilies on the Archangel Michael PDF reader">
            <h3 className="collection-heading">Homilies on the Archangel Michael · <span lang="am">ድርሳነ ሚካኤል</span></h3>
            <label htmlFor="michael-month">Ethiopian month</label>
            <select id="michael-month" value={month} onChange={event => setMonth(Number(event.target.value))}>
                {items.map((item, index) => <option key={item.folio} value={index}>{item.title} · {item.am}</option>)}
            </select>
            <p>Ge’ez monthly reading · British Library, Or 615, ff. {selected.folio}–{selected.endFolio}</p>
            <object key={selected.pdf} data={selected.pdf} type="application/pdf" aria-label={selected.title + ' Ge’ez manuscript PDF'}>
                <p>Your browser cannot display PDFs. <a href={selected.pdf}>Open PDF</a></p>
            </object>
            <small>Each PDF ends before the next section begins. Recordings are listed below.</small>
            <details className="inline-pdf">
                <summary>Opening folios · f.1r–1v · መቅድም</summary>
                <p>Manuscript front matter before Hidar. These folios are mostly blank and exclude f.2r.</p>
                <object data="/michael/opening-f1r-f1v.pdf" type="application/pdf" aria-label="Opening folios PDF">
                    <a href="/michael/opening-f1r-f1v.pdf">Open PDF</a>
                </object>
            </details>
        </section>
    );
}

function Notation({ groups }) {
    const [search, setSearch] = React.useState('');
    const query = search.trim().toLowerCase();
    const matches = entry => (entry.title + ' ' + entry.am).toLowerCase().includes(query);
    const results = groups.map(group => matches(group) ? group : {
        ...group, items: group.items.filter(matches)
    }).filter(group => group.items.length);

    return (
        <section className="notation" aria-label="Akuakuam PDFs">
            <h3 className="collection-heading">Akuakuam notation · <span lang="am">መድለወ አልባብ</span></h3>
            <input type="search" value={search} onChange={event => setSearch(event.target.value)}
                aria-label="Search Akuakuam PDFs" placeholder="Search by month, feast or season" />
            <p role="status">{results.reduce((total, group) => total + group.items.length, 0)} PDFs
                {query ? ' found' : ' · Page numbers follow the printed book.'}</p>
            {results.map((group, index) => (
                <details key={group.title + Boolean(query)} open={Boolean(query) || index === 0}>
                    <summary>{group.title} · <span lang="am">{group.am}</span></summary>
                    <Resources items={group.items} />
                </details>
            ))}
        </section>
    );
}

function InlinePdf({ url, title }) {
    const [open, setOpen] = React.useState(false);
    return (
        <details className="inline-pdf" onToggle={event => setOpen(event.currentTarget.open)}>
            <summary>Read PDF · {title}</summary>
            {open && <object data={url} type="application/pdf" aria-label={title + ' PDF'}>
                <p>PDF preview unavailable. <a href={url} target="_blank" rel="noopener noreferrer">Open PDF</a></p>
            </object>}
            <a href={url} target="_blank" rel="noopener noreferrer">Open PDF in a new tab ↗</a>
        </details>
    );
}

function YoutubePlayer({ url, title }) {
    const [playing, setPlaying] = React.useState(false);
    let id;
    try {
        const link = new URL(url);
        if (['www.youtube.com', 'youtube.com'].includes(link.hostname) && link.pathname === '/watch') {
            id = link.searchParams.get('v');
        } else if (link.hostname === 'youtu.be') {
            id = link.pathname.slice(1);
        }
    } catch { return null; }
    if (!id || !/^[A-Za-z0-9_-]{11}$/.test(id)) return null;
    return (
        <div className="youtube-player">
            <button type="button" aria-expanded={playing} onClick={() => setPlaying(!playing)}>
                {playing ? 'Close player' : 'Play here'} · {title}
            </button>
            {playing && <iframe
                src={'https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1'}
                title={title + ' · YouTube player'}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
            />}
        </div>
    );
}

function Resources({ title, items }) {
    return (
        <>
            {title && <h3 className="collection-heading">{title}</h3>}
            <ul className="recordings">
                {items.map(item => (
                    <li key={item.url} className={item.manuscript ? "monthly-reading" : undefined}>
                        <a href={item.url} target="_blank" rel="noopener noreferrer">
                            <span>{item.am && <span lang="am">{item.am}</span>} {item.title}
                                {item.feasts && <small>{item.feasts}</small>}
                                <small>{item.source}</small></span>
                            <span aria-hidden="true">↗</span>
                        </a>
                        <YoutubePlayer url={item.url} title={item.title} />
                        {/\.pdf(?:$|[?#])/i.test(item.url) && <InlinePdf url={item.url} title={item.title} />}
                        {item.manuscript && (
                            <a href={item.manuscript} target="_blank" rel="noopener noreferrer"
                                aria-label={'Read ' + item.title + ' in the British Library manuscript, folio ' + item.folio}>
                                Read · f. {item.folio} ↗
                            </a>
                        )}
                    </li>
                ))}
            </ul>
        </>
    );
}
