from pathlib import Path
import base64
root=Path(__file__).resolve().parent
html=(root/'index.html').read_text()
css=(root/'styles.css').read_text()
js=(root/'app.js').read_text()
icon=base64.b64encode((root/'icons/celebriya-192.png').read_bytes()).decode()
html=html.replace('<link rel="manifest" href="manifest.webmanifest" />', '')
html=html.replace('<link rel="icon" type="image/png" sizes="192x192" href="icons/celebriya-192.png" />', f'<link rel="icon" type="image/png" href="data:image/png;base64,{icon}" />')
html=html.replace('<link rel="apple-touch-icon" href="icons/celebriya-192.png" />', '')
html=html.replace('    <link rel="stylesheet" href="./styles.css" />', f'    <style>\n{css}\n</style>')
html=html.replace('  <script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.120.1" defer></script>\n  <script src="./app.js" defer></script>', f'  <script>\n{js}\n</script>')
if 'src="./app.js"' in html or 'href="./styles.css"' in html or '<link rel="manifest"' in html:
    raise SystemExit('Standalone preview is missing an inline resource')
(root/'CELEBRIYA_FREE_PREVIEW_v4_7.html').write_text(html)
print(f'Wrote standalone preview: {(root/"CELEBRIYA_FREE_PREVIEW_v4_7.html").stat().st_size:,} bytes')
