# 🎯 PITAKO — Design System

> Guia de diretrizes visuais para construção de telas da aplicação PITAKO.

---

## 1. Paleta de Cores

Todas as cores usam **HSL** e são definidas como tokens semânticos em `index.css`.

### Cores Primárias

| Token | HSL | Uso |
|---|---|---|
| `--primary` | `145 72% 40%` | Botões principais, links ativos, destaques |
| `--primary-foreground` | `0 0% 100%` | Texto sobre fundo primário |
| `--pitch-green` | `145 72% 40%` | Verde campo — ícones, bordas ativas |
| `--pitch-green-light` | `145 60% 50%` | Verde claro — hover, variações |

### Cores de Destaque (Ouro)

| Token | HSL | Uso |
|---|---|---|
| `--secondary` / `--accent` / `--gold` | `45 90% 50%` | Troféus, conquistas, badges, CTAs secundários |
| `--gold-light` | `45 90% 65%` | Hover, brilhos, variações suaves |

### Cores de Superfície

| Token | HSL | Uso |
|---|---|---|
| `--background` | `145 30% 6%` | Fundo principal (quase preto esverdeado) |
| `--foreground` | `45 90% 95%` | Texto principal (creme/dourado claro) |
| `--card` | `145 25% 10%` | Cards, painéis elevados |
| `--muted` | `145 20% 14%` | Fundos secundários, inputs desabilitados |
| `--muted-foreground` | `145 10% 55%` | Texto secundário, placeholders |
| `--border` | `145 20% 18%` | Bordas, separadores |

### Cores de Feedback

| Token | HSL | Uso |
|---|---|---|
| `--destructive` | `0 84.2% 60.2%` | Erros, ações destrutivas |
| `--ring` | `145 72% 40%` | Focus rings |

---

## 2. Tipografia

- **Font stack**: System fonts (sem fonte customizada — rápido e nativo)
- **Tamanhos recomendados**:

| Elemento | Classe Tailwind | Uso |
|---|---|---|
| Título Hero | `text-4xl md:text-6xl font-black` | Títulos de seções hero |
| Título de Seção | `text-2xl md:text-3xl font-bold` | H2, títulos de página |
| Título de Card | `text-lg font-bold` | H3, títulos internos |
| Corpo | `text-base` / `text-sm` | Parágrafos, descrições |
| Label | `text-sm font-medium` | Labels de formulários |
| Caption | `text-xs text-muted-foreground` | Informações auxiliares |

### Regras

- Texto principal: usar `text-foreground` (creme claro)
- Texto secundário: usar `text-muted-foreground`
- **Nunca** usar cores hardcoded (`text-white`, `text-gray-500`, etc.)

---

## 3. Espaçamento

Usar múltiplos de **4px** via Tailwind:

| Contexto | Classe | Valor |
|---|---|---|
| Padding de card | `p-6` | 24px |
| Gap entre cards | `gap-6` | 24px |
| Gap entre elementos | `gap-4` | 16px |
| Padding de seção | `py-20 px-4` | 80px / 16px |
| Margem entre seções | `space-y-8` | 32px |

---

## 4. Bordas e Cantos

| Propriedade | Valor | Classe |
|---|---|---|
| Border radius padrão | `0.75rem` (12px) | `rounded-lg` |
| Border radius médio | `calc(0.75rem - 2px)` | `rounded-md` |
| Border radius pequeno | `calc(0.75rem - 4px)` | `rounded-sm` |
| Cor da borda | `--border` | `border-border` |
| Borda ativa/hover | `--primary` com opacidade | `border-primary/50` |

---

## 5. Componentes

### 5.1 Botões

```tsx
// Primário (CTA principal)
<Button size="lg" className="animate-pulse-glow text-lg px-8 py-6 font-bold">
  Começar agora
</Button>

// Outline (ação secundária)
<Button variant="outline" className="border-primary/40 text-foreground hover:bg-primary/10">
  Como funciona
</Button>

// Secundário (destaque dourado)
<Button variant="secondary">Criar bolão</Button>

// Ghost (ações terciárias)
<Button variant="ghost">Cancelar</Button>
```

**Variantes disponíveis**: `default`, `secondary`, `outline`, `ghost`, `link`, `destructive`
**Tamanhos**: `sm`, `default`, `lg`, `icon`

### 5.2 Cards

```tsx
<div className="bg-card border border-border rounded-lg p-6 hover:border-primary/50 transition-colors">
  {/* Conteúdo */}
</div>
```

Ou com shadcn:
```tsx
<Card>
  <CardHeader>
    <CardTitle>Título</CardTitle>
    <CardDescription>Descrição</CardDescription>
  </CardHeader>
  <CardContent>...</CardContent>
</Card>
```

### 5.3 Inputs

```tsx
<Input placeholder="Seu email" />
```

- Fundo: `bg-background`
- Borda: `border-input`
- Focus: ring verde (`ring-ring`)

### 5.4 Badges / Tags

```tsx
// Conquista dourada
<Badge className="bg-accent text-accent-foreground">🏆 Campeão</Badge>

// Status verde
<Badge className="bg-primary text-primary-foreground">Ao vivo</Badge>
```

### 5.5 Ícones

- Biblioteca: **Lucide React**
- Tamanho padrão: `w-5 h-5`
- Ícones de destaque: `w-10 h-10`
- Cor padrão: `text-foreground`
- Cor de destaque: `text-gold` (troféus, estrelas) ou `text-primary` (ações)

---

## 6. Animações

| Nome | Classe | Uso |
|---|---|---|
| Pulse Glow | `animate-pulse-glow` | CTAs principais — brilho verde pulsante |
| Float | `animate-float` | Logo, elementos hero — flutuação suave |
| Accordion | `animate-accordion-down/up` | Expansão de conteúdo |

### Transições padrão

```tsx
className="transition-colors"    // Mudanças de cor (hover)
className="transition-transform"  // Escala, movimento (hover em ícones)
className="transition-all duration-300" // Transições complexas
```

---

## 7. Layout

### Container

```tsx
<div className="max-w-4xl mx-auto px-4">
```

### Grid de cards

```tsx
<div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
```

### Grid de jogos (sugestão)

```tsx
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
```

### Padrão de fundo (campo)

```tsx
<div className="absolute inset-0 opacity-5" style={{
  backgroundImage: `radial-gradient(circle at 2px 2px, hsl(145 72% 40%) 1px, transparent 0)`,
  backgroundSize: "40px 40px",
}} />
```

---

## 8. Princípios

1. **Dark-first**: O tema é escuro por padrão — todas as telas devem ser projetadas para fundo escuro
2. **Verde + Ouro**: Verde para ações e interatividade, Ouro para conquistas e destaques
3. **Tokens sempre**: Nunca usar cores diretas — sempre usar variáveis semânticas
4. **Feedback visual**: Hover states, focus rings e animações em todos os elementos interativos
5. **Mobile-first**: Construir primeiro para mobile, expandir para desktop com breakpoints `sm`, `md`, `lg`

---

## 9. Referência Rápida de Classes

```
Fundo principal:     bg-background
Fundo card:          bg-card
Texto principal:     text-foreground
Texto secundário:    text-muted-foreground
Borda padrão:        border-border
Borda ativa:         border-primary/50
Botão primário:      bg-primary text-primary-foreground
Destaque dourado:    text-gold / bg-accent
Erro:                text-destructive / bg-destructive
Focus:               ring-ring
```

---

*PITAKO © 2026 — Design System v1.0*
