# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: login.spec.ts >> login com sucesso
- Location: tests\login.spec.ts:43:1

# Error details

```
TypeError: 'DELETE ' is not a valid HTTP method.
```

# Page snapshot

```yaml
- generic [active] [ref=f1e1]:
  - banner [ref=f1e3]:
    - link "KATHFLIX" [ref=f1e4] [cursor=pointer]:
      - /url: /home.html
    - navigation [ref=f1e5]:
      - link "Início" [ref=f1e6] [cursor=pointer]:
        - /url: /home.html
      - link "Perfil" [ref=f1e7] [cursor=pointer]:
        - /url: /profile.html
      - link "Gatos da Sorte 0/3" [ref=f1e8] [cursor=pointer]:
        - /url: /cats.html
        - text: Gatos da Sorte
        - generic [ref=f1e9]: 0/3
    - generic [ref=f1e10]: Usuário Automacao
    - button "Sair" [ref=f1e11] [cursor=pointer]
  - main [ref=f1e12]:
    - generic [ref=f1e14]:
      - generic [ref=f1e15]:
        - generic [ref=f1e16]: Buscar
        - searchbox "Buscar" [ref=f1e17]
      - generic [ref=f1e18]:
        - generic [ref=f1e19]: Categoria
        - combobox "Categoria" [ref=f1e20]:
          - option "Todas" [selected]
          - option "Ação"
          - option "Comédia"
          - option "Drama"
          - option "Terror"
          - option "Ficção"
          - option "Animação"
          - option "Documentário"
      - generic [ref=f1e21]:
        - generic [ref=f1e22]: Ordenar por
        - combobox "Ordenar por" [ref=f1e23]:
          - option "Mais recentes" [selected]
          - option "A-Z"
          - option "Ano"
    - heading "Novidades" [level=2] [ref=f1e25]
    - heading "Catálogo" [level=2] [ref=f1e33]
    - heading "Meus Favoritos" [level=2] [ref=f1e41]
  - contentinfo [ref=f1e48]: © KathFlix — projeto de treinamento de automação
```