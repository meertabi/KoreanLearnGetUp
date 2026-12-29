# Korean EPS Academy v2 — Google AI Studio paste pack

Paste this entire Markdown file into **Google AI Studio Build mode**. Ask the agent to create a full-stack project in a folder named `korean-eps-academy-v2/`, using the file paths and code blocks below. Preserve the server-side AI design: the API key must only be read by `server.js` from the `A2AGENT_API_KEY` environment variable and must never appear in browser code or chat.

## What this project does

- A professional Roman-Urdu interface for a Pakistan-based, zero-Korean learner with a civil/construction background.
- 16 detailed lessons, a 56-day calendar, 53 flashcards, 40 original EPS-style practice questions (20 reading + 20 listening), a 50-minute full mock, interview phrases/drill/voice practice, and resource-based study modules with source/license notes.
- A server-side AI tutor using `https://api.a2agent.me/v1`. Default model: `MiniMax-M3.1-Flash`; fallbacks: `deepseek-v4.1-flash-1214` and `qwen3.6-flash`.
- Browser-local progress only. This pack does not include Firebase login, cloud sync or a database.

## AI Studio configuration

1. Create the project as a **full-stack Node.js** app, not a static-only app.
2. Open **Settings → Secrets** and add **`A2AGENT_API_KEY`** with your A2Agent API key as the value. Do not paste the real key into this Markdown, source code or chat.
3. Make sure the server receives that secret as `process.env.A2AGENT_API_KEY`. If AI Studio shows a different environment-variable mapping, update only the server-side reference.
4. Use `npm install`, then `npm run dev` for development. For production use `npm run build` and `npm start`; the server respects `PORT` and binds to `0.0.0.0`.
5. Publish through AI Studio's full-stack/Cloud Run flow. The AI tutor will not work on a static-only deployment.

The model IDs are verified from A2Agent's public `/v1/models` metadata, but real Korean tutoring quality must be tested after adding your key. The two-month/89-out-of-100 goal is an aspiration, not a guarantee of passing, selection, interview or visa. Verify current exam and Pakistan OEC rules officially.

## Files

### `package.json`

````json
{
  "name": "korean-eps-academy-v2",
  "private": true,
  "version": "2.0.0",
  "type": "module",
  "scripts": {
    "dev": "node server.js",
    "build": "vite build",
    "start": "NODE_ENV=production node server.js",
    "preview": "NODE_ENV=production node server.js"
  },
  "dependencies": {
    "express": "^5.3.0",
    "react": "^18.3.1",
    "react-dom": "^18.3.1"
  },
  "devDependencies": {
    "@vitejs/plugin-react": "^6.4.0",
    "vite": "^8.4.6"
  }
}
````

### `package-lock.json`

````json
{
  "name": "korean-eps-academy-v2",
  "version": "2.0.0",
  "lockfileVersion": 3,
  "requires": true,
  "packages": {
    "": {
      "name": "korean-eps-academy-v2",
      "version": "2.0.0",
      "dependencies": {
        "express": "^5.3.0",
        "react": "^18.3.1",
        "react-dom": "^18.3.1"
      },
      "devDependencies": {
        "@vitejs/plugin-react": "^6.4.0",
        "vite": "^8.4.6"
      }
    },
    "node_modules/@oxc-project/types": {
      "version": "0.164.0",
      "resolved": "https://registry.npmjs.org/@oxc-project/types/-/types-0.164.0.tgz",
      "integrity": "sha512-1JjEcP70HexWwqyVcprAljkmeuPuX455ayiUrqnbXEt3NeN/N0+qxCkln3Gywccyd625TfmrqY3nwoLyKO6r6g==",
      "dev": true,
      "license": "MIT",
      "funding": {
        "url": "https://github.com/sponsors/oxc-project"
      }
    },
    "node_modules/@rolldown/binding-android-arm-eabi": {
      "version": "1.6.0",
      "resolved": "https://registry.npmjs.org/@rolldown/binding-android-arm-eabi/-/binding-android-arm-eabi-1.6.0.tgz",
      "integrity": "sha512-YMjMgmqf/nk+tzo2uKPmggduG4Ep9PU55Q9neFpo1b22ptLEl0+Ojww4pPh9uFaI7En7ylfX/RUh9WU6RBGq6w==",
      "cpu": [
        "arm"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "android"
      ],
      "engines": {
        "node": "^20.19.0 || >=22.12.0"
      }
    },
    "node_modules/@rolldown/binding-android-arm64": {
      "version": "1.6.0",
      "resolved": "https://registry.npmjs.org/@rolldown/binding-android-arm64/-/binding-android-arm64-1.6.0.tgz",
      "integrity": "sha512-Arp/Q73KCgnKzor/mYxJe7+Ev3d6aO+hdkK18DdILNRANJ+13MuE5GW6b1msPa56Glselr+WIIMIgvWswbGuMg==",
      "cpu": [
        "arm64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "android"
      ],
      "engines": {
        "node": "^20.19.0 || >=22.12.0"
      }
    },
    "node_modules/@rolldown/binding-darwin-arm64": {
      "version": "1.6.0",
      "resolved": "https://registry.npmjs.org/@rolldown/binding-darwin-arm64/-/binding-darwin-arm64-1.6.0.tgz",
      "integrity": "sha512-kUcrlr6013TFzjkM4tcZfPFRERTn2RsGgrOjdxCCPrp1Qnx1DXN3fwAQDAtfO7i2KzpzcnVc90YSeI3/8KHGhQ==",
      "cpu": [
        "arm64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "darwin"
      ],
      "engines": {
        "node": "^20.19.0 || >=22.12.0"
      }
    },
    "node_modules/@rolldown/binding-darwin-x64": {
      "version": "1.6.0",
      "resolved": "https://registry.npmjs.org/@rolldown/binding-darwin-x64/-/binding-darwin-x64-1.6.0.tgz",
      "integrity": "sha512-3yNPT2FTwiEBdkevHdXKtP8a0Q6voIUrSQFPEoljKSPJYEUZybGKkWM1sOxbkpC7MxGKEfx7QjIZN0Fjd1KQWA==",
      "cpu": [
        "x64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "darwin"
      ],
      "engines": {
        "node": "^20.19.0 || >=22.12.0"
      }
    },
    "node_modules/@rolldown/binding-freebsd-x64": {
      "version": "1.6.0",
      "resolved": "https://registry.npmjs.org/@rolldown/binding-freebsd-x64/-/binding-freebsd-x64-1.6.0.tgz",
      "integrity": "sha512-76kz89+iJAc5BsCB9/l1+uD0/OcTAEs2sfYD5chqZzYI8Ndpt8omRYrh5PkXfx7ZGtdLj/0QAPOSvMEKiTnVYA==",
      "cpu": [
        "x64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "freebsd"
      ],
      "engines": {
        "node": "^20.19.0 || >=22.12.0"
      }
    },
    "node_modules/@rolldown/binding-linux-arm-gnueabihf": {
      "version": "1.6.0",
      "resolved": "https://registry.npmjs.org/@rolldown/binding-linux-arm-gnueabihf/-/binding-linux-arm-gnueabihf-1.6.0.tgz",
      "integrity": "sha512-8cKhSRoBx+lZlsSC2wLmxFYRZTdhFL9i2nbmX7X87yV3q0684LJuV/BGLXfegeLq5UDY4I4aaEiMkx3hRaZhlw==",
      "cpu": [
        "arm"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": "^20.19.0 || >=22.12.0"
      }
    },
    "node_modules/@rolldown/binding-linux-arm64-gnu": {
      "version": "1.6.0",
      "resolved": "https://registry.npmjs.org/@rolldown/binding-linux-arm64-gnu/-/binding-linux-arm64-gnu-1.6.0.tgz",
      "integrity": "sha512-UqQU5+Sb1Pz69Owl0aOWPFy0d1n3HAKM5aVATw2nH3IpoZkfMi96p5vJRtjJxEPfPRaA3v5Kdku1ExbeM7lG0A==",
      "cpu": [
        "arm64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": "^20.19.0 || >=22.12.0"
      }
    },
    "node_modules/@rolldown/binding-linux-arm64-musl": {
      "version": "1.6.0",
      "resolved": "https://registry.npmjs.org/@rolldown/binding-linux-arm64-musl/-/binding-linux-arm64-musl-1.6.0.tgz",
      "integrity": "sha512-i1FzHA/zY03Ri01exOVOjfDEGn2agbJFWcVjUdr13dGHfoLk6L4O/sN/3eyBBhtFJkPamKYols5Z2fIFk7GonA==",
      "cpu": [
        "arm64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": "^20.19.0 || >=22.12.0"
      }
    },
    "node_modules/@rolldown/binding-linux-ppc64-gnu": {
      "version": "1.6.0",
      "resolved": "https://registry.npmjs.org/@rolldown/binding-linux-ppc64-gnu/-/binding-linux-ppc64-gnu-1.6.0.tgz",
      "integrity": "sha512-2Yj9aJhXZUXjg832eLgdqx1MFqsLWLC0285bJOPDk8xywNaDMqUo+hDhglwDA0/sj25U0RzB7wGZBxbHGWKxug==",
      "cpu": [
        "ppc64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": "^20.19.0 || >=22.12.0"
      }
    },
    "node_modules/@rolldown/binding-linux-s390x-gnu": {
      "version": "1.6.0",
      "resolved": "https://registry.npmjs.org/@rolldown/binding-linux-s390x-gnu/-/binding-linux-s390x-gnu-1.6.0.tgz",
      "integrity": "sha512-t3ULUwmiMOnCY/g7FlqGJMbjiNZ0L0JcwD9LKQfo+UOVgC2EYStbptS7E0CkyquNAv1RuVISfLgjkLyNo9KIlw==",
      "cpu": [
        "s390x"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": "^20.19.0 || >=22.12.0"
      }
    },
    "node_modules/@rolldown/binding-linux-x64-gnu": {
      "version": "1.6.0",
      "resolved": "https://registry.npmjs.org/@rolldown/binding-linux-x64-gnu/-/binding-linux-x64-gnu-1.6.0.tgz",
      "integrity": "sha512-Y9Re7e4aVfA/lfgVMbbMb9+D2d4kZzqnIz1EpfM38anIuz2fE1TkJt+143oXY7qvOk+lyVBxljBXWaWRdUZlCg==",
      "cpu": [
        "x64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": "^20.19.0 || >=22.12.0"
      }
    },
    "node_modules/@rolldown/binding-linux-x64-musl": {
      "version": "1.6.0",
      "resolved": "https://registry.npmjs.org/@rolldown/binding-linux-x64-musl/-/binding-linux-x64-musl-1.6.0.tgz",
      "integrity": "sha512-OxehJv+vK1JmD950aDJ60SdunzRWgXs3CEu0L7TSObEN9KLfK6ivszN2t7U+Yyd5oFK7ltkkfd3IAdio5triJw==",
      "cpu": [
        "x64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": "^20.19.0 || >=22.12.0"
      }
    },
    "node_modules/@rolldown/binding-openharmony-arm64": {
      "version": "1.6.0",
      "resolved": "https://registry.npmjs.org/@rolldown/binding-openharmony-arm64/-/binding-openharmony-arm64-1.6.0.tgz",
      "integrity": "sha512-RaxEZO6i52uiwpySyPtHtt+5piyxCGuK+3wKiR79rYpEa8S0/4ckQ4589m8yhRZuRWuZo8JsmfhT/LDF8GbLCA==",
      "cpu": [
        "arm64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "openharmony"
      ],
      "engines": {
        "node": "^20.19.0 || >=22.12.0"
      }
    },
    "node_modules/@rolldown/binding-wasm32-wasi": {
      "version": "1.6.0",
      "resolved": "https://registry.npmjs.org/@rolldown/binding-wasm32-wasi/-/binding-wasm32-wasi-1.6.0.tgz",
      "integrity": "sha512-YNbCfRtylAMEQkflmrQoUXmkmJ1lURu/Fm7SWHw3Pb3ZRhnFiOc4Ma+57/qHGF2tiQfOW/3J7gUk6xHpzw1Maw==",
      "cpu": [
        "wasm32"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "dependencies": {
        "@oxc-project/types": "0.164.0"
      },
      "engines": {
        "node": "^20.19.0 || ^22.13.0 || >=23.5.0"
      }
    },
    "node_modules/@rolldown/binding-win32-arm64-msvc": {
      "version": "1.6.0",
      "resolved": "https://registry.npmjs.org/@rolldown/binding-win32-arm64-msvc/-/binding-win32-arm64-msvc-1.6.0.tgz",
      "integrity": "sha512-8sFFBSzh/1HOH31mK2lvjVKsWB/nWS8SpxV/WmaJEsvhr2xQ4umPknatY2vDVPlq/L8om65dGZyRDlnz5gwD1Q==",
      "cpu": [
        "arm64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "win32"
      ],
      "engines": {
        "node": "^20.19.0 || >=22.12.0"
      }
    },
    "node_modules/@rolldown/binding-win32-x64-msvc": {
      "version": "1.6.0",
      "resolved": "https://registry.npmjs.org/@rolldown/binding-win32-x64-msvc/-/binding-win32-x64-msvc-1.6.0.tgz",
      "integrity": "sha512-LQWydeQypYkdXkFeOVqhzvqajAsiVGaUdwOSa4lojwYv17SNCpelIPhLeTiZt3suqe8SEk1toilbAw77g3pRAw==",
      "cpu": [
        "x64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "win32"
      ],
      "engines": {
        "node": "^20.19.0 || >=22.12.0"
      }
    },
    "node_modules/@rolldown/pluginutils": {
      "version": "1.1.2",
      "resolved": "https://registry.npmjs.org/@rolldown/pluginutils/-/pluginutils-1.1.2.tgz",
      "integrity": "sha512-9r1cDtD0TxNBF9lVoW3Xj29xy+K+6581w4SN++wpqCDp+PG7i6hL1iU6H3pxy0ULkApALahn4s8uvN/AsKAIWA==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/@vitejs/plugin-react": {
      "version": "6.4.0",
      "resolved": "https://registry.npmjs.org/@vitejs/plugin-react/-/plugin-react-6.4.0.tgz",
      "integrity": "sha512-U2On1kEbvl6L9okr8m5FMTwYmw/FWRStnoiDDJ0LrQFX7MlwliwaauD8xlBwCRGc+GcqqNdymcKd0fdDpAnbfw==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@rolldown/pluginutils": "^1.1.2"
      },
      "engines": {
        "node": "^20.19.0 || >=22.12.0"
      },
      "peerDependencies": {
        "@rolldown/plugin-babel": "^0.1.7 || ^0.2.0 || ^0.3.0",
        "babel-plugin-react-compiler": "^1.0.0",
        "oxc-transform-react": ">=0.152.0 <0.165.0",
        "vite": "^8.0.0"
      },
      "peerDependenciesMeta": {
        "@rolldown/plugin-babel": {
          "optional": true
        },
        "babel-plugin-react-compiler": {
          "optional": true
        },
        "oxc-transform-react": {
          "optional": true
        }
      }
    },
    "node_modules/accepts": {
      "version": "2.0.0",
      "resolved": "https://registry.npmjs.org/accepts/-/accepts-2.0.0.tgz",
      "integrity": "sha512-5cvg6CtKwfgdmVqY1WIiXKc3Q1bkRqGLi+2W/6ao+6Y7gu/RCwRuAhGEzh5B4KlszSuTLgZYuqFqo5bImjNKng==",
      "license": "MIT",
      "dependencies": {
        "mime-types": "^3.0.0",
        "negotiator": "^1.0.0"
      },
      "engines": {
        "node": ">= 0.6"
      }
    },
    "node_modules/async-function": {
      "version": "1.0.0",
      "resolved": "https://registry.npmjs.org/async-function/-/async-function-1.0.0.tgz",
      "integrity": "sha512-hsU18Ae8CDTR6Kgu9DYf0EbCr/a5iGL0rytQDobUcdpYOKokk8LEjVphnXkDkgpi0wYVsqrXuP0bZxJaTqdgoA==",
      "license": "MIT",
      "engines": {
        "node": ">= 0.4"
      }
    },
    "node_modules/async-generator-function": {
      "version": "1.0.0",
      "resolved": "https://registry.npmjs.org/async-generator-function/-/async-generator-function-1.0.0.tgz",
      "integrity": "sha512-+NAXNqgCrB95ya4Sr66i1CL2hqLVckAk7xwRYWdcm39/ELQ6YNn1aw5r0bdQtqNZgQpEWzc5yc/igXc7aL5SLA==",
      "license": "MIT",
      "engines": {
        "node": ">= 0.4"
      }
    },
    "node_modules/body-parser": {
      "version": "2.4.0",
      "resolved": "https://registry.npmjs.org/body-parser/-/body-parser-2.4.0.tgz",
      "integrity": "sha512-Ifk1KcLrxaGt1occQagQNFNNOqRt1LFuehEnHHzB8Z6cRgIxRU1TBaiIsUiCdA+gy5PL7Y1IX31DNKkRmxtXjQ==",
      "license": "MIT",
      "dependencies": {
        "bytes": "^3.1.2",
        "content-type": "^2.1.0",
        "debug": "^4.4.3",
        "http-errors": "^2.0.1",
        "iconv-lite": "^0.7.3",
        "on-finished": "^2.4.1",
        "qs": "^6.16.1",
        "raw-body": "^3.0.2",
        "type-is": "^2.1.0"
      },
      "engines": {
        "node": ">=18"
      },
      "funding": {
        "type": "opencollective",
        "url": "https://opencollective.com/express"
      }
    },
    "node_modules/bytes": {
      "version": "3.1.2",
      "resolved": "https://registry.npmjs.org/bytes/-/bytes-3.1.2.tgz",
      "integrity": "sha512-/Nf7TyzTx6S3yRJObOAV7956r8cr2+Oj8AC5dt8wSP3BQAoeX58NoHyCU8P8zGkNXStjTSi6fzO6F0pBdcYbEg==",
      "license": "MIT",
      "engines": {
        "node": ">= 0.8"
      }
    },
    "node_modules/call-bind-apply-helpers": {
      "version": "1.0.2",
      "resolved": "https://registry.npmjs.org/call-bind-apply-helpers/-/call-bind-apply-helpers-1.0.2.tgz",
      "integrity": "sha512-Sp1ablJ0ivDkSzjcaJdxEunN5/XvksFJ2sMBFfq6x0ryhQV/2b/KwFe21cMpmHtPOSij8K99/wSfoEuTObmuMQ==",
      "license": "MIT",
      "dependencies": {
        "es-errors": "^1.3.0",
        "function-bind": "^1.1.2"
      },
      "engines": {
        "node": ">= 0.4"
      }
    },
    "node_modules/call-bound": {
      "version": "1.0.4",
      "resolved": "https://registry.npmjs.org/call-bound/-/call-bound-1.0.4.tgz",
      "integrity": "sha512-+ys997U96po4Kx/ABpBCqhA9EuxJaQWDQg7295H4hBphv3IZg0boBKuwYpt4YXp6MZ5AmZQnU/tyMTlRpaSejg==",
      "license": "MIT",
      "dependencies": {
        "call-bind-apply-helpers": "^1.0.2",
        "get-intrinsic": "^1.3.0"
      },
      "engines": {
        "node": ">= 0.4"
      },
      "funding": {
        "url": "https://github.com/sponsors/ljharb"
      }
    },
    "node_modules/content-disposition": {
      "version": "2.0.1",
      "resolved": "https://registry.npmjs.org/content-disposition/-/content-disposition-2.0.1.tgz",
      "integrity": "sha512-e+H0ZXHSWYrENhQzw1LPuP4oF5MzVKmDU6d3hxlvaPEYLLg62MxtQNPRx4SYSuYJSBUgnQIG4HIN2tEtNv7Dog==",
      "license": "MIT",
      "engines": {
        "node": ">=18"
      },
      "funding": {
        "type": "opencollective",
        "url": "https://opencollective.com/express"
      }
    },
    "node_modules/content-type": {
      "version": "2.1.0",
      "resolved": "https://registry.npmjs.org/content-type/-/content-type-2.1.0.tgz",
      "integrity": "sha512-mj7UPXE0jaqaOsukNZRUEfEi2AcL7C/vwmwcHV0O97eO1E1pxBZuyjlZrx5seTaNBg1U6+o35wpa35Qfcc+7ag==",
      "license": "MIT",
      "engines": {
        "node": ">=18"
      },
      "funding": {
        "type": "opencollective",
        "url": "https://opencollective.com/express"
      }
    },
    "node_modules/cookie": {
      "version": "0.7.2",
      "resolved": "https://registry.npmjs.org/cookie/-/cookie-0.7.2.tgz",
      "integrity": "sha512-yki5XnKuf750l50uGTllt6kKILY4nQ1eNIQatoXEByZ5dWgnKqbnqmTrBE5B4N7lrMJKQ2ytWMiTO2o0v6Ew/w==",
      "license": "MIT",
      "engines": {
        "node": ">= 0.6"
      }
    },
    "node_modules/cookie-signature": {
      "version": "1.2.2",
      "resolved": "https://registry.npmjs.org/cookie-signature/-/cookie-signature-1.2.2.tgz",
      "integrity": "sha512-D76uU73ulSXrD1UXF4KE2TMxVVwhsnCgfAyTg9k8P6KGZjlXKrOLe4dJQKI3Bxi5wjesZoFXJWElNWBjPZMbhg==",
      "license": "MIT",
      "engines": {
        "node": ">=6.6.0"
      }
    },
    "node_modules/debug": {
      "version": "4.4.3",
      "resolved": "https://registry.npmjs.org/debug/-/debug-4.4.3.tgz",
      "integrity": "sha512-RGwwWnwQvkVfavKVt22FGLw+xYSdzARwm0ru6DhTVA3umU5hZc28V3kO4stgYryrTlLpuvgI9GiijltAjNbcqA==",
      "license": "MIT",
      "dependencies": {
        "ms": "^2.1.3"
      },
      "engines": {
        "node": ">=6.0"
      },
      "peerDependenciesMeta": {
        "supports-color": {
          "optional": true
        }
      }
    },
    "node_modules/depd": {
      "version": "2.0.0",
      "resolved": "https://registry.npmjs.org/depd/-/depd-2.0.0.tgz",
      "integrity": "sha512-g7nH6P6dyDioJogAAGprGpCtVImJhpPk/roCzdb3fIh61/s/nPsfR6onyMwkCAR/OlC3yBC0lESvUoQEAssIrw==",
      "license": "MIT",
      "engines": {
        "node": ">= 0.8"
      }
    },
    "node_modules/detect-libc": {
      "version": "2.1.2",
      "resolved": "https://registry.npmjs.org/detect-libc/-/detect-libc-2.1.2.tgz",
      "integrity": "sha512-Btj2BOOO83o3WyH59e8MgXsxEQVcarkUOpEYrubB0urwnN10yQ364rsiByU11nZlqWYZm05i/of7io4mzihBtQ==",
      "dev": true,
      "license": "Apache-2.0",
      "engines": {
        "node": ">=8"
      }
    },
    "node_modules/dunder-proto": {
      "version": "1.0.1",
      "resolved": "https://registry.npmjs.org/dunder-proto/-/dunder-proto-1.0.1.tgz",
      "integrity": "sha512-KIN/nDJBQRcXw0MLVhZE9iQHmG68qAVIBg9CqmUYjmQIhgij9U5MFvrqkUL5FbtyyzZuOeOt0zdeRe4UY7ct+A==",
      "license": "MIT",
      "dependencies": {
        "call-bind-apply-helpers": "^1.0.1",
        "es-errors": "^1.3.0",
        "gopd": "^1.2.0"
      },
      "engines": {
        "node": ">= 0.4"
      }
    },
    "node_modules/ee-first": {
      "version": "1.1.1",
      "resolved": "https://registry.npmjs.org/ee-first/-/ee-first-1.1.1.tgz",
      "integrity": "sha512-WMwm9LhRUo+WUaRN+vRuETqG89IgZphVSNkdFgeb6sS/E4OrDIN7t48CAewSHXc6C8lefD8KKfr5vY61brQlow==",
      "license": "MIT"
    },
    "node_modules/encodeurl": {
      "version": "2.0.3",
      "resolved": "https://registry.npmjs.org/encodeurl/-/encodeurl-2.0.3.tgz",
      "integrity": "sha512-mIteYONiEfc4xWf2F1WXovh1c8npzS00vNeiUPdwFF+QlVJni+gNvpQltLMQhob8rew/bWWc/bGTuUr0EUGt0w==",
      "license": "MIT",
      "engines": {
        "node": ">= 0.8"
      },
      "funding": {
        "type": "opencollective",
        "url": "https://opencollective.com/express"
      }
    },
    "node_modules/es-define-property": {
      "version": "1.0.1",
      "resolved": "https://registry.npmjs.org/es-define-property/-/es-define-property-1.0.1.tgz",
      "integrity": "sha512-e3nRfgfUZ4rNGL232gUgX06QNyyez04KdjFrF+LTRoOXmrOgFKDg4BCdsjW8EnT69eqdYGmRpJwiPVYNrCaW3g==",
      "license": "MIT",
      "engines": {
        "node": ">= 0.4"
      }
    },
    "node_modules/es-errors": {
      "version": "1.3.0",
      "resolved": "https://registry.npmjs.org/es-errors/-/es-errors-1.3.0.tgz",
      "integrity": "sha512-Zf5H2Kxt2xjTvbJvP2ZWLEICxA6j+hAmMzIlypy4xcBg1vKVnx89Wy0GbS+kf5cwCVFFzdCFh2XSCFNULS6csw==",
      "license": "MIT",
      "engines": {
        "node": ">= 0.4"
      }
    },
    "node_modules/es-object-atoms": {
      "version": "1.1.2",
      "resolved": "https://registry.npmjs.org/es-object-atoms/-/es-object-atoms-1.1.2.tgz",
      "integrity": "sha512-HWcBoN6NileqtSydK2FqHbS/LoDd2pqrnQHLyJzBj4kOp/ky2MWMN694xOfkK8/SnUsW2DH7EfyVlydKCsm1Zw==",
      "license": "MIT",
      "dependencies": {
        "es-errors": "^1.3.0"
      },
      "engines": {
        "node": ">= 0.4"
      }
    },
    "node_modules/escape-html": {
      "version": "1.0.3",
      "resolved": "https://registry.npmjs.org/escape-html/-/escape-html-1.0.3.tgz",
      "integrity": "sha512-NiSupZ4OeuGwr68lGIeym/ksIZMJodUGOSCZ/FSnTxcrekbvqrgdUxlJOMpijaKZVjAJrWrGs/6Jy8OMuyj9ow==",
      "license": "MIT"
    },
    "node_modules/etag": {
      "version": "1.8.1",
      "resolved": "https://registry.npmjs.org/etag/-/etag-1.8.1.tgz",
      "integrity": "sha512-aIL5Fx7mawVa300al2BnEE4iNvo1qETxLrPI/o05L7z6go7fCw1J6EQmbK4FmJ2AS7kgVF/KEZWufBfdClMcPg==",
      "license": "MIT",
      "engines": {
        "node": ">= 0.6"
      }
    },
    "node_modules/express": {
      "version": "5.3.0",
      "resolved": "https://registry.npmjs.org/express/-/express-5.3.0.tgz",
      "integrity": "sha512-qCqy1xSoaugxOD4IVHb1ZWdkvCF2W3aE2okKouWj8VwJ+ztskSiXoBnCSJqfKT+cVPJhuJqe9YLbY425+Zh00g==",
      "license": "MIT",
      "dependencies": {
        "accepts": "^2.0.0",
        "body-parser": "^2.3.0",
        "content-disposition": "^2.0.1",
        "content-type": "^2.0.0",
        "cookie": "^0.7.1",
        "cookie-signature": "^1.2.1",
        "debug": "^4.4.0",
        "depd": "^2.0.0",
        "encodeurl": "^2.0.0",
        "escape-html": "^1.0.3",
        "etag": "^1.8.1",
        "finalhandler": "^2.1.0",
        "fresh": "^2.0.0",
        "http-errors": "^2.0.0",
        "merge-descriptors": "^2.0.0",
        "mime-types": "^3.0.0",
        "on-finished": "^2.4.1",
        "once": "^1.4.0",
        "parseurl": "^1.3.3",
        "proxy-addr": "^2.0.8",
        "qs": "^6.16.0",
        "range-parser": "^1.2.1",
        "router": "^2.2.0",
        "send": "^1.1.0",
        "serve-static": "^2.2.0",
        "statuses": "^2.0.1",
        "type-is": "^2.1.0",
        "vary": "^1.1.2"
      },
      "engines": {
        "node": ">= 18"
      },
      "funding": {
        "type": "opencollective",
        "url": "https://opencollective.com/express"
      }
    },
    "node_modules/fdir": {
      "version": "6.5.0",
      "resolved": "https://registry.npmjs.org/fdir/-/fdir-6.5.0.tgz",
      "integrity": "sha512-tIbYtZbucOs0BRGqPJkshJUYdL+SDH7dVM8gjy+ERp3WAUjLEFJE+02kanyHtwjWOnwrKYBiwAmM0p4kLJAnXg==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=12.0.0"
      },
      "peerDependencies": {
        "picomatch": "^3 || ^4"
      },
      "peerDependenciesMeta": {
        "picomatch": {
          "optional": true
        }
      }
    },
    "node_modules/finalhandler": {
      "version": "2.1.1",
      "resolved": "https://registry.npmjs.org/finalhandler/-/finalhandler-2.1.1.tgz",
      "integrity": "sha512-S8KoZgRZN+a5rNwqTxlZZePjT/4cnm0ROV70LedRHZ0p8u9fRID0hJUZQpkKLzro8LfmC8sx23bY6tVNxv8pQA==",
      "license": "MIT",
      "dependencies": {
        "debug": "^4.4.0",
        "encodeurl": "^2.0.0",
        "escape-html": "^1.0.3",
        "on-finished": "^2.4.1",
        "parseurl": "^1.3.3",
        "statuses": "^2.0.1"
      },
      "engines": {
        "node": ">= 18.0.0"
      },
      "funding": {
        "type": "opencollective",
        "url": "https://opencollective.com/express"
      }
    },
    "node_modules/forwarded": {
      "version": "0.2.0",
      "resolved": "https://registry.npmjs.org/forwarded/-/forwarded-0.2.0.tgz",
      "integrity": "sha512-buRG0fpBtRHSTCOASe6hD258tEubFoRLb4ZNA6NxMVHNw2gOcwHo9wyablzMzOA5z9xA9L1KNjk/Nt6MT9aYow==",
      "license": "MIT",
      "engines": {
        "node": ">= 0.6"
      }
    },
    "node_modules/fresh": {
      "version": "2.0.0",
      "resolved": "https://registry.npmjs.org/fresh/-/fresh-2.0.0.tgz",
      "integrity": "sha512-Rx/WycZ60HOaqLKAi6cHRKKI7zxWbJ31MhntmtwMoaTeF7XFH9hhBp8vITaMidfljRQ6eYWCKkaTK+ykVJHP2A==",
      "license": "MIT",
      "engines": {
        "node": ">= 0.8"
      }
    },
    "node_modules/fsevents": {
      "version": "2.3.3",
      "resolved": "https://registry.npmjs.org/fsevents/-/fsevents-2.3.3.tgz",
      "integrity": "sha512-5xoDfX+fL7faATnagmWPpbFtwh/R77WmMMqqHGS65C3vvB0YHrgF+B1YmZ3441tMj5n63k0212XNoJwzlhffQw==",
      "dev": true,
      "hasInstallScript": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "darwin"
      ],
      "engines": {
        "node": "^8.16.0 || ^10.6.0 || >=11.0.0"
      }
    },
    "node_modules/function-bind": {
      "version": "1.1.2",
      "resolved": "https://registry.npmjs.org/function-bind/-/function-bind-1.1.2.tgz",
      "integrity": "sha512-7XHNxH7qX9xG5mIwxkhumTox/MIRNcOgDrxWsMt2pAr23WHp6MrRlN7FBSFpCpr+oVO0F744iUgR82nJMfG2SA==",
      "license": "MIT",
      "funding": {
        "url": "https://github.com/sponsors/ljharb"
      }
    },
    "node_modules/generator-function": {
      "version": "2.0.1",
      "resolved": "https://registry.npmjs.org/generator-function/-/generator-function-2.0.1.tgz",
      "integrity": "sha512-SFdFmIJi+ybC0vjlHN0ZGVGHc3lgE0DxPAT0djjVg+kjOnSqclqmj0KQ7ykTOLP6YxoqOvuAODGdcHJn+43q3g==",
      "license": "MIT",
      "engines": {
        "node": ">= 0.4"
      }
    },
    "node_modules/get-intrinsic": {
      "version": "1.3.2",
      "resolved": "https://registry.npmjs.org/get-intrinsic/-/get-intrinsic-1.3.2.tgz",
      "integrity": "sha512-o5Gl5nl0wVPUgfrwuy7ALBD75jqN3BmAYUmd0+nn5OiRaJByHKuJJBh2VTqny43STuxj3UPsjXnXPzBklwpLYQ==",
      "license": "MIT",
      "dependencies": {
        "async-function": "^1.0.0",
        "async-generator-function": "^1.0.0",
        "call-bind-apply-helpers": "^1.0.2",
        "es-define-property": "^1.0.1",
        "es-errors": "^1.3.0",
        "es-object-atoms": "^1.1.2",
        "function-bind": "^1.1.2",
        "generator-function": "^2.0.1",
        "get-proto": "^1.0.1",
        "gopd": "^1.2.0",
        "has-symbols": "^1.1.0",
        "hasown": "^2.0.4",
        "math-intrinsics": "^1.1.0"
      },
      "engines": {
        "node": ">= 0.4"
      },
      "funding": {
        "url": "https://github.com/sponsors/ljharb"
      }
    },
    "node_modules/get-proto": {
      "version": "1.0.1",
      "resolved": "https://registry.npmjs.org/get-proto/-/get-proto-1.0.1.tgz",
      "integrity": "sha512-sTSfBjoXBp89JvIKIefqw7U2CCebsc74kiY6awiGogKtoSGbgjYE/G/+l9sF3MWFPNc9IcoOC4ODfKHfxFmp0g==",
      "license": "MIT",
      "dependencies": {
        "dunder-proto": "^1.0.1",
        "es-object-atoms": "^1.0.0"
      },
      "engines": {
        "node": ">= 0.4"
      }
    },
    "node_modules/gopd": {
      "version": "1.2.0",
      "resolved": "https://registry.npmjs.org/gopd/-/gopd-1.2.0.tgz",
      "integrity": "sha512-ZUKRh6/kUFoAiTAtTYPZJ3hw9wNxx+BIBOijnlG9PnrJsCcSjs1wyyD6vJpaYtgnzDrKYRSqf3OO6Rfa93xsRg==",
      "license": "MIT",
      "engines": {
        "node": ">= 0.4"
      },
      "funding": {
        "url": "https://github.com/sponsors/ljharb"
      }
    },
    "node_modules/has-symbols": {
      "version": "1.1.0",
      "resolved": "https://registry.npmjs.org/has-symbols/-/has-symbols-1.1.0.tgz",
      "integrity": "sha512-1cDNdwJ2Jaohmb3sg4OmKaMBwuC48sYni5HUw2DvsC8LjGTLK9h+eb1X6RyuOHe4hT0ULCW68iomhjUoKUqlPQ==",
      "license": "MIT",
      "engines": {
        "node": ">= 0.4"
      },
      "funding": {
        "url": "https://github.com/sponsors/ljharb"
      }
    },
    "node_modules/hasown": {
      "version": "2.0.4",
      "resolved": "https://registry.npmjs.org/hasown/-/hasown-2.0.4.tgz",
      "integrity": "sha512-T2UbfbBEF32wiepXIsMlTW9+dDYC6wMh/t/vYA4tuOMKqWz/n3vr1NFSxQiyP+zk2mXsoMA/i/7qV6LKut1t1A==",
      "license": "MIT",
      "dependencies": {
        "function-bind": "^1.1.2"
      },
      "engines": {
        "node": ">= 0.4"
      }
    },
    "node_modules/http-errors": {
      "version": "2.0.1",
      "resolved": "https://registry.npmjs.org/http-errors/-/http-errors-2.0.1.tgz",
      "integrity": "sha512-4FbRdAX+bSdmo4AUFuS0WNiPz8NgFt+r8ThgNWmlrjQjt1Q7ZR9+zTlce2859x4KSXrwIsaeTqDoKQmtP8pLmQ==",
      "license": "MIT",
      "dependencies": {
        "depd": "~2.0.0",
        "inherits": "~2.0.4",
        "setprototypeof": "~1.2.0",
        "statuses": "~2.0.2",
        "toidentifier": "~1.0.1"
      },
      "engines": {
        "node": ">= 0.8"
      },
      "funding": {
        "type": "opencollective",
        "url": "https://opencollective.com/express"
      }
    },
    "node_modules/iconv-lite": {
      "version": "0.7.4",
      "resolved": "https://registry.npmjs.org/iconv-lite/-/iconv-lite-0.7.4.tgz",
      "integrity": "sha512-JIWRI772uq3lLY2dGXobofJrNapseScFiTWtnDpC4PP+QnoFjP6AFx0xgTofV5NWnK8U3ZxapTj7HV6jOumurA==",
      "license": "MIT",
      "dependencies": {
        "safer-buffer": ">= 2.1.2 < 3.0.0"
      },
      "engines": {
        "node": ">=0.10.0"
      },
      "funding": {
        "type": "opencollective",
        "url": "https://opencollective.com/express"
      }
    },
    "node_modules/inherits": {
      "version": "2.0.4",
      "resolved": "https://registry.npmjs.org/inherits/-/inherits-2.0.4.tgz",
      "integrity": "sha512-k/vGaX4/Yla3WzyMCvTQOXYeIHvqOKtnqBduzTHpzpQZzAskKMhZ2K+EnBiSM9zGSoIFeMpXKxa4dYeZIQqewQ==",
      "license": "ISC"
    },
    "node_modules/ipaddr.js": {
      "version": "1.9.1",
      "resolved": "https://registry.npmjs.org/ipaddr.js/-/ipaddr.js-1.9.1.tgz",
      "integrity": "sha512-0KI/607xoxSToH7GjN1FfSbLoU0+btTicjsQSWQlh/hZykN8KpmMf7uYwPW3R+akZ6R/w18ZlXSHBYXiYUPO3g==",
      "license": "MIT",
      "engines": {
        "node": ">= 0.10"
      }
    },
    "node_modules/is-promise": {
      "version": "4.0.0",
      "resolved": "https://registry.npmjs.org/is-promise/-/is-promise-4.0.0.tgz",
      "integrity": "sha512-hvpoI6korhJMnej285dSg6nu1+e6uxs7zG3BYAm5byqDsgJNWwxzM6z6iZiAgQR4TJ30JmBTOwqZUw3WlyH3AQ==",
      "license": "MIT"
    },
    "node_modules/js-tokens": {
      "version": "4.0.0",
      "resolved": "https://registry.npmjs.org/js-tokens/-/js-tokens-4.0.0.tgz",
      "integrity": "sha512-RdJUflcE3cUzKiMqQgsCu06FPu9UdIJO0beYbPhHN4k6apgJtifcoCtT9bcxOpYBtpD2kCM6Sbzg4CausW/PKQ==",
      "license": "MIT"
    },
    "node_modules/lightningcss": {
      "version": "1.33.0",
      "resolved": "https://registry.npmjs.org/lightningcss/-/lightningcss-1.33.0.tgz",
      "integrity": "sha512-WkUDrojuJs0xkgGf2udWxa3yGBRxPtxUkB79i6aCZLRgc7PM8fZe9TosfPDcvEpQZbuFASnHYmRLBLUbmLOIIA==",
      "dev": true,
      "license": "MPL-2.0",
      "dependencies": {
        "detect-libc": "^2.0.3"
      },
      "engines": {
        "node": ">= 12.0.0"
      },
      "funding": {
        "type": "opencollective",
        "url": "https://opencollective.com/parcel"
      },
      "optionalDependencies": {
        "lightningcss-android-arm64": "1.33.0",
        "lightningcss-darwin-arm64": "1.33.0",
        "lightningcss-darwin-x64": "1.33.0",
        "lightningcss-freebsd-x64": "1.33.0",
        "lightningcss-linux-arm-gnueabihf": "1.33.0",
        "lightningcss-linux-arm64-gnu": "1.33.0",
        "lightningcss-linux-arm64-musl": "1.33.0",
        "lightningcss-linux-x64-gnu": "1.33.0",
        "lightningcss-linux-x64-musl": "1.33.0",
        "lightningcss-win32-arm64-msvc": "1.33.0",
        "lightningcss-win32-x64-msvc": "1.33.0"
      }
    },
    "node_modules/lightningcss-android-arm64": {
      "version": "1.33.0",
      "resolved": "https://registry.npmjs.org/lightningcss-android-arm64/-/lightningcss-android-arm64-1.33.0.tgz",
      "integrity": "sha512-gEpRTalKdosp4Bb8qWtc2iOgE5SeIHlpS1up9bFq2wAyYhl1UdTObYiHe98zEM9SQvSoqQZ1IQD0JNpg3Ml5pg==",
      "cpu": [
        "arm64"
      ],
      "dev": true,
      "license": "MPL-2.0",
      "optional": true,
      "os": [
        "android"
      ],
      "engines": {
        "node": ">= 12.0.0"
      },
      "funding": {
        "type": "opencollective",
        "url": "https://opencollective.com/parcel"
      }
    },
    "node_modules/lightningcss-darwin-arm64": {
      "version": "1.33.0",
      "resolved": "https://registry.npmjs.org/lightningcss-darwin-arm64/-/lightningcss-darwin-arm64-1.33.0.tgz",
      "integrity": "sha512-Sciaz8eenNTKn9b3t7+xr0ipTp9YxKQY4npwQ3mrRuL0BAVHBLyZxofhaKBAVtzmtRZ/zTyo0/to4B1uWG/Djg==",
      "cpu": [
        "arm64"
      ],
      "dev": true,
      "license": "MPL-2.0",
      "optional": true,
      "os": [
        "darwin"
      ],
      "engines": {
        "node": ">= 12.0.0"
      },
      "funding": {
        "type": "opencollective",
        "url": "https://opencollective.com/parcel"
      }
    },
    "node_modules/lightningcss-darwin-x64": {
      "version": "1.33.0",
      "resolved": "https://registry.npmjs.org/lightningcss-darwin-x64/-/lightningcss-darwin-x64-1.33.0.tgz",
      "integrity": "sha512-Z5UPAxzrjlWNNyGy6i65cJzzvgJ5D3T6wMvs+gWpY9d7qRhANrxqAp6LhxIgZhWEw18RfJTGcRxjuLIBr+m8XQ==",
      "cpu": [
        "x64"
      ],
      "dev": true,
      "license": "MPL-2.0",
      "optional": true,
      "os": [
        "darwin"
      ],
      "engines": {
        "node": ">= 12.0.0"
      },
      "funding": {
        "type": "opencollective",
        "url": "https://opencollective.com/parcel"
      }
    },
    "node_modules/lightningcss-freebsd-x64": {
      "version": "1.33.0",
      "resolved": "https://registry.npmjs.org/lightningcss-freebsd-x64/-/lightningcss-freebsd-x64-1.33.0.tgz",
      "integrity": "sha512-QQM/Ti/hQajJwCY+RiWuCZ9sdtI/XQk7nDK5vC8kkdwixezOlDgvDx7+RT+QjK6FcFT4MpsuoBnHIo/O3StRRg==",
      "cpu": [
        "x64"
      ],
      "dev": true,
      "license": "MPL-2.0",
      "optional": true,
      "os": [
        "freebsd"
      ],
      "engines": {
        "node": ">= 12.0.0"
      },
      "funding": {
        "type": "opencollective",
        "url": "https://opencollective.com/parcel"
      }
    },
    "node_modules/lightningcss-linux-arm-gnueabihf": {
      "version": "1.33.0",
      "resolved": "https://registry.npmjs.org/lightningcss-linux-arm-gnueabihf/-/lightningcss-linux-arm-gnueabihf-1.33.0.tgz",
      "integrity": "sha512-N7FVBe6iS24MlM6R/4RBTxGhQheZGs7tiQ9U32UtF75NzP5Q7xWPRqLBCKxlRQRk3rY1jCIPLzx7WzOhuUIRLQ==",
      "cpu": [
        "arm"
      ],
      "dev": true,
      "license": "MPL-2.0",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": ">= 12.0.0"
      },
      "funding": {
        "type": "opencollective",
        "url": "https://opencollective.com/parcel"
      }
    },
    "node_modules/lightningcss-linux-arm64-gnu": {
      "version": "1.33.0",
      "resolved": "https://registry.npmjs.org/lightningcss-linux-arm64-gnu/-/lightningcss-linux-arm64-gnu-1.33.0.tgz",
      "integrity": "sha512-j2v/itmy4HlNxlc6voKXYgBqNi0Ng2LShg4z7GufpEgs05P+2suBVyi9I6YHq5uoVFx9ETin3eCEhLVyXGQnKg==",
      "cpu": [
        "arm64"
      ],
      "dev": true,
      "license": "MPL-2.0",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": ">= 12.0.0"
      },
      "funding": {
        "type": "opencollective",
        "url": "https://opencollective.com/parcel"
      }
    },
    "node_modules/lightningcss-linux-arm64-musl": {
      "version": "1.33.0",
      "resolved": "https://registry.npmjs.org/lightningcss-linux-arm64-musl/-/lightningcss-linux-arm64-musl-1.33.0.tgz",
      "integrity": "sha512-yiO5ROMuYQgXbC60yjZU5CYSFZGKXL0HFATXt9mHJn1+zW55oCtMI9NfcVhYLMFDL7gV7oBPon/EmMMGg2OvtQ==",
      "cpu": [
        "arm64"
      ],
      "dev": true,
      "license": "MPL-2.0",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": ">= 12.0.0"
      },
      "funding": {
        "type": "opencollective",
        "url": "https://opencollective.com/parcel"
      }
    },
    "node_modules/lightningcss-linux-x64-gnu": {
      "version": "1.33.0",
      "resolved": "https://registry.npmjs.org/lightningcss-linux-x64-gnu/-/lightningcss-linux-x64-gnu-1.33.0.tgz",
      "integrity": "sha512-ar+Ju7LmcN0Jo4FpL4hpFybwNG9/3A/Br5KW2n2jyODg3MEZXaDYADdemoNS+BDNfMgKvylJLj4S5tyRActuAg==",
      "cpu": [
        "x64"
      ],
      "dev": true,
      "license": "MPL-2.0",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": ">= 12.0.0"
      },
      "funding": {
        "type": "opencollective",
        "url": "https://opencollective.com/parcel"
      }
    },
    "node_modules/lightningcss-linux-x64-musl": {
      "version": "1.33.0",
      "resolved": "https://registry.npmjs.org/lightningcss-linux-x64-musl/-/lightningcss-linux-x64-musl-1.33.0.tgz",
      "integrity": "sha512-RYiYbkokw0trfKqqzfF55lginwEPrD3OJDfTuJzFs1MK6iFnDenaz1fqLLtX4ITG3OktJQXOeTaw1awrBAlZPw==",
      "cpu": [
        "x64"
      ],
      "dev": true,
      "license": "MPL-2.0",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": ">= 12.0.0"
      },
      "funding": {
        "type": "opencollective",
        "url": "https://opencollective.com/parcel"
      }
    },
    "node_modules/lightningcss-win32-arm64-msvc": {
      "version": "1.33.0",
      "resolved": "https://registry.npmjs.org/lightningcss-win32-arm64-msvc/-/lightningcss-win32-arm64-msvc-1.33.0.tgz",
      "integrity": "sha512-1K+MPfLSFVpphzpdbfkhlWk6wBrTObBzS2T6db10PNOZgR9GoVsAWzwNyuhUYYbTp23j+4RrncfujZ4uAzXvwA==",
      "cpu": [
        "arm64"
      ],
      "dev": true,
      "license": "MPL-2.0",
      "optional": true,
      "os": [
        "win32"
      ],
      "engines": {
        "node": ">= 12.0.0"
      },
      "funding": {
        "type": "opencollective",
        "url": "https://opencollective.com/parcel"
      }
    },
    "node_modules/lightningcss-win32-x64-msvc": {
      "version": "1.33.0",
      "resolved": "https://registry.npmjs.org/lightningcss-win32-x64-msvc/-/lightningcss-win32-x64-msvc-1.33.0.tgz",
      "integrity": "sha512-OlEICDx/Xl0FqSp4bry8zFnCvGpig3Gl4gCquvYwHuqJKEC1+n9NgDniFvqHGmMv1ZkqDJrDqKKSykTDX+ehuA==",
      "cpu": [
        "x64"
      ],
      "dev": true,
      "license": "MPL-2.0",
      "optional": true,
      "os": [
        "win32"
      ],
      "engines": {
        "node": ">= 12.0.0"
      },
      "funding": {
        "type": "opencollective",
        "url": "https://opencollective.com/parcel"
      }
    },
    "node_modules/loose-envify": {
      "version": "1.4.0",
      "resolved": "https://registry.npmjs.org/loose-envify/-/loose-envify-1.4.0.tgz",
      "integrity": "sha512-lyuxPGr/Wfhrlem2CL/UcnUc1zcqKAImBDzukY7Y5F/yQiNdko6+fRLevlw1HgMySw7f611UIY408EtxRSoK3Q==",
      "license": "MIT",
      "dependencies": {
        "js-tokens": "^3.0.0 || ^4.0.0"
      },
      "bin": {
        "loose-envify": "cli.js"
      }
    },
    "node_modules/math-intrinsics": {
      "version": "1.1.0",
      "resolved": "https://registry.npmjs.org/math-intrinsics/-/math-intrinsics-1.1.0.tgz",
      "integrity": "sha512-/IXtbwEk5HTPyEwyKX6hGkYXxM9nbj64B+ilVJnC/R6B0pH5G4V3b0pVbL7DBj4tkhBAppbQUlf6F6Xl9LHu1g==",
      "license": "MIT",
      "engines": {
        "node": ">= 0.4"
      }
    },
    "node_modules/media-typer": {
      "version": "1.1.1",
      "resolved": "https://registry.npmjs.org/media-typer/-/media-typer-1.1.1.tgz",
      "integrity": "sha512-yz3xRaG20c6/BOzvYoDaGtPmGscs7YivItZEEqe6GbwNfHuxu9YNmvnEkMzKldAGY4/80pRcQRZSEnhquk9XuQ==",
      "license": "MIT",
      "engines": {
        "node": ">= 0.8"
      },
      "funding": {
        "type": "opencollective",
        "url": "https://opencollective.com/express"
      }
    },
    "node_modules/merge-descriptors": {
      "version": "2.0.0",
      "resolved": "https://registry.npmjs.org/merge-descriptors/-/merge-descriptors-2.0.0.tgz",
      "integrity": "sha512-Snk314V5ayFLhp3fkUREub6WtjBfPdCPY1Ln8/8munuLuiYhsABgBVWsozAG+MWMbVEvcdcpbi9R7ww22l9Q3g==",
      "license": "MIT",
      "engines": {
        "node": ">=18"
      },
      "funding": {
        "url": "https://github.com/sponsors/sindresorhus"
      }
    },
    "node_modules/mime-db": {
      "version": "1.54.0",
      "resolved": "https://registry.npmjs.org/mime-db/-/mime-db-1.54.0.tgz",
      "integrity": "sha512-aU5EJuIN2WDemCcAp2vFBfp/m4EAhWJnUNSSw0ixs7/kXbd6Pg64EmwJkNdFhB8aWt1sH2CTXrLxo/iAGV3oPQ==",
      "license": "MIT",
      "engines": {
        "node": ">= 0.6"
      }
    },
    "node_modules/mime-types": {
      "version": "3.0.2",
      "resolved": "https://registry.npmjs.org/mime-types/-/mime-types-3.0.2.tgz",
      "integrity": "sha512-Lbgzdk0h4juoQ9fCKXW4by0UJqj+nOOrI9MJ1sSj4nI8aI2eo1qmvQEie4VD1glsS250n15LsWsYtCugiStS5A==",
      "license": "MIT",
      "dependencies": {
        "mime-db": "^1.54.0"
      },
      "engines": {
        "node": ">=18"
      },
      "funding": {
        "type": "opencollective",
        "url": "https://opencollective.com/express"
      }
    },
    "node_modules/ms": {
      "version": "2.1.3",
      "resolved": "https://registry.npmjs.org/ms/-/ms-2.1.3.tgz",
      "integrity": "sha512-6FlzubTLZG3J2a/NVCAleEhjzq5oxgHyaCU9yYXvcLsvoVaHJq/s5xXI6/XXP6tz7R9xAOtHnSO/tXtF3WRTlA==",
      "license": "MIT"
    },
    "node_modules/nanoid": {
      "version": "3.3.20",
      "resolved": "https://registry.npmjs.org/nanoid/-/nanoid-3.3.20.tgz",
      "integrity": "sha512-uKdg2G3GNCKQn9byYOpxbGqrT2fGO5KRt5J/8b3pok8rT6qxGWF6hxMyJiEYtAf+FVyYuD9hRaDqX5uPFYJ4ZQ==",
      "dev": true,
      "funding": [
        {
          "type": "github",
          "url": "https://github.com/sponsors/ai"
        }
      ],
      "license": "MIT",
      "bin": {
        "nanoid": "bin/nanoid.cjs"
      },
      "engines": {
        "node": "^10 || ^12 || ^13.7 || ^14 || >=15.0.1"
      }
    },
    "node_modules/napi-windows-process-start-time": {
      "version": "0.1.0",
      "resolved": "https://registry.npmjs.org/napi-windows-process-start-time/-/napi-windows-process-start-time-0.1.0.tgz",
      "integrity": "sha512-zHxhzKsIFu3elch3eFw69WEUGc79DFhbc3nD/WEOzWL/pFFLZRW13EHnuO0c+0YjncE5uCaS9ICHxOBXkb6vPw==",
      "cpu": [
        "x64",
        "arm64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "win32"
      ],
      "engines": {
        "node": ">=20"
      }
    },
    "node_modules/negotiator": {
      "version": "1.1.0",
      "resolved": "https://registry.npmjs.org/negotiator/-/negotiator-1.1.0.tgz",
      "integrity": "sha512-NMPBRMJgiQHjbd8phG3Vebdx4kZ1H121rbl5IkMqeOsahptB9BKo/d7oJ3zTXqTgagn2bWlNSXkh0QUGM31RYg==",
      "license": "MIT",
      "dependencies": {
        "content-type": "^2.1.0"
      },
      "engines": {
        "node": ">=18"
      },
      "funding": {
        "type": "opencollective",
        "url": "https://opencollective.com/express"
      }
    },
    "node_modules/object-inspect": {
      "version": "1.14.0",
      "resolved": "https://registry.npmjs.org/object-inspect/-/object-inspect-1.14.0.tgz",
      "integrity": "sha512-IVgHNlp/jwQX271+Xzoq9LZNTWXxZK+cEOrGBOBxXNbn7fapnZ+Ts6TVMgNOuAezwG2wdtnMX97tTPK6VEnuOQ==",
      "license": "MIT",
      "engines": {
        "node": ">= 0.4"
      },
      "funding": {
        "url": "https://github.com/sponsors/ljharb"
      }
    },
    "node_modules/on-finished": {
      "version": "2.4.2",
      "resolved": "https://registry.npmjs.org/on-finished/-/on-finished-2.4.2.tgz",
      "integrity": "sha512-ATWUv387i+nLD49EiDoOft5scf32Vsdz3ktrQJG9bi7jRFmaXTssvyvj1EmeKVVgvesbqUtvQQvaS2TpTukAZQ==",
      "license": "MIT",
      "dependencies": {
        "ee-first": "1.1.1"
      },
      "engines": {
        "node": ">= 0.8"
      },
      "funding": {
        "type": "opencollective",
        "url": "https://opencollective.com/express"
      }
    },
    "node_modules/once": {
      "version": "1.4.0",
      "resolved": "https://registry.npmjs.org/once/-/once-1.4.0.tgz",
      "integrity": "sha512-lNaJgI+2Q5URQBkccEKHTQOPaXdUxnZZElQTZY0MFUAuaEqe1E+Nyvgdz/aIyNi6Z9MzO5dv1H8n58/GELp3+w==",
      "license": "ISC",
      "dependencies": {
        "wrappy": "1"
      }
    },
    "node_modules/parseurl": {
      "version": "1.3.3",
      "resolved": "https://registry.npmjs.org/parseurl/-/parseurl-1.3.3.tgz",
      "integrity": "sha512-CiyeOxFT/JZyN5m0z9PfXw4SCBJ6Sygz1Dpl0wqjlhDEGGBP1GnsUVEL0p63hoG1fcj3fHynXi9NYO4nWOL+qQ==",
      "license": "MIT",
      "engines": {
        "node": ">= 0.8"
      }
    },
    "node_modules/path-to-regexp": {
      "version": "8.4.2",
      "resolved": "https://registry.npmjs.org/path-to-regexp/-/path-to-regexp-8.4.2.tgz",
      "integrity": "sha512-qRcuIdP69NPm4qbACK+aDogI5CBDMi1jKe0ry5rSQJz8JVLsC7jV8XpiJjGRLLol3N+R5ihGYcrPLTno6pAdBA==",
      "license": "MIT",
      "funding": {
        "type": "opencollective",
        "url": "https://opencollective.com/express"
      }
    },
    "node_modules/picocolors": {
      "version": "1.1.1",
      "resolved": "https://registry.npmjs.org/picocolors/-/picocolors-1.1.1.tgz",
      "integrity": "sha512-xceH2snhtb5M9liqDsmEw56le376mTZkEX/jEb/RxNFyegNul7eNslCXP9FDj/Lcu0X8KEyMceP2ntpaHrDEVA==",
      "dev": true,
      "license": "ISC"
    },
    "node_modules/picomatch": {
      "version": "4.0.7",
      "resolved": "https://registry.npmjs.org/picomatch/-/picomatch-4.0.7.tgz",
      "integrity": "sha512-qcJu88Q2IWqJsDD529JKMdwGm/dvInW4HvQnRwiH9JtihJvzGOscDtHE3x1pBKeUOTysQ8kVmLnJ2kJu7yhcGA==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=12"
      },
      "funding": {
        "url": "https://github.com/sponsors/jonschlinkert"
      }
    },
    "node_modules/postcss": {
      "version": "8.5.35",
      "resolved": "https://registry.npmjs.org/postcss/-/postcss-8.5.35.tgz",
      "integrity": "sha512-BcO2AITrmcLMT9E6ePMePF2b8zIO3bDQrwcojnCZFncJ0V5cdITS09TOST7mj1wm/lCCMPmwkYUX3kY5zdLifA==",
      "dev": true,
      "funding": [
        {
          "type": "opencollective",
          "url": "https://opencollective.com/postcss/"
        },
        {
          "type": "tidelift",
          "url": "https://tidelift.com/funding/github/npm/postcss"
        },
        {
          "type": "github",
          "url": "https://github.com/sponsors/ai"
        }
      ],
      "license": "MIT",
      "dependencies": {
        "nanoid": "^3.3.20",
        "picocolors": "^1.1.1",
        "source-map-js": "^1.3.0"
      },
      "engines": {
        "node": "^10 || ^12 || >=14"
      }
    },
    "node_modules/proxy-addr": {
      "version": "2.0.8",
      "resolved": "https://registry.npmjs.org/proxy-addr/-/proxy-addr-2.0.8.tgz",
      "integrity": "sha512-5nnx0yGyVUcY6t9RnWcARWtwT9F1D8O9rt08htPvnd49W1IgZtmLkhu9WfMzQj1cFxjHIO6connUNVW5k7AVyQ==",
      "license": "MIT",
      "dependencies": {
        "forwarded": "0.2.0",
        "ipaddr.js": "1.9.1"
      },
      "engines": {
        "node": ">= 0.10"
      },
      "funding": {
        "type": "opencollective",
        "url": "https://opencollective.com/express"
      }
    },
    "node_modules/qs": {
      "version": "6.17.2",
      "resolved": "https://registry.npmjs.org/qs/-/qs-6.17.2.tgz",
      "integrity": "sha512-bvpC1/FAyCs9N4zOou5SfKHfyzEnDadNuspMmBKFU7enxU6Mx2DMtDhXavBs2G3SC1SpyDhJkOk5InIIMMEksw==",
      "license": "BSD-3-Clause",
      "dependencies": {
        "es-define-property": "^1.0.1",
        "side-channel": "^1.1.1"
      },
      "engines": {
        "node": ">=0.6"
      },
      "funding": {
        "url": "https://github.com/sponsors/ljharb"
      }
    },
    "node_modules/range-parser": {
      "version": "1.3.0",
      "resolved": "https://registry.npmjs.org/range-parser/-/range-parser-1.3.0.tgz",
      "integrity": "sha512-hek2mFQpPuI4E1BBKrSto+BU3e3x4xuarsbiwr3+lf7p44juvFMV0XFWQAP3xUyqXA4RrXLIoaSUGbSt056ZMw==",
      "license": "MIT",
      "engines": {
        "node": ">= 0.6"
      },
      "funding": {
        "type": "opencollective",
        "url": "https://opencollective.com/express"
      }
    },
    "node_modules/raw-body": {
      "version": "3.0.2",
      "resolved": "https://registry.npmjs.org/raw-body/-/raw-body-3.0.2.tgz",
      "integrity": "sha512-K5zQjDllxWkf7Z5xJdV0/B0WTNqx6vxG70zJE4N0kBs4LovmEYWJzQGxC9bS9RAKu3bgM40lrd5zoLJ12MQ5BA==",
      "license": "MIT",
      "dependencies": {
        "bytes": "~3.1.2",
        "http-errors": "~2.0.1",
        "iconv-lite": "~0.7.0",
        "unpipe": "~1.0.0"
      },
      "engines": {
        "node": ">= 0.10"
      }
    },
    "node_modules/react": {
      "version": "18.3.1",
      "resolved": "https://registry.npmjs.org/react/-/react-18.3.1.tgz",
      "integrity": "sha512-wS+hAgJShR0KhEvPJArfuPVN1+Hz1t0Y6n5jLrGQbkb4urgPE/0Rve+1kMB1v/oWgHgm4WIcV+i7F2pTVj+2iQ==",
      "license": "MIT",
      "dependencies": {
        "loose-envify": "^1.1.0"
      },
      "engines": {
        "node": ">=0.10.0"
      }
    },
    "node_modules/react-dom": {
      "version": "18.3.1",
      "resolved": "https://registry.npmjs.org/react-dom/-/react-dom-18.3.1.tgz",
      "integrity": "sha512-5m4nQKp+rZRb09LNH59GM4BxTh9251/ylbKIbpe7TpGxfJ+9kv6BLkLBXIjjspbgbnIBNqlI23tRnTWT0snUIw==",
      "license": "MIT",
      "dependencies": {
        "loose-envify": "^1.1.0",
        "scheduler": "^0.23.2"
      },
      "peerDependencies": {
        "react": "^18.3.1"
      }
    },
    "node_modules/rolldown": {
      "version": "1.6.0",
      "resolved": "https://registry.npmjs.org/rolldown/-/rolldown-1.6.0.tgz",
      "integrity": "sha512-H0C5vEUKNnSf+RE2ZAx4VHMOX8taWVXwTaQTXVvluKxJyew/IBeyK+WzAIobk4CkV7RGkxb43SVnggpsk4O3MQ==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@oxc-project/types": "=0.164.0",
        "@rolldown/pluginutils": "^1.0.0"
      },
      "bin": {
        "rolldown": "bin/cli.mjs"
      },
      "engines": {
        "node": "^20.19.0 || >=22.12.0"
      },
      "optionalDependencies": {
        "@rolldown/binding-android-arm-eabi": "1.6.0",
        "@rolldown/binding-android-arm64": "1.6.0",
        "@rolldown/binding-darwin-arm64": "1.6.0",
        "@rolldown/binding-darwin-x64": "1.6.0",
        "@rolldown/binding-freebsd-x64": "1.6.0",
        "@rolldown/binding-linux-arm-gnueabihf": "1.6.0",
        "@rolldown/binding-linux-arm64-gnu": "1.6.0",
        "@rolldown/binding-linux-arm64-musl": "1.6.0",
        "@rolldown/binding-linux-ppc64-gnu": "1.6.0",
        "@rolldown/binding-linux-s390x-gnu": "1.6.0",
        "@rolldown/binding-linux-x64-gnu": "1.6.0",
        "@rolldown/binding-linux-x64-musl": "1.6.0",
        "@rolldown/binding-openharmony-arm64": "1.6.0",
        "@rolldown/binding-wasm32-wasi": "1.6.0",
        "@rolldown/binding-win32-arm64-msvc": "1.6.0",
        "@rolldown/binding-win32-x64-msvc": "1.6.0"
      }
    },
    "node_modules/router": {
      "version": "2.3.0",
      "resolved": "https://registry.npmjs.org/router/-/router-2.3.0.tgz",
      "integrity": "sha512-bpowRfGjEPe8t9R6fJIzhwmyCGAXwKvxBUsgJm+bJukwdcWmUXbMo7p22w7aYmQBPQTUMNqMV39YX0kMou3z8w==",
      "license": "MIT",
      "dependencies": {
        "debug": "^4.4.0",
        "depd": "^2.0.0",
        "is-promise": "^4.0.0",
        "parseurl": "^1.3.3",
        "path-to-regexp": "^8.0.0"
      },
      "engines": {
        "node": ">= 18"
      },
      "funding": {
        "type": "opencollective",
        "url": "https://opencollective.com/express"
      }
    },
    "node_modules/safer-buffer": {
      "version": "2.1.2",
      "resolved": "https://registry.npmjs.org/safer-buffer/-/safer-buffer-2.1.2.tgz",
      "integrity": "sha512-YZo3K82SD7Riyi0E1EQPojLz7kpepnSQI9IyPbHHg1XXXevb5dJI7tpyN2ADxGcQbHG7vcyRHk0cbwqcQriUtg==",
      "license": "MIT"
    },
    "node_modules/scheduler": {
      "version": "0.23.2",
      "resolved": "https://registry.npmjs.org/scheduler/-/scheduler-0.23.2.tgz",
      "integrity": "sha512-UOShsPwz7NrMUqhR6t0hWjFduvOzbtv7toDH1/hIrfRNIDBnnBWd0CwJTGvTpngVlmwGCdP9/Zl/tVrDqcuYzQ==",
      "license": "MIT",
      "dependencies": {
        "loose-envify": "^1.1.0"
      }
    },
    "node_modules/send": {
      "version": "1.2.1",
      "resolved": "https://registry.npmjs.org/send/-/send-1.2.1.tgz",
      "integrity": "sha512-1gnZf7DFcoIcajTjTwjwuDjzuz4PPcY2StKPlsGAQ1+YH20IRVrBaXSWmdjowTJ6u8Rc01PoYOGHXfP1mYcZNQ==",
      "license": "MIT",
      "dependencies": {
        "debug": "^4.4.3",
        "encodeurl": "^2.0.0",
        "escape-html": "^1.0.3",
        "etag": "^1.8.1",
        "fresh": "^2.0.0",
        "http-errors": "^2.0.1",
        "mime-types": "^3.0.2",
        "ms": "^2.1.3",
        "on-finished": "^2.4.1",
        "range-parser": "^1.2.1",
        "statuses": "^2.0.2"
      },
      "engines": {
        "node": ">= 18"
      },
      "funding": {
        "type": "opencollective",
        "url": "https://opencollective.com/express"
      }
    },
    "node_modules/serve-static": {
      "version": "2.2.1",
      "resolved": "https://registry.npmjs.org/serve-static/-/serve-static-2.2.1.tgz",
      "integrity": "sha512-xRXBn0pPqQTVQiC8wyQrKs2MOlX24zQ0POGaj0kultvoOCstBQM5yvOhAVSUwOMjQtTvsPWoNCHfPGwaaQJhTw==",
      "license": "MIT",
      "dependencies": {
        "encodeurl": "^2.0.0",
        "escape-html": "^1.0.3",
        "parseurl": "^1.3.3",
        "send": "^1.2.0"
      },
      "engines": {
        "node": ">= 18"
      },
      "funding": {
        "type": "opencollective",
        "url": "https://opencollective.com/express"
      }
    },
    "node_modules/setprototypeof": {
      "version": "1.2.0",
      "resolved": "https://registry.npmjs.org/setprototypeof/-/setprototypeof-1.2.0.tgz",
      "integrity": "sha512-E5LDX7Wrp85Kil5bhZv46j8jOeboKq5JMmYM3gVGdGH8xFpPWXUMsNrlODCrkoxMEeNi/XZIwuRvY4XNwYMJpw==",
      "license": "ISC"
    },
    "node_modules/side-channel": {
      "version": "1.1.1",
      "resolved": "https://registry.npmjs.org/side-channel/-/side-channel-1.1.1.tgz",
      "integrity": "sha512-6x6dK6zJdpTzF4sQeNYxwtvBzf6Eg4GtlesS94HOvTudUeyK2WXAaIfmDgsyslYrRBeFIlsi54AYsFGUuhmvrQ==",
      "license": "MIT",
      "dependencies": {
        "es-errors": "^1.3.0",
        "object-inspect": "^1.13.4",
        "side-channel-list": "^1.0.1",
        "side-channel-map": "^1.0.1",
        "side-channel-weakmap": "^1.0.2"
      },
      "engines": {
        "node": ">= 0.4"
      },
      "funding": {
        "url": "https://github.com/sponsors/ljharb"
      }
    },
    "node_modules/side-channel-list": {
      "version": "1.0.1",
      "resolved": "https://registry.npmjs.org/side-channel-list/-/side-channel-list-1.0.1.tgz",
      "integrity": "sha512-mjn/0bi/oUURjc5Xl7IaWi/OJJJumuoJFQJfDDyO46+hBWsfaVM65TBHq2eoZBhzl9EchxOijpkbRC8SVBQU0w==",
      "license": "MIT",
      "dependencies": {
        "es-errors": "^1.3.0",
        "object-inspect": "^1.13.4"
      },
      "engines": {
        "node": ">= 0.4"
      },
      "funding": {
        "url": "https://github.com/sponsors/ljharb"
      }
    },
    "node_modules/side-channel-map": {
      "version": "1.0.1",
      "resolved": "https://registry.npmjs.org/side-channel-map/-/side-channel-map-1.0.1.tgz",
      "integrity": "sha512-VCjCNfgMsby3tTdo02nbjtM/ewra6jPHmpThenkTYh8pG9ucZ/1P8So4u4FGBek/BjpOVsDCMoLA/iuBKIFXRA==",
      "license": "MIT",
      "dependencies": {
        "call-bound": "^1.0.2",
        "es-errors": "^1.3.0",
        "get-intrinsic": "^1.2.5",
        "object-inspect": "^1.13.3"
      },
      "engines": {
        "node": ">= 0.4"
      },
      "funding": {
        "url": "https://github.com/sponsors/ljharb"
      }
    },
    "node_modules/side-channel-weakmap": {
      "version": "1.0.2",
      "resolved": "https://registry.npmjs.org/side-channel-weakmap/-/side-channel-weakmap-1.0.2.tgz",
      "integrity": "sha512-WPS/HvHQTYnHisLo9McqBHOJk2FkHO/tlpvldyrnem4aeQp4hai3gythswg6p01oSoTl58rcpiFAjF2br2Ak2A==",
      "license": "MIT",
      "dependencies": {
        "call-bound": "^1.0.2",
        "es-errors": "^1.3.0",
        "get-intrinsic": "^1.2.5",
        "object-inspect": "^1.13.3",
        "side-channel-map": "^1.0.1"
      },
      "engines": {
        "node": ">= 0.4"
      },
      "funding": {
        "url": "https://github.com/sponsors/ljharb"
      }
    },
    "node_modules/source-map-js": {
      "version": "1.3.0",
      "resolved": "https://registry.npmjs.org/source-map-js/-/source-map-js-1.3.0.tgz",
      "integrity": "sha512-pdUVfIWcK0kCgK831ibqkZDcL7I9zljjOu0TQFnA+fiQ6y1CYqYB7RkTOHHO45FGMg5P/Mvk/+4ToQ7gAYAL5Q==",
      "dev": true,
      "license": "BSD-3-Clause",
      "engines": {
        "node": ">=6.0.0"
      }
    },
    "node_modules/statuses": {
      "version": "2.0.2",
      "resolved": "https://registry.npmjs.org/statuses/-/statuses-2.0.2.tgz",
      "integrity": "sha512-DvEy55V3DB7uknRo+4iOGT5fP1slR8wQohVdknigZPMpMstaKJQWhwiYBACJE3Ul2pTnATihhBYnRhZQHGBiRw==",
      "license": "MIT",
      "engines": {
        "node": ">= 0.8"
      }
    },
    "node_modules/tinyglobby": {
      "version": "0.2.17",
      "resolved": "https://registry.npmjs.org/tinyglobby/-/tinyglobby-0.2.17.tgz",
      "integrity": "sha512-wXR/dYpcqKmfWpEdZjiKJOwCNFndD0DMnrW/cYjVGttEkBfVgcLFHoNrlj47mjOVic9yyNu65alsgF4NQyTa2g==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "fdir": "^6.5.0",
        "picomatch": "^4.0.4"
      },
      "engines": {
        "node": ">=12.0.0"
      },
      "funding": {
        "url": "https://github.com/sponsors/SuperchupuDev"
      }
    },
    "node_modules/toidentifier": {
      "version": "1.0.1",
      "resolved": "https://registry.npmjs.org/toidentifier/-/toidentifier-1.0.1.tgz",
      "integrity": "sha512-o5sSPKEkg/DIQNmH43V0/uerLrpzVedkUh8tGNvaeXpfpuwjKenlSox/2O/BTlZUtEe+JG7s5YhEz608PlAHRA==",
      "license": "MIT",
      "engines": {
        "node": ">=0.6"
      }
    },
    "node_modules/type-is": {
      "version": "2.1.0",
      "resolved": "https://registry.npmjs.org/type-is/-/type-is-2.1.0.tgz",
      "integrity": "sha512-faYHw0anBbc/kWF3zFTEnxSFOAGUX9GFbOBthvDdLsIlEoWOFOtS0zgCiQYwIskL9iGXZL3kAXD8OoZ4GmMATA==",
      "license": "MIT",
      "dependencies": {
        "content-type": "^2.0.0",
        "media-typer": "^1.1.0",
        "mime-types": "^3.0.0"
      },
      "engines": {
        "node": ">= 18"
      },
      "funding": {
        "type": "opencollective",
        "url": "https://opencollective.com/express"
      }
    },
    "node_modules/unpipe": {
      "version": "1.0.0",
      "resolved": "https://registry.npmjs.org/unpipe/-/unpipe-1.0.0.tgz",
      "integrity": "sha512-pjy2bYhSsufwWlKwPc+l3cN7+wuJlK6uz0YdJEOlQDbl6jo/YlPi4mb8agUkVC8BF7V8NuzeyPNqRksA3hztKQ==",
      "license": "MIT",
      "engines": {
        "node": ">= 0.8"
      }
    },
    "node_modules/vary": {
      "version": "1.1.2",
      "resolved": "https://registry.npmjs.org/vary/-/vary-1.1.2.tgz",
      "integrity": "sha512-BNGbWLfd0eUPabhkXUVm0j8uuvREyTh5ovRa/dyow/BqAbZJyC+5fU+IzQOzmAKzYqYRAISoRhdQr3eIZ/PXqg==",
      "license": "MIT",
      "engines": {
        "node": ">= 0.8"
      }
    },
    "node_modules/vite": {
      "version": "8.4.6",
      "resolved": "https://registry.npmjs.org/vite/-/vite-8.4.6.tgz",
      "integrity": "sha512-b1z0zEJbkB03Zew5iB1JBhEDjfukt/W8pSMyfe+nkXt6H5Etws8QMNrupnu2+sbvy8zwHmW7He47DrYXSgpdAw==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "lightningcss": "^1.33.0",
        "picomatch": "^4.0.7",
        "postcss": "^8.5.35",
        "rolldown": "~1.6.0",
        "tinyglobby": "^0.2.17"
      },
      "bin": {
        "vite": "bin/vite.js"
      },
      "engines": {
        "node": "^20.19.0 || >=22.12.0"
      },
      "funding": {
        "url": "https://github.com/vitejs/vite?sponsor=1"
      },
      "optionalDependencies": {
        "fsevents": "~2.3.3",
        "napi-windows-process-start-time": "^0.1.0"
      },
      "peerDependencies": {
        "@types/node": "^20.19.0 || >=22.12.0",
        "@vitejs/devtools": "^0.7.1 || ^0.8.0 || ^0.9.0",
        "esbuild": "^0.27.0 || ^0.28.0",
        "jiti": ">=1.21.0",
        "less": "^4.0.0",
        "sass": "^1.70.0",
        "sass-embedded": "^1.70.0",
        "stylus": ">=0.54.8",
        "sugarss": "^5.0.0",
        "terser": "^5.16.0",
        "tsx": "^4.8.1",
        "yaml": "^2.4.2"
      },
      "peerDependenciesMeta": {
        "@types/node": {
          "optional": true
        },
        "@vitejs/devtools": {
          "optional": true
        },
        "esbuild": {
          "optional": true
        },
        "jiti": {
          "optional": true
        },
        "less": {
          "optional": true
        },
        "sass": {
          "optional": true
        },
        "sass-embedded": {
          "optional": true
        },
        "stylus": {
          "optional": true
        },
        "sugarss": {
          "optional": true
        },
        "terser": {
          "optional": true
        },
        "tsx": {
          "optional": true
        },
        "yaml": {
          "optional": true
        }
      }
    },
    "node_modules/wrappy": {
      "version": "1.0.2",
      "resolved": "https://registry.npmjs.org/wrappy/-/wrappy-1.0.2.tgz",
      "integrity": "sha512-l4Sp/DRseor9wL6EvV2+TuQn63dMkPjZ/sp9XkghTEbV9KlPS1xUsZ3u7/IQO4wxtcFB4bgpQPRcR3QCvezPcQ==",
      "license": "ISC"
    }
  }
}
````

### `vite.config.js`

````javascript
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: { host: '0.0.0.0', port: 5173, allowedHosts: true },
  preview: { host: '0.0.0.0', port: 4173, allowedHosts: true },
});
````

### `server.js`

````javascript
import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer as createViteServer } from 'vite';
import { aiModels } from './src/data.js';

const dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const isProduction = process.env.NODE_ENV === 'production';
const port = Number(process.env.PORT) || (isProduction ? 8080 : 5173);
const apiKey = process.env.A2AGENT_API_KEY || '';
// Optional server-side override is useful for local integration tests/proxies.
const a2AgentBaseUrl = (process.env.A2AGENT_BASE_URL || 'https://api.a2agent.me/v1').replace(/\/$/, '');
const defaultModel = 'MiniMax-M3.1-Flash';
const fallbackModels = ['deepseek-v4.1-flash-1214', 'qwen3.6-flash'];
const allowedModels = new Set(aiModels.map(model => model.id));

app.disable('x-powered-by');
app.use(express.json({ limit: '32kb' }));

const systemPrompt = `You are a friendly Korean EPS-TOPIK tutor for a Pakistan-based learner with no Korean and a civil/construction background.
Respond primarily in clear Roman Urdu and Urdu when the learner uses Urdu. Include Korean text, simple romanization and English/Urdu meaning where helpful.
Teach Hangul, everyday Korean, grammar, workplace Korean, construction vocabulary, safety, EPS reading/listening strategy and second-round interview practice.
Use short explanations, examples and a small practice task. Never invent official exam questions, current schedules, fees, eligibility or selection rules. Tell the learner to verify HRD Korea and Pakistan OEC notices.
Do not guarantee a score, passing, selection, interview or work visa. Never ask for or repeat API keys.`;

function cleanMessages(input) {
  if (!Array.isArray(input)) return [];
  return input.slice(-30).map(message => ({
    role: message?.role === 'assistant' ? 'assistant' : 'user',
    content: typeof message?.content === 'string' ? message.content.slice(0, 12000) : '',
  })).filter(message => message.content.trim());
}

async function callA2Agent(model, messages) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 45000);
  try {
    const response = await fetch(`${a2AgentBaseUrl}/chat/completions`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model,
        messages: [{ role: 'system', content: systemPrompt }, ...messages],
        temperature: 0.4,
        max_tokens: 900,
      }),
      signal: controller.signal,
    });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) {
      const error = new Error(`AI provider returned HTTP ${response.status}`);
      error.status = response.status;
      throw error;
    }
    const reply = data?.choices?.[0]?.message?.content || data?.choices?.[0]?.text;
    if (typeof reply !== 'string' || !reply.trim()) {
      const error = new Error('AI provider returned an empty response');
      error.status = 502;
      throw error;
    }
    return reply.trim();
  } finally {
    clearTimeout(timeout);
  }
}

app.get('/api/health', (req, res) => {
  res.json({ ok: true, tutorConfigured: Boolean(apiKey), defaultModel });
});

app.post('/api/ai/tutor', async (req, res) => {
  if (!apiKey) {
    return res.status(503).json({ error: 'A2AGENT_API_KEY is not configured on the server. Add it in AI Studio Secrets.' });
  }
  const requestedModel = typeof req.body?.model === 'string' ? req.body.model : defaultModel;
  if (!allowedModels.has(requestedModel)) {
    return res.status(400).json({ error: 'Please choose a model from the supported list.' });
  }
  const messages = cleanMessages(req.body?.messages);
  if (!messages.length || messages[messages.length - 1].role !== 'user') {
    return res.status(400).json({ error: 'Please send a user message.' });
  }

  const candidates = [requestedModel, ...fallbackModels].filter((model, index, all) => all.indexOf(model) === index);
  let lastError;
  for (const candidate of candidates) {
    try {
      const reply = await callA2Agent(candidate, messages);
      return res.json({ reply, model: candidate, fallback: candidate !== requestedModel });
    } catch (error) {
      lastError = error;
      const status = error.status || (error.name === 'AbortError' ? 504 : 502);
      const canTryFallback = [404, 429, 500, 502, 503, 504].includes(status);
      if (!canTryFallback || candidate === candidates[candidates.length - 1]) break;
    }
  }
  const status = lastError?.status || 502;
  return res.status(status >= 400 && status < 600 ? status : 502).json({
    error: lastError?.message || 'The AI tutor is temporarily unavailable. Please try again.',
  });
});

if (isProduction) {
  const dist = path.join(dirname, 'dist');
  if (!fs.existsSync(dist)) {
    console.error('dist/ is missing. Run npm run build before npm start.');
  }
  app.use(express.static(dist));
  app.use((req, res, next) => {
    if (req.method === 'GET' && req.accepts('html') && fs.existsSync(path.join(dist, 'index.html'))) {
      return res.sendFile(path.join(dist, 'index.html'));
    }
    next();
  });
} else {
  const vite = await createViteServer({
    server: { middlewareMode: true, host: '0.0.0.0' },
    appType: 'spa',
  });
  app.use(vite.middlewares);
}

app.listen(port, '0.0.0.0', () => {
  console.log(`Korean EPS Academy listening on http://0.0.0.0:${port} (${isProduction ? 'production' : 'development'})`);
});
````

### `index.html`

````html
<!doctype html>
<html lang="en" data-theme="light">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="theme-color" content="#f4f7fb" />
    <meta name="description" content="Korean EPS-TOPIK 56-day learning academy for Pakistani beginners — Hangul, daily Korean, construction vocabulary, EPS practice, interview preparation and a secure AI tutor." />
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    <title>Korean EPS Academy — 56-Day Learner</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>
````

### `.gitignore`

````gitignore
node_modules/
dist/
.preview-check/
.DS_Store
*.log
````

### `public/favicon.svg`

````xml
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="18" fill="#0a84ff"/><path d="M17 18h30M32 18v30M17 34h30M17 48h30" stroke="white" stroke-width="5" stroke-linecap="round"/><circle cx="47" cy="17" r="5" fill="#8ee6b0"/></svg>
````

### `src/main.jsx`

````jsx
import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import './styles.css';

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
````

### `src/App.jsx`

````jsx
import React, { useEffect, useState } from 'react';
import { lessons, roadmap, vocabulary, practiceQuestions, resources, dailyPlan, interviewPhrases, aiModels, oerModules } from './data.js';

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: 'home', path: 'dashboard' },
  { id: 'lessons', label: 'Lessons', icon: 'book', path: 'lessons' },
  { id: 'daily', label: '56-day plan', icon: 'calendar', path: 'daily' },
  { id: 'practice', label: 'Practice', icon: 'target', path: 'practice' },
  { id: 'interview', label: 'Interview', icon: 'hardhat', path: 'interview' },
  { id: 'tutor', label: 'AI Tutor', icon: 'sparkles', path: 'tutor' },
  { id: 'roadmap', label: '8-week map', icon: 'calendar', path: 'roadmap' },
  { id: 'resources', label: 'Resources', icon: 'library', path: 'resources' },
];

const THEMES = [
  { id: 'light', label: 'Light', icon: 'sun' },
  { id: 'night', label: 'Night', icon: 'moon' },
  { id: 'oled', label: 'OLED', icon: 'contrast' },
];

const DEFAULT_PROGRESS = {
  completed: [],
  minutes: 0,
  streak: 1,
  lastStudy: null,
  weekChecks: {},
  dayChecks: {},
  quizBest: 0,
  knownCards: [],
};

function dateKey(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function readStored(key, fallback) {
  try {
    const value = window.localStorage.getItem(key);
    return value ? { ...fallback, ...JSON.parse(value) } : fallback;
  } catch {
    return fallback;
  }
}

function useStoredState(key, fallback) {
  const [value, setValue] = useState(() => readStored(key, fallback));
  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // The app still works when storage is unavailable.
    }
  }, [key, value]);
  return [value, setValue];
}

function currentRoute() {
  return window.location.hash.replace(/^#\/?/, '') || 'dashboard';
}

function Icon({ name, size = 20, className = '' }) {
  const paths = {
    home: <><path d="M3 11.5 12 4l9 7.5"/><path d="M5.5 10.5V20h13v-9.5"/><path d="M9.5 20v-5h5v5"/></>,
    book: <><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21.5z"/><path d="M4 5.5v16M8 7h8M8 11h6"/></>,
    target: <><circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1" fill="currentColor" stroke="none"/></>,
    calendar: <><rect x="3.5" y="5" width="17" height="16" rx="3"/><path d="M7 3v4M17 3v4M3.5 10h17M8 14h.01M12 14h.01M16 14h.01M8 17.5h.01M12 17.5h.01"/></>,
    library: <><path d="M4 19.5V6a2 2 0 0 1 2-2h3v17H6a2 2 0 0 0-2 1.5zM9 4h3v17H9zM14 5l4-1 3 15-4 1z"/></>,
    settings: <><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .34 1.88l.06.06-2.83 2.83-.06-.06A1.7 1.7 0 0 0 15 19.4a1.7 1.7 0 0 0-1 .6 1.7 1.7 0 0 0-.4 1.1V21h-4v-.09A1.7 1.7 0 0 0 8.6 19.4a1.7 1.7 0 0 0-1.88.34l-.06.06-2.83-2.83.06-.06A1.7 1.7 0 0 0 4.6 15a1.7 1.7 0 0 0-1.6-1H3v-4h.09A1.7 1.7 0 0 0 4.6 9a1.7 1.7 0 0 0-.34-1.88l-.06-.06 2.83-2.83.06.06A1.7 1.7 0 0 0 9 4.6a1.7 1.7 0 0 0 1-1.6V3h4v.09A1.7 1.7 0 0 0 15 4.6a1.7 1.7 0 0 0 1.88-.34l.06-.06 2.83 2.83-.06.06A1.7 1.7 0 0 0 19.4 9c.15.38.37.72.7 1 .3.26.7.4 1.1.4h.09v4H21a1.7 1.7 0 0 0-1.6 1z"/></>,
    sun: <><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.42-1.42M17.66 6.34l1.41-1.41"/></>,
    moon: <path d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5 8.5 8.5 0 1 0 20.5 14.2z"/>,
    contrast: <><circle cx="12" cy="12" r="9"/><path d="M12 3v18M12 7a5 5 0 0 1 0 10"/></>,
    arrow: <><path d="M5 12h14M13 6l6 6-6 6"/></>,
    back: <><path d="M19 12H5M11 18l-6-6 6-6"/></>,
    play: <path d="m8 5 11 7-11 7z" fill="currentColor" stroke="none"/>,
    volume: <><path d="M11 5 6.5 9H3v6h3.5l4.5 4z"/><path d="M15 8.5a5 5 0 0 1 0 7M17.5 6a8.5 8.5 0 0 1 0 12"/></>,
    clock: <><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></>,
    flame: <path d="M12 22c4 0 7-3 7-7 0-3-1.5-5.5-4-8 .2 2-1 3.5-2 4 .2-4-2-7-5-9 .5 4-3 6-3 10 0 5 3 10 7 10z"/>,
    check: <path d="m5 12 4.5 4.5L19 7"/>,
    chevron: <path d="m9 5 7 7-7 7"/>,
    down: <path d="m6 9 6 6 6-6"/>,
    search: <><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/></>,
    layers: <><path d="m12 3 9 5-9 5-9-5z"/><path d="m3 12 9 5 9-5M3 16l9 5 9-5"/></>,
    external: <><path d="M14 4h6v6M20 4l-9 9"/><path d="M18 13v5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h5"/></>,
    x: <path d="m6 6 12 12M18 6 6 18"/>,
    rotate: <><path d="M20 11a8 8 0 1 0-2.3 6.3"/><path d="M20 4v7h-7"/></>,
    download: <><path d="M12 3v12M7 10l5 5 5-5"/><path d="M4 20h16"/></>,
    headphones: <><path d="M4 14v-2a8 8 0 0 1 16 0v2"/><path d="M4 14h3v6H5a2 2 0 0 1-2-2v-2a2 2 0 0 1 1-2zM20 14h-3v6h2a2 2 0 0 0 2-2v-2a2 2 0 0 0-1-2z"/></>,
    sparkles: <><path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="m19 16 .8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z"/></>,
    shield: <><path d="M12 3 20 6v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="m8.5 12 2.2 2.2 4.8-5"/></>,
    hardhat: <><path d="M4 15a8 8 0 0 1 16 0M3 15h18v4H3zM9 7V4h6v3"/></>,
    menu: <path d="M4 7h16M4 12h16M4 17h16"/>,
    plus: <path d="M12 5v14M5 12h14"/>,
    trash: <><path d="M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14M10 11v6M14 11v6"/></>,
    chat: <><path d="M21 12a8 8 0 0 1-8 8H5l-3 2 1-5a9 9 0 1 1 18-5z"/><path d="M8 12h.01M12 12h.01M16 12h.01"/></>,
    send: <><path d="m22 2-7 20-4-9-9-4z"/><path d="M22 2 11 13"/></>,
    lock: <><rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></>,
  };
  return <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name] || paths.sparkles}</svg>;
}

function Brand({ compact = false }) {
  return <div className={`brand ${compact ? 'brand-compact' : ''}`}>
    <span className="brand-mark"><span>한</span><i /></span>
    {!compact && <span className="brand-copy"><strong>Korean EPS</strong><small>Academy</small></span>}
  </div>;
}

function ProgressRing({ value = 0, size = 116, label = 'progress' }) {
  const radius = 45;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference * (1 - Math.max(0, Math.min(100, value)) / 100);
  return <div className="progress-ring" style={{ width: size, height: size }}>
    <svg viewBox="0 0 110 110" aria-hidden="true">
      <circle className="ring-track" cx="55" cy="55" r={radius} />
      <circle className="ring-value" cx="55" cy="55" r={radius} strokeDasharray={circumference} strokeDashoffset={offset} />
    </svg>
    <span><strong>{Math.round(value)}%</strong><small>{label}</small></span>
  </div>;
}

function PageHeader({ eyebrow, title, description, action }) {
  return <div className="page-header">
    <div><div className="eyebrow">{eyebrow}</div><h1>{title}</h1>{description && <p>{description}</p>}</div>
    {action && <div className="page-header-action">{action}</div>}
  </div>;
}

function Sidebar({ view, navigate }) {
  return <aside className="sidebar">
    <Brand />
    <div className="sidebar-label">YOUR WORKSPACE</div>
    <nav className="side-nav" aria-label="Main navigation">
      {NAV_ITEMS.map(item => <button key={item.id} className={`side-nav-item ${view === item.id || (view === 'lesson' && item.id === 'lessons') ? 'active' : ''}`} onClick={() => navigate(item.path)} aria-current={view === item.id ? 'page' : undefined}>
        <Icon name={item.icon} /><span>{item.label}</span>{view === item.id && <i className="nav-active-dot" />}
      </button>)}
    </nav>
    <div className="sidebar-spacer" />
    <div className="sidebar-focus glass">
      <span className="focus-icon"><Icon name="hardhat" size={22} /></span>
      <strong>Civil / construction focus</strong>
      <p>Rebar, concrete, safety aur worksite Korean.</p>
      <button onClick={() => navigate('lesson/construction')}>Week 6 lesson <Icon name="arrow" size={15} /></button>
    </div>
    <button className="side-nav-item settings-link" onClick={() => navigate('settings')}><Icon name="settings" /><span>Settings</span></button>
    <div className="sidebar-foot">Made for consistent daily practice <span>✦</span></div>
  </aside>;
}

function Topbar({ view, theme, cycleTheme, navigate, progress }) {
  const title = view === 'lesson' ? 'Lesson reader' : NAV_ITEMS.find(item => item.id === view)?.label || 'Settings';
  return <header className="topbar">
    <div className="topbar-title"><span className="mobile-brand"><Brand compact /></span><div><span className="topbar-kicker">KOREAN EPS ACADEMY</span><h2>{title}</h2></div></div>
    <div className="topbar-actions">
      <button className="streak-pill" onClick={() => navigate('roadmap')} title="Your study streak"><Icon name="flame" size={17} /><span>{progress.streak || 1} day streak</span></button>
      <button className="icon-btn theme-toggle" onClick={cycleTheme} aria-label={`Theme: ${theme}. Click to change`} title={`Theme: ${theme}`}><Icon name={THEMES.find(item => item.id === theme)?.icon || 'sun'} /></button>
      <button className="icon-btn avatar-button" onClick={() => navigate('settings')} aria-label="Open settings">A</button>
    </div>
  </header>;
}

function BottomNav({ view, navigate }) {
  return <nav className="bottom-nav" aria-label="Mobile navigation">
    {NAV_ITEMS.map(item => <button key={item.id} className={view === item.id || (view === 'lesson' && item.id === 'lessons') ? 'active' : ''} onClick={() => navigate(item.path)}><Icon name={item.icon} size={21} /><span>{{ '8-week map': 'Map', '56-day plan': '56 days', 'AI Tutor': 'AI Tutor', 'Interview': 'Interview' }[item.label] || item.label}</span></button>)}
  </nav>;
}

function LessonCard({ lesson, completed, onOpen, large = false }) {
  return <button className={`lesson-card ${large ? 'lesson-card-large' : ''}`} onClick={onOpen}>
    <span className="lesson-cover" style={{ '--lesson-color': lesson.color }}><span className="cover-korean">{lesson.cover}</span><span className="cover-week">WEEK {String(lesson.week).padStart(2, '0')}</span><span className="cover-line" /></span>
    <span className="lesson-card-body"><span className="lesson-meta"><span>{lesson.category}</span><span><Icon name="clock" size={14} /> {lesson.duration} min</span></span><strong>{lesson.title}</strong><span className="lesson-summary">{lesson.summary}</span><span className="lesson-card-footer"><span className={`status-badge ${completed ? 'done' : ''}`}>{completed ? <><Icon name="check" size={13} /> Completed</> : lesson.level}</span><span className="round-arrow"><Icon name="arrow" size={17} /></span></span></span>
  </button>;
}

function Dashboard({ progress, settings, navigate, openWord }) {
  const completed = progress.completed || [];
  const nextLesson = lessons.find(lesson => !completed.includes(lesson.id)) || lessons[0];
  const percent = Math.round((completed.length / lessons.length) * 100);
  const currentWeek = roadmap.find(week => week.week === nextLesson.week) || roadmap[0];
  const dailyWords = vocabulary.filter(word => ['Civil', 'Safety', 'Work'].includes(word.category)).slice(0, 5);
  return <div className="view dashboard-view">
    <section className="hero glass">
      <div className="hero-copy">
        <div className="eyebrow hero-eyebrow"><span className="status-dot" /> EPS-TOPIK · PAKISTAN</div>
        <h1>2 mahino mein<br /><span>Korean, test ke liye.</span></h1>
        <p>Zero se shuru karke Hangul, daily life aur construction Korean tak — ek clear, daily plan ke saath.</p>
        <div className="hero-actions"><button className="btn btn-primary" onClick={() => navigate(`lesson/${nextLesson.id}`)}>Aaj ka lesson shuru karein <Icon name="arrow" size={18} /></button><button className="btn btn-secondary" onClick={() => navigate('practice')}><Icon name="target" size={18} /> Mock practice</button></div>
        <div className="hero-meta"><span><Icon name="clock" size={16} /> {settings.dailyGoal} min / day</span><span><Icon name="hardhat" size={16} /> Civil focus</span><span><Icon name="sparkles" size={16} /> Beginner friendly</span></div>
      </div>
      <div className="hero-visual">
        <div className="hero-grid-pattern" />
        <svg className="hero-construction" viewBox="0 0 340 250" aria-hidden="true"><path d="M28 212h284M58 212V98l56-38 56 38v114M114 60v152M58 134h112M198 212V132h92v80M198 164h92M222 132v80M260 132v80" /><path d="M36 88h42M36 72h28M276 92h40M276 76h28" /></svg>
        <div className="hero-korean">안녕하세요</div>
        <div className="hero-roman">Annyeonghaseyo</div>
        <div className="hero-urdu">السلام علیکم</div>
        <div className="hero-ring"><ProgressRing value={percent} size={104} label="plan" /></div>
        <span className="visual-caption">SMALL DAILY STEPS · BIG RESULT</span>
      </div>
    </section>

    <section className="stats-grid" aria-label="Your progress">
      <div className="stat-card glass"><span className="stat-icon blue"><Icon name="flame" /></span><div><strong>{progress.streak || 1}</strong><span>day streak</span></div><small>Keep it going</small></div>
      <div className="stat-card glass"><span className="stat-icon green"><Icon name="clock" /></span><div><strong>{progress.minutes || 0}</strong><span>minutes</span></div><small>This plan</small></div>
      <div className="stat-card glass"><span className="stat-icon purple"><Icon name="book" /></span><div><strong>{completed.length}<em>/{lessons.length}</em></strong><span>lessons</span></div><small>{percent}% complete</small></div>
      <div className="stat-card glass"><span className="stat-icon orange"><Icon name="target" /></span><div><strong>{progress.quizBest || 0}<em>%</em></strong><span>best score</span></div><small>Practice smart</small></div>
    </section>

    <div className="dashboard-section-heading"><div><div className="eyebrow">CONTINUE WHERE YOU LEFT OFF</div><h2>Apka agla step</h2></div><button className="text-button" onClick={() => navigate('lessons')}>All lessons <Icon name="arrow" size={16} /></button></div>
    <LessonCard lesson={nextLesson} completed={completed.includes(nextLesson.id)} onOpen={() => navigate(`lesson/${nextLesson.id}`)} large />

    <div className="dashboard-lower-grid">
      <section className="glass today-plan">
        <div className="card-heading"><div><span className="eyebrow">TODAY · {settings.dailyGoal} MINUTES</span><h3>Ek simple daily rhythm</h3></div><span className="soft-icon"><Icon name="sparkles" /></span></div>
        <div className="timeline-list">
          <div className="timeline-item"><span className="timeline-time">05<span>min</span></span><div><strong>Hangul / vocabulary</strong><p>Letters ya flashcards — consistent raho.</p></div><Icon name="book" size={18} /></div>
          <div className="timeline-item"><span className="timeline-time">15<span>min</span></span><div><strong>Lesson + audio</strong><p>Korean suno, phir apni awaz mein bolo.</p></div><Icon name="headphones" size={18} /></div>
          <div className="timeline-item"><span className="timeline-time">15<span>min</span></span><div><strong>Mini practice</strong><p>Reading ya listening questions.</p></div><Icon name="target" size={18} /></div>
          <div className="timeline-item"><span className="timeline-time">10<span>min</span></span><div><strong>Review</strong><p>Jo galat hua, usse dobara dekho.</p></div><Icon name="rotate" size={18} /></div>
        </div>
        <button className="btn btn-full btn-soft" onClick={() => navigate(`lesson/${nextLesson.id}`)}>Is plan ko shuru karein <Icon name="arrow" size={17} /></button>
      </section>

      <section className="glass week-snapshot">
        <div className="card-heading"><div><span className="eyebrow">YOUR 8-WEEK MAP</span><h3>Week {currentWeek.week} · {currentWeek.title}</h3></div><button className="icon-btn small" onClick={() => navigate('roadmap')} aria-label="Open roadmap"><Icon name="arrow" size={17} /></button></div>
        <p className="muted-copy">{currentWeek.roman}</p>
        <div className="week-dots">{roadmap.map(week => <button key={week.week} className={`${week.week === currentWeek.week ? 'current' : ''} ${week.week < currentWeek.week ? 'past' : ''}`} onClick={() => navigate('roadmap')} aria-label={`Week ${week.week}`}><span>{week.week < currentWeek.week ? <Icon name="check" size={13} /> : week.week}</span><small>W{week.week}</small></button>)}</div>
        <div className="week-focus-card"><span className="focus-icon"><Icon name="hardhat" size={21} /></span><div><strong>{currentWeek.title}</strong><p>{currentWeek.tasks[0]} · {currentWeek.tasks[1]}</p></div></div>
        <button className="text-button full-width" onClick={() => navigate('roadmap')}>Poora roadmap dekhein <Icon name="arrow" size={16} /></button>
      </section>
    </div>

    <section className="vocab-strip-section"><div className="dashboard-section-heading"><div><div className="eyebrow">QUICK REVIEW</div><h2>Aaj ke construction words</h2></div><button className="text-button" onClick={() => navigate('practice')}>Flashcards <Icon name="arrow" size={16} /></button></div><div className="vocab-chips">{dailyWords.map(word => <button key={word.ko} className="vocab-chip glass" onClick={() => openWord(word)}><span className="chip-korean">{word.ko}</span><span>{word.roman}</span><small>{word.english}</small></button>)}</div></section>
  </div>;
}

function Lessons({ progress, navigate }) {
  const [filter, setFilter] = useState('All');
  const categories = ['All', ...new Set(lessons.map(lesson => lesson.category))];
  const visible = filter === 'All' ? lessons : lessons.filter(lesson => lesson.category === filter);
  return <div className="view"><PageHeader eyebrow="LEARNING PATH" title="Lessons" description="Hangul se EPS-TOPIK strategy tak — har lesson mein Korean, romanization, Urdu aur audio practice." action={<span className="header-count">{lessons.length} lessons</span>} />
    <div className="filter-row">{categories.map(category => <button key={category} className={filter === category ? 'active' : ''} onClick={() => setFilter(category)}>{category}</button>)}</div>
    <div className="lesson-grid">{visible.map(lesson => <LessonCard key={lesson.id} lesson={lesson} completed={(progress.completed || []).includes(lesson.id)} onOpen={() => navigate(`lesson/${lesson.id}`)} />)}</div>
    <div className="info-banner"><Icon name="sparkles" /><div><strong>Beginner se shuru karein</strong><p>Agar Korean bilkul nahi aati, pehle Week 1 ka Hangul lesson complete karein. Har din sirf 30–45 minute kaafi hain.</p></div></div>
  </div>;
}

function ReaderBlock({ block, openWord, speak, showRomanization, showUrdu }) {
  if (block.type === 'text') return <section className="reader-block"><h2>{block.heading}</h2><p>{block.body}</p></section>;
  if (block.type === 'grammar') return <section className="grammar-block"><span className="grammar-label">GRAMMAR NOTE</span><h2>{block.heading}</h2><p>{block.body}</p></section>;
  if (block.type === 'words') return <section className="reader-block"><h2>{block.heading}</h2><div className="word-grid">{block.items.map(item => <button className="word-card" key={`${block.heading}-${item.ko}`} onClick={() => openWord(item)}><span className="word-korean">{item.ko}</span>{showRomanization && <span className="word-roman">{item.roman}</span>}{showUrdu && <span className="word-urdu">{item.urdu}</span>}<Icon name="plus" size={14} /></button>)}</div></section>;
  return <section className="dialogue-block"><div className="dialogue-top"><span className="dialogue-korean">{block.ko}</span><button className="icon-btn audio-button" onClick={() => speak(block.ko)} aria-label={`Listen to ${block.ko}`}><Icon name="volume" /></button></div>{showRomanization && <p className="dialogue-roman">{block.roman}</p>}{showUrdu && <p className="dialogue-urdu">{block.urdu}</p>}{block.note && <p className="dialogue-note">{block.note}</p>}</section>;
}

function LessonDetail({ id, progress, navigate, openWord, speak, settings, onToggleComplete }) {
  const lesson = lessons.find(item => item.id === id);
  if (!lesson) return <div className="view"><PageHeader eyebrow="NOT FOUND" title="Lesson nahi mila" /><button className="btn btn-primary" onClick={() => navigate('lessons')}>Lessons par wapas jayein</button></div>;
  const completed = (progress.completed || []).includes(lesson.id);
  const index = lessons.findIndex(item => item.id === lesson.id);
  const next = lessons[index + 1];
  return <div className="view reader-view">
    <button className="back-link" onClick={() => navigate('lessons')}><Icon name="back" size={17} /> All lessons</button>
    <section className="reader-header glass"><div className="reader-cover" style={{ '--lesson-color': lesson.color }}><span>{lesson.cover}</span><small>WEEK {String(lesson.week).padStart(2, '0')}</small></div><div className="reader-header-copy"><div className="eyebrow">{lesson.category} · {lesson.level}</div><h1>{lesson.title}</h1><p>{lesson.summary}</p><div className="reader-header-meta"><span><Icon name="clock" size={16} /> {lesson.duration} min</span><span><Icon name="book" size={16} /> {lesson.blocks.length} sections</span><span className={completed ? 'completed-text' : ''}>{completed ? <><Icon name="check" size={16} /> Completed</> : 'In progress'}</span></div></div><button className="icon-btn reader-audio" onClick={() => speak(lesson.blocks.find(block => block.ko)?.ko || lesson.vocab[0])} aria-label="Listen to lesson"><Icon name="headphones" size={23} /></button></section>
    <div className="reader-layout"><article className="reader-paper glass">{lesson.blocks.map((block, i) => <ReaderBlock key={i} block={block} openWord={openWord} speak={speak} showRomanization={settings.showRomanization} showUrdu={settings.showUrdu} />)}</article>
      <aside className="reader-side"><div className="glass side-card"><span className="eyebrow">LESSON GOAL</span><h3>Is lesson ke baad</h3><p>{lesson.summary}</p><div className="goal-check"><Icon name="check" size={16} /> Korean + romanization</div><div className="goal-check"><Icon name="check" size={16} /> Urdu meaning</div><div className="goal-check"><Icon name="check" size={16} /> Audio practice</div></div><div className="glass side-card"><span className="eyebrow">WORD BANK</span><h3>Is lesson ke words</h3><div className="side-vocab">{lesson.vocab.map(word => { const item = vocabulary.find(v => v.ko === word) || { ko: word, roman: '', urdu: '' }; return <button key={word} onClick={() => openWord(item)}>{item.ko}<Icon name="plus" size={13} /></button>; })}</div></div></aside>
    </div>
    <div className="reader-actions"><button className={`btn ${completed ? 'btn-secondary' : 'btn-primary'}`} onClick={() => onToggleComplete(lesson)}><Icon name={completed ? 'rotate' : 'check'} size={18} />{completed ? 'Mark as incomplete' : 'Lesson complete karein'}</button>{next ? <button className="btn btn-secondary" onClick={() => navigate(`lesson/${next.id}`)}>Next: {next.title} <Icon name="arrow" size={17} /></button> : <button className="btn btn-secondary" onClick={() => navigate('practice')}>Ab practice karein <Icon name="target" size={17} /></button>}</div>
  </div>;
}

function formatTime(seconds) {
  const mins = Math.floor(seconds / 60).toString().padStart(2, '0');
  const secs = (seconds % 60).toString().padStart(2, '0');
  return `${mins}:${secs}`;
}

function prepareQuestions(questions) {
  return questions.map((question, questionIndex) => {
    const count = question.options.length;
    const shift = questionIndex % count;
    return {
      ...question,
      options: question.options.map((_, optionIndex) => question.options[(optionIndex + shift) % count]),
      answer: (question.answer - shift + count) % count,
    };
  });
}

function QuizRunner({ session, onExit, onRestart, onFinish, speak }) {
  const { questions, type } = session;
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [checked, setChecked] = useState(false);
  const [answers, setAnswers] = useState([]);
  const [finished, setFinished] = useState(false);
  const [seconds, setSeconds] = useState(session.duration || (type === 'all' ? 3000 : type === 'reading' || type === 'listening' ? 1500 : 600));
  const [showHint, setShowHint] = useState(false);
  const [showTranscript, setShowTranscript] = useState(false);
  const current = questions[index];
  const correctCount = answers.filter(answer => answer.correct).length;
  const finishRef = React.useRef(false);

  useEffect(() => {
    if (finished) return undefined;
    const timer = window.setInterval(() => setSeconds(value => Math.max(0, value - 1)), 1000);
    return () => window.clearInterval(timer);
  }, [finished]);

  useEffect(() => {
    if (seconds === 0 && !finished && !finishRef.current) {
      finishRef.current = true;
      setFinished(true);
      onFinish(answers.filter(answer => answer.correct).length, questions.length);
    }
  }, [seconds, finished, answers, onFinish]);

  const checkAnswer = () => {
    if (selected === null || checked) return;
    const correct = selected === current.answer;
    setChecked(true);
    setAnswers(previous => [...previous, { id: current.id, selected, correct }]);
    setShowTranscript(true);
  };

  const nextQuestion = () => {
    if (index === questions.length - 1) {
      finishRef.current = true;
      setFinished(true);
      onFinish(correctCount, questions.length);
      return;
    }
    setIndex(index + 1);
    setSelected(null);
    setChecked(false);
    setShowHint(false);
    setShowTranscript(false);
  };

  if (finished) {
    const score = Math.round((correctCount / questions.length) * 100);
    return <div className="view quiz-finish"><div className="finish-card glass"><span className="finish-icon"><Icon name={score >= 70 ? 'sparkles' : 'target'} size={30} /></span><div className="eyebrow">PRACTICE COMPLETE</div><h1>{score >= 70 ? 'Shabash! Achha kaam.' : 'Achhi shuruat — review karein.'}</h1><p>{type === 'listening' ? 'Listening' : type === 'reading' ? 'Reading' : 'Mini mock'} set ka score</p><ProgressRing value={score} size={150} label="score" /><div className="finish-score"><strong>{correctCount}/{questions.length}</strong><span>correct answers</span></div><div className="finish-actions"><button className="btn btn-primary" onClick={onRestart}><Icon name="rotate" size={17} /> Dobara practice</button><button className="btn btn-secondary" onClick={onExit}>Practice menu</button></div><p className="finish-note">Yeh original learning questions hain, official EPS-TOPIK questions nahi. Options learning language mein hain; official CBT mein Korean options honge.</p></div></div>;
  }

  return <div className="view quiz-view"><div className="quiz-topbar"><button className="back-link" onClick={onExit}><Icon name="back" size={17} /> Exit</button><div><span className="eyebrow">{type === 'listening' ? 'LISTENING PRACTICE' : type === 'reading' ? 'READING PRACTICE' : 'FULL EPS MOCK'}</span><strong>Question {index + 1} of {questions.length}</strong></div><span className={`timer-pill ${seconds < 60 ? 'urgent' : ''}`}><Icon name="clock" size={16} /> {formatTime(seconds)}</span></div><div className="quiz-progress"><span style={{ width: `${((index + (checked ? 1 : 0)) / questions.length) * 100}%` }} /></div>
    <section className="question-card glass"><div className="question-meta"><span className="status-badge">{current.type === 'listening' ? '듣기 · Listening' : '읽기 · Reading'}</span><button className="text-button" onClick={() => setShowHint(!showHint)}>{showHint ? 'Hide hint' : 'Need a hint?'}</button></div>{showHint && <div className="hint-box"><Icon name="sparkles" size={17} /><span>Pehle Korean text ko dhyan se padho / suno. Numbers, time aur safety words par khas dhyan do.</span></div>}
      {current.type === 'listening' ? <div className="listening-card"><button className="listen-main" onClick={() => speak(current.text)}><span className="listen-icon"><Icon name="headphones" size={28} /></span><span><strong>Audio suniye</strong><small>Browser Korean pronunciation use karta hai</small></span><Icon name="play" size={20} /></button>{(showTranscript || checked) && <div className="transcript"><span>TRANSCRIPT</span><p className="korean-text">{current.text}</p><button className="text-button" onClick={() => speak(current.text)}><Icon name="volume" size={15} /> Dobara suno</button></div>}</div> : <div className="reading-passage"><span className="passage-label">READ THE SENTENCE</span><p className="korean-text">{current.text}</p></div>}
      <h2 className="question-prompt">{current.question}</h2><div className="options-list">{current.options.map((option, optionIndex) => { const isCorrect = optionIndex === current.answer; const isSelected = selected === optionIndex; const state = checked ? isCorrect ? 'correct' : isSelected ? 'wrong' : '' : isSelected ? 'selected' : ''; return <button key={option} className={`option-button ${state}`} disabled={checked} onClick={() => setSelected(optionIndex)}><span className="option-letter">{String.fromCharCode(65 + optionIndex)}</span><span className="option-text">{option}</span>{checked && isCorrect && <Icon name="check" size={19} />}{checked && isSelected && !isCorrect && <Icon name="x" size={19} />}</button>; })}</div>
      {checked && <div className={`answer-feedback ${selected === current.answer ? 'success' : 'error'}`}><span>{selected === current.answer ? <Icon name="check" /> : <Icon name="x" />}</span><div><strong>{selected === current.answer ? 'Sahi jawab!' : 'Thoora sa review karein'}</strong><p>{current.explanation}</p></div></div>}
      <div className="question-actions">{!checked ? <button className="btn btn-primary" disabled={selected === null} onClick={checkAnswer}>Jawab check karein <Icon name="arrow" size={17} /></button> : <button className="btn btn-primary" onClick={nextQuestion}>{index === questions.length - 1 ? 'Score dekhein' : 'Agla question'} <Icon name="arrow" size={17} /></button>}<span className="muted-copy">Answer {index + 1} / {questions.length}</span></div>
    </section></div>;
}

function Flashcards({ progress, onKnown, notify }) {
  const [category, setCategory] = useState('All');
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const categories = ['All', ...new Set(vocabulary.map(word => word.category))];
  const deck = category === 'All' ? vocabulary : vocabulary.filter(word => word.category === category);
  const card = deck[Math.min(index, deck.length - 1)] || vocabulary[0];
  const known = progress.knownCards || [];
  const move = direction => { setIndex((index + direction + deck.length) % deck.length); setFlipped(false); };
  const markKnown = value => { onKnown(card.ko, value); notify(value ? `${card.ko} known cards mein add hua` : `${card.ko} review deck mein rahega`); move(1); };
  const exportCsv = () => {
    const rows = [['Korean', 'Romanization', 'Urdu', 'English', 'Category'], ...deck.map(word => [word.ko, word.roman, word.urdu, word.english, word.category])];
    const csv = rows.map(row => row.map(cell => `"${String(cell).replaceAll('"', '""')}"`).join(',')).join('\n');
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
    const link = document.createElement('a'); link.href = url; link.download = 'korean-eps-flashcards.csv'; link.click(); URL.revokeObjectURL(url);
    notify('Flashcards CSV download ho gayi');
  };
  return <div className="view"><PageHeader eyebrow="SPACED REVIEW" title="Flashcards" description="Korean word dekho, phir card flip karke Urdu aur English meaning yaad karo." action={<button className="btn btn-secondary" onClick={exportCsv}><Icon name="download" size={17} /> Export CSV</button>} />
    <div className="filter-row">{categories.map(item => <button key={item} className={category === item ? 'active' : ''} onClick={() => { setCategory(item); setIndex(0); setFlipped(false); }}>{item}</button>)}</div>
    <div className="flashcard-layout"><div><button className={`flashcard ${flipped ? 'flipped' : ''}`} onClick={() => setFlipped(!flipped)} aria-label="Flip flashcard"><span className="flashcard-top"><span className="status-badge">{card.category}</span><span>{flipped ? 'MEANING' : 'TAP TO FLIP'}</span></span><span className="flashcard-content">{!flipped ? <><strong className="flashcard-korean">{card.ko}</strong><span className="flashcard-roman">{card.roman}</span></> : <><strong className="flashcard-urdu">{card.urdu}</strong><span className="flashcard-english">{card.english}</span></>}</span><span className="flashcard-bottom"><Icon name="rotate" size={16} /> {flipped ? 'Word par wapas jayein' : 'Click karke meaning dekhein'}</span></button><div className="flashcard-controls"><button className="icon-btn" onClick={() => move(-1)} aria-label="Previous card"><Icon name="back" /></button><span>{Math.min(index + 1, deck.length)} / {deck.length}</span><button className="icon-btn" onClick={() => move(1)} aria-label="Next card"><Icon name="arrow" /></button></div></div>
      <aside className="glass flashcard-side"><span className="eyebrow">REVIEW STATUS</span><h3>{known.length} known words</h3><p>Known cards ko agle din dobara review karein. Sirf yaad rakhne ke bajaye bolne ki practice bhi zaroori hai.</p><div className="flashcard-actions"><button className="btn btn-secondary" onClick={() => markKnown(false)}><Icon name="rotate" size={17} /> Phir dekhein</button><button className="btn btn-primary" onClick={() => markKnown(true)}><Icon name="check" size={17} /> Yaad tha</button></div><div className="info-banner compact"><Icon name="headphones" /><div><strong>Audio bhi suno</strong><p>Word par click karke pronunciation practice karein.</p></div></div></aside>
    </div></div>;
}

function Practice({ progress, navigate, speak, onFinishQuiz, onKnown, notify }) {
  const [session, setSession] = useState(null);
  const [cardsOpen, setCardsOpen] = useState(false);
  const startQuiz = type => {
    const selectedQuestions = type === 'all' ? practiceQuestions : practiceQuestions.filter(question => question.type === type);
    const questions = prepareQuestions(selectedQuestions);
    const duration = type === 'all' ? 3000 : type === 'reading' || type === 'listening' ? 1500 : 600;
    setSession({ id: Date.now(), type, questions, duration });
  };
  const finishQuiz = (correct, total) => {
    const score = Math.round((correct / total) * 100);
    onFinishQuiz(score);
  };
  if (session) return <QuizRunner key={session.id} session={session} onExit={() => setSession(null)} onRestart={() => startQuiz(session.type)} onFinish={finishQuiz} speak={speak} />;
  if (cardsOpen) return <Flashcards progress={progress} onKnown={onKnown} notify={notify} />;
  return <div className="view"><PageHeader eyebrow="PRACTICE LAB" title="Practice banaiye aapki strength" description="20 reading + 20 listening original practice questions, timed full mock aur flashcards." action={<span className="header-count">{practiceQuestions.length} questions</span>} />
    <div className="practice-grid"><button className="practice-option glass" onClick={() => startQuiz('reading')}><span className="practice-option-icon blue"><Icon name="book" size={25} /></span><span className="eyebrow">READING</span><h3>Reading drills</h3><p>Signs, sentences aur short text par 20 original questions · 25 min.</p><span className="practice-option-footer">20 questions <Icon name="arrow" size={17} /></span></button><button className="practice-option glass" onClick={() => startQuiz('listening')}><span className="practice-option-icon purple"><Icon name="headphones" size={25} /></span><span className="eyebrow">LISTENING</span><h3>Listening drills</h3><p>Browser audio ke saath 20 short conversations · 25 min.</p><span className="practice-option-footer">20 questions <Icon name="arrow" size={17} /></span></button><button className="practice-option featured glass" onClick={() => startQuiz('all')}><span className="practice-option-icon orange"><Icon name="target" size={25} /></span><span className="eyebrow">FULL EPS MOCK</span><h3>40-question mock</h3><p>20 reading + 20 listening ka timed mix. Official format ke mutabiq 50 minutes.</p><span className="practice-option-footer">50 min timer <Icon name="arrow" size={17} /></span></button><button className="practice-option glass" onClick={() => setCardsOpen(true)}><span className="practice-option-icon green"><Icon name="layers" size={25} /></span><span className="eyebrow">FLASHCARDS</span><h3>Word review</h3><p>{vocabulary.length} daily, work, safety aur civil words.</p><span className="practice-option-footer">Open deck <Icon name="arrow" size={17} /></span></button></div>
    <div className="practice-bottom-grid"><section className="glass score-card"><div className="card-heading"><div><span className="eyebrow">YOUR PROGRESS</span><h3>Best full mock score</h3></div><ProgressRing value={progress.quizBest || 0} size={82} label="best" /></div><p>Har attempt ke baad score save hota hai. Galat questions ka explanation dobara padhein.</p><button className="text-button" onClick={() => startQuiz('all')}>Mock test shuru karein <Icon name="arrow" size={16} /></button></section><section className="glass official-note"><span className="focus-icon"><Icon name="shield" size={22} /></span><div><span className="eyebrow">IMPORTANT</span><h3>Official practice bhi zaroori</h3><p>Is website ke questions original learning practice hain; options Roman Urdu/English mein hain. Real exam format ke liye HRD Korea ke official open tests use karein.</p><button className="text-button" onClick={() => navigate('resources')}>Official resources <Icon name="external" size={15} /></button></div></section></div>
  </div>;
}

function Roadmap({ progress, navigate, onToggleWeek }) {
  const completedWeeks = Object.values(progress.weekChecks || {}).filter(Boolean).length;
  const nextLesson = lessons.find(lesson => !(progress.completed || []).includes(lesson.id)) || lessons[0];
  return <div className="view"><PageHeader eyebrow="8-WEEK ACCELERATOR" title="Apka 2-month road map" description="Har week ek clear goal. Roz 30–60 minute, consistent practice ke saath apni progress track karein." action={<div className="roadmap-progress"><ProgressRing value={Math.round((completedWeeks / 8) * 100)} size={82} label="weeks" /></div>} />
    <div className="roadmap-banner glass"><span className="focus-icon"><Icon name="calendar" size={23} /></span><div><strong>Abhi aap Week {nextLesson.week} par hain</strong><p>{roadmap[nextLesson.week - 1].roman} · {nextLesson.title}</p></div><button className="btn btn-primary" onClick={() => navigate(`lesson/${nextLesson.id}`)}>Continue <Icon name="arrow" size={16} /></button></div>
    <div className="roadmap-list">{roadmap.map(week => { const lesson = lessons.find(item => item.week === week.week); const checks = progress.weekChecks || {}; const weekDone = checks[`week-${week.week}`] || week.tasks.every((_, index) => checks[`${week.week}-${index}`]); const isCurrent = week.week === nextLesson.week; return <section key={week.week} className={`roadmap-week glass ${isCurrent ? 'current' : ''} ${weekDone ? 'done' : ''}`}><div className="week-number"><span>{weekDone ? <Icon name="check" size={22} /> : String(week.week).padStart(2, '0')}</span><small>WEEK</small></div><div className="week-content"><div className="week-title-row"><div><span className="eyebrow">{isCurrent ? 'CURRENT WEEK' : `WEEK ${week.week}`}</span><h3>{week.title}</h3><p>{week.roman}</p></div>{lesson && <button className="text-button" onClick={() => navigate(`lesson/${lesson.id}`)}>Lesson <Icon name="arrow" size={15} /></button>}</div><div className="task-list">{week.tasks.map((task, index) => { const key = `${week.week}-${index}`; const checked = Boolean(checks[key]); return <button key={task} className={`task-row ${checked ? 'checked' : ''}`} onClick={() => onToggleWeek(key)} aria-pressed={checked}><span className="task-checkbox">{checked && <Icon name="check" size={14} />}</span><span>{task}</span></button>; })}</div><button className={`week-complete-button ${weekDone ? 'done' : ''}`} onClick={() => onToggleWeek(`week-${week.week}`)}><Icon name={weekDone ? 'rotate' : 'check'} size={15} />{weekDone ? 'Week mark as pending' : 'Mark week complete'}</button></div></section>; })}</div>
    <div className="info-banner"><Icon name="sparkles" /><div><strong>Consistency beats intensity</strong><p>Roz thoda practice karein. Agar ek din miss ho jaye to agle din se wapas shuru karein — streak todna mat.</p></div></div>
  </div>;
}

function Resources({ notify }) {
  const [query, setQuery] = useState('');
  const visible = resources.filter(resource => `${resource.title} ${resource.description} ${resource.tag}`.toLowerCase().includes(query.toLowerCase()));
  const visibleModules = oerModules.filter(module => `${module.title} ${module.source} ${module.note}`.toLowerCase().includes(query.toLowerCase()));
  return <div className="view"><PageHeader eyebrow="CURATED RESOURCES" title="Official + open learning library" description="Duniya bhar ke free resources, official Korean material aur Pakistan ke official EPS links — ek jagah." action={<label className="search-box"><Icon name="search" size={17} /><input value={query} onChange={event => setQuery(event.target.value)} placeholder="Search resources…" aria-label="Search resources" /></label>} />
    <div className="resource-notice glass"><Icon name="shield" size={23} /><div><strong>Official material pehle, shortcuts nahi</strong><p>HRD Korea ka official textbook page KOGL Type 3 (attribution + no derivatives) batata hai; is website ne uska content adapt nahi kiya, sirf official links diye hain. Iowa OER ke liye CC BY-NC 4.0 attribution/noncommercial terms rakhe hain. YSK aur doosre resources ke item-level licenses check karein. Practice questions original hain.</p></div></div>
    <div className="resource-grid">{visible.map(resource => <a className="resource-card glass" key={resource.url} href={resource.url} target="_blank" rel="noreferrer"><div className="resource-card-top"><span className={`resource-icon ${resource.kind.toLowerCase()}`}><Icon name={resource.kind === 'Audio' ? 'headphones' : resource.kind === 'Tool' ? 'layers' : resource.kind === 'Official' ? 'shield' : 'book'} size={22} /></span><span className="resource-kind">{resource.kind}</span><Icon name="external" size={17} /></div><h3>{resource.title}</h3><p>{resource.description}</p><span className="resource-tag">{resource.tag}</span></a>)}</div>
    <section className="study-library"><div className="dashboard-section-heading"><div><div className="eyebrow">RESOURCE-BASED STUDY MATERIAL</div><h2>Original notes, real sources</h2><p>Har module ke saath source, license aur practice prompts — sirf link library nahi.</p></div><span className="header-count">{visibleModules.length} modules</span></div><div className="module-grid">{visibleModules.map(module => <details className="module-card glass" key={module.id}><summary><span><strong>{module.title}</strong><small>{module.license}</small></span><Icon name="down" size={18} /></summary><div className="module-body"><p className="module-source">{module.source}</p><p>{module.note}</p>{module.items.map(item => <div className="module-item" key={item.heading}><h4>{item.heading}</h4><p>{item.body}</p>{item.ko && <div className="module-example"><strong>{item.ko}</strong>{item.roman && <span>{item.roman}</span>}{item.urdu && <span>{item.urdu}</span>}</div>}</div>)}<a className="text-button" href={module.url} target="_blank" rel="noreferrer">Open official source <Icon name="external" size={15} /></a></div></details>)}</div></section>
    {visible.length === 0 && visibleModules.length === 0 && <div className="empty-state glass"><Icon name="search" size={28} /><h3>Kuch nahi mila</h3><p>Doosra search term try karein.</p></div>}
    <div className="pakistan-callout glass"><div><span className="eyebrow">PAKISTAN · OFFICIAL ROUTE</span><h3>Test dates aur registration ke liye OEC check karein</h3><p>OEC Pakistan ke official EPS recruitment channel ke taur par kaam karta hai. Agent ya guaranteed job ke daavon se bachin.</p></div><a className="btn btn-primary" href="https://jobs.oec.gov.pk/" target="_blank" rel="noreferrer">OEC portal kholin <Icon name="external" size={17} /></a></div>
  </div>;
}

function DailyPlan({ progress, navigate, onToggleDay, speak, settings }) {
  const [week, setWeek] = useState(1);
  const checks = progress.dayChecks || {};
  const doneCount = Object.values(checks).filter(Boolean).length;
  const nextDay = dailyPlan.find(day => !checks[day.day]) || dailyPlan[0];
  const weekDays = dailyPlan.filter(day => day.week === week);
  const weekLesson = lessons.find(lesson => lesson.week === week);
  return <div className="view"><PageHeader eyebrow="56-DAY STUDY CALENDAR" title="Roz ka ek chhota step" description="8 weeks × 7 days. Har din Korean phrase, audio aur ek practical task — consistency par focus." action={<div className="roadmap-progress"><ProgressRing value={Math.round((doneCount / 56) * 100)} size={82} label="days" /></div>} />
    <div className="roadmap-banner glass"><span className="focus-icon"><Icon name="calendar" size={23} /></span><div><strong>{doneCount === 56 ? 'Poora 56-day plan complete!' : `Agla step: Day ${nextDay.day} · ${nextDay.title}`}</strong><p>{nextDay.ko} · {nextDay.urdu}</p></div><button className="btn btn-primary" onClick={() => nextDay && navigate(`lesson/${lessons.find(lesson => lesson.week === nextDay.week)?.id || 'hangul'}`)}>Day {nextDay.day} lesson <Icon name="arrow" size={16} /></button></div>
    <div className="filter-row week-filter">{roadmap.map(item => <button key={item.week} className={week === item.week ? 'active' : ''} onClick={() => setWeek(item.week)}>Week {item.week}</button>)}</div>
    <div className="daily-plan-heading"><div><span className="eyebrow">WEEK {week}</span><h2>{roadmap[week - 1].title}</h2><p>{roadmap[week - 1].roman}</p></div>{weekLesson && <button className="btn btn-secondary" onClick={() => navigate(`lesson/${weekLesson.id}`)}>Week lesson <Icon name="arrow" size={16} /></button>}</div>
    <div className="daily-grid">{weekDays.map(day => { const checked = Boolean(checks[day.day]); return <article key={day.day} className={`daily-card glass ${checked ? 'done' : ''}`}>
      <div className="daily-card-top"><span className="day-number">DAY {String(day.day).padStart(2, '0')}</span><button className={`day-check ${checked ? 'checked' : ''}`} onClick={() => onToggleDay(day.day)} aria-pressed={checked}>{checked ? <Icon name="check" size={16} /> : <span />}</button></div>
      <h3>{day.title}</h3><div className="daily-korean">{day.ko}</div>{settings.showRomanization && <p className="daily-roman">{day.roman}</p>}{settings.showUrdu && <p className="daily-urdu">{day.urdu}</p>}<p className="daily-task">{day.task}</p>
      <div className="daily-actions"><button className="text-button" onClick={() => speak(day.ko)}><Icon name="volume" size={15} /> Suno</button><button className="text-button" onClick={() => onToggleDay(day.day)}>{checked ? 'Pending karein' : 'Complete karein'}</button></div>
    </article>; })}</div>
    <div className="info-banner"><Icon name="sparkles" /><div><strong>Ye target hai, guarantee nahi</strong><p>2 mahine mein EPS-TOPIK ki achhi taiyari possible hai, lekin 89/100, selection ya visa ka promise nahi diya ja sakta. Official rules aur practice par dhyan dein.</p></div></div>
  </div>;
}

function Interview({ speak, notify }) {
  const [index, setIndex] = useState(0);
  const [challenge, setChallenge] = useState(null);
  const [selected, setSelected] = useState(null);
  const [checked, setChecked] = useState(false);
  const [score, setScore] = useState(0);
  const [attempts, setAttempts] = useState(0);
  const [recording, setRecording] = useState(false);
  const [audioUrl, setAudioUrl] = useState('');
  const recorderRef = React.useRef(null);
  const streamRef = React.useRef(null);
  const chunksRef = React.useRef([]);
  const phrase = interviewPhrases[index];
  const move = direction => { setIndex((index + direction + interviewPhrases.length) % interviewPhrases.length); };
  const makeChallenge = () => {
    const correct = interviewPhrases[Math.floor(Math.random() * interviewPhrases.length)];
    const others = interviewPhrases.filter(item => item.ko !== correct.ko).sort(() => Math.random() - 0.5).slice(0, 3);
    setChallenge({ correct, options: [correct, ...others].sort(() => Math.random() - 0.5) });
    setSelected(null); setChecked(false);
  };
  const checkChallenge = () => {
    if (selected === null || checked || !challenge) return;
    setChecked(true); setAttempts(value => value + 1);
    if (selected === challenge.correct.ko) setScore(value => value + 1);
  };
  const startRecording = async () => {
    if (!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder) { notify('Is browser mein recording support nahi hai'); return; }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;
      const recorder = new MediaRecorder(stream);
      recorderRef.current = recorder;
      chunksRef.current = [];
      recorder.ondataavailable = event => { if (event.data.size) chunksRef.current.push(event.data); };
      recorder.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: recorder.mimeType || 'audio/webm' });
        if (audioUrl) URL.revokeObjectURL(audioUrl);
        setAudioUrl(URL.createObjectURL(blob));
        stream.getTracks().forEach(track => track.stop());
      };
      recorder.start(); setRecording(true); setAudioUrl('');
    } catch { notify('Microphone access nahi mila. Browser settings check karein.'); }
  };
  const stopRecording = () => { if (recorderRef.current?.state === 'recording') recorderRef.current.stop(); setRecording(false); };
  useEffect(() => () => { if (recorderRef.current?.state === 'recording') recorderRef.current.stop(); streamRef.current?.getTracks().forEach(track => track.stop()); }, []);
  return <div className="view"><PageHeader eyebrow="SECOND-ROUND PREPARATION" title="Interview aur skills practice" description="Self-introduction, attitude, tools aur safety — official second-round areas ke mutabiq practice." action={<span className="header-count">{interviewPhrases.length} phrases</span>} />
    <div className="interview-grid"><section className="glass interview-phrase-card"><div className="card-heading"><div><span className="eyebrow">PHRASE {index + 1} / {interviewPhrases.length}</span><h3>Apni awaz mein bolo</h3></div><button className="icon-btn" onClick={() => speak(phrase.ko)} aria-label="Listen to interview phrase"><Icon name="volume" /></button></div><div className="interview-korean">{phrase.ko}</div><p className="dialogue-roman">{phrase.roman}</p><p className="dialogue-urdu">{phrase.urdu}</p><p className="dialogue-note">{phrase.english} · {phrase.note}</p><div className="flashcard-controls"><button className="icon-btn" onClick={() => move(-1)} aria-label="Previous phrase"><Icon name="back" /></button><span>{index + 1} / {interviewPhrases.length}</span><button className="icon-btn" onClick={() => move(1)} aria-label="Next phrase"><Icon name="arrow" /></button></div></section>
      <section className="glass voice-card"><span className="eyebrow">VOICE PRACTICE</span><h3>Aapka self-introduction</h3><p>Apna naam aur background badal kar phrase bolo, phir apni awaz suno.</p><div className="voice-actions"><button className={`btn ${recording ? 'btn-danger' : 'btn-primary'}`} onClick={recording ? stopRecording : startRecording}><Icon name={recording ? 'x' : 'play'} size={17} />{recording ? 'Stop recording' : 'Record my voice'}</button>{audioUrl && <audio controls src={audioUrl} aria-label="Your recorded introduction" />}</div><p className="settings-note">Recording browser mein hi rehti hai; isay kisi server par upload nahi kiya jata.</p></section></div>
    <section className="glass interview-quiz"><div className="card-heading"><div><span className="eyebrow">INTERVIEW DRILL</span><h3>Kya kahenge?</h3></div>{challenge && <span className="status-badge">{score}/{attempts} correct</span>}</div>{!challenge ? <div className="empty-state"><Icon name="chat" size={28} /><h3>Ek chhota challenge</h3><p>Urdu prompt padho aur sahi Korean phrase chuno.</p><button className="btn btn-primary" onClick={makeChallenge}>Challenge shuru karein <Icon name="arrow" size={17} /></button></div> : <><p className="quiz-prompt">{challenge.correct.urdu}</p><div className="options-list">{challenge.options.map((option, optionIndex) => { const isCorrect = option.ko === challenge.correct.ko; const isSelected = selected === option.ko; const state = checked ? isCorrect ? 'correct' : isSelected ? 'wrong' : '' : isSelected ? 'selected' : ''; return <button key={option.ko} className={`option-button ${state}`} disabled={checked} onClick={() => setSelected(option.ko)}><span className="option-letter">{String.fromCharCode(65 + optionIndex)}</span><span className="option-text">{option.ko}<small>{option.english}</small></span>{checked && isCorrect && <Icon name="check" size={19} />}</button>; })}</div>{checked && <div className={`answer-feedback ${selected === challenge.correct.ko ? 'success' : 'error'}`}><div><strong>{selected === challenge.correct.ko ? 'Sahi jawab!' : 'Dobara suno aur practice karo'}</strong><p>{challenge.correct.ko} — {challenge.correct.english}</p></div></div>}<div className="question-actions">{!checked ? <button className="btn btn-primary" disabled={selected === null} onClick={checkChallenge}>Jawab check karein</button> : <button className="btn btn-primary" onClick={makeChallenge}>Agla challenge <Icon name="arrow" size={17} /></button>}</div></>}</section>
    <div className="info-banner"><Icon name="shield" /><div><strong>Official interview bhi verify karein</strong><p>HRD Korea ke mutabiq second round mein physical fitness, interview aur basic skills ho sakte hain. Selection aur visa alag process hain; is page se koi outcome guarantee nahi hota.</p></div></div>
  </div>;
}

function AITutor({ notify }) {
  const [model, setModel] = useState(aiModels[0].id);
  const [messages, setMessages] = useState([{ role: 'assistant', content: 'Assalam-o-alaikum! Main aapka Korean tutor hoon. Hangul, grammar, construction words ya interview — kya practice karein? Roman Urdu mein bhi pooch sakte hain.' }]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const chatEndRef = React.useRef(null);
  useEffect(() => { chatEndRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages, loading]);
  const send = async (text = input) => {
    const clean = text.trim();
    if (!clean || loading) return;
    const nextMessages = [...messages, { role: 'user', content: clean }];
    setMessages(nextMessages); setInput(''); setLoading(true);
    try {
      const response = await fetch('/api/ai/tutor', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ model, messages: nextMessages }) });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Tutor abhi available nahi hai');
      setMessages([...nextMessages, { role: 'assistant', content: data.reply, model: data.model }]);
      if (data.fallback) notify(`Default model unavailable tha; ${data.model} use kiya gaya`);
    } catch (error) {
      setMessages([...nextMessages, { role: 'assistant', content: `Maaf kijiye, abhi tutor connect nahi ho paya. ${error.message} API key AI Studio Secrets mein check karein.` }]);
    } finally { setLoading(false); }
  };
  const quickPrompts = ['Hangul samjhaiye', 'Rebar ke 5 words dijiye', 'Mock interview shuru karein', 'Urdu mein grammar samjhaiye'];
  return <div className="view tutor-view"><PageHeader eyebrow="SERVER-SIDE AI TUTOR" title="Aapka Korean study partner" description="Roman Urdu, English ya simple Korean mein poochhein. AI key server par secure rahti hai." action={<span className="header-count"><Icon name="lock" size={14} /> Secret protected</span>} />
    <div className="tutor-layout"><section className="glass tutor-chat"><div className="tutor-chat-top"><div><span className="status-dot" /><strong>Korean EPS Tutor</strong><small>{model}</small></div><button className="text-button" onClick={() => setMessages([{ role: 'assistant', content: 'Naya chat shuru. Hangul, grammar, construction words ya interview — kya practice karein?' }])}><Icon name="rotate" size={15} /> Naya chat</button></div><div className="chat-messages" aria-live="polite">{messages.map((message, messageIndex) => <div key={messageIndex} className={`chat-message ${message.role}`}><span className="chat-avatar">{message.role === 'assistant' ? '한' : 'A'}</span><div><p>{message.content}</p>{message.model && <small>{message.model}</small>}</div></div>)}{loading && <div className="chat-message assistant"><span className="chat-avatar">한</span><div className="typing">Tutor soch raha hai…</div></div>}<div ref={chatEndRef} /></div><div className="quick-prompts">{quickPrompts.map(prompt => <button key={prompt} onClick={() => send(prompt)} disabled={loading}>{prompt}</button>)}</div><form className="chat-composer" onSubmit={event => { event.preventDefault(); send(); }}><textarea value={input} onChange={event => setInput(event.target.value)} onKeyDown={event => { if (event.key === 'Enter' && !event.shiftKey) { event.preventDefault(); send(); } }} placeholder="Apna sawal likhein…" rows={2} aria-label="Message AI tutor" /><button className="btn btn-primary" type="submit" disabled={!input.trim() || loading}><Icon name="send" size={18} /> Bhejiye</button></form></section>
      <aside className="tutor-side"><section className="glass settings-card"><div className="card-heading"><div><span className="eyebrow">MODEL</span><h3>Tutor configuration</h3></div><Icon name="settings" /></div><label className="model-label" htmlFor="tutor-model">AI model</label><select id="tutor-model" value={model} onChange={event => setModel(event.target.value)}>{aiModels.map(item => <option key={item.id} value={item.id}>{item.label} — {item.id}</option>)}</select><p className="settings-note">Default: <strong>MiniMax-M3.1-Flash</strong>. Fallbacks: <strong>deepseek-v4.1-flash-1214</strong> aur <strong>qwen3.6-flash</strong>. Model availability aur Korean quality test karni zaruri hai.</p></section><section className="glass settings-card"><span className="eyebrow">HOW IT WORKS</span><h3>Safe by design</h3><div className="goal-check"><Icon name="lock" size={15} /> Key sirf server environment variable</div><div className="goal-check"><Icon name="check" size={15} /> Browser sirf /api/ai/tutor call karta hai</div><div className="goal-check"><Icon name="check" size={15} /> Koi key chat ya page source mein nahi</div><p className="settings-note">AI jawab practice support hai, official HRD material nahi. Score, passing, selection ya visa ki guarantee nahi hai.</p></section></aside></div>
  </div>;
}

function Settings({ theme, setTheme, settings, setSettings, progress, onReset }) {
  return <div className="view"><PageHeader eyebrow="PREFERENCES" title="Settings" description="Apna experience personalize karein. Progress is browser mein local save hota hai." />
    <div className="settings-layout"><section className="glass settings-card"><div className="card-heading"><div><span className="eyebrow">APPEARANCE</span><h3>Theme</h3></div><Icon name="sun" /></div><div className="theme-options">{THEMES.map(item => <button key={item.id} className={theme === item.id ? 'active' : ''} onClick={() => setTheme(item.id)}><span className={`theme-preview ${item.id}`}><i /><i /><i /></span><span><Icon name={item.icon} size={17} />{item.label}</span>{theme === item.id && <Icon name="check" size={16} />}</button>)}</div></section>
      <section className="glass settings-card"><div className="card-heading"><div><span className="eyebrow">STUDY PLAN</span><h3>Daily goal</h3></div><Icon name="clock" /></div><div className="setting-row"><div><strong>Minutes per day</strong><p>Dashboard mein aapka daily rhythm update hoga.</p></div><select value={settings.dailyGoal} onChange={event => setSettings({ ...settings, dailyGoal: Number(event.target.value) })}><option value={30}>30 min</option><option value={45}>45 min</option><option value={60}>60 min</option></select></div><div className="setting-row"><div><strong>Romanization</strong><p>Korean words ke neeche roman spelling dikhayein.</p></div><button className={`toggle ${settings.showRomanization ? 'on' : ''}`} onClick={() => setSettings({ ...settings, showRomanization: !settings.showRomanization })} aria-pressed={settings.showRomanization}><span /></button></div><div className="setting-row"><div><strong>Urdu translations</strong><p>Lessons mein Urdu meanings dikhayein.</p></div><button className={`toggle ${settings.showUrdu ? 'on' : ''}`} onClick={() => setSettings({ ...settings, showUrdu: !settings.showUrdu })} aria-pressed={settings.showUrdu}><span /></button></div></section>
      <section className="glass settings-card"><div className="card-heading"><div><span className="eyebrow">YOUR DATA</span><h3>Progress</h3></div><Icon name="layers" /></div><div className="data-stats"><div><strong>{(progress.completed || []).length}</strong><span>lessons complete</span></div><div><strong>{progress.minutes || 0}</strong><span>minutes studied</span></div><div><strong>{(progress.knownCards || []).length}</strong><span>known cards</span></div></div><button className="btn btn-danger" onClick={onReset}><Icon name="trash" size={17} /> Reset all progress</button><p className="settings-note">Is se lessons, streak, quiz score aur flashcard status reset honge. Is browser ka local data clear hoga.</p></section>
      <section className="glass settings-card about-card"><span className="brand-mark"><span>한</span><i /></span><div><span className="eyebrow">ABOUT THIS APP</span><h3>Korean EPS Academy</h3><p>Roman Urdu interface ke saath beginner-friendly 8-week plan. Official test rules, dates aur eligibility ke liye hamesha HRD Korea / OEC notices verify karein.</p><p className="settings-note">Practice questions original learning material hain — official EPS-TOPIK exam questions nahi.</p></div></section>
    </div>
  </div>;
}

function WordSheet({ word, onClose, speak }) {
  useEffect(() => {
    const onKey = event => { if (event.key === 'Escape') onClose(); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [onClose]);
  if (!word) return null;
  return <div className="sheet-backdrop" onClick={onClose}><section className="word-sheet" role="dialog" aria-modal="true" aria-label={`${word.ko} word details`} onClick={event => event.stopPropagation()}><div className="sheet-handle" /><div className="sheet-header"><div><span className="eyebrow">WORD LOOKUP</span><h2 className="sheet-korean">{word.ko}</h2>{word.roman && <p className="sheet-roman">{word.roman}</p>}</div><button className="icon-btn" onClick={onClose} aria-label="Close word details"><Icon name="x" /></button></div><div className="sheet-meaning"><span>URDU</span><strong>{word.urdu || '—'}</strong>{word.english && <p>{word.english}</p>}</div><div className="sheet-actions"><button className="btn btn-primary" onClick={() => speak(word.ko)}><Icon name="volume" size={18} /> Korean suno</button><button className="btn btn-secondary" onClick={onClose}>Close</button></div><p className="sheet-note">Tip: word ko zor se bolne ki practice karein, sirf padhein nahi.</p></section></div>;
}

export default function App() {
  const [route, setRoute] = useState(currentRoute);
  const [theme, setTheme] = useStoredState('eps-theme', 'light');
  const [settings, setSettings] = useStoredState('eps-settings', { dailyGoal: 45, showRomanization: true, showUrdu: true });
  const [progress, setProgress] = useStoredState('eps-progress', DEFAULT_PROGRESS);
  const [word, setWord] = useState(null);
  const [toast, setToast] = useState('');
  const toastTimer = React.useRef(null);

  useEffect(() => {
    const onHash = () => setRoute(currentRoute());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'light' ? '#f4f7fb' : theme === 'night' ? '#0c111b' : '#000000');
  }, [theme]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [route]);

  const navigate = path => { window.location.hash = `#/${path}`; if (currentRoute() === path) setRoute(path); };
  const notify = message => {
    setToast(message);
    window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(''), 3200);
  };
  const speak = text => {
    if (!text || !('speechSynthesis' in window)) { notify('Is browser mein audio support nahi hai'); return; }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'ko-KR';
    utterance.rate = 0.82;
    utterance.pitch = 1;
    const voice = window.speechSynthesis.getVoices().find(item => item.lang.toLowerCase().startsWith('ko'));
    if (voice) utterance.voice = voice;
    window.speechSynthesis.speak(utterance);
  };
  const openWord = item => {
    const normalized = typeof item === 'string' ? vocabulary.find(v => v.ko === item) || { ko: item, roman: '', urdu: '' } : item;
    setWord(normalized);
  };
  const markStudying = (minutes = 0) => {
    setProgress(previous => {
      const today = dateKey();
      const yesterday = new Date(); yesterday.setDate(yesterday.getDate() - 1);
      const streak = previous.lastStudy === today ? (previous.streak || 1) : previous.lastStudy === dateKey(yesterday) ? (previous.streak || 1) + 1 : 1;
      return { ...previous, lastStudy: today, streak, minutes: (previous.minutes || 0) + minutes };
    });
  };
  const toggleComplete = lesson => {
    const completed = progress.completed || [];
    if (completed.includes(lesson.id)) {
      setProgress({ ...progress, completed: completed.filter(id => id !== lesson.id) });
      notify('Lesson incomplete mark hua');
      return;
    }
    markStudying(lesson.duration);
    setProgress(previous => ({ ...previous, completed: [...new Set([...(previous.completed || []), lesson.id])] }));
    notify(`${lesson.title} complete! ${lesson.duration} minutes add hue`);
  };
  const toggleWeek = key => {
    if (key.startsWith('week-')) {
      const week = key.replace('week-', '');
      const allTaskKeys = roadmap.find(item => String(item.week) === week)?.tasks.map((_, index) => `${week}-${index}`) || [];
      const isDone = progress.weekChecks?.[`week-${week}`] || allTaskKeys.every(taskKey => progress.weekChecks?.[taskKey]);
      const nextChecks = { ...(progress.weekChecks || {}) };
      if (isDone) { delete nextChecks[`week-${week}`]; allTaskKeys.forEach(taskKey => delete nextChecks[taskKey]); }
      else { nextChecks[`week-${week}`] = true; allTaskKeys.forEach(taskKey => { nextChecks[taskKey] = true; }); }
      setProgress({ ...progress, weekChecks: nextChecks });
      return;
    }
    const nextChecks = { ...(progress.weekChecks || {}), [key]: !progress.weekChecks?.[key] };
    const week = key.split('-')[0];
    if (!nextChecks[key]) delete nextChecks[`week-${week}`];
    setProgress({ ...progress, weekChecks: nextChecks });
  };
  const toggleDay = day => {
    const current = Boolean(progress.dayChecks?.[day]);
    const nextValue = !current;
    setProgress(previous => {
      const dayChecks = { ...(previous.dayChecks || {}), [day]: nextValue };
      if (!nextValue) delete dayChecks[day];
      return { ...previous, dayChecks };
    });
    if (nextValue) markStudying(5);
    notify(nextValue ? `Day ${day} complete — achhi consistency!` : `Day ${day} pending mark hua`);
  };
  const updateKnown = (ko, value) => {
    const current = progress.knownCards || [];
    setProgress({ ...progress, knownCards: value ? [...new Set([...current, ko])] : current.filter(item => item !== ko) });
  };
  const resetProgress = () => {
    if (window.confirm('Poora progress reset karna hai? Isse lessons, streak aur scores clear honge.')) {
      setProgress(DEFAULT_PROGRESS);
      notify('Progress reset ho gayi');
    }
  };
  const cycleTheme = () => setTheme(THEMES[(THEMES.findIndex(item => item.id === theme) + 1) % THEMES.length].id);

  const [view, param] = route.split('/');
  const completedCount = (progress.completed || []).length;
  const planPercent = Math.round((completedCount / lessons.length) * 100);

  let content;
  if (view === 'lesson') content = <LessonDetail id={param} progress={progress} navigate={navigate} openWord={openWord} speak={speak} settings={settings} onToggleComplete={toggleComplete} />;
  else if (view === 'lessons') content = <Lessons progress={progress} navigate={navigate} />;
  else if (view === 'daily') content = <DailyPlan progress={progress} navigate={navigate} onToggleDay={toggleDay} speak={speak} settings={settings} />;
  else if (view === 'practice') content = <Practice progress={progress} navigate={navigate} speak={speak} onFinishQuiz={score => setProgress(previous => ({ ...previous, quizBest: Math.max(previous.quizBest || 0, score) }))} onKnown={updateKnown} notify={notify} />;
  else if (view === 'interview') content = <Interview speak={speak} notify={notify} />;
  else if (view === 'tutor') content = <AITutor notify={notify} />;
  else if (view === 'roadmap') content = <Roadmap progress={progress} navigate={navigate} onToggleWeek={toggleWeek} />;
  else if (view === 'resources') content = <Resources notify={notify} />;
  else if (view === 'settings') content = <Settings theme={theme} setTheme={setTheme} settings={settings} setSettings={setSettings} progress={progress} onReset={resetProgress} />;
  else content = <Dashboard progress={progress} settings={settings} navigate={navigate} openWord={openWord} />;

  return <div className="app-shell">
    <div className="ambient ambient-one" /><div className="ambient ambient-two" />
    <Sidebar view={view} navigate={navigate} />
    <div className="main-column"><Topbar view={view} theme={theme} cycleTheme={cycleTheme} navigate={navigate} progress={progress} /><main className="main-content" key={route}>{content}</main></div>
    <BottomNav view={view} navigate={navigate} />
    <WordSheet word={word} onClose={() => setWord(null)} speak={speak} />
    {toast && <div className="toast" role="status"><Icon name="check" size={17} />{toast}</div>}
    <div className="sr-only" aria-live="polite">Plan progress {planPercent} percent</div>
  </div>;
}
````

### `src/data.js`

````javascript
export const aiModels = [
  { id: 'MiniMax-M3.1-Flash', label: 'MiniMax M3.1 Flash · default', note: 'Fast tutoring default' },
  { id: 'MiniMax-M3', label: 'MiniMax M3', note: 'Alternative' },
  { id: 'MiniMax-M4', label: 'MiniMax M4', note: 'Alternative' },
  { id: 'deepseek-v4-flash', label: 'DeepSeek V4 Flash', note: 'Alternative' },
  { id: 'deepseek-v4-pro', label: 'DeepSeek V4 Pro', note: 'Alternative' },
  { id: 'deepseek-v4.1-flash', label: 'DeepSeek V4.1 Flash', note: 'Alternative' },
  { id: 'deepseek-v4.1-flash-1017', label: 'DeepSeek V4.1 Flash 1017', note: 'Alternative' },
  { id: 'deepseek-v4.1-flash-1214', label: 'DeepSeek V4.1 Flash 1214 · fallback', note: 'Fallback' },
  { id: 'glm-5', label: 'GLM 5', note: 'Alternative' },
  { id: 'glm-5.1', label: 'GLM 5.1', note: 'Alternative' },
  { id: 'glm-5.2', label: 'GLM 5.2', note: 'Alternative' },
  { id: 'glm-5.3', label: 'GLM 5.3', note: 'Alternative' },
  { id: 'glm-5.3-flash', label: 'GLM 5.3 Flash', note: 'Alternative' },
  { id: 'kimi-k2.5', label: 'Kimi K2.5', note: 'Alternative' },
  { id: 'kimi-k2.7-code', label: 'Kimi K2.7 Code', note: 'Alternative' },
  { id: 'kimi-k3', label: 'Kimi K3', note: 'Alternative' },
  { id: 'kimi-k3.1-pro', label: 'Kimi K3.1 Pro', note: 'Alternative' },
  { id: 'qwen3.5-plus', label: 'Qwen 3.5 Plus', note: 'Alternative' },
  { id: 'qwen3.6-flash', label: 'Qwen 3.6 Flash · fallback', note: 'Fallback' },
  { id: 'qwen3.7-flash', label: 'Qwen 3.7 Flash', note: 'Alternative' },
  { id: 'qwen3.7-max', label: 'Qwen 3.7 Max', note: 'Alternative' },
  { id: 'qwen3.7-plus', label: 'Qwen 3.7 Plus', note: 'Alternative' },
  { id: 'qwen3.8-flash', label: 'Qwen 3.8 Flash', note: 'Alternative' },
  { id: 'qwen3.8-max', label: 'Qwen 3.8 Max', note: 'Alternative' },
  { id: 'qwen3.8-max-0902', label: 'Qwen 3.8 Max 0902', note: 'Alternative' },
  { id: 'qwen4-max', label: 'Qwen 4 Max', note: 'Alternative' },
];

export const lessons = [
  {
    id: 'hangul', week: 1, title: 'Hangul: pehle parhna sikho', titleEn: 'Hangul foundations', category: 'Hangul', duration: 40, level: 'Beginner', cover: '한', color: '#0a84ff',
    summary: 'Korean letters pehchaano, syllables jodo aur pehle practical words padho.',
    source: 'Original Roman Urdu explanation aligned with the EPS-TOPIK syllabus. Structural reference: University of Iowa Beginning Korean 1 (CC BY-NC 4.0).',
    official: 'https://iro.uiowa.edu/esploro/outputs/textbook/Beginning-Korean-1/9984266053302771',
    blocks: [
      { type: 'text', heading: 'Hangul kya hai?', body: 'Korean alphabet ko Hangul kehte hain. Pehle 2–3 din sirf letters aur syllables parho; phir poore words padhne lagoge. Har syllable ek chhota block hota hai.' },
      { type: 'words', heading: 'Consonants', items: [
        { ko: 'ㄱ', roman: 'g / k', urdu: 'گ / ک' }, { ko: 'ㄴ', roman: 'n', urdu: 'ن' }, { ko: 'ㄷ', roman: 'd / t', urdu: 'د / ت' },
        { ko: 'ㄹ', roman: 'r / l', urdu: 'ر / ل' }, { ko: 'ㅁ', roman: 'm', urdu: 'م' }, { ko: 'ㅂ', roman: 'b / p', urdu: 'ب / پ' },
      ] },
      { type: 'words', heading: 'Vowels', items: [
        { ko: 'ㅏ', roman: 'a', urdu: 'ا' }, { ko: 'ㅓ', roman: 'eo', urdu: 'اے' }, { ko: 'ㅗ', roman: 'o', urdu: 'او' },
        { ko: 'ㅜ', roman: 'u', urdu: 'او' }, { ko: 'ㅣ', roman: 'i', urdu: 'ای' },
      ] },
      { type: 'dialogue', ko: '안녕하세요', roman: 'Annyeonghaseyo', urdu: 'السلام علیکم / آپ کیسے ہیں؟', note: 'Hello. Pehle is word ka audio suno, phir apni awaz mein bolo.' },
      { type: 'text', heading: 'Yaad rakhne ka rule', body: 'Consonant + vowel milkar syllable banate hain. Agar akhir mein consonant ho to use 배침 (batchim) kehte hain. Sirf parhne ki practice cukup nahi; likhna bhi zaroori hai.' },
    ],
    vocab: ['안녕하세요', '감사합니다', '죄송합니다', '네', '아니요', '한', '국', '어'],
  },
  {
    id: 'hangul-practice', week: 1, title: 'Hangul writing aur syllable practice', titleEn: 'Hangul writing and syllables', category: 'Hangul', duration: 35, level: 'Beginner', cover: '국', color: '#36a5ff',
    summary: 'Block likhne, batchim pehchanne aur chhote Korean words padhne ki practice.',
    source: 'Original practice based on beginner Hangul principles; use with the official textbook or University of Iowa OER.',
    official: 'https://web.sas.upenn.edu/ys-korean/',
    blocks: [
      { type: 'words', heading: 'Syllable blocks', items: [
        { ko: '한', roman: 'han', urdu: 'ایک syllable' }, { ko: '국', roman: 'guk', urdu: 'country' }, { ko: '어', roman: 'eo', urdu: 'a vowel sound' },
        { ko: '는', roman: 'neun', urdu: 'topic particle' }, { ko: '사', roman: 'sa', urdu: 'person / four' }, { ko: '람', roman: 'ram', urdu: 'part of 사람' },
      ] },
      { type: 'dialogue', ko: '한국어 공부해요.', roman: 'Hangugeo gongbu-hae-yo.', urdu: 'میں Korean parh رہا/رہی ہوں۔', note: '한국어 = Korean language; 공부해요 = study.' },
      { type: 'grammar', heading: 'Batchim kya hai?', body: 'Syllable ke akhir mein aane wale consonant ko batchim kehte hain. Pehle batchim ko dhyan se suno; isse listening mein similar sounds alag karne mein madad milti hai.' },
      { type: 'text', heading: 'Aaj ka challenge', body: 'Panch syllables likho, unka audio suno aur phir flashcards mein review karo. Galti ho to uss din dobara practice karo.' },
    ],
    vocab: ['한국어', '공부해요', '한', '국', '어', '는', '사람'],
  },
  {
    id: 'greetings', week: 2, title: 'Greetings aur polite phrases', titleEn: 'Greetings and polite phrases', category: 'Daily life', duration: 40, level: 'Beginner', cover: '안', color: '#5e5ce6',
    summary: 'Hello, thank you, sorry aur polite requests ko context ke saath samjho.',
    source: 'Original beginner lesson. Common phrases are also covered in the University of Iowa and You Speak Korean OER textbooks.',
    official: 'https://iro.uiowa.edu/esploro/outputs/textbook/Beginning-Korean-1/9984266053302771',
    blocks: [
      { type: 'dialogue', ko: '안녕하세요. 저는 Ahmed입니다.', roman: 'Annyeonghaseyo. Jeoneun Ahmed-ibnida.', urdu: 'السلام علیکم۔ میں احمد ہوں۔', note: 'Apna naam badal kar isi pattern mein bol sakte ho.' },
      { type: 'words', heading: 'Useful phrases', items: [
        { ko: '감사합니다', roman: 'Gamsahamnida', urdu: 'شکریہ' }, { ko: '죄송합니다', roman: 'Joesong-hamnida', urdu: 'معاف کیجیے' },
        { ko: '만나서 반가워요', roman: 'Man-naseo bangawa-yo', urdu: 'آپ سے مل کر خوشی ہوئی' }, { ko: '잘 부탁드립니다', roman: 'Jal butak-deuribnida', urdu: 'براہ کرم / مہربانی' },
      ] },
      { type: 'grammar', heading: '입니다 / 입니까?', body: '입니다 polite statement ke liye use hota hai. 입니까? question banata hai. Example: 저는 Ahmed입니다. / 저는 Ahmed입니까?' },
      { type: 'text', heading: 'Context matters', body: 'Formal workplace mein polite endings use karo. Friend ke saath informal form alag hoti hai; EPS interview mein polite Korean sab se pehle practice karo.' },
    ],
    vocab: ['안녕하세요', '저는', '감사합니다', '죄송합니다', '만나서 반가워요', '잘 부탁드립니다'],
  },
  {
    id: 'introduction', week: 2, title: 'Apna introduction Korean mein', titleEn: 'Introduce yourself', category: 'Daily life', duration: 45, level: 'Beginner', cover: '제', color: '#7c6cf2',
    summary: 'Naam, country, background aur सीखने ka intention batane ka simple template.',
    source: 'Original interview-ready self-introduction template; official second-round interview also values attitude and safety awareness.',
    official: 'https://epstopik.hrdkorea.or.kr/epstopik/skill/SkillTest.do?lang=en',
    blocks: [
      { type: 'dialogue', ko: '안녕하세요. 저는 Ahmed입니다. 파키스탄에서 왔습니다.', roman: 'Annyeonghaseyo. Jeoneun Ahmed-ibnida. Pakiseut-an-eseo was-seubnida.', urdu: 'السلام علیکم۔ میں احمد ہوں۔ میں پاکستان سے آیا/آئی ہوں۔', note: 'Country ka naam apne hisaab se badlo.' },
      { type: 'words', heading: 'Introduction words', items: [
        { ko: '제 이름은', roman: 'Je i-reumeun', urdu: 'मेरा नाम' }, { ko: '어디에서', roman: 'E-odi-eseo', urdu: 'کہاں سے' },
        { ko: '사람', roman: 'saram', urdu: 'انسان / فرد' }, { ko: '처음', roman: 'cheo-um', urdu: 'پہلی بار' },
      ] },
      { type: 'grammar', heading: 'from / at', body: '에서 = place/action ka location. 파키스탄에서 = Pakistan se. 현장에 = worksite par.' },
      { type: 'text', heading: '30-second practice', body: 'Apna naam, country aur “main seekhne wala hoon” likho. Phir audio ke saath 3 baar bolo. Interview ke liye ye template kaafi helpful hai.' },
    ],
    vocab: ['제 이름은', '어디에서', '사람', '처음', '파키스탄', '현장', '열심히'],
  },
  {
    id: 'grammar', week: 3, title: 'Essential grammar particles', titleEn: 'The three particles you need', category: 'Grammar', duration: 45, level: 'Beginner', cover: '은', color: '#21c063',
    summary: '은/는, 이/가 aur 을/를 ko simple examples ke saath samjho.',
    source: 'Original grammar explanation aligned with beginner Korean and EPS-TOPIK vocabulary/grammar criteria.',
    official: 'https://epstopik.hrdkorea.or.kr/epstopik/abot/exam/selectStandardDesc.do?lang=en',
    blocks: [
      { type: 'grammar', heading: '은 / 는 — topic', body: 'Sentence ka topic “as for…” dikhata hai. Example: 나는 학생입니다. — Main student hoon.' },
      { type: 'grammar', heading: '이 / 가 — subject', body: 'Jo cheez sentence ka subject hai. Example: 철근이 중요합니다. — Rebar important hai.' },
      { type: 'grammar', heading: '을 / 를 — object', body: 'Jo cheez action ka object hai. Example: 공구를 사요. — Main tools kharidta hoon.' },
      { type: 'dialogue', ko: '철근이 중요합니다.', roman: 'Cheolgeuni jung-yohamnida.', urdu: 'ریبار اہم ہے۔', note: 'Construction se related pehla sentence.' },
      { type: 'text', heading: 'Practice tip', body: 'Har particle ke teen examples likho. Sirf yaad karne ke bajaye apne words badal kar bolne ki koshish karo.' },
    ],
    vocab: ['나는', '학생', '철근이', '중요합니다', '공구를', '사요', '은', '는', '이', '가'],
  },
  {
    id: 'polite-commands', week: 3, title: 'Please, commands aur negative forms', titleEn: 'Requests, commands and negation', category: 'Grammar', duration: 45, level: 'Elementary', cover: '요', color: '#38bdf8',
    summary: '주세요, 하세요 aur 마세요 ko worksite instructions ke saath samjho.',
    source: 'Original workplace-language lesson aligned with EPS-TOPIK conversation and instruction comprehension.',
    official: 'https://epstopik.hrdkorea.or.kr/epstopik/abot/exam/selectStandardDesc.do?lang=en',
    blocks: [
      { type: 'words', heading: 'Polite endings', items: [
        { ko: '주세요', roman: 'ju-se-yo', urdu: 'दीजिए / Please give' }, { ko: '하세요', roman: 'ha-se-yo', urdu: 'कीजिए' },
        { ko: '마세요', roman: 'ma-se-yo', urdu: 'نہ کریں' }, { ko: '천천히', roman: 'cheon-cheon-hi', urdu: 'آہستہ' },
      ] },
      { type: 'dialogue', ko: '도구를 준비하세요.', roman: 'Do-gu-leul jun-bi-ha-se-yo.', urdu: 'औजार تیار کریں।' },
      { type: 'dialogue', ko: '여기서 사진을 찍지 마세요.', roman: 'Ye-gi-seo sa-jin-eul jjik-ji ma-se-yo.', urdu: 'یہاں تصویر نہ لیں।' },
      { type: 'grammar', heading: '-지 마세요', body: '-지 마세요 = “do not …”. Example: 위험해서 들어가지 마세요. — Khatre ki jagah andar na jao.' },
      { type: 'text', heading: 'Listening clue', body: 'Command mein अक्सर please / please stop / do not ka matlab hota hai. Pehle verb ko pakdo, phir object ko.' },
    ],
    vocab: ['주세요', '하세요', '마세요', '천천히', '다시', '조심해서', '준비하세요', '멈추세요'],
  },
  {
    id: 'daily', week: 4, title: 'Daily life aur time words', titleEn: 'Everyday Korean and time', category: 'Daily life', duration: 45, level: 'Beginner', cover: '내', color: '#ff9f0a',
    summary: 'Today, tomorrow, yesterday aur simple daily sentences.',
    source: 'Original daily-life lesson aligned with EPS-TOPIK everyday communication criteria.',
    official: 'https://epstopik.hrdkorea.or.kr/epstopik/abot/exam/selectTopikDesc.do?lang=en',
    blocks: [
      { type: 'words', heading: 'Time words', items: [
        { ko: '오늘', roman: 'oneul', urdu: 'آج' }, { ko: '내일', roman: 'nae-il', urdu: 'کل (آنے والا)' },
        { ko: '어제', roman: 'eoje', urdu: 'گزشتہ کل' }, { ko: '지금', roman: 'jigeum', urdu: 'ابھی' },
      ] },
      { type: 'dialogue', ko: '내일 3시에 만나요.', roman: 'Nae-il seshi-e mannayo.', urdu: 'کل 3 بجے ملیں گے۔', note: '3시 = 3 o’clock.' },
      { type: 'words', heading: 'Days', items: [
        { ko: '월요일', roman: 'wol-yo-il', urdu: 'پیر' }, { ko: '화요일', roman: 'hwa-yo-il', urdu: 'منگل' },
        { ko: '수요일', roman: 'su-yo-il', urdu: 'بدھ' }, { ko: '목요일', roman: 'mog-yo-il', urdu: 'جمعرات' },
      ] },
      { type: 'text', heading: 'Daily habit', body: 'Rozana 10 numbers aur 5 time words ka audio practice karo. Phir apna schedule Korean mein likho.' },
    ],
    vocab: ['오늘', '내일', '어제', '지금', '월요일', '화요일', '수요일', '목요일'],
  },
  {
    id: 'time-numbers', week: 4, title: 'Numbers, time aur departure', titleEn: 'Numbers, time and departure', category: 'Daily life', duration: 45, level: 'Elementary', cover: '시', color: '#f59e0b',
    summary: '1–10 numbers, o’clock aur “n nikalkar jana” sentences.',
    source: 'Original listening/reading practice for numbers and time, a core EPS-TOPIK listening area.',
    official: 'https://epstopik.hrdkorea.or.kr/epstopik/abot/exam/selectStandardDesc.do?lang=en',
    blocks: [
      { type: 'words', heading: 'Numbers 1–10', items: [
        { ko: '하나 / 둘 / 셋 / 넷', roman: 'hana / dul / set / net', urdu: '1 / 2 / 3 / 4' },
        { ko: '다섯 / 여섯 / 일곱', roman: 'daseot / yeoseot / ilgop', urdu: '5 / 6 / 7' },
        { ko: '여덟 / 아홉 / 열', roman: 'yeodeol / ahop / yeol', urdu: '8 / 9 / 10' },
      ] },
      { type: 'dialogue', ko: '내일 아침 7시에 출발합니다.', roman: 'Nae-il achim 7seshi-e chulbal-hamnida.', urdu: 'کل صبح 7 بجے روانہ ہوں گے۔', note: '아침 = morning; 출발합니다 = depart.' },
      { type: 'grammar', heading: '시 dengan समय', body: '시 / 에 time ke saath use hota hai. 3시 = 3 o’clock; 아침 7시 = 7 बजे सुबह.' },
      { type: 'text', heading: 'Listening drill', body: 'Pehle options padho, phir audio suno. Number aur time par khas dhyan do; transcript baad mein dekho.' },
    ],
    vocab: ['하나', '둘', '셋', '넷', '다섯', '아침', '출발', '도착', '시'],
  },
  {
    id: 'workplace', week: 5, title: 'Workplace Korean basics', titleEn: 'Korean for the worksite', category: 'Workplace', duration: 50, level: 'Elementary', cover: '작', color: '#0a84ff',
    summary: 'Supervisor, tools, start, stop aur basic work instructions.',
    source: 'Original workplace Korean lesson aligned with EPS-TOPIK industrial communication and workplace culture.',
    official: 'https://epstopik.hrdkorea.or.kr/epstopik/abot/exam/selectTopikDesc.do?lang=en',
    blocks: [
      { type: 'words', heading: 'Work words', items: [
        { ko: '작업', roman: 'jak-eop', urdu: 'کام / کام کرنا' }, { ko: '감독관', roman: 'gam-dok-gwan', urdu: 'نگران / سپروائزر' },
        { ko: '도구', roman: 'do-gu', urdu: 'औजार' }, { ko: '준비', roman: 'jun-bi', urdu: 'تیاری' },
      ] },
      { type: 'dialogue', ko: '작업을 시작합니다.', roman: 'Jak-eobeul sijak-hamnida.', urdu: 'کام شروع ہو رہا ہے۔' },
      { type: 'dialogue', ko: '작業을 멈추세요.', roman: 'Jak-eobeul meom-chuse-yo.', urdu: 'کام روک دیں۔' },
      { type: 'dialogue', ko: '도구를 준비하세요.', roman: 'Do-gu-leul jun-bi-ha-se-yo.', urdu: 'औजार تیار کریں।' },
      { type: 'text', heading: 'Workplace culture', body: 'Safety pehle, instruction dhyan se suno, aur agar samajh na aaye to polite tarike se poochho: “다시 말씀해 주세요” — please repeat.' },
    ],
    vocab: ['작업', '감독관', '도구', '준비', '시작', '멈춤', '주의', '확인'],
  },
  {
    id: 'work-instructions', week: 5, title: 'Work instructions aur reporting', titleEn: 'Work instructions and reporting', category: 'Workplace', duration: 50, level: 'Elementary', cover: '報', color: '#0ea5e9',
    summary: 'Prepare, check, stop aur report karne wale short instructions.',
    source: 'Original worksite instruction lesson; official interview also tests instruction execution and safety awareness.',
    official: 'https://epstopik.hrdkorea.or.kr/epstopik/skill/SkillTest.do?lang=en',
    blocks: [
      { type: 'words', heading: 'Action words', items: [
        { ko: '시작', roman: 'sijak', urdu: 'شروع' }, { ko: '멈춤', roman: 'meom-chum', urdu: 'رکنا' },
        { ko: '확인', roman: 'hwag-in', urdu: 'چیک / تصدیق' }, { ko: '보고', roman: 'bo-go', urdu: 'رپورٹ' },
      ] },
      { type: 'dialogue', ko: '작업이 끝나면 보고하세요.', roman: 'Jak-eopi kkun-na-myeon bo-go-ha-se-yo.', urdu: 'کام ختم ہونے پر رپورٹ کریں।' },
      { type: 'dialogue', ko: '이 도구를 조심해서 쓰세요.', roman: 'I do-gu-leul jo-sim-hae-seo sseu-se-yo.', urdu: 'اس औजार को احتیاط سے استعمال کریں।' },
      { type: 'grammar', heading: '하면 / 하면?', body: '-면 / -으면 = “if / when”. 작업이 끝나면 = when work is finished.' },
      { type: 'text', heading: 'Interview connection', body: 'Tool use karte waqt instruction sunna, safety check karna aur report karna — ye teen cheezein interview mein bhi important hain.' },
    ],
    vocab: ['시작', '멈춤', '확인', '보고', '끝나다', '조심해서', '도구', '안전'],
  },
  {
    id: 'construction', week: 6, title: 'Construction / civil vocabulary', titleEn: 'Construction and civil vocabulary', category: 'Construction', duration: 55, level: 'Elementary', cover: '철', color: '#ff9f0a',
    summary: 'Aapke civil background ke saath rebar, concrete, scaffolding aur tools.',
    source: 'Original civil vocabulary lesson. Industry terms should also be checked against the current official EPS-TOPIK textbook.',
    official: 'https://epstopik.hrdkorea.or.kr/epstopik/book/std/standardBookList.do?lang=en',
    blocks: [
      { type: 'words', heading: 'Civil essentials', items: [
        { ko: '건설', roman: 'geon-seol', urdu: 'تعمیر / تعمیرات' }, { ko: '공사', roman: 'gong-sa', urdu: 'تعمیری کام' },
        { ko: '철근', roman: 'cheol-geun', urdu: 'ریبار / اسٹیل بار' }, { ko: '콘크리트', roman: 'kon-keu-riteu', urdu: 'کنکریٹ' },
        { ko: '시멘트', roman: 'si-men-teu', urdu: 'سیمنٹ' }, { ko: '비계', roman: 'bi-gye', urdu: 'سہار / اسکافولڈنگ' },
      ] },
      { type: 'words', heading: 'Tools and tasks', items: [
        { ko: '용접', roman: 'yong-jeom', urdu: 'ویلڈنگ' }, { ko: '연마기', roman: 'yeon-ma-gi', urdu: 'گرائنڈر' },
        { ko: '배관', roman: 'bae-gwan', urdu: 'پائپ لائن' }, { ko: '배선', roman: 'bae-seon', urdu: 'وائرنگ' },
        { ko: '측정', roman: 'cheok-jeong', urdu: 'پیمائش' }, { ko: '조립', roman: 'jo-lip', urdu: 'جڑنا / اسمبلی' },
      ] },
      { type: 'dialogue', ko: '철근을 준비하세요.', roman: 'Cheol-geun-eul jun-bi-ha-se-yo.', urdu: 'ریبار تیار کریں۔' },
      { type: 'dialogue', ko: '콘크리트를 붓습니다.', roman: 'Kon-keu-riteu-leul but-seubnida.', urdu: 'کنکریٹ ڈالی جا رہی ہے۔' },
      { type: 'text', heading: 'Why this matters', body: 'EPS-TOPIK mein workplace Korean aur safety signs important hain. Apne civil terms ko Korean mein jodne se yaaddashat mazboot hogi.' },
    ],
    vocab: ['건설', '공사', '철근', '콘크리트', '시멘트', '비계', '용접', '연마기', '배관', '배선', '측정', '조립'],
  },
  {
    id: 'civil-safety', week: 6, title: 'Civil safety aur emergency words', titleEn: 'Civil safety and emergencies', category: 'Safety', duration: 50, level: 'Elementary', cover: '위', color: '#ff375f',
    summary: 'Danger, helmet, emergency exit, fire extinguisher aur safe work phrases.',
    source: 'Original safety vocabulary aligned with EPS-TOPIK occupational safety and health criteria.',
    official: 'https://epstopik.hrdkorea.or.kr/epstopik/abot/exam/selectStandardDesc.do?lang=en',
    blocks: [
      { type: 'words', heading: 'Safety vocabulary', items: [
        { ko: '안전', roman: 'an-jeon', urdu: 'حفاظت' }, { ko: '위험', roman: 'wi-heom', urdu: 'خطرہ' },
        { ko: '안전모', roman: 'an-jeon-mo', urdu: 'ہیلمٹ' }, { ko: '비상구', roman: 'bi-sang-gu', urdu: 'ہنگامی خروج' },
        { ko: '소화기', roman: 'so-hwa-gi', urdu: 'آگ بجھانے کا آلہ' }, { ko: '안전화', roman: 'an-jeon-hwa', urdu: 'حفاظتی جوتے' },
      ] },
      { type: 'dialogue', ko: '안전모를 꼭 쓰세요.', roman: 'An-jeon-mo-leul kkot sseu-se-yo.', urdu: 'ہیلمٹ ضرور پہنیں۔' },
      { type: 'dialogue', ko: '비상구로 나가세요.', roman: 'Bi-sang-gu-ro na-ga-se-yo.', urdu: 'ہنگامی خروج سے نکلیں۔' },
      { type: 'dialogue', ko: '여기가 위험합니다.', roman: 'Ye-gi-ga wi-heom-hamnida.', urdu: 'یہاں خطرہ ہے۔' },
      { type: 'text', heading: 'Safety first', body: 'Agar instruction samajh na aaye to kaam mat shuru karo. Supervisor se dobara poochho. Safety awareness interview ka bhi hissa hai.' },
    ],
    vocab: ['안전', '위험', '안전모', '안전화', '비상구', '소화기', '정지', '주의', '장갑'],
  },
  {
    id: 'reading-eps', week: 7, title: 'EPS reading: signs aur short texts', titleEn: 'EPS reading strategy', category: 'EPS practice', duration: 50, level: 'Revision', cover: '읽', color: '#5e5ce6',
    summary: 'Signs, vocabulary, grammar aur short passages par reading practice.',
    source: 'Original strategy lesson based on the official HRD Korea testing module; no official question is copied.',
    official: 'https://epstopik.hrdkorea.or.kr/epstopik/abot/exam/selectStandardDesc.do?lang=en',
    blocks: [
      { type: 'text', heading: 'Reading kya check hota hai?', body: 'Official testing module ke mutabiq reading mein picture/situation, vocabulary and grammar, signs/practical information aur short-text comprehension aate hain. Har section 20 questions / 25 minutes ka hota hai; current round ki official notice verify karein.' },
      { type: 'words', heading: 'Section words', items: [
        { ko: '읽기', roman: 'ik-gi', urdu: 'پڑھنا' }, { ko: '문제', roman: 'mun-je', urdu: 'سوال' },
        { ko: '정답', roman: 'jeong-dap', urdu: 'صحیح جواب' }, { ko: '지문', roman: 'ji-mun', urdu: 'متن / passage' },
      ] },
      { type: 'dialogue', ko: '정답을 고르세요.', roman: 'Jeong-dap-eul go-reu-se-yo.', urdu: 'صحیح جواب منتخب کریں۔' },
      { type: 'text', heading: 'Strategy', body: 'Pehle question padho, phir passage mein key words dhoondo. Number, time, safety word aur negative form (-지 마세요) par khas dhyan do.' },
    ],
    vocab: ['읽기', '문제', '정답', '지문', '고르세요', '안전', '주의'],
  },
  {
    id: 'listening-eps', week: 7, title: 'EPS listening: sound, numbers aur dialogue', titleEn: 'EPS listening strategy', category: 'EPS practice', duration: 50, level: 'Revision', cover: '듣', color: '#7c6cf2',
    summary: 'Sounds, numbers, pictures aur short conversations ke liye listening strategy.',
    source: 'Original listening strategy based on the official HRD Korea testing module. Use official audio for real practice.',
    official: 'https://epstopik.hrdkorea.or.kr/epstopik/book/pub/publicWorkBookList.do?lang=en',
    blocks: [
      { type: 'text', heading: 'Listening kya check hota hai?', body: 'Official module mein sound/notation, visual material, conversation aur story aate hain. Pehle options padho, phir audio suno; number, time aur safety words par dhyan do.' },
      { type: 'words', heading: 'Listening words', items: [
        { ko: '듣기', roman: 'deut-gi', urdu: 'سننا' }, { ko: '소리', roman: 'so-ri', urdu: 'آواز' },
        { ko: '대화', roman: 'dae-hwa', urdu: 'گفتگو' }, { ko: '이야기', roman: 'i-ya-gi', urdu: 'کہانی / بات' },
      ] },
      { type: 'dialogue', ko: '다시 말씀해 주세요.', roman: 'Da-shi mal-ssem-ha ju-se-yo.', urdu: 'دوبارہ بتائیے / please repeat.' },
      { type: 'text', heading: 'Audio rule', body: 'Official exam ke audio playback rules round ke hisaab se ho sakte hain. Apni practice mein official instructions follow karo; is website ka browser audio sirf learning support hai.' },
    ],
    vocab: ['듣기', '소리', '대화', '이야기', '다시', '말씀', '주세요'],
  },
  {
    id: 'eps-strategy', week: 8, title: 'EPS-TOPIK practice strategy', titleEn: 'EPS-TOPIK test strategy', category: 'EPS practice', duration: 60, level: 'Revision', cover: '시', color: '#5e5ce6',
    summary: 'Reading, listening aur timed practice ke saath final revision.',
    source: 'Original exam-strategy lesson based on official EPS-TOPIK format. Practice questions in this app are original, not leaked or official questions.',
    official: 'https://epstopik.hrdkorea.or.kr/epstopik/abot/exam/selectTopikDesc.do?lang=en',
    blocks: [
      { type: 'text', heading: 'Test ka structure', body: 'Official general EPS-TOPIK: 40 multiple-choice questions, 100 marks, 50 minutes — reading 20 / 25 min aur listening 20 / 25 min. Selection relative evaluation ke tahat hoti hai; 89/100 ka target achha hai, lekin guarantee nahi di ja sakti.' },
      { type: 'words', heading: 'Section words', items: [
        { ko: '읽기', roman: 'ik-gi', urdu: 'پڑھنا' }, { ko: '듣기', roman: 'deut-gi', urdu: 'سننا' },
        { ko: '문제', roman: 'mun-je', urdu: 'سوال' }, { ko: '정답', roman: 'jeong-dap', urdu: 'صحیح جواب' },
      ] },
      { type: 'dialogue', ko: '정답을 고르세요.', roman: 'Jeong-dap-eul go-reu-se-yo.', urdu: 'صحیح جواب منتخب کریں۔' },
      { type: 'text', heading: '8-week finish strategy', body: 'Pehle official textbook complete karo, phir open tests ke saath timed practice karo. Har mock ke baad error notebook banao: vocabulary gap, sound issue ya pacing issue — same fix repeat mat karo.' },
    ],
    vocab: ['읽기', '듣기', '문제', '정답', '고르세요', '시간', '복습'],
  },
  {
    id: 'interview', week: 8, title: 'Second-round interview practice', titleEn: 'EPS skills-test interview', category: 'Interview', duration: 60, level: 'Revision', cover: '면', color: '#159a53',
    summary: 'Self-introduction, attitude, tool usage, instructions aur safety awareness.',
    source: 'Original interview preparation based on the official HRD Korea second-round skill-test composition. Interview selection and visa process are separate; no outcome is guaranteed.',
    official: 'https://epstopik.hrdkorea.or.kr/epstopik/skill/SkillTest.do?lang=en',
    blocks: [
      { type: 'text', heading: 'Interview mein kya hota hai?', body: 'Official HRD Korea ke mutabiq second round mein physical fitness, interview aur basic skills hote hain. Interview mein self-introduction and attitude, basic conversation/action, tool usage/instruction execution aur safety awareness check ho sakte hain.' },
      { type: 'words', heading: 'Interview words', items: [
        { ko: '자기소개', roman: 'ja-gi-so-gae', urdu: 'خود تعارف' }, { ko: '태도', roman: 'ta-do', urdu: 'رویّہ / attitude' },
        { ko: '도구', roman: 'do-gu', urdu: 'औजार' }, { ko: '안전', roman: 'an-jeon', urdu: 'حفاظت' },
      ] },
      { type: 'dialogue', ko: '안녕하세요. 저는 Ahmed입니다. 건설 현장에 처음 왔습니다. 열심히 배우겠습니다.', roman: 'Annyeonghaseyo. Jeoneun Ahmed-ibnida. Geon-seol hyeong-jang-e cheo-um was-seubnida. Yeol-sim-hi bae-u-get-seubnida.', urdu: 'السلام علیکم۔ میں احمد ہوں۔ پہلی بار تعمیراتی سائٹ پر آیا/آئی ہوں۔ میں محنت سے سیکھنے کو تیار ہوں۔', note: 'Apna naam aur background badal kar practice karo.' },
      { type: 'dialogue', ko: '안전이 가장 중요합니다.', roman: 'An-jeon-i ga-jang jung-yoham-ni-da.', urdu: 'حفاظت سب سے اہم ہے۔' },
      { type: 'text', heading: 'Interview tips', body: 'Seedha khade ho, saaf awaz mein bolo, instruction samajh kar phir kaam karo. Agar samajh na aaye to “다시 말씀해 주세요” kaho. Ye attitude bhi score ka hissa ho sakta hai.' },
    ],
    vocab: ['자기소개', '태도', '안전', '도구', '열심히', '배우다', '처음', '중요하다'],
  },
];

export const roadmap = [
  { week: 1, title: 'Hangul foundation', roman: 'Letters, sounds, syllables aur writing', tasks: ['hangul + hangul-practice', '20 basic words', 'Daily audio', 'Mini reading check'] },
  { week: 2, title: 'Hello and introduction', roman: 'Greetings and self-introduction', tasks: ['greetings + introduction', 'Apna 30-second intro', 'Polite expressions', 'Flashcard review'] },
  { week: 3, title: 'Core grammar', roman: 'Particles, requests and commands', tasks: ['grammar + polite-commands', '은/는, 이/가, 을/를', 'Please / do not', '10 original sentences'] },
  { week: 4, title: 'Daily life', roman: 'Time, numbers and routine', tasks: ['daily + time-numbers', 'Numbers 1–10', 'Days and departure', 'Listening practice'] },
  { week: 5, title: 'Workplace Korean', roman: 'Tools and work instructions', tasks: ['workplace + work-instructions', 'Start / stop / check', 'Supervisor phrases', 'Workplace listening'] },
  { week: 6, title: 'Construction Korean', roman: 'Civil vocabulary and safety', tasks: ['construction + civil-safety', 'Rebar and concrete', 'Safety and emergency words', 'Construction flashcards'] },
  { week: 7, title: 'EPS reading and listening', roman: 'Signs, sounds and dialogues', tasks: ['reading-eps + listening-eps', 'Official open tests', 'Error notebook', 'Weak topics review'] },
  { week: 8, title: 'Mock and interview', roman: 'Timed mock and second-round interview', tasks: ['eps-strategy + interview', '40-question timed mock', 'Self-introduction', 'Final error review'] },
];

export const vocabulary = [
  { ko: '안녕하세요', roman: 'Annyeonghaseyo', urdu: 'السلام علیکم', english: 'Hello', category: 'Daily' },
  { ko: '감사합니다', roman: 'Gamsahamnida', urdu: 'شکریہ', english: 'Thank you', category: 'Daily' },
  { ko: '죄송합니다', roman: 'Joesong-hamnida', urdu: 'معاف کیجیے', english: 'Sorry', category: 'Daily' },
  { ko: '네', roman: 'ne', urdu: 'ہاں', english: 'Yes', category: 'Daily' },
  { ko: '아니요', roman: 'a-ni-yo', urdu: 'نہیں', english: 'No', category: 'Daily' },
  { ko: '오늘', roman: 'oneul', urdu: 'آج', english: 'Today', category: 'Daily' },
  { ko: '내일', roman: 'nae-il', urdu: 'کل', english: 'Tomorrow', category: 'Daily' },
  { ko: '제 이름은', roman: 'Je i-reumeun', urdu: 'میرا نام', english: 'My name is', category: 'Daily' },
  { ko: '어디에서', roman: 'E-odi-eseo', urdu: 'کہاں سے', english: 'From where', category: 'Daily' },
  { ko: '천천히', roman: 'cheon-cheon-hi', urdu: 'آہستہ', english: 'Slowly', category: 'Daily' },
  { ko: '다시', roman: 'da-shi', urdu: 'دوبارہ', english: 'Again', category: 'Daily' },
  { ko: '주세요', roman: 'ju-se-yo', urdu: 'دیجیے', english: 'Please give', category: 'Daily' },
  { ko: '작업', roman: 'jak-eop', urdu: 'کام', english: 'Work', category: 'Work' },
  { ko: '감독관', roman: 'gam-dok-gwan', urdu: 'نگران', english: 'Supervisor', category: 'Work' },
  { ko: '도구', roman: 'do-gu', urdu: 'औजार', english: 'Tool', category: 'Work' },
  { ko: '준비', roman: 'jun-bi', urdu: 'تیاری', english: 'Preparation', category: 'Work' },
  { ko: '확인', roman: 'hwag-in', urdu: 'چیک', english: 'Check', category: 'Work' },
  { ko: '보고', roman: 'bo-go', urdu: 'رپورٹ', english: 'Report', category: 'Work' },
  { ko: '시작', roman: 'sijak', urdu: 'شروع', english: 'Start', category: 'Work' },
  { ko: '멈춤', roman: 'meom-chum', urdu: 'رکنا', english: 'Stop', category: 'Work' },
  { ko: '안전', roman: 'an-jeon', urdu: 'حفاظت', english: 'Safety', category: 'Safety' },
  { ko: '위험', roman: 'wi-heom', urdu: 'خطرہ', english: 'Danger', category: 'Safety' },
  { ko: '안전모', roman: 'an-jeon-mo', urdu: 'ہیلمٹ', english: 'Safety helmet', category: 'Safety' },
  { ko: '안전화', roman: 'an-jeon-hwa', urdu: 'حفاظتی جوتے', english: 'Safety shoes', category: 'Safety' },
  { ko: '비상구', roman: 'bi-sang-gu', urdu: 'ہنگامی خروج', english: 'Emergency exit', category: 'Safety' },
  { ko: '소화기', roman: 'so-hwa-gi', urdu: 'آگ بجھانے کا آلہ', english: 'Fire extinguisher', category: 'Safety' },
  { ko: '장갑', roman: 'jang-gab', urdu: 'دستانے', english: 'Gloves', category: 'Safety' },
  { ko: '정지', roman: 'jeong-ji', urdu: 'رک جانا', english: 'Stop', category: 'Safety' },
  { ko: '주의', roman: 'ju-ui', urdu: 'احتیاط', english: 'Caution', category: 'Safety' },
  { ko: '건설', roman: 'geon-seol', urdu: 'تعمیر', english: 'Construction', category: 'Civil' },
  { ko: '공사', roman: 'gong-sa', urdu: 'تعمیری کام', english: 'Construction work', category: 'Civil' },
  { ko: '철근', roman: 'cheol-geun', urdu: 'ریبار', english: 'Rebar', category: 'Civil' },
  { ko: '콘크리트', roman: 'kon-keu-riteu', urdu: 'کنکریٹ', english: 'Concrete', category: 'Civil' },
  { ko: '시멘트', roman: 'si-men-teu', urdu: 'سیمنٹ', english: 'Cement', category: 'Civil' },
  { ko: '비계', roman: 'bi-gye', urdu: 'اسکافولڈنگ', english: 'Scaffolding', category: 'Civil' },
  { ko: '용접', roman: 'yong-jeom', urdu: 'ویلڈنگ', english: 'Welding', category: 'Civil' },
  { ko: '연마기', roman: 'yeon-ma-gi', urdu: 'گرائنڈر', english: 'Grinder', category: 'Civil' },
  { ko: '배관', roman: 'bae-gwan', urdu: 'پائپ لائن', english: 'Piping', category: 'Civil' },
  { ko: '배선', roman: 'bae-seon', urdu: 'وائرنگ', english: 'Wiring', category: 'Civil' },
  { ko: '측정', roman: 'cheok-jeong', urdu: 'پیمائش', english: 'Measurement', category: 'Civil' },
  { ko: '조립', roman: 'jo-lip', urdu: 'اسمبلی', english: 'Assembly', category: 'Civil' },
  { ko: '현장', roman: 'hyeong-jang', urdu: 'سائٹ', english: 'Worksite', category: 'Civil' },
  { ko: '기계', roman: 'gi-gye', urdu: 'مشین', english: 'Machine', category: 'Civil' },
  { ko: '파이프', roman: 'pa-i-peu', urdu: 'پائپ', english: 'Pipe', category: 'Civil' },
  { ko: '벽돌', roman: 'byeok-dol', urdu: 'اینٹ', english: 'Brick', category: 'Civil' },
  { ko: '열심히', roman: 'yeol-sim-hi', urdu: 'محنت سے', english: 'Hard / diligently', category: 'Work' },
  { ko: '배우다', roman: 'bae-u-da', urdu: 'سیکھنا', english: 'To learn', category: 'Work' },
  { ko: '아침', roman: 'a-chim', urdu: 'صبح', english: 'Morning', category: 'Daily' },
  { ko: '출발', roman: 'chul-bal', urdu: 'روانگی', english: 'Departure', category: 'Daily' },
  { ko: '도착', roman: 'do-chak', urdu: 'پہنچنا', english: 'Arrival', category: 'Daily' },
  { ko: '월요일', roman: 'wol-yo-il', urdu: 'پیر', english: 'Monday', category: 'Daily' },
  { ko: '화요일', roman: 'hwa-yo-il', urdu: 'منگل', english: 'Tuesday', category: 'Daily' },
  { ko: '수요일', roman: 'su-yo-il', urdu: 'بدھ', english: 'Wednesday', category: 'Daily' },
];

export const practiceQuestions = [
  { id: 'r1', type: 'reading', text: '안녕하세요. 저는 Ahmed입니다.', question: 'Is sentence ka matlab kya hai?', options: ['Main Ahmed hoon', 'Main Maria hoon', 'Main teacher hoon', 'Main friend hoon'], answer: 0, explanation: '“저는 Ahmed입니다” ka matlab hai “Main Ahmed hoon”.' },
  { id: 'r2', type: 'reading', text: '안전모를 쓰세요.', question: 'Is instruction mein kya karna hai?', options: ['Safety helmet pehnna', 'Safety shoes pehnna', 'Machine band karna', 'Photo lena'], answer: 0, explanation: '안전모 = safety helmet; 쓰세요 = use / pehne.' },
  { id: 'r3', type: 'reading', text: '비상구', question: 'Is sign ka matlab kya hai?', options: ['Emergency exit', 'Toilet', 'Canteen', 'Warehouse'], answer: 0, explanation: '비상구 = emergency exit.' },
  { id: 'r4', type: 'reading', text: '내일 3시에 만나요.', question: 'Kab milna hai?', options: ['Tomorrow at 3', 'Yesterday at 3', 'Today at 7', 'Tomorrow at 7'], answer: 0, explanation: '내일 = tomorrow; 3시 = 3 o’clock.' },
  { id: 'r5', type: 'reading', text: '철근을 준비하세요.', question: 'Kis cheez ki taiyari karni hai?', options: ['Rebar', 'Cement bag', 'Safety helmet', 'Fire extinguisher'], answer: 0, explanation: '철근 = rebar; 준비하세요 = prepare.' },
  { id: 'r6', type: 'reading', text: '여기서 사진을 찍지 마세요.', question: 'Yahan kya allowed nahi hai?', options: ['Photos lena', 'Helmet pehnna', 'Kaam karna', 'Pani peena'], answer: 0, explanation: '찍지 마세요 = mat lo / mat karo.' },
  { id: 'r7', type: 'reading', text: '오늘은 월요일입니다.', question: 'Aaj kaun sa din hai?', options: ['Monday', 'Tuesday', 'Wednesday', 'Friday'], answer: 0, explanation: '월요일 = Monday.' },
  { id: 'r8', type: 'reading', text: '작업을 시작합니다.', question: 'Is sentence ka matlab kya hai?', options: ['Work start ho raha hai', 'Work band ho raha hai', 'Tools kharid rahe hain', 'Safety check ho raha hai'], answer: 0, explanation: '시작합니다 = start ho raha hai.' },
  { id: 'r9', type: 'reading', text: '감사합니다.', question: 'Is word ka matlab kya hai?', options: ['Thank you', 'Sorry', 'Good morning', 'Goodbye'], answer: 0, explanation: '감사합니다 = thank you.' },
  { id: 'r10', type: 'reading', text: '콘크리트를 붓습니다.', question: 'Kya ho raha hai?', options: ['Concrete poured', 'Rebar cut', 'Scaffolding removed', 'Tools cleaned'], answer: 0, explanation: '콘크리트 = concrete; 붓습니다 = poured.' },
  { id: 'r11', type: 'reading', text: '내일은 일요일입니다.', question: 'Kal kaun sa din hai?', options: ['Sunday', 'Monday', 'Saturday', 'Wednesday'], answer: 0, explanation: '일요일 = Sunday.' },
  { id: 'r12', type: 'reading', text: '여기는 안전 구역입니다.', question: 'Yahan kya hai?', options: ['Safe zone', 'Danger zone', 'Toilet', 'Canteen'], answer: 0, explanation: '안전 구역 = safe zone.' },
  { id: 'r13', type: 'reading', text: '이 기계를 조심해서 사용하세요.', question: 'Machine ko kaise use karna hai?', options: ['Dhyan se', 'Tezi se', 'Bina dekhe', 'Dusron ko dete hue'], answer: 0, explanation: '조심해서 = carefully.' },
  { id: 'r14', type: 'reading', text: '지금은 몇 시입니까?', question: 'Is question ka matlab kya hai?', options: ['Ab kitne baje hain?', 'Kal kitne baje hain?', 'Kahan jana hai?', 'Kaun sa din hai?'], answer: 0, explanation: '몇 시입니까? = what time is it?' },
  { id: 'r15', type: 'reading', text: '여기가 화장실입니다.', question: 'Yahan kya hai?', options: ['Toilet', 'Hospital', 'School', 'Shop'], answer: 0, explanation: '화장실 = toilet / restroom.' },
  { id: 'r16', type: 'reading', text: '비가 오면 우산을 쓰세요.', question: 'Barish hone par kya karna hai?', options: ['Umbrella use karna', 'Helmet pehnna', 'Kaam band karna', 'Pani peena'], answer: 0, explanation: '비가 오면 = if it rains; 우산 = umbrella.' },
  { id: 'r17', type: 'reading', text: '철근과 콘크리트가 필요합니다.', question: 'Kis cheez ki zaroorat hai?', options: ['Rebar aur concrete', 'Umbrella aur shoes', 'Food aur water', 'Book aur pen'], answer: 0, explanation: '철근 = rebar; 콘크리트 = concrete.' },
  { id: 'r18', type: 'reading', text: '작업이 끝났습니다.', question: 'Is sentence ka matlab kya hai?', options: ['Work khatam ho gaya', 'Work shuru ho raha hai', 'Tools toote hain', 'Safety check ho raha hai'], answer: 0, explanation: '끝났습니다 = has finished.' },
  { id: 'r19', type: 'reading', text: '내일 2시에 만나요.', question: 'Kab milna hai?', options: ['Tomorrow at 2', 'Today at 2', 'Tomorrow at 7', 'Yesterday at 2'], answer: 0, explanation: '내일 2시 = tomorrow at 2 o’clock.' },
  { id: 'r20', type: 'reading', text: '이것은 도구입니다.', question: 'Yeh kya hai?', options: ['Tool', 'Helmet', 'Pipe', 'Cement'], answer: 0, explanation: '도구 = tool.' },
  { id: 'l1', type: 'listening', text: '안녕하세요, Ahmed입니다.', question: 'Listening: kaun bol raha hai?', options: ['Ahmed', 'Maria', 'Supervisor', 'Friend'], answer: 0, explanation: 'Ahmed apna naam bata raha hai.' },
  { id: 'l2', type: 'listening', text: '안전모를 꼭 쓰세요.', question: 'Listening: kya zaroor pehnna hai?', options: ['Safety helmet', 'Safety shoes', 'Gloves', 'Goggles'], answer: 0, explanation: '꼭 = zaroor; 안전모 = safety helmet.' },
  { id: 'l3', type: 'listening', text: '내일 아침 7시에 출발합니다.', question: 'Listening: kab nikalna hai?', options: ['Tomorrow morning at 7', 'Today at 7', 'Tomorrow night at 7', 'Yesterday at 7'], answer: 0, explanation: '내일 아침 7시 = tomorrow morning 7 o’clock.' },
  { id: 'l4', type: 'listening', text: '철근이 5개 필요합니다.', question: 'Listening: kitne rebar chahiye?', options: ['5', '3', '7', '10'], answer: 0, explanation: '5개 = five pieces.' },
  { id: 'l5', type: 'listening', text: '비상구는 여기에 있습니다.', question: 'Listening: emergency exit kahan hai?', options: ['Yahan', 'Wahan', 'Upar', 'Neeche'], answer: 0, explanation: '여기에 = here.' },
  { id: 'l6', type: 'listening', text: '작업을 멈추세요.', question: 'Listening: kya karna hai?', options: ['Work rokna', 'Work shuru karna', 'Tools lena', 'Photo lena'], answer: 0, explanation: '멈추세요 = please stop.' },
  { id: 'l7', type: 'listening', text: '비가 오니까 우산을 가져가세요.', question: 'Listening: kya lena hai?', options: ['Umbrella', 'Helmet', 'Cement', 'Pipe'], answer: 0, explanation: '비가 오니까 = kyunke barish ho rahi hai; 우산 = umbrella.' },
  { id: 'l8', type: 'listening', text: '오늘은 수요일입니다.', question: 'Listening: aaj kaun sa din hai?', options: ['Wednesday', 'Monday', 'Tuesday', 'Thursday'], answer: 0, explanation: '수요일 = Wednesday.' }
  , { id: 'l9', type: 'listening', text: '이 도구를 조심해서 쓰세요.', question: 'Listening: tools ko kaise use karna hai?', options: ['Dhyan se', 'Tezi se', 'Bina dekhe', 'Dusron ko dete hue'], answer: 0, explanation: '조심해서 = carefully.' },
  { id: 'l10', type: 'listening', text: '내일 뵙겠습니다.', question: 'Listening: is sentence ka matlab kya hai?', options: ['Kal milte hain', 'Aaj milte hain', 'Kal nikalte hain', 'Aaj rukte hain'], answer: 0, explanation: '내일 뵙겠습니다 = see you tomorrow.' },
  { id: 'l11', type: 'listening', text: '어디에서 만날까요?', question: 'Listening: kahan milna hai?', options: ['Kahan', 'Kab', 'Kiske saath', 'Kyun'], answer: 0, explanation: '어디에서 = where / from where.' },
  { id: 'l12', type: 'listening', text: '이 도구를 어떻게 사용하나요?', question: 'Listening: tool ko kaise use karna hai?', options: ['Kaise', 'Kab', 'Kahan', 'Kitna'], answer: 0, explanation: '어떻게 = how.' },
  { id: 'l13', type: 'listening', text: '오늘은 화요일입니다.', question: 'Listening: aaj kaun sa din hai?', options: ['Tuesday', 'Monday', 'Wednesday', 'Friday'], answer: 0, explanation: '화요일 = Tuesday.' },
  { id: 'l14', type: 'listening', text: '3시에 출발합니다.', question: 'Listening: kab nikalna hai?', options: ['3 baje', '3 din', '3 ghante', '3 minute'], answer: 0, explanation: '3시 = 3 o’clock.' },
  { id: 'l15', type: 'listening', text: '안전모를 잊지 마세요.', question: 'Listening: kya mat bhoolna?', options: ['Safety helmet', 'Umbrella', 'Tools', 'Lunch'], answer: 0, explanation: '잊지 마세요 = do not forget.' },
  { id: 'l16', type: 'listening', text: '여기가 위험한 곳입니다.', question: 'Listening: yahan kaisi jagah hai?', options: ['Khatarnak', 'Safe', 'Band', 'Saaf'], answer: 0, explanation: '위험한 곳 = dangerous place.' },
  { id: 'l17', type: 'listening', text: '철근이 10개 필요합니다.', question: 'Listening: kitne rebar chahiye?', options: ['10', '5', '2', '20'], answer: 0, explanation: '10개 = ten pieces.' },
  { id: 'l18', type: 'listening', text: '작업이 끝나면 보고하세요.', question: 'Listening: kaam khatam hone par kya karna hai?', options: ['Report karna', 'Sona', 'Khana khana', 'Wapas jana'], answer: 0, explanation: '보고하세요 = please report.' },
  { id: 'l19', type: 'listening', text: '내일 만나요.', question: 'Listening: kab milna hai?', options: ['Kal', 'Aaj', 'Parso', 'Aaj raat'], answer: 0, explanation: '내일 = tomorrow.' },
  { id: 'l20', type: 'listening', text: '고맙습니다.', question: 'Listening: is word ka matlab kya hai?', options: ['Shukriya', 'Maaf kijiye', 'Alvida', 'Subah bakhair'], answer: 0, explanation: '고맙습니다 = thank you (informal polite).' },
];

const dailySeeds = [
  [
    ['Consonants: ㄱㄴㄷㄹ', 'ㄱ ㄴ ㄷ ㄹ', 'g / n / d / l', 'گ ن د ل', 'Letters likho aur 5 baar bolo.'],
    ['Vowels: ㅏㅓㅗㅜ', 'ㅏ ㅓ ㅗ ㅜ', 'a / eo / o / u', 'ا اے او او', 'Vowels ke saath syllable banao.'],
    ['Syllable: 한', '한', 'han', 'ایک syllable', 'Likho, suno aur dobara likho.'],
    ['Syllable: 국', '국', 'guk', 'ملک', 'Batchim par dhyan do.'],
    ['Hello: 안녕하세요', '안녕하세요', 'Annyeonghaseyo', 'السلام علیکم', 'Audio ke saath 3 baar bolo.'],
    ['Thank you: 감사합니다', '감사합니다', 'Gamsahamnida', 'شکریہ', 'Flashcards review karo.'],
    ['Week 1 review', '한국어', 'Hangugeo', 'Korean', 'Pichle sab words ka chhota quiz lo.'],
  ],
  [
    ['Greeting', '안녕하세요', 'Annyeonghaseyo', 'السلام علیکم', 'Apna greeting practice karo.'],
    ['My name', '제 이름은', 'Je i-reumeun', 'میرا نام', 'Apna naam likho.'],
    ['From Pakistan', '파키스탄에서', 'Pakiseut-an-eseo', 'پاکستان سے', 'Sentence banao.'],
    ['Nice to meet you', '만나서 반가워요', 'Man-naseo bangawa-yo', 'مل کر خوشی ہوئی', 'Audio suno aur bolo.'],
    ['Thank you', '감사합니다', 'Gamsahamnida', 'شکریہ', 'Polite version practice karo.'],
    ['Sorry', '죄송합니다', 'Joesong-hamnida', 'معاف کیجیے', 'Apna example banao.'],
    ['Week 2 review', '저는 Ahmed입니다', 'Jeoneun Ahmed-ibnida', 'میں احمد ہوں', '30-second introduction record karo.'],
  ],
  [
    ['Topic particle', '나는 학생입니다', 'Naneun hak-saeng-ibnida', 'میں طالب علم ہوں', '은/는 ka example.'],
    ['Subject particle', '철근이 중요합니다', 'Cheolgeuni jung-yohamnida', 'ریبار اہم ہے', '이/가 ka example.'],
    ['Object particle', '공구를 사요', 'Gong-gu-leul sa-yo', 'میں اوزار خریدتا ہوں', '을/를 ka example.'],
    ['Please give', '주세요', 'Ju-se-yo', 'دیجیے', 'Request ka audio suno.'],
    ['Please do', '하세요', 'Ha-se-yo', 'کیجیے', 'Command practice karo.'],
    ['Do not', '마세요', 'Ma-se-yo', 'نہ کریں', 'Negative form likho.'],
    ['Week 3 review', '천천히 말씀해 주세요', 'Cheon-cheon-hi mal-ssem-ha ju-se-yo', 'آہستہ بتائیے', 'Supervisor se repeat maangne ka phrase.'],
  ],
  [
    ['Today', '오늘', 'Oneul', 'آج', 'Aaj ka schedule likho.'],
    ['Tomorrow', '내일', 'Nae-il', 'کل', 'Tomorrow ka plan banao.'],
    ['Yesterday', '어제', 'Eo-je', 'گزشتہ کل', 'Apna example banao.'],
    ['Numbers 1–5', '하나 둘 셋 넷 다섯', 'Hana dul set net daseot', '1 2 3 4 5', 'Numbers suno aur likho.'],
    ['Numbers 6–10', '여섯 일곱 여덟 아홉 열', 'Yeoseot ilgop yeodeol ahop yeol', '6 7 8 9 10', 'Numbers ka mini quiz lo.'],
    ['Time', '3시', 'Seshi', '3 بجے', 'Time ka sentence banao.'],
    ['Week 4 review', '내일 아침 7시에 출발합니다', 'Nae-il achim 7seshi-e chulbal-hamnida', 'کل صبح 7 بجے روانہ ہوں گے', 'Departure sentence practice karo.'],
  ],
  [
    ['Work', '작업', 'Jak-eop', 'کام', 'Work word ka audio suno.'],
    ['Supervisor', '감독관', 'Gam-dok-gwan', 'نگران', 'Supervisor phrase practice karo.'],
    ['Tool', '도구', 'Do-gu', 'औजार', 'Tool word flashcard.'],
    ['Prepare', '준비하세요', 'Jun-bi-ha-se-yo', 'تیار کریں', 'Instruction likho.'],
    ['Start', '시작합니다', 'Sijak-hamnida', 'شروع ہو رہا ہے', 'Start sentence practice.'],
    ['Stop', '멈추세요', 'Meom-chu-se-yo', 'رک جائیں', 'Stop instruction practice.'],
    ['Week 5 review', '작업을 시작합니다', 'Jak-eobeul sijak-hamnida', 'کام شروع ہو رہا ہے', 'Work sentence ka mini quiz.'],
  ],
  [
    ['Construction', '건설', 'Geon-seol', 'تعمیر', 'Civil word flashcard.'],
    ['Construction work', '공사', 'Gong-sa', 'تعمیری کام', 'Apna example banao.'],
    ['Rebar', '철근', 'Cheol-geun', 'ریبار', 'Rebar phrase practice.'],
    ['Concrete', '콘크ریٹ', 'Kon-keu-riteu', 'کنکریٹ', 'Concrete sentence banao.'],
    ['Scaffolding', '비계', 'Bi-gye', 'اسکافولڈنگ', 'Scaffolding word review.'],
    ['Tools', '용접 연마기', 'Yong-jeom yeon-ma-gi', 'ویلڈنگ گرائنڈر', 'Tool names ka audio practice.'],
    ['Week 6 review', '철근을 준비하세요', 'Cheol-geun-eul jun-bi-ha-se-yo', 'ریبار تیار کریں', 'Construction instruction quiz.'],
  ],
  [
    ['Reading section', '읽기', 'Ik-gi', 'پڑھنا', 'Reading strategy padho.'],
    ['Safety sign', '안전', 'An-jeon', 'حفاظت', 'Sign ka matlab samjho.'],
    ['Danger', '위험', 'Wi-heom', 'خطرہ', 'Danger phrase practice.'],
    ['Emergency exit', '비상구', 'Bi-sang-gu', 'ہنگامی خروج', 'Exit instruction practice.'],
    ['Listening section', '듣기', 'Deut-gi', 'سننا', 'Listening strategy padho.'],
    ['Repeat please', '다시 말씀해 주세요', 'Da-shi mal-ssem-ha ju-se-yo', 'دوبارہ بتائیے', 'Repeat phrase practice.'],
    ['Week 7 review', '정답을 고르세요', 'Jeong-dap-eul go-reu-se-yo', 'صحیح جواب منتخب کریں', '10 reading + 10 listening questions.'],
  ],
  [
    ['Exam structure', '읽기 듣기', 'Ik-gi deut-gi', 'پڑھنا سننا', '40-question format review.'],
    ['Time management', '시간', 'Si-gan', 'وقت', 'Timer ke saath practice.'],
    ['Review', '복습', 'Bog-seup', 'دہرانا', 'Error notebook banao.'],
    ['Self introduction', '자기소개', 'Ja-gi-so-gae', 'خود تعارف', '30-second intro practice.'],
    ['Attitude', '태도', 'Ta-do', 'رویّہ', 'Positive attitude phrase likho.'],
    ['Safety first', '안전이 가장 중요합니다', 'An-jeon-i ga-jang jung-yoham-ni-da', 'حفاظت سب سے اہم ہے', 'Interview sentence practice.'],
    ['Final review', '열심히 배우겠습니다', 'Yeol-sim-hi bae-u-get-seubnida', 'میں محنت سے سیکھوں گا/گی', 'Apna final introduction record karo.'],
  ],
];

export const dailyPlan = dailySeeds.flatMap((days, weekIndex) => days.map((day, dayIndex) => ({
  day: weekIndex * 7 + dayIndex + 1,
  week: weekIndex + 1,
  title: day[0], ko: day[1], roman: day[2], urdu: day[3], task: day[4],
})));

export const interviewPhrases = [
  { ko: '안녕하세요. 저는 Ahmed입니다.', roman: 'Annyeonghaseyo. Jeoneun Ahmed-ibnida.', urdu: 'السلام علیکم۔ میں احمد ہوں۔', english: 'Hello, I am Ahmed.', note: 'Apna naam badlo.' },
  { ko: '파키스탄에서 왔습니다.', roman: 'Pakiseut-an-eseo was-seubnida.', urdu: 'میں پاکستان سے آیا/آئی ہوں۔', english: 'I come from Pakistan.', note: 'Country badal sakte ho.' },
  { ko: '건설 현장에 처음 왔습니다.', roman: 'Geon-seol hyeong-jang-e cheo-um was-seubnida.', urdu: 'پہلی بار تعمیراتی سائٹ پر آیا/آئی ہوں۔', english: 'I am at a construction site for the first time.', note: 'Apna industry badlo.' },
  { ko: '열심히 배우겠습니다.', roman: 'Yeol-sim-hi bae-u-get-seubnida.', urdu: 'میں محنت سے سیکھوں گا/گی۔', english: 'I will learn diligently.', note: 'Attitude dikhata hai.' },
  { ko: '안전이 가장 중요합니다.', roman: 'An-jeon-i ga-jang jung-yoham-ni-da.', urdu: 'حفاظت سب سے اہم ہے۔', english: 'Safety is most important.', note: 'Safety awareness.' },
  { ko: '도구를 준비하겠습니다.', roman: 'Do-gu-leul jun-bi-ha-get-seubnida.', urdu: 'میں اوزار تیار کروں گا/گی۔', english: 'I will prepare the tools.', note: 'Instruction execution.' },
  { ko: '조심해서 하겠습니다.', roman: 'Jo-sim-hae-seo ha-get-seubnida.', urdu: 'میں احتیاط سے کام کروں گا/گی۔', english: 'I will work carefully.', note: 'Careful attitude.' },
  { ko: '다시 말씀해 주세요.', roman: 'Da-shi mal-ssem-ha ju-se-yo.', urdu: 'دوبارہ بتائیے۔', english: 'Please repeat.', note: 'Agar samajh na aaye.' },
  { ko: '알겠습니다. 열심히 하겠습니다.', roman: 'Al-get-seubnida. Yeol-sim-hi ha-get-seubnida.', urdu: 'سمجھ گیا/گئی۔ میں محنت سے کام کروں گا/گی۔', english: 'Understood. I will work hard.', note: 'Instruction confirmation.' },
  { ko: '감사합니다.', roman: 'Gamsahamnida', urdu: 'شکریہ۔', english: 'Thank you.', note: 'Polite closing.' },
];

export const resources = [
  { title: 'EPS-TOPIK official portal', description: 'Schedules, registration, results and official notices.', url: 'https://epstopik.hrdkorea.or.kr/epstopik/home/main/mainPage.do?lang=en', tag: 'Official · HRD Korea', kind: 'Official' },
  { title: 'Official testing module', description: 'Reading/listening criteria: 20 questions and 25 minutes per section; current round notices still apply.', url: 'https://epstopik.hrdkorea.or.kr/epstopik/abot/exam/selectStandardDesc.do?lang=en', tag: 'Official · Exam format', kind: 'Official' },
  { title: 'Standard textbook — Volume 1', description: 'Daily-life Korean — official PDF, revised 2024 edition. Link only; KOGL terms apply.', url: 'https://epstopik.hrdkorea.or.kr/epstopik/eps_klt/EPS-TOPIK_textbook1.pdf', tag: 'Free official PDF', kind: 'Textbook' },
  { title: 'Standard textbook — Volume 2', description: 'Workplace Korean — official PDF, revised 2024 edition.', url: 'https://epstopik.hrdkorea.or.kr/epstopik/eps_klt/EPS-TOPIK_textbook2.pdf', tag: 'Free official PDF', kind: 'Textbook' },
  { title: 'Official listening audio', description: 'Textbook audio files for Volume 1 and Volume 2.', url: 'https://epstopik.hrdkorea.or.kr/epstopik/book/std/standardBookList.do?lang=en', tag: 'Free official audio', kind: 'Audio' },
  { title: 'EPS-TOPIK open practice tests', description: 'Official open reading, listening, answers/scripts and audio files.', url: 'https://epstopik.hrdkorea.or.kr/epstopik/book/pub/publicWorkBookList.do?lang=en', tag: 'Free official practice', kind: 'Practice' },
  { title: 'Second-round skill test / interview', description: 'Official composition: physical fitness, interview and basic skills.', url: 'https://epstopik.hrdkorea.or.kr/epstopik/skill/SkillTest.do?lang=en', tag: 'Official · Interview', kind: 'Official' },
  { title: 'Pakistan OEC EPS portal', description: 'Pakistan ke liye official EPS recruitment and test announcements.', url: 'https://jobs.oec.gov.pk/', tag: 'Official · Pakistan', kind: 'Official' },
  { title: 'Beginning Korean 1 · University of Iowa', description: 'Open textbook for beginner grammar, vocabulary and dialogues. CC BY-NC 4.0; attribution required; noncommercial use only.', url: 'https://iro.uiowa.edu/esploro/outputs/textbook/Beginning-Korean-1/9984266053302771', tag: 'OER · CC BY-NC 4.0', kind: 'Textbook' },
  { title: 'You Speak Korean! · OER', description: 'University of Pennsylvania open Korean textbooks/workbooks. OER portal; verify the specific book, workbook and asset license before adaptation.', url: 'https://web.sas.upenn.edu/ys-korean/', tag: 'OER · item license check', kind: 'Textbook' },
  { title: 'How to Study Korean', description: 'Free structured grammar, vocabulary, audio and Anki packages. Free does not mean open-source; link externally.', url: 'https://www.howtostudykorean.com/', tag: 'Free · Copyrighted', kind: 'Course' },
  { title: 'Online King Sejong Institute', description: 'Government-backed online Korean courses, including foreign-worker Korean. Check course/material licenses.', url: 'https://www.iksi.or.kr/lms/main/crseElrList.do', tag: 'Free courses · Global', kind: 'Course' },
  { title: 'National Korean dictionary', description: 'Official Korean dictionary with meanings, examples and pronunciation.', url: 'https://stdict.korean.go.kr/', tag: 'Official dictionary', kind: 'Dictionary' },
  { title: 'Talk To Me In Korean', description: 'Global listening and conversation lessons; free and paid options.', url: 'https://talktomeinkorean.com/', tag: 'Global · Listening', kind: 'Course' },
  { title: 'Anki', description: 'Open-source spaced-repetition flashcards for daily vocabulary review.', url: 'https://apps.anki.net/', tag: 'Open source · Flashcards', kind: 'Tool' },
  { title: 'K-MOOC', description: 'Open online courses from Korean universities and institutions.', url: 'https://www.k-mooc.kr/', tag: 'Open courses · Global', kind: 'Course' },
  { title: 'EPS-TOPIK HRD Korea · YouTube', description: 'Official EPS-TOPIK video channel. Watch externally; videos are not open-source and are not copied into this app.', url: 'https://www.youtube.com/@epstopikhrdkorea/featured', tag: 'Official video · External', kind: 'Video' },
  { title: 'Duolingo Korean · external practice', description: 'Supplement only. Duolingo content is proprietary; do not copy its lessons, text, audio or design into this website.', url: 'https://www.duolingo.com/', tag: 'External · Proprietary', kind: 'Course' },
];

// These are original study notes and practice prompts, not copied textbook pages.
// Each module keeps its source and reuse terms visible next to the material.
export const oerModules = [
  {
    id: 'iowa-beginner',
    title: 'Beginning Korean 1 · study notes',
    source: 'Sang-Seok Yoon, Joung-A Park & Jeehae Yoo, University of Iowa (2022), DOI 10.25820/work.006180.',
    license: 'CC BY-NC 4.0 · attribution + noncommercial use',
    url: 'https://iro.uiowa.edu/esploro/outputs/textbook/Beginning-Korean-1/9984266053302771',
    note: 'Original summaries and practice prompts based on the OER’s beginner grammar, vocabulary and discourse scope. No textbook pages or illustrations are copied. Keep this attribution and noncommercial terms if you adapt the notes.',
    items: [
      { heading: 'Greetings and self-introduction', body: 'Pehle polite greeting sikho, phir apna naam aur country batao. Short sentences se shuru karo; baad mein unko jodo.', ko: '안녕하세요. 저는 Ahmed입니다.', roman: 'Annyeonghaseyo. Jeoneun Ahmed-ibnida.', urdu: 'السلام علیکم۔ میں احمد ہوں۔' },
      { heading: 'Topic marker: 은 / 는', body: 'Topic marker sentence mein “as for…” ka meaning deta hai. Vowel ke baad 는, consonant ke baad 은 use hota hai.', ko: '나는 학생입니다.', roman: 'Naneun hak-saeng-ibnida.', urdu: 'میں طالب علم ہوں۔' },
      { heading: 'Subject and object markers', body: '이/가 subject ko highlight karta hai; 을/를 object ko. Pehle verb pakdo, phir object ko.', ko: '철근이 중요합니다.', roman: 'Cheolgeuni jung-yohamnida.', urdu: 'ریبار اہم ہے۔' },
      { heading: 'Mini dialogue practice', body: 'Do roles mein greeting, naam aur “thank you” ka chhota dialogue banao. Phir audio ke saath repeat karo.', ko: '안녕하세요. 감사합니다.', roman: 'Annyeonghaseyo. Gamsahamnida.', urdu: 'السلام علیکم۔ شکریہ۔' },
    ],
  },
  {
    id: 'ysk-tasks',
    title: 'You Speak Korean! · task practice',
    source: 'You Speak Korean! series, University of Pennsylvania / Penn Language Center; see the official OER portal for item-level credits.',
    license: 'OER portal · verify the specific item license before adaptation',
    url: 'https://web.sas.upenn.edu/ys-korean/',
    note: 'These are original task-based prompts inspired by communicative Korean learning, not copied YSK text or assets. The portal is open educational material, but each book/workbook/asset must be checked for its own license.',
    items: [
      { heading: 'Pair work: ask your name', body: 'Apne saathi se naam poochho aur jawab do. Pehle romanization se practice karo, phir Korean mein bolo.', ko: '이름이 뭐예요?', roman: 'I-reumi mwo-ye-yo?', urdu: 'آپ کا نام کیا ہے؟' },
      { heading: 'Listening task: number and time', body: 'Teacher/apka partner time bolta hai; aap options mein sahi time chuno. Numbers aur 시 par dhyan dein.', ko: '내일 3시에 만나요.', roman: 'Nae-il seshi-e mannayo.', urdu: 'کل 3 بجے ملیں گے۔' },
      { heading: 'Communicative task: my work background', body: 'Apne civil background ke bare mein 3 sentences banao: country, industry aur learning goal. Ye interview ke liye bhi kaam aayega.', ko: '저는 건설 현장에서 일합니다.', roman: 'Jeoneun geon-seol hyeong-jang-eseo il-hamnida.', urdu: 'میں تعمیراتی سائٹ پر کام کرتا/کرتی ہوں۔' },
    ],
  },
  {
    id: 'hrd-daily-work',
    title: 'HRD Korea · daily life + workplace',
    source: 'HRD Korea, revised Standard Korean Textbook for EPS-TOPIK (2024 edition) and official open tests.',
    license: 'Official source · KOGL Type 3: attribution + no derivatives for textbook',
    url: 'https://epstopik.hrdkorea.or.kr/epstopik/book/std/standardBookList.do?lang=en',
    note: 'Official textbook and audio are linked for reference. The notes below are original explanations/practice, not adapted HRD textbook content. Do not republish or modify the official textbook under the stated KOGL terms.',
    items: [
      { heading: 'Daily-life scenario', body: 'Apna daily routine 4 sentences mein likho: wake up, work, food, sleep. Pehle Urdu mein banao, phir Korean mein convert karo.', ko: '오늘은 월요일입니다.', roman: 'Oneul-eun wol-yo-il-ibnida.', urdu: 'آج پیر ہے۔' },
      { heading: 'Workplace instruction', body: 'Supervisor ki instruction sun kar action lo: prepare tools, start work, stop work. Agar samajh na aaye to repeat maango.', ko: '도구를 준비하세요.', roman: 'Do-gu-leul jun-bi-ha-se-yo.', urdu: 'औजार تیار کریں۔' },
      { heading: 'Open-test routine', body: 'Official open reading/listening tests download karo, timed practice karo, phir answers/scripts se apni errors review karo. Ye practice samples hain, confidential exam questions nahi.', ko: '정답을 고르세요.', roman: 'Jeong-dap-eul go-reu-se-yo.', urdu: 'صحیح جواب منتخب کریں۔' },
    ],
  },
  {
    id: 'anki-workflow',
    title: 'Anki · spaced repetition workflow',
    source: 'Anki open-source spaced-repetition application; original workflow written for this academy.',
    license: 'Anki is open source; check the license of any shared deck or media before reuse',
    url: 'https://apps.anki.net/',
    note: 'Is module mein koi third-party deck, audio ya text copy nahi kiya gaya. Apne original flashcards banao aur CSV export use karke Apni study routine complete karo.',
    items: [
      { heading: 'Front: Korean word', body: 'Card ke front par Korean word rakho. Back par romanization, Urdu meaning, English aur ek example sentence rakho.', ko: '철근', roman: 'Cheol-geun', urdu: 'ریبار' },
      { heading: 'Review schedule', body: 'Roz naye cards ke saath purane cards review karo. Jo card galat ho usay jaldi dobara dekho; jo yaad ho usay zyada gap do.', ko: '복습', roman: 'Bog-seup', urdu: 'دہرانا' },
      { heading: 'Audio and speaking', body: 'Har card ke saath apni awaz mein bolo. Browser Korean voice available na ho to official audio ya ek Korean-speaking partner use karein.', ko: '말하기', roman: 'Mal-ha-gi', urdu: 'بولنا' },
    ],
  },
];
````

### `src/styles.css`

````css
:root {
  --bg: #f4f7fb;
  --bg-deep: #edf2f8;
  --surface: rgba(255, 255, 255, 0.76);
  --surface-strong: #ffffff;
  --surface-soft: #f7f9fc;
  --paper: #fffefa;
  --sidebar: rgba(250, 252, 255, 0.88);
  --text: #111827;
  --text-soft: #344054;
  --muted: #697586;
  --faint: #98a2b3;
  --border: rgba(16, 24, 40, 0.09);
  --border-strong: rgba(16, 24, 40, 0.15);
  --accent: #0a84ff;
  --accent-dark: #0069d9;
  --accent-soft: #e8f3ff;
  --purple: #5e5ce6;
  --purple-soft: #eeeeff;
  --green: #159a53;
  --green-soft: #e7f8ee;
  --orange: #d97706;
  --orange-soft: #fff3df;
  --red: #d92d20;
  --red-soft: #fff0ee;
  --shadow: 0 12px 34px -18px rgba(16, 40, 75, 0.22), 0 2px 6px rgba(16, 40, 75, 0.04);
  --shadow-lg: 0 24px 70px -28px rgba(16, 40, 75, 0.28), 0 3px 10px rgba(16, 40, 75, 0.05);
  --ease: cubic-bezier(.22, .8, .2, 1);
  --radius: 24px;
  color-scheme: light;
}

:root[data-theme='night'] {
  --bg: #0c111b;
  --bg-deep: #111927;
  --surface: rgba(24, 32, 46, 0.78);
  --surface-strong: #182230;
  --surface-soft: #131c29;
  --paper: #171f2b;
  --sidebar: rgba(13, 20, 31, 0.92);
  --text: #f2f5fa;
  --text-soft: #d0d8e5;
  --muted: #98a6b9;
  --faint: #718096;
  --border: rgba(255, 255, 255, 0.1);
  --border-strong: rgba(255, 255, 255, 0.18);
  --accent: #4da3ff;
  --accent-dark: #83baff;
  --accent-soft: #152c46;
  --purple: #a5a3ff;
  --purple-soft: #252544;
  --green: #5ed692;
  --green-soft: #153326;
  --orange: #ffbd59;
  --orange-soft: #392b18;
  --red: #ff8a80;
  --red-soft: #3b2024;
  --shadow: 0 14px 38px -18px rgba(0, 0, 0, 0.65), 0 2px 6px rgba(0, 0, 0, 0.2);
  --shadow-lg: 0 26px 80px -28px rgba(0, 0, 0, 0.8), 0 3px 10px rgba(0, 0, 0, 0.25);
  color-scheme: dark;
}

:root[data-theme='oled'] {
  --bg: #000000;
  --bg-deep: #080808;
  --surface: rgba(18, 18, 20, 0.88);
  --surface-strong: #121214;
  --surface-soft: #0d0d0f;
  --paper: #111113;
  --sidebar: rgba(5, 5, 6, 0.96);
  --text: #ffffff;
  --text-soft: #dedede;
  --muted: #a1a1aa;
  --faint: #71717a;
  --border: rgba(255, 255, 255, 0.13);
  --border-strong: rgba(255, 255, 255, 0.22);
  --accent: #69aaff;
  --accent-dark: #a1c8ff;
  --accent-soft: #12263d;
  --purple: #b7b5ff;
  --purple-soft: #201d35;
  --green: #6ee7a0;
  --green-soft: #102b1d;
  --orange: #ffc766;
  --orange-soft: #332515;
  --red: #ff9b92;
  --red-soft: #351a1d;
  --shadow: 0 14px 38px -18px rgba(0, 0, 0, 0.9);
  --shadow-lg: 0 26px 80px -28px rgba(0, 0, 0, 0.95);
  color-scheme: dark;
}

* { box-sizing: border-box; }
html { scroll-behavior: smooth; }
body { margin: 0; min-width: 320px; background: var(--bg); color: var(--text); font-family: -apple-system, BlinkMacSystemFont, "SF Pro Text", "Segoe UI", Roboto, "Noto Sans", "Noto Sans KR", "Malgun Gothic", Arial, sans-serif; -webkit-font-smoothing: antialiased; }
button, input, select { font: inherit; }
button, a { -webkit-tap-highlight-color: transparent; }
button { color: inherit; }
a { color: inherit; }
button:focus-visible, a:focus-visible, input:focus-visible, select:focus-visible { outline: 3px solid color-mix(in srgb, var(--accent) 65%, transparent); outline-offset: 3px; }
::selection { background: color-mix(in srgb, var(--accent) 25%, transparent); }

.app-shell { min-height: 100vh; position: relative; isolation: isolate; }
.ambient { position: fixed; z-index: -1; border-radius: 999px; pointer-events: none; filter: blur(2px); opacity: .7; }
.ambient-one { width: 52vw; height: 52vw; left: 18vw; top: -32vw; background: radial-gradient(circle, color-mix(in srgb, var(--accent) 13%, transparent), transparent 68%); }
.ambient-two { width: 42vw; height: 42vw; right: -20vw; bottom: -22vw; background: radial-gradient(circle, color-mix(in srgb, var(--purple) 10%, transparent), transparent 68%); }
:root[data-theme='oled'] .ambient { display: none; }

.sidebar { position: fixed; z-index: 30; inset: 0 auto 0 0; width: 248px; padding: 28px 18px 20px; display: flex; flex-direction: column; background: var(--sidebar); border-right: 1px solid var(--border); backdrop-filter: blur(24px) saturate(150%); -webkit-backdrop-filter: blur(24px) saturate(150%); }
.brand { display: flex; align-items: center; gap: 12px; padding: 0 10px; }
.brand-mark { position: relative; display: inline-grid; place-items: center; flex: none; width: 42px; height: 42px; border-radius: 14px; color: white; background: linear-gradient(145deg, #36a5ff, #0868e8); box-shadow: 0 7px 18px -7px rgba(10, 132, 255, .75), inset 0 1px 0 rgba(255,255,255,.45); font-size: 23px; font-weight: 750; }
.brand-mark i { position: absolute; width: 8px; height: 8px; right: -3px; top: -3px; border-radius: 50%; background: #8ee6b0; border: 2px solid var(--sidebar); }
.brand-copy { display: flex; flex-direction: column; line-height: 1.1; }
.brand-copy strong { font-size: 16px; letter-spacing: -.3px; }
.brand-copy small { margin-top: 5px; color: var(--muted); font-size: 11px; font-weight: 650; letter-spacing: 1.8px; text-transform: uppercase; }
.sidebar-label { margin: 42px 14px 12px; color: var(--faint); font-size: 10px; font-weight: 750; letter-spacing: 1.5px; }
.side-nav { display: flex; flex-direction: column; gap: 5px; }
.side-nav-item { position: relative; display: flex; align-items: center; gap: 12px; width: 100%; min-height: 46px; padding: 10px 13px; border: 0; border-radius: 14px; background: transparent; color: var(--muted); cursor: pointer; text-align: left; font-size: 14px; font-weight: 600; transition: color .25s var(--ease), background .25s var(--ease), transform .18s var(--ease); }
.side-nav-item:hover { color: var(--text); background: color-mix(in srgb, var(--text) 5%, transparent); }
.side-nav-item:active { transform: scale(.97); }
.side-nav-item.active { color: var(--accent); background: var(--accent-soft); }
.side-nav-item.active svg { stroke-width: 2.2; }
.nav-active-dot { position: absolute; right: 12px; width: 6px; height: 6px; border-radius: 50%; background: var(--accent); box-shadow: 0 0 0 4px color-mix(in srgb, var(--accent) 12%, transparent); }
.sidebar-spacer { flex: 1; min-height: 28px; }
.sidebar-focus { padding: 17px; border-radius: 20px; }
.focus-icon { display: inline-grid; place-items: center; flex: none; width: 38px; height: 38px; border-radius: 13px; color: var(--accent); background: var(--accent-soft); }
.sidebar-focus strong { display: block; margin-top: 13px; font-size: 13px; line-height: 1.35; }
.sidebar-focus p { margin: 7px 0 13px; color: var(--muted); font-size: 12px; line-height: 1.55; }
.sidebar-focus button { display: flex; align-items: center; gap: 6px; padding: 0; border: 0; background: none; color: var(--accent); cursor: pointer; font-size: 12px; font-weight: 700; }
.settings-link { margin-top: 10px; }
.sidebar-foot { padding: 20px 10px 0; color: var(--faint); font-size: 10px; line-height: 1.5; }
.sidebar-foot span { color: var(--accent); margin-left: 5px; }

.main-column { min-height: 100vh; margin-left: 248px; }
.topbar { position: sticky; z-index: 20; top: 0; display: flex; align-items: center; justify-content: space-between; min-height: 82px; padding: 16px 34px; border-bottom: 1px solid var(--border); background: color-mix(in srgb, var(--bg) 82%, transparent); backdrop-filter: blur(20px) saturate(150%); -webkit-backdrop-filter: blur(20px) saturate(150%); }
.topbar-title { display: flex; align-items: center; gap: 12px; }
.topbar-kicker { display: block; margin-bottom: 4px; color: var(--faint); font-size: 9px; font-weight: 800; letter-spacing: 1.5px; }
.topbar h2 { margin: 0; font-size: 17px; letter-spacing: -.3px; }
.mobile-brand { display: none; }
.topbar-actions { display: flex; align-items: center; gap: 10px; }
.streak-pill { display: inline-flex; align-items: center; gap: 7px; min-height: 40px; padding: 8px 13px; border: 1px solid var(--border); border-radius: 999px; background: var(--surface); color: var(--orange); cursor: pointer; font-size: 12px; font-weight: 700; transition: transform .2s var(--ease), background .2s; }
.streak-pill:hover { background: var(--orange-soft); transform: translateY(-2px); }
.icon-btn { display: inline-grid; place-items: center; flex: none; width: 44px; height: 44px; padding: 0; border: 1px solid var(--border); border-radius: 14px; background: var(--surface); color: var(--text-soft); cursor: pointer; transition: transform .18s var(--ease), background .25s, color .25s, border-color .25s; }
.icon-btn:hover { color: var(--accent); background: var(--accent-soft); border-color: color-mix(in srgb, var(--accent) 25%, var(--border)); transform: translateY(-2px); }
.icon-btn:active, .btn:active { transform: scale(.96); }
.icon-btn.small { width: 36px; height: 36px; border-radius: 12px; }
.avatar-button { border-radius: 50%; color: white; background: linear-gradient(145deg, #5e5ce6, #0a84ff); font-size: 14px; font-weight: 800; }
.main-content { width: 100%; max-width: 1440px; margin: 0 auto; padding: 30px 34px 70px; }
.bottom-nav { display: none; }

.view { animation: viewIn .48s var(--ease) both; }
@keyframes viewIn { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: translateY(0); } }
.glass { background: var(--surface); border: 1px solid var(--border); box-shadow: var(--shadow); backdrop-filter: blur(20px) saturate(145%); -webkit-backdrop-filter: blur(20px) saturate(145%); }
.eyebrow { color: var(--accent); font-size: 10px; font-weight: 800; letter-spacing: 1.45px; line-height: 1.4; text-transform: uppercase; }
h1, h2, h3, p { margin-top: 0; }
h1, h2, h3 { letter-spacing: -.55px; }
p { color: var(--muted); line-height: 1.65; }
.muted-copy { color: var(--muted); font-size: 13px; line-height: 1.6; }
.status-dot { display: inline-block; width: 7px; height: 7px; margin-right: 7px; border-radius: 50%; background: #35c777; box-shadow: 0 0 0 4px rgba(53,199,119,.13); }

.btn { display: inline-flex; align-items: center; justify-content: center; gap: 8px; min-height: 46px; padding: 11px 18px; border: 1px solid transparent; border-radius: 14px; cursor: pointer; font-size: 13px; font-weight: 750; line-height: 1.2; text-decoration: none; transition: transform .18s var(--ease), background .25s, box-shadow .25s, border-color .25s, color .25s; }
.btn:disabled { cursor: not-allowed; opacity: .45; transform: none; }
.btn-primary { color: white; background: linear-gradient(145deg, #2ba5ff, #0877ed); box-shadow: 0 8px 20px -9px rgba(10,132,255,.8), inset 0 1px 0 rgba(255,255,255,.35); }
.btn-primary:hover:not(:disabled) { background: linear-gradient(145deg, #43afff, #0a84ff); box-shadow: 0 11px 25px -9px rgba(10,132,255,.9); transform: translateY(-2px); }
.btn-secondary { color: var(--text-soft); background: var(--surface-strong); border-color: var(--border-strong); box-shadow: 0 2px 5px rgba(16,40,75,.03); }
.btn-secondary:hover:not(:disabled) { color: var(--accent); border-color: color-mix(in srgb, var(--accent) 35%, var(--border)); background: var(--accent-soft); transform: translateY(-2px); }
.btn-soft { color: var(--accent); background: var(--accent-soft); border-color: transparent; }
.btn-soft:hover { background: color-mix(in srgb, var(--accent) 17%, var(--surface)); }
.btn-danger { color: var(--red); background: var(--red-soft); border-color: color-mix(in srgb, var(--red) 18%, transparent); }
.btn-danger:hover { background: color-mix(in srgb, var(--red) 15%, var(--surface)); }
.btn-full { width: 100%; }
.text-button { display: inline-flex; align-items: center; justify-content: center; gap: 6px; padding: 5px 0; border: 0; background: none; color: var(--accent); cursor: pointer; font-size: 12px; font-weight: 750; white-space: nowrap; transition: gap .25s var(--ease), color .2s; }
.text-button:hover { gap: 10px; color: var(--accent-dark); }
.full-width { width: 100%; }
.back-link { display: inline-flex; align-items: center; gap: 7px; padding: 6px 0; border: 0; background: none; color: var(--muted); cursor: pointer; font-size: 13px; font-weight: 650; transition: color .2s, gap .25s var(--ease); }
.back-link:hover { color: var(--accent); gap: 10px; }

.page-header { display: flex; align-items: flex-end; justify-content: space-between; gap: 24px; margin: 4px 0 28px; }
.page-header h1 { margin: 8px 0 8px; font-size: clamp(28px, 3vw, 38px); line-height: 1.12; }
.page-header p { max-width: 660px; margin: 0; font-size: 14px; }
.page-header-action { flex: none; padding-bottom: 3px; }
.header-count { display: inline-flex; padding: 8px 12px; border: 1px solid var(--border); border-radius: 999px; color: var(--muted); background: var(--surface); font-size: 12px; font-weight: 650; }

.hero { position: relative; display: grid; grid-template-columns: minmax(0, 1.25fr) minmax(300px, .75fr); gap: 28px; min-height: 350px; padding: 36px; overflow: hidden; border-radius: 30px; background: linear-gradient(125deg, color-mix(in srgb, var(--surface-strong) 88%, var(--accent-soft)), var(--surface)); box-shadow: var(--shadow-lg); }
.hero::after { content: ''; position: absolute; width: 280px; height: 280px; left: -170px; bottom: -190px; border-radius: 50%; background: var(--accent-soft); filter: blur(2px); pointer-events: none; }
.hero-copy { position: relative; z-index: 2; display: flex; flex-direction: column; align-items: flex-start; justify-content: center; }
.hero-eyebrow { margin-bottom: 16px; }
.hero h1 { margin: 0 0 15px; font-size: clamp(32px, 4vw, 49px); line-height: 1.08; letter-spacing: -1.8px; }
.hero h1 span { color: var(--accent); }
.hero-copy > p { max-width: 510px; margin-bottom: 23px; font-size: 14px; }
.hero-actions { display: flex; flex-wrap: wrap; gap: 10px; }
.hero-meta { display: flex; flex-wrap: wrap; gap: 15px; margin-top: 23px; color: var(--muted); font-size: 11px; font-weight: 650; }
.hero-meta span { display: inline-flex; align-items: center; gap: 6px; }
.hero-meta svg { color: var(--accent); }
.hero-visual { position: relative; min-height: 275px; overflow: hidden; border-radius: 23px; color: white; background: linear-gradient(145deg, #142a4b, #0b1529 70%); box-shadow: inset 0 1px 0 rgba(255,255,255,.13), 0 18px 35px -20px rgba(5,20,50,.8); }
.hero-grid-pattern { position: absolute; inset: 0; opacity: .22; background-image: linear-gradient(rgba(255,255,255,.14) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.14) 1px, transparent 1px); background-size: 30px 30px; mask-image: linear-gradient(to bottom, black, transparent 90%); }
.hero-construction { position: absolute; right: -15px; bottom: -5px; width: 100%; height: 75%; fill: none; stroke: rgba(135,190,255,.18); stroke-width: 2; }
.hero-korean { position: absolute; top: 36px; left: 27px; font-size: clamp(28px, 3vw, 39px); font-weight: 750; letter-spacing: -1px; }
.hero-roman { position: absolute; top: 88px; left: 29px; color: #9fc8f5; font-size: 12px; letter-spacing: .4px; }
.hero-urdu { position: absolute; top: 111px; left: 29px; color: #d5e6fa; font-size: 14px; }
.hero-ring { position: absolute; right: 20px; bottom: 24px; padding: 7px; border-radius: 50%; background: rgba(255,255,255,.07); backdrop-filter: blur(10px); }
.visual-caption { position: absolute; left: 28px; bottom: 27px; color: #83a4c9; font-size: 8px; font-weight: 800; letter-spacing: 1.2px; }
.progress-ring { position: relative; display: inline-grid; place-items: center; flex: none; }
.progress-ring svg { position: absolute; inset: 0; width: 100%; height: 100%; transform: rotate(-90deg); }
.progress-ring circle { fill: none; stroke-width: 7; }
.ring-track { stroke: color-mix(in srgb, var(--text) 10%, transparent); }
.ring-value { stroke: var(--accent); stroke-linecap: round; transition: stroke-dashoffset .7s var(--ease); }
.hero-ring .ring-track { stroke: rgba(255,255,255,.16); }
.hero-ring .ring-value { stroke: #8ee6b0; }
.progress-ring > span { position: relative; display: flex; flex-direction: column; align-items: center; line-height: 1; }
.progress-ring strong { font-size: 20px; letter-spacing: -1px; }
.progress-ring small { margin-top: 5px; color: var(--muted); font-size: 9px; font-weight: 700; text-transform: uppercase; letter-spacing: .7px; }
.hero-ring .progress-ring small { color: #9fc8f5; }
.hero-ring .progress-ring strong { font-size: 18px; }

.stats-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 14px; margin: 18px 0 31px; }
.stat-card { display: grid; grid-template-columns: auto 1fr; grid-template-rows: auto auto; column-gap: 12px; align-items: center; padding: 17px; border-radius: 20px; }
.stat-icon { grid-row: 1 / 3; display: grid; place-items: center; width: 42px; height: 42px; border-radius: 14px; }
.stat-icon.blue, .practice-option-icon.blue { color: var(--accent); background: var(--accent-soft); }
.stat-icon.green, .practice-option-icon.green { color: var(--green); background: var(--green-soft); }
.stat-icon.purple, .practice-option-icon.purple { color: var(--purple); background: var(--purple-soft); }
.stat-icon.orange, .practice-option-icon.orange { color: var(--orange); background: var(--orange-soft); }
.stat-card div { display: flex; align-items: baseline; gap: 5px; }
.stat-card strong { font-size: 23px; letter-spacing: -1px; }
.stat-card strong em { color: var(--faint); font-size: 13px; font-style: normal; font-weight: 600; letter-spacing: 0; }
.stat-card div span { color: var(--text-soft); font-size: 11px; font-weight: 650; }
.stat-card > small { grid-column: 2; margin-top: 3px; color: var(--faint); font-size: 10px; }
.dashboard-section-heading { display: flex; align-items: flex-end; justify-content: space-between; gap: 15px; margin: 0 0 14px; }
.dashboard-section-heading h2 { margin: 5px 0 0; font-size: 21px; }

.lesson-card { display: flex; align-items: stretch; width: 100%; min-height: 174px; padding: 0; overflow: hidden; border: 1px solid var(--border); border-radius: 23px; background: var(--surface); box-shadow: var(--shadow); color: var(--text); cursor: pointer; text-align: left; transition: transform .35s var(--ease), box-shadow .35s var(--ease), border-color .25s; }
.lesson-card:hover { transform: translateY(-5px); border-color: color-mix(in srgb, var(--accent) 28%, var(--border)); box-shadow: var(--shadow-lg); }
.lesson-cover { position: relative; display: flex; flex: none; flex-direction: column; align-items: flex-start; justify-content: space-between; width: 145px; padding: 19px; overflow: hidden; color: white; background: linear-gradient(145deg, var(--lesson-color), #172554); }
.lesson-cover::after { content: ''; position: absolute; width: 130px; height: 130px; right: -65px; bottom: -65px; border: 1px solid rgba(255,255,255,.25); border-radius: 50%; box-shadow: 0 0 0 18px rgba(255,255,255,.05), 0 0 0 36px rgba(255,255,255,.04); }
.cover-korean { position: relative; z-index: 1; font-size: 51px; font-weight: 750; line-height: 1; }
.cover-week { position: relative; z-index: 1; font-size: 9px; font-weight: 800; letter-spacing: 1.3px; opacity: .8; }
.cover-line { position: absolute; left: 19px; bottom: 47px; width: 35px; height: 2px; background: rgba(255,255,255,.55); }
.lesson-card-body { display: flex; flex: 1; flex-direction: column; min-width: 0; padding: 19px 21px; }
.lesson-meta { display: flex; align-items: center; justify-content: space-between; gap: 10px; margin-bottom: 9px; color: var(--faint); font-size: 10px; font-weight: 700; text-transform: uppercase; letter-spacing: .7px; }
.lesson-meta span:last-child { display: inline-flex; align-items: center; gap: 4px; text-transform: none; letter-spacing: 0; }
.lesson-card-body > strong { font-size: 17px; line-height: 1.3; }
.lesson-summary { display: -webkit-box; overflow: hidden; margin-top: 7px; color: var(--muted); font-size: 12px; line-height: 1.5; -webkit-box-orient: vertical; -webkit-line-clamp: 2; }
.lesson-card-footer { display: flex; align-items: center; justify-content: space-between; margin-top: auto; padding-top: 13px; }
.status-badge { display: inline-flex; align-items: center; gap: 4px; width: fit-content; padding: 5px 8px; border-radius: 999px; color: var(--accent); background: var(--accent-soft); font-size: 10px; font-weight: 750; }
.status-badge.done { color: var(--green); background: var(--green-soft); }
.round-arrow { display: grid; place-items: center; width: 30px; height: 30px; border-radius: 50%; color: var(--accent); background: var(--accent-soft); transition: transform .3s var(--ease); }
.lesson-card:hover .round-arrow { transform: translateX(4px); }
.lesson-card-large { min-height: 190px; }
.lesson-card-large .lesson-cover { width: 205px; padding: 23px; }
.lesson-card-large .cover-korean { font-size: 65px; }
.lesson-card-large .lesson-card-body { padding: 23px 25px; }
.lesson-card-large .lesson-card-body > strong { font-size: 21px; }
.lesson-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px; }
.filter-row { display: flex; flex-wrap: wrap; gap: 7px; margin: 0 0 22px; }
.filter-row button { min-height: 36px; padding: 7px 13px; border: 1px solid var(--border); border-radius: 999px; background: var(--surface); color: var(--muted); cursor: pointer; font-size: 11px; font-weight: 700; transition: all .25s var(--ease); }
.filter-row button:hover { color: var(--accent); border-color: color-mix(in srgb, var(--accent) 30%, var(--border)); }
.filter-row button.active { color: white; background: var(--accent); border-color: var(--accent); box-shadow: 0 5px 13px -7px var(--accent); }
.info-banner { display: flex; align-items: flex-start; gap: 13px; margin-top: 24px; padding: 17px 19px; border: 1px solid color-mix(in srgb, var(--accent) 15%, var(--border)); border-radius: 18px; background: var(--accent-soft); color: var(--accent); }
.info-banner > svg { flex: none; margin-top: 2px; }
.info-banner strong { display: block; color: var(--text); font-size: 13px; }
.info-banner p { margin: 4px 0 0; color: var(--muted); font-size: 12px; }
.info-banner.compact { margin-top: 20px; padding: 13px; }

.dashboard-lower-grid { display: grid; grid-template-columns: 1.1fr .9fr; gap: 17px; margin-top: 28px; }
.today-plan, .week-snapshot, .score-card, .official-note { padding: 23px; border-radius: 23px; }
.card-heading { display: flex; align-items: flex-start; justify-content: space-between; gap: 12px; }
.card-heading h3 { margin: 6px 0 0; font-size: 18px; }
.soft-icon { display: grid; place-items: center; width: 36px; height: 36px; border-radius: 12px; color: var(--purple); background: var(--purple-soft); }
.timeline-list { margin: 19px 0; }
.timeline-item { display: grid; grid-template-columns: 43px 1fr auto; gap: 11px; align-items: center; padding: 11px 0; border-bottom: 1px solid var(--border); }
.timeline-item:last-child { border-bottom: 0; }
.timeline-time { display: flex; flex-direction: column; align-items: center; justify-content: center; width: 40px; height: 40px; border-radius: 13px; color: var(--accent); background: var(--accent-soft); font-size: 14px; font-weight: 800; line-height: 1; }
.timeline-time span { margin-top: 3px; font-size: 8px; font-weight: 700; }
.timeline-item strong { display: block; font-size: 12px; }
.timeline-item p { margin: 3px 0 0; font-size: 11px; line-height: 1.4; }
.timeline-item > svg { color: var(--faint); }
.week-snapshot > .muted-copy { margin: 12px 0 18px; }
.week-dots { display: flex; align-items: flex-start; justify-content: space-between; gap: 4px; margin: 5px 0 22px; }
.week-dots button { display: flex; flex: 1; flex-direction: column; align-items: center; gap: 6px; padding: 0; border: 0; background: none; color: var(--faint); cursor: pointer; }
.week-dots button > span { display: grid; place-items: center; width: 29px; height: 29px; border: 1px solid var(--border); border-radius: 10px; background: var(--surface-soft); font-size: 10px; font-weight: 800; transition: all .3s var(--ease); }
.week-dots button small { font-size: 8px; font-weight: 700; }
.week-dots button.current > span { color: white; background: var(--accent); border-color: var(--accent); box-shadow: 0 5px 12px -6px var(--accent); transform: translateY(-3px); }
.week-dots button.current { color: var(--accent); }
.week-dots button.past > span { color: var(--green); background: var(--green-soft); border-color: transparent; }
.week-focus-card { display: flex; align-items: center; gap: 11px; padding: 13px; border-radius: 16px; background: var(--surface-soft); }
.week-focus-card strong { display: block; font-size: 12px; }
.week-focus-card p { margin: 4px 0 0; font-size: 11px; }
.week-snapshot > .text-button { margin-top: 17px; }
.vocab-strip-section { margin-top: 30px; }
.vocab-chips { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 10px; }
.vocab-chip { display: flex; flex-direction: column; align-items: flex-start; min-height: 116px; padding: 15px; border-radius: 18px; color: var(--text); cursor: pointer; text-align: left; transition: transform .3s var(--ease), border-color .25s; }
.vocab-chip:hover { transform: translateY(-4px); border-color: color-mix(in srgb, var(--accent) 30%, var(--border)); }
.chip-korean { margin-bottom: 9px; font-size: 21px; font-weight: 750; }
.vocab-chip > span:nth-child(2) { color: var(--accent); font-size: 10px; font-weight: 650; }
.vocab-chip small { margin-top: auto; padding-top: 8px; color: var(--muted); font-size: 10px; }

.reader-view { max-width: 1160px; margin: 0 auto; }
.reader-header { display: flex; align-items: center; gap: 22px; margin: 17px 0 22px; padding: 23px; border-radius: 25px; }
.reader-cover { display: flex; flex: none; flex-direction: column; justify-content: space-between; width: 105px; height: 135px; padding: 15px; border-radius: 16px; color: white; background: linear-gradient(145deg, var(--lesson-color), #172554); box-shadow: 0 10px 22px -12px var(--lesson-color); }
.reader-cover span { font-size: 43px; font-weight: 750; line-height: 1; }
.reader-cover small { font-size: 8px; font-weight: 800; letter-spacing: 1px; }
.reader-header-copy { flex: 1; }
.reader-header-copy h1 { margin: 7px 0 7px; font-size: 27px; }
.reader-header-copy p { margin: 0; font-size: 13px; }
.reader-header-meta { display: flex; flex-wrap: wrap; gap: 14px; margin-top: 15px; color: var(--muted); font-size: 11px; font-weight: 650; }
.reader-header-meta span { display: inline-flex; align-items: center; gap: 5px; }
.completed-text { color: var(--green) !important; }
.reader-audio { align-self: flex-start; color: var(--accent); background: var(--accent-soft); }
.reader-layout { display: grid; grid-template-columns: minmax(0, 1fr) 265px; gap: 20px; align-items: start; }
.reader-paper { padding: 34px 38px; border-radius: 25px; background: var(--paper); }
.reader-block { padding: 0 0 25px; margin-bottom: 25px; border-bottom: 1px solid var(--border); }
.reader-block:last-child { margin-bottom: 0; padding-bottom: 0; border-bottom: 0; }
.reader-block h2, .grammar-block h2 { margin: 0 0 10px; font-size: 19px; }
.reader-block p, .grammar-block p { margin: 0; font-size: 14px; }
.grammar-block { position: relative; margin-bottom: 25px; padding: 20px; overflow: hidden; border: 1px solid color-mix(in srgb, var(--green) 18%, var(--border)); border-radius: 18px; background: var(--green-soft); }
.grammar-label { display: block; margin-bottom: 9px; color: var(--green); font-size: 9px; font-weight: 800; letter-spacing: 1.2px; }
.grammar-block h2 { color: var(--green); font-size: 17px; }
.grammar-block p { color: var(--text-soft); }
.word-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 9px; }
.word-card { position: relative; display: flex; flex-direction: column; align-items: flex-start; min-height: 100px; padding: 13px 30px 13px 14px; border: 1px solid var(--border); border-radius: 15px; background: var(--surface-soft); color: var(--text); cursor: pointer; text-align: left; transition: transform .25s var(--ease), background .25s, border-color .25s; }
.word-card:hover { transform: translateY(-3px); border-color: color-mix(in srgb, var(--accent) 30%, var(--border)); background: var(--accent-soft); }
.word-card > svg { position: absolute; top: 13px; right: 11px; color: var(--faint); }
.word-korean { font-size: 21px; font-weight: 750; }
.word-roman { margin-top: 5px; color: var(--accent); font-size: 11px; }
.word-urdu { margin-top: 5px; color: var(--muted); font-size: 12px; }
.dialogue-block { margin-bottom: 18px; padding: 20px; border-left: 3px solid var(--accent); border-radius: 0 17px 17px 0; background: var(--surface-soft); }
.dialogue-top { display: flex; align-items: center; justify-content: space-between; gap: 12px; }
.dialogue-korean { font-size: 26px; font-weight: 700; line-height: 1.45; }
.audio-button { width: 38px; height: 38px; border-radius: 50%; color: var(--accent); background: var(--accent-soft); }
.dialogue-roman { margin: 8px 0 0; color: var(--accent); font-size: 12px; font-style: italic; }
.dialogue-urdu { margin: 7px 0 0; color: var(--text-soft); font-size: 14px; }
.dialogue-note { margin: 11px 0 0; padding-top: 10px; border-top: 1px solid var(--border); font-size: 11px; }
.reader-side { display: flex; flex-direction: column; gap: 15px; }
.side-card { padding: 20px; border-radius: 21px; }
.side-card h3 { margin: 7px 0 9px; font-size: 16px; }
.side-card p { font-size: 12px; }
.goal-check { display: flex; align-items: center; gap: 7px; margin-top: 11px; color: var(--text-soft); font-size: 11px; }
.goal-check svg { color: var(--green); }
.side-vocab { display: flex; flex-wrap: wrap; gap: 6px; }
.side-vocab button { display: inline-flex; align-items: center; gap: 5px; padding: 7px 9px; border: 1px solid var(--border); border-radius: 10px; background: var(--surface-soft); color: var(--text-soft); cursor: pointer; font-size: 13px; }
.side-vocab button:hover { color: var(--accent); background: var(--accent-soft); }
.reader-actions { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 22px; }

.quiz-view { max-width: 850px; margin: 0 auto; }
.quiz-topbar { display: flex; align-items: center; justify-content: space-between; gap: 15px; margin-bottom: 15px; }
.quiz-topbar > div { display: flex; flex-direction: column; gap: 4px; text-align: center; }
.quiz-topbar strong { font-size: 13px; }
.timer-pill { display: inline-flex; align-items: center; gap: 6px; padding: 9px 12px; border: 1px solid var(--border); border-radius: 999px; color: var(--text-soft); background: var(--surface); font-size: 12px; font-weight: 750; font-variant-numeric: tabular-nums; }
.timer-pill.urgent { color: var(--red); background: var(--red-soft); border-color: transparent; }
.quiz-progress { height: 7px; margin-bottom: 20px; overflow: hidden; border-radius: 999px; background: var(--border); }
.quiz-progress span { display: block; height: 100%; border-radius: inherit; background: linear-gradient(90deg, var(--accent), var(--purple)); transition: width .45s var(--ease); }
.question-card { padding: 28px; border-radius: 25px; }
.question-meta { display: flex; align-items: center; justify-content: space-between; gap: 12px; margin-bottom: 20px; }
.hint-box { display: flex; align-items: flex-start; gap: 8px; margin-bottom: 17px; padding: 12px; border-radius: 13px; color: var(--orange); background: var(--orange-soft); font-size: 12px; line-height: 1.5; }
.hint-box svg { flex: none; margin-top: 1px; }
.reading-passage, .listening-card { margin-bottom: 23px; padding: 22px; border: 1px solid var(--border); border-radius: 18px; background: var(--surface-soft); }
.passage-label, .transcript > span { display: block; margin-bottom: 12px; color: var(--faint); font-size: 9px; font-weight: 800; letter-spacing: 1.2px; }
.korean-text { margin: 0; color: var(--text); font-size: clamp(23px, 3vw, 31px); font-weight: 700; line-height: 1.55; }
.listen-main { display: flex; align-items: center; gap: 13px; width: 100%; padding: 0; border: 0; background: none; color: var(--text); cursor: pointer; text-align: left; }
.listen-icon { display: grid; place-items: center; flex: none; width: 53px; height: 53px; border-radius: 17px; color: white; background: linear-gradient(145deg, var(--purple), var(--accent)); box-shadow: 0 8px 18px -9px var(--purple); }
.listen-main > span:nth-child(2) { display: flex; flex: 1; flex-direction: column; gap: 5px; }
.listen-main strong { font-size: 15px; }
.listen-main small { color: var(--muted); font-size: 11px; }
.listen-main > svg { color: var(--accent); }
.transcript { margin-top: 18px; padding-top: 16px; border-top: 1px solid var(--border); }
.transcript .korean-text { font-size: 20px; }
.transcript .text-button { margin-top: 10px; }
.question-prompt { margin: 0 0 16px; font-size: 18px; line-height: 1.4; }
.options-list { display: grid; gap: 9px; }
.option-button { display: flex; align-items: center; gap: 12px; width: 100%; min-height: 55px; padding: 11px 14px; border: 1px solid var(--border); border-radius: 15px; background: var(--surface-soft); color: var(--text-soft); cursor: pointer; text-align: left; transition: transform .2s var(--ease), border-color .25s, background .25s, color .25s; }
.option-button:hover:not(:disabled) { border-color: color-mix(in srgb, var(--accent) 35%, var(--border)); background: var(--accent-soft); transform: translateX(3px); }
.option-button.selected { color: var(--accent); border-color: var(--accent); background: var(--accent-soft); }
.option-button.correct { color: var(--green); border-color: var(--green); background: var(--green-soft); }
.option-button.wrong { color: var(--red); border-color: var(--red); background: var(--red-soft); }
.option-button:disabled { cursor: default; opacity: 1; }
.option-letter { display: grid; place-items: center; flex: none; width: 29px; height: 29px; border: 1px solid var(--border); border-radius: 9px; color: var(--muted); background: var(--surface-strong); font-size: 11px; font-weight: 800; }
.option-button.selected .option-letter, .option-button.correct .option-letter { color: currentColor; border-color: currentColor; }
.option-text { flex: 1; font-size: 14px; font-weight: 600; }
.answer-feedback { display: flex; align-items: flex-start; gap: 11px; margin-top: 18px; padding: 15px; border-radius: 15px; }
.answer-feedback.success { color: var(--green); background: var(--green-soft); }
.answer-feedback.error { color: var(--red); background: var(--red-soft); }
.answer-feedback > span { display: grid; place-items: center; flex: none; width: 28px; height: 28px; border-radius: 50%; background: color-mix(in srgb, currentColor 12%, transparent); }
.answer-feedback strong { display: block; font-size: 13px; }
.answer-feedback p { margin: 4px 0 0; color: var(--text-soft); font-size: 12px; }
.question-actions { display: flex; align-items: center; justify-content: space-between; gap: 12px; margin-top: 23px; }
.question-actions .muted-copy { font-size: 11px; }
.quiz-finish { max-width: 650px; margin: 20px auto; }
.finish-card { display: flex; flex-direction: column; align-items: center; padding: 36px; border-radius: 28px; text-align: center; }
.finish-icon { display: grid; place-items: center; width: 62px; height: 62px; margin-bottom: 18px; border-radius: 20px; color: var(--accent); background: var(--accent-soft); }
.finish-card h1 { margin: 9px 0 8px; font-size: 28px; }
.finish-card > p { margin-bottom: 20px; }
.finish-score { display: flex; flex-direction: column; margin: 18px 0; }
.finish-score strong { font-size: 25px; }
.finish-score span { margin-top: 4px; color: var(--muted); font-size: 12px; }
.finish-actions { display: flex; flex-wrap: wrap; justify-content: center; gap: 9px; }
.finish-card .finish-note { margin: 23px 0 0; font-size: 11px; }

.practice-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px; }
.practice-option { position: relative; display: flex; flex-direction: column; align-items: flex-start; min-height: 230px; padding: 24px; overflow: hidden; border-radius: 24px; color: var(--text); cursor: pointer; text-align: left; transition: transform .35s var(--ease), box-shadow .35s var(--ease), border-color .25s; }
.practice-option:hover { transform: translateY(-5px); box-shadow: var(--shadow-lg); border-color: color-mix(in srgb, var(--accent) 28%, var(--border)); }
.practice-option.featured { background: linear-gradient(135deg, var(--surface), var(--accent-soft)); }
.practice-option-icon { display: grid; place-items: center; width: 49px; height: 49px; margin-bottom: 20px; border-radius: 16px; }
.practice-option h3 { margin: 7px 0 8px; font-size: 20px; }
.practice-option p { max-width: 330px; margin-bottom: 20px; font-size: 12px; }
.practice-option-footer { display: flex; align-items: center; justify-content: space-between; width: 100%; margin-top: auto; padding-top: 14px; border-top: 1px solid var(--border); color: var(--accent); font-size: 12px; font-weight: 750; }
.practice-bottom-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-top: 22px; }
.score-card .card-heading { align-items: center; }
.score-card > p { margin: 15px 0; font-size: 12px; }
.official-note { display: flex; align-items: flex-start; gap: 13px; }
.official-note h3 { margin: 7px 0 8px; font-size: 17px; }
.official-note p { font-size: 12px; }

.flashcard-layout { display: grid; grid-template-columns: minmax(0, 1.25fr) minmax(260px, .75fr); gap: 22px; align-items: start; max-width: 1000px; }
.flashcard { display: flex; flex-direction: column; width: 100%; min-height: 370px; padding: 25px; overflow: hidden; border: 1px solid var(--border); border-radius: 28px; background: linear-gradient(145deg, var(--surface-strong), var(--accent-soft)); box-shadow: var(--shadow-lg); color: var(--text); cursor: pointer; text-align: left; transition: transform .35s var(--ease), box-shadow .35s var(--ease); }
.flashcard:hover { transform: translateY(-4px); }
.flashcard-top, .flashcard-bottom { display: flex; align-items: center; justify-content: space-between; gap: 10px; color: var(--faint); font-size: 9px; font-weight: 800; letter-spacing: 1px; }
.flashcard-content { display: flex; flex: 1; flex-direction: column; align-items: center; justify-content: center; padding: 25px; text-align: center; }
.flashcard.flipped .flashcard-content { animation: flipIn .45s var(--ease); }
@keyframes flipIn { from { opacity: 0; transform: rotateX(35deg) translateY(8px); } to { opacity: 1; transform: rotateX(0) translateY(0); } }
.flashcard-korean { font-size: clamp(45px, 7vw, 72px); line-height: 1.25; letter-spacing: -2px; }
.flashcard-roman { margin-top: 15px; color: var(--accent); font-size: 16px; }
.flashcard-urdu { max-width: 400px; font-size: clamp(28px, 4vw, 43px); line-height: 1.5; }
.flashcard-english { margin-top: 15px; color: var(--muted); font-size: 18px; }
.flashcard-bottom { justify-content: center; color: var(--muted); font-size: 11px; font-weight: 600; letter-spacing: 0; }
.flashcard-controls { display: flex; align-items: center; justify-content: center; gap: 18px; margin-top: 16px; color: var(--muted); font-size: 12px; font-weight: 700; }
.flashcard-side { padding: 24px; border-radius: 24px; }
.flashcard-side h3 { margin: 8px 0; font-size: 20px; }
.flashcard-side > p { font-size: 12px; }
.flashcard-actions { display: flex; flex-direction: column; gap: 9px; margin-top: 20px; }

.roadmap-progress { padding: 5px; border-radius: 50%; background: var(--surface); }
.roadmap-banner { display: flex; align-items: center; gap: 13px; margin-bottom: 22px; padding: 18px 21px; border-radius: 20px; }
.roadmap-banner > div { flex: 1; }
.roadmap-banner strong { display: block; font-size: 14px; }
.roadmap-banner p { margin: 4px 0 0; font-size: 12px; }
.roadmap-list { display: flex; flex-direction: column; gap: 14px; }
.roadmap-week { display: flex; gap: 20px; padding: 23px; border-radius: 23px; transition: border-color .3s, background .3s; }
.roadmap-week.current { border-color: color-mix(in srgb, var(--accent) 40%, var(--border)); background: linear-gradient(120deg, var(--surface), var(--accent-soft)); }
.roadmap-week.done { opacity: .75; }
.week-number { display: flex; flex: none; flex-direction: column; align-items: center; justify-content: center; width: 65px; height: 75px; border-radius: 18px; color: var(--accent); background: var(--accent-soft); }
.week-number > span { display: grid; place-items: center; font-size: 24px; font-weight: 800; letter-spacing: -1px; }
.week-number small { margin-top: 5px; font-size: 8px; font-weight: 800; letter-spacing: 1px; }
.roadmap-week.done .week-number { color: var(--green); background: var(--green-soft); }
.week-content { flex: 1; min-width: 0; }
.week-title-row { display: flex; align-items: flex-start; justify-content: space-between; gap: 12px; }
.week-title-row h3 { margin: 6px 0 4px; font-size: 19px; }
.week-title-row p { margin: 0; font-size: 12px; }
.task-list { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 7px; margin-top: 17px; }
.task-row { display: flex; align-items: center; gap: 8px; padding: 9px 10px; border: 1px solid transparent; border-radius: 11px; background: var(--surface-soft); color: var(--text-soft); cursor: pointer; text-align: left; font-size: 11px; transition: background .2s, color .2s; }
.task-row:hover { background: var(--accent-soft); }
.task-row.checked { color: var(--green); background: var(--green-soft); }
.task-checkbox { display: grid; place-items: center; flex: none; width: 18px; height: 18px; border: 1px solid var(--border-strong); border-radius: 6px; color: white; }
.task-row.checked .task-checkbox { border-color: var(--green); background: var(--green); }
.week-complete-button { display: inline-flex; align-items: center; gap: 6px; margin-top: 15px; padding: 0; border: 0; background: none; color: var(--accent); cursor: pointer; font-size: 11px; font-weight: 750; }
.week-complete-button.done { color: var(--green); }

.search-box { display: flex; align-items: center; gap: 8px; min-width: 230px; padding: 10px 13px; border: 1px solid var(--border); border-radius: 13px; background: var(--surface); color: var(--faint); }
.search-box input { width: 100%; border: 0; outline: 0; background: transparent; color: var(--text); font-size: 12px; }
.search-box input::placeholder { color: var(--faint); }
.resource-notice { display: flex; align-items: flex-start; gap: 13px; margin-bottom: 22px; padding: 18px 20px; border-radius: 19px; color: var(--accent); background: var(--accent-soft); }
.resource-notice > svg { flex: none; }
.resource-notice strong { display: block; color: var(--text); font-size: 13px; }
.resource-notice p { margin: 5px 0 0; font-size: 12px; }
.resource-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 14px; }
.resource-card { display: flex; flex-direction: column; min-height: 225px; padding: 20px; border-radius: 21px; color: var(--text); text-decoration: none; transition: transform .35s var(--ease), box-shadow .35s var(--ease), border-color .25s; }
.resource-card:hover { transform: translateY(-5px); box-shadow: var(--shadow-lg); border-color: color-mix(in srgb, var(--accent) 28%, var(--border)); }
.resource-card-top { display: flex; align-items: center; gap: 9px; margin-bottom: 17px; }
.resource-card-top > svg { margin-left: auto; color: var(--faint); }
.resource-icon { display: grid; place-items: center; width: 40px; height: 40px; border-radius: 13px; color: var(--accent); background: var(--accent-soft); }
.resource-icon.audio { color: var(--purple); background: var(--purple-soft); }
.resource-icon.official { color: var(--green); background: var(--green-soft); }
.resource-icon.tool { color: var(--orange); background: var(--orange-soft); }
.resource-kind { color: var(--faint); font-size: 9px; font-weight: 800; letter-spacing: 1px; text-transform: uppercase; }
.resource-card h3 { margin: 0 0 8px; font-size: 16px; line-height: 1.35; }
.resource-card p { margin-bottom: 17px; font-size: 12px; }
.resource-tag { width: fit-content; margin-top: auto; padding: 5px 8px; border-radius: 999px; color: var(--accent); background: var(--accent-soft); font-size: 9px; font-weight: 750; }
.empty-state { padding: 45px; border-radius: 22px; text-align: center; color: var(--muted); }
.empty-state h3 { margin: 13px 0 5px; color: var(--text); }
.pakistan-callout { display: flex; align-items: center; justify-content: space-between; gap: 22px; margin-top: 25px; padding: 24px; border-radius: 23px; background: linear-gradient(120deg, var(--surface), var(--green-soft)); }
.pakistan-callout h3 { margin: 7px 0 7px; font-size: 19px; }
.pakistan-callout p { max-width: 650px; margin: 0; font-size: 12px; }
.pakistan-callout .btn { flex: none; }

.settings-layout { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 17px; max-width: 1050px; }
.settings-card { padding: 24px; border-radius: 23px; }
.settings-card .card-heading { margin-bottom: 20px; }
.settings-card .card-heading > svg { color: var(--faint); }
.theme-options { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 9px; }
.theme-options > button { display: flex; flex-direction: column; align-items: stretch; gap: 10px; padding: 10px; border: 1px solid var(--border); border-radius: 15px; background: var(--surface-soft); color: var(--muted); cursor: pointer; text-align: left; transition: border-color .25s, background .25s; }
.theme-options > button.active { color: var(--accent); border-color: var(--accent); background: var(--accent-soft); }
.theme-options > button > span:nth-child(2) { display: flex; align-items: center; gap: 6px; font-size: 11px; font-weight: 700; }
.theme-options > button > svg { align-self: flex-end; }
.theme-preview { display: flex; flex-direction: column; gap: 5px; height: 60px; padding: 10px; border-radius: 10px; background: #f4f7fb; }
.theme-preview i { display: block; height: 7px; border-radius: 5px; background: #d9e2ec; }
.theme-preview i:first-child { width: 65%; background: #0a84ff; }
.theme-preview i:nth-child(2) { width: 85%; }
.theme-preview.night { background: #111927; }
.theme-preview.night i { background: #354154; }
.theme-preview.night i:first-child { background: #4da3ff; }
.theme-preview.oled { background: #000; border: 1px solid #333; }
.theme-preview.oled i { background: #3f3f46; }
.theme-preview.oled i:first-child { background: #69aaff; }
.setting-row { display: flex; align-items: center; justify-content: space-between; gap: 15px; padding: 15px 0; border-top: 1px solid var(--border); }
.setting-row strong { display: block; font-size: 13px; }
.setting-row p { margin: 4px 0 0; font-size: 11px; }
.setting-row select { min-width: 100px; padding: 9px 10px; border: 1px solid var(--border); border-radius: 10px; outline: 0; background: var(--surface-soft); color: var(--text); font-size: 12px; }
.toggle { position: relative; flex: none; width: 45px; height: 26px; padding: 0; border: 0; border-radius: 999px; background: var(--border-strong); cursor: pointer; transition: background .25s; }
.toggle span { position: absolute; top: 3px; left: 3px; width: 20px; height: 20px; border-radius: 50%; background: white; box-shadow: 0 2px 5px rgba(0,0,0,.2); transition: transform .3s var(--ease); }
.toggle.on { background: var(--accent); }
.toggle.on span { transform: translateX(19px); }
.data-stats { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; margin-bottom: 20px; }
.data-stats > div { display: flex; flex-direction: column; padding: 13px; border-radius: 13px; background: var(--surface-soft); }
.data-stats strong { font-size: 22px; }
.data-stats span { margin-top: 4px; color: var(--muted); font-size: 10px; }
.settings-note { margin: 13px 0 0; color: var(--faint); font-size: 11px; }
.about-card { grid-column: 1 / -1; display: flex; align-items: flex-start; gap: 17px; }
.about-card h3 { margin: 7px 0; font-size: 19px; }
.about-card p { margin-bottom: 0; font-size: 12px; }

.sheet-backdrop { position: fixed; z-index: 100; inset: 0; display: flex; align-items: flex-end; justify-content: center; padding: 20px; background: rgba(5, 12, 25, .35); backdrop-filter: blur(7px); -webkit-backdrop-filter: blur(7px); animation: fadeIn .25s ease both; }
@keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
.word-sheet { width: min(520px, 100%); max-height: 90vh; overflow-y: auto; padding: 13px 25px 23px; border: 1px solid var(--border); border-radius: 28px; background: var(--surface-strong); box-shadow: 0 25px 90px rgba(0,0,0,.3); animation: sheetUp .45s var(--ease) both; }
@keyframes sheetUp { from { opacity: 0; transform: translateY(45px) scale(.98); } to { opacity: 1; transform: translateY(0) scale(1); } }
.sheet-handle { width: 38px; height: 4px; margin: 0 auto 17px; border-radius: 999px; background: var(--border-strong); }
.sheet-header { display: flex; align-items: flex-start; justify-content: space-between; gap: 15px; }
.sheet-korean { margin: 7px 0 3px; font-size: 42px; line-height: 1.25; }
.sheet-roman { margin: 0; color: var(--accent); font-size: 14px; }
.sheet-meaning { margin: 23px 0; padding: 19px; border-radius: 17px; background: var(--surface-soft); }
.sheet-meaning > span { display: block; margin-bottom: 8px; color: var(--faint); font-size: 9px; font-weight: 800; letter-spacing: 1.2px; }
.sheet-meaning strong { display: block; font-size: 23px; line-height: 1.5; }
.sheet-meaning p { margin: 7px 0 0; font-size: 13px; }
.sheet-actions { display: flex; gap: 9px; }
.sheet-actions .btn { flex: 1; }
.sheet-note { margin: 17px 0 0; font-size: 11px; text-align: center; }
.toast { position: fixed; z-index: 110; right: 27px; bottom: 27px; display: flex; align-items: center; gap: 9px; max-width: min(390px, calc(100vw - 32px)); padding: 13px 17px; border: 1px solid var(--border); border-radius: 15px; background: var(--surface-strong); box-shadow: var(--shadow-lg); color: var(--text); font-size: 12px; font-weight: 650; animation: toastIn .35s var(--ease) both; }
.toast svg { flex: none; color: var(--green); }
@keyframes toastIn { from { opacity: 0; transform: translateY(15px); } to { opacity: 1; transform: translateY(0); } }
.sr-only { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0,0,0,0); white-space: nowrap; border: 0; }

@media (max-width: 1180px) {
  .hero { grid-template-columns: minmax(0, 1.1fr) minmax(270px, .9fr); padding: 28px; }
  .stats-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .vocab-chips { grid-template-columns: repeat(3, minmax(0, 1fr)); }
  .resource-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}

@media (max-width: 960px) {
  .sidebar { display: none; }
  .main-column { margin-left: 0; }
  .topbar { min-height: 72px; padding: 13px 20px; }
  .mobile-brand { display: block; }
  .mobile-brand .brand-mark { width: 36px; height: 36px; border-radius: 12px; font-size: 20px; }
  .topbar-kicker { display: none; }
  .topbar h2 { font-size: 15px; }
  .main-content { padding: 23px 20px 105px; }
  .bottom-nav { position: fixed; z-index: 40; right: 14px; bottom: 13px; left: 14px; display: flex; align-items: center; justify-content: space-around; padding: 7px; border: 1px solid var(--border); border-radius: 22px; background: var(--sidebar); box-shadow: var(--shadow-lg); backdrop-filter: blur(24px) saturate(150%); -webkit-backdrop-filter: blur(24px) saturate(150%); }
  .bottom-nav button { display: flex; flex: 1; flex-direction: column; align-items: center; gap: 4px; min-width: 0; padding: 7px 3px; border: 0; border-radius: 15px; background: transparent; color: var(--muted); cursor: pointer; font-size: 9px; font-weight: 650; transition: color .25s, background .25s; }
  .bottom-nav button.active { color: var(--accent); background: var(--accent-soft); }
  .hero { grid-template-columns: 1fr; }
  .hero-visual { min-height: 255px; }
  .hero-copy { padding: 5px 0; }
  .dashboard-lower-grid, .practice-bottom-grid, .flashcard-layout { grid-template-columns: 1fr; }
  .reader-layout { grid-template-columns: 1fr; }
  .reader-side { display: grid; grid-template-columns: 1fr 1fr; }
  .settings-layout { grid-template-columns: 1fr; }
  .about-card { grid-column: auto; }
  .pakistan-callout { align-items: flex-start; flex-direction: column; }
}

@media (max-width: 650px) {
  .topbar { padding: 12px 14px; }
  .topbar-title { gap: 8px; }
  .topbar-actions { gap: 6px; }
  .streak-pill { width: 40px; padding: 0; justify-content: center; }
  .streak-pill span { display: none; }
  .theme-toggle, .avatar-button { width: 38px; height: 38px; border-radius: 12px; }
  .main-content { padding: 18px 14px 105px; }
  .page-header { align-items: flex-start; flex-direction: column; gap: 13px; margin-bottom: 21px; }
  .page-header h1 { font-size: 29px; }
  .page-header p { font-size: 13px; }
  .page-header-action { width: 100%; }
  .header-count { width: fit-content; }
  .hero { gap: 20px; min-height: 0; padding: 23px 20px; border-radius: 24px; }
  .hero h1 { font-size: 35px; letter-spacing: -1.3px; }
  .hero-copy > p { font-size: 13px; }
  .hero-actions { width: 100%; flex-direction: column; }
  .hero-actions .btn { width: 100%; }
  .hero-meta { gap: 10px; margin-top: 18px; font-size: 10px; }
  .hero-visual { min-height: 235px; }
  .hero-korean { top: 27px; left: 21px; font-size: 31px; }
  .hero-roman { top: 73px; left: 23px; }
  .hero-urdu { top: 96px; left: 23px; }
  .hero-ring { right: 13px; bottom: 17px; }
  .visual-caption { left: 22px; bottom: 24px; font-size: 7px; }
  .stats-grid { gap: 9px; margin: 13px 0 25px; }
  .stat-card { padding: 13px; column-gap: 9px; border-radius: 17px; }
  .stat-icon { width: 35px; height: 35px; border-radius: 12px; }
  .stat-icon svg { width: 18px; }
  .stat-card strong { font-size: 20px; }
  .stat-card div span { font-size: 10px; }
  .stat-card > small { font-size: 9px; }
  .dashboard-section-heading h2 { font-size: 19px; }
  .lesson-card { min-height: 155px; border-radius: 20px; }
  .lesson-cover { width: 105px; padding: 15px; }
  .cover-korean { font-size: 40px; }
  .cover-line { left: 15px; bottom: 42px; }
  .lesson-card-body { padding: 15px; }
  .lesson-card-body > strong { font-size: 15px; }
  .lesson-summary { font-size: 11px; -webkit-line-clamp: 2; }
  .lesson-meta { font-size: 9px; }
  .lesson-card-large .lesson-cover { width: 112px; padding: 16px; }
  .lesson-card-large .cover-korean { font-size: 43px; }
  .lesson-card-large .lesson-card-body { padding: 16px; }
  .lesson-card-large .lesson-card-body > strong { font-size: 16px; }
  .lesson-grid { grid-template-columns: 1fr; gap: 11px; }
  .dashboard-lower-grid { gap: 12px; margin-top: 22px; }
  .today-plan, .week-snapshot, .score-card, .official-note { padding: 18px; border-radius: 20px; }
  .vocab-chips { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; }
  .vocab-chip { min-height: 105px; padding: 13px; }
  .reader-header { align-items: flex-start; flex-wrap: wrap; gap: 14px; padding: 17px; }
  .reader-cover { width: 75px; height: 100px; padding: 11px; border-radius: 13px; }
  .reader-cover span { font-size: 34px; }
  .reader-header-copy { min-width: calc(100% - 95px); }
  .reader-header-copy h1 { font-size: 21px; }
  .reader-header-copy p { font-size: 12px; }
  .reader-header-meta { gap: 9px; margin-top: 10px; font-size: 10px; }
  .reader-audio { position: absolute; right: 28px; margin-top: -4px; }
  .reader-paper { padding: 23px 19px; border-radius: 21px; }
  .reader-block h2, .grammar-block h2 { font-size: 17px; }
  .reader-block p, .grammar-block p { font-size: 13px; }
  .word-grid { grid-template-columns: 1fr; }
  .word-card { min-height: 88px; }
  .dialogue-block { padding: 16px; }
  .dialogue-korean { font-size: 22px; }
  .reader-side { grid-template-columns: 1fr; }
  .reader-actions { flex-direction: column; }
  .reader-actions .btn { width: 100%; }
  .quiz-topbar { gap: 8px; }
  .quiz-topbar .back-link { font-size: 11px; }
  .quiz-topbar > div { text-align: left; }
  .quiz-topbar .eyebrow { font-size: 8px; }
  .quiz-topbar strong { font-size: 11px; }
  .timer-pill { padding: 8px; font-size: 11px; }
  .question-card { padding: 18px 15px; border-radius: 21px; }
  .reading-passage, .listening-card { padding: 16px; }
  .korean-text { font-size: 24px; }
  .question-prompt { font-size: 16px; }
  .option-button { padding: 10px; gap: 9px; }
  .option-text { font-size: 13px; }
  .question-actions { align-items: stretch; flex-direction: column; }
  .question-actions .btn { width: 100%; }
  .question-actions .muted-copy { text-align: center; }
  .finish-card { padding: 27px 18px; }
  .finish-card h1 { font-size: 24px; }
  .practice-grid { grid-template-columns: 1fr; gap: 11px; }
  .practice-option { min-height: 205px; padding: 20px; }
  .practice-bottom-grid { gap: 12px; }
  .flashcard { min-height: 330px; padding: 19px; border-radius: 23px; }
  .flashcard-content { padding: 15px; }
  .flashcard-side { padding: 20px; }
  .roadmap-banner { align-items: flex-start; flex-wrap: wrap; padding: 16px; }
  .roadmap-banner .btn { width: 100%; }
  .roadmap-week { gap: 12px; padding: 16px; }
  .week-number { width: 48px; height: 62px; border-radius: 14px; }
  .week-number > span { font-size: 19px; }
  .week-title-row { flex-direction: column; gap: 7px; }
  .week-title-row h3 { font-size: 17px; }
  .task-list { grid-template-columns: 1fr; }
  .resource-grid { grid-template-columns: 1fr; }
  .resource-card { min-height: 205px; }
  .resource-notice { padding: 15px; }
  .pakistan-callout { padding: 19px; }
  .pakistan-callout .btn { width: 100%; }
  .search-box { min-width: 0; width: 100%; }
  .settings-card { padding: 19px; }
  .theme-options { gap: 6px; }
  .theme-options > button { padding: 7px; }
  .setting-row { align-items: flex-start; }
  .setting-row p { max-width: 210px; }
  .data-stats { gap: 6px; }
  .data-stats > div { padding: 10px; }
  .data-stats strong { font-size: 19px; }
  .about-card { flex-direction: column; }
  .sheet-backdrop { padding: 0; }
  .word-sheet { width: 100%; max-height: 92vh; padding: 12px 20px 23px; border-radius: 28px 28px 0 0; }
  .sheet-korean { font-size: 37px; }
  .sheet-actions { flex-direction: column; }
  .toast { right: 16px; bottom: 91px; left: 16px; max-width: none; }
  .bottom-nav { right: 9px; bottom: 9px; left: 9px; padding: 6px; border-radius: 19px; }
  .bottom-nav button { font-size: 8px; }
}

/* Daily plan, interview and server-side tutor */
.week-filter { flex-wrap: wrap; }
.daily-plan-heading { display: flex; align-items: flex-end; justify-content: space-between; gap: 18px; margin: 24px 0 16px; }
.daily-plan-heading h2 { margin: 6px 0 4px; font-size: 24px; }
.daily-plan-heading p { margin: 0; font-size: 13px; }
.daily-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px; }
.daily-card { padding: 19px; border-radius: 20px; transition: transform .2s var(--ease), border-color .2s, background .2s; }
.daily-card:hover { transform: translateY(-2px); border-color: color-mix(in srgb, var(--accent) 25%, var(--border)); }
.daily-card.done { border-color: color-mix(in srgb, var(--green) 35%, var(--border)); background: color-mix(in srgb, var(--green-soft) 45%, var(--surface)); }
.daily-card-top { display: flex; align-items: center; justify-content: space-between; gap: 10px; }
.day-number { color: var(--faint); font-size: 9px; font-weight: 800; letter-spacing: 1.3px; }
.day-check { display: grid; place-items: center; width: 28px; height: 28px; padding: 0; border: 1px solid var(--border-strong); border-radius: 9px; background: var(--surface-strong); color: white; cursor: pointer; }
.day-check > span { width: 8px; height: 8px; border-radius: 50%; background: var(--border-strong); }
.day-check.checked { border-color: var(--green); background: var(--green); }
.daily-card h3 { margin: 13px 0 9px; font-size: 16px; }
.daily-korean { color: var(--text); font-size: 23px; font-weight: 700; line-height: 1.45; word-break: keep-all; }
.daily-roman { margin: 5px 0 0; color: var(--accent); font-size: 12px; }
.daily-urdu { margin: 4px 0 0; color: var(--text-soft); font-size: 13px; }
.daily-task { margin: 13px 0; font-size: 12px; }
.daily-actions { display: flex; align-items: center; justify-content: space-between; gap: 8px; padding-top: 10px; border-top: 1px solid var(--border); }
.interview-grid { display: grid; grid-template-columns: minmax(0, 1.15fr) minmax(260px, .85fr); gap: 16px; }
.interview-phrase-card, .voice-card, .interview-quiz { padding: 23px; border-radius: 22px; }
.interview-korean { margin: 24px 0 12px; color: var(--text); font-size: clamp(22px, 2.5vw, 30px); font-weight: 700; line-height: 1.5; word-break: keep-all; }
.voice-card h3 { margin: 8px 0; font-size: 20px; }
.voice-actions { display: flex; flex-direction: column; align-items: flex-start; gap: 14px; margin-top: 18px; }
.voice-actions audio { width: 100%; height: 40px; }
.interview-quiz { margin-top: 16px; }
.quiz-prompt { margin: 20px 0 14px; color: var(--text); font-size: 19px; font-weight: 650; }
.option-text small { display: block; margin-top: 4px; color: var(--muted); font-size: 11px; }
.tutor-layout { display: grid; grid-template-columns: minmax(0, 1fr) 300px; gap: 18px; align-items: start; }
.tutor-chat { display: flex; flex-direction: column; min-height: 680px; overflow: hidden; border-radius: 24px; }
.tutor-chat-top { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 17px 20px; border-bottom: 1px solid var(--border); }
.tutor-chat-top > div { display: flex; align-items: center; flex-wrap: wrap; gap: 7px; }
.tutor-chat-top strong { font-size: 14px; }
.tutor-chat-top small { width: 100%; padding-left: 14px; color: var(--faint); font-size: 10px; }
.chat-messages { display: flex; flex: 1; flex-direction: column; gap: 17px; min-height: 330px; max-height: 530px; overflow-y: auto; padding: 22px 20px; }
.chat-message { display: flex; align-items: flex-start; gap: 10px; max-width: 88%; }
.chat-message.user { align-self: flex-end; flex-direction: row-reverse; }
.chat-avatar { display: grid; place-items: center; flex: none; width: 31px; height: 31px; border-radius: 10px; color: var(--accent); background: var(--accent-soft); font-size: 15px; font-weight: 800; }
.chat-message.user .chat-avatar { color: white; background: linear-gradient(145deg, #5e5ce6, #0a84ff); font-size: 12px; }
.chat-message > div { padding: 11px 14px; border-radius: 5px 16px 16px 16px; background: var(--surface-soft); }
.chat-message.user > div { border-radius: 16px 5px 16px 16px; background: var(--accent-soft); }
.chat-message p { margin: 0; color: var(--text-soft); font-size: 13px; line-height: 1.65; white-space: pre-wrap; }
.chat-message small { display: block; margin-top: 6px; color: var(--faint); font-size: 9px; }
.typing { color: var(--muted); font-size: 12px; animation: pulse 1.4s infinite; }
@keyframes pulse { 50% { opacity: .45; } }
.quick-prompts { display: flex; flex-wrap: wrap; gap: 7px; padding: 0 20px 13px; }
.quick-prompts button { padding: 7px 10px; border: 1px solid var(--border); border-radius: 999px; background: var(--surface-soft); color: var(--muted); cursor: pointer; font-size: 11px; }
.quick-prompts button:hover { color: var(--accent); border-color: var(--accent); }
.quick-prompts button:disabled { opacity: .45; cursor: wait; }
.chat-composer { display: flex; align-items: flex-end; gap: 10px; padding: 14px 20px 18px; border-top: 1px solid var(--border); }
.chat-composer textarea { flex: 1; min-width: 0; resize: vertical; min-height: 48px; max-height: 140px; padding: 12px 13px; border: 1px solid var(--border-strong); border-radius: 13px; outline: none; background: var(--surface-soft); color: var(--text); font: inherit; font-size: 13px; line-height: 1.5; }
.chat-composer textarea:focus { border-color: var(--accent); box-shadow: 0 0 0 3px color-mix(in srgb, var(--accent) 15%, transparent); }
.chat-composer .btn { flex: none; min-height: 48px; }
.tutor-side .settings-card { margin-bottom: 14px; }
.model-label { display: block; margin: 18px 0 7px; color: var(--text-soft); font-size: 12px; font-weight: 700; }
.tutor-side select { width: 100%; padding: 11px; border: 1px solid var(--border-strong); border-radius: 12px; background: var(--surface-soft); color: var(--text); font-size: 12px; }
.tutor-side .goal-check { margin-top: 12px; }
.study-library { margin-top: 30px; }
.study-library .dashboard-section-heading { align-items: flex-end; }
.study-library .dashboard-section-heading p { margin: 5px 0 0; font-size: 13px; }
.module-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px; align-items: start; }
.module-card { border-radius: 19px; overflow: hidden; }
.module-card summary { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 18px; cursor: pointer; list-style: none; }
.module-card summary::-webkit-details-marker { display: none; }
.module-card summary > span { display: flex; flex-direction: column; gap: 6px; }
.module-card summary strong { font-size: 15px; }
.module-card summary small { color: var(--accent); font-size: 10px; line-height: 1.45; }
.module-card[open] summary { border-bottom: 1px solid var(--border); background: var(--accent-soft); }
.module-card[open] summary > svg { transform: rotate(180deg); }
.module-body { padding: 18px; }
.module-body > p { font-size: 12px; }
.module-source { color: var(--text-soft) !important; font-weight: 650; }
.module-item { margin-top: 17px; padding-top: 15px; border-top: 1px solid var(--border); }
.module-item h4 { margin: 0 0 6px; font-size: 14px; }
.module-item > p { margin-bottom: 10px; font-size: 12px; }
.module-example { display: flex; flex-direction: column; gap: 4px; padding: 11px; border-radius: 11px; background: var(--surface-soft); }
.module-example strong { font-size: 18px; }
.module-example span { color: var(--muted); font-size: 11px; }

@media (max-width: 1180px) {
  .tutor-layout { grid-template-columns: minmax(0, 1fr) 270px; }
  .chat-message { max-width: 94%; }
}
@media (max-width: 960px) {
  .bottom-nav { justify-content: flex-start !important; overflow-x: auto; scrollbar-width: none; }
  .bottom-nav::-webkit-scrollbar { display: none; }
  .bottom-nav button { flex: 0 0 64px !important; }
  .tutor-layout { grid-template-columns: 1fr; }
  .tutor-side { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px; }
  .tutor-side .settings-card { margin-bottom: 0; }
}
@media (max-width: 650px) {
  .daily-plan-heading { align-items: flex-start; flex-direction: column; }
  .daily-plan-heading .btn { width: 100%; }
  .daily-grid { grid-template-columns: 1fr; }
  .module-grid { grid-template-columns: 1fr; }
  .study-library .dashboard-section-heading { align-items: flex-start; flex-direction: column; }
  .daily-card { padding: 16px; }
  .interview-grid { grid-template-columns: 1fr; }
  .interview-phrase-card, .voice-card, .interview-quiz { padding: 18px; }
  .tutor-chat { min-height: 620px; }
  .tutor-chat-top { padding: 14px; }
  .chat-messages { padding: 17px 13px; }
  .quick-prompts { padding: 0 13px 12px; }
  .chat-composer { align-items: stretch; flex-direction: column; padding: 12px 13px 15px; }
  .chat-composer .btn { width: 100%; }
  .tutor-side { grid-template-columns: 1fr; }
  .voice-actions .btn { width: 100%; }
}

@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }
  *, *::before, *::after { animation-duration: .01ms !important; animation-iteration-count: 1 !important; transition-duration: .01ms !important; }
}
````

### `README.md`

````markdown
# Korean EPS Academy v2

A professional, mobile-first **56-day EPS-TOPIK learning website** for a Pakistan-based beginner with a civil/construction background. The interface uses Roman Urdu, with Korean text, approximate romanization, Urdu meanings, browser pronunciation, original practice material and a server-side AI tutor.

## What is included

- **56-day / 8-week plan:** Hangul → greetings → grammar → daily life → workplace Korean → construction vocabulary → safety → EPS-TOPIK revision and interview practice.
- **16 reader-style lessons** with Korean, romanization, Urdu translations, vocabulary cards, grammar notes and audio practice.
- **Construction / civil vocabulary:** rebar, concrete, cement, scaffolding, welding, grinder, piping, wiring, measurement and assembly.
- **Practice lab:** 20 original reading questions, 20 original listening questions and a timed **40-question full mock** (50 minutes), with hints, explanations and saved best score.
- **Interview preparation:** 10 Korean phrases, a multiple-choice drill and browser-based voice recording for self-introduction practice.
- **Flashcards:** 53 daily, work, safety and civil words; known/review status and CSV export for Anki or spreadsheets.
- **Resource-based study modules:** original explanations and practice prompts with visible source, license and attribution notes; this is not merely a link library.
- **AI Tutor:** Roman Urdu/English/Korean conversation through a server-side Node endpoint using A2Agent.
- **Progress tracking:** completed lessons, daily tasks, study minutes, streak, week tasks and quiz score saved in browser `localStorage`.
- **Professional UI:** responsive sidebar and scrollable mobile navigation, glass surfaces, reader layout, bottom sheets, light/night/OLED themes, smooth transitions and reduced-motion support.

> **Important:** The questions in this app are original learning questions, not official EPS-TOPIK exam questions. Practice options are in Roman Urdu/English to support beginners; the official CBT uses Korean options. The two-month/89-out-of-100 goal is an aspiration, not a guarantee of passing, selection, an interview or a work visa. Official rules, dates, eligibility and schedules can change, so always verify them with HRD Korea and Pakistan OEC.

## Project structure

```text
korean-eps-academy-v2/
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
├── server.js          # Express + optional Vite middleware + secure AI endpoint
├── public/favicon.svg
├── src/
│   ├── App.jsx        # UI, routes, lessons, daily plan, mock, interview and tutor
│   ├── data.js        # Original lessons, 56-day plan, vocabulary, questions and sources
│   ├── main.jsx
│   └── styles.css     # Responsive design system and themes
└── README.md
```

## Run locally

Requirements: a current Node.js release supported by Vite 8 (Node.js 20.19+ is recommended) and npm.

```bash
npm install
npm run dev
```

`npm run dev` starts the Express server with Vite middleware on port `5173` by default. Set `PORT` to use another port.

For a production build:

```bash
npm run build
npm start
```

`npm start` serves `dist/` through Express on port `8080` by default. The server binds to `0.0.0.0`.

## Secure AI Tutor setup

The browser never receives the A2Agent API key. `server.js` reads `process.env.A2AGENT_API_KEY` and calls:

```text
https://api.a2agent.me/v1/chat/completions
```

Authentication is sent server-side as `Authorization: Bearer <API_KEY>`. The browser only calls the same-origin endpoint `/api/ai/tutor`.

### Google AI Studio

1. Create a **full-stack Node.js** app in Google AI Studio and paste the accompanying Markdown pack.
2. Open **Settings → Secrets** and add a secret named **`A2AGENT_API_KEY`** with your A2Agent key as its value. Do not paste the key into source code, chat messages or browser code.
3. Ask the AI Studio agent to make the server read that secret as the environment variable `A2AGENT_API_KEY`. If AI Studio displays a different environment-variable mapping, use that mapping in `server.js`; never hardcode the key.
4. Use AI Studio's full-stack publishing flow, not a static-only deployment. The AI endpoint requires the Node server. Ensure the server start command is `npm start` (or `node server.js` with `NODE_ENV=production`) and that `PORT` is respected.
5. Test **AI Tutor → Send** after adding the secret. If it is not configured, the API returns a safe 503 message and the UI explains what to check.

AI Studio's full-stack documentation supports server-side Node code and manually managed third-party secrets: [Develop full-stack apps in Google AI Studio](https://aistudio.google.com/docs/aistudio-fullstack).

### Models

The model selector contains the **26 model IDs returned by the public A2Agent `/v1/models` metadata** when checked on 29 December 2026.

- **Default:** `MiniMax-M3.1-Flash`
- **First fallback:** `deepseek-v4.1-flash-1214`
- **Second fallback:** `qwen3.6-flash`

The server validates requested models against the list in `src/data.js`, tries the selected model and then the fallbacks for temporary/model-availability failures, and returns the model actually used. It does not retry authentication failures.

The model IDs are verified metadata, **not a claim about Korean tutoring quality**. Add your real key and test the default and both fallbacks for Korean accuracy, Roman Urdu support and response format before relying on them. The local integration test used a mock provider to verify fallback behavior; it did not test the real A2Agent service.

For local integration testing or a server-side proxy only, `A2AGENT_BASE_URL` can override the default base URL. It is optional and is not needed in AI Studio.

## Official exam and interview notes

The official HRD Korea testing-module page describes a general EPS-TOPIK format of **40 four-option questions, 100 points and 50 minutes**: reading 20 questions/25 minutes and listening 20 questions/25 minutes. Confirm the format for your specific round.

The official second-round skill-test page lists physical fitness, interview and basic skills. Interview areas include self-introduction/attitude, basic conversation/action, tool usage/instruction execution, vocational basic competency and safety awareness. Construction tasks listed by HRD include assembling rebar, pipe scaffold installation/dismantling, grinder use, pipe bolting and wire connection. Confirm current rules and your industry classification officially.

Passing or receiving a score does not guarantee selection or a visa. No current Pakistan Korea/EPS round, fee, center or schedule is hardcoded in this app; use the official [Pakistan OEC portal](https://jobs.oec.gov.pk/) and HRD Korea notices.

## Sources and reuse terms

- [HRD Korea standard textbooks and listening files](https://epstopik.hrdkorea.or.kr/epstopik/book/std/standardBookList.do?lang=en) — the page identifies KOGL Type 3: **attribution + no derivatives**. This project links to official downloads and writes original summaries; it does not adapt or republish textbook pages.
- [HRD Korea open practice tests](https://epstopik.hrdkorea.or.kr/epstopik/book/pub/publicWorkBookList.do?lang=en) — official reading/listening samples, answers/scripts and audio. These are practice samples, not confidential exam questions.
- [Beginning Korean 1 — University of Iowa](https://iro.uiowa.edu/esploro/outputs/textbook/Beginning-Korean-1/9984266053302771) — Sang-Seok Yoon, Joung-A Park and Jeehae Yoo, DOI `10.25820/work.006180`; the record labels it **Open Access CC BY-NC 4.0**. The app's module is original summary/practice material with attribution and noncommercial terms; no textbook pages or illustrations are copied.
- [You Speak Korean! — University of Pennsylvania](https://web.sas.upenn.edu/ys-korean/) — OER portal. Check the specific book, workbook and asset license before adaptation; no YSK text or assets are copied here.
- Public access does not make every resource open source. Duolingo, YouTube, HRD and other third-party content is linked externally only where appropriate; no arbitrary copying or scraping is included.

## Audio and data notes

Pronunciation uses the browser's **Web Speech API** with `ko-KR`. Korean voice availability depends on the device/browser. If no Korean voice is installed, use the official HRD Korea textbook/open-test audio linked in **Resources**.

Progress is local to the browser. This paste pack does **not** include Firebase login, cloud sync or a database; adding those requires separate credentials and configuration. Voice recordings stay in the browser and are not uploaded by this app.

## Verification performed

- `npm run build` — production build passed with Vite 8.4.6.
- `npm audit --omit=dev` — 0 vulnerabilities.
- Desktop/mobile browser flows — lessons, resource modules, daily-plan persistence, interview drill, tutor UI and navigation passed without page/console errors in the final mock-provider run.
- Full mock — all 40 questions completed and the finish screen appeared; timer started at `50:00`.
- Server integration with a local mock A2Agent provider — default-model failure triggered the selected fallback, invalid models were rejected, and the test key was not returned.
- Real A2Agent chat completion was **not** tested because no API key was provided.

## Design references

The supplied Dropbox reference and the `meertabi/only-aqua` reading app were used only as high-level interaction references: restrained easing, press feedback, glass surfaces, reader typography, bottom sheets, word lookup, Urdu translation and light/night/OLED themes. This is an original implementation; no third-party source code is bundled.
````

## Final verification checklist

- [ ] `npm run build` completes successfully.
- [ ] `npm audit --omit=dev` reports no vulnerabilities.
- [ ] `/api/health` returns `tutorConfigured: true` after the secret is added.
- [ ] AI Tutor sends a message successfully with the default model and with each fallback.
- [ ] The browser network/source does not contain the real API key.
- [ ] Full mock starts at `50:00` with 40 questions.
- [ ] Daily tasks and lesson progress survive a reload.
- [ ] Mobile navigation and resource/license modules are usable.

No score, passing, selection, interview or work-visa outcome is guaranteed.
