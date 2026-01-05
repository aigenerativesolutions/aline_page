# 🚀 Guia de Deploy - CValorize+

Guia passo a passo para fazer deploy do site no GitHub e Vercel.

## 📋 Pré-requisitos

1. Conta no GitHub (https://github.com)
2. Conta no Vercel (https://vercel.com) - pode fazer login com GitHub
3. Git instalado no computador

## 🔧 Passo 1: Inicializar Git e fazer commit

Abra o terminal/prompt de comando na pasta do projeto e execute:

```bash
# Inicializar repositório Git
git init

# Adicionar todos os arquivos
git add .

# Fazer o primeiro commit
git commit -m "Initial commit: Website CValorize+ - Aline Heylmann"

# Renomear branch para main
git branch -M main
```

## 📤 Passo 2: Criar repositório no GitHub

1. Acesse https://github.com
2. Clique no botão **"+"** no canto superior direito
3. Selecione **"New repository"**
4. Configure o repositório:
   - **Repository name**: `cvalorisemais-website` (ou nome de sua preferência)
   - **Description**: "Website profissional CValorize+ - Aline Heylmann"
   - **Visibility**: **Public** (ou Private se preferir)
   - **NÃO** marque "Initialize with README" (já temos um)
5. Clique em **"Create repository"**

## 🔗 Passo 3: Conectar repositório local ao GitHub

Copie o URL do seu repositório (algo como `https://github.com/SEU_USUARIO/cvalorisemais-website.git`)

No terminal, execute:

```bash
# Adicionar o remote (substitua SEU_USUARIO e NOME_REPOSITORIO)
git remote add origin https://github.com/SEU_USUARIO/NOME_REPOSITORIO.git

# Enviar código para o GitHub
git push -u origin main
```

Se solicitado, faça login com suas credenciais do GitHub.

## ☁️ Passo 4: Deploy no Vercel

### Método Recomendado: Via Dashboard do Vercel

1. Acesse https://vercel.com
2. Faça login com sua conta GitHub
3. Clique em **"Add New..."** → **"Project"**
4. Selecione o repositório que você criou (`cvalorisemais-website`)
5. Configurações automáticas:
   - **Framework Preset**: Next.js (detectado automaticamente)
   - **Build Command**: `npm run build` (detectado)
   - **Output Directory**: `.next` (detectado)
6. Clique em **"Deploy"**

### Deploy via CLI (Alternativo)

```bash
# Instalar Vercel CLI globalmente
npm install -g vercel

# Fazer login no Vercel
vercel login

# Deploy do projeto
vercel

# Para deploy em produção
vercel --prod
```

## ✅ Passo 5: Verificar Deploy

1. Aguarde alguns minutos enquanto o Vercel faz o build
2. Quando concluído, você receberá uma URL como:
   - `https://seu-projeto.vercel.app`
3. Clique no link para ver seu site no ar!

## 🔄 Atualizações Futuras

Para fazer atualizações no site:

```bash
# Fazer alterações no código...

# Adicionar alterações
git add .

# Fazer commit
git commit -m "Descrição das alterações"

# Enviar para GitHub
git push origin main
```

O Vercel detectará automaticamente as mudanças e fará o deploy automaticamente!

## 🌐 Configurar Domínio Personalizado (Opcional)

### No Vercel:

1. Vá para o projeto no dashboard do Vercel
2. Clique em **"Settings"** → **"Domains"**
3. Adicione seu domínio personalizado (ex: `www.cvalorisemais.com.br`)
4. Siga as instruções para configurar DNS

### Configurações DNS comuns:

```
Type: A
Name: @
Value: 76.76.21.21

Type: CNAME
Name: www
Value: cname.vercel-dns.com
```

## 🎯 Otimizações Recomendadas

### Performance:

- ✅ Imagens otimizadas com Next.js Image
- ✅ Build otimizado para produção
- ✅ Código minificado automaticamente
- ✅ CSS otimizado com Tailwind

### SEO:

- ✅ Meta tags configuradas
- ✅ Open Graph para redes sociais
- ✅ Estrutura semântica HTML

## 📊 Monitoramento

### Vercel Analytics (Grátis):

1. Vá para **"Analytics"** no dashboard
2. Ative o Vercel Analytics
3. Monitore:
   - Visitantes
   - Performance
   - Velocidade de carregamento

### Google Analytics (Opcional):

Para adicionar Google Analytics, edite `app/layout.tsx`:

```tsx
// Adicione o script do Google Analytics no <head>
```

## 🆘 Problemas Comuns

### Build falha:

```bash
# Limpar cache e node_modules
rm -rf node_modules .next
npm install
npm run build
```

### Erro de permissão no Git:

```bash
# Configurar credenciais
git config --global user.name "Seu Nome"
git config --global user.email "seu@email.com"
```

### Deploy não atualiza:

1. Force um novo deploy no Vercel
2. Verifique se o push foi para a branch correta
3. Limpe o cache do Vercel

## 📞 Suporte

- **Vercel Docs**: https://vercel.com/docs
- **Next.js Docs**: https://nextjs.org/docs
- **GitHub Docs**: https://docs.github.com

## 🎉 Pronto!

Seu site está no ar! Compartilhe o link nas redes sociais:

- WhatsApp
- Instagram
- LinkedIn
- Facebook

---

**Desenvolvido com ❤️ para CValorize+ | Aline Heylmann**

*"Cristo no centro. Você inteira."*
