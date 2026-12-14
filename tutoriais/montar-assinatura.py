#!/usr/bin/env python3
"""Corta as gravações reais (venda no PDV + tablet) em trechos curtos e gera os quadros que a animação promo-assinatura-status usa.
Entrada: gravações do Playwright (pc.webm e tab.webm). Saída: animacoes/assinatura/<clip>.mp4 e q/<clip>/NNNN.jpg + clips.json (duração, quadros)."""
import json, os, subprocess, sys, shutil
PC, TAB = sys.argv[1], sys.argv[2]
OUT = os.path.join(os.path.dirname(__file__), 'animacoes', 'assinatura')
FPS = 20
# (início, fim, velocidade) em segundos da gravação
CLIPS = {
  's1': (PC, 960, 540, [(30.6, 40.0, 6), (41.0, 51.8, 7), (55.0, 62.0, 5), (64.8, 68.6, 1.6)]),
  's2': (TAB, 960, 600, [(73.4, 74.9, 1.5), (74.9, 79.4, 2.5), (80.4, 83.8, 1.6)]),
  's3': (PC, 960, 540, [(83.0, 86.0, 1), (105.8, 109.0, 1)]),
  's4': (TAB, 960, 600, [(85.2, 100.6, 2.4)]),
  's5': (PC, 960, 540, [(130.3, 133.9, 1)]),
}
info = {}
for nome, (src, w, h, segs) in CLIPS.items():
    partes, concat = [], ''
    for i, (a, b, v) in enumerate(segs):
        partes.append(f'[0:v]trim=start={a}:end={b},setpts=(PTS-STARTPTS)/{v},fps={FPS},scale={w}:{h}:flags=lanczos[v{i}]')
        concat += f'[v{i}]'
    fc = ';'.join(partes) + f';{concat}concat=n={len(segs)}:v=1:a=0[out]'
    mp4 = os.path.join(OUT, nome + '.mp4')
    subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', src, '-filter_complex', fc, '-map', '[out]', '-c:v', 'libx264', '-crf', '18', '-pix_fmt', 'yuv420p', mp4], check=True)
    q = os.path.join(OUT, 'q', nome); shutil.rmtree(q, ignore_errors=True); os.makedirs(q)
    subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', mp4, '-q:v', '3', os.path.join(q, '%04d.jpg')], check=True)
    n = len(os.listdir(q)); info[nome] = {'quadros': n, 'fps': FPS, 'dur': round(n / FPS, 2), 'w': w, 'h': h}
    print(nome, info[nome])
json.dump(info, open(os.path.join(OUT, 'clips.json'), 'w'), indent=1)
