# Igreja Adventista do Sétimo Dia - Setor Planalto
## Site em HTML, CSS e JavaScript Puro

Este é o site da Igreja Adventista do Sétimo Dia - Setor Planalto, Itumbiara - GO, recriado em **HTML, CSS e JavaScript puro** (sem frameworks).

## 📁 Estrutura do Projeto

```
igreja-html-puro/
├── index.html           # Página principal
├── styles.css           # Estilos CSS
├── script.js            # JavaScript
├── beliefs-data.json    # Dados das 28 crenças
├── images/              # Todas as imagens do site
│   ├── hero-church.png
│   ├── logo-iasd-planalto.png
│   ├── galeria-1.jpg a galeria-8.jpg
│   └── ... (outras imagens)
└── README.md            # Este arquivo
```

## 🚀 Como Usar

### Opção 1: Abrir Diretamente no Navegador
1. Extraia o arquivo ZIP
2. Abra o arquivo `index.html` no seu navegador preferido
3. Pronto! O site está funcionando

### Opção 2: Usar um Servidor Local (Recomendado)

#### Com Python 3:
```bash
cd igreja-html-puro
python3 -m http.server 8080
```
Acesse: http://localhost:8080

#### Com Node.js (http-server):
```bash
cd igreja-html-puro
npx http-server -p 8080
```
Acesse: http://localhost:8080

#### Com PHP:
```bash
cd igreja-html-puro
php -S localhost:8080
```
Acesse: http://localhost:8080

## 🎨 Características

✅ **100% HTML, CSS e JavaScript puro** - Sem frameworks ou dependências
✅ **Design Responsivo** - Funciona perfeitamente em desktop, tablet e mobile
✅ **Navegação Suave** - Scroll suave entre seções
✅ **Menu Mobile** - Menu hambúrguer funcional para dispositivos móveis
✅ **Accordion Dinâmico** - 28 Crenças Fundamentais com accordion interativo
✅ **Galeria de Imagens** - Com modal de visualização em tela cheia
✅ **Animações** - Efeitos de hover e scroll reveal
✅ **Fontes do Google** - Montserrat e Open Sans
✅ **Ícones Font Awesome** - Ícones profissionais em todo o site

## 📱 Seções do Site

1. **Hero Section** - Imagem de fundo com navbar integrado
2. **Welcome Section** - Apresentação da igreja
3. **Nossa Missão** - Três pilares principais
4. **Estudo Bíblico** - Call-to-action para estudos
5. **Ministérios** - Heróis da Fé, Sons do Céu, Impacto Jovem
6. **Programação** - Horários de cultos
7. **Nisto Cremos** - 28 Crenças Fundamentais (accordion)
8. **Galeria** - Fotos dos momentos da igreja
9. **Transmissão ao Vivo** - Informações sobre TV Novo Tempo
10. **Contato** - Informações de contato e localização
11. **Footer** - Links, redes sociais e informações adicionais

## 🎯 Funcionalidades JavaScript

- **Menu Mobile Toggle** - Abre/fecha menu em dispositivos móveis
- **Smooth Scroll** - Navegação suave entre seções
- **Beliefs Accordion** - Carrega e exibe as 28 crenças dinamicamente
- **Navbar Background** - Muda cor ao rolar a página
- **Gallery Modal** - Clique nas imagens para visualização ampliada
- **Scroll Reveal** - Animações ao rolar a página
- **Current Year** - Atualiza automaticamente o ano no footer

## 🌐 Hospedagem

Este site pode ser hospedado em qualquer serviço de hospedagem estática:

- **Vercel** - Gratuito e fácil
- **Netlify** - Gratuito com deploy automático
- **GitHub Pages** - Gratuito para projetos públicos
- **Hostinger, GoDaddy, etc.** - Hospedagem tradicional

### Deploy na Vercel (Exemplo):
```bash
# Instalar Vercel CLI
npm i -g vercel

# Fazer deploy
cd igreja-html-puro
vercel
```

## 📞 Informações de Contato

**Igreja Adventista do Sétimo Dia - Setor Planalto**

- 📍 Endereço: Rua Sumaré, 628, Setor Planalto, Itumbiara - GO
- 📱 Telefone: (64) 98178-6522
- 📧 Email: adventistaplanaltoigreja@gmail.com
- 📷 Instagram: [@iasdiubplanalto](https://www.instagram.com/iasdiubplanalto/)
- 💬 WhatsApp: [Clique aqui](https://wa.me/5564981786522)

## 🕒 Horários de Culto

- **Sexta-feira**: 19h30 - Pequenos Grupos
- **Sábado**: 08h40 - Escola Sabatina | 10h20 - Culto Divino
- **Domingo**: 19h30 - Culto da Família

## 📝 Notas Técnicas

- **Compatibilidade**: Todos os navegadores modernos (Chrome, Firefox, Safari, Edge)
- **Performance**: Otimizado para carregamento rápido
- **SEO**: Meta tags e estrutura semântica HTML5
- **Acessibilidade**: Uso correto de tags semânticas e atributos ARIA

## 🔧 Personalização

Para personalizar o site:

1. **Cores**: Edite as variáveis CSS em `styles.css` (seção `:root`)
2. **Conteúdo**: Edite o HTML em `index.html`
3. **Imagens**: Substitua as imagens na pasta `images/`
4. **Crenças**: Edite o arquivo `beliefs-data.json`

## 📄 Licença

Este projeto foi desenvolvido para a Igreja Adventista do Sétimo Dia - Setor Planalto.

---

**Desenvolvido com ❤️ para a comunidade IASD Planalto**
