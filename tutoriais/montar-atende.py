#!/usr/bin/env python3
"""Corta a gravação real do TH Atendimento (Demonstração, janela 1000x1000) em clipes para animacoes/promo-atende-status.html.
Uso: K=0.958 python3 montar-atende.py <rec.webm> <marks.json>   Saída: animacoes/atende/q/cN/NNNN.jpg + clips.js"""
import json, os, shutil, subprocess, sys
V, M = sys.argv[1], json.load(open(sys.argv[2]))
OUT = os.path.join(os.path.dirname(__file__), 'animacoes', 'atende'); FPS = 20; D = float(os.environ.get('DELTA', '0.3')); K = float(os.environ.get('K', '1'))
p = lambda k, o=0: M[k] * K + D + o
LISTA = 'crop=928:587:72:0'      # lista + conversa (topo)
def CH(y): return f'crop=568:360:432:{y}'   # recorte da conversa (inserto)
CL = {
  'c0': ([(p('lista', -0.4), p('lista2', 0.9), 0.75)], LISTA),
  'c1': ([(p('saudacao', -0.6), p('foto', 1.3), 1.0)], CH(110)),
  'c2': ([(p('foto', 1.3), p('duvida', -0.1), 0.85)], CH(90)),
  'c3': ([(p('duvida', -0.3), p('pix', 2.2), 1.0)], CH(330)),
  'c4': ([(p('baixa', -1.2), p('baixa', 2.6), 0.8)], CH(230)),
  'c5': ([(p('os', -0.4), p('osfoto', 2.0), 1.0)], CH(110)),
  'c6': ([(p('fila', -0.6), p('fernanda2', 1.6), 1.3)], LISTA),
}
info = {}
for nome, (segs, PC) in CL.items():
    parts, cc = [], ''
    for i, (a, b, v) in enumerate(segs):
        parts.append(f'[0:v]trim=start={a:.2f}:end={b:.2f},setpts=(PTS-STARTPTS)/{v},fps={FPS},{PC}[v{i}]'); cc += f'[v{i}]'
    fc = ';'.join(parts) + f';{cc}null[out]'
    q = os.path.join(OUT, 'q', nome); shutil.rmtree(q, ignore_errors=True); os.makedirs(q)
    subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', V, '-filter_complex', fc, '-map', '[out]', '-q:v', '3', os.path.join(q, '%04d.jpg')], check=True)
    n = len(os.listdir(q)); info[nome] = {'nome': nome, 'quadros': n, 'fps': FPS, 'dur': round(n / FPS, 2)}; print(nome, info[nome])
open(os.path.join(OUT, 'clips.js'), 'w').write('window.CLIPS=' + json.dumps(info) + ';')
