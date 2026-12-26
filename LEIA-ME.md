# O lenço dobrado (estudo bíblico)

Estudo sobre João 20:5-8 (o lenço que estava "num lugar à parte") e 1 Coríntios 14:40 ("tudo decentemente e com ordem"), com textos correlatos e Ellen White (*O Desejado de Todas as Nações*, p. 558; *Conselhos sobre Saúde*, p. 101).
Criado em 18/12/2026 a pedido do dono. Repo `PauloRLTenorio/lenco-dobrado` (`main`, Pages): https://paulorltenorio.github.io/lenco-dobrado/ — **com `noindex`** até o "coloca em produção". Cartão no hub `estudos-biblicos` (grupo "Estudos bíblicos", capa `capas/lenco-dobrado.jpg`).

## Verso central
**João 20:7** (decisão do dono, 26/12/2026): o lenço dobrado é o ponto de partida e fica em destaque (abertura e seção `#verso`). 1 Coríntios 14:40 é o verso de apoio.

## Como é
- Página única (`index.html`), HTML + CSS + 1 JS (`js/cena.js`), sem build e sem internet (fora os links para a Bíblia e o EGW). CSP sem script/estilo inline: estilos só em `css/estudo.css`.
- Cena interativa em SVG (sepulcro, lençóis, lenço, lugar vazio): 3 pontos; cada um abre um painel com o versículo. Sem JavaScript, os 3 painéis aparecem abertos. Celular em pé: o JS aproxima o enquadramento (`viewBox`).
- `img/capa.svg` é a capa (1200×630); o JPG 900×473 do hub foi gerado dela (Chrome headless + `sips`).
- Abrir local: servidor em `~/Desenvolvimento/site` (porta 8788) e `http://localhost:8788/lenco-dobrado/`.

## Regras do conteúdo
- Bíblia: ARC, conferida no bibliaonline. Ellen White: citações literais com link para o parágrafo (`m.egwwritings.org/pt/book/<ID>`; DTN 558.1 = 1813.3505, 558.2 = 1813.3506, CSa 101.1 = 11094.527).
- O que é leitura do estudo fica marcado **Reflexão**. A história popular do "guardanapo do patrão" (volto) **ficou de fora** a pedido do dono (26/12/2026): não recolocar.
- A ARC diz "enrolado"; Ellen White diz "dobradas". O estudo mostra os dois.
- Não versionar o texto de livros além dos trechos citados.
