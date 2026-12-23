#!/usr/bin/env python3
"""Prepara os quadros da propaganda TH Atendimento v5: cortes do WhatsApp (sem espera) + vídeo do dono.
Uso: python3 preparar.py   (lê src/whats.mp4 e src/dono.mp4; escreve q/zap, q/dono, audio/ e tempos.json)"""
import subprocess, json, os, shutil
AQUI = os.path.dirname(os.path.abspath(__file__)); SRC = AQUI + '/src'; Q = AQUI + '/q'; AU = AQUI + '/audio'
FPS = 24
# (id, início, fim) no vídeo original. Cada corte é uma ação real; a espera da IA ("pensando") fica de fora.
SEG = [('s1', 0.7, 5.3), ('s2', 22.9, 25.9), ('s3', 28.8, 32.8), ('s4', 50.5, 56.5), ('s5', 60.5, 62.5),
       ('s6', 69.2, 73.4), ('s7', 95.3, 99.3), ('s8', 99.6, 102.2), ('s9', 128.5, 135.5), ('s10', 138.5, 142.0)]
def blur(x, y, w, h, de=None):
    en = f":enable='gte(t,{de})'" if de is not None else ''
    return f"split[a][b];[b]crop={w}:{h}:{x}:{y},boxblur=luma_radius=12:luma_power=3:chroma_radius=5:chroma_power=2[bl];[a][bl]overlay={x}:{y}{en}"
MASC = {  # só dados do sistema: QR do Pix, número do documento, link do pagamento
    's9': [blur(90, 572, 190, 44), blur(90, 696, 215, 32), blur(110, 440, 360, 370, 3.0)],
    's10': [blur(45, 822, 400, 100)],
}
for d in (Q + '/zap', Q + '/dono', AU):
    shutil.rmtree(d, ignore_errors=True); os.makedirs(d)
partes = []; ini = 0.0; tempos = {}
for i, (sid, a, b) in enumerate(SEG):
    ch = f"[0:v]trim={a}:{b},setpts=PTS-STARTPTS,fps={FPS}"
    for m in MASC.get(sid, []):
        ch += ',' + m + ('[x]' if False else '')
    partes.append(ch)
# monta filtro (cada máscara é um sub-grafo; usa rótulos únicos)
fc = []; rot = []
for i, (sid, a, b) in enumerate(SEG):
    cur = f"[0:v]trim={a}:{b},setpts=PTS-STARTPTS,fps={FPS}[v_{sid}_0]"; fc.append(cur); last = f"v_{sid}_0"
    for k, m in enumerate(MASC.get(sid, [])):
        m = m.replace('[a]', f'[v_{sid}_a{k}]').replace('[b]', f'[v_{sid}_b{k}]').replace('[bl]', f'[v_{sid}_l{k}]')
        m = m.replace('split', f'split', 1)
        fc.append(f"[{last}]{m}[v_{sid}_{k+1}]"); last = f"v_{sid}_{k+1}"
    rot.append(f"[{last}]")
    tempos[sid] = {'ini': round(ini, 3), 'dur': round(b - a, 3), 'src': a}; ini += b - a
fc.append(''.join(rot) + f"concat=n={len(SEG)}:v=1:a=0[v]")
subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', SRC + '/whats.mp4', '-filter_complex', ';'.join(fc), '-map', '[v]', '-q:v', '3', Q + '/zap/%04d.jpg'], check=True)
# áudio original (a sua voz nos áudios do WhatsApp): só os cortes, na mesma ordem
for sid, a, b in SEG:
    subprocess.run(['ffmpeg', '-y', '-v', 'error', '-ss', str(a), '-t', str(b - a), '-i', SRC + '/whats.mp4', '-vn', '-ac', '1', '-ar', '48000', f'{AU}/{sid}.wav'], check=True)
subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', SRC + '/dono.mp4', '-vn', '-ac', '1', '-ar', '48000', AU + '/dono.wav'], check=True)
subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', SRC + '/dono.mp4', '-vf', f'fps={FPS},scale=1080:1920:flags=lanczos,unsharp=5:5:0.9:5:5:0,eq=contrast=1.06:saturation=1.12', '-q:v', '3', Q + '/dono/%04d.jpg'], check=True)
n = lambda d: len(os.listdir(Q + '/' + d))
json.dump({'fps': FPS, 'zap': n('zap'), 'dono': n('dono'), 'segs': tempos, 'total': round(ini, 3)}, open(AQUI + '/tempos.json', 'w'), indent=1)
print(open(AQUI + '/tempos.json').read())
