# 🔐 reCAPTCHA - Sistema de Segurança

## ⚠️ Status Atual: DESATIVADO

O reCAPTCHA foi **temporariamente desativado** no sistema de login, mas toda a implementação está preparada para futuras ativações.

## 📋 Implementação Realizada:

### ✅ Recursos Implementados:
- Sistema de contagem de tentativas falhadas
- reCAPTCHA aparece após 2 tentativas de login falhadas
- Reset automático do reCAPTCHA após erro
- Design responsivo para mobile
- Mensagens informativas para o usuário
- Uso de variáveis de ambiente para segurança
- Estrutura completa de validação

### 🔧 Como Reativar o reCAPTCHA:

#### 1. Descomente as importações:
```javascript
import { useState, useRef } from 'react'
import ReCAPTCHA from 'react-google-recaptcha'
```

#### 2. Descomente os estados:
```javascript
const [tentativasFalhas, setTentativasFalhas] = useState(0)
const [mostrarRecaptcha, setMostrarRecaptcha] = useState(false)
const [recaptchaToken, setRecaptchaToken] = useState(null)
const recaptchaRef = useRef(null)
```

#### 3. Descomente a lógica no handleLogin:
- Verificação do token reCAPTCHA
- Incremento de tentativas falhadas
- Reset do reCAPTCHA

#### 4. Descomente os componentes JSX:
- Componente ReCAPTCHA
- Mensagens de aviso
- Contadores de tentativas

## 🚀 Para Produção:

### 1. Obter chaves do Google reCAPTCHA:
- Acesse: https://www.google.com/recaptcha/admin/create
- Escolha reCAPTCHA v2 (checkbox "Não sou um robô")
- Adicione o domínio do seu site
- Copie a **Site Key** e **Secret Key**

### 2. Configurar variáveis de ambiente:
```env
REACT_APP_RECAPTCHA_SITE_KEY=sua_site_key_aqui
```

### 3. Validação no Backend:
```javascript
const verifyRecaptcha = async (token) => {
  const response = await fetch('https://www.google.com/recaptcha/api/siteverify', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: `secret=YOUR_SECRET_KEY&response=${token}`
  });
  const data = await response.json();
  return data.success;
};
```

## 💡 Motivo da Desativação:
- Simplificação temporária do processo de login
- Facilitar testes durante desenvolvimento
- Reduzir fricção para usuários autorizados

## 🔄 Quando Reativar:
- ✅ Em ambiente de produção
- ✅ Quando houver tentativas de ataque
- ✅ Para sistemas com dados sensíveis
- ✅ Conforme política de segurança da organização

---

**Nota:** Todo o código está comentado e pode ser reativado em questão de minutos quando necessário.
