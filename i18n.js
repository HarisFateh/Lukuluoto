const params=new URLSearchParams(location.search)
const lang=[params.get('lang'),localStorage.lang,'en'].find(x=>['fi','en','sv'].includes(x))
const L=['en','fi','sv'].indexOf(lang)
const t=(...values)=>values[L]
document.documentElement.lang=lang
const dictionary={
 brand:['Finland in Data','Suomi datana','Finland i siffror'],
 catalog:['Data catalogue','Tietoluettelo','Datakatalog'],
 theme:['Switch theme','Vaihda teemaa','Byt tema'],
 language:['Language','Kieli','Språk'],
 hero:['Explore Finland','Tutki Suomea','Utforska Finland'],
 country:['INTERACTIVE ATLAS','VUOROVAIKUTTEINEN KARTASTO','INTERAKTIV ATLAS'],
 terrain:['Terrain','Maasto','Terräng'],
 town:['Municipalities','Kunnat','Kommuner'],
 port:['Ports & harbours','Satamat','Hamnar'],
 hint:['Drag to rotate and tilt · Vertical relief exaggerated','Kierrä ja kallista vetämällä · Korkeuseroja on korostettu','Dra för att rotera och luta · Höjdskillnaderna är förstärkta'],
 pick:['Select a place','Valitse paikka','Välj plats'],
 people:['Residents','Asukkaat','Invånare'],
 total:['Finland · 31 Dec 2025','Suomi · 31.12.2025','Finland · 31.12.2025'],
 reset:['Reset view','Palauta näkymä','Återställ vyn'],
 plus:['Zoom in','Lähennä','Zooma in'],
 minus:['Zoom out','Loitonna','Zooma ut'],
 spin:['Rotate','Kierrä','Rotera'],
 stop:['Pause','Keskeytä','Pausa'],
 national:['National indicators','Koko maan tunnusluvut','Nationella indikatorer'],
 indicators:['indicators','indikaattoria','indikatorer'],
 topics:['topics','aihetta','ämnen'],
 regions:['regions','maakuntaa','landskap'],
 region:['Region','Maakunta','Landskap'],
 regional:['Regional population · 2021','Väestö maakunnittain · 2021','Befolkning per landskap · 2021'],
 indicator:['Indicator','Indikaattori','Indikator'],
 trend:['Historical trend','Aikasarja','Tidsserie'],
 search:['Search indicators or topics…','Hae indikaattoria tai aihetta…','Sök indikatorer eller ämnen…'],
 empty:['No matching indicators.','Ei osumia.','Inga träffar.'],
 bank:['World Bank','Maailmanpankki','Världsbanken'],
 release:['WDI release','WDI-julkaisu','WDI-utgåva'],
 first:['First observation','Ensimmäinen havainto','Första observation'],
 versus:['compared with','verrattuna vuoteen','jämfört med'],
 all:['All','Kaikki','Alla'],
 note:['Lines connect observations across gaps. Changes compare consecutive available values in the original unit.','Viivat yhdistävät havainnot myös puuttuvien vuosien yli. Muutos lasketaan peräkkäisistä havainnoista alkuperäisessä yksikössä.','Linjerna förbinder observationer även över dataluckor. Förändringen avser två på varandra följande observationer i ursprunglig enhet.'],
 sources:['Sources and methods','Lähteet ja menetelmät','Källor och metoder'],
 caveat:['Municipality totals and regional figures are separate snapshots. Points mark approximate locations. The harbour list is partial.','Kunta- ja maakuntatiedot ovat eri ajankohdilta. Sijainnit ovat likimääräisiä. Satamaluettelo ei ole kattava.','Kommun- och landskapsuppgifterna gäller olika tidpunkter. Lägena är ungefärliga. Hamnlistan är inte fullständig.'],
 fail:['Terrain unavailable. Reload to try again.','Maasto ei latautunut. Lataa sivu uudelleen.','Terrängen kunde inte laddas. Ladda om sidan.'],
}
const tr=k=>dictionary[k][L]
const groupNames=['Merenkulku|Logistiikka|Liikenne|Kauppa|Väestö|Puolustus|Teknologia|Maatalous|Talous|Energia','Sjöfart|Logistik|Transport|Handel|Befolkning|Försvar|Teknik|Jordbruk|Ekonomi|Energi']
const regionNames=['Uusimaa|Pirkanmaa|Varsinais-Suomi|Pohjois-Pohjanmaa|Keski-Suomi|Pohjois-Savo|Satakunta|Päijät-Häme|Etelä-Pohjanmaa|Lappi|Pohjanmaa|Kanta-Häme|Pohjois-Karjala|Kymenlaakso|Etelä-Savo|Etelä-Karjala|Kainuu|Keski-Pohjanmaa|Ahvenanmaa','Nyland|Birkaland|Egentliga Finland|Norra Österbotten|Mellersta Finland|Norra Savolax|Satakunta|Päijänne-Tavastland|Södra Österbotten|Lappland|Österbotten|Egentliga Tavastland|Norra Karelen|Kymmenedalen|Södra Savolax|Södra Karelen|Kajanaland|Mellersta Österbotten|Åland']
const translations=`Satamien konttiliikenne (TEU, 20 jalan yksikkö)|Containertrafik i hamnar (TEU, tjugofotsenheter)
Linjaliikenteen yhteysindeksi (vuoden 2004 enimmäisarvo = 100)|Anslutningsindex för linjesjöfart (högsta värdet 2004 = 100)
Logistiikan suorituskyky (1–5)|Logistikens prestanda (1–5)
Kaupan ja liikenteen infrastruktuurin laatu (1–5)|Kvalitet på handels- och transportinfrastruktur (1–5)
Tullauksen tehokkuus (1–5)|Tullklareringens effektivitet (1–5)
Toimitusten täsmällisyys (1–5)|Leveransprecision (1–5)
Lähetysten seurattavuus (1–5)|Spårbarhet för försändelser (1–5)
Kilpailukykyisten kuljetusten järjestämisen helppous (1–5)|Möjlighet att ordna transporter till konkurrenskraftiga priser (1–5)
Logistiikkapalvelujen osaaminen ja laatu (1–5)|Kompetens och kvalitet inom logistiktjänster (1–5)
Rautateiden tavaraliikenne (milj. tonnikm)|Godstransport på järnväg (miljoner tonkilometer)
Rautateiden henkilöliikenne (milj. henkilökilometriä)|Persontrafik på järnväg (miljoner personkilometer)
Rataverkon pituus (km)|Järnvägsnätets längd (km)
Lentorahti (milj. tonnikm)|Flygfrakt (miljoner tonkilometer)
Lentomatkustajat|Flygpassagerare
Rekisteröityjen lentoyhtiöiden lähdöt maailmassa|Registrerade flygbolags avgångar i världen
Tavaroiden ja palveluiden vienti (käyvin hinnoin, USD)|Export av varor och tjänster (löpande USD)
Tavaroiden ja palveluiden tuonti (käyvin hinnoin, USD)|Import av varor och tjänster (löpande USD)
Tavaravienti (käyvin hinnoin, USD)|Varuexport (löpande USD)
Tavaratuonti (käyvin hinnoin, USD)|Varuimport (löpande USD)
Ulkomaankauppa (% BKT:stä)|Utrikeshandel (% av BNP)
Tavaroiden ja palveluiden ulkomaankaupan tase (käyvin hinnoin, USD)|Handelsbalans för varor och tjänster (löpande USD)
Väkiluku|Folkmängd
Kaupunkiväestö|Stadsbefolkning
Maaseutuväestö|Landsbygdsbefolkning
65 vuotta täyttäneet (% väestöstä)|Personer 65 år och äldre (% av befolkningen)
Elinajanodote syntymähetkellä (vuotta)|Förväntad livslängd vid födseln (år)
Kokonaishedelmällisyysluku (lasta naista kohti)|Summerad fruktsamhet (barn per kvinna)
Väestönkasvu (% vuodessa)|Befolkningstillväxt (% per år)
Sotilasmenot (% BKT:stä)|Militärutgifter (% av BNP)
Sotilasmenot (käyvin hinnoin, USD)|Militärutgifter (löpande USD)
Sotilasmenot (% julkisista menoista)|Militärutgifter (% av offentliga utgifter)
Internetin käyttäjät (% väestöstä)|Internetanvändare (% av befolkningen)
Kiinteät laajakaistaliittymät (100 asukasta kohti)|Fasta bredbandsabonnemang (per 100 invånare)
Matkapuhelinliittymät (100 asukasta kohti)|Mobilabonnemang (per 100 invånare)
Tieto- ja viestintäteknisten tavaroiden vienti (% tavaraviennistä)|IKT-varuexport (% av varuexporten)
ICT-palveluvienti (maksutase, käyvin hinnoin, USD)|Export av IKT-tjänster (betalningsbalans, löpande USD)
Tutkimus- ja kehitysmenot (% BKT:stä)|Utgifter för forskning och utveckling (% av BNP)
Maatalousmaa (% maa-alasta)|Jordbruksmark (% av landarealen)
Viljasato (kg/ha)|Spannmålsskörd (kg/ha)
Viljantuotanto (tonnia)|Spannmålsproduktion (ton)
Metsäala (% maa-alasta)|Skogsmark (% av landarealen)
Maa-, metsä- ja kalatalouden arvonlisäys (% BKT:stä)|Förädlingsvärde inom jordbruk, skogsbruk och fiske (% av BNP)
Peltoala (ha)|Åkermark (ha)
BKT (käyvin hinnoin, USD)|BNP (löpande USD)
BKT asukasta kohti (käyvin hinnoin, USD)|BNP per invånare (löpande USD)
BKT:n kasvu (% vuodessa)|BNP-tillväxt (% per år)
Kuluttajahintainflaatio (% vuodessa)|Konsumentprisinflation (% per år)
Työttömyys (% työvoimasta, ILO:n malliarvio)|Arbetslöshet (% av arbetskraften, ILO:s modellskattning)
Uusiutuva energia (% energian loppukulutuksesta)|Förnybar energi (% av slutlig energianvändning)
Ydinvoima (% sähköntuotannosta)|Kärnkraft (% av elproduktionen)
Energiankäyttö (kg öljyekvivalenttia asukasta kohti)|Energianvändning (kg oljeekvivalenter per invånare)
Uusiutuva sähkö (% sähköntuotannosta)|Förnybar el (% av elproduktionen)`.split('\n')

const codes=["IS.SHP.GOOD.TU", "IS.SHP.GCNW.XQ", "LP.LPI.OVRL.XQ", "LP.LPI.INFR.XQ", "LP.LPI.CUST.XQ", "LP.LPI.TIME.XQ", "LP.LPI.TRAC.XQ", "LP.LPI.ITRN.XQ", "LP.LPI.LOGS.XQ", "IS.RRS.GOOD.MT.K6", "IS.RRS.PASG.KM", "IS.RRS.TOTL.KM", "IS.AIR.GOOD.MT.K1", "IS.AIR.PSGR", "IS.AIR.DPRT", "NE.EXP.GNFS.CD", "NE.IMP.GNFS.CD", "TX.VAL.MRCH.CD.WT", "TM.VAL.MRCH.CD.WT", "NE.TRD.GNFS.ZS", "NE.RSB.GNFS.CD", "SP.POP.TOTL", "SP.URB.TOTL", "SP.RUR.TOTL", "SP.POP.65UP.TO.ZS", "SP.DYN.LE00.IN", "SP.DYN.TFRT.IN", "SP.POP.GROW", "MS.MIL.XPND.GD.ZS", "MS.MIL.XPND.CD", "MS.MIL.XPND.ZS", "IT.NET.USER.ZS", "IT.NET.BBND.P2", "IT.CEL.SETS.P2", "TX.VAL.ICTG.ZS.UN", "BX.GSR.CCIS.CD", "GB.XPD.RSDV.GD.ZS", "AG.LND.AGRI.ZS", "AG.YLD.CREL.KG", "AG.PRD.CREL.MT", "AG.LND.FRST.ZS", "NV.AGR.TOTL.ZS", "AG.LND.ARBL.HA", "NY.GDP.MKTP.CD", "NY.GDP.PCAP.CD", "NY.GDP.MKTP.KD.ZG", "FP.CPI.TOTL.ZG", "SL.UEM.TOTL.ZS", "EG.FEC.RNEW.ZS", "EG.ELC.NUCL.ZS", "EG.USE.PCAP.KG.OE", "EG.ELC.RNEW.ZS"]
