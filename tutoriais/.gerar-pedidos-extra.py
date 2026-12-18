# Gera pedidos de compra fictícios (um por gravação: produtos NOVOS e total diferentes, senão o sistema avisa "já foi lançada")
import re
base=open('entrada-foto/pedido.html').read()
def fmt(v): return f"{v:,.2f}".replace(',','X').replace('.',',').replace('X','.')
FIX=[('Carregador Turbo USB-C 20W',20,24.5),('Capinha Silicone iPhone 15 Azul',30,11.0)]
V={'pc':('4838',[('Suporte Veicular Magnético',12,14.0),('Hub USB 4 Portas',10,21.0),('Mouse Sem Fio 2.4G',15,17.0)]),
   'celular':('4837',[('Caixa de Som Bluetooth Mini',8,45.0),('Cabo Lightning 1m',30,9.0),('Ring Light 26cm',6,52.0)]),
   'promo':('4840',[('Smartwatch D20',10,39.0),('Carregador Veicular Duplo',20,13.0),('Fone de Ouvido P2 com Fio',40,4.5)]),
   'promo2':('4842',[('Power Bank 10000mAh',10,48.0),('Adaptador OTG USB-C',25,6.5),('Pelicula Privacidade iPhone 15',30,8.0)])}
for nome,(num,novos) in V.items():
    its=FIX+novos; tot=sum(q*p for _,q,p in its)
    rows=''.join(f'<tr><td>{n}</td><td class="n">{q}</td><td class="n">{fmt(p)}</td><td class="n">{fmt(q*p)}</td></tr>' for n,q,p in its)
    h=re.sub(r'(<th class="n">Total \(R\$\)</th></tr>).*?(</table>)',lambda m:m.group(1)+rows+m.group(2),base,flags=re.S)
    h=h.replace('4835',num).replace('1.782,00',fmt(tot)).replace('891,00',fmt(tot/2))
    open(f'entrada-foto/pedido-{nome}.html','w').write(h); print(nome,num,fmt(tot),fmt(tot/2),[n for n,_,_ in novos])
