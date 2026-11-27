import os
import sherpa_onnx as s, soundfile as sf, numpy as np, time
M=os.environ.get('MODELS','models')+'/sherpa-onnx-spleeter-2stems-fp16/'
cfg=s.OfflineSourceSeparationConfig(model=s.OfflineSourceSeparationModelConfig(spleeter=s.OfflineSourceSeparationSpleeterModelConfig(vocals=M+'vocals.fp16.onnx',accompaniment=M+'accompaniment.fp16.onnx'),num_threads=4))
sep=s.OfflineSourceSeparation(cfg)
x,sr=sf.read('song.wav',dtype='float32',always_2d=True)
t=time.time();out=sep.process(sr,np.ascontiguousarray(x.T))
print(time.time()-t, out.sample_rate, len(out.stems))
v=np.array(out.stems[0].data); print(v.shape)
sf.write('vocals.wav',v.T,out.sample_rate)
