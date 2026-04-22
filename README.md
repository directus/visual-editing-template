# Visual Editing Template

Directus template data used to test the Visual Editing feature of Directus Studio. This repo contains only the template payload — collections, fields, flows, roles, permissions, and sample content — consumed by [`directus-template-cli`](https://www.npmjs.com/package/directus-template-cli).

## Usage

Apply the template to a running Directus instance:

```bash
npx directus-template-cli@latest apply \
  -p \
  --directusUrl=<your-directus-url> \
  --directusToken=<your-admin-token> \
  --templateType=github \
  --templateLocation=directus/visual-editing-template
```

## Context

Used by the test website in [`directus/directus`](https://github.com/directus/directus) to test visual-editing behavior end to end. See the [test website readme](https://github.com/directus/directus/tree/main/packages/visual-editing/test-website/readme.md) for setup instructions.

## Credits

Based on the [Simple Website CMS starter template](https://github.com/directus-labs/directus-templates) by Directus Labs.

## License

MIT
