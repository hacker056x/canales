// ────────────────────────────────────────────────
//  LISTA DE CANALES
// ────────────────────────────────────────────────
const channels = [
    {"name": "ESPN HD", "logo": "https://posters.hyloft.online/1727984938429.png", "url": "https://tv.topmediatv.net:25463/live/TopMediaWeb/bOteTR8ED1/447.m3u8", "category": "Argentina", "desc": ""},
    {"name": "FOX SPORTS HD", "logo": "https://posters.hyloft.online/1728331267466.png", "url": "https://tv.topmediatv.net:25463/live/TopMediaWeb/bOteTR8ED1/459.m3u8", "category": "Argentina", "desc": ""},
    {"name": "FOX SPORTS 3 HD", "logo": "https://posters.hyloft.online/1705791961383.png", "url": "https://tv.topmediatv.net:25463/live/TopMediaWeb/bOteTR8ED1/458.m3u8", "category": "Argentina", "desc": ""},
    {"name": "TYC SPORTS HD", "logo": "https://posters.hyloft.online/1705792707148.png", "url": "https://tv.topmediatv.net:25463/live/TopMediaWeb/bOteTR8ED1/380.m3u8", "category": "Argentina", "desc": ""},
    {"name": "CORAL TV", "logo": "https://posters.hyloft.online/1712590145296.png", "url": "https://tv.mediacp.eu:8081/coraltv/index.m3u8", "category": "Bolivia", "desc": ""},
    {"name": "SPORTSNET ONE HD", "logo": "https://posters.hyloft.online/1585204865305.png", "url": "https://tv.topmediatv.net:25463/live/TopMediaWeb/bOteTR8ED1/531.m3u8", "category": "Canada", "desc": ""},
    {"name": "SPORTSNET EAST HD", "logo": "https://posters.hyloft.online/1585204061560.png", "url": "https://tv.topmediatv.net:25463/live/TopMediaWeb/bOteTR8ED1/533.m3u8", "category": "Canada", "desc": ""},
    {"name": "SPORTSNET PACIFIC HD", "logo": "https://posters.hyloft.online/1585204613174.png", "url": "https://tv.topmediatv.net:25463/live/TopMediaWeb/bOteTR8ED1/536.m3u8", "category": "Canada", "desc": ""},
    {"name": "SPORTSNET WORLD HD", "logo": "https://posters.hyloft.online/1585204554475.png", "url": "https://tv.topmediatv.net:25463/live/TopMediaWeb/bOteTR8ED1/537.m3u8", "category": "Canada", "desc": ""},
    {"name": "CNN HD", "logo": "https://posters.hyloft.online/1696892891230.png", "url": "https://tv.topmediatv.net:25463/live/TopMediaWeb/bOteTR8ED1/564.m3u8", "category": "Chile", "desc": ""},
    {"name": "ESPN 4 HD", "logo": "https://posters.hyloft.online/1696893533515.png", "url": "https://tv.topmediatv.net:25463/live/TopMediaWeb/bOteTR8ED1/612.m3u8", "category": "Chile", "desc": ""},
    {"name": "MEGA HD", "logo": "https://posters.hyloft.online/1696907584347.jpg", "url": "https://tv.topmediatv.net:25463/live/TopMediaWeb/bOteTR8ED1/581.m3u8", "category": "Chile", "desc": ""},
    {"name": "CARACOL HD", "logo": "https://posters.hyloft.online/1732153061463.png", "url": "https://tv.topmediatv.net:25463/live/TopMediaWeb/bOteTR8ED1/2.m3u8", "category": "Colombia", "desc": ""},
    {"name": "CARACOL INT HD", "logo": "https://posters.hyloft.online/1606870464386.png", "url": "https://tv.topmediatv.net:25463/live/TopMediaWeb/bOteTR8ED1/607.m3u8", "category": "Colombia", "desc": ""},
    {"name": "TRO HD", "logo": "https://posters.hyloft.online/1705794856388.png", "url": "https://tv.topmediatv.net:25463/live/TopMediaWeb/bOteTR8ED1/613.m3u8", "category": "Colombia", "desc": ""},
    {"name": "TVN GLOBAL", "logo": "https://posters.hyloft.online/1712664529231.jpeg", "url": "https://5ab772334c39c.streamlock.net/live-teleislas/teleislas/playlist.m3u8", "category": "Colombia", "desc": ""},
    {"name": "MAS CICLISMO", "logo": "https://posters.hyloft.online/1712667624474.jpeg", "url": "http://k4.usastreams.com/videotour/videotour/playlist.m3u8", "category": "Costa Rica", "desc": ""},
    {"name": "METAVERSUS", "logo": "https://posters.hyloft.online/1712667386430.png", "url": "https://s1.tvdatta.com:3582/live/telesurlive.m3u8", "category": "Costa Rica", "desc": ""},
    {"name": "MULTIZONAS", "logo": "https://posters.hyloft.online/1712667178274.png", "url": "https://59ef525c24caa.streamlock.net/tvurbano/tvurbano/playlist.m3u8", "category": "Costa Rica", "desc": ""},
    {"name": "TIGO SPORTS HD", "logo": "https://posters.hyloft.online/1580789755491.png", "url": "https://s1.tvdatta.com:3582/live/telesurlive.m3u8", "category": "Costa Rica", "desc": ""},
    {"name": "TELESUR", "logo": "https://posters.hyloft.online/1712666178484.png", "url": "https://s1.tvdatta.com:3582/live/telesurlive.m3u8", "category": "Costa Rica", "desc": ""},
    {"name": "TELESISTEMA", "logo": "https://posters.hyloft.online/1712666394512.jpeg", "url": "https://59ef525c24caa.streamlock.net/telebrunca/telebrunca/playlist.m3u8", "category": "Costa Rica", "desc": ""},
    {"name": "TELE UNO", "logo": "https://posters.hyloft.online/1712666523444.jpeg", "url": "http://tv.teleunotv.cr:1935/TVUNO/TVUNO/playlist.m3u8", "category": "Costa Rica", "desc": ""},
    {"name": "TV CURRE", "logo": "https://posters.hyloft.online/1712665889329.png", "url": "http://tv.teleunotv.cr:1935/TVUNO/TVUNO/playlist.m3u8", "category": "Costa Rica", "desc": ""},
    {"name": "QUINCE UCR", "logo": "https://posters.hyloft.online/1712666796487.png", "url": "https://cloudvideo.servers10.com:8081/8230/index.m3u8", "category": "Costa Rica", "desc": ""},
    {"name": "ZURQUI", "logo": "https://posters.hyloft.online/1712665608229.png", "url": "https://videoserver.tmcreativos.com:19360/gesfnvpamn/gesfnvpamn.m3u8", "category": "Costa Rica", "desc": ""},
    {"name": "PRENSA LATINA HD", "logo": "https://posters.hyloft.online/1750643928303.png", "url": "https://eu1.servers10.com:8081/8192/tracks-v1a1/mono.m3u8", "category": "Cuba", "desc": ""},
    {"name": "AMERICA TV HD", "logo": "https://posters.hyloft.online/1547756318331.png", "url": "https://tv.topmediatv.net:25463/live/TopMediaWeb/bOteTR8ED1/1.m3u8", "category": "Cuba", "desc": ""},
    {"name": "CUBAVISION INT HD", "logo": "https://posters.hyloft.online/1547758544277.png", "url": "https://tv.topmediatv.net:25463/live/TopMediaWeb/bOteTR8ED1/590.m3u8", "category": "Cuba", "desc": ""},
    {"name": "MEGA TV HD", "logo": "https://posters.hyloft.online/1547758628203.png", "url": "https://tv.topmediatv.net:25463/live/TopMediaWeb/bOteTR8ED1/15.m3u8", "category": "Cuba", "desc": ""},
    {"name": "RADIO RELOJ HD", "logo": "https://posters.hyloft.online/1547762859551.png", "url": "https://tv.topmediatv.net:25463/live/TopMediaWeb/bOteTR8ED1/595.m3u8", "category": "Cuba", "desc": ""},
    {"name": "TV MARTI HD", "logo": "https://posters.hyloft.online/1547763152491.png", "url": "https://tv.topmediatv.net:25463/live/TopMediaWeb/bOteTR8ED1/636.m3u8", "category": "Cuba", "desc": ""},
    {"name": "CAPRICHO TV", "logo": "https://posters.hyloft.online/1712705155405.png", "url": "https://tvdatta.com:3578/live/antenaunolive.m3u8", "category": "Ecuador", "desc": ""},
    {"name": "DTVS HD", "logo": "https://posters.hyloft.online/", "url": "https://live.obslivestream.com/sonoondatv/index.m3u8", "category": "Ecuador", "desc": ""},
    {"name": "ECUAVISA", "logo": "https://posters.hyloft.online/1712705640438.png", "url": "https://eu1.servers10.com:8081/8108/index.m3u8", "category": "Ecuador", "desc": ""},
    {"name": "EDUCA TV", "logo": "https://posters.hyloft.online/1712706033458.png", "url": "https://vid2.ecuamedia.net/educatv/live/playlist.m3u8", "category": "Ecuador", "desc": ""},
    {"name": "INFINITA", "logo": "https://posters.hyloft.online/1712706327256.png", "url": "https://s2.tvdatta.com:3753/hybrid/play.m3u8", "category": "Ecuador", "desc": ""},
    {"name": "Canal 2 HD", "logo": "https://posters.hyloft.online/1578010305269.png", "url": "https://tv.topmediatv.net:25463/live/TopMediaWeb/bOteTR8ED1/621.m3u8", "category": "El Savador", "desc": ""},
    {"name": "Canal 6 HD", "logo": "https://posters.hyloft.online/1578011239343.png", "url": "https://tv.topmediatv.net:25463/live/TopMediaWeb/bOteTR8ED1/623.m3u8", "category": "El Savador", "desc": ""},
    {"name": "KANAL D DRAMA", "logo": "https://posters.hyloft.online/1712675125148.jpg", "url": "https://cdn-uw2-prod.tsv2.amagi.tv/linear/amg01602-themahqfrance-vivekanald-samsungspain/playlist.m3u8", "category": "El Savador", "desc": ""},
    {"name": "TVES CANAL 10 HD", "logo": "https://posters.hyloft.online/1712675011247.png", "url": "https://tv.topmediatv.net:25463/live/TopMediaWeb/bOteTR8ED1/627.m3u8", "category": "El Savador", "desc": ""},
    {"name": "TV DAJA", "logo": "https://posters.hyloft.online/1712674260523.jpeg", "url": "https://rdn.essastream.com:3388/live/dajatvlive.m3u8", "category": "El Savador", "desc": ""},
    {"name": "CANAL MALAGA HD", "logo": "https://posters.hyloft.online/1750275847487.png", "url": "http://canalmalaga-tv-live.flumotion.com/playlist.m3u8", "category": "España", "desc": ""},
    {"name": "INTERALMERIA TV", "logo": "https://posters.hyloft.online/1750276098426.png", "url": "http://interalmeria.tv/directo/live.m3u8", "category": "España", "desc": ""},
    {"name": "RIBERA TV", "logo": "https://posters.hyloft.online/1750277536305.png", "url": "http://common01.todostreaming.es/live/ribera-livestream.m3u8", "category": "España", "desc": ""},
    {"name": "24 Horas", "logo": "https://posters.hyloft.online/1753219653150.png", "url": "https://tv.topmediatv.net:25463/live/TopMediaWeb/bOteTR8ED1/12622.m3u8", "category": "España", "desc": ""},
    {"name": "ANTENA 3 FHD", "logo": "https://posters.hyloft.online/1547764643405.png", "url": "https://tv.topmediatv.net:25463/live/TopMediaWeb/bOteTR8ED1/68.m3u8", "category": "España", "desc": ""},
    {"name": "ANTENA 3 INT HD", "logo": "https://posters.hyloft.online/1676417114291.png", "url": "https://tv.topmediatv.net:25463/live/TopMediaWeb/bOteTR8ED1/615.m3u8", "category": "España", "desc": ""},
    {"name": "AXN White HD", "logo": "https://posters.hyloft.online/1705869678329.png", "url": "https://tv.topmediatv.net:25463/live/TopMediaWeb/bOteTR8ED1/651.m3u8", "category": "España", "desc": ""},
    {"name": "BARCA TV HD", "logo": "https://posters.hyloft.online/1683573582269.png", "url": "https://tv.topmediatv.net:25463/live/TopMediaWeb/bOteTR8ED1/100.m3u8", "category": "España", "desc": ""},
    {"name": "CAZA Y PEZCA HD", "logo": "https://posters.hyloft.online/1705871344570.png", "url": "https://tv.topmediatv.net:25463/live/TopMediaWeb/bOteTR8ED1/367.m3u8", "category": "España", "desc": ""},
    {"name": "DAZN F1 HD", "logo": "https://posters.hyloft.online/1683572667276.png", "url": "https://tv.topmediatv.net:25463/live/TopMediaWeb/bOteTR8ED1/374.m3u8", "category": "España", "desc": ""},
    {"name": "LASEXTA HD", "logo": "https://posters.hyloft.online/1683572554452.png", "url": "https://tv.topmediatv.net:25463/live/TopMediaWeb/bOteTR8ED1/620.m3u8", "category": "España", "desc": ""},
    {"name": "REAL MADRID TV HD", "logo": "https://posters.hyloft.online/1683572003360.png", "url": "https://tv.topmediatv.net:25463/live/TopMediaWeb/bOteTR8ED1/121.m3u8", "category": "España", "desc": ""},
    {"name": "TELECINCO HD", "logo": "https://posters.hyloft.online/1749308399581.png", "url": "https://tv.topmediatv.net:25463/live/TopMediaWeb/bOteTR8ED1/12338.m3u8", "category": "España", "desc": ""},
    {"name": "Island TV", "logo": "https://posters.hyloft.online/1547833233580.png", "url": "https://5790d294af2dc.streamlock.net/8124/8124/playlist.m3u8", "category": "Haiti", "desc": ""},
    {"name": "Radio Tele Caraibes", "logo": "https://posters.hyloft.online/1555381579188.png", "url": "https://haititivi.com/website/haitinews/index.m3u8", "category": "Haiti", "desc": ""},
    {"name": "TCH", "logo": "https://posters.hyloft.online/1555381594388.png", "url": "https://uni01rtmp.tulix.tv/4vehtv/4vehtv-firetv/playlist.m3u8", "category": "Haiti", "desc": ""},
    {"name": "Showbiz TV", "logo": "https://posters.hyloft.online/1555381611157.png", "url": "https://video1.getstreamhosting.com:1936/8055/8055/playlist.m3u8", "category": "Haiti", "desc": ""},
    {"name": "TELEMIX", "logo": "https://posters.hyloft.online/1712762300433.png", "url": "https://haititivi.com/haiti/telemix1/index.m3u8", "category": "Haiti", "desc": ""},
    {"name": "TV PANOU", "logo": "https://posters.hyloft.online/1712762077176.jpeg", "url": "https://uni01rtmp.tulix.tv/4vehtv/4vehtv-firetv/playlist.m3u8", "category": "Haiti", "desc": ""},
    {"name": "Tele Mix", "logo": "https://posters.hyloft.online/1555381626199.png", "url": "https://video1.getstreamhosting.com:1936/8055/8055/playlist.m3u8", "category": "Haiti", "desc": ""},
    {"name": "Tele Metropole", "logo": "https://posters.hyloft.online/1555381641557.png", "url": "https://5790d294af2dc.streamlock.net/8124/8124/playlist.m3u8", "category": "Haiti", "desc": ""},
    {"name": "HAITI NEWS CHANNEL", "logo": "https://posters.hyloft.online/1712761720301.png", "url": "https://haititivi.com/website/haitinews/index.m3u8", "category": "Haiti", "desc": ""},
    {"name": "RADIO TELE PLANET COMPASS", "logo": "https://posters.hyloft.online/1712761605588.jpg", "url": "https://haititivi.com/website/haitinews/index.m3u8", "category": "Haiti", "desc": ""},
    {"name": "CANAL 5 HD", "logo": "https://posters.hyloft.online/1705886366309.png", "url": "https://tv.topmediatv.net:25463/live/TopMediaWeb/bOteTR8ED1/644.m3u8", "category": "Honduras", "desc": ""},
    {"name": "TV CENTRO 27.2", "logo": "https://posters.hyloft.online/1712759293258.jpeg", "url": "https://cloud2.streaminglivehd.com:1936/8004/8004/playlist.m3u8", "category": "Honduras", "desc": ""},
    {"name": "TV CENTRO", "logo": "https://posters.hyloft.online/1712759081576.png", "url": "https://cloud2.streaminglivehd.com:1936/8032/8032/playlist.m3u8", "category": "Honduras", "desc": ""},
    {"name": "TELEVISION METROPOLIS19.2", "logo": "https://posters.hyloft.online/1712759503335.jpeg", "url": "https://5e85d90130e77.streamlock.net/6014/6014/playlist.m3u8", "category": "Honduras", "desc": ""},
    {"name": "BOOGLE BOLLYWOOD HD", "logo": "https://posters.hyloft.online/1704430216490.jpg", "url": "https://xlbor37ydvaj-hls-live.wmncdn.net/firstindianewstv1/live.stream/index.m3u8", "category": "India", "desc": ""},
    {"name": "CHANNEL Y HD", "logo": "https://posters.hyloft.online/1704430425507.png", "url": "https://indiatodaylive.akamaized.net/hls/live/2014320/indiatoday/indiatodaylive/playlist.m3u8", "category": "India", "desc": ""},
    {"name": "TV PUNJAB HD", "logo": "https://posters.hyloft.online/1704429755428.png", "url": "https://d7x8z4yuq42qn.cloudfront.net/index_7.m3u8", "category": "India", "desc": ""},
    {"name": "PTN 24 HD", "logo": "https://posters.hyloft.online/1704429998367.png", "url": "http://103.85.204.205:1935/VISIONMEDIA/live/playlist.m3u8", "category": "India", "desc": ""},
    {"name": "TRIBE TV", "logo": "https://posters.hyloft.online/1712796371274.png", "url": "https://server.livelegitpro.in:9899/tribetv/tribetv/index.m3u8", "category": "India", "desc": ""},
    {"name": "TV9 BANGLA", "logo": "https://posters.hyloft.online/1712796180455.png", "url": "https://dyjmyiv3bp2ez.cloudfront.net/pub-iotv9banaen8yq/liveabr/playlist.m3u8", "category": "India", "desc": ""},
    {"name": "TV9 BHARATVARSH", "logo": "https://posters.hyloft.online/1712796081166.png", "url": "https://dyjmyiv3bp2ez.cloudfront.net/pub-iotv9hinjzgtpe/liveabr/playlist.m3u8", "category": "India", "desc": ""},
    {"name": "TV9 GUJARATI", "logo": "https://posters.hyloft.online/1712795962274.jpeg", "url": "https://dyjmyiv3bp2ez.cloudfront.net/pub-iotv9guj3ki8lu/liveabr/playlist.m3u8", "category": "India", "desc": ""},
    {"name": "TV9 Kannada", "logo": "https://posters.hyloft.online/", "url": "https://dyjmyiv3bp2ez.cloudfront.net/pub-iotv9kanmo6oiq/liveabr/playlist.m3u8", "category": "India", "desc": ""},
    {"name": "TV9 MARATHI", "logo": "https://posters.hyloft.online/1712795565179.jpg", "url": "https://dyjmyiv3bp2ez.cloudfront.net/pub-iotv9marlygv8h/liveabr/playlist.m3u8", "category": "India", "desc": ""},
    {"name": "TV9 TELUGU", "logo": "https://posters.hyloft.online/1712795441544.jpg", "url": "https://dyjmyiv3bp2ez.cloudfront.net/pub-iotv9telcmjhcs/liveabr/playlist.m3u8", "category": "India", "desc": ""},
    {"name": "TAMIL VISION HD", "logo": "https://posters.hyloft.online/1704430611294.png", "url": "https://6n3yope4d9ok-hls-live.5centscdn.com/vaanavil/TV.stream/playlist.m3u8", "category": "India", "desc": ""},
    {"name": "VAANAVIL", "logo": "https://posters.hyloft.online/1712795089467.png", "url": "https://6n3yope4d9ok-hls-live.5centscdn.com/vaanavil/TV.stream/playlist.m3u8", "category": "India", "desc": ""},
    {"name": "VISION", "logo": "https://posters.hyloft.online/1712794938311.jpeg", "url": "http://103.85.204.205:1935/VISIONMEDIA/live/playlist.m3u8", "category": "India", "desc": ""},
    {"name": "2 TV HD", "logo": "https://posters.hyloft.online/1572106096168.jpg", "url": "http://wms.shared.streamshow.it/italia2/mp4:italia2/playlist.m3u8", "category": "Italy", "desc": ""},
    {"name": "ALTO ADIGE TV HD", "logo": "https://posters.hyloft.online/1572106326310.jpg", "url": "https://5f204aff97bee.streamlock.net/AltoAdigeTV/livestream/chunklist_w916461592.m3u8", "category": "Italy", "desc": ""},
    {"name": "ANTENNA TRE NORDEST HD", "logo": "https://posters.hyloft.online/", "url": "https://5929b138b139d.streamlock.net/12TVParma/livestream/playlist.m3u8", "category": "Italy", "desc": ""},
    {"name": "CAFETV24 VENETO OPT 1 HD", "logo": "https://posters.hyloft.online/1572106504243.jpg", "url": "https://stream6-rai-it.akamaized.net/live/uninettuno/playlist.m3u8", "category": "Italy", "desc": ""},
    {"name": "CANALE 10 HD", "logo": "https://posters.hyloft.online/", "url": "https://5929b138b139d.streamlock.net/CompanyTV/smil:CompanyTV.smil/master.m3u8", "category": "Italy", "desc": ""},
    {"name": "CANALE 7 HD", "logo": "https://posters.hyloft.online/1572110110197.jpg", "url": "http://wms.shared.streamshow.it:1935/canale7/canale7/live.m3u8", "category": "Italy", "desc": ""},
    {"name": "CANALE 8 HD", "logo": "https://posters.hyloft.online/1572110206530.jpg", "url": "https://5f22d76e220e1.streamlock.net/ditv80/ditv80/playlist.m3u8", "category": "Italy", "desc": ""},
    {"name": "COMPANY TV HD", "logo": "https://posters.hyloft.online/1572110349473.jpg", "url": "https://5f22d76e220e1.streamlock.net/EntellaTV/EntellaTV/playlist.m3u8", "category": "Italy", "desc": ""},
    {"name": "EDEN TV 86 HD", "logo": "https://posters.hyloft.online/1572110431432.png", "url": "http://wms.shared.streamshow.it/esperiatv/esperiatv/playlist.m3u8", "category": "Italy", "desc": ""},
    {"name": "ESPERIA TV 18 CALABRIA HD", "logo": "https://posters.hyloft.online/1572110589287.jpg", "url": "http://wms.shared.streamshow.it/esperiatv/esperiatv/playlist.m3u8", "category": "Italy", "desc": ""},
    {"name": "FOX CRIME HD", "logo": "https://posters.hyloft.online/1572110657233.png", "url": "https://umbriatv.stream.rubidia.it:8083/live/umbriatv/playlist.m3u8", "category": "Italy", "desc": ""},
    {"name": "LA 7 HD", "logo": "https://posters.hyloft.online/1572110737158.png", "url": "https://5f22d76e220e1.streamlock.net/eurotv/eurotv/playlist.m3u8", "category": "Italy", "desc": ""},
    {"name": "NAT GEOGRAPHIC HD", "logo": "https://posters.hyloft.online/1572110835342.png", "url": "https://media2021.rtvweb.com/giovannipaolotv/web/playlist.m3u8", "category": "Italy", "desc": ""},
    {"name": "OTTO FM TV", "logo": "https://posters.hyloft.online/1572110882188.jpeg", "url": "https://6zklxkbbdw9b-hls-live.mariatvcdn.it/msmotor/2f759512164fc6fe4acbed6a5648993a.sdp/playlist.m3u8", "category": "Italy", "desc": ""},
    {"name": "RAI 3 HD", "logo": "https://posters.hyloft.online/1572111128152.png", "url": "https://59d7d6f47d7fc.streamlock.net/icarotv/icarotv/playlist.m3u8", "category": "Italy", "desc": ""},
    {"name": "SUPER TV HD", "logo": "https://posters.hyloft.online/1572111260516.jpg", "url": "http://wms.shared.streamshow.it/supertv/mp4:supertv/playlist.m3u8", "category": "Italy", "desc": ""},
    {"name": "TELEFRIULI HD", "logo": "https://posters.hyloft.online/1572111376166.jpg", "url": "https://tsw.streamingwebtv24.it:1936/eslife1/eslife1/playlist.m3u8", "category": "Italy", "desc": ""},
    {"name": "SBS UBC", "logo": "https://posters.hyloft.online/1712797883406.png", "url": "https://liveout.catenoid.net/live-05-wshopping/wshopping_1500k/playlist.m3u8", "category": "Korea", "desc": ""},
    {"name": "CBS SD", "logo": "https://posters.hyloft.online/1567649165548.png", "url": "https://vod2.abn.co.kr/IPHONE/abn.m3u8", "category": "Korea", "desc": ""},
    {"name": "EBS KIDS HD", "logo": "https://posters.hyloft.online/1567649388260.png", "url": "https://liveout.catenoid.net/live-02-shinsegaetvshopping/shinsegaetvshopping_720p/playlist.m3u8", "category": "Korea", "desc": ""},
    {"name": "HK HD", "logo": "https://posters.hyloft.online/1567649487426.png", "url": "http://d26sxnc75smwvh.cloudfront.net/livehttporigin/rutclive_720p2.stream/playlist.m3u8", "category": "Korea", "desc": ""},
    {"name": "TVN ASIA", "logo": "https://posters.hyloft.online/1712797493312.jpeg", "url": "https://live.knou.ac.kr/knou1/live1/playlist.m3u8", "category": "Korea", "desc": ""},
    {"name": "YTN SCIENCE HD", "logo": "https://posters.hyloft.online/1567649829351.png", "url": "https://vod.obs.co.kr:444/live/obsstream1/tv.stream/playlist.m3u8", "category": "Korea", "desc": ""},
    {"name": "TVN MOVIES", "logo": "https://posters.hyloft.online/1712797403196.png", "url": "http://nonghyup.flive.skcdn.com/nonghyup/_definst_/nhlive/playlist.m3u8", "category": "Korea", "desc": ""},
    {"name": "ADN 40 HD", "logo": "https://posters.hyloft.online/1547833827201.png", "url": "https://tv.topmediatv.net:25463/live/TopMediaWeb/bOteTR8ED1/390.m3u8", "category": "Mexico", "desc": ""},
    {"name": "AZTECA 7 HD", "logo": "https://posters.hyloft.online/1547833954389.png", "url": "https://tv.topmediatv.net:25463/live/TopMediaWeb/bOteTR8ED1/650.m3u8", "category": "Mexico", "desc": ""},
    {"name": "AZTECA 1 HD", "logo": "https://posters.hyloft.online/1547834490388.png", "url": "https://tv.topmediatv.net:25463/live/TopMediaWeb/bOteTR8ED1/651.m3u8", "category": "Mexico", "desc": ""},
    {"name": "AZTECA CLIC HD", "logo": "https://posters.hyloft.online/1547834050414.png", "url": "https://tv.topmediatv.net:25463/live/TopMediaWeb/bOteTR8ED1/652.m3u8", "category": "Mexico", "desc": ""},
    {"name": "BANDAMAX HD", "logo": "https://posters.hyloft.online/1593116493308.png", "url": "https://tv.topmediatv.net:25463/live/TopMediaWeb/bOteTR8ED1/60.m3u8", "category": "Mexico", "desc": ""},
    {"name": "CANAL 5 HD", "logo": "https://posters.hyloft.online/1547834628291.png", "url": "https://tv.topmediatv.net:25463/live/TopMediaWeb/bOteTR8ED1/655.m3u8", "category": "Mexico", "desc": ""},
    {"name": "CANAL 8 HD", "logo": "https://posters.hyloft.online/1547834687197.png", "url": "https://tv.topmediatv.net:25463/live/TopMediaWeb/bOteTR8ED1/656.m3u8", "category": "Mexico", "desc": ""},
    {"name": "CANAL 11 HD", "logo": "https://posters.hyloft.online/1547834848437.png", "url": "https://tv.topmediatv.net:25463/live/TopMediaWeb/bOteTR8ED1/657.m3u8", "category": "Mexico", "desc": ""},
    {"name": "Canal De Las Estrellas HD", "logo": "https://posters.hyloft.online/1547835543293.png", "url": "https://tv.topmediatv.net:25463/live/TopMediaWeb/bOteTR8ED1/759.m3u8", "category": "Mexico", "desc": ""},
    {"name": "Distrito Comedia HD", "logo": "https://posters.hyloft.online/1718756536479.png", "url": "https://tv.topmediatv.net:25463/live/TopMediaWeb/bOteTR8ED1/660.m3u8", "category": "Mexico", "desc": ""},
    {"name": "ESTRELLA TV", "logo": "https://posters.hyloft.online/1578001597258.png", "url": "https://tv.topmediatv.net:25463/live/TopMediaWeb/bOteTR8ED1/5.m3u8", "category": "Mexico", "desc": ""},
    {"name": "FOX SPORTS 2 HD", "logo": "https://posters.hyloft.online/1637951657344.png", "url": "https://tv.topmediatv.net:25463/live/TopMediaWeb/bOteTR8ED1/114.m3u8", "category": "Mexico", "desc": ""},
    {"name": "FORO TV HD", "logo": "https://posters.hyloft.online/1549582567454.png", "url": "https://tv.topmediatv.net:25463/live/TopMediaWeb/bOteTR8ED1/390.m3u8", "category": "Mexico", "desc": ""},
    {"name": "GALAVISION HD", "logo": "https://posters.hyloft.online/1547835476175.png", "url": "https://tv.topmediatv.net:25463/live/TopMediaWeb/bOteTR8ED1/11.m3u8", "category": "Mexico", "desc": ""},
    {"name": "IMAGEN HD", "logo": "https://posters.hyloft.online/1593128576286.png", "url": "https://tv.topmediatv.net:25463/live/TopMediaWeb/bOteTR8ED1/662.m3u8", "category": "Mexico", "desc": ""},
    {"name": "MTV HD", "logo": "https://posters.hyloft.online/1593113021221.png", "url": "https://tv.topmediatv.net:25463/live/TopMediaWeb/bOteTR8ED1/86.m3u8", "category": "Mexico", "desc": ""},
    {"name": "TVC DEPORTES HD", "logo": "https://posters.hyloft.online/1561397994311.png", "url": "https://tv.topmediatv.net:25463/live/TopMediaWeb/bOteTR8ED1/122.m3u8", "category": "Mexico", "desc": ""},
    {"name": "TELEVISA PUEBLA HD", "logo": "https://posters.hyloft.online/1593127493521.png", "url": "https://tv.topmediatv.net:25463/live/TopMediaWeb/bOteTR8ED1/667.m3u8", "category": "Mexico", "desc": ""},
    {"name": "FOX DEPORTES HD", "logo": "https://posters.hyloft.online/1547506801192.png", "url": "https://tv.topmediatv.net:25463/live/TopMediaWeb/bOteTR8ED1/375.m3u8", "category": "Mexico", "desc": ""},
    {"name": "UNICABLE HD", "logo": "https://posters.hyloft.online/1547836722310.png", "url": "https://tv.topmediatv.net:25463/live/TopMediaWeb/bOteTR8ED1/669.m3u8", "category": "Mexico", "desc": ""},
    {"name": "A&R CANAL ADVENTISTA", "logo": "https://posters.hyloft.online/1712843234186.jpeg", "url": "http://51.222.9.192:3589/stream/play.m3u8", "category": "Panama", "desc": ""},
    {"name": "AMERICA TV HD", "logo": "https://posters.hyloft.online/1547838319577.png", "url": "https://tv.topmediatv.net:25463/live/TopMediaWeb/bOteTR8ED1/671.m3u8", "category": "Peru", "desc": ""},
    {"name": "MEGA TV HD", "logo": "https://posters.hyloft.online/1568163564503.png", "url": "https://tv.topmediatv.net:25463/live/TopMediaWeb/bOteTR8ED1/15.m3u8", "category": "Puerto Rico", "desc": ""},
    {"name": "PUNTO 2 HD", "logo": "https://posters.hyloft.online/1547849920556.png", "url": "https://tv.topmediatv.net:25463/live/TopMediaWeb/bOteTR8ED1/631.m3u8", "category": "Puerto Rico", "desc": ""},
    {"name": "TELEMUNDO HD", "logo": "https://posters.hyloft.online/1547850031196.png", "url": "https://tv.topmediatv.net:25463/live/TopMediaWeb/bOteTR8ED1/144.m3u8", "category": "Puerto Rico", "desc": ""},
    {"name": "TeleOnce HD", "logo": "https://posters.hyloft.online/1547850106230.png", "url": "https://tv.topmediatv.net:25463/live/TopMediaWeb/bOteTR8ED1/356.m3u8", "category": "Puerto Rico", "desc": ""},
    {"name": "WIPR HD", "logo": "https://posters.hyloft.online/1547850551412.png", "url": "https://tv.topmediatv.net:25463/live/TopMediaWeb/bOteTR8ED1/634.m3u8", "category": "Puerto Rico", "desc": ""},
    {"name": "WAPA HD", "logo": "https://posters.hyloft.online/1547850304171.png", "url": "https://tv.topmediatv.net:25463/live/TopMediaWeb/bOteTR8ED1/635.m3u8", "category": "Puerto Rico", "desc": ""},
    {"name": "WAPA 2 HD", "logo": "https://posters.hyloft.online/1547850186380.png", "url": "https://tv.topmediatv.net:25463/live/TopMediaWeb/bOteTR8ED1/636.m3u8", "category": "Puerto Rico", "desc": ""},
    {"name": "WAPA AMERICA HD", "logo": "https://posters.hyloft.online/1547850248264.png", "url": "https://tv.topmediatv.net:25463/live/TopMediaWeb/bOteTR8ED1/167.m3u8", "category": "Puerto Rico", "desc": ""},
    {"name": "CANAL DEL SOL 65 HD", "logo": "https://posters.hyloft.online/1705889844228.png", "url": "https://tv.topmediatv.net:25463/live/TopMediaWeb/bOteTR8ED1/683.m3u8", "category": "Rep Dom", "desc": ""},
    {"name": "DIGITAL 15 HD", "logo": "https://posters.hyloft.online/1705891454175.png", "url": "https://tv.topmediatv.net:25463/live/TopMediaWeb/bOteTR8ED1/692.m3u8", "category": "Rep Dom", "desc": ""},
    {"name": "HM TV HD", "logo": "https://posters.hyloft.online/1705892173474.jpg", "url": "https://tv.topmediatv.net:25463/live/TopMediaWeb/bOteTR8ED1/695.m3u8", "category": "Rep Dom", "desc": ""},
    {"name": "La Voz de Maria HD", "logo": "https://posters.hyloft.online/1705940830269.jpeg", "url": "https://tv.topmediatv.net:25463/live/TopMediaWeb/bOteTR8ED1/698.m3u8", "category": "Rep Dom", "desc": ""},
    {"name": "Telesistema 11 HD", "logo": "https://posters.hyloft.online/1705953723573.jpg", "url": "https://tv.topmediatv.net:25463/live/TopMediaWeb/bOteTR8ED1/737.m3u8", "category": "Rep Dom", "desc": ""},
    {"name": "Telever HD", "logo": "https://posters.hyloft.online/1705953846413.jpg", "url": "https://tv.topmediatv.net:25463/live/TopMediaWeb/bOteTR8ED1/732.m3u8", "category": "Rep Dom", "desc": ""},
    {"name": "Red Digital Noticias HD", "logo": "https://posters.hyloft.online/1705954635495.jpg", "url": "https://tv.topmediatv.net:25463/live/TopMediaWeb/bOteTR8ED1/710.m3u8", "category": "Rep Dom", "desc": ""},
    {"name": "HAWAS TV", "logo": "https://posters.hyloft.online/1705795587497.jpeg", "url": "https://bcovlive-a.akamaihd.net/0b75ef0a49e24704a4ca023d3a82c2df/ap-south-1/6203311941001/playlist.m3u8", "category": "Saudy Arabia", "desc": ""},
    {"name": "NOOR DUBAI HD", "logo": "https://posters.hyloft.online/1705795840418.png", "url": "https://media2.streambrothers.com:1936/8122/8122/playlist.m3u8", "category": "Saudy Arabia", "desc": ""},
    {"name": "DUBAI ONEHD", "logo": "https://posters.hyloft.online/1547007453191.png", "url": "https://bcovlive-a.akamaihd.net/ed81ac1118414d4fa893d3a83ccec9be/eu-central-1/6203311941001/playlist.m3u8", "category": "Saudy Arabia", "desc": ""},
    {"name": "DUBAI RACING HD", "logo": "https://posters.hyloft.online/1554390160152.jpg", "url": "https://tv.topmediatv.net:25463/live/TopMediaWeb/bOteTR8ED1/410.m3u8", "category": "Saudy Arabia", "desc": ""},
    {"name": "DUBAI RACING 2 HD", "logo": "https://posters.hyloft.online/1554390252125.jpg", "url": "https://tv.topmediatv.net:25463/live/TopMediaWeb/bOteTR8ED1/411.m3u8", "category": "Saudy Arabia", "desc": ""},
    {"name": "SPORTSGRID", "logo": "https://posters.hyloft.online/1712884834197.png", "url": "https://sportsgrid-tribal.amagi.tv/playlist.m3u8", "category": "United Kingdom", "desc": ""},
    {"name": "TENNIS CHANNEL UK", "logo": "https://posters.hyloft.online/1712884540213.jpeg", "url": "https://tennischannel-int-samsunguk.amagi.tv/playlist.m3u8", "category": "United Kingdom", "desc": ""},
    {"name": "TIME LINE", "logo": "https://posters.hyloft.online/1712884747375.jpeg", "url": "https://timeline-samsung-uk.amagi.tv/playlist.m3u8", "category": "United Kingdom", "desc": ""},
    {"name": "AMERICA TV HD", "logo": "https://posters.hyloft.online/1606854679570.png", "url": "https://tv.topmediatv.net:25463/live/TopMediaWeb/bOteTR8ED1/1.m3u8", "category": "Locales", "desc": ""},
    {"name": "CARACOL FHD", "logo": "https://posters.hyloft.online/1681976251154.png", "url": "https://tv.topmediatv.net:25463/live/TopMediaWeb/bOteTR8ED1/2.m3u8", "category": "Locales", "desc": ""},
    {"name": "ESTRELLA TV HD", "logo": "https://posters.hyloft.online/1683437728515.png", "url": "https://tv.topmediatv.net:25463/live/TopMediaWeb/bOteTR8ED1/5.m3u8", "category": "Locales", "desc": ""},
    {"name": "GALAVISION HD", "logo": "https://posters.hyloft.online/1683439511214.png", "url": "https://tv.topmediatv.net:25463/live/TopMediaWeb/bOteTR8ED1/11.m3u8", "category": "Locales", "desc": ""},
    {"name": "MEGA TV", "logo": "https://posters.hyloft.online/1681976420327.png", "url": "https://tv.topmediatv.net:25463/live/TopMediaWeb/bOteTR8ED1/15.m3u8", "category": "Locales", "desc": ""},
    {"name": "PASIONES FHD", "logo": "https://posters.hyloft.online/1683437646534.png", "url": "https://tv.topmediatv.net:25463/live/TopMediaWeb/bOteTR8ED1/21.m3u8", "category": "Locales", "desc": ""},
    {"name": "TELEMUNDO NUEVA INGLATERA HD", "logo": "https://posters.hyloft.online/1751994704436.png", "url": "https://tv.topmediatv.net:25463/live/TopMediaWeb/bOteTR8ED1/12339.m3u8", "category": "Locales", "desc": ""},
    {"name": "TELEMUNDO CHICAGO FHD", "logo": "https://posters.hyloft.online/1683437896377.png", "url": "https://tv.topmediatv.net:25463/live/TopMediaWeb/bOteTR8ED1/41.m3u8", "category": "Locales", "desc": ""},
    {"name": "TELEMUNDO DALLAS FHD", "logo": "https://posters.hyloft.online/1683439342262.png", "url": "https://tv.topmediatv.net:25463/live/TopMediaWeb/bOteTR8ED1/24.m3u8", "category": "Locales", "desc": ""},
    {"name": "TELEMUNDO INT HD", "logo": "https://posters.hyloft.online/1683439272566.png", "url": "https://tv.topmediatv.net:25463/live/TopMediaWeb/bOteTR8ED1/44.m3u8", "category": "Locales", "desc": ""},
    {"name": "TELEMUNDO LAS VEGAS FHD", "logo": "https://posters.hyloft.online/1683439251144.png", "url": "https://tv.topmediatv.net:25463/live/TopMediaWeb/bOteTR8ED1/48.m3u8", "category": "Locales", "desc": ""},
    {"name": "TELEMUNDO LOS ANGELES HD", "logo": "https://posters.hyloft.online/1683439193329.png", "url": "https://tv.topmediatv.net:25463/live/TopMediaWeb/bOteTR8ED1/50.m3u8", "category": "Locales", "desc": ""},
    {"name": "TELEMUNDO MIAMI HD", "logo": "https://posters.hyloft.online/1683439157589.png", "url": "https://tv.topmediatv.net:25463/live/TopMediaWeb/bOteTR8ED1/27.m3u8", "category": "Locales", "desc": ""},
    {"name": "TELEMUNDO SAN DIEGO HD", "logo": "https://posters.hyloft.online/1683439157589.png", "url": "https://tv.topmediatv.net:25463/live/TopMediaWeb/bOteTR8ED1/70.m3u8", "category": "Locales", "desc": ""},
    {"name": "TELEMUNDO NEW YORK FHD", "logo": "https://posters.hyloft.online/1683439137554.png", "url": "https://tv.topmediatv.net:25463/live/TopMediaWeb/bOteTR8ED1/57.m3u8", "category": "Locales", "desc": ""},
    {"name": "TELEMUNDO ORLANDO HD", "logo": "https://posters.hyloft.online/1683437914564.png", "url": "https://tv.topmediatv.net:25463/live/TopMediaWeb/bOteTR8ED1/74.m3u8", "category": "Locales", "desc": ""},
    {"name": "TELEMUNDO PHILADELPHIA HD", "logo": "https://posters.hyloft.online/1683437921228.png", "url": "https://tv.topmediatv.net:25463/live/TopMediaWeb/bOteTR8ED1/143.m3u8", "category": "Locales", "desc": ""},
    {"name": "TELEMUNDO PHOENIX FHD", "logo": "https://posters.hyloft.online/1683439020209.png", "url": "https://tv.topmediatv.net:25463/live/TopMediaWeb/bOteTR8ED1/77.m3u8", "category": "Locales", "desc": ""},
    {"name": "TELEMUNDO PUERTO R HD", "logo": "https://posters.hyloft.online/1683437934378.png", "url": "https://tv.topmediatv.net:25463/live/TopMediaWeb/bOteTR8ED1/144.m3u8", "category": "Locales", "desc": ""},
    {"name": "TELEMUNDO TAMPA HD", "logo": "https://posters.hyloft.online/1683437949464.png", "url": "https://tv.topmediatv.net:25463/live/TopMediaWeb/bOteTR8ED1/37.m3u8", "category": "Locales", "desc": ""},
    {"name": "UNIMAS FHD", "logo": "https://posters.hyloft.online/1683439974444.png", "url": "https://tv.topmediatv.net:25463/live/TopMediaWeb/bOteTR8ED1/146.m3u8", "category": "Locales", "desc": ""},
    {"name": "UNIMAS MIAMI HD", "logo": "https://posters.hyloft.online/1683439677482.png", "url": "https://tv.topmediatv.net:25463/live/TopMediaWeb/bOteTR8ED1/149.m3u8", "category": "Locales", "desc": ""},
    {"name": "UNIMAS NEW YORK HD", "logo": "https://posters.hyloft.online/1683439624429.png", "url": "https://tv.topmediatv.net:25463/live/TopMediaWeb/bOteTR8ED1/148.m3u8", "category": "Locales", "desc": ""},
    {"name": "UNIVISION FHD", "logo": "https://posters.hyloft.online/1683440266250.png", "url": "https://tv.topmediatv.net:25463/live/TopMediaWeb/bOteTR8ED1/152.m3u8", "category": "Locales", "desc": ""},
    {"name": "UNIVISION CHICAGO HD", "logo": "https://posters.hyloft.online/1683440185187.png", "url": "https://tv.topmediatv.net:25463/live/TopMediaWeb/bOteTR8ED1/359.m3u8", "category": "Locales", "desc": ""},
    {"name": "UNIVISION DALLAS HD", "logo": "https://posters.hyloft.online/1683440220563.png", "url": "https://tv.topmediatv.net:25463/live/TopMediaWeb/bOteTR8ED1/153.m3u8", "category": "Locales", "desc": ""},
    {"name": "UNIVISION HOUSTON HD", "logo": "https://posters.hyloft.online/1744928028569.png", "url": "https://tv.topmediatv.net:25463/live/TopMediaWeb/bOteTR8ED1/12329.m3u8", "category": "Locales", "desc": ""},
    {"name": "UNIVISION LOS ANGELES FHD", "logo": "https://posters.hyloft.online/1683440370495.png", "url": "https://tv.topmediatv.net:25463/live/TopMediaWeb/bOteTR8ED1/155.m3u8", "category": "Locales", "desc": ""},
    {"name": "UNIVISION MIAMI HD", "logo": "https://posters.hyloft.online/1683440434345.png", "url": "https://tv.topmediatv.net:25463/live/TopMediaWeb/bOteTR8ED1/159.m3u8", "category": "Locales", "desc": ""},
    {"name": "UNIVISION NEW YORK HD", "logo": "https://posters.hyloft.online/1683440479273.png", "url": "https://tv.topmediatv.net:25463/live/TopMediaWeb/bOteTR8ED1/163.m3u8", "category": "Locales", "desc": ""},
    {"name": "UNIVISION PHILADELPHIA HD", "logo": "https://posters.hyloft.online/1699381292195.png", "url": "https://tv.topmediatv.net:25463/live/TopMediaWeb/bOteTR8ED1/360.m3u8", "category": "Locales", "desc": ""},
    {"name": "UNIVISION SAN FRANCISCO HD", "logo": "https://posters.hyloft.online/1683440606210.png", "url": "https://tv.topmediatv.net:25463/live/TopMediaWeb/bOteTR8ED1/156.m3u8", "category": "Locales", "desc": ""},
    {"name": "TUDN HD", "logo": "https://posters.hyloft.online/1683440886313.png", "url": "https://tv.topmediatv.net:25463/live/TopMediaWeb/bOteTR8ED1/128.m3u8", "category": "Locales", "desc": ""},
    {"name": "TUDN 2 HD", "logo": "https://posters.hyloft.online/1732321126468.png", "url": "https://tv.topmediatv.net:25463/live/TopMediaWeb/bOteTR8ED1/791.m3u8", "category": "Locales", "desc": ""},
    {"name": "WAPA AMERICA HD", "logo": "https://posters.hyloft.online/1683441193320.png", "url": "https://tv.topmediatv.net:25463/live/TopMediaWeb/bOteTR8ED1/167.m3u8", "category": "Locales", "desc": ""},
    {"name": "A&E HD", "logo": "https://posters.hyloft.online/1544736864287.png", "url": "https://tv.topmediatv.net:25463/live/TopMediaWeb/bOteTR8ED1/3.m3u8", "category": "Cinema", "desc": ""},
    {"name": "AXN HD", "logo": "https://posters.hyloft.online/1758228932250.png", "url": "https://tv.topmediatv.net:25463/live/TopMediaWeb/bOteTR8ED1/6.m3u8", "category": "Cinema", "desc": ""},
    {"name": "AMC HD", "logo": "https://posters.hyloft.online/1683442303405.png", "url": "https://tv.topmediatv.net:25463/live/TopMediaWeb/bOteTR8ED1/8.m3u8", "category": "Cinema", "desc": ""},
    {"name": "AZ CINEMA HD", "logo": "https://posters.hyloft.online/1706286457438.png", "url": "https://tv.topmediatv.net:25463/live/TopMediaWeb/bOteTR8ED1/361.m3u8", "category": "Cinema", "desc": ""},
    {"name": "CINECANAL HD", "logo": "https://posters.hyloft.online/1544737082380.png", "url": "https://tv.topmediatv.net:25463/live/TopMediaWeb/bOteTR8ED1/10.m3u8", "category": "Cinema", "desc": ""},
    {"name": "CINEMAX HD", "logo": "https://posters.hyloft.online/1683442381131.png", "url": "https://tv.topmediatv.net:25463/live/TopMediaWeb/bOteTR8ED1/16.m3u8", "category": "Cinema", "desc": ""},
    {"name": "DE PELICULA HD", "logo": "https://posters.hyloft.online/1683442516131.png", "url": "https://tv.topmediatv.net:25463/live/TopMediaWeb/bOteTR8ED1/18.m3u8", "category": "Cinema", "desc": ""},
    {"name": "FX HD", "logo": "https://posters.hyloft.online/1683443727250.png", "url": "https://tv.topmediatv.net:25463/live/TopMediaWeb/bOteTR8ED1/23.m3u8", "category": "Cinema", "desc": ""},
    {"name": "GOLDEN HD", "logo": "https://posters.hyloft.online/1544739123150.png", "url": "https://tv.topmediatv.net:25463/live/TopMediaWeb/bOteTR8ED1/26.m3u8", "category": "Cinema", "desc": ""},
    {"name": "GOLDEN PREMIER HD", "logo": "https://posters.hyloft.online/1706316284410.png", "url": "https://tv.topmediatv.net:25463/live/TopMediaWeb/bOteTR8ED1/362.m3u8", "category": "Cinema", "desc": ""},
    {"name": "GOLDEN PLUS HD", "logo": "https://posters.hyloft.online/1544739474164.png", "url": "https://tv.topmediatv.net:25463/live/TopMediaWeb/bOteTR8ED1/29.m3u8", "category": "Cinema", "desc": ""},
    {"name": "HBO HD", "logo": "https://posters.hyloft.online/1683443298334.png", "url": "https://tv.topmediatv.net:25463/live/TopMediaWeb/bOteTR8ED1/31.m3u8", "category": "Cinema", "desc": ""},
    {"name": "HBO 2 HD", "logo": "https://posters.hyloft.online/1683443258149.png", "url": "https://tv.topmediatv.net:25463/live/TopMediaWeb/bOteTR8ED1/32.m3u8", "category": "Cinema", "desc": ""},
    {"name": "HBO FAMILY HD", "logo": "https://posters.hyloft.online/1683443281276.png", "url": "https://tv.topmediatv.net:25463/live/TopMediaWeb/bOteTR8ED1/33.m3u8", "category": "Cinema", "desc": ""},
    {"name": "HBO PLUS HD", "logo": "https://posters.hyloft.online/1544739879213.png", "url": "https://tv.topmediatv.net:25463/live/TopMediaWeb/bOteTR8ED1/35.m3u8", "category": "Cinema", "desc": ""},
    {"name": "HBO MUNDI HD", "logo": "https://posters.hyloft.online/1706316540502.png", "url": "https://tv.topmediatv.net:25463/live/TopMediaWeb/bOteTR8ED1/363.m3u8", "category": "Cinema", "desc": ""},
    {"name": "HBO POP HD", "logo": "https://posters.hyloft.online/1618085875504.png", "url": "https://tv.topmediatv.net:25463/live/TopMediaWeb/bOteTR8ED1/38.m3u8", "category": "Cinema", "desc": ""},
    {"name": "HBO XTREME HD", "logo": "https://posters.hyloft.online/1618085701449.png", "url": "https://tv.topmediatv.net:25463/live/TopMediaWeb/bOteTR8ED1/40.m3u8", "category": "Cinema", "desc": ""},
    {"name": "HBO SIGNATURE HD", "logo": "https://posters.hyloft.online/1544740389168.png", "url": "https://tv.topmediatv.net:25463/live/TopMediaWeb/bOteTR8ED1/42.m3u8", "category": "Cinema", "desc": ""},
    {"name": "SONY HD", "logo": "https://posters.hyloft.online/1683443563188.png", "url": "https://tv.topmediatv.net:25463/live/TopMediaWeb/bOteTR8ED1/47.m3u8", "category": "Cinema", "desc": ""},
    {"name": "SPACE HD", "logo": "https://posters.hyloft.online/1544740891459.png", "url": "https://tv.topmediatv.net:25463/live/TopMediaWeb/bOteTR8ED1/51.m3u8", "category": "Cinema", "desc": ""},
    {"name": "STUDIO UNIVERSAL HD", "logo": "https://posters.hyloft.online/1585279858413.png", "url": "https://tv.topmediatv.net:25463/live/TopMediaWeb/bOteTR8ED1/54.m3u8", "category": "Cinema", "desc": ""},
    {"name": "STARZ ENCORE HD", "logo": "https://posters.hyloft.online/1683480503536.png", "url": "https://tv.topmediatv.net:25463/live/TopMediaWeb/bOteTR8ED1/61.m3u8", "category": "Cinema", "desc": ""},
    {"name": "UNIVERSAL CINEMA HD", "logo": "https://posters.hyloft.online/1706318497163.jpeg", "url": "https://tv.topmediatv.net:25463/live/TopMediaWeb/bOteTR8ED1/364.m3u8", "category": "Cinema", "desc": ""},
    {"name": "UNIVERSAL CRIME HD", "logo": "https://posters.hyloft.online/1706320196244.png", "url": "https://tv.topmediatv.net:25463/live/TopMediaWeb/bOteTR8ED1/365.m3u8", "category": "Cinema", "desc": ""},
    {"name": "UNIVERSAL PREMIERE HD", "logo": "https://posters.hyloft.online/1706320501545.png", "url": "https://tv.topmediatv.net:25463/live/TopMediaWeb/bOteTR8ED1/366.m3u8", "category": "Cinema", "desc": ""},
    {"name": "WARNER HD", "logo": "https://posters.hyloft.online/1544741162540.png", "url": "https://tv.topmediatv.net:25463/live/TopMediaWeb/bOteTR8ED1/66.m3u8", "category": "Cinema", "desc": ""},
    {"name": "ANIMAL PLANET FHD", "logo": "https://posters.hyloft.online/1683479141480.png", "url": "https://tv.topmediatv.net:25463/live/TopMediaWeb/bOteTR8ED1/4.m3u8", "category": "Cultura-Documental", "desc": ""},
    {"name": "DISCOVERY CHANNEL FHD", "logo": "https://posters.hyloft.online/1683479219189.png", "url": "https://tv.topmediatv.net:25463/live/TopMediaWeb/bOteTR8ED1/7.m3u8", "category": "Cultura-Documental", "desc": ""},
    {"name": "DISCOVERY FAMILIA FHD", "logo": "https://posters.hyloft.online/1683479308317.png", "url": "https://tv.topmediatv.net:25463/live/TopMediaWeb/bOteTR8ED1/9.m3u8", "category": "Cultura-Documental", "desc": ""}
];

// ────────────────────────────────────────────────
//  VARIABLES GLOBALES
// ────────────────────────────────────────────────
let video;
let player;
let currentHls = null;
let currentChannel = null;
let activeCategory = "all";

// ────────────────────────────────────────────────
//  INICIALIZACIÓN
// ────────────────────────────────────────────────
function initializeApp() {
    video = document.getElementById("player");
    player = new Plyr(video, {
        ratio: "16:9",
        controls: ['play-large', 'play', 'progress', 'current-time', 'mute', 'volume', 'fullscreen'],
        autoplay: false,
        autopause: true,
    });

    // Renderizar canales iniciales
    renderChannels();
    
    // Configurar eventos
    setupEventListeners();
}

// ────────────────────────────────────────────────
//  FUNCIONES PRINCIPALES
// ────────────────────────────────────────────────
function playThisChannel(channel) {
    currentChannel = channel;
    
    // Limpiar anterior
    if (currentHls) {
        currentHls.destroy();
        currentHls = null;
    }

    // Marcar canal activo
    document.querySelectorAll('.channel-card').forEach(card => {
        card.classList.remove('active');
    });
    
    const card = document.querySelector(`.channel-card[data-name="${channel.name}"]`);
    if (card) card.classList.add('active');

    // Actualizar info
    document.getElementById("now-playing").textContent = channel.name;
    document.getElementById("channel-desc").textContent = channel.desc || "Sin descripción disponible";

    if (!channel.url || channel.url.trim() === "") {
        alert("Este canal no tiene enlace disponible en este momento.");
        video.pause();
        video.src = "";
        return;
    }

    if (Hls.isSupported()) {
        currentHls = new Hls({
            lowLatencyMode: true,
            maxBufferLength: 12,
            liveSyncDurationCount: 3,
        });
        currentHls.loadSource(channel.url);
        currentHls.attachMedia(video);

        currentHls.on(Hls.Events.MANIFEST_PARSED, () => {
            video.play().catch(() => console.log("Autoplay bloqueado por el navegador"));
        });
    } else if (video.canPlayType("application/vnd.apple.mpegurl")) {
        video.src = channel.url;
        video.play().catch(() => {});
    } else {
        alert("Tu navegador no soporta streaming HLS.");
    }
}

// ────────────────────────────────────────────────
//  RENDERIZAR CANALES EN GRID
// ────────────────────────────────────────────────
function renderChannels(filtered = channels) {
    const grid = document.getElementById("channels-grid");
    grid.innerHTML = "";

    if (filtered.length === 0) {
        grid.innerHTML = `
        <div style="grid-column: 1/-1; text-align: center; padding: 40px; color: var(--text-secondary);">
            <i class="fas fa-tv" style="font-size: 48px; margin-bottom: 16px;"></i>
            <h3>No se encontraron canales</h3>
            <p>Intenta con otra categoría o término de búsqueda</p>
        </div>
        `;
        return;
    }

    filtered.forEach(ch => {
        const card = document.createElement("div");
        card.className = "channel-card";
        card.dataset.name = ch.name;
        card.dataset.category = ch.category;
        card.innerHTML = `
        <div class="channel-thumbnail">
            <img src="${ch.logo}" alt="${ch.name}" loading="lazy" onerror="this.src='https://via.placeholder.com/320x180/333/fff?text=TV'">
            <div class="channel-play-overlay">
            <div class="play-icon">
                <i class="fas fa-play"></i>
            </div>
            </div>
        </div>
        <div class="channel-info">
            <h3 class="channel-name">${ch.name}</h3>
            <div class="channel-category">${ch.category}</div>
            <div class="channel-desc">${ch.desc || "Sin descripción disponible"}</div>
        </div>
        `;
        card.addEventListener("click", () => playThisChannel(ch));
        grid.appendChild(card);
    });
}

// ────────────────────────────────────────────────
//  FILTRAR CANALES
// ────────────────────────────────────────────────
function filterChannels() {
    const searchVal = document.getElementById("search-input").value.toLowerCase().trim();
    
    let filtered = channels;
    
    if (activeCategory !== "all") {
        filtered = filtered.filter(c => c.category === activeCategory);
    }
    
    if (searchVal) {
        filtered = filtered.filter(c => 
        c.name.toLowerCase().includes(searchVal) || 
        (c.desc && c.desc.toLowerCase().includes(searchVal))
        );
    }
    
    renderChannels(filtered);
}

// ────────────────────────────────────────────────
//  CONFIGURACIÓN DE EVENTOS
// ────────────────────────────────────────────────
function setupEventListeners() {
    // Configurar menú hamburguesa
    document.getElementById('menu-toggle').addEventListener('click', function() {
        document.body.classList.toggle('sidebar-open');
    });
    
    // Configurar botones de filtro
    document.querySelectorAll('.category-filter').forEach(button => {
        button.addEventListener('click', function() {
        document.querySelectorAll('.category-filter').forEach(btn => btn.classList.remove('active'));
        this.classList.add('active');
        activeCategory = this.dataset.category;
        filterChannels();
        });
    });
    
    // Configurar items del sidebar
    document.querySelectorAll('.sidebar-item[data-category]').forEach(item => {
        item.addEventListener('click', function(e) {
        e.preventDefault();
        const category = this.dataset.category;
        
        // Actualizar filtros
        document.querySelectorAll('.category-filter').forEach(btn => btn.classList.remove('active'));
        const filterBtn = document.querySelector(`.category-filter[data-category="${category}"]`);
        if (filterBtn) {
            filterBtn.classList.add('active');
            activeCategory = category;
            
            // Cerrar sidebar en móviles
            if (window.innerWidth <= 1200) {
            document.body.classList.remove('sidebar-open');
            }
            
            filterChannels();
        }
        });
    });
    
    // Configurar búsqueda
    document.getElementById('search-button').addEventListener('click', filterChannels);
    document.getElementById('search-input').addEventListener('keyup', function(e) {
        if (e.key === 'Enter') {
        filterChannels();
        }
    });
    
    // Configurar botón de like
    document.getElementById('like-button').addEventListener('click', function() {
        this.classList.toggle('active');
    });
    
    // Configurar botón de compartir
    document.getElementById('share-button').addEventListener('click', function() {
        if (currentChannel) {
        const shareText = `Estoy viendo ${currentChannel.name} en Hack TV`;
        if (navigator.share) {
            navigator.share({
            title: currentChannel.name,
            text: shareText,
            url: window.location.href
            });
        } else {
            navigator.clipboard.writeText(shareText + ' - ' + window.location.href);
            alert('Enlace copiado al portapapeles');
        }
        } else {
        alert('Selecciona un canal primero para compartir');
        }
    });
    
    // Cerrar sidebar al hacer clic fuera en móviles
    document.addEventListener('click', function(e) {
        if (window.innerWidth <= 1200 && 
            !e.target.closest('.youtube-sidebar') && 
            !e.target.closest('#menu-toggle')) {
        document.body.classList.remove('sidebar-open');
        }
    });
}

// ────────────────────────────────────────────────
//  INICIAR APLICACIÓN CUANDO EL DOM ESTÉ LISTO
// ────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', initializeApp);