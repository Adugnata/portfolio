import React from 'react';
import { MemoryRouter } from 'react-router-dom';
import { cleanup, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, expect, test } from 'vitest';
import * as matchers from '@testing-library/jest-dom/matchers';
import App from './App';

expect.extend(matchers);

afterEach(() => {
    cleanup();
    window.history.replaceState({}, '', '/');
});

test('links from the homepage to the current Walmart role', async () => {
    render(<App />);

    expect(document.title).toBe('Tesfamichael Adugna | Sr. Software Engineer');
    expect(screen.getByRole('banner')).not.toHaveTextContent('Tesfamichael Adugna');
    expect(screen.getByRole('link', { name: 'Home' })).toHaveAttribute('href', '/');
    expect(screen.getByRole('heading', { level: 1, name: 'Sr. Software Engineer' })).toBeInTheDocument();
    expect(screen.getAllByText('Sr. Software Engineer', { exact: true })).toHaveLength(1);
    const intro = screen.getByRole('region', { name: 'Sr. Software Engineer' });
    expect(intro).toHaveTextContent('microservices and distributed systems for retail, telecommunications, and banking');
    expect(intro).toHaveTextContent('5K to ultramarathons');
    expect(intro).toHaveTextContent('strength training, and tennis');
    expect(intro).toHaveTextContent('Ethiopian Orthodox chant (Zema)');
    expect(intro).not.toHaveTextContent(/government|years of experience/i);
    expect(screen.queryByRole('heading', { name: 'Tesfamichael Adugna' })).not.toBeInTheDocument();
    expect(screen.queryByText('Current role', { exact: true })).not.toBeInTheDocument();
    expect(screen.getByRole('link', { name: /^Mind/ })).toHaveAttribute('href', '/mind');

    await userEvent.click(screen.getByRole('link', { name: 'View experience' }));

    expect(await screen.findByRole('heading', { name: 'Recent Experience' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Senior Software Engineer' })).toBeInTheDocument();
    expect(screen.getByText(/distributed rate-limiting services with Go and Redis/i)).toBeInTheDocument();
    expect(screen.getByText('Walmart Global Tech', { exact: true })).toBeInTheDocument();
    expect(screen.getByText('Mar 2026 – Present')).toBeInTheDocument();
    expect(screen.getByText('Herndon, Virginia')).toBeInTheDocument();
    expect(screen.getByText('Jan 2023 – Feb 2025')).toBeInTheDocument();
});

test('opens the public athlete profile and browses church collections', async () => {
    render(<App />);
    await userEvent.click(screen.getByRole('link', { name: /^Body/ }));
    expect(await screen.findByRole('link', { name: /Strava/ })).toHaveAttribute('href', 'https://www.strava.com/athletes/36017722');
    await userEvent.click(screen.getByRole('link', { name: /^Spirit/ }));
    expect(await screen.findByRole('link', { name: /Timket · Epiphany/ })).toHaveAttribute('href', 'https://www.youtube.com/watch?v=z-w-mDN-z1I');
    for (const category of ['Kidassie', 'Se’atat', 'Qine']) {
        const name = new RegExp('^' + category + ' ');
        await userEvent.click(screen.getByRole('link', { name }));
        expect(await screen.findByRole('link', { name, current: 'page' })).toBeInTheDocument();
        expect(screen.getAllByText('EthiopianOrthodox.org').length).toBeGreaterThan(0);
    }
});

test('selects all seven days of Wudassie Mariam from the mobile picker', async () => {
    window.history.replaceState({}, '', '/spirit?collection=digua');
    render(<App />);
    const picker = screen.getByRole('combobox');
    expect(picker).toHaveValue('digua');
    await userEvent.selectOptions(picker, 'wudassie-mariam');
    expect(await screen.findByText('Wudassie Mariam Zema by day')).toBeInTheDocument();
    expect(screen.getAllByRole('link', { name: /YouTube/ })).toHaveLength(7);
    expect(window.location.search).toContain('collection=wudassie-mariam');
});

test('calendar month navigation returns to today', async () => {
    window.history.replaceState({}, '', '/spirit?view=calendar');
    render(<App />);
    const today = screen.getByRole('button', { current: 'date' });
    const label = today.getAttribute('aria-label');
    await userEvent.click(screen.getByRole('button', { name: 'Next month' }));
    expect(screen.queryByRole('button', { current: 'date' })).toBeNull();
    await userEvent.click(screen.getByRole('button', { name: 'Today' }));
    expect(screen.getByRole('button', { current: 'date' })).toHaveAttribute('aria-label', label);
});

test('the background mural stays within Spirit across both views', async () => {
    const { container } = render(<App />);
    const mural = () => container.querySelector('.spirit-mural');
    expect(mural()).toBeNull();
    expect(screen.queryByRole('img')).toBeNull();
    await userEvent.click(screen.getByRole('link', { name: /^Spirit/ }));
    await screen.findByRole('heading', { name: 'Ethiopian Orthodox Tewahedo' });
    expect(mural()).toBeInTheDocument();
    await userEvent.click(screen.getByRole('link', { name: /^Calendar/ }));
    await screen.findByRole('button', { name: 'Today' });
    expect(mural()).toBeInTheDocument();
    await userEvent.click(screen.getByRole('link', { name: /^Body/ }));
    await screen.findByRole('link', { name: /Strava/ });
    expect(mural()).toBeNull();
});

test('Kidassie keeps recordings in Zema and slide PDFs in Readings', async () => {
    window.history.replaceState({}, '', '/spirit?collection=kidassie');
    render(<App />);
    expect(screen.queryByRole('link', { name: /Full liturgy in English/ })).toBeNull();
    expect(screen.getByRole('link', { name: /Chanted liturgy/ })).toBeInTheDocument();
    await userEvent.click(screen.getByRole('link', { name: /^Readings/ }));
    await screen.findByRole('heading', { name: 'Divine Liturgy slides in English' });
    const slides = screen.getAllByRole('link', { name: /PDF · EthiopianOrthodox/ });
    expect(slides).toHaveLength(9);
    for (const slide of slides) {
        expect(slide.pathname).toMatch(/^\/books\/.+\.pdf$/);
    }
    expect(screen.getByRole('link', { name: /Full liturgy in English/ }).pathname).toMatch(/^\/books\/.+\.pdf$/);
    expect(screen.getByRole('link', { name: /Full liturgy in Ge’ez and Amharic/ }).pathname).toMatch(/^\/books\/.+\.pdf$/);
    expect(screen.queryByRole('link', { name: /Chanted liturgy/ })).toBeNull();
});

test('Mind lists the submission without exposing the private journal dashboard', () => {
    window.history.replaceState({}, '', '/mind');
    render(<App />);
    expect(screen.getByRole('heading', { name: 'Machine learning for epidemic modeling' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Deterministic Guardrails/ })).toBeInTheDocument();
    expect(screen.getByText(/ISSA Journal · Manuscript submitted/)).toBeInTheDocument();
    expect(document.querySelector('a[href*="mySubmissions"]')).toBeNull();
});

test('calendar readings follow the selected day', async () => {
    window.history.replaceState({}, '', '/spirit?view=calendar');
    render(<App />);
    const readings = await screen.findByRole('region', { name: 'Daily Gitsawe' });
    await userEvent.click(screen.getByRole('button', { name: /^1, / }));
    const first = readings.textContent;
    await userEvent.click(screen.getByRole('button', { name: /^2, / }));
    expect(readings.textContent).not.toBe(first);
    expect(readings).toHaveTextContent('Misbak');
    expect(readings).toHaveTextContent('Gospel');
});

test('the blog distinguishes delivery, analytics and the retired form', () => {
    window.history.replaceState({}, '', '/blog');
    render(<App />);
    const diagram = screen.getByRole('figure', { name: 'Portfolio architecture' });
    expect(screen.getByAltText(/Original AWS diagram/)).toHaveAttribute('src', expect.stringContaining('architecture.png'));
    expect(diagram).toHaveTextContent(/Google tag.*Google Analytics 4.*Private reports/);
    expect(diagram).toHaveTextContent(/Original contact form · Retired/);
    expect(screen.getByText(/I removed the form/)).toBeInTheDocument();
});

test('Digua and Tsome Digua include distinct seasonal and weekly archives', async () => {
    window.history.replaceState({}, '', '/spirit?collection=digua');
    render(<App />);
    expect(screen.getAllByRole('link', { name: /Zemene .*EthiopianOrthodox/ })).toHaveLength(4);
    expect(screen.queryByRole('link', { name: /Introduction to the Hymnal/ })).toBeNull();
    await userEvent.click(screen.getByRole('link', { name: /^Readings/ }));
    await screen.findByRole('link', { name: /Introduction to the Hymnal/ });
    await userEvent.click(screen.getByRole('link', { name: /^Zema/ }));
    await screen.findByRole('combobox', { name: 'Choose a Zema collection' });
    await userEvent.selectOptions(screen.getByRole('combobox'), 'tsome-digua');
    const weeks = await screen.findAllByRole('link', { name: /Week [1-8] ·/ });
    expect(new Set(weeks.map(link => link.href)).size).toBe(8);
    expect(weeks[7]).toHaveTextContent('Hosanna');
    expect(screen.getByRole('link', { name: /Anketse Haleta/ })).toBeInTheDocument();
    await userEvent.click(screen.getByRole('link', { name: /^Readings/ }));
    await screen.findByRole('link', { name: /233-page PDF/ });
});

test('Tahsas 14 shows the Ge’ez Misbak and changes it for Fasika', async () => {
    const { default: Readings } = await import('./components/Readings');
    const { calendarMonth } = await import('./data/calendar');
    const page = render(<Readings month={3} selected={calendarMonth(2019, 3)[13]} />, { wrapper: MemoryRouter });
    const verse = screen.getByText(/ወሌሊትኒ ብሩህ/);
    expect(verse).toHaveAttribute('lang', 'gez');
    expect(verse.closest('dd')).toHaveTextContent('Psalm 138:12–13');
    page.rerender(<Readings month={7} selected={calendarMonth(2019, 7)[23]} />);
    expect(verse.closest('dd')).toHaveTextContent('Psalm 117:24–25');
    expect(screen.queryByText(/ወሌሊትኒ ብሩህ/)).toBeNull();
});

test.each([
    ['seatat', /Book of Hours · 79-page PDF/],
    ['wudassie-mariam', /Praises of Mary · Commentary/],
    ['dawit', /Ge’ez Psalter/]
])('%s links directly to its PDF', async (collection, name) => {
    window.history.replaceState({}, '', '/spirit?view=readings&collection=' + collection);
    render(<App />);
    const link = await screen.findByRole('link', { name });
    expect(link.pathname).toMatch(/^\/books\/.+\.pdf$/);
});

test('Akuakuam covers the monthly archives, seasonal collections and feast videos', () => {
    window.history.replaceState({}, '', '/spirit?collection=akuakuam');
    render(<App />);
    const archive = screen.getAllByRole('link', { name: /EthiopianOrthodox.org/ });
    expect(new Set(archive.map(link => link.href)).size).toBe(17);
    expect(archive[11]).toHaveTextContent('Pagumen');
    expect(archive[11]).toHaveTextContent('Raphael');
    expect(screen.getByRole('link', { name: /Lenten Qinewat/ })).toBeInTheDocument();
    expect(screen.getAllByRole('link', { name: /YouTube/ })).toHaveLength(15);
});

test('header disclosures close on Escape and outside clicks, and link to certifications', async () => {
    render(<App />);
    const engineering = screen.getByRole('button', { name: 'Engineering' });
    const life = screen.getByRole('button', { name: 'Life' });
    await userEvent.click(engineering);
    await userEvent.tab();
    expect(screen.getByRole('link', { name: 'Experience' })).toHaveFocus();
    await userEvent.keyboard('{Escape}');
    expect(engineering).toHaveFocus();
    expect(engineering).toHaveAttribute('aria-expanded', 'false');
    await userEvent.click(life);
    await userEvent.click(screen.getByRole('main'));
    expect(life).toHaveAttribute('aria-expanded', 'false');
    await userEvent.click(engineering);
    await userEvent.click(screen.getByRole('link', { name: 'Certifications' }));
    expect(window.location.pathname + window.location.hash).toBe('/certifications');
    await waitFor(() => expect(engineering).toHaveClass('active'));
    expect(engineering).toHaveAttribute('aria-expanded', 'false');
});

test('mobile menu folds after choosing a Life section and Writing links to research', async () => {
    render(<App />);
    const menu = screen.getByRole('button', { name: 'Menu' });
    await userEvent.click(menu);
    await userEvent.click(screen.getByRole('button', { name: 'Engineering' }));
    const life = screen.getByRole('button', { name: 'Life' });
    await userEvent.click(life);
    expect(screen.queryByRole('link', { name: 'Experience' })).toBeNull();
    await userEvent.click(screen.getByRole('link', { name: 'Spirit' }));
    expect(menu).toHaveAttribute('aria-expanded', 'false');
    await waitFor(() => expect(life).toHaveClass('active'));
    expect(window.location.pathname).toBe('/spirit');
    await userEvent.click(menu);
    await userEvent.click(screen.getByRole('link', { name: 'Writing' }));
    expect(window.location.pathname).toBe('/blog');
    await userEvent.click(await screen.findByRole('link', { name: /Research & publications/ }));
    expect(window.location.pathname).toBe('/mind');
    await waitFor(() => expect(document.getElementById('selected-work-title')).toBeInTheDocument());
});

test('Skills and Certifications have separate pages and active links', async () => {
    window.history.replaceState({}, '', '/skills');
    render(<App />);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Skills');
    expect(screen.getByRole('heading', { name: 'Machine learning & data science' })).toBeInTheDocument();
    expect(screen.queryByText('Terraform Associate')).toBeNull();
    const engineering = screen.getByRole('button', { name: 'Engineering' });
    await userEvent.click(engineering);
    expect(screen.getByRole('link', { name: 'Skills', current: 'page' })).toHaveAttribute('href', '/skills');
    await userEvent.click(screen.getByRole('link', { name: 'Certifications' }));
    expect(await screen.findByRole('heading', { name: 'Certifications', level: 1 })).toBeInTheDocument();
    expect(screen.getAllByRole('listitem')).toHaveLength(6);
    expect(screen.queryByRole('heading', { name: 'API security' })).toBeNull();
    await userEvent.click(engineering);
    expect(screen.getByRole('link', { name: 'Certifications', current: 'page' })).toHaveAttribute('href', '/certifications');
    expect(screen.getByRole('link', { name: 'Skills' })).not.toHaveAttribute('aria-current');
});

test('old certification bookmarks redirect to the standalone page', async () => {
    window.history.replaceState({}, '', '/skills#certifications-title');
    render(<App />);
    expect(await screen.findByText('Terraform Associate')).toBeInTheDocument();
    expect(window.location.pathname).toBe('/certifications');
    expect(window.location.hash).toBe('');
});

test('Education groups four degrees by university and omits graduation years', () => {
    window.history.replaceState({}, '', '/education');
    render(<App />);
    expect(screen.getAllByRole('heading', { level: 2 })).toHaveLength(3);
    expect(screen.getAllByRole('heading', { level: 3 })).toHaveLength(4);
    expect(screen.getByText('Computer Science, BSc').closest('article')).toHaveTextContent('With Great Distinction');
    expect(screen.getByText('Business Administration and Information Systems, BA').closest('article')).toHaveTextContent('With Great Distinction');
    const thesis = screen.getByRole('link', { name: /Epidemic Model Quantification/ });
    expect(thesis.closest('article')).toHaveTextContent('Computer Science and Networking, MS');
    expect(thesis.href).toMatch(/^https:\/\/etd\.adm\.unipi\.it\//);
    expect(screen.getByRole('main')).not.toHaveTextContent(/\b(19|20)\d{2}\b/);
});

test('Education shows selected courses under the correct master’s degree without grades', () => {
    window.history.replaceState({}, '', '/education');
    render(<App />);
    const miu = screen.getByText('Computer Science, MS').closest('article');
    const pisa = screen.getByText('Computer Science and Networking, MS').closest('article');
    for (const course of ['High Performance Computing', 'Teletraffic Engineering', 'Software Engineering']) {
        expect(pisa).toContainElement(screen.getByText(course));
    }
    for (const course of ['Software Architecture', 'Machine Learning', 'Cloud Computing']) {
        expect(miu).toContainElement(screen.getByText(course));
    }
    expect(screen.getAllByText('Selected coursework')).toHaveLength(2);
    for (const list of screen.getAllByRole('list')) {
        expect(list).not.toHaveTextContent(/GPA|grade|\d|[A-F][+-]/i);
    }
});

test('the joint master’s links both institutions and eight distinct Pisa course pages', () => {
    window.history.replaceState({}, '', '/education');
    render(<App />);
    expect(screen.getByRole('link', { name: 'University of Pisa' })).toHaveAttribute('href', 'https://www.unipi.it/en/');
    expect(screen.getByRole('link', { name: 'Sant’Anna School of Advanced Studies' })).toHaveAttribute('href', 'https://www.santannapisa.it/en');
    const degree = screen.getByText('Joint master’s degree').closest('article');
    expect(degree).toHaveTextContent('Computer Science and Networking, MS');
    const urls = Array.from(degree.querySelectorAll('li a'), link => link.href);
    expect(new Set(urls).size).toBe(8);
    for (const url of urls) expect(url).toMatch(/^https:\/\/esami\.unipi\.it\/esami2\/programma\.php\?pg=ects&c=\d+$/);
});

test('Education links the MIU and Addis Ababa University names to their official sites', () => {
    window.history.replaceState({}, '', '/education');
    render(<App />);
    expect(screen.getByRole('link', { name: 'Maharishi International University' })).toHaveAttribute('href', 'https://www.miu.edu/');
    expect(screen.getByRole('link', { name: 'Addis Ababa University' })).toHaveAttribute('href', 'https://www.aau.edu.et/');
});

test.each([
    ['body', '', /Running & training/],
    ['mind', '', /Research & Publications/],
    ['spirit', 'view=calendar', /Ethiopian Orthodox Tewahedo/],
    ['spirit', 'collection=digua', /Ethiopian Orthodox Tewahedo/]
])('old %s bookmarks open a dedicated page and preserve %s', async (section, query, heading) => {
    window.history.replaceState({}, '', '/?section=' + section + (query ? '&' + query : ''));
    render(<App />);
    await screen.findByRole('heading', { level: 1, name: heading });
    expect(window.location.pathname).toBe('/' + section);
    expect(window.location.search).toBe(query ? '?' + query : '');
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
    expect(screen.queryByText('Sr. Software Engineer')).toBeNull();
    expect(document.querySelector('.chapters [aria-current]')).toHaveAttribute('href', '/' + section);
});

test('Body covers running distances and other activities, with a keyboard-accessible return home', async () => {
    window.history.replaceState({}, '', '/body');
    render(<App />);
    const distances = screen.getByRole('list', { name: 'Distances I run' });
    expect(Array.from(distances.children, item => item.textContent)).toEqual([
        '5K', '10K', 'Half marathon', 'Marathon', 'Ultramarathon'
    ]);
    const page = screen.getByRole('main');
    for (const activity of ['swimming', 'cycling', 'rock climbing', 'calisthenics', 'gym', 'hiking',
        'tennis', 'table tennis', 'pool', 'foosball', 'bowling']) {
        expect(page.textContent.toLowerCase()).toContain(activity);
    }
    expect(document.title).toContain('Running & training');
    const home = screen.getByRole('link', { name: 'Home' });
    home.focus();
    await userEvent.keyboard('{Enter}');
    await screen.findByRole('heading', { name: 'Sr. Software Engineer' });
    await waitFor(() => expect(page).toHaveFocus());
});

test('homepage sky switches between stars and the golden sun and respects the selection on return', async () => {
    const { container } = render(<App />);
    expect(container.querySelector('.spark')).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'Switch to daylight' }));
    expect(container.querySelector('.terrain circle[fill="#E5B84B"]')).toBeInTheDocument();
    expect(container.querySelector('.spark')).toBeNull();
    await userEvent.click(screen.getByRole('link', { name: /^Body/ }));
    await screen.findByRole('link', { name: /Strava/ });
    expect(screen.queryByRole('button', { name: 'Switch to night' })).toBeNull();
    await userEvent.click(screen.getByRole('link', { name: 'Home' }));
    await userEvent.click(await screen.findByRole('button', { name: 'Switch to night' }));
    expect(container.querySelector('.spark')).toBeInTheDocument();
});

test('Homilies on the Archangel Michael pairs twelve monthly recordings with manuscript folios', async () => {
    window.history.replaceState({}, '', '/spirit');
    render(<App />);
    expect(screen.queryByRole('option', { name: /Homilies|Psalms of David/ })).toBeNull();
    await userEvent.click(screen.getByRole('link', { name: /^Readings/ }));
    await userEvent.selectOptions(await screen.findByRole('combobox', { name: 'Choose a reading collection' }), 'diresane-michael');
    await screen.findByText('Monthly readings');
    const title = /Homilies on the Archangel Michael.*ድርሳነ ሚካኤል/;
    expect(screen.getAllByRole('heading', { name: title }).length).toBeGreaterThan(0);
    expect(screen.getByRole('option', { name: title, selected: true })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: title, current: 'page' })).toBeInTheDocument();
    expect(window.location.search).toBe('?view=readings&collection=diresane-michael');
    expect(screen.getByRole('link', { name: /Daily reading/ })).toHaveAttribute('href', 'https://www.youtube.com/watch?v=3Yg4NXIOffE');
    const recordings = screen.getAllByRole('link', { name: /YouTube/ });
    expect(new Set(recordings.map(link => link.href)).size).toBe(13);
    const pages = screen.getAllByRole('link', { name: /in the British Library manuscript/ });
    expect(pages.map(link => link.href.split('&cv=')[1])).toEqual(
        ['144', '152', '4', '18', '32', '50', '60', '94', '106', '111', '126', '136']
    );
});

test('Readings opens today’s Gitsawe and offers bilingual books', async () => {
    window.history.replaceState({}, '', '/spirit?view=readings');
    render(<App />);
    await screen.findByRole('region', { name: 'Daily Gitsawe' });
    for (const name of [/Praises of Mary.*ውዳሴ ማርያም/, /Psalms of David.*መዝሙረ ዳዊት/,
        /Hymn to the Virgin Mary.*መልክአ ማርያም/, /Hymn to Jesus Christ.*መልክአ ኢየሱስ/, /Ethiopian Orthodox Bible.*መጽሐፍ ቅዱስ/]) {
        expect(screen.getByRole('option', { name })).toBeInTheDocument();
    }
    await userEvent.selectOptions(screen.getByRole('combobox'), 'bible');
    expect(await screen.findByRole('link', { name: /Church reference/ })).toHaveAttribute('href', 'https://www.ethiopianorthodox.org/english/canonical/books.html');
});

test.each(['dawit', 'diresane-michael'])('legacy %s bookmarks open Readings', id => {
    window.history.replaceState({}, '', '/spirit?collection=' + id);
    render(<App />);
    expect(screen.getByRole('combobox', { name: 'Choose a reading collection' })).toHaveValue(id);
});

test('Akuakuam opens searchable notation PDFs from Zema without mixing in recordings', async () => {
    window.history.replaceState({}, '', '/spirit?collection=akuakuam');
    render(<App />);
    await userEvent.click(screen.getByRole('link', { name: /^Readings/ }));
    const section = await screen.findByRole('region', { name: 'Akuakuam PDFs' });
    const links = [...section.querySelectorAll('a')];
    expect(new Set(links.map(link => link.pathname)).size).toBe(128);
    expect(links.every(link => /^\/akuakuam\/medalw-\d+\.pdf$/.test(link.pathname))).toBe(true);
    expect(screen.queryByText(/YouTube/)).toBeNull();
    const search = screen.getByRole('searchbox', { name: 'Search Akuakuam PDFs' });
    await userEvent.type(search, 'timket');
    expect(screen.getByRole('link', { name: /Timket/ })).toHaveAttribute('href', '/akuakuam/medalw-160.pdf');
    await userEvent.clear(search);
    await userEvent.type(search, 'ገብርኤል');
    expect(screen.getByRole('link', { name: /Archangel Gabriel/ })).toHaveAttribute('href', '/akuakuam/medalw-110.pdf');
    await userEvent.click(screen.getByRole('link', { name: /^Zema/ }));
    expect(await screen.findByRole('link', { name: /Timket · Epiphany/ })).toHaveAttribute('href', 'https://www.youtube.com/watch?v=z-w-mDN-z1I');
});

test('Dersane Mikael embeds the selected month PDF', async () => {
    window.history.replaceState({}, '', '/spirit?view=readings&collection=diresane-michael');
    render(<App />);
    const reader = screen.getByRole('region', { name: 'Homilies on the Archangel Michael PDF reader' });
    expect(reader.querySelector('object')).toHaveAttribute('data', '/michael/meskerem-72r-75v.pdf');
    await userEvent.selectOptions(screen.getByLabelText('Ethiopian month'), '1');
    expect(reader.querySelector('object')).toHaveAttribute('data', '/michael/tikimt-76r-80v.pdf');
    expect(reader).toHaveTextContent('Ge’ez monthly reading');
});

test('YouTube playback loads only on request and can be closed', async () => {
    window.history.replaceState({}, '', '/spirit?collection=akuakuam');
    render(<App />);
    expect(document.querySelector('iframe[src*="youtube"]')).toBeNull();
    await userEvent.click(screen.getByRole('button', { name: /Play here · Ethiopian New Year/ }));
    expect(document.querySelector('iframe[src*="youtube"]')).toHaveAttribute(
        'src', 'https://www.youtube-nocookie.com/embed/txCDwNE00a4?autoplay=1'
    );
    await userEvent.click(screen.getByRole('button', { name: /Close player · Ethiopian New Year/ }));
    expect(document.querySelector('iframe[src*="youtube"]')).toBeNull();
});
