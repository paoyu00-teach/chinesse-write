# chinesse-write：歌詞 MV 產生器

把自己的歌做成歌詞 MV，全部用免費開源工具：

- **時間軸**：`scripts/` 裡的 Python 腳本用 [sherpa-onnx](https://github.com/k2-fsa/sherpa-onnx) 先把人聲分離（Spleeter），再用 SenseVoice 語音辨識抓出每個字的時間，最後跟正確歌詞對齊，輸出 `timing.json`。
- **影片**：[Remotion](https://www.remotion.dev/)（用 React 寫影片）把背景、歌詞逐字亮起、燈火粒子、片頭片尾組在一起輸出 MP4。
- **背景**：預設用一張圖慢慢推近；也可以換成 Veo 等 AI 影片片段，見 `STORYBOARD.md`。

## 目前的歌

| 歌 | 資料夾 |
|---|---|
| 長亭燈--柳永 | `public/changting/` |

## 輸出影片

```bash
npm install
npx remotion studio            # 在瀏覽器預覽、拖時間軸
npx remotion render changting out/changting.mp4
```

## 換成 AI 影片背景

1. 照 `STORYBOARD.md` 的提示詞在 Veo（Gemini / Google Flow）做出片段。
2. 檔案放到 `public/changting/clips/`，命名 `s01.mp4`、`s02.mp4`…
3. 把 `public/changting/scenes.example.json` 複製成 `public/changting/scenes.json`，只留已經做好的幾幕也可以，沒排到的時間會自動用肖像補上。
4. 重新 render。

## 重新抓時間軸（換歌或歌詞有改時）

```bash
pip install sherpa-onnx soundfile numpy pypinyin
# 模型（放到 models/）：
#  https://github.com/k2-fsa/sherpa-onnx/releases/download/source-separation-models/sherpa-onnx-spleeter-2stems-fp16.tar.bz2
#  https://github.com/k2-fsa/sherpa-onnx/releases/download/asr-models/sherpa-onnx-sense-voice-zh-en-ja-ko-yue-2024-07-17.tar.bz2
#  https://github.com/k2-fsa/sherpa-onnx/releases/download/asr-models/silero_vad.onnx
# 在工作資料夾放 song.wav（44.1k 立體聲）與 lyrics.txt，然後依序執行：
python scripts/sep.py     # → vocals.wav（再轉成 16k 單聲道 vocals16.wav）
python scripts/asr.py     # → asr.json
python scripts/align.py   # → timing.json
```

腳本裡的模型路徑寫在檔案開頭，換電腦時改一下即可。`timing.json` 也可以直接手動微調秒數。
