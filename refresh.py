"""Rebuild the Finland snapshot with Python 3.10+."""
import json
from urllib.request import urlopen
from pathlib import Path
from concurrent.futures import ThreadPoolExecutor

groups = {
    'Shipping': 'IS.SHP.GOOD.TU IS.SHP.GCNW.XQ',
    'Logistics': 'LP.LPI.OVRL.XQ LP.LPI.INFR.XQ LP.LPI.CUST.XQ LP.LPI.TIME.XQ LP.LPI.TRAC.XQ LP.LPI.ITRN.XQ LP.LPI.LOGS.XQ',
    'Transport': 'IS.RRS.GOOD.MT.K6 IS.RRS.PASG.KM IS.RRS.TOTL.KM IS.AIR.GOOD.MT.K1 IS.AIR.PSGR IS.AIR.DPRT',
    'Trade': 'NE.EXP.GNFS.CD NE.IMP.GNFS.CD TX.VAL.MRCH.CD.WT TM.VAL.MRCH.CD.WT NE.TRD.GNFS.ZS NE.RSB.GNFS.CD',
    'Population': 'SP.POP.TOTL SP.URB.TOTL SP.RUR.TOTL SP.POP.65UP.TO.ZS SP.DYN.LE00.IN SP.DYN.TFRT.IN SP.POP.GROW',
    'Defence': 'MS.MIL.XPND.GD.ZS MS.MIL.XPND.CD MS.MIL.XPND.ZS',
    'Technology': 'IT.NET.USER.ZS IT.NET.BBND.P2 IT.CEL.SETS.P2 TX.VAL.ICTG.ZS.UN BX.GSR.CCIS.CD GB.XPD.RSDV.GD.ZS',
    'Agriculture': 'AG.LND.AGRI.ZS AG.YLD.CREL.KG AG.PRD.CREL.MT AG.LND.FRST.ZS NV.AGR.TOTL.ZS AG.LND.ARBL.HA',
    'Economy': 'NY.GDP.MKTP.CD NY.GDP.PCAP.CD NY.GDP.MKTP.KD.ZG FP.CPI.TOTL.ZG SL.UEM.TOTL.ZS',
    'Energy': 'EG.FEC.RNEW.ZS EG.ELC.NUCL.ZS EG.USE.PCAP.KG.OE EG.ELC.RNEW.ZS',
}
def fetch(item):
    code, group = item
    url = f'https://api.worldbank.org/v2/country/FIN/indicator/{code}?format=json&per_page=100'
    with urlopen(url, timeout=45) as response:
        meta, rows = json.load(response)
    assert len(rows) == meta['total'] and all(r['countryiso3code']=='FIN' and r['indicator']['id']==code for r in rows)
    data = {r['date']:r['value'] for r in reversed(rows) if r['value'] is not None}
    assert data
    return dict(code=code, group=group, title=rows[0]['indicator']['value'], updated=meta['lastupdated'], data=data)

if __name__ == '__main__':
    items = {code:g for g,s in groups.items() for code in s.split()}
    with ThreadPoolExecutor(5) as pool:
        result = list(pool.map(fetch, items.items()))
    Path('data.js').write_text('const series = '+json.dumps(result,ensure_ascii=False,indent=1)+';\n', encoding='utf8')
