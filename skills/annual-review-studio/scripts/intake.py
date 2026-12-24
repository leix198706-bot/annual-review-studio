"""Extract local evidence and brand candidates without macros, linked media or Office automation."""
from pathlib import Path
import sys, json, re, zipfile, csv, io, posixpath, base64
from xml.etree import ElementTree as ET

def clean(s):
    return ' '.join(str(s or '').split())
def tag(e):
    return e.tag.split('}')[-1]
def texts(e):
    return ''.join(t.text or '' for t in e.iter() if tag(t)=='t')
def paragraphs(e):
    return '\n'.join(filter(None,[clean(texts(p)) for p in e.iter() if tag(p)=='p']))
def key(s):
    return int(re.search(r'(\d+)\.xml$',s).group(1))
def read(file):
    ext=file.suffix.lower()
    if file.stat().st_size>130*1024**2: raise ValueError('请拆分超过 130 MB 的资料')
    if ext in ('.txt','.md','.csv','.tsv','.json'):
        try: source=file.read_text(encoding='utf-8-sig')
        except UnicodeError: source=file.read_text(encoding='gb18030')
        yield '原文',source
    elif ext=='.pdf':
        try: import fitz
        except ImportError: raise ValueError('此环境无 PyMuPDF，请由宿主读取 PDF，扫描件需识别图像')
        with fitz.open(str(file)) as f:
            for i,p in enumerate(f):
                yield str(i+1),p.get_text()
    elif ext in ('.xlsx','.docx','.pptx','.potx'):
        with zipfile.ZipFile(file) as z:
            if sum(o.file_size for o in z.infolist())>256*1024**2: raise ValueError('解压后超过 256 MB')
            ns=set(z.namelist())
            def xml(name):
                b=z.read(name)
                if b'<!DOCTYPE' in b.upper() or b'<!ENTITY' in b.upper(): raise ValueError('不支持含自定义实体的 XML')
                return ET.fromstring(b)
            if ext=='.docx':
                yield '正文',paragraphs(xml('word/document.xml'))
            elif ext=='.xlsx':
                sst=[texts(n) for n in xml('xl/sharedStrings.xml')] if 'xl/sharedStrings.xml' in ns else []
                workbook=xml('xl/workbook.xml')
                rels={n.get('Id'):posixpath.normpath(posixpath.join('xl',n.get('Target',''))).lstrip('/') for n in xml('xl/_rels/workbook.xml.rels')}
                for sheet in workbook.iter():
                    if tag(sheet)!='sheet' or sheet.get('state','visible')!='visible':continue
                    loc=rels[next(v for k,v in sheet.items() if k.endswith('}id'))]
                    lines=[]
                    for row in xml(loc).iter():
                        if tag(row)!='row' or row.get('hidden')=='1':continue
                        cells=[]
                        for c in row:
                            if tag(c)!='c':continue
                            v=c.findtext('{*}v','') or ''
                            if c.get('t')=='s':v=sst[int(v)]
                            elif c.get('t')=='inlineStr':v=texts(c)
                            if c.find('{*}f') is not None: v=(v+' [缓存值]') if v else '[未计算]'
                            if v: cells.append(c.get('r','')+'='+clean(v))
                        if cells: lines.append('  '.join(cells))
                    yield sheet.get('name'),'\n'.join(lines)
            else:
                meta={'source':file.name,'fonts':[],'colors':{},'fixed':[],'pictures':[]}
                pres=xml('ppt/presentation.xml')
                size=pres.find('{*}sldSz')
                w,h=(int(size.get(a)) for a in ['cx','cy']) if size is not None else (12192000,6858000)
                meta['ratio']=round(w/h,5)
                themes=sorted(n for n in ns if re.fullmatch(r'ppt/theme/theme\d+.xml',n))
                if themes:
                    theme=xml(themes[0])
                    for slot in theme.iter():
                        k=tag(slot)
                        if k in ['latin','ea'] or k=='font' and slot.get('script')=='Hans':
                            name=slot.get('typeface')
                            if name and name not in meta['fonts']:meta['fonts'].append(name)
                        if k in ('accent1','accent2','accent3','dk1','lt1','dk2','lt2') and len(slot):
                            v=slot[0].get('lastClr',slot[0].get('val',''))
                            if re.fullmatch('[0-9a-fA-F]{6}',v):meta['colors'][k]='#'+v
                masters=sorted(n for n in ns if re.fullmatch('ppt/slideMasters/slideMaster[0-9]+.xml',n))
                slides=sorted([n for n in ns if re.fullmatch('ppt/slides/slide[0-9]+.xml',n)],key=key)
                meta['masters']=len(masters)
                layouts=sorted(n for n in ns if re.fullmatch('ppt/slideLayouts/slideLayout[0-9]+.xml',n))
                for place in masters[:2]+slides[:1]+layouts[:32]:
                    root=xml(place)
                    rel=posixpath.join(posixpath.dirname(place),'_rels',posixpath.basename(place)+'.rels')
                    refs={n.get('Id'):posixpath.normpath(posixpath.join(posixpath.dirname(place),n.get('Target',''))).lstrip('/') for n in xml(rel) if n.get('TargetMode')!='External'} if rel in ns else {}
                    for shape in root.iter():
                        if tag(shape) not in ['sp','pic']: continue
                        off=shape.find('.//{*}xfrm/{*}off')
                        ex=shape.find('.//{*}xfrm/{*}ext')
                        if off is None or ex is None:continue
                        rect=[round(int(n.get(a,'0'))/b,5) for n,a,b in [(off,'x',w),(off,'y',h),(ex,'cx',w),(ex,'cy',h)]]
                        if tag(shape)=='pic':
                            rid=next((v for x in shape.iter() for k,v in x.items() if k.endswith('}embed')),None)
                            ref=refs.get(rid,'')
                            if ref in ns and len(meta['pictures'])<6 and not any(o['file']==ref for o in meta['pictures']) and ref.lower().endswith(('.png','.jpg','.jpeg')) and z.getinfo(ref).file_size<2097152:
                                mime='png' if ref.lower().endswith('.png') else 'jpeg'
                                meta['pictures'].append(dict(origin=place,box=rect,file=ref,uri='data:image/'+mime+';base64,'+base64.b64encode(z.read(ref)).decode()))
                                if len(meta['pictures'])>=6:break
                        elif rect[1]<.16 or rect[1]>.8:
                            meta['fixed'].append(dict(origin=place,box=rect,text=paragraphs(shape)[:120]))
                yield '_template',meta
                for n in slides: yield n,paragraphs(xml(n))
    else: raise ValueError('请由宿主读取此格式或转换后导入')

def run(out,paths):
    dest=Path(out)
    dest.mkdir(parents=True,exist_ok=False)
    rows=[];warnings=[];seen={};templates=[]
    for i,name in enumerate(paths):
        f=Path(name)
        try:
            for loc,record in read(f):
                if loc=='_template':
                    file='template-'+str(i+1)+'.json'
                    (dest/file).write_text(json.dumps(record,ensure_ascii=False,indent=2),encoding='utf8')
                    templates.append(file)
                    continue
                if not clean(record):warnings.append(f.name+' '+loc+' 没有文本，需检查图像')
                for n,line in enumerate(record.splitlines(),1):
                    t=clean(line)
                    if not t:continue
                    src=f.name+' / '+loc+' / '+str(n)
                    if t in seen:
                        rows[seen[t]]['sources'].append(src);continue
                    seen[t]=len(rows)
                    rows.append(dict(id='E'+str(len(rows)+1),sources=[src],text=t))
        except Exception as exc:warnings.append(f.name+' '+str(exc))
    (dest/'evidence.json').write_text(json.dumps(dict(lines=rows,warnings=warnings,templates=templates),ensure_ascii=False,indent=2),encoding='utf8')
    print(json.dumps(dict(unique=len(rows),templates=templates,warnings=warnings),ensure_ascii=False))
    return 0 if rows or templates else 2
if __name__=='__main__':
    if len(sys.argv)<3:sys.exit('python3 intake.py 新目录 文件…')
    sys.exit(run(sys.argv[1],sys.argv[2:]))
