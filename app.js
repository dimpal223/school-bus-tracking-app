/* ============================================
   DATA: Districts of Assam
   ============================================ */
const DISTRICTS_DATA = [
    { id: 'kamrup-metro', name: 'Kamrup Metropolitan', icon: '🏙️', description: 'Guwahati & surrounding areas', schoolIds: ['school-1', 'school-2', 'school-3', 'school-km-pvt1', 'school-km-pvt2'] },
    { id: 'kamrup', name: 'Kamrup', icon: '🏛️', description: 'Amingaon & rural Kamrup', schoolIds: ['school-kamrup-1', 'school-kamrup-2', 'school-kamrup-3'] },
    { id: 'jorhat', name: 'Jorhat', icon: '🌿', description: 'Jorhat town & surroundings', schoolIds: ['school-4', 'school-jorhat-2', 'school-jorhat-3'] },
    { id: 'dibrugarh', name: 'Dibrugarh', icon: '🍵', description: 'Dibrugarh city & nearby areas', schoolIds: ['school-5', 'school-dibru-2', 'school-dibru-3'] },
    { id: 'tinsukia', name: 'Tinsukia', icon: '🛤️', description: 'Tinsukia town & surroundings', schoolIds: ['school-6', 'school-tin-2', 'school-tin-3'] },
    { id: 'nalbari', name: 'Nalbari', icon: '🌾', description: 'Nalbari town & nearby areas', schoolIds: ['school-7', 'school-nal-2', 'school-nal-3'] },
    { id: 'sivasagar', name: 'Sivasagar', icon: '🏰', description: 'Sivasagar & historical region', schoolIds: ['school-8', 'school-siv-2', 'school-siv-3'] },
    { id: 'nagaon', name: 'Nagaon', icon: '🌳', description: 'Nagaon town & surroundings', schoolIds: ['school-nagaon-1', 'school-nagaon-2', 'school-nagaon-3'] },
    { id: 'sonitpur', name: 'Sonitpur', icon: '🏔️', description: 'Tezpur & nearby areas', schoolIds: ['school-sonitpur-1', 'school-sonitpur-2', 'school-sonitpur-3'] },
    { id: 'cachar', name: 'Cachar', icon: '🌴', description: 'Silchar & Barak Valley', schoolIds: ['school-cachar-1', 'school-cachar-2', 'school-cachar-3'] },
    { id: 'darrang', name: 'Darrang', icon: '🌻', description: 'Mangaldoi & surroundings', schoolIds: ['school-darrang-1', 'school-darrang-2', 'school-darrang-3'] },
    { id: 'dhubri', name: 'Dhubri', icon: '🌊', description: 'Dhubri & Brahmaputra belt', schoolIds: ['school-dhubri-1', 'school-dhubri-2', 'school-dhubri-3'] },
    { id: 'goalpara', name: 'Goalpara', icon: '🦏', description: 'Goalpara town & surroundings', schoolIds: ['school-goalpara-1', 'school-goalpara-2', 'school-goalpara-3'] },
    { id: 'golaghat', name: 'Golaghat', icon: '🐘', description: 'Golaghat & Kaziranga region', schoolIds: ['school-golaghat-1', 'school-golaghat-2', 'school-golaghat-3'] },
    { id: 'barpeta', name: 'Barpeta', icon: '🛕', description: 'Barpeta & Satra region', schoolIds: ['school-barpeta-1', 'school-barpeta-2', 'school-barpeta-3'] },
    { id: 'bongaigaon', name: 'Bongaigaon', icon: '🏭', description: 'Bongaigaon town & areas', schoolIds: ['school-bongaigaon-1', 'school-bongaigaon-2', 'school-bongaigaon-3'] },
    { id: 'karimganj', name: 'Karimganj', icon: '🌧️', description: 'Karimganj & south Assam', schoolIds: ['school-karimganj-1', 'school-karimganj-2', 'school-karimganj-3'] },
    { id: 'hailakandi', name: 'Hailakandi', icon: '🌱', description: 'Hailakandi town & areas', schoolIds: ['school-hailakandi-1', 'school-hailakandi-2', 'school-hailakandi-3'] },
    { id: 'kokrajhar', name: 'Kokrajhar', icon: '🎋', description: 'Kokrajhar & BTR region', schoolIds: ['school-kokrajhar-1', 'school-kokrajhar-2', 'school-kokrajhar-3'] },
    { id: 'dhemaji', name: 'Dhemaji', icon: '🌅', description: 'Dhemaji & upper Assam', schoolIds: ['school-dhemaji-1', 'school-dhemaji-2', 'school-dhemaji-3'] },
    { id: 'lakhimpur', name: 'Lakhimpur', icon: '🌾', description: 'North Lakhimpur & areas', schoolIds: ['school-lakhimpur-1', 'school-lakhimpur-2', 'school-lakhimpur-3'] },
    { id: 'morigaon', name: 'Morigaon', icon: '🐦', description: 'Morigaon & Pobitora region', schoolIds: ['school-morigaon-1', 'school-morigaon-2', 'school-morigaon-3'] },
    { id: 'karbi-anglong', name: 'Karbi Anglong', icon: '⛰️', description: 'Diphu & hill region', schoolIds: ['school-karbi-1', 'school-karbi-2', 'school-karbi-3'] },
    { id: 'dima-hasao', name: 'Dima Hasao', icon: '🏞️', description: 'Haflong & hill district', schoolIds: ['school-dima-1', 'school-dima-2', 'school-dima-3'] },
    { id: 'baksa', name: 'Baksa', icon: '🌿', description: 'Mushalpur & BTR region', schoolIds: ['school-baksa-1', 'school-baksa-2'] },
    { id: 'chirang', name: 'Chirang', icon: '🎍', description: 'Kajalgaon & BTR areas', schoolIds: ['school-chirang-1', 'school-chirang-2'] },
    { id: 'udalguri', name: 'Udalguri', icon: '🌄', description: 'Udalguri & foothills', schoolIds: ['school-udalguri-1', 'school-udalguri-2'] },
    { id: 'biswanath', name: 'Biswanath', icon: '🌸', description: 'Biswanath Chariali & areas', schoolIds: ['school-biswanath-1', 'school-biswanath-2'] },
    { id: 'charaideo', name: 'Charaideo', icon: '🏺', description: 'Sonari & Ahom heritage', schoolIds: ['school-charaideo-1', 'school-charaideo-2'] },
    { id: 'hojai', name: 'Hojai', icon: '🌼', description: 'Hojai & Lanka region', schoolIds: ['school-hojai-1', 'school-hojai-2'] },
    { id: 'majuli', name: 'Majuli', icon: '🏝️', description: 'Majuli river island', schoolIds: ['school-majuli-1', 'school-majuli-2'] },
    { id: 'west-karbi-anglong', name: 'West Karbi Anglong', icon: '🗻', description: 'Hamren & western hills', schoolIds: ['school-wkarbi-1', 'school-wkarbi-2'] },
    { id: 'south-salmara', name: 'South Salmara-Mankachar', icon: '🌏', description: 'Hatsingimari & border area', schoolIds: ['school-ssm-1', 'school-ssm-2'] },
    { id: 'bajali', name: 'Bajali', icon: '📿', description: 'Pathsala & surroundings', schoolIds: ['school-bajali-1', 'school-bajali-2'] },
    { id: 'tamulpur', name: 'Tamulpur', icon: '🍃', description: 'Tamulpur & BTR foothills', schoolIds: ['school-tamulpur-1', 'school-tamulpur-2'] }
];

/* ============================================
   DATA: Schools, Buses, Routes — ASSAM
   ============================================ */
const SCHOOLS_DATA = [
    {
        id: 'school-1',
        name: 'Delhi Public School',
        location: 'Maligaon, Guwahati',
        district: 'kamrup-metro',
        icon: '🏫',
        coords: [26.1841, 91.7303],
        buses: [
            {
                id: 'bus-1-1',
                number: 'DPS-01',
                name: 'Bus 01 - Paltan Bazaar Route',
                route: 'Paltan Bazaar → Chandmari → Maligaon',
                stops: [
                    { name: 'Paltan Bazaar', coords: [26.1878, 91.7460], time: '7:00 AM' },
                    { name: 'Fancy Bazaar', coords: [26.1860, 91.7420], time: '7:06 AM' },
                    { name: 'Pan Bazaar', coords: [26.1850, 91.7380], time: '7:12 AM' },
                    { name: 'Chandmari', coords: [26.1870, 91.7350], time: '7:18 AM' },
                    { name: 'Zoo Road Tiniali', coords: [26.1855, 91.7320], time: '7:25 AM' },
                    { name: 'DPS Maligaon Gate', coords: [26.1841, 91.7303], time: '7:35 AM' }
                ]
            },
            {
                id: 'bus-1-2',
                number: 'DPS-02',
                name: 'Bus 02 - Dispur Route',
                route: 'Dispur → Ganeshguri → Maligaon',
                stops: [
                    { name: 'Dispur Last Gate', coords: [26.1400, 91.7880], time: '6:50 AM' },
                    { name: 'Ganeshguri', coords: [26.1520, 91.7780], time: '7:00 AM' },
                    { name: 'Six Mile', coords: [26.1600, 91.7680], time: '7:08 AM' },
                    { name: 'Beltola Chariali', coords: [26.1550, 91.7600], time: '7:15 AM' },
                    { name: 'Bhangagarh', coords: [26.1750, 91.7450], time: '7:25 AM' },
                    { name: 'DPS Maligaon Gate', coords: [26.1841, 91.7303], time: '7:35 AM' }
                ]
            },
            {
                id: 'bus-1-3',
                number: 'DPS-03',
                name: 'Bus 03 - Noonmati Route',
                route: 'Noonmati → Rehabari → Maligaon',
                stops: [
                    { name: 'Noonmati Chariali', coords: [26.2000, 91.7580], time: '7:00 AM' },
                    { name: 'Narengi Tiniali', coords: [26.1960, 91.7530], time: '7:07 AM' },
                    { name: 'Rehabari', coords: [26.1920, 91.7480], time: '7:14 AM' },
                    { name: 'Ulubari', coords: [26.1890, 91.7420], time: '7:20 AM' },
                    { name: 'Khanapara', coords: [26.1870, 91.7370], time: '7:27 AM' },
                    { name: 'DPS Maligaon Gate', coords: [26.1841, 91.7303], time: '7:35 AM' }
                ]
            }
        ]
    },
    {
        id: 'school-2',
        name: 'Don Bosco School',
        location: 'Panbazar, Guwahati',
        district: 'kamrup-metro',
        icon: '🎓',
        coords: [26.1856, 91.7415],
        buses: [
            {
                id: 'bus-2-1',
                number: 'DBS-01',
                name: 'Bus 01 - Basistha Route',
                route: 'Basistha → Hatigaon → Panbazar',
                stops: [
                    { name: 'Basistha Temple', coords: [26.1150, 91.7950], time: '6:45 AM' },
                    { name: 'Hatigaon Chariali', coords: [26.1280, 91.7850], time: '6:55 AM' },
                    { name: 'Survey Tiniali', coords: [26.1400, 91.7750], time: '7:05 AM' },
                    { name: 'Zoo Tiniali', coords: [26.1600, 91.7600], time: '7:15 AM' },
                    { name: 'GS Road Last Gate', coords: [26.1750, 91.7500], time: '7:22 AM' },
                    { name: 'Don Bosco Gate', coords: [26.1856, 91.7415], time: '7:35 AM' }
                ]
            },
            {
                id: 'bus-2-2',
                number: 'DBS-02',
                name: 'Bus 02 - North Guwahati Route',
                route: 'North Guwahati → Kamakhya → Panbazar',
                stops: [
                    { name: 'North Guwahati', coords: [26.2100, 91.7100], time: '6:50 AM' },
                    { name: 'Kamakhya Temple', coords: [26.2000, 91.7150], time: '7:00 AM' },
                    { name: 'Nilachal', coords: [26.1970, 91.7200], time: '7:08 AM' },
                    { name: 'Maligaon Railway', coords: [26.1900, 91.7280], time: '7:16 AM' },
                    { name: 'Bharalumukh', coords: [26.1880, 91.7350], time: '7:25 AM' },
                    { name: 'Don Bosco Gate', coords: [26.1856, 91.7415], time: '7:35 AM' }
                ]
            }
        ]
    },
    {
        id: 'school-3',
        name: 'Kendriya Vidyalaya',
        location: 'Khanapara, Guwahati',
        district: 'kamrup-metro',
        icon: '🏛️',
        coords: [26.1370, 91.8020],
        buses: [
            {
                id: 'bus-3-1',
                number: 'KV-01',
                name: 'Bus 01 - City Route',
                route: 'Uzanbazar → GS Road → Khanapara',
                stops: [
                    { name: 'Uzanbazar', coords: [26.1900, 91.7460], time: '6:50 AM' },
                    { name: 'Silpukhuri', coords: [26.1850, 91.7520], time: '6:58 AM' },
                    { name: 'Latasil', coords: [26.1800, 91.7580], time: '7:05 AM' },
                    { name: 'GS Road Ganeshguri', coords: [26.1600, 91.7750], time: '7:15 AM' },
                    { name: 'Sixmile', coords: [26.1480, 91.7900], time: '7:25 AM' },
                    { name: 'KV Khanapara Gate', coords: [26.1370, 91.8020], time: '7:35 AM' }
                ]
            },
            {
                id: 'bus-3-2',
                number: 'KV-02',
                name: 'Bus 02 - Jalukbari Route',
                route: 'Jalukbari → Paltanbazar → Khanapara',
                stops: [
                    { name: 'Jalukbari (IIT Guwahati)', coords: [26.1900, 91.6900], time: '6:40 AM' },
                    { name: 'Adabari', coords: [26.1880, 91.7150], time: '6:55 AM' },
                    { name: 'Paltanbazar Station', coords: [26.1860, 91.7450], time: '7:08 AM' },
                    { name: 'Chandmari Chariali', coords: [26.1750, 91.7600], time: '7:17 AM' },
                    { name: 'Beltola Tiniali', coords: [26.1500, 91.7850], time: '7:27 AM' },
                    { name: 'KV Khanapara Gate', coords: [26.1370, 91.8020], time: '7:35 AM' }
                ]
            }
        ]
    },
    {
        id: 'school-4',
        name: 'South Point School',
        location: 'AT Road, Jorhat',
        district: 'jorhat',
        icon: '📚',
        coords: [26.7508, 94.2078],
        buses: [
            {
                id: 'bus-4-1',
                number: 'SPS-01',
                name: 'Bus 01 - Jorhat Town Route',
                route: 'Tarajan → Gar Ali → AT Road',
                stops: [
                    { name: 'Tarajan Tiniali', coords: [26.7700, 94.2300], time: '7:00 AM' },
                    { name: 'Circuit House', coords: [26.7650, 94.2250], time: '7:07 AM' },
                    { name: 'Gar Ali', coords: [26.7600, 94.2200], time: '7:14 AM' },
                    { name: 'Baruah Chariali', coords: [26.7560, 94.2150], time: '7:20 AM' },
                    { name: 'Jorhat Town Station', coords: [26.7530, 94.2100], time: '7:27 AM' },
                    { name: 'South Point Gate', coords: [26.7508, 94.2078], time: '7:35 AM' }
                ]
            }
        ]
    },
    {
        id: 'school-5',
        name: 'Holy Child School',
        location: 'Graham Bazaar, Dibrugarh',
        district: 'dibrugarh',
        icon: '🌟',
        coords: [27.4728, 94.9120],
        buses: [
            {
                id: 'bus-5-1',
                number: 'HCS-01',
                name: 'Bus 01 - Dibrugarh City Route',
                route: 'Chowkidingee → Thana Chariali → Graham Bazaar',
                stops: [
                    { name: 'Chowkidingee', coords: [27.4850, 94.9300], time: '7:00 AM' },
                    { name: 'Milan Nagar', coords: [27.4820, 94.9250], time: '7:06 AM' },
                    { name: 'Thana Chariali', coords: [27.4790, 94.9200], time: '7:13 AM' },
                    { name: 'HS Road', coords: [27.4760, 94.9160], time: '7:20 AM' },
                    { name: 'Circuit House', coords: [27.4740, 94.9140], time: '7:26 AM' },
                    { name: 'Holy Child Gate', coords: [27.4728, 94.9120], time: '7:35 AM' }
                ]
            },
            {
                id: 'bus-5-2',
                number: 'HCS-02',
                name: 'Bus 02 - Lepetkata Route',
                route: 'Lepetkata → Mohanbari → Graham Bazaar',
                stops: [
                    { name: 'Lepetkata', coords: [27.4550, 94.9700], time: '6:45 AM' },
                    { name: 'Mohanbari Airport', coords: [27.4600, 94.9550], time: '6:55 AM' },
                    { name: 'Jalan Nagar', coords: [27.4650, 94.9400], time: '7:05 AM' },
                    { name: 'RRL Tiniali', coords: [27.4700, 94.9300], time: '7:15 AM' },
                    { name: 'AT Road Chowk', coords: [27.4720, 94.9200], time: '7:25 AM' },
                    { name: 'Holy Child Gate', coords: [27.4728, 94.9120], time: '7:35 AM' }
                ]
            }
        ]
    },
    {
        id: 'school-6',
        name: 'Sankardev Sishu Vidya Niketan',
        location: 'Tinsukia Town',
        district: 'tinsukia',
        icon: '📖',
        coords: [27.4890, 95.3570],
        buses: [
            {
                id: 'bus-6-1',
                number: 'SSVN-01',
                name: 'Bus 01 - Tinsukia Town Route',
                route: 'Makum Road → Chirwapatty → School',
                stops: [
                    { name: 'Makum Road Tiniali', coords: [27.5050, 95.3750], time: '7:00 AM' },
                    { name: 'Rangagora', coords: [27.5010, 95.3700], time: '7:07 AM' },
                    { name: 'Chirwapatty', coords: [27.4970, 95.3650], time: '7:13 AM' },
                    { name: 'Tinsukia Club', coords: [27.4940, 95.3620], time: '7:19 AM' },
                    { name: 'Tinsukia Station', coords: [27.4910, 95.3590], time: '7:26 AM' },
                    { name: 'SSVN School Gate', coords: [27.4890, 95.3570], time: '7:35 AM' }
                ]
            }
        ]
    },
    {
        id: 'school-7',
        name: 'Assam Jatiya Bidyalay',
        location: 'Nalbari Town',
        district: 'nalbari',
        icon: '🎒',
        coords: [26.4440, 91.4380],
        buses: [
            {
                id: 'bus-7-1',
                number: 'AJB-01',
                name: 'Bus 01 - Nalbari Route',
                route: 'Tihu → Barimukh → Nalbari',
                stops: [
                    { name: 'Tihu Chariali', coords: [26.4750, 91.3900], time: '6:50 AM' },
                    { name: 'Barimukh', coords: [26.4680, 91.4000], time: '7:00 AM' },
                    { name: 'Ghograpar', coords: [26.4600, 91.4100], time: '7:08 AM' },
                    { name: 'Nalbari Court', coords: [26.4520, 91.4250], time: '7:18 AM' },
                    { name: 'Nalbari Station', coords: [26.4480, 91.4320], time: '7:25 AM' },
                    { name: 'AJB School Gate', coords: [26.4440, 91.4380], time: '7:35 AM' }
                ]
            }
        ]
    },
    {
        id: 'school-8',
        name: 'Sivasagar Government HS',
        location: 'Sivasagar Town',
        district: 'sivasagar',
        icon: '🏰',
        coords: [26.9840, 94.6300],
        buses: [
            {
                id: 'bus-8-1',
                number: 'SGHS-01',
                name: 'Bus 01 - Sivasagar Route',
                route: 'Nazira → Gaurisagar → Sivasagar',
                stops: [
                    { name: 'Nazira Town', coords: [26.9100, 94.6800], time: '6:45 AM' },
                    { name: 'Simaluguri', coords: [26.9300, 94.6700], time: '6:55 AM' },
                    { name: 'Gaurisagar', coords: [26.9500, 94.6550], time: '7:05 AM' },
                    { name: 'Joysagar', coords: [26.9650, 94.6450], time: '7:15 AM' },
                    { name: 'Rang Ghar', coords: [26.9780, 94.6370], time: '7:25 AM' },
                    { name: 'SGHS School Gate', coords: [26.9840, 94.6300], time: '7:35 AM' }
                ]
            }
        ]
    },
    {
        id: 'school-kamrup-1', name: 'Pandu College HS Section', location: 'Pandu, Kamrup', district: 'kamrup', icon: '🏫',
        coords: [26.1700, 91.6800],
        buses: [{
            id: 'bus-kamrup-1', number: 'KR-01', name: 'Bus 01 - Amingaon Route', route: 'Amingaon → Pandu',
            stops: [
                { name: 'Amingaon', coords: [26.2000, 91.6600], time: '7:00 AM' },
                { name: 'North Guwahati Bazar', coords: [26.1950, 91.6650], time: '7:08 AM' },
                { name: 'Changsari', coords: [26.1880, 91.6700], time: '7:16 AM' },
                { name: 'Pandu Ghat', coords: [26.1750, 91.6750], time: '7:25 AM' },
                { name: 'Pandu College Gate', coords: [26.1700, 91.6800], time: '7:35 AM' }
            ]
        }]
    },
    {
        id: 'school-nagaon-1', name: 'Nowgong Higher Secondary', location: 'Nagaon Town', district: 'nagaon', icon: '🏫',
        coords: [26.3509, 92.6826],
        buses: [{
            id: 'bus-nagaon-1', number: 'NG-01', name: 'Bus 01 - Nagaon Town Route', route: 'Haibargaon → Nagaon',
            stops: [
                { name: 'Haibargaon', coords: [26.3800, 92.7100], time: '7:00 AM' },
                { name: 'Itachali', coords: [26.3700, 92.7000], time: '7:08 AM' },
                { name: 'Nagaon Bus Stand', coords: [26.3600, 92.6900], time: '7:16 AM' },
                { name: 'Nagaon DC Office', coords: [26.3550, 92.6860], time: '7:25 AM' },
                { name: 'Nowgong HS Gate', coords: [26.3509, 92.6826], time: '7:35 AM' }
            ]
        }]
    },
    {
        id: 'school-sonitpur-1', name: 'Tezpur Academy', location: 'Tezpur Town', district: 'sonitpur', icon: '🎓',
        coords: [26.6338, 92.7890],
        buses: [{
            id: 'bus-sonitpur-1', number: 'SP-01', name: 'Bus 01 - Tezpur Route', route: 'Dekargaon → Tezpur',
            stops: [
                { name: 'Dekargaon', coords: [26.6600, 92.8200], time: '7:00 AM' },
                { name: 'Mahabhairab', coords: [26.6550, 92.8100], time: '7:08 AM' },
                { name: 'Tezpur University Gate', coords: [26.6480, 92.8000], time: '7:15 AM' },
                { name: 'Tezpur Court', coords: [26.6400, 92.7950], time: '7:25 AM' },
                { name: 'Tezpur Academy Gate', coords: [26.6338, 92.7890], time: '7:35 AM' }
            ]
        }]
    },
    {
        id: 'school-cachar-1', name: 'Cachar High School', location: 'Silchar Town', district: 'cachar', icon: '📚',
        coords: [24.8333, 92.7789],
        buses: [{
            id: 'bus-cachar-1', number: 'CC-01', name: 'Bus 01 - Silchar Route', route: 'Tarapur → Silchar',
            stops: [
                { name: 'Tarapur', coords: [24.8600, 92.8000], time: '7:00 AM' },
                { name: 'Ambicapatty', coords: [24.8500, 92.7950], time: '7:08 AM' },
                { name: 'Silchar Station', coords: [24.8420, 92.7880], time: '7:16 AM' },
                { name: 'Rangirkhari', coords: [24.8370, 92.7830], time: '7:25 AM' },
                { name: 'Cachar HS Gate', coords: [24.8333, 92.7789], time: '7:35 AM' }
            ]
        }]
    },
    {
        id: 'school-darrang-1', name: 'Mangaldoi Govt HS', location: 'Mangaldoi Town', district: 'darrang', icon: '🏛️',
        coords: [26.4420, 92.0300],
        buses: [{
            id: 'bus-darrang-1', number: 'DR-01', name: 'Bus 01 - Mangaldoi Route', route: 'Sipajhar → Mangaldoi',
            stops: [
                { name: 'Sipajhar', coords: [26.3900, 91.9800], time: '7:00 AM' },
                { name: 'Dalgaon', coords: [26.4050, 91.9950], time: '7:08 AM' },
                { name: 'Kharupetia', coords: [26.4200, 92.0100], time: '7:16 AM' },
                { name: 'Mangaldoi Bazar', coords: [26.4350, 92.0230], time: '7:25 AM' },
                { name: 'Mangaldoi Govt HS Gate', coords: [26.4420, 92.0300], time: '7:35 AM' }
            ]
        }]
    },
    {
        id: 'school-dhubri-1', name: 'Dhubri Govt Boys HS', location: 'Dhubri Town', district: 'dhubri', icon: '🌟',
        coords: [26.0220, 89.9790],
        buses: [{
            id: 'bus-dhubri-1', number: 'DB-01', name: 'Bus 01 - Dhubri Route', route: 'Gauripur → Dhubri',
            stops: [
                { name: 'Gauripur', coords: [26.0800, 89.9600], time: '7:00 AM' },
                { name: 'Bilasipara Tiniali', coords: [26.0600, 89.9650], time: '7:08 AM' },
                { name: 'Dhubri Station', coords: [26.0400, 89.9700], time: '7:16 AM' },
                { name: 'Dhubri Lake', coords: [26.0300, 89.9750], time: '7:25 AM' },
                { name: 'Dhubri Boys HS Gate', coords: [26.0220, 89.9790], time: '7:35 AM' }
            ]
        }]
    },
    {
        id: 'school-goalpara-1', name: 'Goalpara HS School', location: 'Goalpara Town', district: 'goalpara', icon: '🎒',
        coords: [26.1700, 90.6250],
        buses: [{
            id: 'bus-goalpara-1', number: 'GP-01', name: 'Bus 01 - Goalpara Route', route: 'Lakhipur → Goalpara',
            stops: [
                { name: 'Lakhipur', coords: [26.1400, 90.5900], time: '7:00 AM' },
                { name: 'Dudhnoi', coords: [26.1480, 90.6000], time: '7:08 AM' },
                { name: 'Agia', coords: [26.1560, 90.6100], time: '7:16 AM' },
                { name: 'Goalpara Bazar', coords: [26.1650, 90.6200], time: '7:25 AM' },
                { name: 'Goalpara HS Gate', coords: [26.1700, 90.6250], time: '7:35 AM' }
            ]
        }]
    },
    {
        id: 'school-golaghat-1', name: 'Golaghat Govt HS', location: 'Golaghat Town', district: 'golaghat', icon: '🐘',
        coords: [26.5140, 93.9620],
        buses: [{
            id: 'bus-golaghat-1', number: 'GG-01', name: 'Bus 01 - Golaghat Route', route: 'Bokakhat → Golaghat',
            stops: [
                { name: 'Bokakhat', coords: [26.6300, 93.6000], time: '6:45 AM' },
                { name: 'Numaligarh', coords: [26.6100, 93.7200], time: '6:58 AM' },
                { name: 'Dergaon', coords: [26.5600, 93.8500], time: '7:12 AM' },
                { name: 'Golaghat Station', coords: [26.5200, 93.9500], time: '7:25 AM' },
                { name: 'Golaghat Govt HS Gate', coords: [26.5140, 93.9620], time: '7:35 AM' }
            ]
        }]
    },
    {
        id: 'school-barpeta-1', name: 'Barpeta Vidyapith', location: 'Barpeta Town', district: 'barpeta', icon: '🛕',
        coords: [26.3200, 91.0000],
        buses: [{
            id: 'bus-barpeta-1', number: 'BP-01', name: 'Bus 01 - Barpeta Route', route: 'Howly → Barpeta',
            stops: [
                { name: 'Howly', coords: [26.3800, 90.9600], time: '7:00 AM' },
                { name: 'Sorbhog', coords: [26.3600, 90.9700], time: '7:08 AM' },
                { name: 'Keotkuchi', coords: [26.3450, 90.9850], time: '7:16 AM' },
                { name: 'Barpeta Road', coords: [26.3300, 90.9930], time: '7:25 AM' },
                { name: 'Barpeta Vidyapith Gate', coords: [26.3200, 91.0000], time: '7:35 AM' }
            ]
        }]
    },
    {
        id: 'school-bongaigaon-1', name: 'Bongaigaon HS School', location: 'Bongaigaon Town', district: 'bongaigaon', icon: '🏭',
        coords: [26.4800, 90.5580],
        buses: [{
            id: 'bus-bongaigaon-1', number: 'BG-01', name: 'Bus 01 - Bongaigaon Route', route: 'Abhayapuri → Bongaigaon',
            stops: [
                { name: 'Abhayapuri', coords: [26.3300, 90.6800], time: '7:00 AM' },
                { name: 'New Bongaigaon', coords: [26.3900, 90.6300], time: '7:10 AM' },
                { name: 'Bongaigaon Station', coords: [26.4500, 90.5700], time: '7:22 AM' },
                { name: 'Bongaigaon Bazar', coords: [26.4700, 90.5620], time: '7:30 AM' },
                { name: 'Bongaigaon HS Gate', coords: [26.4800, 90.5580], time: '7:35 AM' }
            ]
        }]
    },
    {
        id: 'school-karimganj-1', name: 'Karimganj Collegiate School', location: 'Karimganj Town', district: 'karimganj', icon: '📖',
        coords: [24.8650, 92.3560],
        buses: [{
            id: 'bus-karimganj-1', number: 'KG-01', name: 'Bus 01 - Karimganj Route', route: 'Badarpur → Karimganj',
            stops: [
                { name: 'Badarpur', coords: [24.8700, 92.5900], time: '6:50 AM' },
                { name: 'Nilambazar', coords: [24.8680, 92.5000], time: '7:05 AM' },
                { name: 'Patharkandi', coords: [24.8660, 92.4200], time: '7:18 AM' },
                { name: 'Karimganj Station', coords: [24.8655, 92.3700], time: '7:28 AM' },
                { name: 'Karimganj Collegiate Gate', coords: [24.8650, 92.3560], time: '7:35 AM' }
            ]
        }]
    },
    {
        id: 'school-hailakandi-1', name: 'Hailakandi Govt HS', location: 'Hailakandi Town', district: 'hailakandi', icon: '🌱',
        coords: [24.6810, 92.5640],
        buses: [{
            id: 'bus-hailakandi-1', number: 'HK-01', name: 'Bus 01 - Hailakandi Route', route: 'Katlicherra → Hailakandi',
            stops: [
                { name: 'Katlicherra', coords: [24.7100, 92.6000], time: '7:00 AM' },
                { name: 'Algapur', coords: [24.7000, 92.5900], time: '7:08 AM' },
                { name: 'Lala Bazar', coords: [24.6920, 92.5800], time: '7:16 AM' },
                { name: 'Hailakandi Bazar', coords: [24.6850, 92.5700], time: '7:25 AM' },
                { name: 'Hailakandi Govt HS Gate', coords: [24.6810, 92.5640], time: '7:35 AM' }
            ]
        }]
    },
    {
        id: 'school-kokrajhar-1', name: 'Kokrajhar Govt HS', location: 'Kokrajhar Town', district: 'kokrajhar', icon: '🎋',
        coords: [26.4050, 90.2670],
        buses: [{
            id: 'bus-kokrajhar-1', number: 'KK-01', name: 'Bus 01 - Kokrajhar Route', route: 'Gossaigaon → Kokrajhar',
            stops: [
                { name: 'Gossaigaon', coords: [26.4500, 89.9600], time: '6:50 AM' },
                { name: 'Dotma', coords: [26.4400, 90.0600], time: '7:03 AM' },
                { name: 'Titaguri', coords: [26.4250, 90.1600], time: '7:16 AM' },
                { name: 'Kokrajhar Station', coords: [26.4100, 90.2500], time: '7:28 AM' },
                { name: 'Kokrajhar Govt HS Gate', coords: [26.4050, 90.2670], time: '7:35 AM' }
            ]
        }]
    },
    {
        id: 'school-dhemaji-1', name: 'Dhemaji HS School', location: 'Dhemaji Town', district: 'dhemaji', icon: '🌅',
        coords: [27.4840, 94.5820],
        buses: [{
            id: 'bus-dhemaji-1', number: 'DM-01', name: 'Bus 01 - Dhemaji Route', route: 'Silapathar → Dhemaji',
            stops: [
                { name: 'Silapathar', coords: [27.5900, 94.7000], time: '6:50 AM' },
                { name: 'Gogamukh', coords: [27.5500, 94.6600], time: '7:04 AM' },
                { name: 'Jonai Tiniali', coords: [27.5200, 94.6200], time: '7:16 AM' },
                { name: 'Dhemaji Bazar', coords: [27.4900, 94.5900], time: '7:28 AM' },
                { name: 'Dhemaji HS Gate', coords: [27.4840, 94.5820], time: '7:35 AM' }
            ]
        }]
    },
    {
        id: 'school-lakhimpur-1', name: 'North Lakhimpur Govt HS', location: 'North Lakhimpur', district: 'lakhimpur', icon: '🌾',
        coords: [27.2360, 94.1040],
        buses: [{
            id: 'bus-lakhimpur-1', number: 'LK-01', name: 'Bus 01 - Lakhimpur Route', route: 'Narayanpur → N. Lakhimpur',
            stops: [
                { name: 'Narayanpur', coords: [27.2000, 94.1500], time: '7:00 AM' },
                { name: 'Bihpuria', coords: [27.2100, 94.1350], time: '7:08 AM' },
                { name: 'Laluk', coords: [27.2200, 94.1200], time: '7:16 AM' },
                { name: 'Lakhimpur Court', coords: [27.2300, 94.1100], time: '7:25 AM' },
                { name: 'N. Lakhimpur Govt HS Gate', coords: [27.2360, 94.1040], time: '7:35 AM' }
            ]
        }]
    },
    {
        id: 'school-morigaon-1', name: 'Morigaon Govt HS', location: 'Morigaon Town', district: 'morigaon', icon: '🐦',
        coords: [26.2500, 92.3400],
        buses: [{
            id: 'bus-morigaon-1', number: 'MR-01', name: 'Bus 01 - Morigaon Route', route: 'Jagiroad → Morigaon',
            stops: [
                { name: 'Jagiroad', coords: [26.2300, 92.3700], time: '7:00 AM' },
                { name: 'Dharamtul', coords: [26.2350, 92.3600], time: '7:10 AM' },
                { name: 'Morigaon Bazar', coords: [26.2450, 92.3450], time: '7:25 AM' },
                { name: 'Morigaon Govt HS Gate', coords: [26.2500, 92.3400], time: '7:35 AM' }
            ]
        }]
    },
    {
        id: 'school-karbi-1', name: 'Diphu Govt HS', location: 'Diphu Town', district: 'karbi-anglong', icon: '⛰️',
        coords: [25.8430, 93.4310],
        buses: [{
            id: 'bus-karbi-1', number: 'KA-01', name: 'Bus 01 - Diphu Route', route: 'Bokajan → Diphu',
            stops: [
                { name: 'Bokajan', coords: [25.8800, 93.7800], time: '6:45 AM' },
                { name: 'Manja', coords: [25.8700, 93.6500], time: '7:00 AM' },
                { name: 'Diphu Station', coords: [25.8500, 93.4500], time: '7:25 AM' },
                { name: 'Diphu Govt HS Gate', coords: [25.8430, 93.4310], time: '7:35 AM' }
            ]
        }]
    },
    {
        id: 'school-dima-1', name: 'Haflong Govt HS', location: 'Haflong Town', district: 'dima-hasao', icon: '🏞️',
        coords: [25.1650, 93.0110],
        buses: [{
            id: 'bus-dima-1', number: 'DH-01', name: 'Bus 01 - Haflong Route', route: 'Maibang → Haflong',
            stops: [
                { name: 'Maibang', coords: [25.3000, 93.1300], time: '6:50 AM' },
                { name: 'Jatinga', coords: [25.2500, 93.0800], time: '7:08 AM' },
                { name: 'Haflong Bazar', coords: [25.1700, 93.0150], time: '7:28 AM' },
                { name: 'Haflong Govt HS Gate', coords: [25.1650, 93.0110], time: '7:35 AM' }
            ]
        }]
    },
    {
        id: 'school-baksa-1', name: 'Mushalpur HS School', location: 'Mushalpur Town', district: 'baksa', icon: '🌿',
        coords: [26.6600, 91.2600],
        buses: [{
            id: 'bus-baksa-1', number: 'BK-01', name: 'Bus 01 - Mushalpur Route', route: 'Tamulpur → Mushalpur',
            stops: [
                { name: 'Goreswar', coords: [26.6300, 91.3200], time: '7:00 AM' },
                { name: 'Barama', coords: [26.6400, 91.3000], time: '7:10 AM' },
                { name: 'Mushalpur Bazar', coords: [26.6550, 91.2650], time: '7:25 AM' },
                { name: 'Mushalpur HS Gate', coords: [26.6600, 91.2600], time: '7:35 AM' }
            ]
        }]
    },
    {
        id: 'school-chirang-1', name: 'Kajalgaon HS School', location: 'Kajalgaon Town', district: 'chirang', icon: '🎍',
        coords: [26.5800, 90.5500],
        buses: [{
            id: 'bus-chirang-1', number: 'CH-01', name: 'Bus 01 - Kajalgaon Route', route: 'Bijni → Kajalgaon',
            stops: [
                { name: 'Bijni', coords: [26.4900, 90.6500], time: '7:00 AM' },
                { name: 'Sidli', coords: [26.5200, 90.6100], time: '7:10 AM' },
                { name: 'Kajalgaon Bazar', coords: [26.5700, 90.5550], time: '7:25 AM' },
                { name: 'Kajalgaon HS Gate', coords: [26.5800, 90.5500], time: '7:35 AM' }
            ]
        }]
    },
    {
        id: 'school-udalguri-1', name: 'Udalguri HS School', location: 'Udalguri Town', district: 'udalguri', icon: '🌄',
        coords: [26.7530, 92.1020],
        buses: [{
            id: 'bus-udalguri-1', number: 'UD-01', name: 'Bus 01 - Udalguri Route', route: 'Tangla → Udalguri',
            stops: [
                { name: 'Tangla', coords: [26.6200, 92.0200], time: '7:00 AM' },
                { name: 'Khoirabari', coords: [26.6600, 92.0500], time: '7:10 AM' },
                { name: 'Udalguri Bazar', coords: [26.7400, 92.0950], time: '7:25 AM' },
                { name: 'Udalguri HS Gate', coords: [26.7530, 92.1020], time: '7:35 AM' }
            ]
        }]
    },
    {
        id: 'school-biswanath-1', name: 'Biswanath Chariali HS', location: 'Biswanath Chariali', district: 'biswanath', icon: '🌸',
        coords: [26.7280, 93.1520],
        buses: [{
            id: 'bus-biswanath-1', number: 'BN-01', name: 'Bus 01 - Biswanath Route', route: 'Gahpur → Biswanath',
            stops: [
                { name: 'Gahpur', coords: [26.8600, 93.1800], time: '7:00 AM' },
                { name: 'Gingia', coords: [26.8100, 93.1700], time: '7:10 AM' },
                { name: 'Biswanath Chariali Bazar', coords: [26.7350, 93.1560], time: '7:25 AM' },
                { name: 'Biswanath HS Gate', coords: [26.7280, 93.1520], time: '7:35 AM' }
            ]
        }]
    },
    {
        id: 'school-charaideo-1', name: 'Sonari HS School', location: 'Sonari Town', district: 'charaideo', icon: '🏺',
        coords: [27.0260, 95.0090],
        buses: [{
            id: 'bus-charaideo-1', number: 'CR-01', name: 'Bus 01 - Sonari Route', route: 'Sapekhati → Sonari',
            stops: [
                { name: 'Sapekhati', coords: [27.0000, 94.9500], time: '7:00 AM' },
                { name: 'Mahmara', coords: [27.0100, 94.9700], time: '7:10 AM' },
                { name: 'Sonari Bazar', coords: [27.0200, 95.0000], time: '7:25 AM' },
                { name: 'Sonari HS Gate', coords: [27.0260, 95.0090], time: '7:35 AM' }
            ]
        }]
    },
    {
        id: 'school-hojai-1', name: 'Hojai Girls HS', location: 'Hojai Town', district: 'hojai', icon: '🌼',
        coords: [26.0000, 92.8600],
        buses: [{
            id: 'bus-hojai-1', number: 'HJ-01', name: 'Bus 01 - Hojai Route', route: 'Lanka → Hojai',
            stops: [
                { name: 'Lanka', coords: [25.9500, 92.8200], time: '7:00 AM' },
                { name: 'Lumding', coords: [25.9700, 92.8350], time: '7:10 AM' },
                { name: 'Hojai Bazar', coords: [25.9900, 92.8530], time: '7:25 AM' },
                { name: 'Hojai Girls HS Gate', coords: [26.0000, 92.8600], time: '7:35 AM' }
            ]
        }]
    },
    {
        id: 'school-majuli-1', name: 'Majuli HS School', location: 'Garamur, Majuli', district: 'majuli', icon: '🏝️',
        coords: [26.9500, 94.1700],
        buses: [{
            id: 'bus-majuli-1', number: 'MJ-01', name: 'Bus 01 - Majuli Route', route: 'Kamalabari → Garamur',
            stops: [
                { name: 'Kamalabari Ghat', coords: [26.9400, 94.2100], time: '7:00 AM' },
                { name: 'Auniati Satra', coords: [26.9430, 94.1950], time: '7:10 AM' },
                { name: 'Garamur Bazar', coords: [26.9470, 94.1750], time: '7:25 AM' },
                { name: 'Majuli HS Gate', coords: [26.9500, 94.1700], time: '7:35 AM' }
            ]
        }]
    },
    {
        id: 'school-wkarbi-1', name: 'Hamren HS School', location: 'Hamren Town', district: 'west-karbi-anglong', icon: '🗻',
        coords: [25.9700, 93.0600],
        buses: [{
            id: 'bus-wkarbi-1', number: 'WK-01', name: 'Bus 01 - Hamren Route', route: 'Donkamokam → Hamren',
            stops: [
                { name: 'Donkamokam', coords: [25.9400, 93.1100], time: '7:00 AM' },
                { name: 'Rongkhang', coords: [25.9500, 93.0900], time: '7:10 AM' },
                { name: 'Hamren Bazar', coords: [25.9650, 93.0650], time: '7:25 AM' },
                { name: 'Hamren HS Gate', coords: [25.9700, 93.0600], time: '7:35 AM' }
            ]
        }]
    },
    {
        id: 'school-ssm-1', name: 'Hatsingimari HS School', location: 'Hatsingimari', district: 'south-salmara', icon: '🌏',
        coords: [25.5700, 89.8500],
        buses: [{
            id: 'bus-ssm-1', number: 'SS-01', name: 'Bus 01 - Hatsingimari Route', route: 'Mankachar → Hatsingimari',
            stops: [
                { name: 'Mankachar', coords: [25.5300, 89.8700], time: '7:00 AM' },
                { name: 'Fekamari', coords: [25.5450, 89.8630], time: '7:10 AM' },
                { name: 'Hatsingimari Bazar', coords: [25.5650, 89.8530], time: '7:25 AM' },
                { name: 'Hatsingimari HS Gate', coords: [25.5700, 89.8500], time: '7:35 AM' }
            ]
        }]
    },
    {
        id: 'school-bajali-1', name: 'Pathsala HS School', location: 'Pathsala Town', district: 'bajali', icon: '📿',
        coords: [26.4900, 91.0200],
        buses: [{
            id: 'bus-bajali-1', number: 'BJ-01', name: 'Bus 01 - Pathsala Route', route: 'Bajali → Pathsala',
            stops: [
                { name: 'Bajali Chariali', coords: [26.4500, 90.9800], time: '7:00 AM' },
                { name: 'Sarukshetri', coords: [26.4650, 90.9950], time: '7:10 AM' },
                { name: 'Pathsala Bazar', coords: [26.4850, 91.0150], time: '7:25 AM' },
                { name: 'Pathsala HS Gate', coords: [26.4900, 91.0200], time: '7:35 AM' }
            ]
        }]
    },
    {
        id: 'school-tamulpur-1', name: 'Tamulpur HS School', location: 'Tamulpur Town', district: 'tamulpur', icon: '🍃',
        coords: [26.6200, 91.0300],
        buses: [{
            id: 'bus-tamulpur-1', number: 'TP-01', name: 'Bus 01 - Tamulpur Route', route: 'Kumarikata → Tamulpur',
            stops: [
                { name: 'Kumarikata', coords: [26.6500, 91.0700], time: '7:00 AM' },
                { name: 'Nikashi', coords: [26.6400, 91.0550], time: '7:10 AM' },
                { name: 'Tamulpur Bazar', coords: [26.6250, 91.0350], time: '7:25 AM' },
                { name: 'Tamulpur HS Gate', coords: [26.6200, 91.0300], time: '7:35 AM' }
            ]
        }]
    }
    ,
    { id: 'school-km-pvt1', name: 'Royal Global School', location: 'Basistha, Guwahati', district: 'kamrup-metro', icon: '🌟', coords: [26.12, 91.805], buses: [{ id: 'bus-km-p1', number: 'RGS-01', name: 'Bus 01 - Beltola Route', route: 'Beltola → Basistha', stops: [{ name: 'Beltola Tiniali', coords: [26.15, 91.785], time: '7:00 AM' }, { name: 'Jatia', coords: [26.14, 91.792], time: '7:10 AM' }, { name: 'Basistha Chariali', coords: [26.125, 91.80], time: '7:22 AM' }, { name: 'Royal Global Gate', coords: [26.12, 91.805], time: '7:35 AM' }] }] },
    { id: 'school-km-pvt2', name: 'Sankardev Vidya Niketan Ghy', location: 'Satgaon, Guwahati', district: 'kamrup-metro', icon: '📖', coords: [26.135, 91.82], buses: [{ id: 'bus-km-p2', number: 'SVN-01', name: 'Bus 01 - Satgaon Route', route: 'Ganeshguri → Satgaon', stops: [{ name: 'Ganeshguri', coords: [26.152, 91.778], time: '7:00 AM' }, { name: 'Six Mile', coords: [26.145, 91.795], time: '7:10 AM' }, { name: 'Nalapara', coords: [26.138, 91.81], time: '7:22 AM' }, { name: 'SVN Satgaon Gate', coords: [26.135, 91.82], time: '7:35 AM' }] }] },
    { id: 'school-kamrup-2', name: 'Cotton Collegiate Govt HS', location: 'Hajo, Kamrup', district: 'kamrup', icon: '🏛️', coords: [26.25, 91.52], buses: [{ id: 'bus-kamrup-2', number: 'KR-02', name: 'Bus 02 - Hajo Route', route: 'Sualkuchi → Hajo', stops: [{ name: 'Sualkuchi', coords: [26.17, 91.57], time: '7:00 AM' }, { name: 'Kamalpur', coords: [26.20, 91.55], time: '7:12 AM' }, { name: 'Hajo Bazar', coords: [26.24, 91.525], time: '7:25 AM' }, { name: 'Cotton Collegiate Gate', coords: [26.25, 91.52], time: '7:35 AM' }] }] },
    { id: 'school-kamrup-3', name: 'Pragjyotish Academy', location: 'Rangia, Kamrup', district: 'kamrup', icon: '🌟', coords: [26.45, 91.61], buses: [{ id: 'bus-kamrup-3', number: 'KR-03', name: 'Bus 03 - Rangia Route', route: 'Kalag → Rangia', stops: [{ name: 'Kalag', coords: [26.42, 91.58], time: '7:00 AM' }, { name: 'Rangia Station', coords: [26.44, 91.60], time: '7:15 AM' }, { name: 'Rangia Bazar', coords: [26.447, 91.605], time: '7:25 AM' }, { name: 'Pragjyotish Gate', coords: [26.45, 91.61], time: '7:35 AM' }] }] },
    { id: 'school-jorhat-2', name: 'Jorhat Christian HS', location: 'Mission Chariali, Jorhat', district: 'jorhat', icon: '✝️', coords: [26.757, 94.213], buses: [{ id: 'bus-jorhat-2', number: 'JCH-01', name: 'Bus 01 - Mariani Route', route: 'Mariani → Jorhat', stops: [{ name: 'Mariani', coords: [26.67, 94.31], time: '6:55 AM' }, { name: 'Borholla', coords: [26.71, 94.27], time: '7:10 AM' }, { name: 'Jorhat Bazar', coords: [26.75, 94.22], time: '7:25 AM' }, { name: 'Jorhat Christian Gate', coords: [26.757, 94.213], time: '7:35 AM' }] }] },
    { id: 'school-jorhat-3', name: 'JB College HS Section', location: 'Baraguri, Jorhat', district: 'jorhat', icon: '🎓', coords: [26.744, 94.202], buses: [{ id: 'bus-jorhat-3', number: 'JBC-01', name: 'Bus 01 - Na-Ali Route', route: 'KaliApani → Baraguri', stops: [{ name: 'KaliApani', coords: [26.77, 94.24], time: '7:00 AM' }, { name: 'Na-Ali', coords: [26.76, 94.225], time: '7:12 AM' }, { name: 'Pulibor', coords: [26.75, 94.21], time: '7:24 AM' }, { name: 'JB College Gate', coords: [26.744, 94.202], time: '7:35 AM' }] }] },
    { id: 'school-dibru-2', name: 'Delhi Public School Dibrugarh', location: 'Jalan Nagar, Dibrugarh', district: 'dibrugarh', icon: '🏫', coords: [27.465, 94.94], buses: [{ id: 'bus-dibru-2', number: 'DPD-01', name: 'Bus 01 - Lahowal Route', route: 'Lahowal → Jalan Nagar', stops: [{ name: 'Lahowal', coords: [27.495, 94.95], time: '7:00 AM' }, { name: 'Barbaruah', coords: [27.485, 94.948], time: '7:10 AM' }, { name: 'AT Road Tiniali', coords: [27.475, 94.944], time: '7:22 AM' }, { name: 'DPS Dibrugarh Gate', coords: [27.465, 94.94], time: '7:35 AM' }] }] },
    { id: 'school-dibru-3', name: 'Dibrugarh Govt Boys HS', location: 'Chowkidingee, Dibrugarh', district: 'dibrugarh', icon: '🏛️', coords: [27.483, 94.928], buses: [{ id: 'bus-dibru-3', number: 'DGB-01', name: 'Bus 01 - Moran Route', route: 'Moran → Dibrugarh', stops: [{ name: 'Moran', coords: [27.17, 94.88], time: '6:40 AM' }, { name: 'Naharkatia', coords: [27.28, 94.895], time: '7:00 AM' }, { name: 'Duliajan', coords: [27.36, 94.905], time: '7:15 AM' }, { name: 'Dibrugarh Boys HS Gate', coords: [27.483, 94.928], time: '7:35 AM' }] }] },
    { id: 'school-tin-2', name: 'Tinsukia Public School', location: 'Borguri, Tinsukia', district: 'tinsukia', icon: '🌟', coords: [27.495, 95.365], buses: [{ id: 'bus-tin-2', number: 'TPS-01', name: 'Bus 01 - Digboi Route', route: 'Digboi → Tinsukia', stops: [{ name: 'Digboi', coords: [27.39, 95.62], time: '6:40 AM' }, { name: 'Margherita', coords: [27.29, 95.68], time: '7:00 AM' }, { name: 'Makum Junction', coords: [27.42, 95.43], time: '7:20 AM' }, { name: 'TPS Borguri Gate', coords: [27.495, 95.365], time: '7:35 AM' }] }] },
    { id: 'school-tin-3', name: 'Tinsukia Govt Girls HS', location: 'Rangagora, Tinsukia', district: 'tinsukia', icon: '🏛️', coords: [27.50, 95.37], buses: [{ id: 'bus-tin-3', number: 'TGG-01', name: 'Bus 01 - Ledo Route', route: 'Ledo → Tinsukia', stops: [{ name: 'Ledo', coords: [27.31, 95.76], time: '6:45 AM' }, { name: 'Jagun', coords: [27.38, 95.55], time: '7:05 AM' }, { name: 'Panitola', coords: [27.46, 95.40], time: '7:22 AM' }, { name: 'Tinsukia Girls HS Gate', coords: [27.50, 95.37], time: '7:35 AM' }] }] },
    { id: 'school-nal-2', name: 'BN College HS Section', location: 'Dhanbilpar, Nalbari', district: 'nalbari', icon: '🎓', coords: [26.45, 91.44], buses: [{ id: 'bus-nal-2', number: 'BNC-01', name: 'Bus 01 - Belsor Route', route: 'Belsor → Nalbari', stops: [{ name: 'Belsor', coords: [26.41, 91.40], time: '7:00 AM' }, { name: 'Mukalmua', coords: [26.425, 91.415], time: '7:12 AM' }, { name: 'Nalbari Town', coords: [26.443, 91.435], time: '7:25 AM' }, { name: 'BN College Gate', coords: [26.45, 91.44], time: '7:35 AM' }] }] },
    { id: 'school-nal-3', name: 'Nalbari Public Academy', location: 'Chamata Rd, Nalbari', district: 'nalbari', icon: '🌟', coords: [26.438, 91.43], buses: [{ id: 'bus-nal-3', number: 'NPA-01', name: 'Bus 01 - Tihu Route', route: 'Tihu → Nalbari', stops: [{ name: 'Tihu', coords: [26.475, 91.39], time: '7:00 AM' }, { name: 'Kamarkuchi', coords: [26.46, 91.405], time: '7:12 AM' }, { name: 'Nalbari Chariali', coords: [26.445, 91.42], time: '7:25 AM' }, { name: 'NPA Gate', coords: [26.438, 91.43], time: '7:35 AM' }] }] },
    { id: 'school-siv-2', name: 'Sivasagar English Academy', location: 'AT Road, Sivasagar', district: 'sivasagar', icon: '🌟', coords: [26.987, 94.635], buses: [{ id: 'bus-siv-2', number: 'SEA-01', name: 'Bus 01 - Amguri Route', route: 'Amguri → Sivasagar', stops: [{ name: 'Amguri', coords: [26.88, 94.52], time: '7:00 AM' }, { name: 'Demow', coords: [26.92, 94.56], time: '7:12 AM' }, { name: 'Sivasagar Bazar', coords: [26.98, 94.63], time: '7:26 AM' }, { name: 'SEA Gate', coords: [26.987, 94.635], time: '7:35 AM' }] }] },
    { id: 'school-siv-3', name: 'Sivasagar Govt Girls HS', location: 'Town Area, Sivasagar', district: 'sivasagar', icon: '🏛️', coords: [26.982, 94.628], buses: [{ id: 'bus-siv-3', number: 'SGG-01', name: 'Bus 01 - Gaurisagar Route', route: 'Gaurisagar → Sivasagar', stops: [{ name: 'Rudrasagar', coords: [26.96, 94.66], time: '7:00 AM' }, { name: 'Gaurisagar Bazar', coords: [26.965, 94.65], time: '7:12 AM' }, { name: 'Joysagar Road', coords: [26.975, 94.64], time: '7:25 AM' }, { name: 'Sivasagar Girls Gate', coords: [26.982, 94.628], time: '7:35 AM' }] }] },
    { id: 'school-nagaon-2', name: 'Nagaon Jatiya Vidyalay', location: 'Itachali, Nagaon', district: 'nagaon', icon: '🌟', coords: [26.36, 92.695], buses: [{ id: 'bus-nagaon-2', number: 'NJV-01', name: 'Bus 01 - Raha Route', route: 'Raha → Nagaon', stops: [{ name: 'Raha', coords: [26.23, 92.52], time: '6:50 AM' }, { name: 'Juria', coords: [26.28, 92.58], time: '7:08 AM' }, { name: 'Nagaon Town Hall', coords: [26.35, 92.688], time: '7:25 AM' }, { name: 'NJV Gate', coords: [26.36, 92.695], time: '7:35 AM' }] }] },
    { id: 'school-nagaon-3', name: 'Nagaon Govt Girls HS', location: 'Mission Rd, Nagaon', district: 'nagaon', icon: '🏛️', coords: [26.348, 92.68], buses: [{ id: 'bus-nagaon-3', number: 'NGG-01', name: 'Bus 01 - Kaliabor Route', route: 'Kaliabor → Nagaon', stops: [{ name: 'Kaliabor', coords: [26.52, 92.98], time: '6:45 AM' }, { name: 'Chaparmukh', coords: [26.42, 92.82], time: '7:05 AM' }, { name: 'Lanka Tiniali', coords: [26.37, 92.72], time: '7:22 AM' }, { name: 'Nagaon Girls Gate', coords: [26.348, 92.68], time: '7:35 AM' }] }] },
    { id: 'school-sonitpur-2', name: 'Tezpur Public School', location: 'Ketekibari, Tezpur', district: 'sonitpur', icon: '🌟', coords: [26.64, 92.795], buses: [{ id: 'bus-sonitpur-2', number: 'TPST-01', name: 'Bus 01 - Rangapara Route', route: 'Rangapara → Tezpur', stops: [{ name: 'Rangapara', coords: [26.84, 92.67], time: '6:50 AM' }, { name: 'Dhekiajuli', coords: [26.70, 92.72], time: '7:10 AM' }, { name: 'Tezpur Chariali', coords: [26.65, 92.78], time: '7:25 AM' }, { name: 'TPS Gate', coords: [26.64, 92.795], time: '7:35 AM' }] }] },
    { id: 'school-sonitpur-3', name: 'Darrang College HS Section', location: 'Mission Chariali, Tezpur', district: 'sonitpur', icon: '🎓', coords: [26.63, 92.785], buses: [{ id: 'bus-sonitpur-3', number: 'DCH-01', name: 'Bus 01 - Balipara Route', route: 'Balipara → Tezpur', stops: [{ name: 'Balipara', coords: [26.73, 92.78], time: '7:00 AM' }, { name: 'Chariduar', coords: [26.69, 92.785], time: '7:12 AM' }, { name: 'Tezpur Town', coords: [26.64, 92.787], time: '7:25 AM' }, { name: 'Darrang College Gate', coords: [26.63, 92.785], time: '7:35 AM' }] }] },
    { id: 'school-cachar-2', name: 'Silchar Public School', location: 'Premtala, Silchar', district: 'cachar', icon: '🌟', coords: [24.828, 92.775], buses: [{ id: 'bus-cachar-2', number: 'SPS-01', name: 'Bus 01 - Dholai Route', route: 'Dholai → Silchar', stops: [{ name: 'Dholai', coords: [24.78, 92.72], time: '7:00 AM' }, { name: 'Jirighat', coords: [24.80, 92.74], time: '7:12 AM' }, { name: 'Silchar Bazar', coords: [24.82, 92.765], time: '7:25 AM' }, { name: 'SPS Gate', coords: [24.828, 92.775], time: '7:35 AM' }] }] },
    { id: 'school-cachar-3', name: 'GC College HS Section', location: 'Central Road, Silchar', district: 'cachar', icon: '🎓', coords: [24.837, 92.782], buses: [{ id: 'bus-cachar-3', number: 'GCC-01', name: 'Bus 01 - Udharbond Route', route: 'Udharbond → Silchar', stops: [{ name: 'Udharbond', coords: [24.90, 92.75], time: '7:00 AM' }, { name: 'Sonai', coords: [24.87, 92.76], time: '7:12 AM' }, { name: 'Central Rd', coords: [24.845, 92.778], time: '7:25 AM' }, { name: 'GC College Gate', coords: [24.837, 92.782], time: '7:35 AM' }] }] },
    { id: 'school-darrang-2', name: 'Mangaldoi Public School', location: 'Station Rd, Mangaldoi', district: 'darrang', icon: '🌟', coords: [26.445, 92.035], buses: [{ id: 'bus-darrang-2', number: 'MPS-01', name: 'Bus 01 - Dalgaon Route', route: 'Dalgaon → Mangaldoi', stops: [{ name: 'Dalgaon Tiniali', coords: [26.40, 91.99], time: '7:00 AM' }, { name: 'Bestoli', coords: [26.42, 92.01], time: '7:12 AM' }, { name: 'Mangaldoi Station', coords: [26.44, 92.03], time: '7:25 AM' }, { name: 'MPS Gate', coords: [26.445, 92.035], time: '7:35 AM' }] }] },
    { id: 'school-darrang-3', name: 'Mangaldoi Govt Girls HS', location: 'College Rd, Mangaldoi', district: 'darrang', icon: '🏛️', coords: [26.447, 92.028], buses: [{ id: 'bus-darrang-3', number: 'MGG-01', name: 'Bus 01 - Tangla Route', route: 'Tangla → Mangaldoi', stops: [{ name: 'Tangla', coords: [26.62, 92.02], time: '6:50 AM' }, { name: 'Khoirabari', coords: [26.54, 92.01], time: '7:08 AM' }, { name: 'Mangaldoi Court', coords: [26.45, 92.029], time: '7:26 AM' }, { name: 'Girls HS Gate', coords: [26.447, 92.028], time: '7:35 AM' }] }] },
    { id: 'school-dhubri-2', name: 'Dhubri Public School', location: 'NH31, Dhubri', district: 'dhubri', icon: '🌟', coords: [26.025, 89.982], buses: [{ id: 'bus-dhubri-2', number: 'DPSD-01', name: 'Bus 01 - Golakganj Route', route: 'Golakganj → Dhubri', stops: [{ name: 'Golakganj', coords: [26.11, 89.84], time: '7:00 AM' }, { name: 'Agomoni', coords: [26.08, 89.89], time: '7:12 AM' }, { name: 'Dhubri NH31', coords: [26.035, 89.97], time: '7:25 AM' }, { name: 'DPS Dhubri Gate', coords: [26.025, 89.982], time: '7:35 AM' }] }] },
    { id: 'school-dhubri-3', name: 'Dhubri Govt Girls HS', location: 'Town Rd, Dhubri', district: 'dhubri', icon: '🏛️', coords: [26.02, 89.976], buses: [{ id: 'bus-dhubri-3', number: 'DGG-01', name: 'Bus 01 - Bilasipara Route', route: 'Bilasipara → Dhubri', stops: [{ name: 'Bilasipara', coords: [26.23, 90.23], time: '6:50 AM' }, { name: 'Chapar', coords: [26.15, 90.12], time: '7:08 AM' }, { name: 'Dhubri Court', coords: [26.025, 89.978], time: '7:28 AM' }, { name: 'Girls HS Gate', coords: [26.02, 89.976], time: '7:35 AM' }] }] },
    { id: 'school-goalpara-2', name: 'Goalpara Public School', location: 'Station Rd, Goalpara', district: 'goalpara', icon: '🌟', coords: [26.175, 90.63], buses: [{ id: 'bus-goalpara-2', number: 'GPS-01', name: 'Bus 01 - Krishnai Route', route: 'Krishnai → Goalpara', stops: [{ name: 'Krishnai', coords: [26.11, 90.55], time: '7:00 AM' }, { name: 'Matia', coords: [26.14, 90.58], time: '7:12 AM' }, { name: 'Goalpara Town', coords: [26.165, 90.62], time: '7:25 AM' }, { name: 'GPS Gate', coords: [26.175, 90.63], time: '7:35 AM' }] }] },
    { id: 'school-goalpara-3', name: 'Goalpara Govt Girls HS', location: 'Court Rd, Goalpara', district: 'goalpara', icon: '🏛️', coords: [26.168, 90.622], buses: [{ id: 'bus-goalpara-3', number: 'GGG-01', name: 'Bus 01 - Rongjuli Route', route: 'Rongjuli → Goalpara', stops: [{ name: 'Rongjuli', coords: [26.02, 90.52], time: '6:50 AM' }, { name: 'Balijana', coords: [26.08, 90.56], time: '7:10 AM' }, { name: 'Goalpara Court', coords: [26.16, 90.62], time: '7:28 AM' }, { name: 'Girls HS Gate', coords: [26.168, 90.622], time: '7:35 AM' }] }] },
    { id: 'school-golaghat-2', name: 'Golaghat Public School', location: 'Ward No 3, Golaghat', district: 'golaghat', icon: '🌟', coords: [26.518, 93.968], buses: [{ id: 'bus-golaghat-2', number: 'GPS-01', name: 'Bus 01 - Sarupathar Route', route: 'Sarupathar → Golaghat', stops: [{ name: 'Sarupathar', coords: [26.45, 93.85], time: '7:00 AM' }, { name: 'Furkating', coords: [26.48, 93.90], time: '7:12 AM' }, { name: 'Golaghat Bazar', coords: [26.51, 93.96], time: '7:25 AM' }, { name: 'GPS Gate', coords: [26.518, 93.968], time: '7:35 AM' }] }] },
    { id: 'school-golaghat-3', name: 'Golaghat Govt Girls HS', location: 'Town Rd, Golaghat', district: 'golaghat', icon: '🏛️', coords: [26.51, 93.958], buses: [{ id: 'bus-golaghat-3', number: 'GGH-01', name: 'Bus 01 - Dergaon Route', route: 'Dergaon → Golaghat', stops: [{ name: 'Dergaon', coords: [26.56, 93.85], time: '7:00 AM' }, { name: 'Khumtai', coords: [26.54, 93.90], time: '7:12 AM' }, { name: 'Golaghat Town', coords: [26.515, 93.955], time: '7:25 AM' }, { name: 'Girls HS Gate', coords: [26.51, 93.958], time: '7:35 AM' }] }] },
    { id: 'school-barpeta-2', name: 'Barpeta Public Academy', location: 'College Rd, Barpeta', district: 'barpeta', icon: '🌟', coords: [26.325, 91.005], buses: [{ id: 'bus-barpeta-2', number: 'BPA-01', name: 'Bus 01 - Mandia Route', route: 'Mandia → Barpeta', stops: [{ name: 'Mandia', coords: [26.35, 90.95], time: '7:00 AM' }, { name: 'Bhella', coords: [26.34, 90.97], time: '7:12 AM' }, { name: 'Barpeta Town', coords: [26.33, 90.995], time: '7:25 AM' }, { name: 'BPA Gate', coords: [26.325, 91.005], time: '7:35 AM' }] }] },
    { id: 'school-barpeta-3', name: 'Barpeta Govt Girls HS', location: 'Main Rd, Barpeta', district: 'barpeta', icon: '🏛️', coords: [26.318, 90.998], buses: [{ id: 'bus-barpeta-3', number: 'BGG-01', name: 'Bus 01 - Sarthebari Route', route: 'Sarthebari → Barpeta', stops: [{ name: 'Sarthebari', coords: [26.37, 91.05], time: '7:00 AM' }, { name: 'Bajali Rd', coords: [26.35, 91.03], time: '7:12 AM' }, { name: 'Barpeta Satra', coords: [26.325, 91.005], time: '7:25 AM' }, { name: 'Girls HS Gate', coords: [26.318, 90.998], time: '7:35 AM' }] }] },
    { id: 'school-bongaigaon-2', name: 'Bongaigaon Refinery School', location: 'BRPL Township, Bongaigaon', district: 'bongaigaon', icon: '🌟', coords: [26.485, 90.555], buses: [{ id: 'bus-bongaigaon-2', number: 'BRS-01', name: 'Bus 01 - Dhaligaon Route', route: 'Dhaligaon → BRPL', stops: [{ name: 'Dhaligaon', coords: [26.44, 90.62], time: '7:00 AM' }, { name: 'Manikpur', coords: [26.46, 90.59], time: '7:12 AM' }, { name: 'New Bongaigaon', coords: [26.475, 90.565], time: '7:25 AM' }, { name: 'BRS Gate', coords: [26.485, 90.555], time: '7:35 AM' }] }] },
    { id: 'school-bongaigaon-3', name: 'Bongaigaon Govt Girls HS', location: 'Town Rd, Bongaigaon', district: 'bongaigaon', icon: '🏛️', coords: [26.478, 90.56], buses: [{ id: 'bus-bongaigaon-3', number: 'BGG-01', name: 'Bus 01 - Srijangram Route', route: 'Srijangram → Bongaigaon', stops: [{ name: 'Srijangram', coords: [26.42, 90.58], time: '7:00 AM' }, { name: 'Chapaguri', coords: [26.45, 90.57], time: '7:12 AM' }, { name: 'Bongaigaon Town', coords: [26.47, 90.562], time: '7:25 AM' }, { name: 'Girls HS Gate', coords: [26.478, 90.56], time: '7:35 AM' }] }] },
    { id: 'school-karimganj-2', name: 'Karimganj Public School', location: 'Station Rd, Karimganj', district: 'karimganj', icon: '🌟', coords: [24.87, 92.36], buses: [{ id: 'bus-karimganj-2', number: 'KPS-01', name: 'Bus 01 - Ratabari Route', route: 'Ratabari → Karimganj', stops: [{ name: 'Ratabari', coords: [24.75, 92.43], time: '7:00 AM' }, { name: 'Lowairpoa', coords: [24.80, 92.40], time: '7:12 AM' }, { name: 'Karimganj Town', coords: [24.86, 92.36], time: '7:25 AM' }, { name: 'KPS Gate', coords: [24.87, 92.36], time: '7:35 AM' }] }] },
    { id: 'school-karimganj-3', name: 'Karimganj Govt Girls HS', location: 'Main Rd, Karimganj', district: 'karimganj', icon: '🏛️', coords: [24.862, 92.354], buses: [{ id: 'bus-karimganj-3', number: 'KGG-01', name: 'Bus 01 - Ramkrishna Nagar Route', route: 'RK Nagar → Karimganj', stops: [{ name: 'Ramkrishna Nagar', coords: [24.85, 92.31], time: '7:00 AM' }, { name: 'Kanisail', coords: [24.855, 92.33], time: '7:12 AM' }, { name: 'Karimganj Court', coords: [24.86, 92.35], time: '7:25 AM' }, { name: 'Girls HS Gate', coords: [24.862, 92.354], time: '7:35 AM' }] }] },
    { id: 'school-hailakandi-2', name: 'Hailakandi Public School', location: 'Station Rd, Hailakandi', district: 'hailakandi', icon: '🌟', coords: [24.685, 92.568], buses: [{ id: 'bus-hailakandi-2', number: 'HPS-01', name: 'Bus 01 - Lala Route', route: 'Lala → Hailakandi', stops: [{ name: 'Lala', coords: [24.72, 92.60], time: '7:00 AM' }, { name: 'Mohanpur', coords: [24.70, 92.59], time: '7:12 AM' }, { name: 'Hailakandi Town', coords: [24.688, 92.57], time: '7:25 AM' }, { name: 'HPS Gate', coords: [24.685, 92.568], time: '7:35 AM' }] }] },
    { id: 'school-hailakandi-3', name: 'Hailakandi Govt Girls HS', location: 'Main Rd, Hailakandi', district: 'hailakandi', icon: '🏛️', coords: [24.679, 92.562], buses: [{ id: 'bus-hailakandi-3', number: 'HGG-01', name: 'Bus 01 - Algapur Route', route: 'Algapur → Hailakandi', stops: [{ name: 'Algapur', coords: [24.70, 92.59], time: '7:00 AM' }, { name: 'South Hailakandi', coords: [24.695, 92.58], time: '7:12 AM' }, { name: 'Hailakandi Bazar', coords: [24.684, 92.565], time: '7:25 AM' }, { name: 'Girls HS Gate', coords: [24.679, 92.562], time: '7:35 AM' }] }] },
    { id: 'school-kokrajhar-2', name: 'Kokrajhar Public School', location: 'BTC Rd, Kokrajhar', district: 'kokrajhar', icon: '🌟', coords: [26.41, 90.27], buses: [{ id: 'bus-kokrajhar-2', number: 'KPS-01', name: 'Bus 01 - Dotma Route', route: 'Dotma → Kokrajhar', stops: [{ name: 'Dotma', coords: [26.44, 90.06], time: '7:00 AM' }, { name: 'Titaguri', coords: [26.425, 90.16], time: '7:12 AM' }, { name: 'Kokrajhar Bazar', coords: [26.415, 90.265], time: '7:25 AM' }, { name: 'KPS Gate', coords: [26.41, 90.27], time: '7:35 AM' }] }] },
    { id: 'school-kokrajhar-3', name: 'Kokrajhar Govt Girls HS', location: 'Station Rd, Kokrajhar', district: 'kokrajhar', icon: '🏛️', coords: [26.40, 90.265], buses: [{ id: 'bus-kokrajhar-3', number: 'KGG-01', name: 'Bus 01 - Kachugaon Route', route: 'Kachugaon → Kokrajhar', stops: [{ name: 'Kachugaon', coords: [26.32, 90.08], time: '6:50 AM' }, { name: 'Salakati', coords: [26.35, 90.15], time: '7:10 AM' }, { name: 'Kokrajhar Town', coords: [26.405, 90.262], time: '7:28 AM' }, { name: 'Girls HS Gate', coords: [26.40, 90.265], time: '7:35 AM' }] }] },
    { id: 'school-dhemaji-2', name: 'Dhemaji Public School', location: 'College Rd, Dhemaji', district: 'dhemaji', icon: '🌟', coords: [27.488, 94.586], buses: [{ id: 'bus-dhemaji-2', number: 'DPSD-01', name: 'Bus 01 - Jonai Route', route: 'Jonai → Dhemaji', stops: [{ name: 'Jonai', coords: [27.83, 95.17], time: '6:40 AM' }, { name: 'Gogamukh', coords: [27.55, 94.66], time: '7:08 AM' }, { name: 'Dhemaji Town', coords: [27.49, 94.585], time: '7:28 AM' }, { name: 'DPS Gate', coords: [27.488, 94.586], time: '7:35 AM' }] }] },
    { id: 'school-dhemaji-3', name: 'Dhemaji Govt Girls HS', location: 'Main Rd, Dhemaji', district: 'dhemaji', icon: '🏛️', coords: [27.482, 94.58], buses: [{ id: 'bus-dhemaji-3', number: 'DGG-01', name: 'Bus 01 - Silapathar Route', route: 'Silapathar → Dhemaji', stops: [{ name: 'Silapathar', coords: [27.59, 94.70], time: '7:00 AM' }, { name: 'Machkhowa', coords: [27.55, 94.65], time: '7:12 AM' }, { name: 'Dhemaji Chariali', coords: [27.49, 94.585], time: '7:25 AM' }, { name: 'Girls HS Gate', coords: [27.482, 94.58], time: '7:35 AM' }] }] },
    { id: 'school-lakhimpur-2', name: 'Lakhimpur Public School', location: 'Subansiri Rd, N. Lakhimpur', district: 'lakhimpur', icon: '🌟', coords: [27.24, 94.108], buses: [{ id: 'bus-lakhimpur-2', number: 'LPS-01', name: 'Bus 01 - Dhakuakhana Route', route: 'Dhakuakhana → N. Lakhimpur', stops: [{ name: 'Dhakuakhana', coords: [27.08, 94.22], time: '6:50 AM' }, { name: 'Ghilamara', coords: [27.14, 94.18], time: '7:08 AM' }, { name: 'Lakhimpur Town', coords: [27.235, 94.109], time: '7:28 AM' }, { name: 'LPS Gate', coords: [27.24, 94.108], time: '7:35 AM' }] }] },
    { id: 'school-lakhimpur-3', name: 'Lakhimpur Govt Girls HS', location: 'Court Rd, N. Lakhimpur', district: 'lakhimpur', icon: '🏛️', coords: [27.233, 94.102], buses: [{ id: 'bus-lakhimpur-3', number: 'LGG-01', name: 'Bus 01 - Bihpuria Route', route: 'Bihpuria → N. Lakhimpur', stops: [{ name: 'Bihpuria', coords: [27.21, 94.135], time: '7:00 AM' }, { name: 'Telahi', coords: [27.22, 94.12], time: '7:12 AM' }, { name: 'Lakhimpur Court', coords: [27.23, 94.105], time: '7:25 AM' }, { name: 'Girls HS Gate', coords: [27.233, 94.102], time: '7:35 AM' }] }] },
    { id: 'school-morigaon-2', name: 'Morigaon Public School', location: 'College Rd, Morigaon', district: 'morigaon', icon: '🌟', coords: [26.255, 92.345], buses: [{ id: 'bus-morigaon-2', number: 'MPSM-01', name: 'Bus 01 - Laharighat Route', route: 'Laharighat → Morigaon', stops: [{ name: 'Laharighat', coords: [26.35, 92.30], time: '7:00 AM' }, { name: 'Bhurbandha', coords: [26.30, 92.32], time: '7:12 AM' }, { name: 'Morigaon Town', coords: [26.252, 92.342], time: '7:25 AM' }, { name: 'MPS Gate', coords: [26.255, 92.345], time: '7:35 AM' }] }] },
    { id: 'school-morigaon-3', name: 'Morigaon Govt Girls HS', location: 'Main Rd, Morigaon', district: 'morigaon', icon: '🏛️', coords: [26.248, 92.338], buses: [{ id: 'bus-morigaon-3', number: 'MGM-01', name: 'Bus 01 - Jagiroad Route', route: 'Jagiroad → Morigaon', stops: [{ name: 'Jagiroad', coords: [26.23, 92.37], time: '7:00 AM' }, { name: 'Mayong', coords: [26.238, 92.355], time: '7:12 AM' }, { name: 'Morigaon Bazar', coords: [26.245, 92.34], time: '7:25 AM' }, { name: 'Girls HS Gate', coords: [26.248, 92.338], time: '7:35 AM' }] }] },
    { id: 'school-karbi-2', name: 'Diphu Public School', location: 'Rongnihang, Diphu', district: 'karbi-anglong', icon: '🌟', coords: [25.847, 93.435], buses: [{ id: 'bus-karbi-2', number: 'DPSK-01', name: 'Bus 01 - Howraghat Route', route: 'Howraghat → Diphu', stops: [{ name: 'Howraghat', coords: [25.90, 93.50], time: '7:00 AM' }, { name: 'Rongmongwe', coords: [25.88, 93.47], time: '7:12 AM' }, { name: 'Diphu Town', coords: [25.85, 93.44], time: '7:25 AM' }, { name: 'DPS Gate', coords: [25.847, 93.435], time: '7:35 AM' }] }] },
    { id: 'school-karbi-3', name: 'Diphu Govt Girls HS', location: 'Taralangso, Diphu', district: 'karbi-anglong', icon: '🏛️', coords: [25.84, 93.428], buses: [{ id: 'bus-karbi-3', number: 'DGG-01', name: 'Bus 01 - Bokajan Route', route: 'Bokajan → Diphu', stops: [{ name: 'Bokajan', coords: [25.88, 93.78], time: '6:45 AM' }, { name: 'Dillai', coords: [25.86, 93.60], time: '7:10 AM' }, { name: 'Diphu Bazar', coords: [25.845, 93.43], time: '7:28 AM' }, { name: 'Girls HS Gate', coords: [25.84, 93.428], time: '7:35 AM' }] }] },
    { id: 'school-dima-2', name: 'Haflong Public School', location: 'Lake Rd, Haflong', district: 'dima-hasao', icon: '🌟', coords: [25.168, 93.015], buses: [{ id: 'bus-dima-2', number: 'HPSD-01', name: 'Bus 01 - Mahur Route', route: 'Mahur → Haflong', stops: [{ name: 'Mahur', coords: [25.22, 93.10], time: '7:00 AM' }, { name: 'Haflong Lake', coords: [25.18, 93.03], time: '7:20 AM' }, { name: 'Haflong Town', coords: [25.17, 93.018], time: '7:28 AM' }, { name: 'HPS Gate', coords: [25.168, 93.015], time: '7:35 AM' }] }] },
    { id: 'school-dima-3', name: 'Haflong Govt Girls HS', location: 'Main Rd, Haflong', district: 'dima-hasao', icon: '🏛️', coords: [25.163, 93.008], buses: [{ id: 'bus-dima-3', number: 'HGG-01', name: 'Bus 01 - Umrangso Route', route: 'Umrangso → Haflong', stops: [{ name: 'Umrangso', coords: [25.48, 92.73], time: '6:30 AM' }, { name: 'Kopili Dam', coords: [25.35, 92.85], time: '7:00 AM' }, { name: 'Haflong Bazar', coords: [25.165, 93.01], time: '7:28 AM' }, { name: 'Girls HS Gate', coords: [25.163, 93.008], time: '7:35 AM' }] }] },
    { id: 'school-baksa-2', name: 'Mushalpur English Academy', location: 'NH Rd, Mushalpur', district: 'baksa', icon: '🌟', coords: [26.665, 91.265], buses: [{ id: 'bus-baksa-2', number: 'MEA-01', name: 'Bus 01 - Barama Route', route: 'Barama → Mushalpur', stops: [{ name: 'Barama', coords: [26.64, 91.30], time: '7:00 AM' }, { name: 'Goreswar', coords: [26.63, 91.32], time: '7:12 AM' }, { name: 'Mushalpur Bazar', coords: [26.66, 91.27], time: '7:25 AM' }, { name: 'MEA Gate', coords: [26.665, 91.265], time: '7:35 AM' }] }] },
    { id: 'school-chirang-2', name: 'Kajalgaon English School', location: 'Main Rd, Kajalgaon', district: 'chirang', icon: '🌟', coords: [26.585, 90.555], buses: [{ id: 'bus-chirang-2', number: 'KES-01', name: 'Bus 01 - Bijni Route', route: 'Bijni → Kajalgaon', stops: [{ name: 'Bijni', coords: [26.49, 90.65], time: '7:00 AM' }, { name: 'Bengtol', coords: [26.53, 90.61], time: '7:12 AM' }, { name: 'Kajalgaon Town', coords: [26.58, 90.558], time: '7:25 AM' }, { name: 'KES Gate', coords: [26.585, 90.555], time: '7:35 AM' }] }] },
    { id: 'school-udalguri-2', name: 'Udalguri Public School', location: 'Main Rd, Udalguri', district: 'udalguri', icon: '🌟', coords: [26.757, 92.106], buses: [{ id: 'bus-udalguri-2', number: 'UPS-01', name: 'Bus 01 - Rowta Route', route: 'Rowta → Udalguri', stops: [{ name: 'Rowta', coords: [26.60, 92.08], time: '7:00 AM' }, { name: 'Dimakuchi', coords: [26.67, 92.09], time: '7:12 AM' }, { name: 'Udalguri Town', coords: [26.75, 92.10], time: '7:25 AM' }, { name: 'UPS Gate', coords: [26.757, 92.106], time: '7:35 AM' }] }] },
    { id: 'school-biswanath-2', name: 'Biswanath Public School', location: 'Station Rd, Biswanath Chariali', district: 'biswanath', icon: '🌟', coords: [26.732, 93.156], buses: [{ id: 'bus-biswanath-2', number: 'BPS-01', name: 'Bus 01 - Behali Route', route: 'Behali → Biswanath', stops: [{ name: 'Behali', coords: [26.80, 93.20], time: '7:00 AM' }, { name: 'Sootea', coords: [26.76, 93.18], time: '7:12 AM' }, { name: 'Biswanath Town', coords: [26.735, 93.158], time: '7:25 AM' }, { name: 'BPS Gate', coords: [26.732, 93.156], time: '7:35 AM' }] }] },
    { id: 'school-charaideo-2', name: 'Sonari Public School', location: 'Main Rd, Sonari', district: 'charaideo', icon: '🌟', coords: [27.03, 95.013], buses: [{ id: 'bus-charaideo-2', number: 'SPSC-01', name: 'Bus 01 - Amguri Route', route: 'Amguri → Sonari', stops: [{ name: 'Amguri', coords: [26.88, 94.52], time: '6:50 AM' }, { name: 'Nazira', coords: [26.91, 94.68], time: '7:10 AM' }, { name: 'Sonari Town', coords: [27.025, 95.01], time: '7:28 AM' }, { name: 'SPS Gate', coords: [27.03, 95.013], time: '7:35 AM' }] }] },
    { id: 'school-hojai-2', name: 'Hojai Public School', location: 'Station Rd, Hojai', district: 'hojai', icon: '🌟', coords: [26.005, 92.865], buses: [{ id: 'bus-hojai-2', number: 'HPSH-01', name: 'Bus 01 - Lumding Route', route: 'Lumding → Hojai', stops: [{ name: 'Lumding', coords: [25.97, 92.835], time: '7:00 AM' }, { name: 'Lumding Bazar', coords: [25.98, 92.845], time: '7:12 AM' }, { name: 'Hojai Town', coords: [26.00, 92.86], time: '7:25 AM' }, { name: 'HPS Gate', coords: [26.005, 92.865], time: '7:35 AM' }] }] },
    { id: 'school-majuli-2', name: 'Majuli Public School', location: 'Kamalabari, Majuli', district: 'majuli', icon: '🌟', coords: [26.945, 94.205], buses: [{ id: 'bus-majuli-2', number: 'MPSM-01', name: 'Bus 01 - Auniati Route', route: 'Auniati → Kamalabari', stops: [{ name: 'Dakhinpat Satra', coords: [26.96, 94.23], time: '7:00 AM' }, { name: 'Auniati', coords: [26.955, 94.22], time: '7:12 AM' }, { name: 'Kamalabari', coords: [26.95, 94.21], time: '7:25 AM' }, { name: 'MPS Gate', coords: [26.945, 94.205], time: '7:35 AM' }] }] },
    { id: 'school-wkarbi-2', name: 'Hamren Public School', location: 'Main Rd, Hamren', district: 'west-karbi-anglong', icon: '🌟', coords: [25.975, 93.065], buses: [{ id: 'bus-wkarbi-2', number: 'HPSW-01', name: 'Bus 01 - Baithalangso Route', route: 'Baithalangso → Hamren', stops: [{ name: 'Baithalangso', coords: [25.95, 93.10], time: '7:00 AM' }, { name: 'Langsomepi', coords: [25.96, 93.08], time: '7:12 AM' }, { name: 'Hamren Town', coords: [25.97, 93.065], time: '7:25 AM' }, { name: 'HPS Gate', coords: [25.975, 93.065], time: '7:35 AM' }] }] },
    { id: 'school-ssm-2', name: 'Mankachar Public School', location: 'Main Rd, Mankachar', district: 'south-salmara', icon: '🌟', coords: [25.535, 89.875], buses: [{ id: 'bus-ssm-2', number: 'MPSS-01', name: 'Bus 01 - Hatsingimari Route', route: 'Hatsingimari → Mankachar', stops: [{ name: 'Hatsingimari', coords: [25.57, 89.85], time: '7:00 AM' }, { name: 'Bhawanipur', coords: [25.55, 89.86], time: '7:12 AM' }, { name: 'Mankachar Town', coords: [25.54, 89.872], time: '7:25 AM' }, { name: 'MPS Gate', coords: [25.535, 89.875], time: '7:35 AM' }] }] },
    { id: 'school-bajali-2', name: 'Pathsala Public School', location: 'NH Rd, Pathsala', district: 'bajali', icon: '🌟', coords: [26.495, 91.025], buses: [{ id: 'bus-bajali-2', number: 'PPS-01', name: 'Bus 01 - Sarthebari Route', route: 'Sarthebari → Pathsala', stops: [{ name: 'Sarthebari', coords: [26.37, 91.05], time: '7:00 AM' }, { name: 'Bajali', coords: [26.45, 91.00], time: '7:15 AM' }, { name: 'Pathsala Town', coords: [26.49, 91.02], time: '7:28 AM' }, { name: 'PPS Gate', coords: [26.495, 91.025], time: '7:35 AM' }] }] },
    { id: 'school-tamulpur-2', name: 'Tamulpur Public School', location: 'Main Rd, Tamulpur', district: 'tamulpur', icon: '🌟', coords: [26.625, 91.035], buses: [{ id: 'bus-tamulpur-2', number: 'TPST-01', name: 'Bus 01 - Kumarikata Route', route: 'Kumarikata → Tamulpur', stops: [{ name: 'Kumarikata', coords: [26.65, 91.07], time: '7:00 AM' }, { name: 'Thamna', coords: [26.64, 91.05], time: '7:12 AM' }, { name: 'Tamulpur Town', coords: [26.628, 91.038], time: '7:25 AM' }, { name: 'TPS Gate', coords: [26.625, 91.035], time: '7:35 AM' }] }] }
];


/* ============================================
   APPLICATION STATE
   ============================================ */
let state = {
    loginPhone: null,
    selectedDistrict: null,
    selectedSchool: null,
    selectedBus: null,
    student: null,
    map: null,
    busMarker: null,
    routeLine: null,
    currentStopIndex: 0,
    animationInterval: null,
    busPosition: null,
    stopMarkers: [],
    roadPath: null,
    notified5Min: false,
    isAdmin: false
};

/* ============================================
   STORAGE HELPERS (keyed by phone number)
   ============================================ */
const STORAGE_KEY = 'schoolBusTrackerUsers';

function getAllUsers() {
    try {
        const data = localStorage.getItem(STORAGE_KEY);
        return data ? JSON.parse(data) : {};
    } catch {
        return {};
    }
}

function getUserByPhone(phone) {
    const users = getAllUsers();
    return users[phone] || null;
}

function saveUser(phone, userData) {
    const users = getAllUsers();
    users[phone] = userData;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(users));
}

function deleteUser(phone) {
    const users = getAllUsers();
    delete users[phone];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(users));
}

/* ============================================
   INITIALIZATION
   ============================================ */
document.addEventListener('DOMContentLoaded', () => {
    showView('view-login');
    renderDistricts(DISTRICTS_DATA);
    setupEventListeners();
});

/* ============================================
   VIEW MANAGEMENT
   ============================================ */
function showView(viewId) {
    document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
    document.getElementById(viewId).classList.add('active');

    if (viewId === 'view-dashboard') {
        setTimeout(() => {
            if (state.map) {
                state.map.invalidateSize();
            }
        }, 100);
    }
}

function stopSimulation() {
    if (state.animationInterval) {
        clearInterval(state.animationInterval);
        state.animationInterval = null;
    }
}

/* ============================================
   LOGIN (VIEW 0)
   ============================================ */
function handleLogin(phone) {
    state.loginPhone = phone;
    const existingUser = getUserByPhone(phone);

    if (existingUser) {
        state.student = existingUser.student;
        state.selectedSchool = SCHOOLS_DATA.find(s => s.id === existingUser.schoolId);
        state.selectedBus = state.selectedSchool?.buses.find(b => b.id === existingUser.busId);

        if (state.student && state.selectedSchool && state.selectedBus) {
            showNotification('success', '👋 Welcome Back!',
                `Hello ${state.student.name}! Loading your bus tracker...`);
            showView('view-dashboard');
            // If simulation is already running, just re-init the map at current position
            if (state.animationInterval) {
                initDashboard(true); // true = resume, don't restart simulation
            } else {
                initDashboard(false);
            }
            return;
        }
    }

    showNotification('info', '👋 Welcome!',
        'Looks like you\'re new here. Let\'s get you registered!');
    showView('view-district');
}

/* ============================================
   DISTRICT SELECTION (VIEW 0.5)
   ============================================ */
function renderDistricts(districts) {
    const grid = document.getElementById('district-grid');
    if (districts.length === 0) {
        grid.innerHTML = `
            <div class="no-results">
                <span class="emoji">🔍</span>
                <p>No districts found matching your search.</p>
            </div>
        `;
        return;
    }

    grid.innerHTML = districts.map(district => {
        const schoolCount = district.schoolIds.length;
        return `
        <div class="district-card" data-district-id="${district.id}" id="district-card-${district.id}">
            <div class="district-card-icon">${district.icon}</div>
            <h3>${district.name}</h3>
            <p>${district.description}</p>
            <div class="school-count">
                🏫 ${schoolCount} School${schoolCount > 1 ? 's' : ''} Available
            </div>
        </div>
    `;
    }).join('');

    grid.querySelectorAll('.district-card').forEach(card => {
        card.addEventListener('click', () => {
            const districtId = card.dataset.districtId;
            state.selectedDistrict = DISTRICTS_DATA.find(d => d.id === districtId);
            showDistrictSchools();
        });
    });
}

function showDistrictSchools() {
    const districtSchools = SCHOOLS_DATA.filter(s => s.district === state.selectedDistrict.id);
    document.getElementById('district-school-subtitle').textContent =
        `${state.selectedDistrict.icon} Schools in ${state.selectedDistrict.name}`;
    renderSchools(districtSchools);
    showView('view-school');
}

/* ============================================
   SCHOOL SELECTION (VIEW 1)
   ============================================ */
function renderSchools(schools) {
    const grid = document.getElementById('school-grid');
    if (schools.length === 0) {
        grid.innerHTML = `
            <div class="no-results">
                <span class="emoji">🔍</span>
                <p>No schools found matching your search.</p>
            </div>
        `;
        return;
    }

    grid.innerHTML = schools.map(school => `
        <div class="school-card" data-school-id="${school.id}" id="school-card-${school.id}">
            <div class="school-card-icon">${school.icon}</div>
            <h3>${school.name}</h3>
            <p>${school.location}</p>
            <div class="bus-count">
                🚌 ${school.buses.length} Bus${school.buses.length > 1 ? 'es' : ''} Available
            </div>
        </div>
    `).join('');

    grid.querySelectorAll('.school-card').forEach(card => {
        card.addEventListener('click', () => {
            const schoolId = card.dataset.schoolId;
            state.selectedSchool = SCHOOLS_DATA.find(s => s.id === schoolId);
            showBuses();
        });
    });
}

/* ============================================
   BUS SELECTION (VIEW 2)
   ============================================ */
function showBuses() {
    document.getElementById('selected-school-name').textContent =
        `${state.selectedSchool.icon} ${state.selectedSchool.name} — ${state.selectedSchool.location}`;

    const list = document.getElementById('bus-list');
    list.innerHTML = state.selectedSchool.buses.map(bus => `
        <div class="bus-card" data-bus-id="${bus.id}" id="bus-card-${bus.id}">
            <div class="bus-card-icon">🚌</div>
            <div class="bus-card-info">
                <h3>${bus.name}</h3>
                <p>${bus.route}</p>
                <div class="stop-count-badge">📍 ${bus.stops.length} stops</div>
            </div>
            <span class="bus-card-arrow">→</span>
        </div>
    `).join('');

    list.querySelectorAll('.bus-card').forEach(card => {
        card.addEventListener('click', () => {
            const busId = card.dataset.busId;
            state.selectedBus = state.selectedSchool.buses.find(b => b.id === busId);
            showRegistration();
        });
    });

    showView('view-buses');
}

/* ============================================
   REGISTRATION (VIEW 3)
   ============================================ */
function showRegistration() {
    document.getElementById('register-bus-name').textContent =
        `${state.selectedBus.name} — ${state.selectedSchool.name}`;

    const isEmail = state.loginPhone.includes('@');
    document.getElementById('register-phone-info').textContent =
        isEmail ? `✉️ Email: ${state.loginPhone}` : `📱 Phone: ${state.loginPhone}`;

    const stopSelect = document.getElementById('student-stop');
    stopSelect.innerHTML = '<option value="">Select your stop</option>' +
        state.selectedBus.stops.map((stop, i) => `
            <option value="${i}">${stop.name} (${stop.time})</option>
        `).join('');

    document.getElementById('student-name').value = '';
    document.getElementById('student-class').value = '';
    document.getElementById('reg-face-data').value = '';
    document.getElementById('reg-captured-photo').style.display = 'none';
    document.getElementById('reg-camera-feed').style.display = '';
    document.getElementById('btn-capture-face').style.display = '';
    document.getElementById('btn-retake-face').style.display = 'none';
    document.getElementById('face-capture-box').classList.remove('captured');
    document.getElementById('face-guide-text').textContent = 'Position face inside the oval';

    showView('view-register');
    initRegCamera();
}

let regCameraStream = null;

async function initRegCamera() {
    try {
        const video = document.getElementById('reg-camera-feed');
        regCameraStream = await navigator.mediaDevices.getUserMedia({
            video: { facingMode: 'user', width: 640, height: 480 }
        });
        video.srcObject = regCameraStream;
    } catch (err) {
        console.warn('Registration camera error:', err);
        showNotification('warning', '📷 Camera Error', 'Could not access camera. Please check permissions.');
    }
}

function stopRegCamera() {
    if (regCameraStream) {
        regCameraStream.getTracks().forEach(t => t.stop());
        regCameraStream = null;
    }
    const video = document.getElementById('reg-camera-feed');
    if (video) video.srcObject = null;
}

function captureFace() {
    const video = document.getElementById('reg-camera-feed');
    const canvas = document.getElementById('reg-canvas');
    const photo = document.getElementById('reg-captured-photo');
    const faceDataInput = document.getElementById('reg-face-data');
    const box = document.getElementById('face-capture-box');

    // Create flash effect
    const flash = document.createElement('div');
    flash.className = 'capture-flash';
    box.appendChild(flash);
    setTimeout(() => flash.remove(), 400);

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const ctx = canvas.getContext('2d');

    // Mirror the image to match video preview
    ctx.translate(canvas.width, 0);
    ctx.scale(-1, 1);
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

    const data = canvas.toDataURL('image/jpeg', 0.8);
    faceDataInput.value = data;
    photo.src = data;

    photo.style.display = '';
    video.style.display = 'none';
    box.classList.add('captured');
    document.getElementById('btn-capture-face').style.display = 'none';
    document.getElementById('btn-retake-face').style.display = '';
    document.getElementById('face-guide-text').textContent = 'Photo Captured!';

    showNotification('success', '📸 Photo Captured', 'Face registered successfully.');
}

function retakeFace() {
    const video = document.getElementById('reg-camera-feed');
    const photo = document.getElementById('reg-captured-photo');
    const faceDataInput = document.getElementById('reg-face-data');
    const box = document.getElementById('face-capture-box');

    faceDataInput.value = '';
    photo.src = '';
    photo.style.display = 'none';
    video.style.display = '';
    box.classList.remove('captured');
    document.getElementById('btn-capture-face').style.display = '';
    document.getElementById('btn-retake-face').style.display = 'none';
    document.getElementById('face-guide-text').textContent = 'Position face inside the oval';
}

/* ============================================
   EVENT LISTENERS
   ============================================ */
function setupEventListeners() {
    // Login tabs
    let activeLoginTab = 'phone';
    document.querySelectorAll('.login-tab').forEach(tab => {
        tab.addEventListener('click', () => {
            activeLoginTab = tab.dataset.tab;
            document.querySelectorAll('.login-tab').forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            document.getElementById('phone-group').style.display = activeLoginTab === 'phone' ? '' : 'none';
            document.getElementById('email-group').style.display = activeLoginTab === 'email' ? '' : 'none';
        });
    });

    // Login form
    document.getElementById('login-form').addEventListener('submit', (e) => {
        e.preventDefault();
        let loginId;
        if (activeLoginTab === 'phone') {
            const phone = document.getElementById('login-phone').value.trim();
            if (!phone || phone.length !== 10) {
                showNotification('error', '❌ Invalid Phone', 'Please enter a valid 10-digit phone number.');
                return;
            }
            loginId = phone;
        } else {
            const email = document.getElementById('login-email').value.trim();
            if (!email || !email.includes('@') || !email.includes('.')) {
                showNotification('error', '❌ Invalid Email', 'Please enter a valid email address.');
                return;
            }
            loginId = email;
        }
        handleLogin(loginId);
    });

    // Google login button
    document.getElementById('btn-google-login').addEventListener('click', () => {
        const demoEmail = prompt('Enter your Google email address:', '');
        if (demoEmail && demoEmail.includes('@') && demoEmail.includes('.')) {
            document.getElementById('login-email').value = demoEmail;
            showNotification('success', '✅ Google Sign-In', `Signed in as ${demoEmail}`);
            handleLogin(demoEmail);
        } else if (demoEmail !== null) {
            showNotification('error', '❌ Invalid Email', 'Please enter a valid Google email address.');
        }
    });

    // District search
    document.getElementById('district-search').addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase().trim();
        const filtered = DISTRICTS_DATA.filter(d =>
            d.name.toLowerCase().includes(query) ||
            d.description.toLowerCase().includes(query)
        );
        renderDistricts(filtered);
    });

    // School search (within selected district)
    document.getElementById('school-search').addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase().trim();
        const districtSchools = SCHOOLS_DATA.filter(s => s.district === state.selectedDistrict.id);
        const filtered = districtSchools.filter(s =>
            s.name.toLowerCase().includes(query) ||
            s.location.toLowerCase().includes(query)
        );
        renderSchools(filtered);
    });

    // Back buttons
    document.getElementById('back-to-login').addEventListener('click', () => {
        showView('view-login');
    });

    document.getElementById('back-to-districts').addEventListener('click', () => {
        showView('view-district');
    });

    document.getElementById('back-to-schools').addEventListener('click', () => {
        showView('view-school');
    });

    document.getElementById('back-to-buses').addEventListener('click', () => {
        showView('view-buses');
    });

    // Dashboard back to login (no logout, just go back — keep simulation running)
    document.getElementById('btn-back-login').addEventListener('click', () => {
        showView('view-login');
    });

    // Face registration buttons
    document.getElementById('btn-capture-face').addEventListener('click', captureFace);
    document.getElementById('btn-retake-face').addEventListener('click', retakeFace);

    // Registration form
    document.getElementById('register-form').addEventListener('submit', (e) => {
        e.preventDefault();

        const name = document.getElementById('student-name').value.trim();
        const studentClass = document.getElementById('student-class').value;
        const stopIndex = parseInt(document.getElementById('student-stop').value);
        const faceData = document.getElementById('reg-face-data').value;

        if (!name || !studentClass || isNaN(stopIndex)) return;
        if (!faceData) {
            showNotification('warning', '📷 Photo Required', 'Please capture the student\'s face photo to complete registration.');
            return;
        }

        state.student = { name, phone: state.loginPhone, studentClass, stopIndex, photo: faceData };

        saveUser(state.loginPhone, {
            student: state.student,
            schoolId: state.selectedSchool.id,
            busId: state.selectedBus.id
        });

        stopRegCamera();

        showNotification('success', '✅ Registration Successful!',
            `Welcome ${name}! Your bus tracking is now active.`);

        showView('view-dashboard');
        initDashboard();
    });

    // Logout — clear data and go to login
    document.getElementById('btn-logout').addEventListener('click', () => {
        stopSimulation();
        if (state.loginPhone) {
            deleteUser(state.loginPhone);
        }
        state = {
            loginPhone: null,
            selectedDistrict: null,
            selectedSchool: null,
            selectedBus: null,
            student: null,
            map: null,
            busMarker: null,
            routeLine: null,
            currentStopIndex: 0,
            animationInterval: null,
            busPosition: null,
            stopMarkers: [],
            roadPath: null,
            notified5Min: false,
            isAdmin: false
        };
        document.getElementById('login-phone').value = '';
        document.getElementById('login-email').value = '';
        stopRegCamera();
        showView('view-login');
        showNotification('info', '👋 Logged Out', 'Your registration data has been removed. You can register again.');
    });

    // Change Stop modal
    let pendingStopIndex = null;

    document.getElementById('btn-change-stop').addEventListener('click', () => {
        const modal = document.getElementById('change-stop-modal');
        const list = document.getElementById('modal-stop-list');
        pendingStopIndex = state.student.stopIndex;

        list.innerHTML = state.selectedBus.stops.map((stop, i) => `
            <div class="modal-stop-item ${i === state.student.stopIndex ? 'current-stop selected' : ''}" data-index="${i}">
                <div class="modal-stop-radio"></div>
                <div class="modal-stop-info">
                    <div class="stop-name">${stop.name}</div>
                    <div class="stop-time">${stop.time}</div>
                </div>
            </div>
        `).join('');

        list.querySelectorAll('.modal-stop-item').forEach(item => {
            item.addEventListener('click', () => {
                list.querySelectorAll('.modal-stop-item').forEach(el => el.classList.remove('selected'));
                item.classList.add('selected');
                pendingStopIndex = parseInt(item.dataset.index);
            });
        });

        modal.style.display = '';
    });

    document.getElementById('modal-close-stop').addEventListener('click', () => {
        document.getElementById('change-stop-modal').style.display = 'none';
    });

    document.getElementById('change-stop-modal').addEventListener('click', (e) => {
        if (e.target.id === 'change-stop-modal') {
            document.getElementById('change-stop-modal').style.display = 'none';
        }
    });

    document.getElementById('btn-save-stop').addEventListener('click', () => {
        if (pendingStopIndex === null || pendingStopIndex === state.student.stopIndex) {
            document.getElementById('change-stop-modal').style.display = 'none';
            return;
        }

        const newStop = state.selectedBus.stops[pendingStopIndex];
        state.student.stopIndex = pendingStopIndex;

        // Update saved user data
        saveUser(state.loginPhone, {
            student: state.student,
            schoolId: state.selectedSchool.id,
            busId: state.selectedBus.id
        });

        // Update dashboard display
        document.getElementById('dash-student-stop').textContent = newStop.name;
        renderStopsTimeline();
        updateStopStatus(state.currentStopIndex);

        // Rebuild the map to update stop markers (user stop highlight)
        initMap();
        if (state.busPosition) {
            state.busMarker.setLatLng(state.busPosition);
        }

        document.getElementById('change-stop-modal').style.display = 'none';
        showNotification('success', '📍 Stop Changed!', `Your stop has been updated to "${newStop.name}".`);
    });
}

/* ============================================
   DASHBOARD (VIEW 4)
   ============================================ */
function initDashboard(resumeMode) {
    const avatarEl = document.getElementById('student-avatar');
    if (state.student.photo) {
        avatarEl.innerHTML = `<img src="${state.student.photo}" class="student-avatar-photo" alt="${state.student.name}">`;
    } else {
        avatarEl.textContent = state.student.name.charAt(0).toUpperCase();
    }
    document.getElementById('dash-student-name').textContent = state.student.name;
    document.getElementById('dash-student-phone').textContent = state.student.phone.includes('@') ? `✉️ ${state.student.phone}` : `📱 ${state.student.phone}`;

    document.getElementById('dash-bus-number').textContent = state.selectedBus.number;
    document.getElementById('dash-bus-route').textContent = state.selectedBus.route;
    document.getElementById('dash-school-name').textContent = state.selectedSchool.name;
    document.getElementById('dash-student-stop').textContent =
        state.selectedBus.stops[state.student.stopIndex].name;
    document.getElementById('dash-student-class').textContent = `Class ${state.student.studentClass}`;
    document.getElementById('dash-bus-status').innerHTML = '● En Route';
    document.getElementById('dash-bus-status').style.color = '#34d399';
    document.getElementById('dash-eta').textContent = 'Calculating...';
    document.getElementById('dash-eta').style.color = '#fbbf24';
    document.getElementById('dash-eta').style.fontSize = '';
    document.getElementById('dash-eta').style.fontWeight = '';

    renderStopsTimeline();

    if (resumeMode) {
        // Resuming — re-init map but keep simulation running
        initMap();
        // Place bus at its current position on the new map
        if (state.busPosition) {
            state.busMarker.setLatLng(state.busPosition);
        }
        // Update the stop timeline to reflect current progress
        updateStopStatus(state.currentStopIndex);
    } else {
        // First time — init map and start simulation fresh
        initMap();
        startBusSimulation();
    }
}

function renderStopsTimeline() {
    const timeline = document.getElementById('stops-timeline');
    const stopsHTML = state.selectedBus.stops.map((stop, i) => {
        const isLast = i === state.selectedBus.stops.length - 1;
        const isUserStop = i === state.student.stopIndex;
        return `
            <div class="stop-item ${isUserStop ? 'user-stop' : ''}" data-stop-index="${i}" id="timeline-stop-${i}">
                <div class="stop-dot-wrapper">
                    <div class="stop-dot"></div>
                    ${!isLast ? '<div class="stop-line"></div>' : ''}
                </div>
                <div class="stop-info">
                    <div class="stop-name">${stop.name}</div>
                    <div class="stop-time">${stop.time}</div>
                </div>
            </div>
        `;
    }).join('');

    timeline.innerHTML = '<h4>Route Stops</h4>' + stopsHTML;
}

/* ============================================
   MAP INITIALIZATION
   ============================================ */
function initMap() {
    if (state.map) {
        state.map.remove();
    }

    // Center on Assam initially
    state.map = L.map('map', {
        zoomControl: false,
        attributionControl: true
    }).setView([26.2, 92.9], 7);

    // --- Tile Layers ---
    const streetLayer = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
        maxZoom: 19
    });

    const satelliteLayer = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
        attribution: '&copy; Esri &mdash; Esri, DeLorme, NAVTEQ',
        maxZoom: 19
    });

    const topoLayer = L.tileLayer('https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://opentopomap.org">OpenTopoMap</a>',
        maxZoom: 17
    });

    const darkLayer = L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a> &copy; <a href="https://carto.com/">CARTO</a>',
        subdomains: 'abcd',
        maxZoom: 19
    });

    // Default: street map for realistic look
    streetLayer.addTo(state.map);

    // Layer control
    const baseMaps = {
        "\u{1F5FA}\uFE0F Street Map": streetLayer,
        "\u{1F6F0}\uFE0F Satellite": satelliteLayer,
        "\u{1F3D4}\uFE0F Terrain": topoLayer,
        "\u{1F319} Dark Mode": darkLayer
    };
    L.control.layers(baseMaps, null, { position: 'topright', collapsed: true }).addTo(state.map);

    // Zoom control (custom position)
    L.control.zoom({ position: 'topright' }).addTo(state.map);

    // --- All Schools Markers ---
    const allSchoolsGroup = L.layerGroup();
    const allRoutesGroup = L.layerGroup();
    const selectedBusStops = state.selectedBus.stops;

    state.stopMarkers = [];

    SCHOOLS_DATA.forEach(school => {
        const isCurrentSchool = school.id === state.selectedSchool.id;

        // School marker
        const schoolIcon = L.divIcon({
            className: 'map-school-marker',
            html: `<div class="school-pin ${isCurrentSchool ? 'school-pin-active' : ''}">
                <span>${school.icon || '\u{1F3EB}'}</span>
            </div>`,
            iconSize: [isCurrentSchool ? 40 : 30, isCurrentSchool ? 40 : 30],
            iconAnchor: [isCurrentSchool ? 20 : 15, isCurrentSchool ? 20 : 15],
        });

        const schoolMarker = L.marker(school.coords, { icon: schoolIcon, zIndexOffset: isCurrentSchool ? 500 : 100 });
        schoolMarker.bindPopup(`
            <div style="font-family: Inter, sans-serif; padding: 6px; min-width: 180px;">
                <div style="font-size: 1.3em; margin-bottom: 4px;">${school.icon || '\u{1F3EB}'}</div>
                <strong style="font-size: 14px;">${school.name}</strong><br>
                <span style="color: #666; font-size: 12px;">\u{1F4CD} ${school.location}</span><br>
                <span style="color: #0ea5e9; font-size: 12px;">\u{1F68C} ${school.buses.length} bus${school.buses.length > 1 ? 'es' : ''}</span>
                ${isCurrentSchool ? '<br><span style="color: #10b981; font-weight: bold; font-size: 12px;">\u2705 Your School</span>' : ''}
            </div>
        `);
        allSchoolsGroup.addLayer(schoolMarker);

        // Routes for each bus
        school.buses.forEach(bus => {
            const isCurrentBus = bus.id === state.selectedBus.id;
            const routeCoords = bus.stops.map(s => s.coords);

            if (isCurrentBus) {
                // For the user's bus, fetch real road route from OSRM
                fetchRoadRoute(routeCoords).then(roadCoords => {
                    if (state.routeLine) {
                        state.map.removeLayer(state.routeLine);
                    }
                    // Store the road path for bus simulation
                    state.roadPath = roadCoords;

                    // Draw the real road route
                    state.routeLine = L.polyline(roadCoords, {
                        color: '#4f46e5',
                        weight: 5,
                        opacity: 0.85,
                        lineCap: 'round',
                        lineJoin: 'round'
                    }).addTo(state.map);

                    // Also add a glow effect underneath
                    L.polyline(roadCoords, {
                        color: '#818cf8',
                        weight: 10,
                        opacity: 0.25,
                        lineCap: 'round',
                        lineJoin: 'round'
                    }).addTo(state.map);

                    state.map.fitBounds(state.routeLine.getBounds().pad(0.15));
                }).catch(() => {
                    // Fallback: draw straight line if OSRM fails
                    console.warn('OSRM routing failed, using straight line fallback');
                });

                // Draw a temporary straight-line route until OSRM responds
                state.routeLine = L.polyline(routeCoords, {
                    color: '#6366f1',
                    weight: 5,
                    opacity: 0.5,
                    dashArray: '8, 6',
                    lineCap: 'round'
                });
            } else {
                // Other buses: keep as simple thin lines
                const routeLine = L.polyline(routeCoords, {
                    color: '#94a3b8',
                    weight: 2,
                    opacity: 0.3,
                    dashArray: '5, 10',
                    lineCap: 'round'
                });
                allRoutesGroup.addLayer(routeLine);
            }

            allRoutesGroup.addLayer(state.routeLine || L.layerGroup());

            // Bus stop markers
            bus.stops.forEach((stop, i) => {
                const isCurrentBusStop = isCurrentBus;
                const isUserStop = isCurrentBus && i === state.student.stopIndex;
                const isSchoolStop = i === bus.stops.length - 1;

                if (isCurrentBusStop) {
                    const stopIcon = L.divIcon({
                        className: 'custom-stop-marker',
                        html: `<div style="
                            width: ${isUserStop || isSchoolStop ? '32px' : '20px'};
                            height: ${isUserStop || isSchoolStop ? '32px' : '20px'};
                            border-radius: 50%;
                            background: ${isSchoolStop ? '#10b981' : isUserStop ? '#f43f5e' : '#6366f1'};
                            border: 3px solid ${isSchoolStop ? '#a7f3d0' : isUserStop ? '#fda4af' : '#a5b4fc'};
                            box-shadow: 0 0 12px ${isSchoolStop ? 'rgba(16,185,129,0.5)' : isUserStop ? 'rgba(244,63,94,0.5)' : 'rgba(99,102,241,0.4)'};
                            display: flex;
                            align-items: center;
                            justify-content: center;
                            font-size: ${isUserStop || isSchoolStop ? '14px' : '10px'};
                            color: white;
                            font-weight: bold;
                        ">${isSchoolStop ? '\u{1F3EB}' : isUserStop ? '\u{1F4CD}' : (i + 1)}</div>`,
                        iconSize: [isUserStop || isSchoolStop ? 32 : 20, isUserStop || isSchoolStop ? 32 : 20],
                        iconAnchor: [isUserStop || isSchoolStop ? 16 : 10, isUserStop || isSchoolStop ? 16 : 10],
                    });

                    const marker = L.marker(stop.coords, { icon: stopIcon, zIndexOffset: 200 });
                    marker.bindPopup(`
                        <div style="font-family: Inter, sans-serif; padding: 4px;">
                            <strong>${stop.name}</strong><br>
                            <span style="color: #666;">${stop.time}</span>
                            ${isUserStop ? '<br><span style="color: #f43f5e; font-weight: bold;">\u{1F4CD} Your Stop</span>' : ''}
                            ${isSchoolStop ? '<br><span style="color: #10b981; font-weight: bold;">\u{1F3EB} School</span>' : ''}
                        </div>
                    `);
                    allRoutesGroup.addLayer(marker);
                    state.stopMarkers.push(marker);
                } else if (!isSchoolStop) {
                    const dotIcon = L.divIcon({
                        className: 'other-stop-marker',
                        html: `<div style="
                            width: 8px;
                            height: 8px;
                            border-radius: 50%;
                            background: #94a3b8;
                            border: 1.5px solid #cbd5e1;
                            opacity: 0.5;
                        "></div>`,
                        iconSize: [8, 8],
                        iconAnchor: [4, 4],
                    });
                    const dotMarker = L.marker(stop.coords, { icon: dotIcon });
                    dotMarker.bindPopup(`
                        <div style="font-family: Inter, sans-serif; padding: 4px; font-size: 12px;">
                            <strong>${stop.name}</strong><br>
                            <span style="color: #888;">${bus.name} \u2014 ${school.name}</span><br>
                            <span style="color: #999;">\u23F0 ${stop.time}</span>
                        </div>
                    `);
                    allRoutesGroup.addLayer(dotMarker);
                }
            });
        });
    });

    allSchoolsGroup.addTo(state.map);
    allRoutesGroup.addTo(state.map);

    // --- District Labels ---
    const districtLabels = L.layerGroup();
    DISTRICTS_DATA.forEach(district => {
        const distSchools = SCHOOLS_DATA.filter(s => s.district === district.id);
        if (distSchools.length === 0) return;
        const avgLat = distSchools.reduce((a, s) => a + s.coords[0], 0) / distSchools.length;
        const avgLng = distSchools.reduce((a, s) => a + s.coords[1], 0) / distSchools.length;

        const label = L.divIcon({
            className: 'district-label-marker',
            html: `<div class="district-label">${district.icon} ${district.name}</div>`,
            iconSize: [120, 20],
            iconAnchor: [60, 10],
        });
        const labelMarker = L.marker([avgLat, avgLng], { icon: label, interactive: false, zIndexOffset: -100 });
        districtLabels.addLayer(labelMarker);
    });
    districtLabels.addTo(state.map);

    // Hide/show district labels based on zoom
    state.map.on('zoomend', () => {
        const zoom = state.map.getZoom();
        if (zoom >= 11) {
            state.map.removeLayer(districtLabels);
        } else {
            if (!state.map.hasLayer(districtLabels)) {
                districtLabels.addTo(state.map);
            }
        }
    });

    // --- Bus Marker ---
    const busIcon = L.divIcon({
        className: 'bus-marker',
        html: `<div style="
            width: 44px;
            height: 44px;
            background: linear-gradient(135deg, #fbbf24, #f59e0b);
            border-radius: 50%;
            border: 3px solid #fef3c7;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 22px;
            box-shadow: 0 0 20px rgba(251, 191, 36, 0.6), 0 4px 15px rgba(0,0,0,0.3);
            animation: busPulse 2s ease-in-out infinite;
        ">\u{1F68C}</div>
        <style>
            @keyframes busPulse {
                0%, 100% { transform: scale(1); }
                50% { transform: scale(1.1); }
            }
        </style>`,
        iconSize: [44, 44],
        iconAnchor: [22, 22],
    });

    state.busMarker = L.marker(selectedBusStops[0].coords, { icon: busIcon, zIndexOffset: 1000 }).addTo(state.map);
    state.busPosition = [...selectedBusStops[0].coords];

    // --- Focus controls ---
    setupMapFocusControls();

    // Start zoomed into the user's route
    if (state.routeLine) {
        state.map.fitBounds(state.routeLine.getBounds().pad(0.2));
    }
}

/* ============================================
   MAP FOCUS CONTROLS
   ============================================ */
function setupMapFocusControls() {
    const focusBtn = document.getElementById('btn-focus-route');
    const showAllBtn = document.getElementById('btn-show-all');

    if (focusBtn) {
        focusBtn.onclick = () => {
            if (state.routeLine) {
                state.map.fitBounds(state.routeLine.getBounds().pad(0.2));
            }
        };
    }

    if (showAllBtn) {
        showAllBtn.onclick = () => {
            state.map.fitBounds([
                [24.0, 89.5],
                [28.0, 96.0]
            ]);
        };
    }
}

/* ============================================
   OSRM ROAD ROUTING
   ============================================ */
async function fetchRoadRoute(stopCoords) {
    // Build OSRM coordinates string: lng,lat;lng,lat;...
    const coordStr = stopCoords.map(c => c[1] + ',' + c[0]).join(';');
    const url = 'https://router.project-osrm.org/route/v1/driving/' + coordStr + '?overview=full&geometries=geojson';

    try {
        const response = await fetch(url);
        const data = await response.json();

        if (data.code === 'Ok' && data.routes && data.routes.length > 0) {
            // OSRM returns [lng, lat], Leaflet needs [lat, lng]
            const roadCoords = data.routes[0].geometry.coordinates.map(c => [c[1], c[0]]);
            console.log('OSRM route fetched:', roadCoords.length, 'points');
            return roadCoords;
        } else {
            throw new Error('No route found');
        }
    } catch (err) {
        console.warn('OSRM routing error:', err);
        // Return original straight coords as fallback
        return stopCoords;
    }
}

/* ============================================
   BUS SIMULATION
   ============================================ */
function startBusSimulation() {
    stopSimulation();

    state.currentStopIndex = 0;
    state.notified5Min = false;
    let subStepIndex = 0;
    const SUB_STEPS = 150;
    const UPDATE_INTERVAL = 1000;

    const stops = state.selectedBus.stops;
    updateStopStatus(0);

    showNotification('info', '🚌 Bus Started!',
        `Bus ${state.selectedBus.number} has departed from ${stops[0].name}`);

    state.animationInterval = setInterval(() => {
        if (state.currentStopIndex >= stops.length - 1) {
            clearInterval(state.animationInterval);
            document.getElementById('dash-bus-status').innerHTML = '● Arrived';
            document.getElementById('dash-bus-status').style.color = '#10b981';
            document.getElementById('dash-eta').textContent = 'Arrived!';
            document.getElementById('bus-speed').textContent = '0';
            document.getElementById('next-stop-name').textContent = 'Completed';

            showNotification('success', '🏫 Bus Arrived at School!',
                `Bus ${state.selectedBus.number} has reached ${stops[stops.length - 1].name}. Have a great day!`);
            return;
        }

        const fromStop = stops[state.currentStopIndex];
        const toStop = stops[state.currentStopIndex + 1];

        subStepIndex++;

        const progress = subStepIndex / SUB_STEPS;

        let lat, lng;

        if (state.roadPath && state.roadPath.length > 2) {
            // Follow the actual road path
            // Find the segment of roadPath between fromStop and toStop
            const fromIdx = findClosestPathIndex(state.roadPath, fromStop.coords);
            const toIdx = findClosestPathIndex(state.roadPath, toStop.coords);
            const segStart = Math.min(fromIdx, toIdx);
            const segEnd = Math.max(fromIdx, toIdx);
            const segLength = segEnd - segStart;

            if (segLength > 0) {
                const exactIdx = segStart + progress * segLength;
                const idx = Math.floor(exactIdx);
                const frac = exactIdx - idx;
                const safeIdx = Math.min(idx, state.roadPath.length - 2);
                const nextIdx = Math.min(safeIdx + 1, state.roadPath.length - 1);

                lat = state.roadPath[safeIdx][0] + (state.roadPath[nextIdx][0] - state.roadPath[safeIdx][0]) * frac;
                lng = state.roadPath[safeIdx][1] + (state.roadPath[nextIdx][1] - state.roadPath[safeIdx][1]) * frac;
            } else {
                lat = fromStop.coords[0] + (toStop.coords[0] - fromStop.coords[0]) * progress;
                lng = fromStop.coords[1] + (toStop.coords[1] - fromStop.coords[1]) * progress;
            }
        } else {
            // Fallback: straight line interpolation
            lat = fromStop.coords[0] + (toStop.coords[0] - fromStop.coords[0]) * progress;
            lng = fromStop.coords[1] + (toStop.coords[1] - fromStop.coords[1]) * progress;
        }

        state.busPosition = [lat, lng];
        state.busMarker.setLatLng([lat, lng]);

        const baseSpeed = 25 + Math.floor(Math.random() * 20);
        document.getElementById('bus-speed').textContent = baseSpeed;
        document.getElementById('next-stop-name').textContent = toStop.name;

        const remainingStops = state.student.stopIndex - state.currentStopIndex;
        if (remainingStops > 0) {
            const etaMin = remainingStops * 5 + Math.floor(Math.random() * 3);
            document.getElementById('dash-eta').textContent = `~${etaMin} min`;

            // 5-minute warning notification (fire once)
            if (etaMin <= 5 && !state.notified5Min) {
                state.notified5Min = true;
                showNotification('warning', '⏰ 5 Min Away!',
                    `Bus ${state.selectedBus.number} will reach your stop "${stops[state.student.stopIndex].name}" in about 5 minutes. Get ready!`);
                // Try to play a notification sound
                try {
                    const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
                    const osc = audioCtx.createOscillator();
                    const gain = audioCtx.createGain();
                    osc.connect(gain);
                    gain.connect(audioCtx.destination);
                    osc.frequency.value = 880;
                    osc.type = 'sine';
                    gain.gain.setValueAtTime(0.3, audioCtx.currentTime);
                    gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.5);
                    osc.start(audioCtx.currentTime);
                    osc.stop(audioCtx.currentTime + 0.5);
                } catch (e) { /* audio not supported */ }
            }
        } else {
            document.getElementById('dash-eta').textContent = 'Passed';
            document.getElementById('dash-eta').style.color = '#10b981';
        }

        if (subStepIndex >= SUB_STEPS) {
            subStepIndex = 0;
            state.currentStopIndex++;
            updateStopStatus(state.currentStopIndex);

            const reachedStop = stops[state.currentStopIndex];

            if (state.currentStopIndex === state.student.stopIndex) {
                showNotification('arrived', '🔔 Your Stop!',
                    `Bus ${state.selectedBus.number} has reached ${reachedStop.name}! Please be ready.`);
                document.getElementById('dash-eta').textContent = 'NOW!';
                document.getElementById('dash-eta').style.color = '#f43f5e';
                document.getElementById('dash-eta').style.fontSize = '1.2rem';
                document.getElementById('dash-eta').style.fontWeight = '900';
            } else if (state.currentStopIndex === state.student.stopIndex - 1) {
                showNotification('warning', '⚡ Almost There!',
                    `Bus is at ${reachedStop.name}. Your stop (${stops[state.student.stopIndex].name}) is next!`);
            } else if (state.currentStopIndex < stops.length - 1) {
                showNotification('info', '📍 Stop Reached',
                    `Bus reached ${reachedStop.name} at ${reachedStop.time}`);
            }
        }

    }, UPDATE_INTERVAL);
}

function updateStopStatus(reachedIndex) {
    const items = document.querySelectorAll('.stop-item');
    items.forEach((item, i) => {
        item.classList.remove('passed', 'current');
        if (i < reachedIndex) {
            item.classList.add('passed');
        } else if (i === reachedIndex) {
            item.classList.add('current');
            item.classList.add('passed');
        }
    });
}


/* Find the closest point index in a path array to a given coordinate */
function findClosestPathIndex(pathCoords, targetCoord) {
    let minDist = Infinity;
    let minIdx = 0;
    for (let i = 0; i < pathCoords.length; i++) {
        const dlat = pathCoords[i][0] - targetCoord[0];
        const dlng = pathCoords[i][1] - targetCoord[1];
        const dist = dlat * dlat + dlng * dlng;
        if (dist < minDist) {
            minDist = dist;
            minIdx = i;
        }
    }
    return minIdx;
}

/* ============================================
   NOTIFICATION SYSTEM
   ============================================ */
function showNotification(type, title, message) {
    const container = document.getElementById('notification-container');

    const iconMap = {
        info: '📍',
        success: '✅',
        warning: '⚡',
        arrived: '🔔'
    };

    const notif = document.createElement('div');
    notif.className = `notification ${type}`;
    notif.innerHTML = `
        <span class="notification-icon">${iconMap[type] || '📢'}</span>
        <div class="notification-content">
            <h4>${title}</h4>
            <p>${message}</p>
        </div>
    `;

    container.appendChild(notif);

    setTimeout(() => {
        notif.classList.add('exit');
        setTimeout(() => notif.remove(), 400);
    }, 5000);

    const notifications = container.querySelectorAll('.notification');
    if (notifications.length > 3) {
        notifications[0].classList.add('exit');
        setTimeout(() => notifications[0].remove(), 400);
    }
}

/* ============================================
   ATTENDANCE SYSTEM
   ============================================ */
const ATTENDANCE_KEY = 'schoolBusAttendance';

function getTodayKey() {
    return new Date().toISOString().split('T')[0];
}

function getAllAttendance() {
    try {
        return JSON.parse(localStorage.getItem(ATTENDANCE_KEY)) || {};
    } catch { return {}; }
}

function getAttendance(busId, date) {
    const all = getAllAttendance();
    const key = `${busId}_${date || getTodayKey()}`;
    return all[key] || {};
}

function saveAttendanceRecord(busId, studentId, statusObj) {
    const all = getAllAttendance();
    const key = `${busId}_${getTodayKey()}`;
    if (!all[key]) all[key] = {};
    all[key][studentId] = { ...statusObj, timestamp: new Date().toLocaleTimeString() };
    localStorage.setItem(ATTENDANCE_KEY, JSON.stringify(all));
}

function getRegisteredStudentsForBus(busId) {
    const users = getAllUsers();
    return Object.entries(users)
        .filter(([, u]) => u.busId === busId)
        .map(([loginId, u]) => ({
            loginId,
            name: u.student.name,
            phone: loginId,
            studentClass: u.student.studentClass,
            stopIndex: u.student.stopIndex,
            photo: u.student.photo,
            schoolId: u.schoolId,
            busId: u.busId
        }));
}

function updateAttendanceSummary() {
    if (!state.selectedBus) return;
    const att = getAttendance(state.selectedBus.id);
    const students = getRegisteredStudentsForBus(state.selectedBus.id);
    let present = 0, absent = 0;
    students.forEach(s => {
        if (att[s.loginId]?.status === 'present') present++;
        else absent++;
    });
    document.getElementById('att-present').textContent = present;
    document.getElementById('att-absent').textContent = absent;
    document.getElementById('att-total').textContent = students.length;

    // Update parent's child status
    if (state.loginPhone && !state.isAdmin) {
        const childEl = document.getElementById('my-child-status');
        const badge = document.getElementById('child-status-badge');
        const text = document.getElementById('child-status-text');
        childEl.style.display = '';

        const myAtt = att[state.loginPhone];
        if (myAtt) {
            if (myAtt.status === 'present') {
                badge.textContent = '✅ Present';
                badge.className = 'child-status-badge present';
                text.textContent = `Your child was marked present at ${myAtt.timestamp}. They are safely on the bus.`;
            } else {
                badge.textContent = '❌ Absent';
                badge.className = 'child-status-badge absent';
                text.textContent = `Your child was marked absent at ${myAtt.timestamp}.`;
            }
        } else {
            badge.textContent = '⏳ Waiting';
            badge.className = 'child-status-badge';
            text.textContent = "Your child's attendance will be updated when scanned.";
        }
    }
}

/* Camera */
let cameraStream = null;

async function initCamera() {
    try {
        const video = document.getElementById('camera-feed');
        cameraStream = await navigator.mediaDevices.getUserMedia({
            video: { facingMode: 'user', width: 640, height: 480 }
        });
        video.srcObject = cameraStream;
        document.getElementById('scan-text').textContent = 'Camera active — scanning for students...';
        return true;
    } catch (err) {
        document.getElementById('scan-text').textContent = 'Camera unavailable — use manual attendance below';
        console.warn('Camera error:', err);
        return false;
    }
}

function stopCamera() {
    if (cameraStream) {
        cameraStream.getTracks().forEach(t => t.stop());
        cameraStream = null;
    }
    const video = document.getElementById('camera-feed');
    if (video) video.srcObject = null;
}

function renderCameraStudentList() {
    const list = document.getElementById('camera-student-list');
    const students = getRegisteredStudentsForBus(state.selectedBus.id);
    const att = getAttendance(state.selectedBus.id);

    if (students.length === 0) {
        list.innerHTML = '<p style="text-align:center;color:var(--text-muted);font-size:0.82rem;padding:1rem;">No registered students found for this bus.</p>';
        return;
    }

    list.innerHTML = students.map(s => {
        const record = att[s.loginId];
        const status = record?.status || 'unmarked';
        const photoHtml = s.photo ?
            `<img src="${s.photo}" class="cam-student-photo" alt="${s.name}">` :
            `<div class="cam-student-avatar">${s.name.charAt(0).toUpperCase()}</div>`;

        return `
            <div class="cam-student-item ${status}" data-student-id="${s.loginId}">
                ${photoHtml}
                <div class="cam-student-name">
                    ${s.name}
                    <small>Class ${s.studentClass} · ${state.selectedBus.stops[s.stopIndex]?.name || 'N/A'}</small>
                </div>
                <button class="btn-toggle-att ${status}" data-student-id="${s.loginId}" data-student-name="${s.name}">
                    ${status === 'present' ? '✅ Present' : status === 'absent' ? '❌ Absent' : '⬜ Mark'}
                </button>
            </div>
        `;
    }).join('');

    // Attach toggle handlers
    list.querySelectorAll('.btn-toggle-att').forEach(btn => {
        btn.addEventListener('click', () => {
            const studentId = btn.dataset.studentId;
            const studentName = btn.dataset.studentName;
            const current = getAttendance(state.selectedBus.id)[studentId]?.status;
            const newStatus = current === 'present' ? 'absent' : 'present';

            saveAttendanceRecord(state.selectedBus.id, studentId, {
                status: newStatus,
                name: studentName,
                busId: state.selectedBus.id,
                busNumber: state.selectedBus.number
            });

            // Notify parent simulation
            if (newStatus === 'present') {
                showNotification('success', `👦 ${studentName} — Present`,
                    `${studentName} has boarded Bus ${state.selectedBus.number}. Parent notified.`);
            } else {
                showNotification('warning', `👦 ${studentName} — Absent`,
                    `${studentName} marked absent on Bus ${state.selectedBus.number}. Parent notified.`);
            }

            renderCameraStudentList();
            updateAttendanceSummary();
        });
    });
}

function markAllStudents(status) {
    const students = getRegisteredStudentsForBus(state.selectedBus.id);
    students.forEach(s => {
        saveAttendanceRecord(state.selectedBus.id, s.loginId, {
            status,
            name: s.name,
            busId: state.selectedBus.id,
            busNumber: state.selectedBus.number
        });
    });
    renderCameraStudentList();
    updateAttendanceSummary();
    showNotification(status === 'present' ? 'success' : 'warning',
        status === 'present' ? '✅ All Marked Present' : '❌ All Marked Absent',
        `${students.length} students marked as ${status}. Parents notified.`);
}

/* Simulated auto-detection */
function simulateDetection() {
    const students = getRegisteredStudentsForBus(state.selectedBus.id);
    if (students.length === 0) return;

    let idx = 0;
    const scanText = document.getElementById('scan-text');
    const container = document.querySelector('.camera-container');
    const scanFrame = document.querySelector('.scan-frame');

    const interval = setInterval(() => {
        // Stop if modal closed or all students scanned
        if (document.getElementById('camera-modal').style.display === 'none') {
            clearInterval(interval);
            return;
        }

        if (idx >= students.length) {
            clearInterval(interval);
            scanText.textContent = 'Scan complete — All detected';
            return;
        }

        const s = students[idx];
        const att = getAttendance(state.selectedBus.id);

        if (!att[s.loginId]) {
            // Visual feedback: Face Lock
            const lock = document.createElement('div');
            lock.className = 'face-lock';
            container.appendChild(lock);

            // Visual feedback: Match Popup
            const pop = document.createElement('div');
            pop.className = 'match-pop';
            const photoSrc = s.photo || 'https://via.placeholder.com/40';
            pop.innerHTML = `<img src="${photoSrc}"><span>Matched: ${s.name}</span>`;
            container.appendChild(pop);

            // Highlight frame
            scanFrame.style.borderColor = '#10b981';
            scanFrame.style.boxShadow = '0 0 50px rgba(16, 185, 129, 0.4)';

            scanText.textContent = `Face Matched: ${s.name}`;

            saveAttendanceRecord(state.selectedBus.id, s.loginId, {
                status: 'present',
                name: s.name,
                busId: state.selectedBus.id,
                busNumber: state.selectedBus.number
            });

            showNotification('success', `📷 ${s.name} — Face Matched`,
                `${s.name} recognized via auto-scan. Attendance marked and parent notified.`);

            renderCameraStudentList();
            updateAttendanceSummary();

            // Clear visual effects
            setTimeout(() => {
                lock.remove();
                pop.remove();
                scanFrame.style.borderColor = '';
                scanFrame.style.boxShadow = '';
                scanText.textContent = 'Scanning for students...';
            }, 2500);
        }

        idx++;
    }, 4500); // 4.5 seconds between each detection to make it feel natural
}

/* ============================================
   ADMIN SYSTEM
   ============================================ */
function handleAdminLogin() {
    const code = prompt('Enter School Admin Access Code:');
    if (code === 'admin1234') {
        state.isAdmin = true;
        showNotification('success', '🏫 Admin Access Granted',
            'You now have access to all student attendance records.');
        // Go to dashboard with a default school
        if (!state.selectedSchool) {
            state.selectedSchool = SCHOOLS_DATA[0];
            state.selectedBus = state.selectedSchool.buses[0];
            state.student = { name: 'Admin', phone: 'admin', studentClass: '-', stopIndex: 0 };
            state.loginPhone = 'admin';
        }
        showView('view-dashboard');
        initDashboard(false);
        document.getElementById('btn-admin-panel').style.display = '';
    } else if (code !== null) {
        showNotification('error', '❌ Access Denied', 'Invalid admin code. Please contact your school administrator.');
    }
}

function renderAdminPanel() {
    const allAtt = getAllAttendance();
    const allUsers = getAllUsers();
    const busFilter = document.getElementById('admin-bus-filter').value;
    const dateFilter = document.getElementById('admin-date-filter').value || getTodayKey();
    const tbody = document.getElementById('admin-table-body');

    // Populate bus filter
    const busSelect = document.getElementById('admin-bus-filter');
    if (busSelect.options.length <= 1) {
        const busSet = new Set();
        Object.values(allUsers).forEach(u => {
            if (u.busId) busSet.add(u.busId);
        });
        busSet.forEach(busId => {
            const school = SCHOOLS_DATA.find(s => s.buses.some(b => b.id === busId));
            const bus = school?.buses.find(b => b.id === busId);
            if (bus) {
                const opt = document.createElement('option');
                opt.value = busId;
                opt.textContent = `${bus.number} — ${school.name}`;
                busSelect.appendChild(opt);
            }
        });
    }

    // Set date filter default
    if (!document.getElementById('admin-date-filter').value) {
        document.getElementById('admin-date-filter').value = getTodayKey();
    }

    let rows = [];
    let totalPresent = 0, totalAbsent = 0;

    Object.entries(allUsers).forEach(([loginId, userData]) => {
        if (loginId === 'admin') return;
        if (busFilter !== 'all' && userData.busId !== busFilter) return;

        const attKey = `${userData.busId}_${dateFilter}`;
        const record = allAtt[attKey]?.[loginId];
        const school = SCHOOLS_DATA.find(s => s.id === userData.schoolId);
        const bus = school?.buses.find(b => b.id === userData.busId);
        const stopName = bus?.stops[userData.student.stopIndex]?.name || 'N/A';
        const status = record?.status || 'absent';

        if (status === 'present') totalPresent++;
        else totalAbsent++;

        rows.push(`
            <tr>
                <td><strong>${userData.student.name}</strong><br><small>Class ${userData.student.studentClass}</small></td>
                <td>${loginId}</td>
                <td>${bus?.number || 'N/A'}</td>
                <td>${stopName}</td>
                <td><span class="status-badge ${status}">${status === 'present' ? '✅ Present' : '❌ Absent'}</span></td>
                <td>${record?.timestamp || '—'}</td>
            </tr>
        `);
    });

    tbody.innerHTML = rows.length > 0 ? rows.join('') :
        '<tr><td colspan="6" style="text-align:center;padding:2rem;color:var(--text-muted);">No student records found.</td></tr>';

    document.getElementById('admin-summary').innerHTML =
        `📊 <strong>${totalPresent}</strong> present, <strong>${totalAbsent}</strong> absent out of <strong>${totalPresent + totalAbsent}</strong> students for ${dateFilter}`;
}

/* ============================================
   ATTENDANCE EVENT LISTENERS
   ============================================ */
document.addEventListener('DOMContentLoaded', () => {
    // Camera modal
    document.getElementById('btn-open-camera').addEventListener('click', () => {
        document.getElementById('camera-modal').style.display = '';
        initCamera().then(ok => {
            renderCameraStudentList();
            if (ok) simulateDetection();
        });
    });

    document.getElementById('modal-close-camera').addEventListener('click', () => {
        stopCamera();
        document.getElementById('camera-modal').style.display = 'none';
    });

    document.getElementById('camera-modal').addEventListener('click', (e) => {
        if (e.target.id === 'camera-modal') {
            stopCamera();
            document.getElementById('camera-modal').style.display = 'none';
        }
    });

    document.getElementById('btn-mark-all-present').addEventListener('click', () => markAllStudents('present'));
    document.getElementById('btn-mark-all-absent').addEventListener('click', () => markAllStudents('absent'));

    // Admin login from login page
    document.getElementById('btn-admin-login').addEventListener('click', handleAdminLogin);

    // Admin panel button on dashboard
    document.getElementById('btn-admin-panel').addEventListener('click', () => {
        document.getElementById('admin-panel-modal').style.display = '';
        renderAdminPanel();
    });

    document.getElementById('modal-close-admin').addEventListener('click', () => {
        document.getElementById('admin-panel-modal').style.display = 'none';
    });

    document.getElementById('admin-panel-modal').addEventListener('click', (e) => {
        if (e.target.id === 'admin-panel-modal') {
            document.getElementById('admin-panel-modal').style.display = 'none';
        }
    });

    document.getElementById('admin-bus-filter').addEventListener('change', renderAdminPanel);
    document.getElementById('admin-date-filter').addEventListener('change', renderAdminPanel);
});

// Hook into dashboard init to show attendance
const origInitDashboard = initDashboard;
initDashboard = function (resumeMode) {
    origInitDashboard(resumeMode);
    updateAttendanceSummary();
    // Show admin panel button for admins
    if (state.isAdmin) {
        document.getElementById('btn-admin-panel').style.display = '';
    }
};
