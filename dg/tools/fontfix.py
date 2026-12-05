# Adds the metric-matched fallback families (defined in Squarespace custom CSS) to font stacks in CSS only.
import re,sys
OS='Oswald,"NLM Oswald A","NLM Oswald R",Impact,sans-serif';IN='Inter,"NLM Inter A","NLM Inter R",sans-serif'
def fx(t):return t.replace('Oswald,Impact,sans-serif',OS).replace('Inter,sans-serif',IN)
for f in sys.argv[1:]:
    s=open(f).read()
    if f.endswith('.js'):
        # card.js: CSS lives in st.textContent string concatenation only
        a=s.index("st.textContent=");b=s.index("document.head.appendChild(st)")
        s=s[:a]+fx(s[a:b])+s[b:]
    else:
        s=re.sub(r'<style[^>]*>.*?</style>',lambda m:fx(m.group(0)),s,flags=re.S)
    open(f,'w').write(s);print(f,s.count('NLM Oswald A'),s.count('NLM Inter A'))
