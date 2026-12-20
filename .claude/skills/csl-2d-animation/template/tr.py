import json
from faster_whisper import WhisperModel
m = WhisperModel("small", device="cpu", compute_type="int8")
segs, info = m.transcribe("vo.mp3", word_timestamps=True, vad_filter=False, initial_prompt="CMA, ICMAI, SAP FICO, Career Success Launchpad, placement, interview")
out=[];words=[]
for s in segs:
    out.append({"s":round(s.start,2),"e":round(s.end,2),"text":s.text.strip()})
    for w in s.words: words.append({"w":w.word.strip(),"s":round(w.start,2),"e":round(w.end,2)})
json.dump({"lang":info.language,"dur":info.duration,"segs":out,"words":words},open("tr.json","w"),ensure_ascii=False,indent=1)
print(info.language, info.duration)
for s in out: print(s["s"],s["e"],s["text"])
