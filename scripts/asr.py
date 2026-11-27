import os
import sherpa_onnx as s, soundfile as sf, numpy as np, json
M=os.environ.get('MODELS','models')+'/sherpa-onnx-sense-voice-zh-en-ja-ko-yue-2024-07-17/'
rec=s.OfflineRecognizer.from_sense_voice(model=M+'model.int8.onnx',tokens=M+'tokens.txt',language='zh',use_itn=False,num_threads=4)
x,sr=sf.read('vocals16.wav',dtype='float32')
vc=s.VadModelConfig(); vc.silero_vad.model=os.environ.get('MODELS','models')+'/vad.onnx'; vc.silero_vad.min_silence_duration=0.4; vc.silero_vad.max_speech_duration=20; vc.silero_vad.threshold=0.4; vc.sample_rate=16000
vad=s.VoiceActivityDetector(vc,buffer_size_in_seconds=300)
segs=[]
w=512
for i in range(0,len(x),w):
    vad.accept_waveform(x[i:i+w])
    while not vad.empty():
        segs.append((vad.front.start, np.array(vad.front.samples))); vad.pop()
vad.flush()
while not vad.empty():
    segs.append((vad.front.start, np.array(vad.front.samples))); vad.pop()
res=[]
for st,smp in segs:
    stm=rec.create_stream(); stm.accept_waveform(16000,smp); rec.decode_stream(stm)
    r=stm.result; t0=st/16000
    toks=[(tok,round(t0+ts,2)) for tok,ts in zip(r.tokens,r.timestamps)]
    res.append({'start':round(t0,2),'end':round(t0+len(smp)/16000,2),'text':r.text,'toks':toks})
    print(f"{t0:6.1f}-{t0+len(smp)/16000:6.1f} {r.text}")
json.dump(res,open('asr.json','w'),ensure_ascii=False)
