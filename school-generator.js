/* ============================================
   SCHOOL DATA GENERATOR
   Generates 8-10 realistic schools per district
   ============================================ */

const SCHOOL_TEMPLATES = {
    'kamrup-metro': {
        center: [26.16, 91.74], spread: 0.06,
        schools: [
            { name: 'Gurukul Grammar Senior Secondary', location: 'Beltola, Guwahati', icon: '🏫' },
            { name: 'Army Public School', location: 'Narangi, Guwahati', icon: '🎖️' },
            { name: 'Maria\'s Public School', location: 'Zoo Road, Guwahati', icon: '📚' },
            { name: 'Sarala Birla Gyan Jyoti', location: 'Basistha, Guwahati', icon: '🌟' },
            { name: 'South Point School Ghy', location: 'Christian Basti, Guwahati', icon: '🎓' },
            { name: 'Maharishi Vidya Mandir', location: 'Kahilipara, Guwahati', icon: '📖' },
            { name: 'DAV Public School', location: 'Chandmari, Guwahati', icon: '🏛️' }
        ]
    },
    'kamrup': {
        center: [26.30, 91.58], spread: 0.08,
        schools: [
            { name: 'Rangia Jatiya Vidyalay', location: 'Rangia, Kamrup', icon: '📚' },
            { name: 'Hajo HS School', location: 'Hajo, Kamrup', icon: '🏫' },
            { name: 'Sualkuchi HS School', location: 'Sualkuchi, Kamrup', icon: '🎓' },
            { name: 'Chaygaon HS School', location: 'Chaygaon, Kamrup', icon: '📖' },
            { name: 'Boko Public School', location: 'Boko, Kamrup', icon: '🌟' },
            { name: 'Palashbari HS School', location: 'Palashbari, Kamrup', icon: '🏛️' },
            { name: 'Goroimari ME School', location: 'Goroimari, Kamrup', icon: '🎒' }
        ]
    },
    'jorhat': {
        center: [26.75, 94.21], spread: 0.05,
        schools: [
            { name: 'Assam Agricultural Univ HS', location: 'AAU Campus, Jorhat', icon: '🌾' },
            { name: 'Cinnamara HS School', location: 'Cinnamara, Jorhat', icon: '📚' },
            { name: 'Tocklai Public School', location: 'Tocklai, Jorhat', icon: '🍵' },
            { name: 'Titabor Public School', location: 'Titabor, Jorhat', icon: '🏫' },
            { name: 'Teok HS School', location: 'Teok, Jorhat', icon: '📖' },
            { name: 'Rowriah Christian School', location: 'Rowriah, Jorhat', icon: '✝️' },
            { name: 'Moriani Public Academy', location: 'Moriani, Jorhat', icon: '🌟' }
        ]
    },
    'dibrugarh': {
        center: [27.47, 94.91], spread: 0.04,
        schools: [
            { name: 'Jalan Public School', location: 'Jalan Nagar, Dibrugarh', icon: '🏫' },
            { name: 'Srishti Vidyalaya', location: 'Chowkidingee, Dibrugarh', icon: '📚' },
            { name: 'St. Mary\'s School', location: 'Paltan Bazaar, Dibrugarh', icon: '✝️' },
            { name: 'Vivekananda Kendra Vidyalaya', location: 'AT Road, Dibrugarh', icon: '📖' },
            { name: 'Naharkatia HS School', location: 'Naharkatia, Dibrugarh', icon: '🌟' },
            { name: 'Barbari English School', location: 'Barbaruah, Dibrugarh', icon: '🎓' },
            { name: 'Lahowal Public Academy', location: 'Lahowal, Dibrugarh', icon: '🎒' }
        ]
    },
    'tinsukia': {
        center: [27.49, 95.36], spread: 0.06,
        schools: [
            { name: 'Digboi HS School', location: 'Digboi, Tinsukia', icon: '⛽' },
            { name: 'Margherita Public School', location: 'Margherita, Tinsukia', icon: '🏫' },
            { name: 'Ledo HS School', location: 'Ledo, Tinsukia', icon: '📚' },
            { name: 'Doomdooma HS School', location: 'Doomdooma, Tinsukia', icon: '🌟' },
            { name: 'Sadiya Public School', location: 'Sadiya, Tinsukia', icon: '📖' },
            { name: 'Kakopathar HS School', location: 'Kakopathar, Tinsukia', icon: '🎓' },
            { name: 'Makum HS School', location: 'Makum, Tinsukia', icon: '🏛️' }
        ]
    },
    'nalbari': {
        center: [26.44, 91.43], spread: 0.05,
        schools: [
            { name: 'Nalbari Govt Girls HS', location: 'Station Rd, Nalbari', icon: '🏛️' },
            { name: 'Tihu HS School', location: 'Tihu, Nalbari', icon: '📚' },
            { name: 'Barama Public School', location: 'Barama, Nalbari', icon: '🏫' },
            { name: 'Ghograpar ME School', location: 'Ghograpar, Nalbari', icon: '📖' },
            { name: 'Barbhag English Academy', location: 'Barbhag, Nalbari', icon: '🌟' },
            { name: 'Chamata HS School', location: 'Chamata, Nalbari', icon: '🎓' },
            { name: 'Belsor Public School', location: 'Belsor, Nalbari', icon: '🎒' }
        ]
    },
    'sivasagar': {
        center: [26.98, 94.63], spread: 0.06,
        schools: [
            { name: 'Nazira HS School', location: 'Nazira, Sivasagar', icon: '📚' },
            { name: 'Gaurisagar Public School', location: 'Gaurisagar, Sivasagar', icon: '🏫' },
            { name: 'Demow Public Academy', location: 'Demow, Sivasagar', icon: '📖' },
            { name: 'Joysagar HS School', location: 'Joysagar, Sivasagar', icon: '🏰' },
            { name: 'Amguri ME School', location: 'Amguri, Sivasagar', icon: '🌟' },
            { name: 'Simaluguri Public School', location: 'Simaluguri, Sivasagar', icon: '🎓' },
            { name: 'Gargaon HS School', location: 'Gargaon, Sivasagar', icon: '🏛️' }
        ]
    },
    'nagaon': {
        center: [26.35, 92.68], spread: 0.07,
        schools: [
            { name: 'Raha Public School', location: 'Raha, Nagaon', icon: '📚' },
            { name: 'Kaliabor HS School', location: 'Kaliabor, Nagaon', icon: '🏫' },
            { name: 'Dhing HS School', location: 'Dhing, Nagaon', icon: '📖' },
            { name: 'Kampur Public Academy', location: 'Kampur, Nagaon', icon: '🌟' },
            { name: 'Lanka English School', location: 'Lanka, Nagaon', icon: '🎓' },
            { name: 'Samaguri HS School', location: 'Samaguri, Nagaon', icon: '🏛️' },
            { name: 'Rupahi Public School', location: 'Rupahi, Nagaon', icon: '🎒' }
        ]
    },
    'sonitpur': {
        center: [26.63, 92.79], spread: 0.07,
        schools: [
            { name: 'Dhekiajuli Public School', location: 'Dhekiajuli, Sonitpur', icon: '📚' },
            { name: 'Rangapara HS School', location: 'Rangapara, Sonitpur', icon: '🏫' },
            { name: 'Balipara HS School', location: 'Balipara, Sonitpur', icon: '📖' },
            { name: 'Jamugurihat ME School', location: 'Jamugurihat, Sonitpur', icon: '🌟' },
            { name: 'Missamari Public School', location: 'Missamari, Sonitpur', icon: '🎖️' },
            { name: 'Naduar HS School', location: 'Naduar, Sonitpur', icon: '🎓' },
            { name: 'Chariduar Public Academy', location: 'Chariduar, Sonitpur', icon: '🏛️' }
        ]
    },
    'cachar': {
        center: [24.83, 92.78], spread: 0.05,
        schools: [
            { name: 'Lakhipur HS School', location: 'Lakhipur, Cachar', icon: '📚' },
            { name: 'Dholai Public School', location: 'Dholai, Cachar', icon: '🏫' },
            { name: 'Sonai HS School', location: 'Sonai, Cachar', icon: '📖' },
            { name: 'Borkhola ME School', location: 'Borkhola, Cachar', icon: '🌟' },
            { name: 'Salchapra Public School', location: 'Salchapra, Cachar', icon: '🎓' },
            { name: 'Udharbond HS School', location: 'Udharbond, Cachar', icon: '🏛️' },
            { name: 'Narsingpur English Academy', location: 'Narsingpur, Cachar', icon: '🎒' }
        ]
    },
    'darrang': {
        center: [26.44, 92.03], spread: 0.05,
        schools: [
            { name: 'Sipajhar HS School', location: 'Sipajhar, Darrang', icon: '📚' },
            { name: 'Kharupetia Public School', location: 'Kharupetia, Darrang', icon: '🏫' },
            { name: 'Dalgaon HS School', location: 'Dalgaon, Darrang', icon: '📖' },
            { name: 'Pathorighat ME School', location: 'Pathorighat, Darrang', icon: '🌟' },
            { name: 'Pub-Mangaldoi HS School', location: 'Pub-Mangaldoi, Darrang', icon: '🎓' },
            { name: 'Kalaigaon Public School', location: 'Kalaigaon, Darrang', icon: '🏛️' },
            { name: 'Chamua English Academy', location: 'Chamua, Darrang', icon: '🎒' }
        ]
    },
    'dhubri': {
        center: [26.02, 89.98], spread: 0.07,
        schools: [
            { name: 'Gauripur HS School', location: 'Gauripur, Dhubri', icon: '📚' },
            { name: 'Bilasipara Public School', location: 'Bilasipara, Dhubri', icon: '🏫' },
            { name: 'Golakganj HS School', location: 'Golakganj, Dhubri', icon: '📖' },
            { name: 'Agomoni ME School', location: 'Agomoni, Dhubri', icon: '🌟' },
            { name: 'Chapar Public School', location: 'Chapar, Dhubri', icon: '🎓' },
            { name: 'Fakirganj HS School', location: 'Fakirganj, Dhubri', icon: '🏛️' },
            { name: 'Rupsi English Academy', location: 'Rupsi, Dhubri', icon: '🎒' }
        ]
    },
    'goalpara': {
        center: [26.17, 90.62], spread: 0.05,
        schools: [
            { name: 'Lakhipur HS School', location: 'Lakhipur, Goalpara', icon: '📚' },
            { name: 'Dudhnoi Public School', location: 'Dudhnoi, Goalpara', icon: '🏫' },
            { name: 'Krishnai HS School', location: 'Krishnai, Goalpara', icon: '📖' },
            { name: 'Matia Public Academy', location: 'Matia, Goalpara', icon: '🌟' },
            { name: 'Rongjuli HS School', location: 'Rongjuli, Goalpara', icon: '🎓' },
            { name: 'Balijana English School', location: 'Balijana, Goalpara', icon: '🏛️' },
            { name: 'Agia ME School', location: 'Agia, Goalpara', icon: '🎒' }
        ]
    },
    'golaghat': {
        center: [26.51, 93.96], spread: 0.06,
        schools: [
            { name: 'Bokakhat HS School', location: 'Bokakhat, Golaghat', icon: '🐘' },
            { name: 'Dergaon Public School', location: 'Dergaon, Golaghat', icon: '📚' },
            { name: 'Furkating HS School', location: 'Furkating, Golaghat', icon: '🏫' },
            { name: 'Sarupathar ME School', location: 'Sarupathar, Golaghat', icon: '📖' },
            { name: 'Numaligarh Public School', location: 'Numaligarh, Golaghat', icon: '🌟' },
            { name: 'Moranhat HS School', location: 'Moranhat, Golaghat', icon: '🎓' },
            { name: 'Khumtai English Academy', location: 'Khumtai, Golaghat', icon: '🏛️' }
        ]
    },
    'barpeta': {
        center: [26.32, 91.00], spread: 0.05,
        schools: [
            { name: 'Howly HS School', location: 'Howly, Barpeta', icon: '📚' },
            { name: 'Sorbhog Public School', location: 'Sorbhog, Barpeta', icon: '🏫' },
            { name: 'Sarthebari HS School', location: 'Sarthebari, Barpeta', icon: '📖' },
            { name: 'Mandia ME School', location: 'Mandia, Barpeta', icon: '🌟' },
            { name: 'Keotkuchi Public School', location: 'Keotkuchi, Barpeta', icon: '🎓' },
            { name: 'Bhella English Academy', location: 'Bhella, Barpeta', icon: '🏛️' },
            { name: 'Bahari HS School', location: 'Bahari, Barpeta', icon: '🎒' }
        ]
    },
    'bongaigaon': {
        center: [26.48, 90.56], spread: 0.05,
        schools: [
            { name: 'Abhayapuri HS School', location: 'Abhayapuri, Bongaigaon', icon: '📚' },
            { name: 'Manikpur Public School', location: 'Manikpur, Bongaigaon', icon: '🏫' },
            { name: 'Dhaligaon HS School', location: 'Dhaligaon, Bongaigaon', icon: '📖' },
            { name: 'Chapaguri ME School', location: 'Chapaguri, Bongaigaon', icon: '🌟' },
            { name: 'North Bongaigaon Public School', location: 'North Bongaigaon', icon: '🎓' },
            { name: 'Srijangram HS School', location: 'Srijangram, Bongaigaon', icon: '🏛️' },
            { name: 'Boitamari English School', location: 'Boitamari, Bongaigaon', icon: '🎒' }
        ]
    },
    'karimganj': {
        center: [24.86, 92.36], spread: 0.05,
        schools: [
            { name: 'Badarpur HS School', location: 'Badarpur, Karimganj', icon: '📚' },
            { name: 'Nilambazar Public School', location: 'Nilambazar, Karimganj', icon: '🏫' },
            { name: 'Patharkandi HS School', location: 'Patharkandi, Karimganj', icon: '📖' },
            { name: 'Ratabari ME School', location: 'Ratabari, Karimganj', icon: '🌟' },
            { name: 'Lowairpoa Public School', location: 'Lowairpoa, Karimganj', icon: '🎓' },
            { name: 'Kanisail English Academy', location: 'Kanisail, Karimganj', icon: '🏛️' },
            { name: 'Dullavcherra HS School', location: 'Dullavcherra, Karimganj', icon: '🎒' }
        ]
    },
    'hailakandi': {
        center: [24.68, 92.56], spread: 0.04,
        schools: [
            { name: 'Lala HS School', location: 'Lala, Hailakandi', icon: '📚' },
            { name: 'Algapur Public School', location: 'Algapur, Hailakandi', icon: '🏫' },
            { name: 'Katlicherra HS School', location: 'Katlicherra, Hailakandi', icon: '📖' },
            { name: 'Mohanpur ME School', location: 'Mohanpur, Hailakandi', icon: '🌟' },
            { name: 'South Hailakandi English School', location: 'South Hailakandi', icon: '🎓' },
            { name: 'Ramnathpur HS School', location: 'Ramnathpur, Hailakandi', icon: '🏛️' }
        ]
    },
    'kokrajhar': {
        center: [26.40, 90.27], spread: 0.06,
        schools: [
            { name: 'Gossaigaon HS School', location: 'Gossaigaon, Kokrajhar', icon: '📚' },
            { name: 'Kachugaon Public School', location: 'Kachugaon, Kokrajhar', icon: '🏫' },
            { name: 'Salakati HS School', location: 'Salakati, Kokrajhar', icon: '📖' },
            { name: 'Bashbari ME School', location: 'Bashbari, Kokrajhar', icon: '🌟' },
            { name: 'Titaguri Public School', location: 'Titaguri, Kokrajhar', icon: '🎓' },
            { name: 'Bhaoraguri English Academy', location: 'Bhaoraguri, Kokrajhar', icon: '🏛️' }
        ]
    },
    'dhemaji': {
        center: [27.48, 94.58], spread: 0.06,
        schools: [
            { name: 'Silapathar HS School', location: 'Silapathar, Dhemaji', icon: '📚' },
            { name: 'Gogamukh Public School', location: 'Gogamukh, Dhemaji', icon: '🏫' },
            { name: 'Jonai HS School', location: 'Jonai, Dhemaji', icon: '📖' },
            { name: 'Machkhowa ME School', location: 'Machkhowa, Dhemaji', icon: '🌟' },
            { name: 'Sissiborgaon Public School', location: 'Sissiborgaon, Dhemaji', icon: '🎓' },
            { name: 'Bordoloni English Academy', location: 'Bordoloni, Dhemaji', icon: '🏛️' }
        ]
    },
    'lakhimpur': {
        center: [27.24, 94.10], spread: 0.05,
        schools: [
            { name: 'Dhakuakhana HS School', location: 'Dhakuakhana, Lakhimpur', icon: '📚' },
            { name: 'Narayanpur Public School', location: 'Narayanpur, Lakhimpur', icon: '🏫' },
            { name: 'Laluk HS School', location: 'Laluk, Lakhimpur', icon: '📖' },
            { name: 'Bihpuria ME School', location: 'Bihpuria, Lakhimpur', icon: '🌟' },
            { name: 'Harmoti Public School', location: 'Harmoti, Lakhimpur', icon: '🎓' },
            { name: 'Bogeenadi English Academy', location: 'Bogeenadi, Lakhimpur', icon: '🏛️' }
        ]
    },
    'morigaon': {
        center: [26.25, 92.34], spread: 0.04,
        schools: [
            { name: 'Jagiroad HS School', location: 'Jagiroad, Morigaon', icon: '📚' },
            { name: 'Laharighat Public School', location: 'Laharighat, Morigaon', icon: '🏫' },
            { name: 'Mayong HS School', location: 'Mayong, Morigaon', icon: '📖' },
            { name: 'Bhurbandha ME School', location: 'Bhurbandha, Morigaon', icon: '🌟' },
            { name: 'Dharamtul Public School', location: 'Dharamtul, Morigaon', icon: '🎓' },
            { name: 'Moirabari English Academy', location: 'Moirabari, Morigaon', icon: '🏛️' }
        ]
    },
    'karbi-anglong': {
        center: [25.84, 93.43], spread: 0.06,
        schools: [
            { name: 'Bokajan HS School', location: 'Bokajan, Karbi Anglong', icon: '📚' },
            { name: 'Howraghat Public School', location: 'Howraghat, Karbi Anglong', icon: '🏫' },
            { name: 'Manja HS School', location: 'Manja, Karbi Anglong', icon: '📖' },
            { name: 'Rongmongwe ME School', location: 'Rongmongwe, Karbi Anglong', icon: '🌟' },
            { name: 'Longsokangthu Public School', location: 'Longsokangthu, KA', icon: '🎓' },
            { name: 'Dillai English Academy', location: 'Dillai, Karbi Anglong', icon: '🏛️' }
        ]
    },
    'dima-hasao': {
        center: [25.17, 93.01], spread: 0.06,
        schools: [
            { name: 'Maibang HS School', location: 'Maibang, Dima Hasao', icon: '📚' },
            { name: 'Umrangso Public School', location: 'Umrangso, Dima Hasao', icon: '🏫' },
            { name: 'Jatinga HS School', location: 'Jatinga, Dima Hasao', icon: '📖' },
            { name: 'Mahur ME School', location: 'Mahur, Dima Hasao', icon: '🌟' },
            { name: 'Lanka Public School', location: 'Lanka, Dima Hasao', icon: '🎓' },
            { name: 'New Haflong English Academy', location: 'New Haflong, DH', icon: '🏛️' }
        ]
    },
    'baksa': {
        center: [26.66, 91.26], spread: 0.05,
        schools: [
            { name: 'Goreswar HS School', location: 'Goreswar, Baksa', icon: '📚' },
            { name: 'Barama Public School', location: 'Barama, Baksa', icon: '🏫' },
            { name: 'Tamulpur HS School', location: 'Tamulpur, Baksa', icon: '📖' },
            { name: 'Salbari ME School', location: 'Salbari, Baksa', icon: '🌟' },
            { name: 'Nagrijuli Public School', location: 'Nagrijuli, Baksa', icon: '🎓' },
            { name: 'Dhamdhama English Academy', location: 'Dhamdhama, Baksa', icon: '🏛️' }
        ]
    },
    'chirang': {
        center: [26.58, 90.55], spread: 0.04,
        schools: [
            { name: 'Bijni HS School', location: 'Bijni, Chirang', icon: '📚' },
            { name: 'Bengtol Public School', location: 'Bengtol, Chirang', icon: '🏫' },
            { name: 'Sidli HS School', location: 'Sidli, Chirang', icon: '📖' },
            { name: 'Runikhata ME School', location: 'Runikhata, Chirang', icon: '🌟' },
            { name: 'Borobazar Public School', location: 'Borobazar, Chirang', icon: '🎓' },
            { name: 'Amguri English Academy', location: 'Amguri, Chirang', icon: '🏛️' }
        ]
    },
    'udalguri': {
        center: [26.75, 92.10], spread: 0.05,
        schools: [
            { name: 'Tangla HS School', location: 'Tangla, Udalguri', icon: '📚' },
            { name: 'Khoirabari Public School', location: 'Khoirabari, Udalguri', icon: '🏫' },
            { name: 'Rowta HS School', location: 'Rowta, Udalguri', icon: '📖' },
            { name: 'Dimakuchi ME School', location: 'Dimakuchi, Udalguri', icon: '🌟' },
            { name: 'Bhergaon Public School', location: 'Bhergaon, Udalguri', icon: '🎓' },
            { name: 'Harisinga English Academy', location: 'Harisinga, Udalguri', icon: '🏛️' }
        ]
    },
    'biswanath': {
        center: [26.73, 93.15], spread: 0.05,
        schools: [
            { name: 'Gahpur HS School', location: 'Gahpur, Biswanath', icon: '📚' },
            { name: 'Sootea Public School', location: 'Sootea, Biswanath', icon: '🏫' },
            { name: 'Behali HS School', location: 'Behali, Biswanath', icon: '📖' },
            { name: 'Gingia ME School', location: 'Gingia, Biswanath', icon: '🌟' },
            { name: 'Naduar Public School', location: 'Naduar, Biswanath', icon: '🎓' },
            { name: 'Baghmara English Academy', location: 'Baghmara, Biswanath', icon: '🏛️' }
        ]
    },
    'charaideo': {
        center: [27.03, 95.01], spread: 0.04,
        schools: [
            { name: 'Sapekhati HS School', location: 'Sapekhati, Charaideo', icon: '📚' },
            { name: 'Mahmara Public School', location: 'Mahmara, Charaideo', icon: '🏫' },
            { name: 'Lakuwa HS School', location: 'Lakuwa, Charaideo', icon: '📖' },
            { name: 'Moran ME School', location: 'Moran, Charaideo', icon: '🌟' },
            { name: 'Borhapjan Public School', location: 'Borhapjan, Charaideo', icon: '🎓' },
            { name: 'Abhaypur English Academy', location: 'Abhaypur, Charaideo', icon: '🏛️' }
        ]
    },
    'hojai': {
        center: [26.00, 92.86], spread: 0.04,
        schools: [
            { name: 'Lanka HS School', location: 'Lanka, Hojai', icon: '📚' },
            { name: 'Lumding Public School', location: 'Lumding, Hojai', icon: '🏫' },
            { name: 'Doboka HS School', location: 'Doboka, Hojai', icon: '📖' },
            { name: 'Jugijan ME School', location: 'Jugijan, Hojai', icon: '🌟' },
            { name: 'Udali Public School', location: 'Udali, Hojai', icon: '🎓' },
            { name: 'Kaki English Academy', location: 'Kaki, Hojai', icon: '🏛️' }
        ]
    },
    'majuli': {
        center: [26.95, 94.17], spread: 0.03,
        schools: [
            { name: 'Kamalabari HS School', location: 'Kamalabari, Majuli', icon: '📚' },
            { name: 'Auniati Satra School', location: 'Auniati, Majuli', icon: '🏫' },
            { name: 'Dakhinpat HS School', location: 'Dakhinpat, Majuli', icon: '📖' },
            { name: 'Jengraimukh ME School', location: 'Jengraimukh, Majuli', icon: '🌟' },
            { name: 'Salmora Public School', location: 'Salmora, Majuli', icon: '🎓' },
            { name: 'Benganaati English Academy', location: 'Benganaati, Majuli', icon: '🏛️' }
        ]
    },
    'west-karbi-anglong': {
        center: [25.97, 93.06], spread: 0.04,
        schools: [
            { name: 'Baithalangso HS School', location: 'Baithalangso, WKA', icon: '📚' },
            { name: 'Donkamokam Public School', location: 'Donkamokam, WKA', icon: '🏫' },
            { name: 'Rongkhang HS School', location: 'Rongkhang, WKA', icon: '📖' },
            { name: 'Langsomepi ME School', location: 'Langsomepi, WKA', icon: '🌟' },
            { name: 'Barlangfer Public School', location: 'Barlangfer, WKA', icon: '🎓' },
            { name: 'Amri English Academy', location: 'Amri, WKA', icon: '🏛️' }
        ]
    },
    'south-salmara': {
        center: [25.55, 89.86], spread: 0.03,
        schools: [
            { name: 'Mankachar HS School', location: 'Mankachar, S. Salmara', icon: '📚' },
            { name: 'Fekamari Public School', location: 'Fekamari, S. Salmara', icon: '🏫' },
            { name: 'Bhawanipur HS School', location: 'Bhawanipur, S. Salmara', icon: '📖' },
            { name: 'Dakshin Salmara ME School', location: 'Dakshin Salmara', icon: '🌟' },
            { name: 'Chhota Jaleswar Public School', location: 'Chhota Jaleswar', icon: '🎓' },
            { name: 'Kacharihat English Academy', location: 'Kacharihat, S. Salmara', icon: '🏛️' }
        ]
    },
    'bajali': {
        center: [26.49, 91.02], spread: 0.04,
        schools: [
            { name: 'Sarukshetri HS School', location: 'Sarukshetri, Bajali', icon: '📚' },
            { name: 'Bhawanipur Public School', location: 'Bhawanipur, Bajali', icon: '🏫' },
            { name: 'Pakabetbari HS School', location: 'Pakabetbari, Bajali', icon: '📖' },
            { name: 'Baganpara ME School', location: 'Baganpara, Bajali', icon: '🌟' },
            { name: 'Kayakuchi Public School', location: 'Kayakuchi, Bajali', icon: '🎓' },
            { name: 'Dihira English Academy', location: 'Dihira, Bajali', icon: '🏛️' }
        ]
    },
    'tamulpur': {
        center: [26.62, 91.03], spread: 0.04,
        schools: [
            { name: 'Kumarikata HS School', location: 'Kumarikata, Tamulpur', icon: '📚' },
            { name: 'Nikashi Public School', location: 'Nikashi, Tamulpur', icon: '🏫' },
            { name: 'Thamna HS School', location: 'Thamna, Tamulpur', icon: '📖' },
            { name: 'Subankhata ME School', location: 'Subankhata, Tamulpur', icon: '🌟' },
            { name: 'Barnagar Public School', location: 'Barnagar, Tamulpur', icon: '🎓' },
            { name: 'Baganpara English Academy', location: 'Baganpara, Tamulpur', icon: '🏛️' }
        ]
    }
};

// Nearby place names for generating bus route stops
const ROUTE_PLACES = [
    'Chariali', 'Tiniali', 'Bazar', 'Chowk', 'Station', 'Court', 'College Rd',
    'Hospital Rd', 'Temple Rd', 'Mission Rd', 'NH Crossing', 'Main Rd'
];

function generateSchoolId(districtId, index) {
    return `school-gen-${districtId}-${index}`;
}

function generateBusStops(schoolCoords, center, spread, schoolName) {
    const numStops = 4 + Math.floor(Math.random() * 3); // 4-6 stops
    const stops = [];
    const startLat = center[0] + (Math.random() - 0.5) * spread * 2;
    const startLng = center[1] + (Math.random() - 0.5) * spread * 2;
    
    for (let i = 0; i < numStops - 1; i++) {
        const t = i / (numStops - 1);
        const lat = startLat + (schoolCoords[0] - startLat) * t;
        const lng = startLng + (schoolCoords[1] - startLng) * t;
        const jitterLat = (Math.random() - 0.5) * 0.005;
        const jitterLng = (Math.random() - 0.5) * 0.005;
        const hour = 6 + Math.floor((50 + i * 10) / 60);
        const min = (50 + i * 10) % 60;
        const suffix = ROUTE_PLACES[Math.floor(Math.random() * ROUTE_PLACES.length)];
        stops.push({
            name: `Stop ${i + 1} ${suffix}`,
            coords: [parseFloat((lat + jitterLat).toFixed(4)), parseFloat((lng + jitterLng).toFixed(4))],
            time: `${hour}:${min.toString().padStart(2, '0')} AM`
        });
    }
    // Last stop is the school
    stops.push({
        name: `${schoolName.split(' ').slice(0, 2).join(' ')} Gate`,
        coords: schoolCoords,
        time: '7:35 AM'
    });
    return stops;
}

function generateExtraSchools() {
    const extraSchools = [];
    const districtUpdates = {};

    for (const [districtId, template] of Object.entries(SCHOOL_TEMPLATES)) {
        const newSchoolIds = [];
        template.schools.forEach((schoolTpl, idx) => {
            const id = generateSchoolId(districtId, idx);
            const coordLat = template.center[0] + (Math.random() - 0.5) * template.spread;
            const coordLng = template.center[1] + (Math.random() - 0.5) * template.spread;
            const coords = [parseFloat(coordLat.toFixed(4)), parseFloat(coordLng.toFixed(4))];

            const busId = `bus-gen-${districtId}-${idx}`;
            const busNumber = `${districtId.substring(0, 3).toUpperCase()}G-${(idx + 1).toString().padStart(2, '0')}`;
            const stops = generateBusStops(coords, template.center, template.spread, schoolTpl.name);

            extraSchools.push({
                id: id,
                name: schoolTpl.name,
                location: schoolTpl.location,
                district: districtId,
                icon: schoolTpl.icon,
                coords: coords,
                buses: [{
                    id: busId,
                    number: busNumber,
                    name: `Bus 01 - ${schoolTpl.location.split(',')[0]} Route`,
                    route: `${stops[0].name} → ${stops[stops.length - 1].name}`,
                    stops: stops
                }]
            });

            newSchoolIds.push(id);
        });
        districtUpdates[districtId] = newSchoolIds;
    }

    return { extraSchools, districtUpdates };
}

// Generate and inject schools on load
(function injectExtraSchools() {
    const { extraSchools, districtUpdates } = generateExtraSchools();
    
    // Add extra schools to SCHOOLS_DATA
    SCHOOLS_DATA.push(...extraSchools);

    // Update DISTRICTS_DATA to include new school IDs
    DISTRICTS_DATA.forEach(district => {
        if (districtUpdates[district.id]) {
            district.schoolIds.push(...districtUpdates[district.id]);
        }
    });

    console.log(`✅ Injected ${extraSchools.length} additional schools across ${Object.keys(districtUpdates).length} districts.`);
})();
