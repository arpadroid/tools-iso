# README - **_`@arpadroid/tools-iso`_**

![version](https://img.shields.io/badge/version-1.1.3-lightblue)
![node version](https://img.shields.io/badge/node-%3E%3D18.0.0-lightyellow)
![npm version](https://img.shields.io/badge/npm-%3E%3D9.0.0-pink)

> **_Links:_** 🌐 [Repository](https://github.com/arpadroid/tools-iso) | 📝 [Changelog](CHANGELOG.md) | 🐛 [Issues](https://github.com/arpadroid/tools-iso/issues) | 🤝 [Contributing](#contributing)

> Isomorphic JavaScript utilities for browser and Node.js projects. The package has no runtime dependencies and ships ES modules with TypeScript declarations.

<details class="toc">
<summary><strong>📑 Table Of Contents</strong></summary>

- [Features](#-features)
- [Installation](#installation)
- [Quick Start](#-quick-start)
- [API Reference](#-api-reference)
- [Module Format and Types](#-module-format-and-types)
- [Development](#-development)
- [Arpadroid Ecosystem](#-arpadroid-ecosystem)
- [Contributing](#contributing)
- [License](#-license)

</details>

## ✨ Features

🧰 **Shared Utilities** - Small, focused helpers for arrays, objects, strings, URLs, dates, validation, and more<br>
🌍 **Isomorphic** - Runs in Node.js and browser environments<br>
🎯 **Type Safe** - Ships TypeScript declarations for the root export and every utility subpath<br>
🪶 **Zero Dependencies** - No external runtime dependencies<br>
🌳 **Tree-shakeable** - Side-effect-free ES modules with focused subpath imports<br>
🧪 **Tested** - Includes comprehensive unit tests and release validation scripts

<div id="installation"></div>

## 📦 Installation

```bash
npm install @arpadroid/tools-iso
```

Node.js 18 or newer and npm 9 or newer are supported.

## 🚀 Quick Start

```javascript
import { mergeObjects, countProps, arrayUnique } from '@arpadroid/tools-iso';

const merged = mergeObjects({ first: 1 }, { second: 2 });
const size = countProps(merged);
const values = arrayUnique([1, 1, 2]);
```

Subpath imports are also supported for focused bundles:

```js
import { paginateArray } from '@arpadroid/tools-iso/arrayTool';
import { formatBytes } from '@arpadroid/tools-iso/fileTool';
```

## 📖 API Reference

All exports below are available from the package root. Each tool category is also available through the subpath shown in parentheses.

### Array (`/arrayTool`)

`arrayUnique`, `arrayEmpty`, `arrayToNumbers`, `areArraysEqual`, `sortObjectArrayByKey`, `searchObjectArray`, and `paginateArray`.

### CSV (`/csvTool`)

`encodeValueCommas`, `decodeValueCommas`, and `csvToJson`.

### Date and Time (`/dateTimeTool`)

`normalizeTimeZeroes`, `getTimeString`, `getTimezoneOffset`, `isFuture`, `isBefore`, `isAfter`, `isPast`, `isToday`, `isYesterday`, `isTomorrow`, `isThisWeek`, `isThisMonth`, `isThisYear`, `addTimezoneOffset`, `formatDate`, `getTimeAgo`, `validateDateFormat`, `getDaysInMonth`, and `setDateToMonday`.

### Function (`/functionTool`)

`debounce`, `throttle`, and `waitFor`. The `WaitForOptionsType` type is included with the declaration entry point.

### File (`/fileTool`)

`formatBytes`.

### HTML (`/htmlTool`)

`getObjectClassNames`, `classNames`, `attrString`, and `$attr`.

### Object (`/objectTool`)

`countProps`, `isObject`, `isEmptyObject`, `mergeObjects`, `copyObjectProps`, `bind`, and `sortKeys`.

### Regular Expressions (`/regexTool`)

`RegexTool` and its default export.

### String (`/stringTool`)

`dashedToCamel`, `camelToDashed`, `ucFirst`, `lcFirst`, `truncate`, `getSafeID`, `parseOutlookEmails`, `mechanize`, `removeWhiteSpace`, `removeSlashes`, `extractCurrency`, `sanitizeSearchInput`, `getInitials`, `timeStringToSeconds`, `getStringBetween`, and `escapeHtml`.

### URL (`/urlTool`)

`getURLParams`, `arrayToQueryString`, `decodeURIComponentSafe`, `areUrlsEqual`, `removeLastSlash`, `sanitizePath`, `removeURLOrigin`, `sanitizeURL`, `getURLPath`, `getURLParam`, `matchPath`, `matchPaths`, `getPathParts`, `objectToQueryString`, `editURL`, `removeURLParam`, and `getParentPath`.

### Validation (`/validationTool`)

`validateRequired`, `validateMaxLength`, `validateMinLength`, `validateLength`, `validateSize`, `validateRegex`, and `validateNumber`.

## 🎯 Module Format and Types

The package is ESM-only (`"type": "module"`) and resolves TypeScript declarations through its `exports` map. No separate runtime dependency installation is required.

There are no runtime side effects, so bundlers can tree-shake unused exports.

## 🧑‍💻 Development

```bash
npm ci
npm run clean
npm run build
npm run check:types
npm run lint
npm test
```

The `prepublishOnly` script runs the build, type-check, lint, and test sequence before a release.

## 🌟 Arpadroid Ecosystem

This module is part of the @arpadroid ecosystem of packages:

### Core Modules

- **@arpadroid/tools** - JavaScript utility library with object, Node.js, and HTML helpers
- **@arpadroid/module** - Build system and development toolkit

### UI & Component Libraries

- **@arpadroid/ui** - Core UI components and design system
- **@arpadroid/forms** - Advanced form components and validation
- **@arpadroid/lists** - Data list and table components
- **@arpadroid/navigation** - Navigation and routing components
- **@arpadroid/messages** - Notification and messaging components
- **@arpadroid/gallery** - Media gallery and image components

### Services & Infrastructure

- **@arpadroid/services** - Service layer and API utilities
- **@arpadroid/context** - State management and context providers
- **@arpadroid/resources** - Resource loading and management
- **@arpadroid/i18n** - Internationalization and localization

<div id="contributing"></div>

## 🤝 Contributing

This project has specific architectural goals. If you'd like to contribute:

1. **[Open an issue](https://github.com/arpadroid/tools-iso/issues/new)** describing your proposal
2. Wait for maintainer feedback before coding
3. PRs without prior discussion may be closed

**[Bug reports](https://github.com/arpadroid/tools-iso/issues/new)** are always welcome!

## 📄 License

MIT License - see [LICENSE](LICENSE) file for details.
