# Makes src/lib/trades.data.ts from the API's business templates (main-app/apps/api/templates/*.json).
# Run again when a template's groups, blocks or categories change:
#   python3 scripts/trades.py ~/BOAI-Build-Test/code/main-app/apps/api/templates > src/lib/trades.data.ts
import json, glob, os, sys
src = sys.argv[1]
groups, trades = [], []
for f in sorted(glob.glob(os.path.join(src, '*.json'))):
    d = json.load(open(f))
    if not isinstance(d, dict): continue
    body = d.get('body') or {}
    if d.get('kind') == 'group':
        groups.append({'key': d['key'], 'name': d['names']['en'], 'about': d['names'].get('about', ''), 'blocks': body.get('blocks', []),
                       'comesWith': d.get('comesWith') or [], 'resellOnly': bool(body.get('resellOnly'))})
    elif d.get('kind') == 'trade':
        trades.append({'key': d['key'], 'name': d['names']['en'], 'settings': d['names'].get('settings', ''), 'groups': d.get('groups') or [],
                       'blocks': body.get('blocks', []), 'dropBlocks': d.get('dropBlocks') or [], 'comesWith': d.get('comesWith') or [],
                       'canAdd': d.get('canAdd') or [], 'makes': bool(d.get('makes')), 'equipment': bool(d.get('equipment')),
                       'regulated': bool(body.get('regulated')), 'synonyms': d.get('synonyms') or [],
                       'categories': [c['names']['en'] for c in body.get('categories', [])]})
print('// Made by scripts/trades.py from main-app/apps/api/templates/*.json (the business templates). Do not edit by hand.')
print('import type { TemplateGroup, TemplateTrade } from \'./trades\'\n')
print('export const TEMPLATE_GROUPS: TemplateGroup[] = ' + json.dumps(groups, ensure_ascii=False, indent=1))
print('\nexport const TEMPLATE_TRADES: TemplateTrade[] = ' + json.dumps(trades, ensure_ascii=False, indent=1))
