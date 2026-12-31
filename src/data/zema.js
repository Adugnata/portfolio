import localPdfs from './local-pdfs.json';
import akuakuam from './akuakuam.json';
import { months } from './calendar';

const church = 'https://www.ethiopianorthodox.org';
const school = church + '/churchmusic/zema%20timehert%20bet/';

const bethlehem = school + 'mahlet%20yared/17%20digua%20zebethlehem%20memher%20kelemu/';
const lent = school + 'mahlet%20yared/1%20kifel%201%20tsome%20digua%20ze%20kidus%20yared/';

function video(title, am, id, channel = 'Murade Zema') {
    return { title, am, source: channel + ' · YouTube', url: 'https://www.youtube.com/watch?v=' + id };
}

function reading(title, am, url) {
    return { title, am, source: 'EthiopianOrthodox.org', url: localPdfs[url] || url, originalUrl: url };
}

// British Library Or 615. The two covers precede f.1r at viewer index 2.
const michaelViewer = 'https://iiif.bl.uk/uv/#?manifest=https://bl.digirati.io/iiif/ark:/81055/vdc_100132735603.0x000001';
const michaelRanges = [
    ['meskerem', '72r', '75v'], ['tikimt', '76r', '80v'], ['hidar', '2r', '8v'],
    ['tahsas', '9r', '15v'], ['tir', '16r', '24v'], ['yekatit', '25r', '29v'],
    ['megabit', '30r', '46v'], ['miazia', '47r', '52v'], ['ginbot', '53r', '55r'],
    ['sene', '55v', '62v'], ['hamle', '63r', '67v'], ['nehase', '68r', '71v']
];
const michaelReadings = [
    ['72r', '9-3DNs_glg0', 'masresham'],
    ['76r', 'Zt_nyTmKtM4', 'Yonas Tube'],
    ['2r', 'DfIe4ba7y24', 'masresham'],
    ['9r', 'UxOqP0NbNSI', '21Tube'],
    ['16r', 'I2pJTGmRqRg', 'dagem golla'],
    ['25r', '4gHlqhMbQpw', 'masresham'],
    ['30r', '1MKZszYXlpg', 'Mahedere Tewahedo'],
    ['47r', 'f4wiVm_K9S4', '21Tube'],
    ['53r', 'hoaWCRQP0aY', 'masresham'],
    ['55v', 'eA14KTqee0c', 'masresham'],
    ['63r', 'eyk1-lJw2Vc', 'masresham'],
    ['68r', 'wCQWAo0k5R8', 'masresham']
].map(([folio, id, channel], index) => {
    const [title, am] = months[index].split(' · ');
    const page = 2 * parseInt(folio, 10) + (folio.endsWith('v') ? 1 : 0);
    const [month, start, end] = michaelRanges[index];
    return { ...video(title, am, id, channel), pdf: '/michael/' + [month, start, end].join('-') + '.pdf', endFolio: end, folio, manuscript: michaelViewer + '&cv=' + page };
});

export const collections = [
    {
        id: 'akuakuam', title: 'Akuakuam', am: 'አቋቋም',
        readingTitle: 'Akuakuam Notation',
        // The scan has 14 preliminary pages. Two feasts sometimes share one page.
        bookGroups: akuakuam.map(group => ({
            ...group,
            items: group.items.map(({ title, am, start, end, kb }) => ({
                title, am,
                url: '/akuakuam/medalw-' + start + '.pdf',
                source: 'PDF · ' + (kb < 1000 ? kb + ' KB' : (kb / 1000).toFixed(1) + ' MB')
                    + (end === start ? ' · p. ' + (start - 14) : ' · pp. ' + (start - 14) + '–' + (end - 14))
            }))
        })),
        description: 'Selected feast videos · የበዓላት አቋቋም',
        archiveTitle: 'Gondar Ba’eta · Feast recordings by Ethiopian month',
        archive: [
            ['Meskerem', 'መስከረም', 'meskerem', 'St. John, Fasilides, Meskel, Ewostatewos, Bizuhan Maryam'],
            ['Tikimt', 'ጥቅምት', 'tikemet', 'Abune Gebre Menfes Kidus, Abune Aregawi, Medhane Alem'],
            ['Hidar', 'ኅዳር', 'hidar', 'Kuskuam, St. George, St. Hanna, St. Michael, Tsion, Mercurius'],
            ['Tahsas', 'ታኅሣሥ', 'tahesas', 'Ba’eta Maryam, Samuel, Raphael, Gabriel, Tekle Haymanot, Emmanuel, Lidet'],
            ['Tir', 'ጥር', 'tir', 'Abba Libanos, Holy Trinity, Timket, Kirkos, St. George, Asteriyo Maryam, Uriel'],
            ['Yekatit', 'የካቲት', 'yekatit', 'Lidete Simeon, Kidane Mihret'],
            ['Megabit', 'መጋቢት', 'megabit', 'Gebre Menfes Kidus, Meskel, Medhane Alem, Beale Egziabher'],
            ['Miazia', 'ሚያዚያ', 'miazia', 'St. George, St. Mark'],
            ['Ginbot', 'ግንቦት', 'ginbot', 'Lideta Maryam, St. Yared, Debre Mitmak'],
            ['Sene', 'ሰኔ', 'sene', 'St. Michael, Maryam, Gabriel, Nativity of John the Baptist'],
            ['Hamle', 'ሐምሌ', 'hamle', 'Peter and Paul, Holy Trinity, Kirkos'],
            ['Nehase & Pagumen', 'ነሐሴና ጳጉሜን', 'nehase', 'Debre Tabor, Kidane Mihret, Tekle Haymanot, St. Raphael']
        ].map(([title, am, slug, feasts], index) => ({
            ...reading(title, am, school + 'aquaquam%20ze%20wenber%20' + slug + '%20' + String(index + 1).padStart(2, '0') + '.html'),
            feasts
        })),
        additional: [
            reading('Season of Tsige', 'ወርኃ ጽጌ', school + 'aquaquam.html'),
            reading('Lenten Qinewat and Mewasi’et', 'ዘጾም ቅንዋት ወመዋሥዕት', school + 'aququam%20zeqinewat.html'),
            reading('Erget · Ascension', 'ዕርገት', school + 'aquaquam%20ze%20wenber%20erget%2014.html'),
            reading('Monthly commemorations', 'ዘወርኃ በዓል', school + 'mahlet%20yared/11%20aququam%20zewerha%20beal/zewerha%20beal.html'),
            reading('Mehatew', 'መሐትው', school + 'mehatew%20aququam.html')
        ],
        items: [
            video('Ethiopian New Year', 'ቅዱስ ዮሐንስ', 'txCDwNE00a4', 'Lisanuzeyared'),
            video('Meskel · Finding of the True Cross', 'መስቀል', 'UUfo6F4qDlc'),
            video('Kuskuam', 'ቁስቋም', 'ZtMZ26jIZgQ'),
            video('Lidet · Christmas', 'ልደት', 'diwSQwaZ0wg'),
            video('Timket · Epiphany', 'ጥምቀት', 'z-w-mDN-z1I'),
            video('Hosanna · Palm Sunday', 'ሆሳዕና', '-pHJ89a_Qag'),
            video('Fasika · Resurrection', 'ትንሣኤ', 'hwzAIEnE-MI'),
            video('Erget · Ascension', 'ዕርገት', 'djWLT5FVoYQ'),
            video('Pentecost', 'ጰራቅሊጦስ', '0zcUIrLL3Ro', 'Omega Theology'),
            video('Ginbot Maryam · Zik', 'ግንቦት ማርያም', 'RyQp1KiTDNU'),
            video('Sene Michael · Zik', 'ሰኔ ሚካኤል', 'FwQK2-orff4'),
            video('Sene Michael · Wereb', 'ወረብ ዘሰኔ ሚካኤል', 'ot1eKWmoTEc', 'Zenu Media'),
            video('Sene Maryam', 'ሰኔ ማርያም', 'HSLhWSseo4c', 'Felege Kibur'),
            video('Debre Tabor · Transfiguration', 'ደብረ ታቦር', 'qyV_UYmRhnk'),
            video('Nehase Kidane Mihret · Zik', 'ነሐሴ ኪዳነ ምሕረት', 'HExUgA-7QwI')
        ]
    },
    {
        readingTitle: 'Divine Liturgy',
        id: 'kidassie', title: 'Kidassie', am: 'ቅዳሴ',
        description: 'Liturgy recordings',
        books: [
            reading('Full liturgy in English · PDF', 'ቅዳሴ', church + '/amharic/yezemametsheft/zematarik/englishethiopianliturgy.pdf'),
            reading('Full liturgy in Ge’ez and Amharic · PDF · 386 MB', 'ቅዳሴ',
                church + '/amharic/yezemametsheft/metshafakidase/Metshafe%20Kidasse%20Be%20Geez%20ena%20Be%20Amarigna%20Kenemilikitu.pdf')
        ],
        slides: [
            ['The Apostles', 'zematarik/KidasehawariatAugust2010.pdf'],
            ['Our Lord', 'zematarik/kidasseegzi.pdf'],
            ['Our Lady', 'zematarik/theanaphoraofourlady.pdf'],
            ['St. Athanasius', 'zematarik/The Anaphora of St Athnasious_Nov2015.pdf'],
            ['St. Epiphanius · Holy Thursday', '14 kidasewoch/Tselote Hamus Kidasse Epiphaniyos_12-Apr-23.pdf'],
            ['St. John Chrysostom', 'zematarik/The anaphora of Saint John Chrysostom_December2015.pdf'],
            ['St. Dioscorus · Regular days', 'zematarik/kidasse Dioscoros.pdf'],
            ['St. Dioscorus · Easter to Pentecost', '14 kidasewoch/Saint Dioscorous_Fasika-pentcost_14-Apr-23_Final.pdf'],
            ['St. Gregory II · Palm Sunday', 'metshafakidase/kidasegorgorioshosaina.pdf']
        ].map(([title, path]) => ({
            title,
            source: 'PDF · EthiopianOrthodox.org',
            url: localPdfs[encodeURI(church + '/amharic/yezemametsheft/' + path)] || encodeURI(church + '/amharic/yezemametsheft/' + path)
        })),
        items: [
            video('Chanted liturgy', 'ሥርዓተ ቅዳሴ', 'Hx0bSpfrOvc', 'NikuTiwuld'),
            reading('Ge’ez chant recordings', 'ግእዝ', school + 'kidasse%20geeze%20zema/'),
            reading('Ezel chant recordings', 'ዕዝል', school + 'kidasse%20ezil%20zema/')
        ]
    },
    {
        readingTitle: 'Book of Hours',
        id: 'seatat', title: 'Se’atat', am: 'ሰዓታት',
        books: [
            reading('Book of Hours · 79-page PDF', 'መጽሐፈ ሰዓታት', church + '/amharic/holybooks/Metsehafeseatat.pdf')
        ],
        description: 'Prayers of the hours',
        items: [
            reading('Se’atat collection', 'ሰዓታት', school + 'seatat.html'),
            video('Se’atat · Part one', 'ሰዓታት ክፍል ፩', 'zknNTvDbQ3c', 'Mezmure Tewahdo')
        ]
    },
    {
        readingsOnly: true,
        id: 'dawit', title: 'Psalms of David', am: 'መዝሙረ ዳዊት',
        books: [
            {
                title: 'Psalms in Ge’ez and Amharic · PDF',
                am: 'መዝሙረ ዳዊት',
                source: 'Bete Yared · Internet Archive',
                url: localPdfs['https://archive.org/download/beteyared-book-23939/beteyared-book-23939.pdf'], originalUrl: 'https://archive.org/download/beteyared-book-23939/beteyared-book-23939.pdf'
            },
            {
                title: 'Ge’ez Psalter · Manuscript PDF',
                am: 'ዳዊት',
                source: 'Princeton Theological Seminary · MS Eth 11',
                url: localPdfs['https://archive.org/download/ptsem_ethiopian_mss_9-1/ptsem_ethiopian_mss_9-1.pdf'], originalUrl: 'https://archive.org/download/ptsem_ethiopian_mss_9-1/ptsem_ethiopian_mss_9-1.pdf'
            }
        ],
        description: 'Read online',
        items: [
            { title: 'Psalms and Misbak', am: 'ምስባክ', source: 'MezmureDawit.net', url: 'https://mezmuredawit.net/' }
        ]
    },
    {
        id: 'qine', title: 'Qine', am: 'ቅኔ',
        description: 'Ge’ez poetry and the traditional poetry school',
        items: [
            reading('Qene Bet · The poetry school', 'ቅኔ ቤት', church + '/english/ethiopian/school.html#:~:text=Qene%20Bet'),
            video('Qine for beginners', 'የቅኔ ትምህርት', 'M7Ume-JJsbQ', 'ልሳነ ግእዝ'),
            video('New Year poetry competition', 'የቅኔ ውድድር', 'KJkggQooGsM', 'EOTC TV')
        ]
    },
    {
        readingTitle: 'Hymnal',
        id: 'digua', title: 'Digua', am: 'ድጓ',
        books: [
            reading('Introduction to the Hymnal · 28-page PDF', 'የድጓ ትምህርት መግቢያ', church + '/amharic/yezemametsheft/zematarik/digua.pdf'),
            {
                title: 'Zemene Yohannes · 32-page section',
                am: 'መጽሐፈ ድጓ ዘዮሐንስ',
                source: 'Scribd · PDF access may require sign-in',
                url: 'https://www.scribd.com/document/1070950462/መጽሐፈ-ድጓ-ዘዮሐንስ'
            }
        ],
        archiveTitle: 'Digua of Bethlehem · Seasonal audio archives',
        archive: [
            reading('Zemene Yohannes', 'ዘመነ ዮሐንስ', bethlehem + '1-%20zezemene%20yohannes/01%20zezemene%20yohannes.html'),
            reading('Zemene Astemhiro', 'ዘመነ አስተምሕሮ', bethlehem + '2%20-zezemene%20astemehero/zezemene%20astemehero.html'),
            reading('Zemene Fasika', 'ዘመነ ፋሲካ', bethlehem + '4%20-zezemene%20fasika/zezemene%20fasika.html'),
            reading('Zemene Kiremt', 'ዘመነ ክረምት', bethlehem + '5%20-zezemene%20kiremet/zezemene%20kiremet.html')
        ],
        description: 'Selected videos',
        items: [
            video('Meskerem · Tekezi, part 1', 'ዘመስከረም ተከዚ', 'y8s1oTUxj0M', 'Semayawi Zema'),
            video('St. John · Part 2', 'ዘመስከረም ዮሐንስ', 'spoZfwaGEks', 'Semayawi Zema'),
            video('St. John · Part 3', 'ዘመስከረም ዮሐንስ', 'W2gDZBlfoWc', 'Semayawi Zema'),
            video('Meskel · O Tsehay', 'ዘመስቀል', 'SXPYaiMl2WM', 'Bete Krstiyan')
        ]
    },
    {
        readingTitle: 'Lenten Hymnal',
        id: 'tsome-digua', title: 'Tsome Digua', am: 'ጾመ ድጓ',
        books: [
            reading('Lenten Hymnal · 233-page PDF', 'መጽሐፈ ጾመ ድጓ', 'https://www.ethiopianorthodox.org/amharic/holybooks/zema%20metsaheft/Tsome%20degua.pdf')
        ],
        archiveTitle: 'The eight weeks of the Great Fast · Audio archives',
        archive: [
            reading('Week 1 · Zewerede', 'ዘወረደ', school + 'tsome%20digua.html'),
            reading('Week 2 · Kidist', 'ቅድስት', lent + '2%20-%20%20tsome%20digua%20ze%20kidus%20yared%20zekidist/degua%20zekidist.html'),
            reading('Week 3 · Mikurab', 'ምኵራብ', lent + '3%20-%20%20tsome%20digua%20ze%20kidus%20yared%20zemekurab/tsome%20digua%20zemikurab.html'),
            reading('Week 4 · Metsagu', 'መጻጉዕ', lent + '4%20-%20%20tsome%20digua%20ze%20kidus%20yared%20zemetsagu/tsome%20digua%20the%20metsagu.html'),
            reading('Week 5 · Debre Zeit', 'ደብረ ዘይት', lent + '5%20-%20tsome%20digua%20ze%20kidus%20yared%20zedebere%20zeit/tsome%20digua%20the%20debre%20zeit.html'),
            reading('Week 6 · Gebre Her', 'ገብር ኄር', lent + '6%20-%20%20%20tsome%20digua%20ze%20kidus%20yared%20zegebre%20hare/tsome%20digua%20zegebr%20hare.html'),
            reading('Week 7 · Nicodemus', 'ኒቆዲሞስ', lent + '7%20-%20%20tsome%20digua%20ze%20kidus%20yared%20zenikodimus/ze%20nikodimus.html'),
            reading('Week 8 · Hosanna', 'ሆሳዕና', lent + '8%20-%20tsome%20digua%20ze%20kidus%20yared%20zehossana/ze%20hosanna.html')
        ],
        description: 'Additional lessons',
        items: [
            reading('Anketse Haleta · Audio', 'አንቀጸ ሃሌታ', lent + '9%20-%20%20tsome%20digua%20anketse%20haleta/tsome%20diguae%20anketse%20haeta.html'),
            reading('Kidist · Alternate audio index', 'ቅድስት', school + 'tsome%20digua%20zekidist.html'),
            video('Zewerede Sunday · Lesson 1', 'ዘዘወረደ ሰንበት', 'iZZhmF6WOXI')
        ]
    },
    {
        id: 'selest', title: 'Selest', am: 'ሠለስት',
        description: 'Selest Zema',
        items: [
            video('Monday through Saturday', 'ከሰኞ እስከ ቅዳሜ', 'ek2VmOCluz0'),
            video('Tuesday', 'ዘሠሉስ', 'wfFSfU4_bKc')
        ]
    },
    {
        id: 'aryam', title: 'Aryam', am: 'አርያም',
        description: 'Aryam Zema',
        items: [
            video('Monday through Saturday', 'ከሰኞ እስከ ቅዳሜ', 'hgySwcS3lGo'),
            video('Monday', 'ዘሰኑይ', 'flnDZledPKI')
        ]
    },
    {
        id: 'kistet', title: 'Kistet', am: 'ክሥተት',
        description: 'Kistet Zema',
        items: [
            video('Monday · Parts 1–3', 'ዘሰኑይ', 'x4_bYUb5eNk'),
            video('Saturday', 'ዘቀዳሚት', 'IQNnY2x57ZM', 'ቃለጽድቅ ሚድያ'),
            video('Astemhiro · Part 2', 'ዘአስተምሕሮ', '8JrG8UUoHzw')
        ]
    },
    {
        readingTitle: 'Praises of Mary',
        id: 'wudassie-mariam', title: 'Wudassie Mariam', am: 'ውዳሴ ማርያም',
        books: [
            reading('Praises of Mary · Commentary · 90-page PDF', 'ውዳሴ ማርያም አንድምታ', church + '/amharic/holybooks/wedasie%20mariam.pdf')
        ],
        description: 'Wudassie Mariam Zema by day',
        items: [
            video('Monday', 'ዘሰኑይ', 'AGylGiqa7c8', 'ቅዱስ እግዚአብሔር ቲዩብ'),
            video('Tuesday', 'ዘሠሉስ', '6_Q0Ky8KmsU', 'Dimtse Yared'),
            video('Wednesday', 'ዘረቡዕ', 'k4qUn5OWLwE', 'Dimtse Yared'),
            video('Thursday', 'ዘኀሙስ', 'hf8q_xdsn3w', 'Dimtse Yared'),
            video('Friday', 'ዘዐርብ', 'caN77QL3xyA', 'Dimtse Yared'),
            video('Saturday', 'ዘቀዳሚት', '-a1elvf6uEQ', 'Dimtse Yared'),
            video('Sunday', 'ዘሰንበት', 'zexAvUeRjlo', 'Dimtse Yared')
        ]
    },
    {
        readingsOnly: true,
        id: 'diresane-michael', title: 'Homilies on the Archangel Michael', am: 'ድርሳነ ሚካኤል',
        archiveTitle: 'Homilies on the Archangel Michael · ድርሳነ ሚካኤል',
        archive: [
            video('Daily reading · Zezewetir', 'ዘዘወትር', '3Yg4NXIOffE', 'masresham'),
            {
                title: 'Manuscript guide',
                source: 'British Library · Or 615',
                url: 'https://searcharchives.bl.uk/catalog/032-003394155'
            }
        ],
        description: 'Monthly readings',
        items: michaelReadings
    },
    {
        readingTitle: 'Hymn to the Virgin Mary',
        id: 'melka-mariam', title: 'Melka Mariam', am: 'መልክአ ማርያም',
        books: [{
            title: 'Hymn to the Virgin Mary · Ge’ez PDF', am: 'መልክአ ማርያም',
            source: 'EthiopianOrthodox.org · 8 pages', url: '/hymns/melka-mariam.pdf',
            originalUrl: 'https://www.ethiopianorthodox.org/amharic/yeqolotbet/lessons/melkamariam.pdf'
        }],
        description: 'Melka Mariam Zema',
        items: [
            video('Chant', 'ዜማ', 'kyriZCvf9ZA'),
            video('Chant', 'ዜማ', 'mwXPDKw7fMU', 'Bete Abe'),
            video('Akuakuam · Lesson 10', 'አቋቋም', 'xXJvT3R1pvQ')
        ]
    },
    {
        readingTitle: 'Hymn to Jesus Christ',
        id: 'melka-eyesus', title: 'Melka Eyesus', am: 'መልክአ ኢየሱስ',
        books: [{
            title: 'Hymn to Jesus Christ · Ge’ez PDF', am: 'መልክአ ኢየሱስ',
            source: 'EthiopianOrthodox.org · 7 pages', url: '/hymns/melka-eyesus.pdf',
            originalUrl: 'https://www.ethiopianorthodox.org/amharic/yeqolotbet/lessons/melkaeyesus.pdf'
        }],
        readingMedia: [video('Chant and reading', 'ዜማና ንባብ', 'MU2P69SEmUY', 'Aklesia')],
        description: 'Melka Eyesus Zema',
        items: [
            video('Chant with notation', 'በምልክት', 'G9TW3dyxXqs')
        ]
    }
];
