import json,re,difflib
from pypinyin import lazy_pinyin
asr=json.load(open('asr.json'))
# recognized chars with times
rc=[]
for seg in asr:
    toks=seg['toks']
    for k,(tok,t) in enumerate(toks):
        nt=toks[k+1][1] if k+1<len(toks) else min(seg['end'],t+0.4)
        cs=[c for c in tok if re.match(r'[一-鿿]',c)]
        for j,c in enumerate(cs):
            rc.append((c,t+(nt-t)*j/len(cs)))
# lyric phrases
phr=[]; sec=None
for line in open('lyrics.txt',encoding='utf-8'):
    line=line.strip()
    if not line: continue
    m=re.match(r'\[(.*)\]',line)
    if m: sec=m.group(1); continue
    for p in re.split(r'[，。？！]',line):
        p=p.strip()
        if p: phr.append({'text':p,'section':sec})
lc=[];owner=[]
for i,p in enumerate(phr):
    for c in p['text']:
        if re.match(r'[一-鿿]',c): lc.append(c); owner.append(i)
py=lambda s:[x.replace('zh','z').replace('ch','c').replace('sh','s').replace('ng','n') for x in lazy_pinyin(s)]
a=py(''.join(lc)); b=py(''.join(c for c,_ in rc))
sm=difflib.SequenceMatcher(None,a,b,autojunk=False)
ct=[None]*len(lc)
for blk in sm.get_matching_blocks():
    for k in range(blk.size): ct[blk.a+k]=rc[blk.b+k][1]
for i,p in enumerate(phr):
    ts=[ct[k] for k in range(len(lc)) if owner[k]==i and ct[k] is not None]
    p['start']=min(ts) if ts else None; p['last']=max(ts) if ts else None
    p['matched']=f"{len(ts)}/{owner.count(i)}"
# fill missing by interpolation
for i,p in enumerate(phr):
    if p['start'] is None:
        prev=next((q['last'] for q in reversed(phr[:i]) if q['last']),0); nxt=next((q['start'] for q in phr[i+1:] if q['start']),prev+3)
        p['start']=prev+0.3; p['last']=nxt-0.3
for i,p in enumerate(phr):
    nxt=phr[i+1]['start'] if i+1<len(phr) else p['last']+3
    p['end']=round(min(nxt-0.05,p['last']+1.2),2); p['start']=round(p['start']-0.1,2)
    print(f"{p['start']:6.1f}-{p['end']:6.1f} {p['matched']:>6} [{p['section']}] {p['text']}")
# per-char times
for i,p in enumerate(phr):
    idx=[k for k in range(len(lc)) if owner[k]==i]
    times=[ct[k] for k in idx]
    # interpolate gaps between start and last
    n=len(times); s0=p['start']+0.1; s1=max(p.get('last') or s0, s0)
    for j in range(n):
        if times[j] is None:
            times[j]=round(s0+(s1-s0)*j/max(n-1,1),2)
    for j in range(1,n): times[j]=max(times[j],times[j-1])
    p['chars']=[round(t,2) for t in times]
json.dump([{k:p[k] for k in('text','section','start','end','chars')} for p in phr],open('timing.json','w'),ensure_ascii=False,indent=1)
