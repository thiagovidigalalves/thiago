#!/usr/bin/env python3
"""Corta a gravação real (Preço inteligente + Compra inteligente, Demonstração) em clipes 960x540 para animacoes/promo-preco-status.html.
Uso: K1=0.92 K2=0.95 python3 montar-preco.py <v1.webm> <v2.webm> <marks1.json> <marks2.json>   (K = duração do webm / relógio real: o gravador do navegador perde quadros)
Saída: animacoes/preco/q/c1..c5/NNNN.jpg + clips.js"""
import json, os, shutil, subprocess, sys
V1, V2, M1, M2 = sys.argv[1], sys.argv[2], json.load(open(sys.argv[3])), json.load(open(sys.argv[4]))
OUT = os.path.join(os.path.dirname(__file__), 'animacoes', 'preco'); FPS = 20; D = float(os.environ.get('DELTA', '0.3'))
K1 = float(os.environ.get('K1', '1')); K2 = float(os.environ.get('K2', '1'))
p1 = lambda k, o=0: M1[k] * K1 + D + o
p2 = lambda k, o=0: M2[k] * K2 + D + o
PC1 = 'crop=1160:1000:240:0,scale=960:828:flags=lanczos'   # Preço inteligente (janela 1400x1000, sem a barra lateral)
PC2 = 'crop=960:1000:240:0'                                 # Compra inteligente (janela 1200x1000, sem a barra lateral)
CL = {
  'c1': (V1, PC1, [(p1('preco', -0.3), p1('linha', 1.2), 1.0)]),
  'c2': (V1, PC1, [(p1('linha', 1.2), p1('aplicar', 0.8), 0.85)]),
  'c3': (V2, PC2, [(p2('compra', 0.3), p2('periodo', 1.8), 1.2), (p2('resultado', -1.2), p2('resultado', 0.6), 1.0)]),
  'c4': (V2, PC2, [(p2('resultado', 0.6), p2('lista', 2.0), 1.0)]),
  'c5': (V2, PC2, [(p2('lista', 2.0), p2('zap', 1.8), 1.2)]),
}
info = {}
for nome, (V, PC, segs) in CL.items():
    parts, cc = [], ''
    for i, (a, b, v) in enumerate(segs):
        parts.append(f'[0:v]trim=start={a:.2f}:end={b:.2f},setpts=(PTS-STARTPTS)/{v},fps={FPS},{PC}[v{i}]'); cc += f'[v{i}]'
    fc = ';'.join(parts) + (f';{cc}concat=n={len(segs)}:v=1:a=0[out]' if len(segs) > 1 else f';{cc}null[out]')
    q = os.path.join(OUT, 'q', nome); shutil.rmtree(q, ignore_errors=True); os.makedirs(q)
    subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', V, '-filter_complex', fc, '-map', '[out]', '-q:v', '3', os.path.join(q, '%04d.jpg')], check=True)
    n = len(os.listdir(q)); info[nome] = {'nome': nome, 'quadros': n, 'fps': FPS, 'dur': round(n / FPS, 2)}; print(nome, info[nome])
open(os.path.join(OUT, 'clips.js'), 'w').write('window.CLIPS=' + json.dumps(info) + ';')
