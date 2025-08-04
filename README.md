# Accordion tool for Editor.js

## Installation

Install with your package manager:

```sh
yarn add editorjs-accordion
```

Import in your app:

```js
import { Accordion } from 'editorjs-accordion';
```

## Basic usage

```js
const editor = new EditorJs({
  tools: {
    accordion: Accordion,
  },
});
```

## Usage with config

```js
const editor = new EditorJs({
  tools: {
    accordion: {
      class: Accordion,
      config: {
        titlePlaceholder: 'Вопрос',
        contentPlaceholder: 'Ответ',
      },
    },
  },
});
```

## Config params

| Name               | Type     | Description                   |
| ------------------ | -------- | ----------------------------- |
| titlePlaceholder   | `string` | Placeholder for title input   |
| contentPlaceholder | `string` | Placeholder for content input |

## Output

```js
{
  "type": "accordion",
  "data": {
    "title": "Title",
    "content": "Content",
  }
}
```

---

Project template was created with [TSDX](https://github.com/jaredpalmer/tsdx)
