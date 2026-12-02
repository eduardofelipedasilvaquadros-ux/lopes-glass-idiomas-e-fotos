# Instruções de edição do site

Site institucional da **Lopes Glass** (treinamento e consultoria em inspeção de embalagens de vidro).
Site estático, sem build: abrir `index.html` já funciona. Publicado via GitHub Pages.

## Regras que não mudam

- **O repositório é público.** Não coloque senhas, tokens, dados de clientes nem rascunhos internos.
- Use a identificação da Lopes Glass no conteúdo e nos commits do projeto.
- Idioma do site e dos comentários: **português do Brasil**.
- Faça mudanças pequenas e pontuais. Não reformate o arquivo inteiro nem reescreva o que não foi pedido.
- Sem dependências novas (npm, frameworks, bibliotecas). Só HTML, CSS e JavaScript puros.

## Estrutura

```
index.html                    página única: CSS no <head>, HTML no meio, 2 blocos <script> no fim
media/
  video-inicial.mp4           vídeo da página inicial (autoplay, mudo, em loop, sem controles)
  video-alternativa-B.mp4     proposta B do vídeo, guardada como alternativa (não usada)
  logo-lopes-glass-horizontal.png
  logo-universidade-vidreira.svg
frames/                       60 quadros (ezgif-frame-001.jpg … 060) da garrafa animada no scroll
legado/edicoes.js             NÃO é usado (veja abaixo)
```

## Como o `index.html` é organizado

- **Navegação por hash**, sem recarregar a página. A home é `#d` (e âncoras `#d-sobre`, `#d-servicos`,
  `#d-tecnologias`, `#d-contato`). As páginas internas são `#d-universidade`, `#d-consultoria`,
  `#d-otimizacao`, `#d-emhart`, `#d-tiama`, `#d-roift-evo`. Cada página interna é um `<main data-page="...">`.
- **Contatos** ficam em um só lugar: a constante `CONTATO` no primeiro `<script>`
  (WhatsApp e e-mail). Os botões `data-wa` / `data-mail` usam esses valores. Os textos visíveis de
  telefone/e-mail estão escritos também no HTML (`data-wa-text`, `data-mail-text`); se mudar o contato, troque nos dois.
- **Vídeo da home**: `<video>` com `media/video-inicial.mp4`. Para trocar, substitua o arquivo mantendo o nome.
  Se o arquivo faltar, entra uma cena animada de reserva.
- **Garrafa animada no scroll**: segundo `<script>`, objeto `CONFIG` (`pasta`, `prefixo`, `digitos`, `total`).
  Para trocar a animação, substitua os quadros em `frames/` e ajuste `total`.
- **Cores e fontes**: variáveis CSS no `<style>` do `<head>` (`--f-disp`, `--f-mono` etc.). Fontes vêm do Google Fonts.
- Os textos já estão **escritos direto no HTML**. Para mudar um texto, edite o HTML. Há trechos com
  `<font>` e `style=""` inline vindos do editor visual antigo; ao mexer neles, prefira limpar para
  classes/CSS normais, sem mudar a aparência.

## `legado/edicoes.js`

Era a camada de "ajustes finais" do editor visual (sobrescrevia textos por chave, como `home.28`).
**Nenhuma página carrega esse arquivo** e todas as edições dele já estão dentro do `index.html`.
Não volte a ligá-lo: causaria texto duplicado/sobrescrito. Pode ser apagado quando a equipe quiser.

## Como testar antes de publicar

```
python3 -m http.server 8000
```

Abra `http://localhost:8000` e confira, no celular (largura ~390px) e no computador:

1. Home: vídeo toca sozinho, em loop, sem controles de vídeo nativos.
2. Menu: Início, Sobre, Serviços, Tecnologias, Contato e o botão de WhatsApp.
3. Todas as páginas internas listadas acima abrem e o "Veja também" no fim leva às outras.
4. Garrafa animada rola sem falhas (clara e escura com o mesmo tamanho).
5. Console do navegador sem erros e nenhum arquivo com 404.

## Commits

Mensagens curtas, em português, descrevendo a mudança (ex.: `Ajusta texto da página Emhart`).
Não inclua assinaturas de ferramentas nem co-autores automáticos.

## Idiomas

O português está no HTML. O arquivo idiomas.js contém as versões em inglês e espanhol. Ao editar um texto em português, atualize a chave e as traduções correspondentes. O seletor fica no topo e salva a escolha no navegador.

## Fotos dos equipamentos

As imagens WebP ficam em media/. Cada legenda aponta para a página do fabricante. O enquadramento está em equipamentos.css.
