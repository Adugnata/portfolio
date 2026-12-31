import React from 'react';
import { months } from '../data/calendar';
import { Link } from 'react-router-dom';
import misbak from '../data/misbak.json';
import { fixed, season } from '../data/gitsawe.json';

// Sinq keys are Ethiopian DD-MM. Seasonal references are relative to Fasika.
const twoDigits = value => String(value).padStart(2, '0');

export default function Readings({ month, selected }) {
    const { day, daysFromFasika, date } = selected;
    const special = season[daysFromFasika];
    const key = twoDigits(day) + '-' + twoDigits(month + 1);
    const regular = fixed[key];
    const verses = special ? misbak.season[daysFromFasika] : misbak.fixed[key];
    const checkService = special || date.getUTCDay() === 0 || (daysFromFasika >= -7 && daysFromFasika < 0);
    return (
        <section className="readings" aria-label="Daily Gitsawe">
            <div aria-live="polite" aria-atomic="true">
                <h3>Daily readings · <span lang="am">ግጻዌ</span></h3>
                <small>{special ? 'Seasonal' : 'Fixed-date'} references · {months[month].split(' · ')[0]} {day} E.C.</small>
                {checkService && <p>Sunday and feast-day readings may differ. Confirm the service with your parish.</p>}
                <dl>
                    {Object.entries(special ?? regular).map(([label, value]) => (
                        <div key={label}>
                            <dt>{label}</dt>
                            {label === 'Misbak' ? value.split(' / ').map((reference, index) => (
                                <dd className="misbak" key={index}>
                                    {reference}
                                    <span lang="gez">{verses[index]}</span>
                                </dd>
                            )) : <dd>{value}</dd>}
                        </div>
                    ))}
                </dl>
            </div>
            <Link to="/spirit?view=readings&collection=bible">Ethiopian Orthodox Bible · መጽሐፍ ቅዱስ →</Link>
            <Link to="/spirit?view=readings&collection=dawit">Psalms of David · መዝሙረ ዳዊት →</Link>
            <Link to="/spirit?view=readings&collection=kidassie">Divine Liturgy · ቅዳሴ →</Link>
            <p>References and Ge’ez Misbak from <a href="https://github.com/natinael96/EOTCDevAPI/tree/master/data">Sinq via EOTCDev</a>
                {' · '}<a href="/gitsawe-license.txt">License</a></p>
        </section>
    );
}
