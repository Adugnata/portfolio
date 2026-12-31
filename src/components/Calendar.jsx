import React, { useState } from 'react';
import { calendarMonth, months, todayEC } from '../data/calendar';
import '../css/Calendar.css';

const Readings = React.lazy(() => import('./Readings'));

const format = options => new Intl.DateTimeFormat('en-US', { timeZone: 'UTC', ...options });
const short = format({ month: 'short', day: 'numeric' });
const full = format({ dateStyle: 'full' });
const range = format({ month: 'short', year: 'numeric' });

export default function Calendar() {
    const today = todayEC();
    const [{ year, month, day }, setDate] = useState(today);
    const days = calendarMonth(year, month);
    const selected = days[day - 1];
    const sameMonth = year === today.year && month === today.month;
    const highlights = days.filter(item => item.feasts.length || item.fasts.some(f =>
        !f.startsWith('Weekly') && !days[item.day - 2]?.fasts.includes(f)));
    function move(step) {
        const next = month + step;
        setDate({ year: year + Math.floor(next / 13), month: (next + 13) % 13, day: 1 });
    }
    const choose = day => setDate({ year, month, day });
    return (
        <section className="church-calendar" aria-label="Ethiopian Orthodox calendar">
            <div>
                <div className="cal-bar">
                    <div aria-live="polite">
                        <h3>{months[month]} {year}</h3>
                        <small>{range.format(days[0].date)} – {range.format(days.at(-1).date)}</small>
                    </div>
                    <div>
                        <button aria-label="Previous month" onClick={() => move(-1)}>‹</button>
                        <button onClick={() => setDate(today)}>Today</button>
                        <button aria-label="Next month" onClick={() => move(1)}>›</button>
                    </div>
                </div>
                <div className="cal-grid">
                    {['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].map(label => <small key={label}>{label}</small>)}
                    {days.map(item => (
                        <button key={item.day} onClick={() => choose(item.day)}
                            style={item.day === 1 ? { gridColumnStart: item.date.getUTCDay() + 1 } : undefined}
                            aria-label={[item.day, full.format(item.date), ...item.feasts, ...item.fasts].join(', ')}
                            aria-current={sameMonth && today.day === item.day ? 'date' : undefined}
                            aria-pressed={item.day === day}
                            className={[item.fasts.length && 'fast', item.feasts.length && 'feast'].filter(Boolean).join(' ')}>
                            {item.day}<small>{short.format(item.date)}</small>
                        </button>
                    ))}
                </div>
                <div className="cal-key"><span>● Feast or observance</span><span>■ Fast</span></div>
            </div>
            <aside>
                <div className="cal-detail" aria-live="polite">
                    <strong>{months[month].split(' · ')[0]} {day}, {year} E.C.</strong>
                    <small>{full.format(selected.date)}</small>
                    {selected.feasts.map(f => <p key={f}>{f}</p>)}
                    {selected.fasts.map(f => <p key={f}>Fast · {f}</p>)}
                    {!selected.fasts.length && <p>No fast listed</p>}
                </div>
                <React.Suspense fallback={<p>Loading readings…</p>}>
                    <Readings month={month} selected={selected} />
                </React.Suspense>
                <h3>This month</h3>
                {highlights.map(item => (
                    <button className="cal-event" key={item.day} onClick={() => choose(item.day)}>
                        <b>{item.day}</b>
                        <span>{[...item.feasts, ...item.fasts.filter(f => !f.startsWith('Weekly')
                            && !days[item.day - 2]?.fasts.includes(f))].join(' · ')}</span>
                    </button>
                ))}
                {!highlights.length && <p>No major observances listed.</p>}
                <p className="cal-note">Selected feasts and fasts. Check your parish for local observances.
                    {' '}<a href="https://www.ethiopianorthodox.org/english/calendar.html">Church calendar ↗</a></p>
            </aside>
        </section>
    );
}
