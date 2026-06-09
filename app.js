///////////////////////////////////////////////////////////////////////////////////////////////////////
const $ = document.querySelector.bind(document);
const $$ = document.querySelectorAll.bind(document);

const songName = $(".song__name");
const singerName = $(".song__singer");
const cdImg = $(".cd__img");
const audio = $("#audio");
const playlist = $(".playlist__container");
const playlistList = $(".playlist__list");
const progressBar = $(".progress-bar");
const progressValue = $(".progress-bar__value");
const btnPlay = $(".btn__play");
const btnPrev = $(".btn__prev");
const btnNext = $(".btn__next");
const btnRandom = $(".btn__shuffle");
const btnRepeat = $(".btn__repeat");
const btnList = $(".list-icon");
const btnClose = $(".playlist__icon-close");
const songCurrentTime = $(".progress-time__current");
const songDuration = $(".progress-time__duration");
const volumeBar = $(".volume-bar");
const volumeValue = $(".volume-bar__value");
const volumeBtn = $(".volume");
const volumeHigh = $(".volume--high");
const volumeLow = $(".volume--low");
const volumeMute = $(".volume--mute");

const songPlayedList = new Set();

const app = {
    currentIndex: 0,
    currentVolume: 0.5,
    isPlaying: false,
    isRandom: false,
    isRepeat: false,
    isRepeat1: false,
    isMute: false,
    isHoldProgressBar: false,
    isHoldVolumeBar: false,

    songs: [
        {
            name: "tâm (orchestra version)",
            singer: "mer",
            path: "./assets/music/mer - tâm (orchestra version).mp3",
            image: "./assets/img/tam-v2.jpg",
        }, 
        {
            name: "Tâm",
            singer: "Mer",
            path: "./assets/music/tâm.mp3",
            image: "./assets/img/tam.jpg",
        },
        {
            name: "Somewhere",
            singer: "Groovyroom (Feat. Suran, pH-1)",
            path: "./assets/music/GroovyRoom (그루비룸) - 어디쯤에(Somewhere) (Feat. Suran, pH-1)(Color Coded Han-Rom-Eng Lyrics).mp3",
            image: "./assets/img/somewhere.jpg",
        },
        {
            name: "Chiếc Ghế Trống",
            singer: "Mer",
            path: "./assets/music/Mer - Chiếc Ghế Trống (A song in support of UNICEF).mp3",
            image: "./assets/img/chiecghetrong.jpg",
        },
        {
            name: "Lần cuối (Cover)",
            singer: "Gia Nghi",
            path: "./assets/music/Lần cuối - Gia Nghi.mp3",
            image: "./assets/img/gianghi.jpg",
        },
        {
            name: "Nụ hôn Bisou",
            singer: "Mike",
            path: "./assets/music/Mike - Nụ hôn Bisou (Official Lyric Video).mp3",
            image: "./assets/img/nuhonbisou.jpg",
        },
        {
            name: "Until I Found You",
            singer: "Stephen Sanchez (ft Em Beihold)",
            path: "./assets/music/Until I Found You (Juliet to your Romeo) - Stephen Sanchez ft. Em Beihold.mp3",
            image: "./assets/img/untilifoundyou.jpg",
        },
        {
            name: "Đủ trải sẽ thấm",
            singer: "Mikelodic x Chiennhatlang",
            path: "./assets/music/Đủ trải sẽ thấm - Mikelodic x Chiennhatlang.mp3",
            image: "./assets/img/tune04.jpg",
        },
        {
            name: "Nandemonaiya - なんでもないや",
            singer: "Mone Kamshiraishi",
            path: "./assets/music/Nandemonaiya-なんでもないや - Mone Kamshiraishi (OST Acoustic Live).mp3",
            image: "./assets/img/Kamishiraishi_Mone.jpg",
        },
        {
            name: "Lần Cuối (đi bên em xót xa người ơi)",
            singer: "Ngọt",
            path: "./assets/music/Ngọt - LẦN CUỐI (đi bên em xót xa người ơi).mp3",
            image: "./assets/img/lancuoi.jpg",
        },
        {
            name: "Stay With Me",
            singer: "Miki Matsubara",
            path: "./assets/music/Miki Matsubara - Stay With Me HD (Club Mix).mp3",
            image: "./assets/img/staywithme.jpg",
        },
        {
            name: "Cung đường lẻ loi",
            singer: "Mikelodic",
            path: "./assets/music/Cung đường lẻ loi (Official Visual).mp3",
            image: "./assets/img/mike.jpg",
        },
        {
            name: "Traveler",
            singer: "숀 (SHAUN)",
            path: "./assets/music/숀 (SHAUN) - Traveler [Official MV].mp3",
            image: "./assets/img/traveler.jpg",
        },
        {
            name: "Thiếu Niên K",
            singer: "Mike (prod. by Huynh Joy)",
            path: "./assets/music/Thiếu Niên K - Mike (prod. by Huynh Joy).mp3",
            image: "./assets/img/thieunienk.jpg",
        },
        {
            name: "Lemon",
            singer: "Kenshi Yonezu",
            path: "./assets/music/米津玄師 - Lemon Kenshi Yonezu.mp3",
            image: "./assets/img/lemon.jpg",
        },
        {
            name: "Khúc Ca Vàng",
            singer: "Mikelodic",
            path: "./assets/music/Khúc Ca Vàng (feat. Mikelodic).mp3",
            image: "./assets/img/khuccavang.jpg",
        },
        {
            name: "Out of Time",
            singer: "The Weekend",
            path: "./assets/music/The Weekend - Out of Time.mp3",
            image: "./assets/img/outoftime.jpg",
        },
        {
            name: "Ly",
            singer: "Mike",
            path: "./assets/music/Ly - Mike.mp3",
            image: "./assets/img/ly.png",
        },
        {
            name: "Shinunoga E-Wa",
            singer: "Fujii Kaze",
            path: "./assets/music/Fujii Kaze - Shinunoga E-Wa.mp3",
            image: "./assets/img/Shinunoga E-Wa.jpg",
        },
        {
            name: "Waiting For Love",
            singer: "Avicii",
            path: "./assets/music/Avicii - Waiting For Love.mp3",
            image: "./assets/img/waitingforlove.jpg",
        },
        {
            name: "Thanh Bần",
            singer: "Mike",
            path: "./assets/music/Mike - Thanh Bần.mp3",
            image: "./assets/img/thanhban.jpg",
        },
        {
            name: "Lần cuối",
            singer: "Hoaprox x Dex Rework feat. Dang Minh",
            path: "./assets/music/Lần cuối (Hoaprox x Dex Rework) feat. Dang Minh (Official AI Music Video).mp3",
            image: "./assets/img/lancuoihoaprox.jpg",
        },
        {
            name: "Nơi Ta Sống",
            singer: "Long Nón Lá x Mikelodic",
            path: "./assets/music/Nơi Ta Sống (feat. Long Nón Lá, Mikelodic).mp3",
            image: "./assets/img/noitasong.jpg",
        },
        {
            name: "Lời Nhắn",
            singer: "QUYẾCH (ft. SANGPUY - ERI LIAO - NHƯ KHUÊ)",
            path: "./assets/music/QUYẾCH (ft. SANGPUY - ERI LIAO - NHƯ KHUÊ) - LỜI NHẮN.mp3",
            image: "./assets/img/loinhan.jpg",
        },
        {
            name: "Thanh Âm Da Vàng",
            singer: "Mike",
            path: "./assets/music/THANH ÂM DA VÀNG.mp3",
            image: "./assets/img/thanhamdavang.jpg",
        },
        {
            name: "Thanh Âm Miền Núi",
            singer: "Double2T",
            path: "./assets/music/Thanh Âm Miền Núi - Double2T - Team B Ray - Rap Việt 2023.mp3",
            image: "./assets/img/d2t.jpg",
        },
        {
            name: "For A Better Day",
            singer: "Avicii",
            path: "./assets/music/Avicii - For A Better Day.mp3",
            image: "./assets/img/forthebetterday.jpg",
        },
        {
            name: "Bạn thỏ tivi nhỏ",
            singer: "Ngọt",
            path: "./assets/music/Bạn thỏ tivi nhỏ.mp3",
            image: "./assets/img/banthotivinho.jpg",
        },
        {
            name: "Without You",
            singer: "Avicii ft. Sandro Cavazza",
            path: "./assets/music/Avicii - Without You Audio ft. Sandro Cavazza.mp3",
            image: "./assets/img/withoutyou.jpg",
        },
        {
            name: "Bầu Trời Mới",
            singer: "Da LAB ft. Minh Tốc & Lam",
            path: "./assets/music/Bầu Trời Mới - Da LAB ft. Minh Tốc & Lam (Official MV).mp3",
            image: "./assets/img/bautroimoi.jpg",
        },
        {
            name: "Blue Moon",
            singer: "Prod. GroovyRoom",
            path: "./assets/music/BLUE MOON (Prod. GroovyRoom) (BLUE MOON (PROD. GROOVYROOM)).mp3",
            image: "./assets/img/bluemoon.jpg",
        },
        {
            name: "Bước Qua Mùa Cô Đơn",
            singer: "Vũ",
            path: "./assets/music/BƯỚC QUA MÙA CÔ ĐƠN - Vũ. (Official MV).mp3",
            image: "./assets/img/buocquamuacodon.jpg",
        },
        {
            name: "Chuyện Đôi Ta",
            singer: "Emcee L (Da LAB) ft Muộii",
            path: "./assets/music/Chuyện Đôi Ta - Emcee L (Da LAB) ft Muộii (Official MV).mp3",
            image: "./assets/img/chuyendoita.jpg",
        },
        {
            name: "Rather Be",
            singer: "Clean Bandit ft. Jess Glynne",
            path: "./assets/music/Clean Bandit - Rather Be ft. Jess Glynne [Official Video].mp3",
            image: "./assets/img/ratherbe.jpg",
        },
        {
            name: "Đi Theo Bóng Mặt Trời",
            singer: "Đen ft. Tăng Ngân Hà, Maius Philharmonic",
            path: "./assets/music/Đen - Đi Theo Bóng Mặt Trời ft. Tăng Ngân Hà, Maius Philharmonic.mp3",
            image: "./assets/img/ditheobongmattroi.jpg",
        },
        {
            name: "Đôi bờ",
            singer: "KraziNoyze ft. BlakRay, DSK",
            path: "./assets/music/Đôi bờ - KraziNoyze ft. BlakRay, DSK [Lyric Video].mp3",
            image: "./assets/img/doibo.jpg",
        },
        {
            name: "Nấu ăn cho em",
            singer: "Đen ft. PiaLinh",
            path: "./assets/music/Đen - Nấu ăn cho em ft. PiaLinh (M-V).mp3",
            image: "./assets/img/nauanchoem.jpg",
        },
        {
            name: "À Lôi",
            singer: "Double2T x Masew",
            path: "./assets/music/Double2T x Masew - À Lôi.mp3",
            image: "./assets/img/aloi.jpg",
        },
        {
            name: "Du Ca Khúc",
            singer: "Mer ft. Lazii",
            path: "./assets/music/DU CA KHÚC- - MER FT. LAZII.mp3",
            image: "./assets/img/ducakhuc.jpg",
        },
        {
            name: "Đừng Làm Trái Tim Anh Đau (remake)",
            singer: "Obito",
            path: "./assets/music/Đừng Làm Trái Tim Anh Đau - Obito (remake).mp3",
            image: "./assets/img/dunglamtraitimanhdau.jpg",
        },
        {
            name: "Em Đừng Khóc",
            singer: "Chillies",
            path: "./assets/music/Em Đừng Khóc - Chillies (Official Music Video).mp3",
            image: "./assets/img/emdungkhoc.jpg",
        },
        {
            name: "Em Không Đi Đâu",
            singer: "QNT (feat. Giang)",
            path: "./assets/music/Em Không Đi Đâu (feat. Giang).mp3",
            image: "./assets/img/emkhongdidau.jpg",
        },
        {
            name: "Michi Teyu Ku (Overflowing)",
            singer: "Fujii Kaze",
            path: "./assets/music/Fujii Kaze - Michi Teyu Ku (Overflowing) - Official Video.mp3",
            image: "./assets/img/michiteyuku.jpg",
        },
        {
            name: "Hẹn em mai sau gặp lại",
            singer: "Emcee L ft. Lamoon",
            path: "./assets/music/Hẹn em mai sau gặp lại - Emcee L ft. Lamoon (Official MV).mp3",
            image: "./assets/img/henemmaisaugaplai.jpg",
        },
        {
            name: "Hoa Hồng",
            singer: "Hà Anh Tuấn",
            path: "./assets/music/HOA HỒNG - Hà Anh Tuấn.mp3",
            image: "./assets/img/hoahong.jpg",
        },
        {
            name: "Huyền Vi",
            singer: "Masew",
            path: "./assets/music/HUYỀN VI - MASEW - OFFICIAL MUSIC VIDEO.mp3",
            image: "./assets/img/huyenvi.jpg",
        },
        {
            name: "Du Miên",
            singer: "Mer",
            path: "./assets/music/MER - DU MIÊN - OFFICIAL MUSIC VIDEO.mp3",
            image: "./assets/img/dumien.jpg",
        },
        {
            name: "Ước hẹn thiện duyên",
            singer: "Mer",
            path: "./assets/music/Mer - ƯỚC HẸN THIỆN DUYÊN (Khoá tu mùa hè chùa Hội Đức).mp3",
            image: "./assets/img/uocnguyenthienduyen.jpg",
        },
        {
            name: "Nếu Những Tiếc Nuối",
            singer: "Vũ",
            path: "./assets/music/Nếu Những Tiếc Nuối - Vũ.mp3",
            image: "./assets/img/neunhungtiecnuoi.jpg",
        },
        {
            name: "Chuyện Dở Dang",
            singer: "Ngọt",
            path: "./assets/music/Ngọt - 01 Chuyen Do Dang.mp3",
            image: "./assets/img/suyt.jpg",
        },
        {
            name: "Chuyển Kênh",
            singer: "Ngọt",
            path: "./assets/music/Ngọt - CHUYỂN KÊNH (sản phẩm này không phải là thuốc).mp3",
            image: "./assets/img/chuyenkenh.jpg",
        },
        {
            name: "Thấy Chưa",
            singer: "Ngọt",
            path: "./assets/music/Ngọt - Thấy Chưa.mp3",
            image: "./assets/img/thaychua.jpg",
        },
        {
            name: "Cho Tôi Lang Thang",
            singer: "Ngọt ft. Đen",
            path: "./assets/music/Ngọt vc. Đen - Cho Tôi Lang Thang.mp3",
            image: "./assets/img/chotoilangthang.jpg",
        },
        {
            name: "NGƯỜI BÌNH THƯỜNG",
            singer: "VŨ CÁT TƯỜNG",
            path: "./assets/music/NGƯỜI BÌNH THƯỜNG - VŨ CÁT TƯỜNG - OFFICIAL VISUALIZER.mp3",
            image: "./assets/img/nguoibinhthuong.jpg",
        },
        {
            name: "Chết đi cho rồi",
            singer: "Nguyễn Hồng Giang (feat Cam & Quỳnh)",
            path: "./assets/music/Nguyễn Hồng Giang - Chết đi cho rồi ( feat Cam & Quỳnh ).mp3",
            image: "./assets/img/chetdichoroi.jpg",
        },
        {
            name: "NHỮNG LỜI HỨA BỎ QUÊN",
            singer: "VŨ. x DEAR JANE",
            path: "./assets/music/NHỮNG LỜI HỨA BỎ QUÊN - VŨ. x DEAR JANE.mp3",
            image: "./assets/img/nhungloihuaboquen.jpg",
        },
        {
            name: "Hay Là",
            singer: "Ngọt",
            path: "./assets/music/Ngọt - 03 Hay La.mp3",
            image: "./assets/img/suyt.jpg",
        },
        {
            name: "Vui Vẻ",
            singer: "Oát x Astronormous",
            path: "./assets/music/Oát x Astronormous - Vui Vẻ.mp3",
            image: "./assets/img/vuive.png",
        },
        {
            name: "Tell The Kids I Love Them",
            singer: "Obito ft. SHIKI",
            path: "./assets/music/Obito - Tell The Kids I Love Them ft. SHIKI.mp3",
            image: "./assets/img/obito.jpg",
        },
        {
            name: "Phép Màu",
            singer: "Mounter x MAYDAYs, Minh Tốc",
            path: "./assets/music/Phép Màu.mp3",
            image: "./assets/img/phepmau.jpg",
        },
        {
            name: "Quen Lắm",
            singer: "Ngọt",
            path: "./assets/music/Quen Lắm.mp3",
            image: "./assets/img/suyt2.jpg",
        },
        {
            name: "QUERRY",
            singer: "QNT x TRUNG TRẦN ft RPT MCK (Prod. By RASTZ)",
            path: "./assets/music/QUERRY - QNT x TRUNG TRẦN ft RPT MCK (Prod. By RASTZ) - OFFICIAL MV.mp3",
            image: "./assets/img/querry.jpg",
        },
        {
            name: "Mơ Làm Ma",
            singer: "Ngọt (ft. Thỏ Trauma)",
            path: "./assets/music/Ngọt - 02 Mo Lam Ma (ft. Thỏ Trauma).mp3",
            image: "./assets/img/suyt.jpg",
        },
        {
            name: "Rather Be - Without Me [Mashup]",
            singer: "Eminem ft. Clean Bandit",
            path: "./assets/music/Rather Be - Without Me [Mashup] - Eminem ft. Clean Bandit.mp3",
            image: "./assets/img/ratherbexwithoutme.jpg",
        },
        {
            name: "These Days",
            singer: "Rudimental (feat. Jess Glynne, Macklemore & Dan Caplen)",
            path: "./assets/music/Rudimental - These Days (feat. Jess Glynne, Macklemore & Dan Caplen) [Official Video].mp3",
            image: "./assets/img/thesedays.jpg",
        },
        {
            name: "SAY EM",
            singer: "QNT ft. REFUND BAND",
            path: "./assets/music/SAY EM - QNT ft. REFUND BAND - Official Music Video.mp3",
            image: "./assets/img/sayem.jpg",
        },
        {
            name: "Hướng Dương",
            singer: "Thắng",
            path: "./assets/music/Thắng - Hướng Dương [Official Audio].mp3",
            image: "./assets/img/huongduong.jpg",
        },
        {
            name: "thap drill tu do",
            singer: "nghiem tong prod. gaz",
            path: "./assets/music/thap drill tu do - nghiem tong prod. gaz.mp3",
            image: "./assets/img/thapdrilltudo.jpg",
        },
        {
            name: "Soạn",
            singer: "The Cassette",
            path: "./assets/music/The Cassette - Soan (Official Lyric Video).mp3",
            image: "./assets/img/soan.jpg",
        },
        {
            name: "Treo (2-00 AM)",
            singer: "The Cassette",
            path: "./assets/music/The Cassette - Treo (2-00 AM) (Official Lyric Video).mp3",
            image: "./assets/img/treo.jpg",
        },
        {
            name: "Nhớ Một Người",
            singer: "THE SHEEP",
            path: "./assets/music/THE SHEEP - Nhớ Một Người - ORIGINAL.mp3",
            image: "./assets/img/nhomotnguoi.jpg",
        },
        {
            name: "Tình Thật Tình Mơ",
            singer: "Mer",
            path: "./assets/music/Tình Thật Tình Mơ - Mer - Official Audio.mp3",
            image: "./assets/img/tinhthattinhmo.jpg",
        },
        {
            name: "LONELY LOVE",
            singer: "Trang Hàn x TDK x Hoàng Thống",
            path: "./assets/music/Trang Hàn x TDK x Hoàng Thống - LONELY LOVE.mp3",
            image: "./assets/img/lonelylove.jpg",
        },
        {
            name: "Trước Khi Em Tồn Tại",
            singer: "Thắng",
            path: "./assets/music/Trước Khi Em Tồn Tại - Thắng.mp3",
            image: "./assets/img/caidautien.jpg",
        },
        {
            name: "SÀI GÒN TÔI MƯA",
            singer: "TUYÊN (ft. MC GOKU)",
            path: "./assets/music/TUYÊN - SÀI GÒN TÔI MƯA (ft. MC GOKU) .mp3",
            image: "./assets/img/tuyen.jpg",
        },
        {
            name: "VIETNAM - My Home",
            singer: "Masew, MyoMouse, Nguyen Loi",
            path: "./assets/music/VIETNAM - My Home - Masew, MyoMouse, Nguyen Loi.mp3",
            image: "./assets/img/vietnammyhome.jpg",
        },
        {
            name: "Wind",
            singer: "Akeboshi",
            path: "./assets/music/Wind - Akeboshi.mp3",
            image: "./assets/img/wind.jpg",
        },
        {
            name: "Flyday Chinatown",
            singer: "Yasuha",
            path: "./assets/music/Yasuha - Flyday Chinatown.mp3",
            image: "./assets/img/flydaychinatown.jpg",
        },
        {
            name: "노래(THE SONG)",
            singer: "Zion.T",
            path: "./assets/music/Zion.T - 노래(THE SONG) M-V.mp3",
            image: "./assets/img/thesong.jpg",
        },
        {
            name: "주지마",
            singer: "로꼬 (Loco), 화사 (마마무)",
            path: "./assets/music/로꼬 (Loco), 화사 (마마무) - 주지마.mp3",
            image: "./assets/img/주지마.jpg",
        },
        {
            name: "밤양갱",
            singer: "비비 (BIBI)",
            path: "./assets/music/비비 - 밤양갱 - [TEXTED] BIBI - 가사.mp3",
            image: "./assets/img/bibi.jpg",
        },
        {
            name: "어디쯤에 (Somewhere) (instrumental)",
            singer: "Groovyroom",
            path: "./assets/music/어디쯤에 (Somewhere) (inst.).mp3",
            image: "./assets/img/somewhere.jpg",
        },
        {
            name: "群青",
            singer: "YOASOBI",
            path: "./assets/music/YOASOBI - 群青 - THE FIRST TAKE.mp3",
            image: "./assets/img/群青.jpg",
        },
        {
            name: "AI MỚI LÀ KẺ XẤU XA",
            singer: "MCK",
            path: "./assets/music/RPT MCK - AI MỚI LÀ KẺ XẤU XA - OFFICIAL MUSIC VIDEO.mp3",
            image: "./assets/img/aimoilakexauxa.jpg",
        },
        {
            name: "그 해 우리는(Our Beloved Summer)",
            singer: "10CM - 서랍",
            path: "./assets/music/10CM - 서랍 - 그 해 우리는(Our Beloved Summer).mp3",
            image: "./assets/img/그 해 우리는(Our Beloved Summer).jpg",
        },
        {
            name: "IF YOU",
            singer: "BIGBANG",
            path: "./assets/music/BIGBANG - TOUR REPORT 'IF YOU'.mp3",
            image: "./assets/img/ifyou.jpg",
        },
        {
            name: "Đánh Mất Em (丢了你)",
            singer: "Tỉnh Lung (井胧)",
            path: "./assets/music/Đánh Mất Em - Tỉnh Lung - 丢了你 - 井胧.mp3",
            image: "./assets/img/danhmatem.jpg",
        },
        {
            name: "Đáp Án (答案)",
            singer: "Phương Vũ Kiệt (方宇杰)",
            path: "./assets/music/Đáp Án - Phương Vũ Kiệt - 答案 - 方宇杰.mp3",
            image: "./assets/img/dapan.jpg",
        },
        {
            name: "Đem cô độc coi như bữa tối",
            singer: "Tỉnh Lung (井胧)",
            path: "./assets/music/Đem cô độc coi như bữa tối - Tỉnh Lung.mp3",
            image: "./assets/img/tinhlung.jpg",
        },
        {
            name: "Đợi em tan học (等你下課)",
            singer: "Jay Chou & Dương Thụy Đại (周杰倫 & 楊瑞代)",
            path: "./assets/music/Đợi em tan học - Jay Chou & Dương Thụy Đại - 等你下課 - 周杰倫 & 楊瑞代.mp3",
            image: "./assets/img/doiemtanhoc.jpg",
        },
        {
            name: "무제(無題) (Untitled, 2014)",
            singer: "G-DRAGON",
            path: "./assets/music/G-DRAGON - '무제(無題) (Untitled, 2014)'.mp3",
            image: "./assets/img/untitled.jpg",
        },
        {
            name: "안녕히 (Adios)",
            singer: "Hoody (후디) - (Feat. GRAY)",
            path: "./assets/music/Hoody (후디) - '안녕히 (Adios) (Feat. GRAY)'.mp3",
            image: "./assets/img/adios.jpg",
        },
        {
            name: "No Make Up(노메이크업)",
            singer: "Zion.T(자이언티)",
            path: "./assets/music/Zion.T(자이언티) _ No Make Up(노메이크업).mp3",
            image: "./assets/img/nomakeup.jpg",
        },
        {
            name: "Ly Nhân Sầu",
            singer: "Lý Viên Kiệt",
            path: "./assets/music/Ly Nhân Sầu - Lý Viên Kiệt.mp3",
            image: "./assets/img/lynhansau.jpg",
        },
        {
            name: "Sứ Thanh Hoa",
            singer: "Châu Kiệt Luân",
            path: "./assets/music/Sứ Thanh Hoa - Châu Kiệt Luân.mp3",
            image: "./assets/img/suthanhhoa.jpg",
        },
        {
            name: "Thiên lý chi ngoại (Far away)",
            singer: "Châu Kiệt Luân ft. Phí Ngọc Thanh",
            path: "./assets/music/Thiên lý chi ngoại (Far away) - Châu Kiệt Luân ft. Phí Ngọc Thanh.mp3",
            image: "./assets/img/thienlychingoai.jpg",
        },
        {
            name: "Tô Mạc Già",
            singer: "Trương Hiểu Đường",
            path: "./assets/music/Tô Mạc Già - Trương Hiểu Đường.mp3",
            image: "./assets/img/tomacgia.jpg",
        },
        {
            name: "Glorious",
            singer: "Macklemore (feat. Skylar Grey)",
            path: "./assets/music/Glorious (feat. Skylar Grey).mp3",
            image: "./assets/img/glorious.jpg",
        },
        {
            name: "Stitches",
            singer: "Shawn Mendes",
            path: "./assets/music/Shawn Mendes - Stitches (Official Music Video).mp3",
            image: "./assets/img/stitches.jpg",
        },
        {
            name: "Treat You Better",
            singer: "Shawn Mendes",
            path: "./assets/music/Shawn Mendes - Treat You Better.mp3",
            image: "./assets/img/treatyoubetter.png",
        },
        {
            name: "Mama Said",
            singer: "Lukas Graham",
            path: "./assets/music/Lukas Graham - Mama Said [Official Music Video].mp3",
            image: "./assets/img/mamasaid.jpg",
        },
        {
            name: "7 Years",
            singer: "Lukas Graham",
            path: "./assets/music/Lukas Graham - 7 Years [Official Music Video].mp3",
            image: "./assets/img/7years.jpg",
        },
        {
            name: "These Days (Cover)",
            singer: "Bars and Melody",
            path: "./assets/music/Rudimental Feat Jess Glynne, Macklemore & Dan Caplen - These Days -- Bars and Melody COVER.mp3",
            image: "./assets/img/barandmelody.jpg",
        },
        {
            name: "Ngày tàn",
            singer: "DSK",
            path: "./assets/music/DSK - NGÀY TÀN ( LIVE AT KONG 13-11-2017 ).mp3",
            image: "./assets/img/ngaytan.jpg",
        },
        {
            name: "Hà Nội Của Bố",
            singer: "Tamka PKL",
            path: "./assets/music/Hà Nội Của Bố - Tamka PKL (Official Audio).mp3",
            image: "./assets/img/hanoicuabo.jpg",
        },
        {
            name: "Lớn rồi",
            singer: "DSK",
            path: "./assets/music/Lớn rồi - DSK [VRG].mp3",
            image: "./assets/img/lonroi.jpg",
        },
        {
            name: "Happy For You",
            singer: "Lukas Graham (feat. Vũ.)",
            path: "./assets/music/Lukas Graham - Happy For You (feat. Vũ.) Performance Video.mp3",
            image: "./assets/img/happyforyou.jpg",
        },
        {
            name: "Some Love",
            singer: "DSK",
            path: "./assets/music/Some Love - DSK [Lyrics].mp3",
            image: "./assets/img/somelove.jpg",
        },
        {
            name: "Closer",
            singer: "The Chainsmokers",
            path: "./assets/music/The Chainsmokers - Closer (Lyric) ft. Halsey.mp3",
            image: "./assets/img/closer.png",
        },
        {
            name: "Friend Of Mine",
            singer: "Avicii ft. Vargas & Lagola",
            path: "./assets/music/Avicii - Friend Of Mine Audio ft. Vargas & Lagola.mp3",
            image: "./assets/img/friendofmine.jpg",
        },
        {
            name: "Lonely Together",
            singer: "Avicii ft. Rita Ora",
            path: "./assets/music/Avicii - Lonely Together Audio ft. Rita Ora.mp3",
            image: "./assets/img/lonelytogether.jpg",
        },
        {
            name: "Sunset Jesus",
            singer: "Avicii",
            path: "./assets/music/Avicii - Sunset Jesus (Lyric Video).mp3",
            image: "./assets/img/sunsetjesus.jpg",
        },
        {
            name: "Fades Away (Tribute Concert Version)",
            singer: "Avicii ft. MishCatt",
            path: "./assets/music/Fades Away (Tribute Concert Version at Friends Arena, Stockholm - 2019).mp3",
            image: "./assets/img/fadesaway.jpg",
        },
        {
            name: "It Ain't Me",
            singer: "Kygo, Selena Gomez",
            path: "./assets/music/Kygo, Selena Gomez - It Ain't Me (Official Video).mp3",
            image: "./assets/img/itaintme.png",
        },
        {
            name: "Lost Stars",
            singer: "Adam Levine",
            path: "./assets/music/Adam Levine - Lost Stars (from Begin Again).mp3",
            image: "./assets/img/loststars.jpg",
        },
        {
            name: "Temporary",
            singer: "Eminem (feat. Skylar Grey)",
            path: "./assets/music/Eminem - Temporary (feat. Skylar Grey) [Official Music Video].mp3",
            image: "./assets/img/temporary.jpg",
        },
        {
            name: "Numb Little Bug (Piano Version Video)",
            singer: "Em Beihold",
            path: "./assets/music/Em Beihold - Numb Little Bug (Piano Version Video).mp3",
            image: "./assets/img/numblittlebug.png",
        },
        {
            name: "Adventure Of A Lifetime (Audien Remix)",
            singer: "Coldplay",
            path: "./assets/music/Coldplay - Adventure Of A Lifetime (Audien Remix) [Exclusive].mp3",
            image: "./assets/img/adventureoflifetime.jpg",
        },
        {
            name: "Tóc Như Tuyết",
            singer: "Châu Kiệt Luân",
            path: "./assets/music/Tóc như tuyết - Châu Kiệt Luân.mp3",
            image: "./assets/img/tocnhutuyet.jpg",
        },
        {
            name: "Sunny",
            singer: "Boney M.",
            path: "./assets/music/Boney M. - Sunny.mp3",
            image: "./assets/img/sunny.jpg",
        },
        {
            name: "Một Đường Nở Hoa 路生花",
            singer: "Ôn Dịch Tâm - 温奕心",
            path: "./assets/music/Một Đường Nở Hoa - Ôn Dịch Tâm - 一路生花 - 温奕心.mp3",
            image: "./assets/img/motduongnohoa.jpg",
        },
        {
            name: "Senbonzakura (Kurousa Cover)",
            singer: "Lindsey Stirling",
            path: "./assets/music/Lindsey Stirling - Senbonzakura (Kurousa Cover).mp3",
            image: "./assets/img/senbonzakura.jpg",
        },
        {
            name: "Cheri, Cheri Lady (Nexeri & Summer Vibes Remix)",
            singer: "Modern Talking",
            path: "./assets/music/Modern Talking - Cheri, Cheri Lady (Nexeri & Summer Vibes Remix).mp3",
            image: "./assets/img/chericherilady.jpg",
        },
        {
            name: "Fortnight ",
            singer: "Taylor Swift (feat. Post Malone)",
            path: "./assets/music/Taylor Swift - Fortnight (feat. Post Malone).mp3",
            image: "./assets/img/fortnight.png",
        },
        {
            name: "SAD!",
            singer: "XXXTENTACION",
            path: "./assets/music/XXXTENTACION - SAD!.mp3",
            image: "./assets/img/sad.jpg",
        },
        {
            name: "Everybody Dies In Their Nightmares",
            singer: "XXXTENTACION",
            path: "./assets/music/XXXTENTACION - Everybody Dies In Their Nightmares (Audio).mp3",
            image: "./assets/img/everybodydiesintheirnightmares.jpg",
        },
        {
            name: "One Love",
            singer: "Blue",
            path: "./assets/music/Blue - One Love.mp3",
            image: "./assets/img/onelove.jpg",
        },
        {
            name: "I Want It That Way",
            singer: "Backstreet Boys",
            path: "./assets/music/Backstreet Boys - I Want It That Way.mp3",
            image: "./assets/img/Backstreetboys.jpg",
        },
        {
            name: "Inochi no Namae",
            singer: "Spirited Away",
            path: "./assets/music/Inochi no Namae - Spirited Away.mp3",
            image: "./assets/img/SpiritedAway.jpg",
        },
        {
            name: "Ngày Lang Thang",
            singer: "Đen ft. JGKiD ft. Dr.Quang",
            path: "./assets/music/Ngày Lang Thang - Đen ft. JGKiD ft. Dr.Quang.mp3",
            image: "./assets/img/ngaylangthang.jpg",
        },
        {
            name: "blue",
            singer: "yung kai",
            path: "./assets/music/yung kai - blue.mp3",
            image: "./assets/img/blueyungkai.jpg",
        },
        {
            name: "You Be Love",
            singer: "Avicii ft. Billy Raffoul",
            path: "./assets/music/Avicii - You Be Love ft. Billy Raffoul.mp3",
            image: "./assets/img/youbelove.jpg",
        },
        {
            name: "MẸ YÊU CON",
            singer: "Nhà TINH HOA",
            path: "./assets/music/MẸ YÊU CON - Nhà TINH HOA.mp3",
            image: "./assets/img/meyeucon.jpg",
        },
        {
            name: "Còn Gì Đẹp Hơn (Mưa Đỏ OST)",
            singer: "Nguyễn Hùng",
            path: "./assets/music/Còn Gì Đẹp Hơn (Mưa Đỏ Original Soundtrack).mp3",
            image: "./assets/img/congidephon.png",
        },
        {
            name: "Feel so cold",
            singer: "Carpetman",
            path: "./assets/music/Carpetman - Feel so cold.mp3",
            image: "./assets/img/carpetman.jpg",
        },
        {
            name: "You Will Never Know It",
            singer: "Carpetman",
            path: "./assets/music/Carpetman - You Will Never Know It.mp3",
            image: "./assets/img/carpetman.jpg",
        },
        {
            name: "Thịnh Vượng Việt Nam Sáng Ngời (A80)",
            singer: "Nhiều Nghệ sỹ",
            path: "./assets/music/Thịnh Vượng Việt Nam Sáng Ngời (A80) - Nhiều Nghệ sỹ.mp3",
            image: "./assets/img/a80.webp",
        },
        {
            name: "Thịnh Vượng Việt Nam Sáng Ngời",
            singer: "Buitruonglinh",
            path: "./assets/music/Thịnh Vượng Việt Nam Sáng Ngời - Buitruonglinh.mp3",
            image: "./assets/img/ttvnsn.jpg",
        },
        {
            name: "MỘT NGÀY NÀO ĐÓ",
            singer: "HOÀNG DŨNG (feat. ĐEN & BẠN NHẠC)",
            path: "./assets/music/HOÀNG DŨNG - MỘT NGÀY NÀO ĐÓ (feat. ĐEN & BẠN NHẠC).mp3",
            image: "./assets/img/motngaynaodo.webp",
        },
        {
            name: "NẾU MỘT NGÀY CHÚNG TA KHÔNG CÒN GẶP",
            singer: "DICK (ft. 2CAN)",
            path: "./assets/music/DICK - NẾU MỘT NGÀY CHÚNG TA KHÔNG CÒN GẶP (ft. 2CAN).mp3",
            image: "./assets/img/neumotngaychungtakhongcongap.jpg",
        },
        {
            name: "Tựa Vào Vai Anh",
            singer: "Khánh Phương",
            path: "./assets/music/Tựa Vào Vai Anh - Khánh Phương.mp3",
            image: "./assets/img/tuavaovaianh.jpg",
        },
        {
            name: "차차차 (CHA CHA CHA)",
            singer: "Vince (feat. G-DRAGON)",
            path: "./assets/music/Vince - '차차차 (CHA CHA CHA) (feat. G-DRAGON).mp3",
            image: "./assets/img/chachacha.jpg",
        },
        {
            name: "Đừng nhìn lại thẳng mặt mà đi",
            singer: "Mikelodic",
            path: "./assets/music/Đừng nhìn lại thẳng mặt mà đi.mp3",
            image: "./assets/img/dungnhinlaithangmatmadi.jpg",
        },
        {
            name: "DẪU CÓ LỖI LẦM",
            singer: "LIÊN MINH PHÁT TÀI",
            path: "./assets/music/DẪU CÓ LỖI LẦM - LIÊN MINH PHÁT TÀI - CÔNG DIỄN 2 ANH TRAI VƯỢT NGÀN CHÔNG GAI 2024.mp3",
            image: "./assets/img/daucoloilam.jpg",
        },
        {
            name: "Băn Khoăn",
            singer: "Rhymastic ft. Dương Trần Nghĩa",
            path: "./assets/music/Băn Khoăn - Rhymastic, Dương Trần Nghĩa.mp3",
            image: "./assets/img/bankhoan.jpg",
        },
        {
            name: "Cô Gái Bàn Bên",
            singer: "Đen ft. Lynk Lee",
            path: "./assets/music/Đen - Cô Gái Bàn Bên ft. Lynk Lee (w-lyrics).mp3",
            image: "./assets/img/cogaibanben.jpg",
        },
        {
            name: "KÉM DUYÊN",
            singer: "RUM X NIT X MASEW",
            path: "./assets/music/KÉM DUYÊN - RUM X NIT X MASEW.mp3",
            image: "./assets/img/kemduyen.jpg",
        },
        {
            name: "MASHUP LƠ DUYÊN",
            singer: "RUM ft NIT",
            path: "./assets/music/MASHUP LƠ DUYÊN - RUM ft NIT.mp3",
            image: "./assets/img/loduyen.jpg",
        },
        {
            name: "Mắt Biếc",
            singer: "TeA ft. PC (Prod. VoVanDuc)",
            path: "./assets/music/Mắt Biếc - TeA ft. PC (Prod. VoVanDuc).mp3",
            image: "./assets/img/matbiec.jpg",
        },
        {
            name: "LIMBO",
            singer: "keshi",
            path: "./assets/music/keshi - LIMBO (Visualizer).mp3",
            image: "./assets/img/limbo-keshi.jpg",
        },
        {
            name: "Kiss Me Right",
            singer: "keshi",
            path: "./assets/music/keshi - Kiss Me Right (Official Visualizer).mp3",
            image: "./assets/img/kissmeright.jpg",
        },
        {
            name: "AT LAST",
            singer: "LK",
            path: "./assets/music/AT LAST - LK.mp3",
            image: "./assets/img/atlast.jpg",
        },
        {
            name: "Tháng Tư Là Lời Nói Dối Của Em",
            singer: "Hà Anh Tuấn",
            path: "./assets/music/Hà Anh Tuấn - Tháng Tư Là Lời Nói Dối Của Em.mp3",
            image: "./assets/img/thang4laloinoidoicuaem.jpg",
        },
        {
            name: "Những Nơi Em Đi Qua",
            singer: "Lil Kendy ft. Mr.Shyn",
            path: "./assets/music/Những Nơi Em Đi Qua - Lil Kendy ft. Mr.Shyn.mp3",
            image: "./assets/img/nhungnoiemdiqua.jpg",
        },
        {
            name: "Giấc Mơ Có Thật",
            singer: "Lệ Quyên",
            path: "./assets/music/Giấc Mơ Có Thật.mp3",
            image: "./assets/img/giacmocothat.jpg",
        },
        {
            name: "Rasputin",
            singer: "Boney M",
            path: "./assets/music/Boney M. - Rasputin.mp3",
            image: "./assets/img/rasputin.jpg",
        },
        {
            name: "Rasputin's Hotel Room Service",
            singer: "Boney M. x Pitbull",
            path: "./assets/music/Boney M. x Pitbull - Rasputin's Hotel Room Service.mp3",
            image: "./assets/img/rasputin.png",
        },
        {
            name: "Con kể Ba nghe",
            singer: "Obito",
            path: "./assets/music/Con kể Ba nghe.mp3",
            image: "./assets/img/conkebanghe.jpg",
        },
        {
            name: "Đánh Đổi",
            singer: "Obito ft. MCK",
            path: "./assets/music/Đánh Đổi.mp3",
            image: "./assets/img/danhdoi.jpg",
        },
        {
            name: "Đầu Đường Xó Chợ",
            singer: "Obito ft. Lăng LD",
            path: "./assets/music/Đầu Đường Xó Chợ.mp3",
            image: "./assets/img/dauduongxocho.jpg",
        },
        {
            name: "Sài Gòn ơi",
            singer: "Obito",
            path: "./assets/music/Sài Gòn ơi.mp3",
            image: "./assets/img/saigonoi.jpg",
        },
        {
            name: "The Nights",
            singer: "Avicii",
            path: "./assets/music/The Nights.mp3",
            image: "./assets/img/thenighstavicii.jpg",
        },
        {
            name: "Levels",
            singer: "Avicii",
            path: "./assets/music/Levels.mp3",
            image: "./assets/img/levels.jpg",
        },
        {
            name: "Bên Trái",
            singer: "Kiên Trịnh",
            path: "./assets/music/BÊN TRÁI.mp3",
            image: "./assets/img/bentrai.jpg",
        },
        {
            name: "Cơn Mưa Cuối",
            singer: "JustaTee x Binz",
            path: "./assets/music/Cơn Mưa Cuối - JustaTee x Binz.mp3",
            image: "./assets/img/conmuacuoi.jpg",
        },
        {
            name: "GIỮ ANH CHO NGÀY HÔM QUA",
            singer: "HOÀNG DŨNG feat. RHYMASTIC",
            path: "./assets/music/HOÀNG DŨNG - GIỮ ANH CHO NGÀY HÔM QUA (feat. RHYMASTIC).mp3",
            image: "./assets/img/giuanhchongayhomqua.jpg",
        },
        {
            name: "Khóc Đấy",
            singer: "Thắng",
            path: "./assets/music/Khóc Đấy.mp3",
            image: "./assets/img/khocday.png",
        },
        {
            name: "ĐỪNG VỀ TRỄ",
            singer: "LĂNG LD ft. OBITO (prod. Thái Sơn Beatbox)",
            path: "./assets/music/LĂNG LD ft. OBITO - ĐỪNG VỀ TRỄ (prod. Thái Sơn Beatbox).mp3",
            image: "./assets/img/dungvetre.jpg",
        },
        {
            name: "NHÀ TÔI CÓ TREO MỘT LÁ CỜ",
            singer: "DTAP x HÀ ANH TUẤN",
            path: "./assets/music/NHÀ TÔI CÓ TREO MỘT LÁ CỜ - DTAP x HÀ ANH TUẤN.mp3",
            image: "./assets/img/nhatoicotreomotlaco.jpg",
        },
        {
            name: "Panorama",
            singer: "Richie D. ICY x Obito",
            path: "./assets/music/Richie D. ICY x Obito - Panorama.mp3",
            image: "./assets/img/panorama.jpg",
        },
        {
            name: "Xuân Thì",
            singer: "Hà Anh Tuấn",
            path: "./assets/music/Xuân Thì - Hà Anh Tuấn.mp3",
            image: "./assets/img/xuanthiHAT.jpg",
        },
        {
            name: "Xuân Thì",
            singer: "Phan Mạnh Quỳnh",
            path: "./assets/music/Xuân Thì - Phan Mạnh Quỳnh.mp3",
            image: "./assets/img/xuanthiPMQ.jpg",
        },
        {
            name: "Nắng Ấm Trong Tim",
            singer: "Duongg (prod. by Dadeon)",
            path: "./assets/music/Duongg - Nắng Ấm Trong Tim (prod. by Dadeon).mp3",
            image: "./assets/img/nangamtrongtim.jpg",
        },
        {
            name: "Sâu trong em (Disco remix)",
            singer: "Bích Phương (ft. Bigdaddy)",
            path: "./assets/music/Sâu trong em - Bích Phương (Disco remix).mp3",
            image: "./assets/img/sautrongemdiscoremix.jpg",
        },
        {
            name: "Hẹn Lần Sau",
            singer: "MAYDAYs",
            path: "./assets/music/Hẹn Lần Sau - MAYDAYs.mp3",
            image: "./assets/img/henlansau.jpg",
        },
        {
            name: "5 Ngón Bàn Tay",
            singer: "Nguyễn Hùng",
            path: "./assets/music/5 Ngón Bàn Tay.mp3",
            image: "./assets/img/5ngonbantay.jpg",
        },
        {
            name: "Wind - THE FIRST TAKE",
            singer: "Akeboshi",
            path: "./assets/music/Akeboshi - Wind - THE FIRST TAKE.mp3",
            image: "./assets/img/windtft.jpg",
        },
        {
            name: "Không Sao Mà, Em Đây Rồi (với Thắng)",
            singer: "Suni ft. Thắng",
            path: "./assets/music/Không Sao Mà, Em Đây Rồi (với Thắng).mp3",
            image: "./assets/img/khongsaomaemdayroi.png",
        },
        {
            name: "Ấn Nút Trở Về Nhà (Minionz Remix)",
            singer: "Wxrdie, Sơn Tùng MTP, Đen Vâu, Justatee (Minionz Remix)",
            path: "./assets/music/Ấn Nút Trở Về Nhà - Wxrdie, Sơn Tùng MTP, Đen Vâu, Justatee (Minionz Remix).mp3",
            image: "./assets/img/annuttrovenha.jpg",
        },
        {
            name: "Chúng Ta Của Hiện Tại",
            singer: "Sơn Tùng MTP",
            path: "./assets/music/Chúng Ta Của Hiện Tại.mp3",
            image: "./assets/img/chungtacuahientai.webp",
        },
        {
            name: "Đồng Ý (kết hợp với Thơ Tơ Mơ)",
            singer: "Thắng",
            path: "./assets/music/Đồng Ý (kết hợp với Thơ Tơ Mơ).mp3",
            image: "./assets/img/dongy.jpg",
        },
        {
            name: "Đừng Làm Trái Tim Anh Đau",
            singer: "Sơn Tùng MTP",
            path: "./assets/music/Đừng Làm Trái Tim Anh Đau - Sơn Tùng MTP.mp3",
            image: "./assets/img/dunglamtraitimanhdaust.jpg",
        },
        {
            name: "SAO ĐỔI NGÔI",
            singer: "ĐAN TRƯỜNG",
            path: "./assets/music/SAO ĐỔI NGÔI - ĐAN TRƯỜNG.mp3",
            image: "./assets/img/saodoingoi.jpg",
        },
        {
            name: "Hello Vietnam - Beo Dat May Troi at Suntory Hall",
            singer: "Suntory Hall",
            path: "./assets/music/Hello Vietnam - Beo Dat May Troi at Suntory Hall.mp3",
            image: "./assets/img/hellovietnambeodatmaytroi.jpg",
        },
        {
            name: "Đi Về Nhà",
            singer: "Đen x JustaTee",
            path: "./assets/music/Đen x JustaTee - Đi Về Nhà.mp3",
            image: "./assets/img/divenha.jpg",
        },
        {
            name: "Ai Ngoài Anh",
            singer: "VSTRA",
            path: "./assets/music/VSTRA - Ai Ngoài Anh.mp3",
            image: "./assets/img/aingoaianh.jpg",
        },
        {
            name: "Gió",
            singer: "marzuz & WEAN",
            path: "./assets/music/Gió - marzuz & WEAN.mp3",
            image: "./assets/img/giomarzuz.jpg",
        },
        {
            name: "Vì",
            singer: "marzuz ft. justatee",
            path: "./assets/music/marzuz - vì ft. justatee.mp3",
            image: "./assets/img/vimarzuz.jpg",
        },
        {
            name: "Việt Nam Tinh Hoa",
            singer: "Nguyễn Hải Phong",
            path: "./assets/music/Việt Nam Tinh Hoa - Nguyễn Hải Phong.mp3",
            image: "./assets/img/vietnamtinhhoa.jpg",
        },
        {
            name: "Bút Chì Bạc",
            singer: "Thắng",
            path: "./assets/music/Bút Chì Bạc.mp3",
            image: "./assets/img/caithu2.jpg",
        },
        {
            name: "Căn Gác Lặng",
            singer: "Thắng",
            path: "./assets/music/Căn Gác Lặng.mp3",
            image: "./assets/img/caithu2.jpg",
        },
        {
            name: "Gội Đầu",
            singer: "Thắng (feat. Hà Lê)",
            path: "./assets/music/Gội Đầu (feat. Hà Lê).mp3",
            image: "./assets/img/caithu2.jpg",
        },
        {
            name: "Đã Xem",
            singer: "Thắng",
            path: "./assets/music/Đã Xem.mp3",
            image: "./assets/img/daxemthang.jpg",
        },
        {
            name: "Hình Trái Tim",
            singer: "Thắng (với Vũ Thanh Vân)",
            path: "./assets/music/Hình Trái Tim (với Vũ Thanh Vân).mp3",
            image: "./assets/img/hinhtraitim.jpg",
        },
        {
            name: "Imma heartbreaker",
            singer: "JustaTee (feat. LK & Emily)",
            path: "./assets/music/Imma heartbreaker (feat. LK & Emily).mp3",
            image: "./assets/img/justatee.jpg",
        },
        {
            name: "She Neva Knows",
            singer: "JustaTee",
            path: "./assets/music/JustaTee - She Neva Knows.mp3",
            image: "./assets/img/shenevaknows.jpg",
        },
        {
            name: "Người Nào Đó",
            singer: "JustaTee",
            path: "./assets/music/Người Nào Đó.mp3",
            image: "./assets/img/justatee.jpg",
        },
        {
            name: "NGONGIODEMQUATRANGSANGDEMNAY",
            singer: "NGHIÊM TỔNG & TRẦN TIỂU MUỘI - prod. NGÔ HẠO & MAI CẢNH DỊ",
            path: "./assets/music/NGHIÊM TỔNG & TRẦN TIỂU MUỘI- NGONGIODEMQUATRANGSANGDEMNAY prod. NGÔ HẠO & MAI CẢNH DỊ.mp3",
            image: "./assets/img/NGONGIODEMQUATRANGSANGDEMNAY.jpg",
        },
        {
            name: "Tình Nhân Muôn Kiếp",
            singer: "Thắng",
            path: "./assets/music/Tình Nhân Muôn Kiếp.mp3",
            image: "./assets/img/caithu2.jpg",
        },
        {
            name: "Beauty And A Beat",
            singer: "Justin Bieber ft. Nicki Minaj",
            path: "./assets/music/Beauty And A Beat -  Justin Bieber.mp3",
            image: "./assets/img/baab.jpg",
        },
        {
            name: "Đành Quên",
            singer: "Trúc Duy ft Tony Việt",
            path: "./assets/music/Đành Quên - Trúc Duy ft Tony Việt.mp3",
            image: "./assets/img/danhquen.jpg",
        },
        {
            name: "Bad Day",
            singer: "Daniel Powter",
            path: "./assets/music/Daniel Powter - Bad Day.mp3",
            image: "./assets/img/badday.jpg",
        },
        {
            name: "Free Loop",
            singer: "Daniel Powter",
            path: "./assets/music/Daniel Powter - Free Loop.mp3",
            image: "./assets/img/freeloop.jpg",
        },
        {
            name: "I'm the One",
            singer: "DJ Khaled ft. Justin Bieber, Chance the Rapper, Lil Wayne",
            path: "./assets/music/DJ Khaled - I'm the One ft. Justin Bieber, Chance the Rapper, Lil Wayne.mp3",
            image: "./assets/img/imtheone.jpg",
        },
        {
            name: "We Are Young",
            singer: "Fun ft. Janelle Monáe",
            path: "./assets/music/Fun.- We Are Young ft. Janelle Monáe.mp3",
            image: "./assets/img/weareyoungfun.jpg",
        },
        {
            name: "Somebody That I Used To Know",
            singer: "Gotye (feat. Kimbra)",
            path: "./assets/music/Gotye - Somebody That I Used To Know (feat. Kimbra).mp3",
            image: "./assets/img/sbtiutk.jpg",
        },
        {
            name: "Love Yourself",
            singer: "Justin Bieber",
            path: "./assets/music/Love Yourself - Justin Bieber.mp3",
            image: "./assets/img/loveyourselfjb.jpg",
        },
        {
            name: "Cold Water",
            singer: "Major Lazer (feat. Justin Bieber & MØ)",
            path: "./assets/music/Major Lazer - Cold Water (feat. Justin Bieber & MØ).mp3",
            image: "./assets/img/coldwater.jpg",
        },
        {
            name: "Xin lỗi anh yêu em",
            singer: "Minh Vương M4u",
            path: "./assets/music/Xin lỗi anh yêu em - Minh Vương M4u.mp3",
            image: "./assets/img/xlayemv.jpg",
        },
        {
            name: "mới hôm qua",
            singer: "Grey D",
            path: "./assets/music/mới hôm qua.mp3",
            image: "./assets/img/moihomqua.jpg",
        },
        {
            name: "hoá ra…",
            singer: "Grey D",
            path: "./assets/music/hoá ra….mp3",
            image: "./assets/img/hoara.png",
        },
        {
            name: "ĐÔI BỜ",
            singer: "TUẤN NGỌC, HÀ ANH TUẤN, LÊ HIẾU & VŨ.",
            path: "./assets/music/[STORII CONCERT 02 - NGƯỜI GIỮ MÙA XUÂN] ĐÔI BỜ - TUẤN NGỌC, HÀ ANH TUẤN, LÊ HIẾU & VŨ. - YouTube.mp3",
            image: "./assets/img/doibohat.jpg",
        },
        {
            name: "Ấn Nút Nhớ... Thả Giấc Mơ",
            singer: "Sơn Tùng MTP",
            path: "./assets/music/Ấn Nút Nhớ... Thả Giấc Mơ.mp3",
            image: "./assets/img/sontungmptannutnho.jpg",
        },
        {
            name: "Anh Đánh Rơi Người Yêu Này",
            singer: "Andiez x Amee",
            path: "./assets/music/Anh Đánh Rơi Người Yêu Này  Andiez, Amee.mp3",
            image: "./assets/img/anhdanhroinynay.jpg",
        },
        {
            name: "binh yên",
            singer: "Vu. ft. Binz",
            path: "./assets/music/binh yên - Vu. ft. Binz.mp3",
            image: "./assets/img/binhyenvu.jpg",
        },
        {
            name: "BỐN CHỮ LẮM",
            singer: "TRÚC NHÂN x TRƯƠNG THẢO NHI",
            path: "./assets/music/BỐN CHỮ LẮM - TRÚC NHÂN - TRƯƠNG THẢO NHI.mp3",
            image: "./assets/img/bonchulam.jpg",
        },
        {
            name: "CẢM ƠN VÀ XIN LỖI",
            singer: "HÀ ANH TUẤN FT TRẦN DUY KHANG",
            path: "./assets/music/CẢM ƠN VÀ XIN LỖI - HÀ ANH TUẤN FT TRẦN DUY KHANG.mp3",
            image: "./assets/img/camonvaxinloi.jpg",
        },
        {
            name: "Em Không Hiểu",
            singer: "Changg (ft Minh Huy)",
            path: "./assets/music/Changg - Em Không Hiểu (ft Minh Huy).mp3",
            image: "./assets/img/emkhonghieu.jpg",
        },
        {
            name: "CÓ AI THƯƠNG EM NHƯ ANH (#CATENA)",
            singer: "Tóc Tiên ft.Touliver",
            path: "./assets/music/CÓ AI THƯƠNG EM NHƯ ANH.mp3",
            image: "./assets/img/catena.jpg",
        },
        {
            name: "CÒN GÌ ĐẸP HƠN",
            singer: "HÀ ANH TUẤN Ft NGUYỄN HÙNG",
            path: "./assets/music/CÒN GÌ ĐẸP HƠN I HÀ ANH TUẤN Ft NGUYỄN HÙNG.mp3",
            image: "./assets/img/congidepjhonhat.jpg",
        },
        {
            name: "Đến Giờ Cơm",
            singer: "Ái Phương",
            path: "./assets/music/Đến Giờ Cơm - Ái Phương.mp3",
            image: "./assets/img/dengiocomaiphuong.jpg",
        },
        {
            name: "Gác lại âu lo",
            singer: "Da LAB ft. Miu Lê",
            path: "./assets/music/Gác lại âu lo - Da LAB ft. Miu Lê.mp3",
            image: "./assets/img/gaclaiaulo.jpg",
        },
        {
            name: "LẠ LÙNG",
            singer: "HÀ ANH TUẤN Ft VŨ.",
            path: "./assets/music/LẠ LÙNG I HÀ ANH TUẤN Ft VŨ..mp3",
            image: "./assets/img/lalungvuhhat.jpg",
        },
        {
            name: "LẶNG",
            singer: "RHYMASTIC",
            path: "./assets/music/LẶNG - ANH TÀI RHYMASTIC.mp3",
            image: "./assets/img/langrhym.jpg",
        },
        {
            name: "Mascara",
            singer: "Chillies x BLAZE",
            path: "./assets/music/Mascara - Chillies x BLAZE.mp3",
            image: "./assets/img/mascarachil.jpg",
        },
        {
            name: "MẮT BÃO (OST Tiểu Đội 1978)",
            singer: "Tọi x Long Nón Lá x Phương Nghiêm",
            path: "./assets/music/MẮT BÃO (OST Tiểu Đội 1978) - Tọi x Long Nón Lá x Phương Nghiêm.mp3",
            image: "./assets/img/matbao.jpg",
        },
        {
            name: "Mơ",
            singer: "Vũ Cát Tường",
            path: "./assets/music/Mơ - Vũ Cát Tường.mp3",
            image: "./assets/img/movct.jpg",
        },
        {
            name: "nàng thơ.. trời giấu trời mang đi",
            singer: "AMEE & Hoàng Dũng",
            path: "./assets/music/nàng thơ.. trời giấu trời mang đi - AMEE & Hoàng Dũng.mp3",
            image: "./assets/img/nangthotroigiau.jpg",
        },
        {
            name: "Cho Tôi Đi Theo",
            singer: "Ngọt",
            path: "./assets/music/Ngọt - Cho Tôi Đi Theo.mp3",
            image: "./assets/img/chotoiditheo.jpg",
        },
        {
            name: "để quên",
            singer: "Ngọt",
            path: "./assets/music/Ngọt - để quên.mp3",
            image: "./assets/img/dequenngot.jpg",
        },
        {
            name: "Em dạo này",
            singer: "Ngọt",
            path: "./assets/music/Ngọt - Em dạo này.mp3",
            image: "./assets/img/emdaonay.jpg",
        },
        {
            name: "Em Trang Trí",
            singer: "Ngọt",
            path: "./assets/music/Ngọt - Em Trang Trí.mp3",
            image: "./assets/img/emtrangtri.jpg",
        },
        {
            name: "Không Làm Gì",
            singer: "Ngọt",
            path: "./assets/music/Ngọt - Không Làm Gì.mp3",
            image: "./assets/img/khonglamgi.png",
        },
        {
            name: "Nước Mắt Em Lau Bằng Tình Yêu Mới",
            singer: "Tóc tiên x Dalab",
            path: "./assets/music/Nước Mắt Em Lau Bằng Tình Yêu Mới.mp3",
            image: "./assets/img/nuomatemlau.jpg",
        },
        {
            name: "Phonecert (폰서트)",
            singer: "10CM (십센치) x Hoàng Dũng",
            path: "./assets/music/Phonecert (폰서트) - 10CM (십센치) x Hoàng Dũng.mp3",
            image: "./assets/img/artworkaaaa.jpg",
        },
        {
            name: "THẰNG ĐIÊN",
            singer: "JUSTATEE x PHƯƠNG LY",
            path: "./assets/music/THẰNG ĐIÊN - JUSTATEE x PHƯƠNG LY.mp3",
            image: "./assets/img/thangdien.jpg",
        },
        {
            name: "Thức Giấc",
            singer: "Dalab",
            path: "./assets/music/Thức Giấc.mp3",
            image: "./assets/img/thucgiacdalab.jpg",
        },
        {
            name: "Thương Nhiều Hơn Nói",
            singer: "Nhóm Nhạc ... (Đạt G, B Ray, Masew)",
            path: "./assets/music/Thương Nhiều Hơn Nói - Nhóm Nhạc ... (Đạt G, B Ray, Masew).mp3",
            image: "./assets/img/thuongnhieuhonnoi.jpg",
        },
        {
            name: "FORGET ABOUT HER",
            singer: "TOULIVER X JUSTATEE",
            path: "./assets/music/TOULIVER X JUSTATEE - FORGET ABOUT HER.mp3",
            image: "./assets/img/forrgetabouhet.jpg",
        },
        {
            name: "trời giấu trời mang đi",
            singer: "amee",
            path: "./assets/music/trời giấu trời mang đi.mp3",
            image: "./assets/img/toigiautroimnangdi.jpg",
        },
        {
            name: "tu thich thich thanh thuong thuong",
            singer: "AMEE & Hoàng Dũng",
            path: "./assets/music/tu thich thich thanh thuong thuong - AMEE & Hoàng Dũng.mp3",
            image: "./assets/img/tuthichthich.jpg",
        },
        {
            name: "Dành Hết Xuân Thì Để Chờ Nhau",
            singer: "Vũ. ft. Hà Anh Tuấn",
            path: "./assets/music/Vũ. ft. Hà Anh Tuấn - Dành Hết Xuân Thì Để Chờ Nhau.mp3",
            image: "./assets/img/danhhetxuanthi.jpg",
        },
        {
            name: "Vùng Ký Ức",
            singer: "Chillies",
            path: "./assets/music/Vùng Ký Ức - Chillies.mp3",
            image: "./assets/img/vungkyuc.jpg",
        },
        {
            name: "Xin Lỗi",
            singer: "Thắng",
            path: "./assets/music/Xin Lỗi.mp3",
            image: "./assets/img/xinloithang.jpg",
        },
        {
            name: "#AiChoAi",
            singer: "FloD ft. M! (Giang Nguyen)",
            path: "./assets/music/AiChoAi - FloD ft. M (Giang Nguyen).mp3",
            image: "./assets/img/aichoai.jpg",
        },
        {
            name: "Bài Ca Tình Yêu",
            singer: "Đinh Mạnh Ninh",
            path: "./assets/music/Bài Ca Tình Yêu - Đinh Mạnh Ninh.mp3",
            image: "./assets/img/dinhmanhninh.jpg",
        },
        {
            name: "Buồn Thì Cứ Khóc Đi",
            singer: "Lynk Lee",
            path: "./assets/music/Buồn Thì Cứ Khóc Đi - Lynk Lee.mp3",
            image: "./assets/img/buonthicukhocdi.jpg",
        },
        {
            name: "Cho Em",
            singer: "Thùy Chi ft. Wanbi Tuấn Anh",
            path: "./assets/music/Cho Em - Thùy Chi ft. Wanbi Tuấn Anh.mp3",
            image: "./assets/img/thuychi.jpg",
        },
        {
            name: "Chênh Vênh",
            singer: "Lê Cát Trọng Lý",
            path: "./assets/music/[LIVE IN CHURCH] Chênh Vênh - Lê Cát Trọng Lý.mp3",
            image: "./assets/img/lecattrongly.jpg",
        },
        {
            name: "Chưa Bao Giờ",
            singer: "Hà Anh Tuấn",
            path: "./assets/music/Chưa Bao Giờ - Hà Anh Tuấn.mp3",
            image: "./assets/img/hat2.jpg",
        },
        {
            name: "Chuyện",
            singer: "Thùy Chi",
            path: "./assets/music/Chuyện - Thùy Chi.mp3",
            image: "./assets/img/thuychi.jpg",
        },
        {
            name: "CHUYỆN ĐỜI",
            singer: "JGKiD",
            path: "./assets/music/CHUYỆN ĐỜI - JGKiD.mp3",
            image: "./assets/img/chueyndoi.jpg",
        },
        {
            name: "Có Chàng Trai Viết Lên Cây",
            singer: "Phan Mạnh Quỳnh",
            path: "./assets/music/Có Chàng Trai Viết Lên Cây - Phan Mạnh Quỳnh.mp3",
            image: "./assets/img/cochangtriavieaia.jpg",
        },
        {
            name: "Con Đường Hạnh Phúc",
            singer: "Thùy Chi",
            path: "./assets/music/Con Đường Hạnh Phúc - Thùy Chi.mp3",
            image: "./assets/img/thuychi.jpg",
        },
        {
            name: "ĐAU ĐỂ TRƯỞNG THÀNH",
            singer: "ONLYC",
            path: "./assets/music/ĐAU ĐỂ TRƯỞNG THÀNH - ONLYC.mp3",
            image: "./assets/img/daudetruongthanh.jpg",
        },
        {
            name: "Dấu phố em qua",
            singer: "Hà Anh Tuấn",
            path: "./assets/music/Dấu phố em qua - Hà Anh Tuấn.mp3",
            image: "./assets/img/dauphoemqua.jpg",
        },
        {
            name: "Mơ",
            singer: "Đen",
            path: "./assets/music/Đen - Mơ.mp3",
            image: "./assets/img/moden.jpg",
        },
        {
            name: "Ta Cứ Đi Cùng Nhau",
            singer: "Đen",
            path: "./assets/music/Đen - Ta Cứ Đi Cùng Nhau.mp3",
            image: "./assets/img/tacudicungnhau.jpg",
        },
        {
            name: "Mashup Rapcoustic 4",
            singer: "Đen x Kimmese x Lynk Lee",
            path: "./assets/music/Đen x Kimmese x Lynk Lee - Mashup Rapcoustic 4.mp3",
            image: "./assets/img/rapcoustic4.jpg",
        },
        {
            name: "Mashup Rapcoustic 5",
            singer: "Đen x Kimmese x Lynk Lee",
            path: "./assets/music/Đen x Kimmese x Lynk Lee - Mashup Rapcoustic 5.mp3",
            image: "./assets/img/rapcoustic5.jpg",
        },
        {
            name: "Đi Qua Hoa Cúc",
            singer: "TeA ft. VoVanDuc",
            path: "./assets/music/Đi Qua Hoa Cúc - TeA ft. VoVanDuc.mp3",
            image: "./assets/img/diquahoacuc.jpg",
        },
        {
            name: "Đi Qua Mùa Hạ",
            singer: "Thái Đinh",
            path: "./assets/music/Đi Qua Mùa Hạ - Thái Đinh.mp3",
            image: "./assets/img/diquamuaha.jpg",
        },
        {
            name: "Dù Có Cách Xa",
            singer: "Đinh Mạnh Ninh",
            path: "./assets/music/Dù Có Cách Xa.mp3",
            image: "./assets/img/dinhmanhninh.jpg",
        },
        {
            name: "GHÉ QUA",
            singer: "Dick x PC x Tofu",
            path: "./assets/music/GHÉ QUA - OFFICIAL MV - Dick x PC x Tofu.mp3",
            image: "./assets/img/gheuqa.jpg",
        },
        {
            name: "Giấc Mơ Chỉ Là Giấc Mơ",
            singer: "Hà Anh Tuấn",
            path: "./assets/music/Giấc Mơ Chỉ Là Giấc Mơ - Hà Anh Tuấn.mp3",
            image: "./assets/img/giacmochilagiacmo.jpg",
        },
        {
            name: "Em À",
            singer: "Hà Anh Tuấn",
            path: "./assets/music/Hà Anh Tuấn - Em À.mp3",
            image: "./assets/img/ema.jpg",
        },
        {
            name: "Hát cho đời và hát cho em",
            singer: "Thơm, Đen, Long, Thỏ",
            path: "./assets/music/Hát cho đời và hát cho em - Thơm, Đen, Long, Thỏ.mp3",
            image: "./assets/img/hatchodoihatchoem.jpg",
        },
        {
            name: "CHIỀU HÔM ẤY",
            singer: "JayKii",
            path: "./assets/music/JayKii - CHIỀU HÔM ẤY.mp3",
            image: "./assets/img/chieuhomay.png",
        },
        {
            name: "Ta Và Nàng",
            singer: "JGKiD ft ĐEN",
            path: "./assets/music/JGKiD ft ĐEN - Ta Và Nàng.mp3",
            image: "./assets/img/tavanang.jpg",
        },
        {
            name: "Bâng Khuâng",
            singer: "JustaTee",
            path: "./assets/music/JustaTee - Bâng Khuâng.mp3",
            image: "./assets/img/bangkhuang.jpg",
        },
        {
            name: "crying over you",
            singer: "JUSTATEE, BINZ",
            path: "./assets/music/JUSTATEE, BINZ - crying over you.mp3",
            image: "./assets/img/cryingoveryou.jpg",
        },
        {
            name: "Khúc Hát Chim Trời",
            singer: "Hà Anh Tuấn",
            path: "./assets/music/Khúc Hát Chim Trời - Hà Anh Tuấn.mp3",
            image: "./assets/img/khuchatchimtori.jpg",
        },
        {
            name: "Mân Côi",
            singer: "Linh Cáo",
            path: "./assets/music/Linh Cáo - Mân Côi.mp3",
            image: "./assets/img/mancoi.jpg",
        },
        {
            name: "LỜI NÓI DỐI CHÂN THẬT",
            singer: "JustaTee x Kimmese x Touliver",
            path: "./assets/music/LỜI NÓI DỐI CHÂN THẬT - JustaTee x Kimmese x Touliver.mp3",
            image: "./assets/img/loinoidoichanthat.jpg",
        },
        {
            name: "Một Ngày Của Bố",
            singer: "JokeD x BlackT x LilShadow x DLBlack",
            path: "./assets/music/Một Ngày Của Bố - JokeD x BlackT x LilShadow x DLBlack.mp3",
            image: "./assets/img/motngaycuabo.jpg",
        },
        {
            name: "Mưa",
            singer: "Thùy Chi x M4U Band",
            path: "./assets/music/Mưa - Thùy Chi - M4U Band.mp3",
            image: "./assets/img/m4u.jpg",
        },
        {
            name: "Mưa Rơi Lặng Thầm",
            singer: "M4U",
            path: "./assets/music/Mưa Rơi Lặng Thầm.mp3",
            image: "./assets/img/m4u.jpg",
        },
        {
            name: "Mưa Trên Phố Bay Xa",
            singer: "Thùy Chi ft. M4U",
            path: "./assets/music/Mưa Trên Phố Bay Xa - Thùy Chi ft. M4U.mp3",
            image: "./assets/img/m4u.jpg",
        },
        {
            name: "REAL LOVE",
            singer: "MỸ ANH x KHẮC HƯNG",
            path: "./assets/music/MỸ ANH x KHẮC HƯNG - REAL LOVE.mp3",
            image: "./assets/img/reallopce.jpg",
        },
        {
            name: "HẸN ƯỚC TỪ HƯ VÔ",
            singer: "MỸ TÂM",
            path: "./assets/music/MỸ TÂM - HẸN ƯỚC TỪ HƯ VÔ.mp3",
            image: "./assets/img/henuoctuhuvo.jpg",
        },
        {
            name: "Cho",
            singer: "Ngọt",
            path: "./assets/music/Ngọt - Cho.mp3",
            image: "./assets/img/chongot.jpg",
        },
        {
            name: "Đốt",
            singer: "Ngọt",
            path: "./assets/music/Ngọt - Đốt.mp3",
            image: "./assets/img/dotngot.jpg",
        },
        {
            name: "Mấy Khi",
            singer: "Ngọt",
            path: "./assets/music/Ngọt - Mấy Khi.mp3",
            image: "./assets/img/maykhingot.jpg",
        },
        {
            name: "NỨT (đôi chân đôi tay đôi mắt trái tim)",
            singer: "Ngọt",
            path: "./assets/music/Ngọt - NỨT (đôi chân đôi tay đôi mắt trái tim).mp3",
            image: "./assets/img/nutngot.jpg",
        },
        {
            name: "Người Tình Mùa Đông",
            singer: "Hà Anh Tuấn",
            path: "./assets/music/Người Tình Mùa Đông - Hà Anh Tuấn.mp3",
            image: "./assets/img/nguoitinhmuadong.jpg",
        },
        {
            name: "Như ngày xưa em đến",
            singer: "M4U",
            path: "./assets/music/Như ngày xưa em đến -M4U.mp3",
            image: "./assets/img/m4u.jpg",
        },
        {
            name: "Nước Ngoài",
            singer: "Hà Anh Tuấn",
            path: "./assets/music/Nước Ngoài - Hà Anh Tuấn.mp3",
            image: "./assets/img/nuocngoaihat.jpg",
        },
        {
            name: "Phía Cuối Con Đường",
            singer: "Thùy Chi ft. M4U",
            path: "./assets/music/Phía Cuối Con Đường - Thùy Chi ft. M4U.mp3",
            image: "./assets/img/m4u.jpg",
        },
        {
            name: "Phố Không Em",
            singer: "Thái Đinh",
            path: "./assets/music/Phố Không Em - Thái Đinh.mp3",
            image: "./assets/img/phokhongem.jpg",
        },
        {
            name: "Phố Mùa Đông",
            singer: "Hà Anh Tuấn",
            path: "./assets/music/Phố Mùa Đông - Hà Anh Tuấn.mp3",
            image: "./assets/img/phuimuadong.jpg",
        },
        {
            name: "Quỳnh Hương",
            singer: "JGKiD, Đen",
            path: "./assets/music/Quỳnh Hương - JGKiD, Đen.mp3",
            image: "./assets/img/quynhhuoing.jpg",
        },
        {
            name: "Sao Cha Không",
            singer: "Phan Mạnh Quỳnh",
            path: "./assets/music/Sao Cha Không.mp3",
            image: "./assets/img/saochakhong.png",
        },
        {
            name: "Sau Lời Từ Khước",
            singer: "Phan Mạnh Quỳnh",
            path: "./assets/music/Sau Lời Từ Khước - Phan Mạnh Quỳnh.mp3",
            image: "./assets/img/sauloitukhuowcs.jpg",
        },
        {
            name: "Sunshine Alone",
            singer: "Binz Ft Rhymastic",
            path: "./assets/music/Sunshine Alone - Binz Ft Rhymastic.mp3",
            image: "./assets/img/sunshinealione.jpg",
        },
        {
            name: "Tan Biến",
            singer: "M4U ft Nguyễn Hải Phong",
            path: "./assets/music/Tan Biến M4U ft Nguyễn Hải Phong.mp3",
            image: "./assets/img/m4u.jpg",
        },
        {
            name: "Thành Phố Sương",
            singer: "Hà Anh Tuấn",
            path: "./assets/music/Thành Phố Sương - Hà Anh Tuấn.mp3",
            image: "./assets/img/thanhphosuong.jpg",
        },
        {
            name: "Tình Thôi Xót Xa",
            singer: "Hà Anh Tuấn",
            path: "./assets/music/Tình Thôi Xót Xa - Hà Anh Tuấn.mp3",
            image: "./assets/img/hat1.jpg",
        },
        {
            name: "Từ đó",
            singer: "Phan Mạnh Quỳnh",
            path: "./assets/music/Từ đó - Phan Mạnh Quỳnh.mp3",
            image: "./assets/img/tudo.jpg",
        },
        {
            name: "Phút Ban Đầu",
            singer: "Vũ.",
            path: "./assets/music/Vũ. - Phút Ban Đầu.mp3",
            image: "./assets/img/phutbandau.jpg",
        },
        {
            name: "Xe Đạp",
            singer: "Thùy Chi ft. M4U",
            path: "./assets/music/Xe Đạp - Thùy Chi ft. M4U - The Pink Team.mp3",
            image: "./assets/img/m4u.jpg",
        },
        {
            name: "Trời Ơi",
            singer: "Lê Cát Trọng Lý",
            path: "./assets/music/Lê Cát Trọng Lý - Trời Ơi.mp3",
            image: "./assets/img/lecattrongly.jpg",
        },
        {
            name: "Thương",
            singer: "Lê Cát Trọng Lý",
            path: "./assets/music/Lê Cát Trọng Lý - Thương.mp3",
            image: "./assets/img/lecattrongly.jpg",
        },
        {
            name: "Tám Chữ Có",
            singer: "Lê Cát Trọng Lý",
            path: "./assets/music/Lê Cát Trọng Lý - Tám Chữ Có.mp3",
            image: "./assets/img/lecattrongly.jpg",
        },
        {
            name: "Nhiều Người Ôm Giấc Mơ",
            singer: "Lê Cát Trọng Lý",
            path: "./assets/music/Lê Cát Trọng Lý - Nhiều Người Ôm Giấc Mơ.mp3",
            image: "./assets/img/lecattrongly.jpg",
        },
        {
            name: "Giấc Mộng Lớn",
            singer: "Lê Cát Trọng Lý",
            path: "./assets/music/Lê Cát Trọng Lý - Giấc Mộng Lớn.mp3",
            image: "./assets/img/lecattrongly.jpg",
        },
        {
            name: "Đôi Bờ",
            singer: "Lê Cát Trọng Lý",
            path: "./assets/music/Lê Cát Trọng Lý - Đôi Bờ.mp3",
            image: "./assets/img/lecattrongly.jpg",
        },
        // {
        //     name: "",
        //     singer: "",
        //     path: "./assets/music/.mp3",
        //     image: "./assets/img/.jpg",
        // },
       ],

     render() {
        const htmls = this.songs.map((song, index) => {
            return `
            <li class="playlist__item" data-index="${index}">
                <div class="playlist__item-img">
                    <img src="${song.image}" alt="">
                </div>
                <div class="playlist__item-info">
                    <h3 class="playlist__item-name">
                        ${song.name}
                    </h3>
                    <p class="playlist__item-singer">
                        ${song.singer}
                    </p>
                </div>
                <div class="music-waves">
                    <span></span>
                    <span></span>
                    <span></span>
                    <span></span>
                    <span></span>
                </div>
        </li>
            `;
        });

        playlistList.innerHTML = htmls.join("");
    },

    activeSong() {
        const songs = $$(".playlist__item");
        const musicWaves = $$(".music-waves");
        songs.forEach((song, index) => {
            if (index === this.currentIndex) {
                song.classList.add("active");
                musicWaves[index].classList.add("active");
                song.scrollIntoView({
                    behavior: "smooth",
                    block: "center",
                    inline: "center",
                });
            } else {
                song.classList.remove("active");
                musicWaves[index].classList.remove("active");
            }
        });
    },

    defineProperties() {
        Object.defineProperty(this, "currentSong", {
            get: () => this.songs[this.currentIndex],
        });
    },

    timeFormat(seconds) {
        const date = new Date(null);
        date.setSeconds(seconds);
        return date.toISOString().slice(14, 19);
    },

    loadCurrentSong() {
        const _this = this;
        songName.textContent = this.currentSong.name;
        singerName.textContent = this.currentSong.singer;
        cdImg.src = this.currentSong.image;
        audio.src = this.currentSong.path;
        audio.volume = this.currentVolume;

        audio.onloadedmetadata = function () {
            songCurrentTime.textContent = _this.timeFormat(
                this.currentTime.toFixed(2)
            );
            songDuration.textContent = _this.timeFormat(
                this.duration.toFixed(2)
            );
        };
    },

    nextSong() {
        this.currentIndex++;
        if (this.currentIndex >= this.songs.length) {
            this.currentIndex = 0;
        }
        this.loadCurrentSong();
        this.activeSong();
    },

    prevSong() {
        this.currentIndex--;
        if (this.currentIndex < 0) {
            this.currentIndex = this.songs.length - 1;
        }
        this.loadCurrentSong();
        this.activeSong();
    },

    randomSong() {
        let newIndex;
        do {
            newIndex = Math.floor(Math.random() * this.songs.length);
        } while (songPlayedList.has(newIndex));
        this.currentIndex = newIndex;
        this.loadCurrentSong();
        songPlayedList.add(newIndex);
        if (songPlayedList.size === this.songs.length) {
            songPlayedList.clear();
            audio.play();
        }
        this.activeSong();
    },

    handleEvents() {
        const _this = this;

        // Xử lý quay cd
        const cdAnimate = cdImg.animate([{ transform: "rotate(360deg)" }], {
            duration: 10000,
            iterations: Infinity,
        });

        cdAnimate.pause();

        // Play + Pause
        btnPlay.onclick = function () {
            if (_this.isPlaying) {
                audio.pause();
            } else {
                audio.play();
            }
            _this.activeSong();
        };

        // Lắng nghe khi nhạc được chạy
        audio.onplay = function () {
            _this.isPlaying = true;
            btnPlay.classList.add("playing");
            cdAnimate.play();
        };

        // Lắng nghe khi nhạc dừng chạy
        audio.onpause = function () {
            _this.isPlaying = false;
            btnPlay.classList.remove("playing");
            cdAnimate.pause();
        };

        // Khi tiến độ bài hát thay đổi
        audio.ontimeupdate = function () {
            const progressPercent = (audio.currentTime / audio.duration) * 100;
            progressValue.style.width = progressPercent + "%";
        };

        // Xử lý thời current time và thanh tiến trình
        audio.ontimeupdate = function () {
            songCurrentTime.textContent = _this.timeFormat(this.currentTime);
            const progressPercent = (this.currentTime / this.duration) * 100;
            progressValue.style.width = progressPercent + "%";
        };

        // Xử lý khi tua bài hát
        progressBar.onmousedown = function (e) {
            //   e.offsetX: là độ dài khi click tua
            //   this.offsetWidth: là độ dài của thanh bài hát
            audio.currentTime = (e.offsetX / this.offsetWidth) * audio.duration;
            _this.isHoldProgressBar = true;
        };

        // Xử lý vừa kéo vừa giữ khi tua
        progressBar.onmousemove = function (e) {
            if (_this.isHoldProgressBar) {
                audio.currentTime =
                    (e.offsetX / this.offsetWidth) * audio.duration;
            }
        };

        // Xử lý Next songs
        btnNext.onclick = function () {
            if (_this.isRandom) {
                _this.randomSong();
            } else {
                _this.nextSong();
            }
            audio.play();
        };

        // Xử lý Previous songs
        btnPrev.onclick = function () {
            if (_this.isRandom) {
                _this.randomSong();
            } else {
                _this.prevSong();
            }
            audio.play();
        };

        // Xử lý random songs
        btnRandom.onclick = function () {
            _this.isRandom = !_this.isRandom;
            btnRandom.classList.toggle("active", _this.isRandom);
        };

        // Xử lý repeat songs
        btnRepeat.onclick = function () {
            _this.isRepeat = !_this.isRepeat;
            btnRepeat.classList.toggle("active", _this.isRepeat);
        };

        // Xử lý next bài hát khi audio ended
        audio.onended = function () {
            if (_this.isRepeat) {
                audio.play();
            } else {
                btnNext.click();
            }
        };

        // Xử lý bật / tắt playlist
        btnList.onclick = function () {
            playlist.classList.add("openList");
            setTimeout(() => {
                _this.activeSong();
            }, 1000);
        };

        btnClose.onclick = function () {
            playlist.classList.remove("openList");
        };

        // Xử lý khi click songs
        playlistList.onclick = function (e) {
            const songNode = e.target.closest(".playlist__item:not(.active)");
            if (songNode) {
                _this.currentIndex = Number(songNode.dataset.index);
                _this.loadCurrentSong();
                _this.activeSong();
                audio.play();
            }
        };

        // Xử lý nút volume
        volumeBtn.onclick = function () {
            _this.isMute = !_this.isMute;
            this.classList.toggle("active", _this.isMute);
            if (_this.isMute) audio.volume = 0;
            else audio.volume = _this.currentVolume;
        };

        // Xử lý thanh volume
        volumeBar.onmousedown = function (e) {
            if (_this.isHoldVolumeBar) {
                //   e.offsetX: là độ dài khi click tua
                //   this.offsetWidth: là độ dài của thanh bài hát
                if (e.offsetX >= 0 && e.offsetX <= this.offsetWidth) {
                    _this.currentVolume = (
                        e.offsetX / this.offsetWidth
                    ).toFixed(2);
                    audio.volume = _this.currentVolume;
                    volumeValue.style.width = audio.volume * 100 + "%";
                }
            }
            _this.isHoldVolumeBar = true;
        };

        volumeBar.onmousemove = function (e) {
            if (_this.isHoldVolumeBar) {
                if (e.offsetX >= 0 && e.offsetX <= this.offsetWidth) {
                    _this.currentVolume = (
                        e.offsetX / this.offsetWidth
                    ).toFixed(2);
                    audio.volume = _this.currentVolume;
                    volumeValue.style.width = audio.volume * 100 + "%";
                }
            }
        };

        audio.onvolumechange = function () {
            if (audio.volume === 0) {
                volumeMute.classList.add("active");
                volumeHigh.classList.remove("active");
                volumeLow.classList.remove("active");
                volumeValue.style.width = 0;
            } else if (audio.volume > 0 && audio.volume < 0.3) {
                volumeLow.classList.add("active");
                volumeHigh.classList.remove("active");
                volumeMute.classList.remove("active");
                volumeValue.style.width = this.volume * 100 + "%";
            } else {
                volumeHigh.classList.add("active");
                volumeLow.classList.remove("active");
                volumeMute.classList.remove("active");
                volumeValue.style.width = this.volume * 100 + "%";
            }
        };

        window.onmouseup = function () {
            // Đặt biến này để có thể vừa giữ vừa kéo được khi tua
            _this.isHoldProgressBar = false;
            _this.isHoldVolumeBar = false;
        };
    },

    start() {
        // Định nghĩa các thuộc tính cho Object
        this.defineProperties();

        //Lắng nghe / xử lý các sự kiện (DOM events)
        this.handleEvents();

        // Tải thông tin bài hát đầu tiên vào UI khi chạy ứng dụng
        this.loadCurrentSong();

        // Render playlist
        this.render();
    },
};

app.start();
// Bật tắt Playlist

// NÚT CUỘN XUỐNG CUỐI PLAYLIST + ẨN KHI ĐÃ Ở DƯỚI
setTimeout(() => {
    const scrollBtn = document.querySelector('.scroll-to-bottom');
    const playlistContainer = document.querySelector('.playlist');
    const playlistList = document.querySelector('.playlist__list');

    if (!scrollBtn || !playlistList) return;

    // Click → cuộn mượt xuống cuối
    scrollBtn.addEventListener('click', () => {
        playlistList.scrollTo({
            top: playlistList.scrollHeight,
            behavior: 'smooth'
        });
    });

    // Tự động ẩn nút khi đã cuộn gần cuối (rất pro!)
    playlistList.addEventListener('scroll', () => {
        const isNearBottom = playlistList.scrollTop + playlistList.clientHeight >= playlistList.scrollHeight - 100;

        if (isNearBottom) {
            scrollBtn.classList.add('hidden');
        } else {
            scrollBtn.classList.remove('hidden');
        }
    });

    // Khi mở playlist → hiện nút và kiểm tra vị trí
    document.querySelector('.list-icon')?.addEventListener('click', () => {
        setTimeout(() => {
            scrollBtn.classList.remove('hidden');
            // Nếu đang ở trên cùng → hiện nút
            if (playlistList.scrollTop < 100) {
                scrollBtn.style.opacity = '0.8';
            }
        }, 600);
    });

}, 1000);

// BẤM VÀO "MY PLAYLIST" → CUỘN LÊN ĐẦU DANH SÁCH (SIÊU TIỆN!)
setTimeout(() => {
    const playlistTitle = document.querySelector('.playlist-title');
    const playlistList = document.querySelector('.playlist__list');

    if (!playlistTitle || !playlistList) return;

    playlistTitle.addEventListener('click', () => {
        playlistList.scrollTo({
            top: 0,
            behavior: 'smooth'
        });

        // Bonus: Tự động focus vào ô tìm kiếm luôn (rất pro)
        setTimeout(() => {
            document.getElementById('playlistSearch')?.focus();
        }, 300);
    });

}, 1000);

// ==================== SHUFFLE + REPEAT ====================
setTimeout(() => {
    const btnRepeat = $(".btn__repeat");
    const btnShuffle = $(".btn__shuffle");

    if (!btnRepeat || !btnShuffle) return;

    let repeatMode = 0; // 0: off | 1: repeat all | 2: repeat one

    // Cập nhật UI
    const updateUI = () => {
        // Repeat
        btnRepeat.classList.toggle("active", repeatMode > 0);
        btnRepeat.classList.toggle("repeat-one", repeatMode === 2);

        // Shuffle
        btnShuffle.classList.toggle("active", app.isRandom);
    };

    // Click Repeat
    btnRepeat.onclick = () => {
        repeatMode = (repeatMode + 1) % 3;
        app.isRepeat = repeatMode === 1;
        app.isRepeat1 = repeatMode === 2;

        // Tắt shuffle nếu bật repeat one
        if (repeatMode === 2 && app.isRandom) {
            app.isRandom = false;
        }
        updateUI();
    };

    // Click Shuffle
    btnShuffle.onclick = () => {
        app.isRandom = !app.isRandom;
        // Tắt repeat one nếu bật shuffle
        if (app.isRandom && repeatMode === 2) {
            repeatMode = 0;
        }
        updateUI();
    };

    // Khi hết bài → xử lý đúng chế độ
    audio.onended = () => {
        if (repeatMode === 2) {
            audio.currentTime = 0;
            audio.play();
        } else if (repeatMode === 1 || app.isRandom) {
            btnNext.click(); // Dùng click để kích hoạt logic next/random
        } else if (app.currentIndex === app.songs.length - 1) {
            audio.pause();
        } else {
            btnNext.click();
        }
    };

    // Khởi động UI lần đầu
    updateUI();
}, 500);

// ==================== SLEEP TIMER ====================

setTimeout(() => {

    const sleepWrapper = document.querySelector('.sleep-wrapper');
    const regularBtn = document.querySelector('.regular-btn');
    const solidBtn = document.querySelector('.solid-btn');
    const sleepMenu = document.querySelector('.sleep-menu');
    const sleepOptions = document.querySelectorAll('.sleep-option');

    if (
        !sleepWrapper ||
        !regularBtn ||
        !solidBtn ||
        !sleepMenu
    ) {
        console.log('Không tìm thấy sleep timer');
        return;
    }

    let sleepTimer = null;

    // MỞ MENU
    function openMenu(e) {
        e.stopPropagation();
        sleepMenu.classList.toggle('show');
    }

    regularBtn.addEventListener('click', openMenu);
    solidBtn.addEventListener('click', openMenu);

    // CLICK NGOÀI → ĐÓNG

    document.addEventListener('click', (e) => {
        if (!e.target.closest('.sleep-wrapper')) {
            sleepMenu.classList.remove('show');
        }
    });

    // CHỌN THỜI GIAN
    sleepOptions.forEach(btn => {

        btn.addEventListener('click', () => {
            const minutes = Number(btn.dataset.time);

            // Xóa timer cũ
            clearTimeout(sleepTimer);

            // Xóa selected cũ
            document.querySelectorAll('.sleep-option')
                .forEach(item => item.classList.remove('selected'));

            // TẮT HẸN GIỜ

            if (minutes === 0) {

                sleepTimer = null;

                // Đổi về regular
                sleepWrapper.classList.remove('sleep-active');

                // Ẩn menu
                sleepMenu.classList.remove('show');
                console.log('Đã tắt hẹn giờ');
                return;
            }

            // Highlight option
            btn.classList.add('selected');

            // Đổi sang solid
            sleepWrapper.classList.add('sleep-active');

            // TIMER
            sleepTimer = setTimeout(() => {

                // Dừng nhạc
                audio.pause();

                // Reset timer
                sleepTimer = null;

                // Đổi icon về regular
                sleepWrapper.classList.remove('sleep-active');

                // Xóa selected
                document.querySelectorAll('.sleep-option')
                    .forEach(item => item.classList.remove('selected'));

                // Đóng menu
                sleepMenu.classList.remove('show');
                console.log('Sleep timer finished');
            }, minutes * 60 * 1000);

            // Ẩn menu
            sleepMenu.classList.remove('show');
            console.log(`Sleep timer: ${minutes} phút`);
        });
    });
}, 500);

// ==================== MEDIA SESSION + NOW PLAYING FIX ====================
window.addEventListener('DOMContentLoaded', () => {
    const audio = document.getElementById('audio');

    if (!audio) return;

    // MEDIA SESSION
    function updateMediaSession() {
        if (!('mediaSession' in navigator)) return;
        const song = app.songs[app.currentIndex];
        if (!song) return;

        // Metadata
        navigator.mediaSession.metadata = new MediaMetadata({
            title: song.name || 'Đang phát',
            artist: song.singer || 'Music Player',
            album: 'My Playlist',

            artwork: [
                {
                    src: song.image || 'img/default.jpg',
                    sizes: '96x96',
                    type: 'image/jpeg'
                },
                {
                    src: song.image || 'img/default.jpg',
                    sizes: '192x192',
                    type: 'image/jpeg'
                },
                {
                    src: song.image || 'img/default.jpg',
                    sizes: '512x512',
                    type: 'image/jpeg'
                }
            ]
        });

        // QUAN TRỌNG CHO ANDROID

        navigator.mediaSession.playbackState =
            audio.paused ? 'paused' : 'playing';

        // POSITION STATE
        if (
            'setPositionState' in navigator.mediaSession &&
            audio.duration
        ) {
            try {
                navigator.mediaSession.setPositionState({
                    duration: audio.duration,
                    playbackRate: audio.playbackRate,
                    position: audio.currentTime
                });
            } catch (e) {}
        }

        // ACTION HANDLERS

        navigator.mediaSession.setActionHandler('play', async () => {
            await audio.play();
        });

        navigator.mediaSession.setActionHandler('pause', () => {
            audio.pause();
        });

        navigator.mediaSession.setActionHandler('nexttrack', async () => {
            if (app.isRandom) {
                app.randomSong();
            } else {
                app.nextSong();
            }
            await audio.play();
            updateMediaSession();
            updateNowPlayingScreen();
        });

        navigator.mediaSession.setActionHandler('previoustrack', async () => {
            if (app.isRandom) {
                app.randomSong();
            } else {
                app.prevSong();
            }
            await audio.play();
            updateMediaSession();
            updateNowPlayingScreen();
        });

        // BỎ NÚT ±10s
        try {
            navigator.mediaSession.setActionHandler(
                'seekforward',
                null
            );
            navigator.mediaSession.setActionHandler(
                'seekbackward',
                null
            );
        } catch (e) {}
    }

    // NOW PLAYING
    function updateNowPlayingScreen() {
        const song = app.songs[app.currentIndex];
        if (!song) return;

        // Thumb
        document.querySelectorAll(
            '.now-playing-thumb, .cd-thumb, .now-playing img'
        ).forEach(img => {
            img.src = song.image || 'img/default.jpg';
            img.style.opacity = '1';
        });

        // Title
        document.querySelectorAll(
            '.now-playing-info h3, .song-name'
        ).forEach(el => {
            el.textContent = song.name;
        });

        // Singer
        document.querySelectorAll(
            '.now-playing-info p, .song-singer'
        ).forEach(el => {
            el.textContent = song.singer;
        });

    }

    // UPDATE REALTIME
    audio.addEventListener('play', () => {
        updateMediaSession();
    });

    audio.addEventListener('pause', () => {
        updateMediaSession();
    });

    audio.addEventListener('loadedmetadata', () => {
        updateMediaSession();
    });

    audio.addEventListener('timeupdate', () => {
        if (
            'mediaSession' in navigator &&
            'setPositionState' in navigator.mediaSession &&
            audio.duration
        ) {
            try {

                navigator.mediaSession.setPositionState({
                    duration: audio.duration,
                    playbackRate: audio.playbackRate,
                    position: audio.currentTime
                });
            } catch (e) {}
        }
    });

    // OVERRIDE APP FUNCTIONS
    const originalNextSong = app.nextSong;
    const originalPrevSong = app.prevSong;
    const originalLoadSong = app.loadCurrentSong;

    // NEXT
    app.nextSong = function () {
        originalNextSong.call(this);
        setTimeout(() => {
            updateMediaSession();
            updateNowPlayingScreen();
        }, 100);
    };

    // PREV
    app.prevSong = function () {
        originalPrevSong.call(this);
        setTimeout(() => {
            updateMediaSession();
            updateNowPlayingScreen();
        }, 100);

    };

    // LOAD SONG
    app.loadCurrentSong = function () {
        originalLoadSong.call(this);
        setTimeout(() => {
            updateMediaSession();
            updateNowPlayingScreen();
        }, 200);
    };

    // OBSERVER FIX
    const observer = new MutationObserver(() => {
        if (
            document.querySelector(
                '.now-playing.active, .now-playing.show'
            )
        ) {
            updateNowPlayingScreen();
        }
    });

    document.querySelectorAll(
        '.now-playing, .tab-item'
    ).forEach(el => {
        observer.observe(el, {
            attributes: true,
            attributeFilter: ['class']
        });
    });

    // INIT
    updateMediaSession();
    updateNowPlayingScreen();
});
