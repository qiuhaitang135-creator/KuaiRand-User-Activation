"""Independent SQL re-count directly from the two source files."""
import os,sys,json,math
from pathlib import Path
os.chdir(Path(__file__).resolve().parent.parent)
sys.path.insert(0,'.lib')
import duckdb
q=duckdb.connect().execute
d=json.loads(Path('data/metrics.json').read_text())
q("set threads=4; set memory_limit='1700MB'")
q("""create table source as
select user_id::int uid,date::int dt,time_ms tm,long_view::int v,
is_comment::int c,is_follow::int f,(comment_stay_time>0)::int x,
is_profile_enter::int y,is_hate::int h from read_csv_auto('raw/log_standard_*.csv')""")
n,ids,miss,invalid=q("""select count(*),count(distinct uid),count(*)-count(uid+dt+tm+v+c+f+x+y+h),
count(*) filter(least(v,c,f,x,y,h)<0 or greatest(v,c,f,x,y,h)>1) from source""").fetchone()
print(n,ids,miss,invalid)
assert n==d['rows'] and ids==d['users'] and miss==invalid==0
for phase,start,cut,end in [('main',20220408,20220422,20220428),('check',20220418,20220502,20220508)]:
    g=d[phase]
    for key,sig,act in [('comment','x','c'),('follow','y','f')]:
        q(f"""create or replace temp table test as
        with candidates as (
        select uid,sum(v) views_n,sum({sig}) signals from source where dt>={start} and dt<{cut}
        group by uid having sum(v)>={g['threshold']} and max({act})=0),
        observed as (select uid,min(tm) filter({act}=1) hit,
        min(tm) filter({sig}=1 and h=0 and {act}=0) revisit
        from source where dt between {cut} and {end} group by uid)
        select uid,hit is not null natural_hit,
        signals>0 and revisit is not null and (hit is null or revisit<hit) opp,
        row_number() over(order by views_n desc,uid) rv,
        row_number() over(order by signals desc,views_n desc,uid) rs
        from candidates left join observed using(uid)""")
        assert list(q("select count(*),sum(natural_hit) from test").fetchone())==g[key]['total']
        for pct,r in g[key]['ranks'].items():
            k=math.ceil(g[key]['total'][0]*int(pct)/100)
            for kind,rule in [('v','volume'),('s','scene')]:
                actual=q(f"select count(*),sum(natural_hit),sum(opp),sum(opp and natural_hit) from test where r{kind}<={k}").fetchone()
                assert actual==(k,r[rule],r[kind+'Reach'],r[kind+'Natural']),(phase,key,pct,kind,actual)
print('PASS: all 24 ranked lists match independent SQL calculations')
