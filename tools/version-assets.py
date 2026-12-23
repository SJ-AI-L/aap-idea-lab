#!/usr/bin/env python3
"""Version local asset URLs so existing browser sessions cannot mix releases."""
from pathlib import Path
import re
import sys
root = Path(__file__).resolve().parent.parent
version = sys.argv[1] if len(sys.argv) > 1 else '20261223-reference-2'
files = [root/'index.html', *root.glob('experiments/*/*.html'), *root.glob('experiments/*/*.js'), *root.glob('assets/*.js'), *root.glob('assets/*.css')]
pattern = re.compile(r'''(?P<path>(?:/assets/|/data/|\./)[^\s'"<>()?]+\.(?:json|js|css|png|svg|ttf))(?![A-Za-z0-9.])(?:\?v=[\w.-]+)?''')
for path in files:
    source = path.read_text()
    result = pattern.sub(lambda m: m['path']+'?v='+version, source)
    if result != source:
        path.write_text(result)
