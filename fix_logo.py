import glob, re

for fn in glob.glob('*.html'):
    with open(fn, 'r', encoding='utf-8') as f:
        text = f.read()

    # It seems in earlier versions or what I did, I replaced the logo perhaps?
    # Actually wait, in previous steps I didn't explicitly change the logo but I might have altered the layout or DOM.
    # Let me check what the user means by "شكل اللوجو". Maybe style.css or html structure changed during Prettier?
    # I did run `npx prettier --write` which added newlines, or changed the inline-css extractor.
    pass
