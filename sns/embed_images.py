# portfolio.html 과 같은 폴더에서 실행: python embed_images.py
import base64, re, urllib.request
html = open('portfolio.html', encoding='utf-8').read()
for url in set(re.findall(r'https://www\.figma\.com/api/mcp/asset/[\w\-/]+\.png', html)):
    with urllib.request.urlopen(url) as r:
        data = base64.b64encode(r.read()).decode()
    html = html.replace(url, 'data:image/png;base64,' + data)
open('portfolio_embedded.html', 'w', encoding='utf-8').write(html)
print('완료: portfolio_embedded.html')
