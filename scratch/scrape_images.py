import urllib.request
import re

urls = ['https://www.iiitdmj.ac.in/', 'https://www.iiitdmj.ac.in/aboutus.php', 'https://www.iiitdmj.ac.in/gallery.php', 'https://www.iiitdmj.ac.in/facilities.php', 'https://www.iiitdmj.ac.in/cse.php']
images = set()

for url in urls:
    try:
        req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
        html = urllib.request.urlopen(req).read().decode('utf-8', errors='ignore')
        matches = re.findall(r'<img[^>]+src=[\"\'](.*?)[\"\']', html, re.IGNORECASE)
        for m in matches:
            if not m.startswith('http'):
                m = 'https://www.iiitdmj.ac.in/' + m.lstrip('/')
            images.add(m)
    except Exception as e:
        print(f'Failed {url}: {e}')

for img in sorted(images):
    print(img)
