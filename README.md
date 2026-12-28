# youtube-trendy-dla-kana-u-qbinaural

Szort „Hearing test for your brain” dla kanału [@qbinaural](https://www.youtube.com/@qbinaural), wygenerowany w całości z kodu.

- `PUBLIKACJA.md`: tytuł, opis, hasztagi, trendy i kroki publikacji
- `src/`: dźwięk (`audio.py`), obraz i napisy (`scene.js`), renderowanie (`render.js`, `build.sh`), pomiary (`verify.py`, `flash.py`)

## Renderowanie
Potrzebne: Node.js, Python 3, ffmpeg.

```bash
cd src
npm install && npm install --no-save playwright && npx playwright install chromium
pip install numpy
./build.sh
```

Gotowy film: `out/qbinaural_short.mp4` (nie jest przechowywany w repozytorium).
