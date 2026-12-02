# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: login.spec.ts >> acessar perfil
- Location: tests\login.spec.ts:57:1

# Error details

```
TypeError: 'DELETE ' is not a valid HTTP method.
```

# Page snapshot

```yaml
- generic [active] [ref=f2e1]:
  - banner [ref=f2e3]:
    - link "KATHFLIX" [ref=f2e4] [cursor=pointer]:
      - /url: /home.html
    - navigation [ref=f2e5]:
      - link "Início" [ref=f2e6] [cursor=pointer]:
        - /url: /home.html
      - link "Perfil" [ref=f2e7] [cursor=pointer]:
        - /url: /profile.html
      - link "Gatos da Sorte 0/3" [ref=f2e8] [cursor=pointer]:
        - /url: /cats.html
        - text: Gatos da Sorte
        - generic [ref=f2e9]: 0/3
    - generic [ref=f2e10]: Usuário Automacao
    - button "Sair" [ref=f2e11] [cursor=pointer]
  - main [ref=f2e12]:
    - heading "Meu perfil" [level=1] [ref=f2e13]
    - generic [ref=f2e14]:
      - img "Avatar" [ref=f2e15]
      - generic [ref=f2e16]: Avatar (imagem até 2 MB)
      - button "Avatar (imagem até 2 MB)" [ref=f2e17]
      - generic [ref=f2e18]: Nome
      - textbox "Nome" [ref=f2e19]: Usuário Automacao
      - generic [ref=f2e20]: E-mail
      - textbox "E-mail" [ref=f2e21]: autologin-1796045126543-5-user@kathflix.com
      - generic [ref=f2e22]: Bio (limite 280 chars)
      - textbox "Bio (limite 280 chars)" [ref=f2e23]
      - generic [ref=f2e24]: Nova senha (deixe vazio para manter)
      - textbox "Nova senha (deixe vazio para manter)" [ref=f2e25]
      - button "Salvar" [ref=f2e26] [cursor=pointer]
  - contentinfo [ref=f2e27]: © KathFlix — projeto de treinamento de automação
```