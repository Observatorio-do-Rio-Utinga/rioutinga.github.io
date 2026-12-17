# Site do Observatório do Rio Utinga

Site feito em HTML, CSS e JavaScript puros. Não precisa instalar nada.

## Ver o site no computador
Abra o arquivo `index.html` no navegador. No VS Code, a extensão **Live Server** atualiza a página sozinha a cada mudança (clique com o botão direito em `index.html` → *Open with Live Server*).

## Arquivos
| Arquivo | O que é |
| --- | --- |
| `index.html` | Início |
| `sobre.html` | Sobre (missão, história, áreas, como funcionamos) |
| `articulacao.html` | Articulação e parcerias |
| `projetos.html` | Rio Memória, Saneamento para todos, Mulheres no campo |
| `eventos.html` | Memória de eventos, encontros e lançamentos |
| `publicacoes.html` | Cartilhas para leitura e download |
| `voluntario.html` | Seja voluntário (botão para o Microsoft Forms) |
| `doacao.html` | Apoie (botão para a Catarse) |
| `transparencia.html` | Prestação de contas |
| `css/style.css` | Cores, fontes e visual. As cores ficam no topo, em `:root` |
| `js/main.js` | Animações e menu do celular |
| `img/` | Fotos, logos das parcerias e ícones das redes sociais |
| `publicacoes/` | Cartilhas em PDF |

## Trocar um texto
Abra a página `.html`, use Ctrl+F para achar o texto e edite. Salve e atualize o navegador.

## Colocar fotos
1. Coloque a foto na pasta `img/` (de preferência horizontal, JPG).
2. Troque o nome de arquivo em uma tag `<img>`, por exemplo:
   `<img src="img/rio.jpg" alt="Rio Utinga visto da ponte">`
3. A foto de fundo de todas as páginas é definida em `css/style.css`, dentro de `.capa__fundo` (`url("../img/rio-utinga-01.jpg")`).
4. Se usar fotos de terceiros, confirme a licença e mantenha os créditos no rodapé. As fotos atuais são de Pecuarista, licenciadas sob CC BY-SA 4.0.

## Mapa do Rio Memória
Em `projetos.html`, procure "MAPA". No My Maps, use *Incorporar no meu site*, copie o código e troque o bloco "Espaço para o mapa" por ele. Acrescente `class="mapa"` dentro da tag `<iframe>`.

## Publicar de graça
- **Netlify Drop**: entre em app.netlify.com/drop e arraste a pasta inteira. Gera um link na hora.
- **GitHub Pages**: crie um repositório, envie os arquivos e ative *Pages* nas configurações.
