# Usage: python3 build_audio.py <voice.mp3> <cues.json> <duration_s> <out.wav> <sfx_dir>
# Voice to -16 LUFS, CC0 SFX from cues, quiet placeholder pad ducked under voice, final -15 LUFS.
import json,subprocess,sys
vo,cues,D,out,SF=sys.argv[1],sys.argv[2],float(sys.argv[3]),sys.argv[4],sys.argv[5].rstrip('/')+'/'
c=json.load(open(cues))
subprocess.run(["ffmpeg","-y","-v","error","-i",vo,"-af","loudnorm=I=-16:TP=-1.5:LRA=7,aresample=48000","-ac","2","voice.wav"],check=True)
pad="aevalsrc='0.10*sin(2*PI*130.81*t)+0.08*sin(2*PI*196*t)+0.07*sin(2*PI*261.63*t)+0.05*sin(2*PI*329.63*t)':s=48000:d=%s"%D
ins=["-i","voice.wav","-f","lavfi","-i",pad]
fc=["[1:a]lowpass=f=900,tremolo=f=0.25:d=0.3,afade=t=in:d=2,afade=t=out:st=%s:d=2,volume=0.35[mus0]"%(D-2)];lab=[]
for i,x in enumerate(c):
    ins+=["-i",SF+x['n']+".wav"];ms=int(x['t']*1000)
    fc.append("[%d:a]aresample=48000,aformat=channel_layouts=stereo,volume=%.3f,adelay=%d|%d[s%d]"%(i+2,x['v']*0.45,ms,ms,i));lab.append("[s%d]"%i)
fc+=["[0:a]asplit=2[v1][v2]","[mus0][v2]sidechaincompress=threshold=0.02:ratio=8:attack=20:release=400[mus]",
"".join(lab)+"amix=inputs=%d:normalize=0:duration=longest[sfx]"%len(lab),
"[v1][mus][sfx]amix=inputs=3:normalize=0:duration=first,atrim=0:%s,loudnorm=I=-15:TP=-1.5:LRA=9[out]"%D]
open("fc.txt","w").write(";\n".join(fc))
subprocess.run(["ffmpeg","-y","-v","error"]+ins+["-filter_complex_script","fc.txt","-map","[out]","-ar","48000",out],check=True)
