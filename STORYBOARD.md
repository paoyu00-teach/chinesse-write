# 《長亭燈--柳永》MV 分鏡表 + Veo 提示詞

每一幕約 8 秒（Veo 一段的長度）。提示詞用英文，Veo 理解得比較準；中文是畫面說明。

**使用方式**

1. 到 Google Flow（labs.google/flow）或 Gemini 選 Veo，貼上「Veo prompt」那段，比例選 **16:9**。
2. 有白袍老者的鏡頭，先上傳 `public/changting/cover.jpg`（老者肖像）當參考圖或起始畫面，人物才會一致。
3. 下載的影片依編號改名成 `s01.mp4`、`s02.mp4`…放進 `public/changting/clips/`。
4. 把 `public/changting/scenes.example.json` 複製成 `scenes.json`（只留做好的那幾幕也可以，沒列到的時間會自動用肖像），重新輸出 MV 就會換上影片背景。
5. 歌詞是程式疊上去的，所以提示詞都有寫 No text，避免 AI 在畫面裡亂寫字。

| # | 段落 | 時間 | 畫面 |
|---|---|---|---|
| 01 | Intro | 0:00.0–0:08.0 | 開場：雲海山巔，白袍老者（柳永）在晨光中緩緩轉頭看向鏡頭 |
| 02 | Intro | 0:08.0–0:16.0 | 現代：深夜書桌，高職生翻開又合上講義 |
| 03 | Intro | 0:16.0–0:24.8 | 老者沿山徑走下，嘴角帶笑，像在說「你原本的樣子就很有光」 |
| 04 | Verse 1 | 0:24.8–0:33.0 | 宋代考場放榜，年輕書生在人群中找不到自己的名字 |
| 05 | Verse 1 | 0:33.0–0:41.0 | 現代教室：段考成績單發下來，學生低頭把成績單摺起來 |
| 06 | Verse 1 | 0:41.0–0:49.0 | 實習工場：學生練術科，手部特寫，一次又一次 |
| 07 | Verse 1 | 0:49.0–0:57.2 | 手機扣在桌上，學生深呼吸，再翻開一頁 |
| 08 | Chorus | 0:57.2–1:05.0 | 長亭黃昏，晚風吹動燈籠，白袍老者佇立亭中 |
| 09 | Chorus | 1:05.0–1:12.5 | 十字路口：現代學生與古代老者並肩站著，各自看著不同方向 |
| 10 | Chorus | 1:12.5–1:20.5 | 兩人並肩往前走，背影，燈籠光 |
| 11 | Verse 2 | 1:20.5–1:28.5 | 天未亮，年輕柳永收拾行囊，上船離開 |
| 12 | Verse 2 | 1:28.5–1:36.5 | 長亭送別：友人相送，眼眶紅了卻硬要笑 |
| 13 | Verse 2 | 1:36.5–1:44.5 | 現代：學生放學回家，餐桌上涼掉的晚餐 |
| 14 | Verse 2 | 1:44.5–1:52.4 | 躺在床上滑手機等已讀，窗外下雨，最後淡淡一笑 |
| 15 | Bridge | 1:52.4–2:00.4 | 腳步特寫：一步一步踩在泥土小路上 |
| 16 | Bridge | 2:00.4–2:08.4 | 書頁翻動，化成紙鶴/翅膀飛向天空 |
| 17 | Bridge | 2:08.4–2:15.4 | 學生站在頂樓看日出，光照在臉上 |
| 18 | Chorus | 2:15.4–2:23.4 | 夜晚長亭，老者點亮一盞燈 |
| 19 | Chorus | 2:23.4–2:31.0 | 學生在走廊奔跑、站在考場門口深呼吸 |
| 20 | Chorus | 2:31.0–2:37.0 | 十字路口，老者把燈籠交到學生手上 |
| 21 | Outro | 2:37.0–2:45.0 | 學生在筆記本上寫字，桌上燈籠發亮 |
| 22 | Outro | 2:45.0–2:53.0 | 學生提燈走向晨光中的小路 |
| 23 | Outro | 2:53.0–3:01.0 | 長亭裡只留一盞燈，在風中亮著 |
| 24 | Outro | 3:01.0–3:12.0 | 拉遠：雲海群山，片尾字卡（片長 8 秒，程式會自動放慢） |

## s01｜Intro｜0:00.0–0:08.0

開場：雲海山巔，白袍老者（柳永）在晨光中緩緩轉頭看向鏡頭

```
Use the reference portrait as the first frame. Cinematic slow push-in on an elderly Chinese scholar with long silver hair and a white Song-dynasty robe standing on a misty mountain peak at dawn. Wind gently lifts his hair and sleeves, sea of clouds below, soft golden backlight. He slowly turns his gaze to the camera with a calm, kind expression. Photorealistic, shallow depth of field, 35mm film look, muted warm palette. No text, no subtitles.
```

## s02｜Intro｜0:08.0–0:16.0

現代：深夜書桌，高職生翻開又合上講義

```
Night, a Taiwanese vocational high school student (17, school uniform) sits at a cluttered desk lit by a single warm desk lamp. They open a thick review handout, stare, sigh, close it, then open it again. Rain-streaked window, city lights bokeh outside. Intimate handheld close shots, cinematic, warm tungsten vs cool blue night palette. No text, no subtitles.
```

## s03｜Intro｜0:16.0–0:24.8

老者沿山徑走下，嘴角帶笑，像在說「你原本的樣子就很有光」

```
The same elderly white-robed Chinese scholar with long silver hair walks slowly down a stone mountain path through pine trees and drifting mist, sunlight breaking through behind him, rim light on his hair. He smiles faintly. Tracking shot from the front, photorealistic, gentle, warm golden light. No text.
```

## s04｜Verse 1｜0:24.8–0:33.0

宋代考場放榜，年輕書生在人群中找不到自己的名字

```
Song dynasty China, a crowd of young scholars in robes gather in front of a large wooden board posting imperial exam results. A young scholar with a topknot pushes forward, scans the names, his face falls as he cannot find his own. Others cheer around him. Cinematic period drama, overcast soft light, shallow depth of field. No readable text on the board.
```

## s05｜Verse 1｜0:33.0–0:41.0

現代教室：段考成績單發下來，學生低頭把成績單摺起來

```
Modern Taiwanese classroom, a teacher hands out exam score sheets. A student receives theirs, glances at it, quietly folds it and looks down while classmates chatter. Afternoon sunlight through windows, dust in the air, cinematic realism. No readable text.
```

## s06｜Verse 1｜0:41.0–0:49.0

實習工場：學生練術科，手部特寫，一次又一次

```
Vocational school workshop, close-up of a student's hands practicing a technical skill (wiring an electrical panel), making a mistake, undoing it and trying again. Cut to their focused face, sweat on brow. Fluorescent and warm practical lights, cinematic, shallow depth of field. No text.
```

## s07｜Verse 1｜0:49.0–0:57.2

手機扣在桌上，學生深呼吸，再翻開一頁

```
Night at a desk, a student places their smartphone face-down on the table with determination, takes a deep breath, and turns to a new page of their notebook and starts writing. Desk lamp glow, slow dolly-in, hopeful mood. No text.
```

## s08｜Chorus｜0:57.2–1:05.0

長亭黃昏，晚風吹動燈籠，白袍老者佇立亭中

```
A traditional Chinese wooden roadside pavilion (long pavilion) at dusk by a willow-lined road. Evening wind sways red paper lanterns and willow branches. The elderly white-robed scholar with long silver hair stands inside, looking down the road. Golden-hour backlight, drifting petals, cinematic wide shot slowly pushing in. No text.
```

## s09｜Chorus｜1:05.0–1:12.5

十字路口：現代學生與古代老者並肩站著，各自看著不同方向

```
Dusk at a quiet crossroads. A modern student with a backpack and the elderly white-robed Chinese scholar stand side by side, looking at different roads ahead. Warm streetlights and paper lanterns mix, soft haze. Dreamlike but photorealistic, slow orbit camera. No text.
```

## s10｜Chorus｜1:12.5–1:20.5

兩人並肩往前走，背影，燈籠光

```
Back view: the student and the elderly white-robed scholar walk together down a long road at blue hour, a lantern in the old man's hand glowing warmly. Long shadows, gentle wind, cinematic tracking shot from behind. No text.
```

## s11｜Verse 2｜1:20.5–1:28.5

天未亮，年輕柳永收拾行囊，上船離開

```
Pre-dawn in Song dynasty China, a young scholar ties a cloth bundle, steps onto a small wooden boat on a misty river. Lantern on the bow, boatman pushing off with a pole. Blue-gray mist, single warm light, melancholic, cinematic. No text.
```

## s12｜Verse 2｜1:28.5–1:36.5

長亭送別：友人相送，眼眶紅了卻硬要笑

```
Farewell at a wooden roadside pavilion, Song dynasty. Two friends in robes bow to each other; one has red eyes but forces a smile. Willow branches sway, a cup of wine on the railing. Soft overcast light, close-ups, emotional period drama. No text.
```

## s13｜Verse 2｜1:36.5–1:44.5

現代：學生放學回家，餐桌上涼掉的晚餐

```
Evening, a student comes home with a heavy backpack, the apartment is quiet. On the dining table: a covered plate of dinner gone cold, a sticky note beside it. The student sits down alone and lifts the cover. Warm but lonely lighting, cinematic realism. No readable text.
```

## s14｜Verse 2｜1:44.5–1:52.4

躺在床上滑手機等已讀，窗外下雨，最後淡淡一笑

```
A student lies on their bed in a dim room, scrolling a phone, waiting for a message reply. Rain on the window, phone screen light on their face. They put the phone down, look at the ceiling, and then smile slightly to themselves. Cinematic, intimate, soft. No readable text on screen.
```

## s15｜Bridge｜1:52.4–2:00.4

腳步特寫：一步一步踩在泥土小路上

```
Low-angle close-up tracking shot of feet walking on a dirt path: first in old cloth shoes of a Song dynasty scholar, then seamlessly transitioning to modern sneakers on the same path. Morning light, dust rising, grass at the edges. Cinematic, symbolic. No text.
```

## s16｜Bridge｜2:00.4–2:08.4

書頁翻動，化成紙鶴/翅膀飛向天空

```
Pages of stacked textbooks and old bamboo scrolls flutter in the wind, the paper peels away and transforms into white paper birds that take flight into a bright sky. Magical realism, soft golden light, slow motion. No text.
```

## s17｜Bridge｜2:08.4–2:15.4

學生站在頂樓看日出，光照在臉上

```
A student stands on a school rooftop at sunrise, looking at the distant city and mountains. The first sunlight hits their face; they close their eyes and breathe. Wide shot then slow push-in, warm hopeful palette, lens flare. No text.
```

## s18｜Chorus｜2:15.4–2:23.4

夜晚長亭，老者點亮一盞燈

```
Night at the wooden long pavilion, the elderly white-robed scholar with silver hair lights a paper lantern with a small flame. The lantern glows warm orange and illuminates his gentle face. Wind moves the willows, fireflies drift. Cinematic close-up, rich warm-cool contrast. No text.
```

## s19｜Chorus｜2:23.4–2:31.0

學生在走廊奔跑、站在考場門口深呼吸

```
A student runs down a school corridor in morning light, then stops at the gate of an exam center, takes a deep breath and walks in with resolve. Handheld energetic camera, warm sunlight, cinematic. No readable text.
```

## s20｜Chorus｜2:31.0–2:37.0

十字路口，老者把燈籠交到學生手上

```
At a dusk crossroads, the elderly white-robed scholar hands a glowing paper lantern to the modern student. Close-up of their hands as the lantern passes, warm light spills on both faces, the old man nods. Cinematic, emotional, shallow depth of field. No text.
```

## s21｜Outro｜2:37.0–2:45.0

學生在筆記本上寫字，桌上燈籠發亮

```
Night desk: the student writes in a notebook, the paper lantern now sits on the desk beside them glowing softly. Slow dolly around, calm and confident mood, warm palette. No readable text.
```

## s22｜Outro｜2:45.0–2:53.0

學生提燈走向晨光中的小路

```
The student walks along a winding path through misty fields at dawn holding the glowing lantern, toward the rising sun. Wide cinematic tracking shot, golden mist, hopeful. No text.
```

## s23｜Outro｜2:53.0–3:01.0

長亭裡只留一盞燈，在風中亮著

```
An empty wooden roadside pavilion at blue hour, a single paper lantern hangs from the eaves, glowing and swaying gently in the wind, willow branches moving. Static then slow push-in, quiet and warm. No text.
```

## s24｜Outro｜3:01.0–3:12.0

拉遠：雲海群山，片尾字卡（片長 8 秒，程式會自動放慢）

```
Aerial pull-back from the lone glowing pavilion on a hillside to a vast panorama of mountains and a sea of clouds at sunrise. Epic, serene, cinematic drone shot. No text.
```
