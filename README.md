# Terapia Ocupacional em Casa

Landing page em Next.js com App Router, TypeScript e Tailwind CSS.

## Desenvolvimento

```powershell
npm run dev
```

Acesse `http://localhost:3000`.

## Variaveis de ambiente

Os valores oficiais ja estao definidos na configuracao central do produto. Para sobrescreve-los localmente ou em outro ambiente, defina:

- `NEXT_PUBLIC_HOTMART_URL`: URL oficial do checkout da Hotmart.
- `NEXT_PUBLIC_META_PIXEL_ID`: ID oficial do Meta Pixel; registra somente `PageView` ao carregar a pagina.

As variaveis de ambiente podem sobrescrever esses padroes sem alterar a configuracao central.

## Verificar o Pixel

Use a extensao Meta Pixel Helper ou a opcao Eventos de Teste do Gerenciador de Eventos e carregue a pagina de vendas. Deve aparecer somente um `PageView`. O checkout da Hotmart e externo e nao recebe o Pixel desta pagina.
