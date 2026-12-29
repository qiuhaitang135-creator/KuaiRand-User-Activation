"""Aggregate standard exposure logs. No individual records are exported."""
from pathlib import Path
import sys, os, json, csv, math
os.chdir(Path(__file__).resolve().parent.parent)
sys.path.insert(0,'.lib')
import duckdb
db=duckdb.connect()
db.execute("set threads=4; set memory_limit='1600MB'")
query=db.execute
query("""create table daily as
select user_id uid, date::int d, count(*) n,sum(long_view) v,
sum(is_comment) c,sum(is_follow) f,
count(*) filter(comment_stay_time>0) x,
count(*) filter(is_profile_enter=1) y,
min(time_ms) filter(comment_stay_time>0 and is_hate=0 and is_comment=0) cx,
min(time_ms) filter(is_profile_enter=1 and is_hate=0 and is_follow=0) fy,
min(time_ms) filter(is_comment=1) ct,min(time_ms) filter(is_follow=1) ft,
sum(is_rand) rnd
from read_csv_auto('raw/log_standard_*.csv',header=true)
group by 1,2""")
rows,users,dates,first,last,rnd=query('select sum(n),count(distinct uid),count(distinct d),min(d),max(d),sum(rnd) from daily').fetchone()
print(rows,users,dates,first,last,rnd)
assert users==1000 and rnd==0
out=dict(rows=rows,users=users,dates=dates,first=first,last=last)
def analyse(start,cut,end):
    visits=query(f"""select uid, min(cx),min(fy),min(ct),min(ft) from daily
                    where d between {cut} and {end} group by uid""").fetchall()
    raw=query(f"""select uid, sum(v),sum(c),sum(f),sum(x),sum(y),
    coalesce((select sum(b.c) from daily b where b.uid=a.uid and b.d between {cut} and {end}),0),
    coalesce((select sum(b.f) from daily b where b.uid=a.uid and b.d between {cut} and {end}),0)
    from daily a where d>={start} and d<{cut} group by uid order by uid""").fetchall()
    pool=[a for a in raw if a[1]>0]
    threshold=sorted(a[1] for a in pool)[len(pool)//2]
    high=[a for a in pool if a[1]>=threshold]
    both=[a for a in high if a[2]==0 and a[3]==0]
    data=dict(base=len(raw),active=len(pool),high=len(high),threshold=threshold,both=len(both))
    for i,key in enumerate(('comment','follow')):
        reachable={a[0] for a in visits if a[1+i] is not None and
                   (a[3+i] is None or a[1+i]<a[3+i])}
        people=[a for a in high if a[2+i]==0]
        def stats(group):
            return [len(group),sum(a[6+i]>0 for a in group)]
        buckets=[stats([a for a in people if lo<=a[4+i]<hi]) for lo,hi in [(0,1),(1,6),(6,21),(21,10**9)]]
        volume=sorted(people,key=lambda a:(-a[1],a[0]))
        scene=sorted(people,key=lambda a:(-a[4+i],-a[1],a[0]))
        ranks={}
        for pct in (20,30,50):
            k=math.ceil(len(people)*pct/100)
            p,q=volume[:k],scene[:k]
            common=set(p)&set(q)
            ranks[pct]=dict(k=k,volume=stats(p)[1],scene=stats(q)[1],common=len(common),common_hit=stats(common)[1],signal=sum(a[4+i]>0 for a in q))
            for name,group in [('v',p),('s',q)]:
                matched=[a for a in group if a[0] in reachable and a[4+i]>0]
                ranks[pct][name+'Reach'],ranks[pct][name+'Natural']=stats(matched)
        assert sum(g[0] for g in buckets)==len(people)
        data[key]=dict(total=stats(people),buckets=buckets,ranks=ranks)
    data['union']=sum(a[2]==0 or a[3]==0 for a in high)
    assert data['union']==sum(data[k]['total'][0] for k in ['comment','follow'])-len(both)
    return data
out['main']=analyse(20220408,20220422,20220428)
out['check']=analyse(20220418,20220502,20220508)
print(json.dumps(out))
Path('data/metrics.json').write_text(json.dumps(out,indent=2),encoding='utf8')
with open('data/comparison.csv','w',newline='',encoding='utf-8-sig') as f:
    w=csv.writer(f)
    w.writerow(['窗口','场景','预算%','沉默人数','后7天自然互动人数','入选人数','长看排序命中','场景排序命中','名单重合','重合命中','入选有信号','基准再访机会','基准再访后自然互动','场景再访机会','场景再访后自然互动'])
    for name,period in [('主窗口','main'),('复核','check')]:
        for label,key in [('评论','comment'),('关注','follow')]:
            s=out[period][key]
            for pct,t in s['ranks'].items():w.writerow([name,label,pct,*s['total'],*t.values()])
