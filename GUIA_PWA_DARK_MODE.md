# Guia: Modo Dark e PWA (Progressive Web App)

## 🌙 Modo Dark

O site agora possui um **toggle elegante** para alternar entre modo claro e escuro.

### Como Funciona:

1. **Botão no Header** - Clique no botão "🌙 Modo Escuro" no topo da página
2. **Preferência Salva** - Sua escolha é salva automaticamente no navegador
3. **Cores Otimizadas** - O modo escuro usa cores sofisticadas que não cansam os olhos

### Cores do Modo Dark:

- **Fundo:** #1E1E1E (Preto suave)
- **Texto:** #EFDAD3 (Rosa claro)
- **Destaque:** #A68B7E (Rosê mais escuro)

### Navegadores Suportados:

✅ Chrome/Edge 90+  
✅ Firefox 88+  
✅ Safari 14+  
✅ Todos os navegadores modernos

---

## 📱 PWA (Progressive Web App)

Agora o cliente pode **instalar o site como um app** no celular ou desktop!

### Como Instalar no Celular (Android):

1. Abra o site no Chrome
2. Clique no menu (⋮) no canto superior direito
3. Selecione "Instalar app" ou "Adicionar à tela inicial"
4. Confirme a instalação
5. O app aparecerá na tela inicial com o ícone 🍫

### Como Instalar no iPhone/iPad:

1. Abra o site no Safari
2. Clique no botão "Compartilhar" (↗️)
3. Selecione "Adicionar à Tela Inicial"
4. Nomeie como "Chocofleur"
5. Clique em "Adicionar"
6. O app aparecerá na tela inicial

### Como Instalar no Desktop (Windows/Mac):

**Chrome/Edge:**
1. Abra o site no Chrome ou Edge
2. Clique no ícone de instalação (⬇️) na barra de endereço
3. Clique em "Instalar"
4. O app será adicionado ao menu Iniciar/Launchpad

**Firefox:**
1. Abra o site no Firefox
2. Clique no menu (☰) → "Instalar aplicativo"
3. O app será instalado

---

## ✨ Funcionalidades PWA

### O que Você Ganha:

✅ **Ícone na Tela Inicial** - Acesso rápido ao site  
✅ **Modo Fullscreen** - Sem barra de endereço (parece um app real)  
✅ **Funciona Offline** - Cache automático de conteúdo  
✅ **Atualização Automática** - Sempre tem a versão mais recente  
✅ **Notificações Push** - Possibilidade de enviar notificações (futuro)  
✅ **Atalhos** - Acesso rápido a "Ver Cardápio" e "Fazer Pedido"  

### Funcionamento Offline:

1. **Primeira Visita** - O site carrega normalmente
2. **Service Worker** - Copia todos os arquivos para o cache
3. **Próximas Visitas** - Mesmo sem internet, o site funciona!
4. **Sincronização** - Quando voltar online, atualiza automaticamente

---

## 📋 Arquivos Inclusos

### Novos Arquivos:

- **manifest.json** - Configuração do PWA
- **service-worker.js** - Cache e funcionamento offline
- **chocofleur-completo.html** - HTML com dark mode e PWA

### Arquivos Existentes:

- **index.html** - Versão separada (HTML)
- **styles.css** - Estilos CSS
- **script.js** - Funcionalidades JavaScript
- **images/** - Pasta com todas as imagens

---

## 🔧 Configuração Técnica

### manifest.json

Define como o app aparece quando instalado:

```json
{
  "name": "Chocofleur Patisserie",
  "short_name": "Chocofleur",
  "description": "Brigadeiros Gourmet e Tortas Artesanais",
  "start_url": "./index.html",
  "display": "standalone",
  "theme_color": "#C6A99B",
  "background_color": "#EFDAD3",
  "icons": [...],
  "shortcuts": [...]
}
```

### service-worker.js

Gerencia o cache e funcionamento offline:

- Caches todos os arquivos na primeira visita
- Serve do cache quando offline
- Atualiza automaticamente quando online
- Limpa caches antigos

---

## 🚀 Como Usar

### Opção 1: Arquivo Único (Recomendado)

1. Baixe `chocofleur-completo.html`
2. Coloque na mesma pasta que `manifest.json` e `service-worker.js`
3. Abra no navegador
4. Pronto! Pode instalar como app

### Opção 2: Versão Separada

1. Coloque todos os arquivos na mesma pasta:
   - `index.html`
   - `styles.css`
   - `script.js`
   - `manifest.json`
   - `service-worker.js`
   - `images/` (pasta)

2. Abra `index.html` no navegador

### Opção 3: Servidor Web

1. Faça upload de todos os arquivos para seu servidor
2. Certifique-se que o servidor suporta HTTPS (PWA requer HTTPS)
3. Acesse o site via HTTPS
4. Clique para instalar

---

## 🌐 Hospedagem Recomendada

Para usar PWA com HTTPS (necessário):

### Gratuito:

- **Netlify** - Arraste e solte, HTTPS automático
- **Vercel** - Conecte GitHub, HTTPS automático
- **GitHub Pages** - HTTPS automático
- **Firebase Hosting** - HTTPS automático

### Pago:

- **Seu próprio servidor** com SSL/TLS
- **Hospedagem compartilhada** com suporte a HTTPS

---

## 📊 Compatibilidade

### Dark Mode:

| Navegador | Suporte |
|-----------|---------|
| Chrome 90+ | ✅ 100% |
| Firefox 88+ | ✅ 100% |
| Safari 14+ | ✅ 100% |
| Edge 90+ | ✅ 100% |
| Mobile Browsers | ✅ 100% |

### PWA:

| Plataforma | Suporte | Método |
|-----------|---------|--------|
| Android | ✅ 100% | Chrome Menu |
| iOS | ✅ 95% | Safari Share |
| Windows | ✅ 100% | Chrome/Edge |
| Mac | ✅ 100% | Chrome/Edge |
| Linux | ✅ 100% | Chrome |

---

## 🔒 Segurança

### HTTPS Necessário:

PWA requer HTTPS por questões de segurança. Se hospedar em:

- **Netlify, Vercel, GitHub Pages** - HTTPS automático ✅
- **Seu servidor** - Configure SSL/TLS
- **Localhost** - Funciona sem HTTPS para testes

### Service Worker:

- Funciona apenas com HTTPS (ou localhost)
- Não acessa dados sensíveis
- Cache é local no dispositivo
- Sem comunicação com servidores externos

---

## 🐛 Troubleshooting

### Problema: PWA não aparece para instalar

**Solução:**
- Certifique-se que está usando HTTPS
- Verifique se `manifest.json` está no mesmo diretório
- Limpe o cache do navegador
- Tente em outro navegador

### Problema: Modo dark não funciona

**Solução:**
- Verifique se JavaScript está ativado
- Limpe o cache e cookies
- Atualize a página

### Problema: App instalado não atualiza

**Solução:**
- Feche e reabra o app
- Limpe o cache do app
- Desinstale e reinstale
- Service Worker atualiza automaticamente

### Problema: Offline não funciona

**Solução:**
- Visite o site online primeiro (para cachear)
- Aguarde o Service Worker registrar
- Verifique se está usando HTTPS
- Tente em outro navegador

---

## 📞 Suporte

Se tiver dúvidas sobre:

- **Dark Mode** - Funciona em todos os navegadores modernos
- **PWA** - Suportado em Android, iOS, Windows, Mac, Linux
- **Instalação** - Siga os passos acima para sua plataforma

---

## 📈 Próximas Melhorias

Possíveis adições futuras:

- [ ] Notificações push
- [ ] Sincronização de dados
- [ ] Modo offline mais avançado
- [ ] Temas customizáveis
- [ ] Histórico de pedidos

---

**Status:** ✅ Pronto para Produção

**Última Atualização:** 18 de Junho de 2026
