import json, sys, urllib.request, urllib.parse, xml.etree.ElementTree as ET
from html.parser import HTMLParser
BASE="https://insyokuten.github.io/restaurant-growth-hub"
errors=[]; cache={}
def get(url):
 if url not in cache:
  try:
   with urllib.request.urlopen(urllib.request.Request(url,headers={"User-Agent":"RestaurantGrowthHub-SEO-Audit/1.0"}),timeout=30) as r: cache[url]=(r.status,r.geturl(),r.read().decode("utf-8","replace"))
  except Exception as e: cache[url]=(0,url,str(e))
 return cache[url]
class Page(HTMLParser):
 def __init__(self): super().__init__(); self.title=""; self.h=[]; self.meta={}; self.canon=[]; self.links=[]; self.ld=[]; self.mode=None
 def handle_starttag(self,t,a):
  d=dict(a)
  if t=="title": self.mode="title"
  if t=="h1": self.h.append(""); self.mode="h1"
  if t=="meta": self.meta[d.get("property",d.get("name",""))]=d.get("content","")
  if t=="link" and "canonical" in d.get("rel","").split(): self.canon.append(d.get("href",""))
  if t=="a" and d.get("href"): self.links.append(d["href"])
  if t=="script" and d.get("type")=="application/ld+json": self.ld.append(""); self.mode="ld"
 def handle_data(self,s):
  if self.mode=="title": self.title+=s
  if self.mode=="h1": self.h[-1]+=s
  if self.mode=="ld": self.ld[-1]+=s
 def handle_endtag(self,t):
  if t in ("title","h1","script"): self.mode=None
def fail(url,msg): errors.append(url+" — "+msg)
status,_,xml=get(BASE+"/sitemap.xml")
if status!=200: sys.exit("Sitemap unavailable: "+xml[:200])
root=ET.fromstring(xml)
urls=[e.text for e in root.iter() if e.tag.endswith("}loc") and e.text and e.text.startswith(BASE+"/articles/") and e.text.rstrip("/") != BASE+"/articles"]
if not urls: sys.exit("No article URLs found")
for url in urls:
 status,final,html=get(url)
 if status!=200 or final!=url: fail(url,"HTTP/redirect "+str(status)+" "+final); continue
 p=Page(); p.feed(html)
 if len(p.h)!=1 or not p.h[0].strip(): fail(url,"H1 count/content")
 h=p.h[0].strip() if p.h else ""
 if not h or not (p.title.strip()==h or p.title.strip().startswith(h+" | ")): fail(url,"title/H1 mismatch")
 if p.canon!=[url]: fail(url,"canonical mismatch")
 if p.meta.get("og:title")!=h: fail(url,"OG title mismatch")
 if not p.meta.get("description") or p.meta.get("og:description")!=p.meta.get("description"): fail(url,"description mismatch")
 if p.meta.get("og:url")!=url: fail(url,"OG URL mismatch")
 try:
  data=[json.loads(x) for x in p.ld]; posts=[x for x in data if isinstance(x,dict) and x.get("@type")=="BlogPosting"]
  if len(posts)!=1 or posts[0].get("headline")!=h or posts[0].get("mainEntityOfPage")!=url: fail(url,"BlogPosting mismatch")
 except Exception: fail(url,"invalid JSON-LD")
 for href in p.links:
  target=urllib.parse.urljoin(url,href); parts=urllib.parse.urlsplit(target)
  if parts.netloc!="insyokuten.github.io" or not parts.path.startswith("/restaurant-growth-hub/"): continue
  target=urllib.parse.urlunsplit((parts.scheme,parts.netloc,parts.path,parts.query,""))
  st,dest,_=get(target)
  if st!=200 or dest!=target: fail(url,"internal link "+target+" HTTP "+str(st)+" -> "+dest)
print("Articles:",len(urls),"URLs checked:",len(cache),"Issues:",len(errors))
for e in errors: print(e)
if len(urls)<24: print("Expected at least 24 articles"); errors.append("article count")
sys.exit(bool(errors))
