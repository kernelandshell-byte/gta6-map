import json,html
CSS='''<style>
.nlma{max-width:860px;margin:0 auto;padding:10px 0 30px;font:400 17px/1.6 Inter,"NLM Inter A","NLM Inter R",sans-serif;color:#e9e3f3}
.nlma .k{margin:0;font:600 12px/1.2 Inter,"NLM Inter A","NLM Inter R",sans-serif;letter-spacing:.14em;text-transform:uppercase;color:#f40c9b}
.nlma h1{margin:8px 0 4px;font:700 clamp(40px,6vw,68px)/1 Oswald,"NLM Oswald A","NLM Oswald R",Impact,sans-serif;text-transform:uppercase;color:#fff}
.nlma .role{margin:0 0 22px;color:#b9afc9;font-size:16px}
.nlma .hd{display:flex;gap:28px;align-items:center;margin:0 0 24px}
.nlma .hd .role{margin:0}
.nlma .hd img{flex:none;width:156px;height:156px;border-radius:18px;object-fit:cover;box-shadow:0 0 0 3px #f40c9b,0 0 24px rgba(244,12,155,.35)}
.nlma .bio p{margin:0 0 14px}
.nlma h2{margin:34px 0 14px;font:700 22px/1.1 Oswald,"NLM Oswald A","NLM Oswald R",Impact,sans-serif;letter-spacing:.04em;text-transform:uppercase;color:#f40c9b}
.nlma .chips{display:flex;flex-wrap:wrap;gap:8px;margin:0;padding:0;list-style:none}
.nlma .chips li{margin:0;padding:0;list-style:none}
.nlma .chips li::before{content:none!important;display:none!important}
.nlma .chips a{display:inline-block;padding:7px 14px;border:1px solid #2e1d45;border-radius:999px;background:#140b22;color:#e9e3f3!important;font:600 13px/1.2 Inter,"NLM Inter A","NLM Inter R",sans-serif;text-decoration:none!important}
.nlma .chips a:hover{border-color:#f40c9b}
.nlma .links a{color:#ff7ccc!important}
.nlma-list{display:grid;gap:10px;min-height:780px}
.nlma-list .it{display:flex;gap:14px;align-items:center;padding:10px;border:1px solid #241634;border-radius:12px;background:#0f0818;text-decoration:none!important;color:#fff!important;transition:border-color .15s}
.nlma-list .it:hover{border-color:#f40c9b}
.nlma-list img,.nlma-list .ph{flex:none;width:120px;height:68px;border-radius:8px;object-fit:cover;background:#1b1029}
.nlma-list .tx{display:flex;flex-direction:column;gap:4px;min-width:0}
.nlma-list .mt{font:600 12px/1.2 Inter,"NLM Inter A","NLM Inter R",sans-serif;color:#f40c9b}
.nlma-list .tt{font:700 16px/1.25 Oswald,"NLM Oswald A","NLM Oswald R",Impact,sans-serif;text-transform:uppercase;letter-spacing:.01em}
.nlma .more{display:inline-block;margin-top:14px;color:#ff7ccc!important;font-weight:600}
@media (min-width:768px){.fe-block:has(.nlma){grid-column:2/26!important}}
@media (max-width:767px){.nlma .hd{flex-direction:column;align-items:flex-start;gap:18px}.nlma .hd img{width:116px;height:116px;border-radius:16px}.nlma{font-size:16px}.nlma-list img,.nlma-list .ph{width:96px;height:54px}.nlma-list .tt{font-size:15px}.nlma-list{min-height:700px}}
</style>'''
W={
 'josh':dict(id='63d4a80ab24cc745fcd52935',name='Josh',role='Founder and editor-in-chief',
  bio=["Josh started NeonLightsMedia in early 2022 and still runs it. He studied game design and has been building gaming websites since he was 14.",
       "He has put an unhealthy number of hours into The Binding of Isaac, covers strategy games, shooters and European indie projects, and has a soft spot for rough indies and AA games that try something weird."],
  covers=[('GTA 6','/gta-6'),('ARC Raiders','/arc-raiders'),('Crimson Desert','/crimson-desert'),('Palworld','/palworld'),('007 First Light','/007-first-light'),('Fortnite','/blog/tag/Fortnite'),('Opinion','/blog/category/Opinion')]),
 'harper':dict(id='6a5a6d828698ed372eee5f76',name='Harper',role='Guides writer',
  bio=["Harper plays the long ones all the way to the credits, then goes back for 100%.",
       "Most weeks it's a quiet Stardew Valley farm one evening and Overwatch or Marvel Rivals lobbies the next."],
  covers=[('GTA 6','/gta-6'),('Life is Strange: Reunion','/blog/tag/Life+is+Strange%3A+Reunion'),('Zelda','/blog/tag/Zelda'),('Splatoon','/blog/tag/Splatoon'),('Marvel','/blog/tag/Marvel'),('Guides','/blog/category/Guide')]),
 'jori':dict(id='6a5aaaa09359ff0b374cd25b',name='Jori',role='News and guides writer',
  bio=["Jori runs the news desk, which mostly means reading a lot of patch notes and working out which leaks are real.",
       "Off the clock it's Battlefield, ARC Raiders or Fortnite."],
  covers=[('News','/blog/category/News'),('Windrose','/windrose'),('Crimson Desert','/crimson-desert'),('Halo','/blog/tag/Halo'),('Destiny','/blog/tag/Destiny'),('Diablo 4','/blog/tag/Diablo+4')]),
}
LINKS={'josh':[('LinkedIn','https://www.linkedin.com/in/joshua-sascha-miguel-van-den-toorn-2982a4375/'),('Steam','https://steamcommunity.com/id/AngryWalnut/'),('X','https://x.com/kernelandshell'),('TikTok','https://www.tiktok.com/@theangrywalnut')],
 'harper':[('Steam','https://steamcommunity.com/id/c4ush/')],
 'jori':[('Steam','https://steamcommunity.com/profiles/76561197967681169/'),('Bluesky','https://bsky.app/profile/arenaent.bsky.social')]}
PHOTO={'josh':('https://kernelandshell-byte.github.io/gta6-map/authors/photo/josh.webp','Josh, founder of NeonLightsMedia'),'jori':('https://kernelandshell-byte.github.io/gta6-map/authors/photo/jori.webp','Jori, news writer at NeonLightsMedia')}
def page(slug):
    w=W[slug];e=html.escape;url='https://www.neonlightsmedia.com/authors/'+slug
    links=LINKS[slug]
    ld={"@context":"https://schema.org","@type":"ProfilePage","url":url,"mainEntity":{"@type":"Person","@id":url+"#person","name":w['name'],"jobTitle":w['role'],"url":url,"worksFor":{"@type":"Organization","name":"NeonLightsMedia","url":"https://www.neonlightsmedia.com"},"sameAs":[u for _,u in links]}}
    if slug in PHOTO: ld['mainEntity']['image']=PHOTO[slug][0]
    head=['<p class="k">Writer</p>','<h1>%s</h1>'%e(w['name']),'<p class="role">%s at NeonLightsMedia</p>'%e(w['role'])]
    if slug in PHOTO:
        src,alt=PHOTO[slug]
        h=[CSS,'<article class="nlma">','<header class="hd"><img src="%s" alt="%s" width="156" height="156" decoding="async"><div>'%(src,e(alt))]+head+['</div></header>','<div class="bio">']
    else:
        h=[CSS,'<article class="nlma">']+head+['<div class="bio">']
    h+=['<p>%s</p>'%e(p) for p in w['bio']]
    h.append('</div>')
    if links:
        h.append('<h2>Find %s online</h2><ul class="chips links">'%e(w['name'])+''.join('<li><a href="%s" rel="me noopener" target="_blank">%s</a></li>'%(e(u),e(t)) for t,u in links)+'</ul>')
    h.append('<h2>Writes about</h2><ul class="chips">'+''.join('<li><a href="%s">%s</a></li>'%(e(u),e(t)) for t,u in w['covers'])+'</ul>')
    h.append('<h2>Latest from %s</h2><div class="nlma-list" data-author="%s" data-n="10"></div>'%(e(w['name']),w['id']))
    h.append('<a class="more" href="/write-for-us-authors">Meet the whole team &rarr;</a>')
    h.append('</article>')
    h.append('<script type="application/ld+json">%s</script>'%json.dumps(ld,ensure_ascii=False))
    h.append('<script src="https://kernelandshell-byte.github.io/gta6-map/authors/author.js" defer></script>')
    return '\n'.join(h)
for s in W:
    open(s+'.html','w').write(page(s))
print('ok')
