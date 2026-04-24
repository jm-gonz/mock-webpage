const path = require('path');
const express = require('express');
const session = require('express-session');

const app = express();

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'static')));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(session({
    secret: 'nexora-dev-secret-2024',
    resave: true,
    saveUninitialized: true,
    cookie: { secure: false }
}));


const TEAM_MEMBERS = [
    { name: 'Jane Doe',        role: 'CEO & Co-Founder',        group: 'Leadership' },
    { name: 'John Smith',      role: 'CTO & Co-Founder',        group: 'Leadership' },
    { name: 'Emily Chen',      role: 'Head of Design',          group: 'Leadership' },
    { name: 'Marcus Lee',      role: 'Chief Financial Officer', group: 'Leadership' },
    { name: 'Priya Patel',     role: 'Head of Compliance',      group: 'Leadership' },
    { name: 'Michael Torres',  role: 'Fund Manager',            group: 'Fund Managers & Maintainers' },
    { name: 'Sarah Nguyen',    role: 'Fund Manager',            group: 'Fund Managers & Maintainers' },
    { name: 'David Park',      role: 'Maintainer',              group: 'Fund Managers & Maintainers' },
    { name: 'Rachel Adams',    role: 'Maintainer',              group: 'Fund Managers & Maintainers' },
    { name: 'Tom Briggs',      role: 'Senior Fund Analyst',     group: 'Fund Managers & Maintainers' },
    { name: 'Nina Russo',      role: 'Fund Manager',            group: 'Fund Managers & Maintainers' },
    { name: 'Carlos Mendez',   role: 'Maintainer',              group: 'Fund Managers & Maintainers' },
    { name: 'Aisha Kamara',    role: 'Financial Analyst',       group: 'Analysts' },
    { name: "James O'Brien",   role: 'Senior Analyst',          group: 'Analysts' },
    { name: 'Yuki Tanaka',     role: 'Data Analyst',            group: 'Analysts' },
    { name: 'Fatima Al-Sayed', role: 'Compliance Analyst',      group: 'Analysts' },
];

const PER_PAGE = 4;

const REPORTS = [
    { id: 'RPT-001', client: 'Apex Holdings',       name: 'Q1 2025 Quarterly Report',          type: 'Quarterly',        date: '2025-03-31', status: 'Completed'  },
    { id: 'RPT-002', client: 'BlueStar Fund',       name: 'Annual Report 2024',                type: 'Annual',           date: '2025-01-15', status: 'Completed'  },
    { id: 'RPT-003', client: 'Crest Capital',       name: 'Fund Performance H2 2024',          type: 'Fund Performance', date: '2025-02-10', status: 'In Review'  },
    { id: 'RPT-004', client: 'Dune Investments',    name: 'Compliance Report Q4 2024',         type: 'Compliance',       date: '2025-01-28', status: 'Completed'  },
    { id: 'RPT-005', client: 'Evergreen Partners',  name: 'Q2 2025 Quarterly Report',          type: 'Quarterly',        date: '2025-06-30', status: 'Pending'    },
    { id: 'RPT-006', client: 'Falcon Asset Mgmt',   name: 'Annual Report 2024',                type: 'Annual',           date: '2025-02-20', status: 'Completed'  },
    { id: 'RPT-007', client: 'Granite Trust',       name: 'Fund Performance Q1 2025',          type: 'Fund Performance', date: '2025-04-05', status: 'In Review'  },
    { id: 'RPT-008', client: 'Horizon Wealth',      name: 'Compliance Report Q1 2025',         type: 'Compliance',       date: '2025-04-12', status: 'Pending'    },
    { id: 'RPT-009', client: 'Apex Holdings',       name: 'Annual Report 2024',                type: 'Annual',           date: '2025-01-10', status: 'Completed'  },
    { id: 'RPT-010', client: 'BlueStar Fund',       name: 'Fund Performance Q4 2024',          type: 'Fund Performance', date: '2025-02-01', status: 'Completed'  },
    { id: 'RPT-011', client: 'Ironwood Capital',    name: 'Q3 2024 Quarterly Report',          type: 'Quarterly',        date: '2024-09-30', status: 'Completed'  },
    { id: 'RPT-012', client: 'Jade River Fund',     name: 'Compliance Report H1 2024',         type: 'Compliance',       date: '2024-07-15', status: 'Completed'  },
    { id: 'RPT-013', client: 'Keystone Group',      name: 'Annual Report 2023',                type: 'Annual',           date: '2024-02-28', status: 'Completed'  },
    { id: 'RPT-014', client: 'Lunar Investments',   name: 'Fund Performance Q2 2025',          type: 'Fund Performance', date: '2025-07-01', status: 'Pending'    },
    { id: 'RPT-015', client: 'Marble Wealth',       name: 'Q4 2024 Quarterly Report',          type: 'Quarterly',        date: '2024-12-31', status: 'In Review'  },
    { id: 'RPT-016', client: 'Nordic Capital',      name: 'Annual Report 2024',                type: 'Annual',           date: '2025-03-01', status: 'Completed'  },
    { id: 'RPT-017', client: 'Oceanic Fund',        name: 'Compliance Report Q2 2025',         type: 'Compliance',       date: '2025-07-10', status: 'Pending'    },
    { id: 'RPT-018', client: 'Pinnacle Trust',      name: 'Fund Performance H1 2025',          type: 'Fund Performance', date: '2025-07-15', status: 'In Review'  },
    { id: 'RPT-019', client: 'Quartz Investments',  name: 'Q1 2024 Quarterly Report',          type: 'Quarterly',        date: '2024-03-31', status: 'Completed'  },
    { id: 'RPT-020', client: 'Redwood Partners',    name: 'Annual Report 2023',                type: 'Annual',           date: '2024-01-20', status: 'Completed'  },
    { id: 'RPT-021', client: 'Summit Wealth',       name: 'Compliance Report Q3 2024',         type: 'Compliance',       date: '2024-10-05', status: 'Completed'  },
    { id: 'RPT-022', client: 'Tidal Fund',          name: 'Fund Performance Q3 2024',          type: 'Fund Performance', date: '2024-10-15', status: 'Completed'  },
    { id: 'RPT-023', client: 'Unity Capital',       name: 'Q2 2024 Quarterly Report',          type: 'Quarterly',        date: '2024-06-30', status: 'Completed'  },
    { id: 'RPT-024', client: 'Vanguard Trust',      name: 'Annual Report 2024',                type: 'Annual',           date: '2025-02-05', status: 'In Review'  },
    { id: 'RPT-025', client: 'Westfield Assets',    name: 'Compliance Report H2 2024',         type: 'Compliance',       date: '2025-01-05', status: 'Completed'  },
    { id: 'RPT-026', client: 'Xenon Investments',   name: 'Fund Performance Q4 2023',          type: 'Fund Performance', date: '2024-01-10', status: 'Completed'  },
    { id: 'RPT-027', client: 'Yellowstone Fund',    name: 'Q3 2025 Quarterly Report',          type: 'Quarterly',        date: '2025-09-30', status: 'Pending'    },
    { id: 'RPT-028', client: 'Zenith Capital',      name: 'Annual Report 2024',                type: 'Annual',           date: '2025-03-15', status: 'Completed'  },
    { id: 'RPT-029', client: 'Apex Holdings',       name: 'Compliance Report Q1 2024',         type: 'Compliance',       date: '2024-04-01', status: 'Completed'  },
    { id: 'RPT-030', client: 'BlueStar Fund',       name: 'Q4 2023 Quarterly Report',          type: 'Quarterly',        date: '2023-12-31', status: 'Completed'  },
    { id: 'RPT-031', client: 'Crest Capital',       name: 'Annual Report 2023',                type: 'Annual',           date: '2024-01-30', status: 'Completed'  },
    { id: 'RPT-032', client: 'Dune Investments',    name: 'Fund Performance H1 2024',          type: 'Fund Performance', date: '2024-07-20', status: 'Completed'  },
    { id: 'RPT-033', client: 'Evergreen Partners',  name: 'Compliance Report Q3 2025',         type: 'Compliance',       date: '2025-10-01', status: 'Pending'    },
    { id: 'RPT-034', client: 'Falcon Asset Mgmt',   name: 'Q2 2024 Quarterly Report',          type: 'Quarterly',        date: '2024-06-30', status: 'Completed'  },
    { id: 'RPT-035', client: 'Granite Trust',       name: 'Annual Report 2023',                type: 'Annual',           date: '2024-02-10', status: 'Completed'  },
    { id: 'RPT-036', client: 'Horizon Wealth',      name: 'Fund Performance Q2 2024',          type: 'Fund Performance', date: '2024-07-05', status: 'Completed'  },
    { id: 'RPT-037', client: 'Ironwood Capital',    name: 'Compliance Report H1 2025',         type: 'Compliance',       date: '2025-07-20', status: 'In Review'  },
    { id: 'RPT-038', client: 'Jade River Fund',     name: 'Q1 2025 Quarterly Report',          type: 'Quarterly',        date: '2025-03-31', status: 'Completed'  },
    { id: 'RPT-039', client: 'Keystone Group',      name: 'Fund Performance H2 2023',          type: 'Fund Performance', date: '2024-01-15', status: 'Completed'  },
    { id: 'RPT-040', client: 'Lunar Investments',   name: 'Annual Report 2024',                type: 'Annual',           date: '2025-02-15', status: 'Completed'  },
    { id: 'RPT-041', client: 'Marble Wealth',       name: 'Compliance Report Q2 2024',         type: 'Compliance',       date: '2024-07-01', status: 'Completed'  },
    { id: 'RPT-042', client: 'Nordic Capital',      name: 'Q4 2025 Quarterly Report',          type: 'Quarterly',        date: '2025-12-31', status: 'Pending'    },
    { id: 'RPT-043', client: 'Oceanic Fund',        name: 'Fund Performance Q1 2024',          type: 'Fund Performance', date: '2024-04-10', status: 'Completed'  },
    { id: 'RPT-044', client: 'Pinnacle Trust',      name: 'Annual Report 2023',                type: 'Annual',           date: '2024-03-01', status: 'Completed'  },
    { id: 'RPT-045', client: 'Quartz Investments',  name: 'Compliance Report Q4 2025',         type: 'Compliance',       date: '2026-01-05', status: 'Pending'    },
    { id: 'RPT-046', client: 'Redwood Partners',    name: 'Q3 2023 Quarterly Report',          type: 'Quarterly',        date: '2023-09-30', status: 'Completed'  },
    { id: 'RPT-047', client: 'Summit Wealth',       name: 'Fund Performance H2 2025',          type: 'Fund Performance', date: '2026-01-10', status: 'Pending'    },
    { id: 'RPT-048', client: 'Tidal Fund',          name: 'Annual Report 2025',                type: 'Annual',           date: '2026-02-01', status: 'Pending'    },
    { id: 'RPT-049', client: 'Unity Capital',       name: 'Compliance Report H1 2023',         type: 'Compliance',       date: '2023-07-10', status: 'Completed'  },
    { id: 'RPT-050', client: 'Vanguard Trust',      name: 'Q2 2023 Quarterly Report',          type: 'Quarterly',        date: '2023-06-30', status: 'Completed'  },
    { id: 'RPT-051', client: 'Westfield Assets',    name: 'Fund Performance Q3 2023',          type: 'Fund Performance', date: '2023-10-10', status: 'Completed'  },
    { id: 'RPT-052', client: 'Xenon Investments',   name: 'Annual Report 2022',                type: 'Annual',           date: '2023-02-01', status: 'Completed'  },
    { id: 'RPT-053', client: 'Yellowstone Fund',    name: 'Compliance Report Q1 2023',         type: 'Compliance',       date: '2023-04-05', status: 'Completed'  },
    { id: 'RPT-054', client: 'Zenith Capital',      name: 'Q3 2023 Quarterly Report',          type: 'Quarterly',        date: '2023-09-30', status: 'Completed'  },
    { id: 'RPT-055', client: 'Apex Holdings',       name: 'Fund Performance Q2 2023',          type: 'Fund Performance', date: '2023-07-15', status: 'Completed'  },
    { id: 'RPT-056', client: 'BlueStar Fund',       name: 'Compliance Report H2 2023',         type: 'Compliance',       date: '2024-01-08', status: 'Completed'  },
    { id: 'RPT-057', client: 'Crest Capital',       name: 'Q1 2023 Quarterly Report',          type: 'Quarterly',        date: '2023-03-31', status: 'Completed'  },
    { id: 'RPT-058', client: 'Dune Investments',    name: 'Annual Report 2022',                type: 'Annual',           date: '2023-01-25', status: 'Completed'  },
    { id: 'RPT-059', client: 'Evergreen Partners',  name: 'Fund Performance H2 2023',          type: 'Fund Performance', date: '2024-01-20', status: 'Completed'  },
    { id: 'RPT-060', client: 'Falcon Asset Mgmt',   name: 'Compliance Report Q2 2023',         type: 'Compliance',       date: '2023-07-01', status: 'Completed'  },
    { id: 'RPT-061', client: 'Granite Trust',       name: 'Q2 2023 Quarterly Report',          type: 'Quarterly',        date: '2023-06-30', status: 'Completed'  },
    { id: 'RPT-062', client: 'Horizon Wealth',      name: 'Annual Report 2022',                type: 'Annual',           date: '2023-02-15', status: 'Completed'  },
    { id: 'RPT-063', client: 'Ironwood Capital',    name: 'Fund Performance Q1 2023',          type: 'Fund Performance', date: '2023-04-15', status: 'Completed'  },
    { id: 'RPT-064', client: 'Jade River Fund',     name: 'Compliance Report Q3 2023',         type: 'Compliance',       date: '2023-10-01', status: 'Completed'  },
    { id: 'RPT-065', client: 'Keystone Group',      name: 'Q4 2022 Quarterly Report',          type: 'Quarterly',        date: '2022-12-31', status: 'Completed'  },
    { id: 'RPT-066', client: 'Lunar Investments',   name: 'Annual Report 2022',                type: 'Annual',           date: '2023-03-10', status: 'Completed'  },
    { id: 'RPT-067', client: 'Marble Wealth',       name: 'Fund Performance Q3 2023',          type: 'Fund Performance', date: '2023-10-20', status: 'Completed'  },
    { id: 'RPT-068', client: 'Nordic Capital',      name: 'Compliance Report H1 2023',         type: 'Compliance',       date: '2023-07-18', status: 'Completed'  },
    { id: 'RPT-069', client: 'Oceanic Fund',        name: 'Q3 2022 Quarterly Report',          type: 'Quarterly',        date: '2022-09-30', status: 'Completed'  },
    { id: 'RPT-070', client: 'Pinnacle Trust',      name: 'Fund Performance H1 2023',          type: 'Fund Performance', date: '2023-07-25', status: 'Completed'  },
    { id: 'RPT-071', client: 'Quartz Investments',  name: 'Annual Report 2021',                type: 'Annual',           date: '2022-02-10', status: 'Completed'  },
    { id: 'RPT-072', client: 'Redwood Partners',    name: 'Compliance Report Q4 2022',         type: 'Compliance',       date: '2023-01-12', status: 'Completed'  },
    { id: 'RPT-073', client: 'Summit Wealth',       name: 'Q1 2022 Quarterly Report',          type: 'Quarterly',        date: '2022-03-31', status: 'Completed'  },
    { id: 'RPT-074', client: 'Tidal Fund',          name: 'Fund Performance Q4 2022',          type: 'Fund Performance', date: '2023-01-18', status: 'Completed'  },
    { id: 'RPT-075', client: 'Unity Capital',       name: 'Annual Report 2021',                type: 'Annual',           date: '2022-03-01', status: 'Completed'  },
    { id: 'RPT-076', client: 'Vanguard Trust',      name: 'Compliance Report Q1 2022',         type: 'Compliance',       date: '2022-04-10', status: 'Completed'  },
    { id: 'RPT-077', client: 'Westfield Assets',    name: 'Q2 2022 Quarterly Report',          type: 'Quarterly',        date: '2022-06-30', status: 'Completed'  },
    { id: 'RPT-078', client: 'Xenon Investments',   name: 'Fund Performance H1 2022',          type: 'Fund Performance', date: '2022-07-20', status: 'Completed'  },
    { id: 'RPT-079', client: 'Yellowstone Fund',    name: 'Annual Report 2021',                type: 'Annual',           date: '2022-01-28', status: 'Completed'  },
    { id: 'RPT-080', client: 'Zenith Capital',      name: 'Compliance Report H2 2022',         type: 'Compliance',       date: '2023-01-05', status: 'Completed'  },
    { id: 'RPT-081', client: 'Apex Holdings',       name: 'Q3 2022 Quarterly Report',          type: 'Quarterly',        date: '2022-09-30', status: 'Completed'  },
    { id: 'RPT-082', client: 'BlueStar Fund',       name: 'Fund Performance Q2 2022',          type: 'Fund Performance', date: '2022-07-10', status: 'Completed'  },
    { id: 'RPT-083', client: 'Crest Capital',       name: 'Annual Report 2021',                type: 'Annual',           date: '2022-02-20', status: 'Completed'  },
    { id: 'RPT-084', client: 'Dune Investments',    name: 'Compliance Report Q2 2022',         type: 'Compliance',       date: '2022-07-05', status: 'Completed'  },
    { id: 'RPT-085', client: 'Evergreen Partners',  name: 'Q4 2021 Quarterly Report',          type: 'Quarterly',        date: '2021-12-31', status: 'Completed'  },
    { id: 'RPT-086', client: 'Falcon Asset Mgmt',   name: 'Fund Performance H2 2022',          type: 'Fund Performance', date: '2023-01-22', status: 'Completed'  },
    { id: 'RPT-087', client: 'Granite Trust',       name: 'Annual Report 2020',                type: 'Annual',           date: '2021-02-05', status: 'Completed'  },
    { id: 'RPT-088', client: 'Horizon Wealth',      name: 'Compliance Report Q3 2022',         type: 'Compliance',       date: '2022-10-08', status: 'Completed'  },
    { id: 'RPT-089', client: 'Ironwood Capital',    name: 'Q2 2021 Quarterly Report',          type: 'Quarterly',        date: '2021-06-30', status: 'Completed'  },
    { id: 'RPT-090', client: 'Jade River Fund',     name: 'Fund Performance Q1 2022',          type: 'Fund Performance', date: '2022-04-18', status: 'Completed'  },
    { id: 'RPT-091', client: 'Keystone Group',      name: 'Annual Report 2020',                type: 'Annual',           date: '2021-03-01', status: 'Completed'  },
    { id: 'RPT-092', client: 'Lunar Investments',   name: 'Compliance Report H1 2022',         type: 'Compliance',       date: '2022-07-12', status: 'Completed'  },
    { id: 'RPT-093', client: 'Marble Wealth',       name: 'Q1 2021 Quarterly Report',          type: 'Quarterly',        date: '2021-03-31', status: 'Completed'  },
    { id: 'RPT-094', client: 'Nordic Capital',      name: 'Fund Performance H2 2021',          type: 'Fund Performance', date: '2022-01-14', status: 'Completed'  },
    { id: 'RPT-095', client: 'Oceanic Fund',        name: 'Annual Report 2020',                type: 'Annual',           date: '2021-02-22', status: 'Completed'  },
    { id: 'RPT-096', client: 'Pinnacle Trust',      name: 'Compliance Report Q4 2021',         type: 'Compliance',       date: '2022-01-10', status: 'Completed'  },
    { id: 'RPT-097', client: 'Quartz Investments',  name: 'Q3 2021 Quarterly Report',          type: 'Quarterly',        date: '2021-09-30', status: 'Completed'  },
    { id: 'RPT-098', client: 'Redwood Partners',    name: 'Fund Performance Q3 2021',          type: 'Fund Performance', date: '2021-10-12', status: 'Completed'  },
    { id: 'RPT-099', client: 'Summit Wealth',       name: 'Annual Report 2020',                type: 'Annual',           date: '2021-01-30', status: 'Completed'  },
    { id: 'RPT-100', client: 'Tidal Fund',          name: 'Compliance Report H1 2021',         type: 'Compliance',       date: '2021-07-08', status: 'Completed'  },
];

app.get('/api/reports', (req, res) => {
    const { search, type, status, page = 1, pageSize = 10 } = req.query;
    const PAGE_SIZE = Math.min(parseInt(pageSize), 1000);
    let filtered = REPORTS.filter(r =>
        (!search || r.client.toLowerCase().includes(search.toLowerCase()) || r.name.toLowerCase().includes(search.toLowerCase())) &&
        (!type   || r.type === type) &&
        (!status || r.status === status)
    );
    const total = filtered.length;
    const data  = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
    res.json({ data, total, page: Number(page), pageSize: PAGE_SIZE });
});

const PUZZLES = [
    {
        prompt:  'Select all squares with an <b>animal</b>',
        cells:   ['🐶', '🚗', '🐱', '📱', '🐸', '🎸', '🐻', '✈️', '🏠'],
        correct: [0, 2, 4, 6]
    },
    {
        prompt:  'Select all squares with <b>food</b>',
        cells:   ['🚀', '🍕', '🌙', '🍔', '📱', '🍎', '🎸', '💻', '🍣'],
        correct: [1, 3, 5, 8]
    },
    {
        prompt:  'Select all squares with a <b>vehicle</b>',
        cells:   ['🚗', '🌲', '🐶', '✈️', '📱', '🚢', '🎸', '🚂', '🏠'],
        correct: [0, 3, 5, 7]
    },
    {
        prompt:  'Select all squares with a <b>plant or nature</b>',
        cells:   ['🚗', '📱', '🌸', '🎸', '🌿', '✈️', '🌳', '💻', '🍄'],
        correct: [2, 4, 6, 8]
    },
    {
        prompt:  'Select all squares with an <b>animal</b>',
        cells:   ['🚗', '🐧', '📱', '🎸', '🦊', '✈️', '🐮', '🏠', '🐷'],
        correct: [1, 4, 6, 8]
    },
    {
        prompt:  'Select all squares with <b>food</b>',
        cells:   ['🍜', '🚀', '📱', '🌮', '🎈', '💻', '🍩', '🏠', '🍇'],
        correct: [0, 3, 6, 8]
    }
];

app.get('/', (req, res) => {
    res.render('index', { captchaPassed: req.session.captchaPassed || false });
});

app.get('/captcha/puzzle', (req, res) => {
    const puzzle = PUZZLES[Math.floor(Math.random() * PUZZLES.length)];
    req.session.captchaCorrect = puzzle.correct;
    req.session.save(() => res.json({ prompt: puzzle.prompt, cells: puzzle.cells }));
});

app.post('/captcha/verify', (req, res) => {
    const correct = req.session.captchaCorrect;
    if (!correct) return res.json({ success: false });
    const selected = new Set((req.body.selected || []).map(Number));
    const ok = selected.size === correct.length && correct.every(i => selected.has(i));
    req.session.captchaCorrect = null;
    if (ok) {
        req.session.captchaPassed = true;
        req.session.save(() => res.json({ success: true }));
    } else {
        req.session.save(() => res.json({ success: false }));
    }
});

app.get('/about',   (_, res) => res.render('about'));

app.get('/team', (req, res) => {
    const totalPages = Math.ceil(TEAM_MEMBERS.length / PER_PAGE);
    let page = parseInt(req.query.page) || 1;
    page = Math.min(Math.max(1, page), totalPages);
    const members = TEAM_MEMBERS.slice((page - 1) * PER_PAGE, page * PER_PAGE);
    res.render('team', { members, page, totalPages });
});

app.get('/reports', (_, res) => res.render('reports'));
app.get('/contact', (_, res) => res.render('contact'));
app.route('/inquiry')
    .get( (_, res) => res.render('inquiry'))
    .post((_, res) => res.render('inquiry'));
app.get('/ja', (_, res) => res.render('ja/index'));
app.get('/ja/about',   (_, res) => res.render('ja/about'));
app.get('/ja/team', (req, res) => {
    const totalPages = Math.ceil(TEAM_MEMBERS.length / PER_PAGE);
    let page = parseInt(req.query.page) || 1;
    page = Math.min(Math.max(1, page), totalPages);
    const members = TEAM_MEMBERS.slice((page - 1) * PER_PAGE, page * PER_PAGE);
    res.render('ja/team', { members, page, totalPages });
});
app.get('/ja/reports', (_, res) => res.render('ja/reports'));
app.get('/ja/contact', (_, res) => res.render('ja/contact'));
app.route('/ja/inquiry')
    .get( (_, res) => res.render('ja/inquiry'))
    .post((_, res) => res.render('ja/inquiry'));

const PORT = process.env.PORT || 3000;
app.listen(PORT);
