import json,re,unicodedata
TONE={'̄':1,'́':2,'̌':3,'̀':4}
def split_tone(s):
    d=unicodedata.normalize('NFD',s);t=5;out=''
    for ch in d:
        if ch in TONE:t=TONE[ch]
        else: out+=ch
    out=unicodedata.normalize('NFC',out).replace('ü','ü')
    return out,t
def readall(f):
    m={}
    for l in open(f,encoding='utf8'):
        if l.startswith('#') or ':' not in l: continue
        code,rest=l.split(':',1);rd=rest.split('#')[0].strip()
        ch=chr(int(code.strip()[2:],16));m[ch]=[split_tone(x.strip()) for x in rd.split(',') if x.strip()]
    return m
allp=readall('/home/claude/dl/pinyin-data/pinyin.txt')
common=readall('/home/claude/dl/pinyin-data/kMandarin_8105.txt')
W=json.load(open('/home/claude/repo/data/words.json')) if False else None
import ast
txt=open('/home/claude/repo/data/words.js',encoding='utf8').read()
W=json.loads(txt[txt.index('=[')+1:txt.rindex(']')+1])
# candidate chars ranked
rank={}
pos=0
for w in W:  # single-char words first
    if len(w[1])==1: rank.setdefault(w[1],pos);pos+=1
for w in W:
    for ch in w[1]: rank.setdefault(ch,pos);pos+=1
for ch in common: rank.setdefault(ch,pos+100000)
valid=set()
for ch,rs in common.items():
    for s,t in rs: valid.add(s)
best={}
for ch,r in sorted(rank.items(),key=lambda x:x[1]):
    rs=allp.get(ch) or common.get(ch)
    if not rs: continue
    mono=len(set(rs))==1
    for i,(s,t) in enumerate(rs):
        if t==5: continue
        k=(s,t);hsk=r<100000;score=(0 if hsk and mono else 1 if mono else 2 if hsk and i==0 else 3 if i==0 else 4, r)
        if k not in best or score<best[k][0]: best[k]=(score,ch)
# tone mark placement
MARK={1:'̄',2:'́',3:'̌',4:'̀'}
def mark(s,t):
    v='aeiouü'
    if 'a' in s: i=s.index('a')
    elif 'e' in s: i=s.index('e')
    elif 'ou' in s: i=s.index('o')
    else:
        idx=[k for k,c in enumerate(s) if c in v]
        if not idx: return s
        i=idx[-1]
    return unicodedata.normalize('NFC',s[:i+1]+MARK[t]+s[i+1:])
INIT=['b','p','m','f','d','t','n','l','g','k','h','j','q','x','zh','ch','sh','r','z','c','s']
FIN=['a','o','e','i','u','ü','ai','ei','ao','ou','an','en','ang','eng','ong','er','ia','iao','ie','iu','ian','in','iang','ing','iong','ua','uo','uai','ui','uan','un','uang','ueng','üe','üan','ün']
ZERO={'i':'yi','ia':'ya','iao':'yao','ie':'ye','iu':'you','ian':'yan','in':'yin','iang':'yang','ing':'ying','iong':'yong','u':'wu','ua':'wa','uo':'wo','uai':'wai','ui':'wei','uan':'wan','un':'wen','uang':'wang','ueng':'weng','ü':'yu','üe':'yue','üan':'yuan','ün':'yun'}
def spell(I,F):
    if I=='': return ZERO.get(F,F)
    if I in('j','q','x') and F.startswith('ü'): return I+'u'+F[1:]
    return I+F
grid={}
for F in FIN:
    for I in ['']+INIT:
        s=spell(I,F)
        if s not in valid: continue
        if I in('j','q','x') and F[0] in 'u' : continue  # ju means jü; skip u-row
        if F=='o' and I in('d','t','n','l','g','k','h'): continue
        tones=[]
        for t in (1,2,3,4):
            b=best.get((s,t))
            tones.append([mark(s,t),b[1]] if b else None)
        if any(tones): grid[I+'|'+F]=[s,tones]
print(len(grid),'cells')
for k in ['|a','b|a','zh|i','j|ü','l|ü','|ü','x|üan','m|a','n|üe','|er','r|i']:
    print(k,grid.get(k))
json.dump({'INIT':INIT,'FIN':FIN,'grid':grid},open('/tmp/pinyin.json','w'),ensure_ascii=False)
