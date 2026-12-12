"""Check pages for missing local resources, duplicate IDs, and broken fragments."""
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urlsplit
import json
import re

ROOT = Path(__file__).resolve().parents[1]
PAGES = [ROOT / 'index.html', ROOT / 'assets/resume.html']
errors = []


class Page(HTMLParser):
    def __init__(self, path):
        super().__init__()
        self.path = path
        self.ids = set()
        self.links = []
        self.in_json_ld = False

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if 'id' in attrs:
            if attrs['id'] in self.ids:
                errors.append(f'{self.path.name}: duplicate id {attrs["id"]}')
            self.ids.add(attrs['id'])
        if tag == 'img' and not attrs.get('alt'):
            errors.append(f'{self.path.name}: missing image alt')
        for field in ('href', 'src'):
            if attrs.get(field):
                self.links.append(attrs[field])
        self.in_json_ld = tag == 'script' and attrs.get('type') == 'application/ld+json'

    def handle_data(self, data):
        if self.in_json_ld:
            try:
                json.loads(data)
            except ValueError as error:
                errors.append(f'{self.path.name}: invalid JSON-LD: {error}')

    def handle_endtag(self, tag):
        if tag == 'script':
            self.in_json_ld = False


# Check url(...) in the stylesheets shipped by the Pages workflow.
CSS_URL = re.compile(r"""\burl\(\s*(['"]?)(.*?)\1\s*\)""", re.IGNORECASE | re.DOTALL)


def css_links(path):
    css = path.read_text(encoding='utf-8')
    css = re.sub(r'/\*.*?\*/', '', css, flags=re.DOTALL)
    return [match[2].strip() for match in CSS_URL.finditer(css)]


parsed = {}
for page in PAGES:
    parser = Page(page)
    parser.feed(page.read_text(encoding='utf-8'))
    parsed[page.resolve()] = parser

links = {page: parser.links for page, parser in parsed.items()}
for stylesheet in (ROOT / 'assets/site').rglob('*.css'):
    links[stylesheet] = css_links(stylesheet)

for source, targets in links.items():
    for target in targets:
        url = urlsplit(target)
        if url.scheme or url.netloc:
            continue
        destination = (source.parent / unquote(url.path)).resolve() if url.path else source
        if not destination.is_relative_to(ROOT):
            errors.append(f'Escaping path: {target}')
            continue
        if not destination.exists():
            errors.append(f'{source.name}: missing {target}')
        if url.fragment and destination in parsed and unquote(url.fragment) not in parsed[destination].ids:
            errors.append(f'{source.name}: missing fragment {target}')

if errors:
    raise SystemExit('\n'.join(errors))
print(f'PASS: {len(PAGES)} HTML pages, local HTML and CSS resources, internal anchors, image alt text, and JSON-LD.')
