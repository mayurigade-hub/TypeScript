# TypeScript Learning Repository

A small, hands-on repository for learning TypeScript fundamentals. The root project contains focused examples of the type system and a typed HTTP request. A separate React + TypeScript + Vite starter lives in `Reactts/vite-project-ts`.

## Contents

### TypeScript examples (`src/`)

| File | Topics |
| --- | --- |
| `basic.ts` | Basic function types and inference |
| `TypesinTS.ts` | TypeScript overview, annotations, and inference |
| `UnionandAny.ts` | Union types and `any` |
| `moreTypes.ts` | Type assertions, `unknown`, and `never` |
| `objectTS.ts` | Object types and structural typing |
| `Interface.ts` | Interfaces, optional properties, call signatures, and index signatures |
| `interfacevsTypes.ts` | Interfaces, type aliases, extension, and class implementation |
| `ArrayEnum.ts` | Arrays, readonly arrays, tuples, and enums |
| `Generics.ts` | Generic functions, interfaces, and API response shapes |
| `oop.ts` | Classes, access modifiers, inheritance, accessors, static members, and abstract classes |
| `TypeNarrowing.ts` | `typeof` checks and user-defined type guards |
| `utilityTypes.ts` | `Partial`, `Required`, `Pick`, and `Omit` |
| `webReq.ts` | Typed API request with Axios and error handling |

### React starter (`Reactts/vite-project-ts/`)

This folder is a separate Vite application using React and TypeScript. It includes a `ChaiCard` component and the usual Vite development, build, lint, and preview scripts. Run its commands from that directory, not the repository root.

## Requirements

- Node.js and npm
- Internet access to run the example in `src/webReq.ts`, which requests a sample todo from JSONPlaceholder

## Getting started

At the repository root, install dependencies and compile the TypeScript examples:

```sh
npm install
npx tsc
```

The compiler reads TypeScript files under `src/` and writes JavaScript and declaration output to `dist/`, according to `tsconfig.json`.

To run an individual compiled example with Node.js, compile first and then run its output. For example:

```sh
node dist/basic.js
```

The root `package.json` currently has no run or build scripts; `npx tsc` invokes the installed TypeScript compiler directly. Some source files are teaching notes and may not produce visible output when run.

## Running the React app

```sh
cd Reactts/vite-project-ts
npm install
npm run dev
```

Vite prints a local URL in the terminal. Other available commands, from the same directory:

```sh
npm run build    # Type-check and create a production build
npm run lint     # Run ESLint
npm run preview  # Preview the production build locally
```

## Working with the examples

Open a `.ts` file under `src/`, make a small change, and compile with `npx tsc` from the root to see TypeScript's feedback. Try changing a value to a type that should not be accepted, or adapt an example to a new shape. The compiler options in `tsconfig.json` enable strict type checking.

## Repository layout

```text
.
├── src/                       # TypeScript learning examples
├── dist/                      # TypeScript compiler output
├── fetchReq.ts                # Standalone fetch example
├── Reactts/
│   └── vite-project-ts/       # Separate React + TypeScript + Vite app
├── package.json               # Root TypeScript and Axios dependencies
└── tsconfig.json              # Root TypeScript compiler configuration
```

## Notes

- The root project and the nested React app have separate `package.json` files and dependency installations.
- `fetchReq.ts` is at the repository root and is outside the `src/` input included by the root TypeScript configuration.
- The root package's `test` script is a placeholder and does not run a test suite.
