#!/usr/bin/env python3
"""Corta a gravação real da Entrada por Foto (propaganda) em trechos e gera os quadros usados por animacoes/promo-entrada-foto-status.html.
Uso: python3 montar-foto.py <video.webm> <marks.json>  → animacoes/entradafoto/q/<clip>/NNNN.jpg + clips.js"""
import json, os, shutil, subprocess, sys
V, MK = sys.argv[1], json.load(open(sys.argv[2]))
OUT = os.path.join(os.path.dirname(__file__), 'animacoes', 'entradafoto'); FPS = 20; D = float(os.environ.get('DELTA', '0.5'))
m = lambda k, o=0: MK[k] + D + o
CL = {
  'c2': [(m('botao_foto', -0.3), m('anexou', 1.2), 1.2), (m('anexou', 1.2), m('lida', -1.0), 9), (m('lida', -1.0), m('fornecedor', 1.4), 1)],
  'c3': [(m('produtos', -0.2), m('produtos', 3.6), 1), (m('marcou', -0.6), m('dialogo', 2.4), 1.1), (m('grupo', -0.8), m('cadastrou', 1.0), 1)],
  'c4': [(m('cobrancas', -0.2), m('cobrancas', 3.0), 1), (m('custos', -0.2), m('custos', 2.0), 1.3), (m('confirmou', -0.8), m('historico', -3.6), 6), (m('historico', -3.6), m('historico', 2.0), 1)],
}
info = {}
for nome, segs in CL.items():
    parts, cc = [], ''
    for i, (a, b, v) in enumerate(segs):
        parts.append(f'[0:v]trim=start={a:.2f}:end={b:.2f},setpts=(PTS-STARTPTS)/{v},fps={FPS},scale=960:540:flags=lanczos[v{i}]'); cc += f'[v{i}]'
    fc = ';'.join(parts) + f';{cc}concat=n={len(segs)}:v=1:a=0[out]'
    q = os.path.join(OUT, 'q', nome); shutil.rmtree(q, ignore_errors=True); os.makedirs(q)
    subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', V, '-filter_complex', fc, '-map', '[out]', '-q:v', '3', os.path.join(q, '%04d.jpg')], check=True)
    n = len(os.listdir(q)); info[nome] = {'nome': nome, 'quadros': n, 'fps': FPS, 'dur': round(n / FPS, 2)}; print(nome, info[nome])
open(os.path.join(OUT, 'clips.js'), 'w').write('window.CLIPS=' + json.dumps(info) + ';')
