# Korean EPS Academy — Google AI Studio paste pack

Paste this entire Markdown file into **Google AI Studio Build mode**. Ask the agent to create a full-stack project in a folder named `KoreanLearnGetUp-remote/`, using the file paths and code blocks below.

## What this project does

- A professional Roman-Urdu interface for a Pakistan-based beginner with a civil/construction background.
- 16 lessons, a 56-day plan, 40 original practice questions (20 reading + 20 listening), interview practice and curated resources.
- A dedicated **My Anki** workspace with 5,724 bundled cards (53 academy words + 5,671 adapted Tano/NIKL records), custom decks, review scheduling, CSV export, JSON backup and CSV/TSV/JSON/APKG text import.
- Optional Firebase account progress sync and a server-side AI tutor. Guest mode works without an account.

## Setup notes

1. Create the project as a **full-stack Node.js** app, not a static-only app.
2. Replace `firebase-applet-config.json` with your own Firebase web configuration if you are using a different Firebase project. The project owner must enable **Email/Password or Google** in Firebase Authentication and deploy `firestore.rules` before account sync is used.
3. Open **Settings → Secrets** and add **`A2AGENT_API_KEY`** with your A2Agent API key. Do not paste a real key into this Markdown, source code or chat. `A2AGENT_BASE_URL` is optional and defaults to `https://api.a2agent.me/v1`.
4. Run `npm install`, then `npm run dev` (port 5173 by default). For production run `npm run build` and `npm start` (port 8080 by default); `PORT` can override either port.
5. The tutor default remains `MiniMax-M3.1-Flash`; fallbacks are `deepseek-v4.1-flash-1214` and `qwen3.6-flash`. Test real model availability and Korean quality with your key.
6. The adapted Tano/NIKL dataset is CC BY-SA 4.0. Keep the attribution, change notices and share-alike terms in `licenses/` and `public/licenses/`.

The app does not guarantee a score, passing, selection, interview, employment or visa. Verify current rules with HRD Korea and Pakistan OEC.

## Files

### `package.json`

````text
{
  "name": "korean-eps-academy",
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
    "fflate": "^0.8.4",
    "firebase": "12.19.0",
    "react": "^18.3.1",
    "react-dom": "^18.3.1",
    "sql.js": "^1.17.0"
  },
  "devDependencies": {
    "@firebase/eslint-plugin-security-rules": "0.0.2",
    "@vitejs/plugin-react": "^6.4.0",
    "eslint": "9.39.4",
    "vite": "^8.4.6"
  },
  "overrides": {
    "@grpc/grpc-js": "1.14.7"
  }
}

````

### `package-lock.json`

````text
{
  "name": "korean-eps-academy",
  "version": "2.0.0",
  "lockfileVersion": 3,
  "requires": true,
  "packages": {
    "": {
      "name": "korean-eps-academy",
      "version": "2.0.0",
      "dependencies": {
        "express": "^5.3.0",
        "fflate": "^0.8.4",
        "firebase": "12.19.0",
        "react": "^18.3.1",
        "react-dom": "^18.3.1",
        "sql.js": "^1.17.0"
      },
      "devDependencies": {
        "@firebase/eslint-plugin-security-rules": "0.0.2",
        "@vitejs/plugin-react": "^6.4.0",
        "eslint": "9.39.4",
        "vite": "^8.4.6"
      }
    },
    "node_modules/@eslint-community/eslint-utils": {
      "version": "4.10.1",
      "resolved": "https://registry.npmjs.org/@eslint-community/eslint-utils/-/eslint-utils-4.10.1.tgz",
      "integrity": "sha512-cuadcxVFE8sDK6iWJbs8Sn0av2Nrh2QSGQhVlBW9AaAHqHwjWsZHT8LJ4hFGPh7ASBV2deFdM7H/DPjulmh8rg==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "eslint-visitor-keys": "^3.4.3"
      },
      "engines": {
        "node": "^12.22.0 || ^14.17.0 || >=16.0.0"
      },
      "funding": {
        "url": "https://opencollective.com/eslint"
      },
      "peerDependencies": {
        "eslint": "^6.0.0 || ^7.0.0 || >=8.0.0"
      }
    },
    "node_modules/@eslint-community/regexpp": {
      "version": "4.12.4",
      "resolved": "https://registry.npmjs.org/@eslint-community/regexpp/-/regexpp-4.12.4.tgz",
      "integrity": "sha512-1qH3WeISXHFS8P3QI0lntHlMrlfTh1OarxlRbPNDEkSCqoyXC3apBE7MDyRKOL8HpuW48aQtff30wvEFww/4ww==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": "^12.0.0 || ^14.0.0 || >=16.0.0"
      }
    },
    "node_modules/@eslint/config-array": {
      "version": "0.21.2",
      "resolved": "https://registry.npmjs.org/@eslint/config-array/-/config-array-0.21.2.tgz",
      "integrity": "sha512-nJl2KGTlrf9GjLimgIru+V/mzgSK0ABCDQRvxw5BjURL7WfH5uoWmizbH7QB6MmnMBd8cIC9uceWnezL1VZWWw==",
      "dev": true,
      "license": "Apache-2.0",
      "dependencies": {
        "@eslint/object-schema": "^2.1.7",
        "debug": "^4.3.1",
        "minimatch": "^3.1.5"
      },
      "engines": {
        "node": "^18.18.0 || ^20.9.0 || >=21.1.0"
      }
    },
    "node_modules/@eslint/config-array/node_modules/balanced-match": {
      "version": "1.0.2",
      "resolved": "https://registry.npmjs.org/balanced-match/-/balanced-match-1.0.2.tgz",
      "integrity": "sha512-3oSeUO0TMV67hN1AmbXsK4yaqU7tjiHlbxRDZOpH0KW9+CeX4bRAaX0Anxt0tx2MrpRpWwQaPwIlISEJhYU5Pw==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/@eslint/config-array/node_modules/brace-expansion": {
      "version": "1.1.22",
      "resolved": "https://registry.npmjs.org/brace-expansion/-/brace-expansion-1.1.22.tgz",
      "integrity": "sha512-CKLDTuSsN0+r1ThM0WkzzBI7dnPI6xEGfa/JnVYIK9JNBA1N1NyPwXVHor//NKD/y3sDxp764sZdLhFK7pH8XQ==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "balanced-match": "^1.0.0",
        "concat-map": "0.0.1"
      }
    },
    "node_modules/@eslint/config-array/node_modules/minimatch": {
      "version": "3.1.5",
      "resolved": "https://registry.npmjs.org/minimatch/-/minimatch-3.1.5.tgz",
      "integrity": "sha512-VgjWUsnnT6n+NUk6eZq77zeFdpW2LWDzP6zFGrCbHXiYNul5Dzqk2HHQ5uFH2DNW5Xbp8+jVzaeNt94ssEEl4w==",
      "dev": true,
      "license": "ISC",
      "dependencies": {
        "brace-expansion": "^1.1.7"
      },
      "engines": {
        "node": "*"
      }
    },
    "node_modules/@eslint/config-helpers": {
      "version": "0.4.2",
      "resolved": "https://registry.npmjs.org/@eslint/config-helpers/-/config-helpers-0.4.2.tgz",
      "integrity": "sha512-gBrxN88gOIf3R7ja5K9slwNayVcZgK6SOUORm2uBzTeIEfeVaIhOpCtTox3P6R7o2jLFwLFTLnC7kU/RGcYEgw==",
      "dev": true,
      "license": "Apache-2.0",
      "dependencies": {
        "@eslint/core": "^0.17.0"
      },
      "engines": {
        "node": "^18.18.0 || ^20.9.0 || >=21.1.0"
      }
    },
    "node_modules/@eslint/core": {
      "version": "0.17.0",
      "resolved": "https://registry.npmjs.org/@eslint/core/-/core-0.17.0.tgz",
      "integrity": "sha512-yL/sLrpmtDaFEiUj1osRP4TI2MDz1AddJL+jZ7KSqvBuliN4xqYY54IfdN8qD8Toa6g1iloph1fxQNkjOxrrpQ==",
      "dev": true,
      "license": "Apache-2.0",
      "dependencies": {
        "@types/json-schema": "^7.0.15"
      },
      "engines": {
        "node": "^18.18.0 || ^20.9.0 || >=21.1.0"
      }
    },
    "node_modules/@eslint/eslintrc": {
      "version": "3.3.7",
      "resolved": "https://registry.npmjs.org/@eslint/eslintrc/-/eslintrc-3.3.7.tgz",
      "integrity": "sha512-F42g89Qd5oAWtp0k0nnSrjziAKza7w8SVT4mStc18LZMaRb4J1HQAHLCalEtDCxrTuksx7NU9qsmeLwpOfPqWw==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "ajv": "^6.14.0",
        "debug": "^4.3.2",
        "espree": "^10.0.1",
        "globals": "^14.0.0",
        "ignore": "^5.2.0",
        "import-fresh": "^3.2.1",
        "js-yaml": "^4.3.2",
        "minimatch": "^3.1.5",
        "strip-json-comments": "^3.1.1"
      },
      "engines": {
        "node": "^18.18.0 || ^20.9.0 || >=21.1.0"
      },
      "funding": {
        "url": "https://opencollective.com/eslint"
      }
    },
    "node_modules/@eslint/eslintrc/node_modules/balanced-match": {
      "version": "1.0.2",
      "resolved": "https://registry.npmjs.org/balanced-match/-/balanced-match-1.0.2.tgz",
      "integrity": "sha512-3oSeUO0TMV67hN1AmbXsK4yaqU7tjiHlbxRDZOpH0KW9+CeX4bRAaX0Anxt0tx2MrpRpWwQaPwIlISEJhYU5Pw==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/@eslint/eslintrc/node_modules/brace-expansion": {
      "version": "1.1.22",
      "resolved": "https://registry.npmjs.org/brace-expansion/-/brace-expansion-1.1.22.tgz",
      "integrity": "sha512-CKLDTuSsN0+r1ThM0WkzzBI7dnPI6xEGfa/JnVYIK9JNBA1N1NyPwXVHor//NKD/y3sDxp764sZdLhFK7pH8XQ==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "balanced-match": "^1.0.0",
        "concat-map": "0.0.1"
      }
    },
    "node_modules/@eslint/eslintrc/node_modules/minimatch": {
      "version": "3.1.5",
      "resolved": "https://registry.npmjs.org/minimatch/-/minimatch-3.1.5.tgz",
      "integrity": "sha512-VgjWUsnnT6n+NUk6eZq77zeFdpW2LWDzP6zFGrCbHXiYNul5Dzqk2HHQ5uFH2DNW5Xbp8+jVzaeNt94ssEEl4w==",
      "dev": true,
      "license": "ISC",
      "dependencies": {
        "brace-expansion": "^1.1.7"
      },
      "engines": {
        "node": "*"
      }
    },
    "node_modules/@eslint/js": {
      "version": "9.39.4",
      "resolved": "https://registry.npmjs.org/@eslint/js/-/js-9.39.4.tgz",
      "integrity": "sha512-nE7DEIchvtiFTwBw4Lfbu59PG+kCofhjsKaCWzxTpt4lfRjRMqG6uMBzKXuEcyXhOHoUp9riAm7/aWYGhXZ9cw==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": "^18.18.0 || ^20.9.0 || >=21.1.0"
      },
      "funding": {
        "url": "https://eslint.org/donate"
      }
    },
    "node_modules/@eslint/object-schema": {
      "version": "2.1.7",
      "resolved": "https://registry.npmjs.org/@eslint/object-schema/-/object-schema-2.1.7.tgz",
      "integrity": "sha512-VtAOaymWVfZcmZbp6E2mympDIHvyjXs/12LqWYjVw6qjrfF+VK+fyG33kChz3nnK+SU5/NeHOqrTEHS8sXO3OA==",
      "dev": true,
      "license": "Apache-2.0",
      "engines": {
        "node": "^18.18.0 || ^20.9.0 || >=21.1.0"
      }
    },
    "node_modules/@eslint/plugin-kit": {
      "version": "0.4.1",
      "resolved": "https://registry.npmjs.org/@eslint/plugin-kit/-/plugin-kit-0.4.1.tgz",
      "integrity": "sha512-43/qtrDUokr7LJqoF2c3+RInu/t4zfrpYdoSDfYyhg52rwLV6TnOvdG4fXm7IkSB3wErkcmJS9iEhjVtOSEjjA==",
      "dev": true,
      "license": "Apache-2.0",
      "dependencies": {
        "@eslint/core": "^0.17.0",
        "levn": "^0.4.1"
      },
      "engines": {
        "node": "^18.18.0 || ^20.9.0 || >=21.1.0"
      }
    },
    "node_modules/@firebase/ai": {
      "version": "2.16.0",
      "resolved": "https://registry.npmjs.org/@firebase/ai/-/ai-2.16.0.tgz",
      "integrity": "sha512-WRVxl58B61Orwf7st7949ZIW2L4huV80Gpaum1z8v2eH+m2xaxWtC8mOjQyVAOirr6O/yf89cBjlPvoyBpBfTg==",
      "license": "Apache-2.0",
      "dependencies": {
        "@firebase/app-check-interop-types": "0.3.5",
        "@firebase/component": "0.7.5",
        "@firebase/logger": "0.5.2",
        "@firebase/util": "1.15.3",
        "tslib": "^2.1.0"
      },
      "engines": {
        "node": ">=20.0.0"
      },
      "peerDependencies": {
        "@firebase/app": "0.x",
        "@firebase/app-types": "0.x"
      }
    },
    "node_modules/@firebase/analytics": {
      "version": "0.10.25",
      "resolved": "https://registry.npmjs.org/@firebase/analytics/-/analytics-0.10.25.tgz",
      "integrity": "sha512-oDagV3PHeNXBdxemksZCdj+GmUT19eCnTOcLdQePIIovFXlm3zWy3Gjeaokt9Nqx24kc4ljK8lU0XGcGmmKZ1A==",
      "license": "Apache-2.0",
      "dependencies": {
        "@firebase/component": "0.7.5",
        "@firebase/installations": "0.6.24",
        "@firebase/logger": "0.5.2",
        "@firebase/util": "1.15.3",
        "tslib": "^2.1.0"
      },
      "peerDependencies": {
        "@firebase/app": "0.x"
      }
    },
    "node_modules/@firebase/analytics-compat": {
      "version": "0.2.31",
      "resolved": "https://registry.npmjs.org/@firebase/analytics-compat/-/analytics-compat-0.2.31.tgz",
      "integrity": "sha512-msTlG9REujk5rjtOHNLngiuPmvaWGQte8ugL4/F6ZCMb+92Ue7SgjSEpNxINkM8ZtTrbGS83j5SZkt0r+M1Tjw==",
      "license": "Apache-2.0",
      "dependencies": {
        "@firebase/analytics": "0.10.25",
        "@firebase/analytics-types": "0.8.5",
        "@firebase/component": "0.7.5",
        "@firebase/util": "1.15.3",
        "tslib": "^2.1.0"
      },
      "peerDependencies": {
        "@firebase/app": "0.x",
        "@firebase/app-compat": "0.x"
      }
    },
    "node_modules/@firebase/analytics-types": {
      "version": "0.8.5",
      "resolved": "https://registry.npmjs.org/@firebase/analytics-types/-/analytics-types-0.8.5.tgz",
      "integrity": "sha512-kdnooE7Bis2jEnsqcerRwn/UQpH5D3uvHpku7OdUM9TJN3omlu6iYtbyAQ6XkAJRgJtO0aNf9OOkW8J6D59oCA==",
      "license": "Apache-2.0"
    },
    "node_modules/@firebase/app": {
      "version": "0.16.2",
      "resolved": "https://registry.npmjs.org/@firebase/app/-/app-0.16.2.tgz",
      "integrity": "sha512-fyCLPahl3r0Zb7Wzm+JLWcOOH3SaDgAyJzJ8EWIDiv51aNiv+2Pjbpa6myEuP7iXxjmJqrcbVm0GUF7h229T1Q==",
      "license": "Apache-2.0",
      "dependencies": {
        "@firebase/component": "0.7.5",
        "@firebase/logger": "0.5.2",
        "@firebase/util": "1.15.3",
        "idb": "7.1.1",
        "tslib": "^2.1.0"
      },
      "engines": {
        "node": ">=20.0.0"
      }
    },
    "node_modules/@firebase/app-check": {
      "version": "0.13.1",
      "resolved": "https://registry.npmjs.org/@firebase/app-check/-/app-check-0.13.1.tgz",
      "integrity": "sha512-l8y3dmnhodXks/APAwx4tWqRl3tk8b9874KF1FJyKg1DIU+kMD0l52iz7S9/MW+eK8k6cjJg0G0iJ5KQAsQpow==",
      "license": "Apache-2.0",
      "dependencies": {
        "@firebase/component": "0.7.5",
        "@firebase/logger": "0.5.2",
        "@firebase/util": "1.15.3",
        "tslib": "^2.1.0"
      },
      "engines": {
        "node": ">=20.0.0"
      },
      "peerDependencies": {
        "@firebase/app": "0.x"
      }
    },
    "node_modules/@firebase/app-check-compat": {
      "version": "0.4.7",
      "resolved": "https://registry.npmjs.org/@firebase/app-check-compat/-/app-check-compat-0.4.7.tgz",
      "integrity": "sha512-fBb/xSMyIKv1nDmccfzz3IAGBzx/cQOxmZai66rJzifb1hMMkztf824Xx7LhpTUe7HNUbXwY90IvJ66fi8q6yg==",
      "license": "Apache-2.0",
      "dependencies": {
        "@firebase/app-check": "0.13.1",
        "@firebase/app-check-types": "0.5.5",
        "@firebase/component": "0.7.5",
        "@firebase/logger": "0.5.2",
        "@firebase/util": "1.15.3",
        "tslib": "^2.1.0"
      },
      "engines": {
        "node": ">=20.0.0"
      },
      "peerDependencies": {
        "@firebase/app": "0.x",
        "@firebase/app-compat": "0.x"
      }
    },
    "node_modules/@firebase/app-check-interop-types": {
      "version": "0.3.5",
      "resolved": "https://registry.npmjs.org/@firebase/app-check-interop-types/-/app-check-interop-types-0.3.5.tgz",
      "integrity": "sha512-qId34pVZ2CXTmtu4ofW5leiI93DvnOvIcr/5GT7MZPw5WXAi6nZoU+g9cNRgl7K90UJSbK0cXxten4meYMPyZg==",
      "license": "Apache-2.0"
    },
    "node_modules/@firebase/app-check-types": {
      "version": "0.5.5",
      "resolved": "https://registry.npmjs.org/@firebase/app-check-types/-/app-check-types-0.5.5.tgz",
      "integrity": "sha512-+DF4gzFrlwGFyky38o4T/YN/r51l70yCtJ2HTkwmRj8FCMwPjm4hLH4fQbj6BUvzkiFqliBkitFsRpf1/YZkWA==",
      "license": "Apache-2.0"
    },
    "node_modules/@firebase/app-compat": {
      "version": "0.5.18",
      "resolved": "https://registry.npmjs.org/@firebase/app-compat/-/app-compat-0.5.18.tgz",
      "integrity": "sha512-77H57WuGEsgrv59HdtuhHG+eQdP8di6myz7O93yW6yTZlR/tLSmsCxCq5vHp6AWWDwSV0EVtKUvizXQiQZVBWA==",
      "license": "Apache-2.0",
      "dependencies": {
        "@firebase/app": "0.16.2",
        "@firebase/component": "0.7.5",
        "@firebase/logger": "0.5.2",
        "@firebase/util": "1.15.3",
        "tslib": "^2.1.0"
      },
      "engines": {
        "node": ">=20.0.0"
      }
    },
    "node_modules/@firebase/app-types": {
      "version": "0.9.6",
      "resolved": "https://registry.npmjs.org/@firebase/app-types/-/app-types-0.9.6.tgz",
      "integrity": "sha512-yPLahy7Esfu2w/yme3msVK4xTkDXQqq6szfQn8yVOQpCKiT5GVFjqNpLbuz6NkX0WuTwUidkmPewW3r4xkvpeg==",
      "license": "Apache-2.0",
      "dependencies": {
        "@firebase/logger": "0.5.2"
      }
    },
    "node_modules/@firebase/auth-compat": {
      "version": "0.6.11",
      "resolved": "https://registry.npmjs.org/@firebase/auth-compat/-/auth-compat-0.6.11.tgz",
      "integrity": "sha512-L+xp3DTJQrBV08Vt0UhcL/ofUOSjXom7JOJfbT6oas4o7gCrQnTYFKs8wfiuKLmHoo8BxMr5LdgjAs7o6aAsqQ==",
      "license": "Apache-2.0",
      "dependencies": {
        "@firebase/auth": "1.13.6",
        "@firebase/auth-types": "0.13.2",
        "@firebase/component": "0.7.5",
        "@firebase/util": "1.15.3",
        "tslib": "^2.1.0"
      },
      "engines": {
        "node": ">=20.0.0"
      },
      "peerDependencies": {
        "@firebase/app": "0.x",
        "@firebase/app-compat": "0.x"
      }
    },
    "node_modules/@firebase/auth-compat/node_modules/@firebase/auth": {
      "version": "1.13.6",
      "resolved": "https://registry.npmjs.org/@firebase/auth/-/auth-1.13.6.tgz",
      "integrity": "sha512-MKRLvF72HJ/irNn2fJR0Gv5FOZNtqv1IBeJHRwK8l8pZ/wi9vuUw8ecyCMvQDDNxfS6uW0MWACL5KC4Y8Pp+fA==",
      "license": "Apache-2.0",
      "dependencies": {
        "@firebase/component": "0.7.5",
        "@firebase/logger": "0.5.2",
        "@firebase/util": "1.15.3",
        "tslib": "^2.1.0"
      },
      "engines": {
        "node": ">=20.0.0"
      },
      "peerDependencies": {
        "@firebase/app": "0.x",
        "@react-native-async-storage/async-storage": "^2.2.0 || ^3.0.0"
      },
      "peerDependenciesMeta": {
        "@react-native-async-storage/async-storage": {
          "optional": true
        }
      }
    },
    "node_modules/@firebase/auth-interop-types": {
      "version": "0.2.6",
      "resolved": "https://registry.npmjs.org/@firebase/auth-interop-types/-/auth-interop-types-0.2.6.tgz",
      "integrity": "sha512-FgwZqDrBqgK0BHI70QTv1v/5wmuDF9f8fsJFvKSxoRlK2PPfSQtZAk2jhXu4pe9BZzFi/e4UYusU/bEQHdf6Qg==",
      "license": "Apache-2.0"
    },
    "node_modules/@firebase/auth-types": {
      "version": "0.13.2",
      "resolved": "https://registry.npmjs.org/@firebase/auth-types/-/auth-types-0.13.2.tgz",
      "integrity": "sha512-OU+miuoSxIWYN7GT291d2ylVJBL3k/OePo7/JDSoQtkFQoEiGBc4AHuMjj/seqFIsHrqnjrAfRCk4pfufoJolQ==",
      "license": "Apache-2.0",
      "peerDependencies": {
        "@firebase/app-types": "0.x",
        "@firebase/util": "1.x"
      }
    },
    "node_modules/@firebase/component": {
      "version": "0.7.5",
      "resolved": "https://registry.npmjs.org/@firebase/component/-/component-0.7.5.tgz",
      "integrity": "sha512-vuFDcL91Q+2ZuBJkyOh86T4q0B4ffNTDjc/A38tybO56odQABxRTFLTIowCWqAKeIcgo37GowWMVgFF73gD8Qw==",
      "license": "Apache-2.0",
      "dependencies": {
        "@firebase/util": "1.15.3",
        "tslib": "^2.1.0"
      },
      "engines": {
        "node": ">=20.0.0"
      }
    },
    "node_modules/@firebase/data-connect": {
      "version": "0.7.4",
      "resolved": "https://registry.npmjs.org/@firebase/data-connect/-/data-connect-0.7.4.tgz",
      "integrity": "sha512-su1aGWlzhxb+xtggCUSsufJn1FDa06SBDK71y+fpQ+g2zMhMExik6FUv/odkKzOF/xfWVjabCbWBcjJY3MceDA==",
      "license": "Apache-2.0",
      "dependencies": {
        "@firebase/auth-interop-types": "0.2.6",
        "@firebase/component": "0.7.5",
        "@firebase/logger": "0.5.2",
        "@firebase/util": "1.15.3",
        "tslib": "^2.1.0"
      },
      "peerDependencies": {
        "@firebase/app": "0.x"
      }
    },
    "node_modules/@firebase/database": {
      "version": "1.1.5",
      "resolved": "https://registry.npmjs.org/@firebase/database/-/database-1.1.5.tgz",
      "integrity": "sha512-/JGpvszLoNXNgzilRXocigGfFF4hbcPA9wN1i1kjJx6oKkXgkHteZYl3lQs1lJX3ETDf6bv7zI15lPMVUp4sAQ==",
      "license": "Apache-2.0",
      "dependencies": {
        "@firebase/app-check-interop-types": "0.3.5",
        "@firebase/auth-interop-types": "0.2.6",
        "@firebase/component": "0.7.5",
        "@firebase/logger": "0.5.2",
        "@firebase/util": "1.15.3",
        "faye-websocket": "0.11.4",
        "tslib": "^2.1.0"
      },
      "engines": {
        "node": ">=20.0.0"
      }
    },
    "node_modules/@firebase/database-compat": {
      "version": "2.1.7",
      "resolved": "https://registry.npmjs.org/@firebase/database-compat/-/database-compat-2.1.7.tgz",
      "integrity": "sha512-lBq9sJm8MnJINKJnkAKSOj2MbC66xGoSVCcGkPtstl+lkoKEBtD46qHLbuDgW/WbLPoKVm17RIN8BxHj+Z2F2w==",
      "license": "Apache-2.0",
      "dependencies": {
        "@firebase/component": "0.7.5",
        "@firebase/database": "1.1.5",
        "@firebase/database-types": "1.0.22",
        "@firebase/logger": "0.5.2",
        "@firebase/util": "1.15.3",
        "tslib": "^2.1.0"
      },
      "engines": {
        "node": ">=20.0.0"
      },
      "peerDependencies": {
        "@firebase/app": "0.x",
        "@firebase/app-compat": "0.x"
      },
      "peerDependenciesMeta": {
        "@firebase/app": {
          "optional": true
        },
        "@firebase/app-compat": {
          "optional": true
        }
      }
    },
    "node_modules/@firebase/database-types": {
      "version": "1.0.22",
      "resolved": "https://registry.npmjs.org/@firebase/database-types/-/database-types-1.0.22.tgz",
      "integrity": "sha512-YAZNXsjY9EQQ+pKw/3ax8n5FgolHC7Qew7EY5RceYdl0R2ZP+kCv1O0DkKlcceue8uQCOreHCNN7PWVFpY1Nug==",
      "license": "Apache-2.0",
      "dependencies": {
        "@firebase/app-types": "0.9.6",
        "@firebase/util": "1.15.3"
      }
    },
    "node_modules/@firebase/eslint-plugin-security-rules": {
      "version": "0.0.2",
      "resolved": "https://registry.npmjs.org/@firebase/eslint-plugin-security-rules/-/eslint-plugin-security-rules-0.0.2.tgz",
      "integrity": "sha512-vnmzkw5lMkzDm5F8O9x9zhgVwripj6y3Q26aKYE0JOQBdeujurI6gr8FKLDtae4TWOuYzQx82lopv/o/AGQHNw==",
      "dev": true,
      "license": "Apache-2.0",
      "dependencies": {
        "@typescript-eslint/rule-tester": "^8.57.2",
        "antlr4": "^4.13.1"
      }
    },
    "node_modules/@firebase/firestore": {
      "version": "4.17.2",
      "resolved": "https://registry.npmjs.org/@firebase/firestore/-/firestore-4.17.2.tgz",
      "integrity": "sha512-SiyQEK1dYPOjItFVA+kZGdvOoRAtMebDBvUaSxJPNZMkKcRwYYK2kzWo5UXTZZj523uMxJnkr+KKVySEMme3kQ==",
      "license": "Apache-2.0",
      "dependencies": {
        "@firebase/component": "0.7.5",
        "@firebase/logger": "0.5.2",
        "@firebase/util": "1.15.3",
        "@firebase/webchannel-wrapper": "1.0.7",
        "@grpc/grpc-js": "~1.9.0",
        "@grpc/proto-loader": "^0.7.8",
        "re2js": "^2.8.3",
        "tslib": "^2.1.0"
      },
      "engines": {
        "node": ">=20.0.0"
      },
      "peerDependencies": {
        "@firebase/app": "0.x"
      }
    },
    "node_modules/@firebase/firestore-compat": {
      "version": "0.4.14",
      "resolved": "https://registry.npmjs.org/@firebase/firestore-compat/-/firestore-compat-0.4.14.tgz",
      "integrity": "sha512-HJ2HBNgNPrRsWIJ4E+Kc0u0h1U7HlF7If8AtYjie9HZXlMUmwYSJaXBj9VFm6gkSj5dlKZNcOQ0Ou25CVVG6rA==",
      "license": "Apache-2.0",
      "dependencies": {
        "@firebase/component": "0.7.5",
        "@firebase/firestore": "4.17.2",
        "@firebase/firestore-types": "3.0.5",
        "@firebase/util": "1.15.3",
        "tslib": "^2.1.0"
      },
      "engines": {
        "node": ">=20.0.0"
      },
      "peerDependencies": {
        "@firebase/app": "0.x",
        "@firebase/app-compat": "0.x"
      }
    },
    "node_modules/@firebase/firestore-types": {
      "version": "3.0.5",
      "resolved": "https://registry.npmjs.org/@firebase/firestore-types/-/firestore-types-3.0.5.tgz",
      "integrity": "sha512-dbdMAQkMd5dwWc48eupz/Y6/E9ruat3+gY5lhVKscvvT/HnDBEEMzJW38zdKhgdnglZHGk2vUsJMOHAphMHGMA==",
      "license": "Apache-2.0",
      "peerDependencies": {
        "@firebase/app-types": "0.x",
        "@firebase/util": "1.x"
      }
    },
    "node_modules/@firebase/functions": {
      "version": "0.14.0",
      "resolved": "https://registry.npmjs.org/@firebase/functions/-/functions-0.14.0.tgz",
      "integrity": "sha512-DhuYFr0eMhp+s/PNEk6SiMsYkc00+XVOUeKbrl8MOzQNZI3SKQpqoDR1d+keNDAutwmHRWTUAdXBoVPD+xxVUw==",
      "license": "Apache-2.0",
      "dependencies": {
        "@firebase/app-check-interop-types": "0.3.5",
        "@firebase/auth-interop-types": "0.2.6",
        "@firebase/component": "0.7.5",
        "@firebase/messaging-interop-types": "0.2.6",
        "@firebase/util": "1.15.3",
        "tslib": "^2.1.0"
      },
      "engines": {
        "node": ">=20.0.0"
      },
      "peerDependencies": {
        "@firebase/app": "0.x"
      }
    },
    "node_modules/@firebase/functions-compat": {
      "version": "0.5.0",
      "resolved": "https://registry.npmjs.org/@firebase/functions-compat/-/functions-compat-0.5.0.tgz",
      "integrity": "sha512-T3BDIToESZUHt7438wyKYMkRjKg3m1xAIux5fVpNvTRQlDOFLukWniQWBDhJ2znpU9kxMTR6+e31TVo8P15PZw==",
      "license": "Apache-2.0",
      "dependencies": {
        "@firebase/component": "0.7.5",
        "@firebase/functions": "0.14.0",
        "@firebase/functions-types": "0.6.5",
        "@firebase/util": "1.15.3",
        "tslib": "^2.1.0"
      },
      "engines": {
        "node": ">=20.0.0"
      },
      "peerDependencies": {
        "@firebase/app": "0.x",
        "@firebase/app-compat": "0.x"
      }
    },
    "node_modules/@firebase/functions-types": {
      "version": "0.6.5",
      "resolved": "https://registry.npmjs.org/@firebase/functions-types/-/functions-types-0.6.5.tgz",
      "integrity": "sha512-Zc0pURjthHXzSj54ZivCkzKDSV1r/wIpnmHdhq82q2yFFPVoncG/ZJjnVMiANvQfeww/QnElhzODpfwUucVwdA==",
      "license": "Apache-2.0"
    },
    "node_modules/@firebase/installations": {
      "version": "0.6.24",
      "resolved": "https://registry.npmjs.org/@firebase/installations/-/installations-0.6.24.tgz",
      "integrity": "sha512-Ui52ey8wHoWqkBbXRKJEKYWylI0JZogZmoLS+o8Anh1bxWtK27ZYjLla1UJAAdC5DCKLJ2qAp0VpJOjg8VOX1g==",
      "license": "Apache-2.0",
      "dependencies": {
        "@firebase/component": "0.7.5",
        "@firebase/util": "1.15.3",
        "idb": "7.1.1",
        "tslib": "^2.1.0"
      },
      "peerDependencies": {
        "@firebase/app": "0.x"
      }
    },
    "node_modules/@firebase/installations-compat": {
      "version": "0.2.24",
      "resolved": "https://registry.npmjs.org/@firebase/installations-compat/-/installations-compat-0.2.24.tgz",
      "integrity": "sha512-8M5nlcWwYt881x83COP2odq5vgf+NgwJh+RMd4LRSv8JI1pxwDfgrDJOERrjTgfC9J5Z0vnQX4b1pdN914e0Zw==",
      "license": "Apache-2.0",
      "dependencies": {
        "@firebase/component": "0.7.5",
        "@firebase/installations": "0.6.24",
        "@firebase/installations-types": "0.5.5",
        "@firebase/util": "1.15.3",
        "tslib": "^2.1.0"
      },
      "peerDependencies": {
        "@firebase/app": "0.x",
        "@firebase/app-compat": "0.x"
      }
    },
    "node_modules/@firebase/installations-types": {
      "version": "0.5.5",
      "resolved": "https://registry.npmjs.org/@firebase/installations-types/-/installations-types-0.5.5.tgz",
      "integrity": "sha512-e9UYcju3puDl1vdrcKIi5dExzHLameOT/Tc61Q48PYwxtsM1NzZh/ikGbdBQTsbRgg0EMZqdPr0/m5ODUBobrg==",
      "license": "Apache-2.0",
      "peerDependencies": {
        "@firebase/app-types": "0.x"
      }
    },
    "node_modules/@firebase/logger": {
      "version": "0.5.2",
      "resolved": "https://registry.npmjs.org/@firebase/logger/-/logger-0.5.2.tgz",
      "integrity": "sha512-J2VO4NFTc0xQFrxV1B/lm5balicm9cwuX2acR9Yn41fN8KgUeQFo+VJV222IqW2FPSXKDu9uo5WdQFWf9TPbYg==",
      "license": "Apache-2.0",
      "dependencies": {
        "tslib": "^2.1.0"
      },
      "engines": {
        "node": ">=20.0.0"
      }
    },
    "node_modules/@firebase/messaging": {
      "version": "0.13.3",
      "resolved": "https://registry.npmjs.org/@firebase/messaging/-/messaging-0.13.3.tgz",
      "integrity": "sha512-nRXPAp+z0kA3KziJtRY9kktHECvRwaaONzHvislFgllhCwJMscW7icWNQA5IjyP8Uc2+GS/4px8Uz6rx6ftTag==",
      "license": "Apache-2.0",
      "dependencies": {
        "@firebase/component": "0.7.5",
        "@firebase/installations": "0.6.24",
        "@firebase/messaging-interop-types": "0.2.6",
        "@firebase/util": "1.15.3",
        "idb": "7.1.1",
        "tslib": "^2.1.0"
      },
      "peerDependencies": {
        "@firebase/app": "0.x"
      }
    },
    "node_modules/@firebase/messaging-compat": {
      "version": "0.2.30",
      "resolved": "https://registry.npmjs.org/@firebase/messaging-compat/-/messaging-compat-0.2.30.tgz",
      "integrity": "sha512-m1DPT2ET5x0qYqXLoHwKMAyf1mgZZOhuoE6H6/H4OPsp8zSxMIDEFPaW7MaffPJsCA5J7kHzo+BHVNXK4ZoV+w==",
      "license": "Apache-2.0",
      "dependencies": {
        "@firebase/component": "0.7.5",
        "@firebase/messaging": "0.13.3",
        "@firebase/util": "1.15.3",
        "tslib": "^2.1.0"
      },
      "peerDependencies": {
        "@firebase/app": "0.x",
        "@firebase/app-compat": "0.x"
      }
    },
    "node_modules/@firebase/messaging-interop-types": {
      "version": "0.2.6",
      "resolved": "https://registry.npmjs.org/@firebase/messaging-interop-types/-/messaging-interop-types-0.2.6.tgz",
      "integrity": "sha512-MVzvkKe2V4H2dHu5oOxRfeKQcfTwWmCgnzsC4V1q3ixun5iiL8riCZ2qI35rDhCL4glPGiu0jHxDbpVNuTKfow==",
      "license": "Apache-2.0"
    },
    "node_modules/@firebase/performance": {
      "version": "0.7.14",
      "resolved": "https://registry.npmjs.org/@firebase/performance/-/performance-0.7.14.tgz",
      "integrity": "sha512-9PH1XEZVHErxGdbXluvGz4Uyjw4W955H8v7Mv9rHIybRrg5F2Ac2tvf5+mSf5EtnxWNmxrD2WLnvMFaZP4sMrQ==",
      "license": "Apache-2.0",
      "dependencies": {
        "@firebase/component": "0.7.5",
        "@firebase/installations": "0.6.24",
        "@firebase/logger": "0.5.2",
        "@firebase/util": "1.15.3",
        "tslib": "^2.1.0",
        "web-vitals": "^4.2.4"
      },
      "peerDependencies": {
        "@firebase/app": "0.x"
      }
    },
    "node_modules/@firebase/performance-compat": {
      "version": "0.2.27",
      "resolved": "https://registry.npmjs.org/@firebase/performance-compat/-/performance-compat-0.2.27.tgz",
      "integrity": "sha512-O/ozTf/EbChN94Pk7bd1eUC0PAC36726AwsaiJyC0bZzSBWfLGSWASGPH5pebUWXQPJtGxIJYRkkbX5l0Qa+Hw==",
      "license": "Apache-2.0",
      "dependencies": {
        "@firebase/component": "0.7.5",
        "@firebase/logger": "0.5.2",
        "@firebase/performance": "0.7.14",
        "@firebase/performance-types": "0.2.5",
        "@firebase/util": "1.15.3",
        "tslib": "^2.1.0"
      },
      "peerDependencies": {
        "@firebase/app": "0.x",
        "@firebase/app-compat": "0.x"
      }
    },
    "node_modules/@firebase/performance-types": {
      "version": "0.2.5",
      "resolved": "https://registry.npmjs.org/@firebase/performance-types/-/performance-types-0.2.5.tgz",
      "integrity": "sha512-PRzOgB+/M+6AKlEkY8a9xy5Ff5SfZPIh4iShXhn2WAcL/euSbK7bdLqWysHduunNJhGFsXa22Ag3ixqL6rQtYg==",
      "license": "Apache-2.0"
    },
    "node_modules/@firebase/remote-config": {
      "version": "0.9.2",
      "resolved": "https://registry.npmjs.org/@firebase/remote-config/-/remote-config-0.9.2.tgz",
      "integrity": "sha512-Rii93DkXjM+RE/ytHdYa7EIiQLJbdBr+W8EEiqd/vbLCOC+1FdkDuRiumJBp6t3yewHGbdqbpjB3fk3z0cZ+8g==",
      "license": "Apache-2.0",
      "dependencies": {
        "@firebase/component": "0.7.5",
        "@firebase/installations": "0.6.24",
        "@firebase/logger": "0.5.2",
        "@firebase/util": "1.15.3",
        "tslib": "^2.1.0"
      },
      "peerDependencies": {
        "@firebase/app": "0.x"
      }
    },
    "node_modules/@firebase/remote-config-compat": {
      "version": "0.2.29",
      "resolved": "https://registry.npmjs.org/@firebase/remote-config-compat/-/remote-config-compat-0.2.29.tgz",
      "integrity": "sha512-mY7JtTISK6F4g4T0x3kVepr5cp0NXL7f5yjIUXXGaTrg4qUlFBWRbENaHaqZ78dwmNcLm24h/yPsOVRlDXEXhA==",
      "license": "Apache-2.0",
      "dependencies": {
        "@firebase/component": "0.7.5",
        "@firebase/logger": "0.5.2",
        "@firebase/remote-config": "0.9.2",
        "@firebase/remote-config-types": "0.5.2",
        "@firebase/util": "1.15.3",
        "tslib": "^2.1.0"
      },
      "peerDependencies": {
        "@firebase/app": "0.x",
        "@firebase/app-compat": "0.x"
      }
    },
    "node_modules/@firebase/remote-config-types": {
      "version": "0.5.2",
      "resolved": "https://registry.npmjs.org/@firebase/remote-config-types/-/remote-config-types-0.5.2.tgz",
      "integrity": "sha512-i8k1omVfoAnaT1ZPv2FFjxMZrATYsO/GnFgHEj5+7fAJLzi8wLnGGv1WK06oEAD6ltrWXSO1HzeNyajn/NjMWw==",
      "license": "Apache-2.0"
    },
    "node_modules/@firebase/storage": {
      "version": "0.14.5",
      "resolved": "https://registry.npmjs.org/@firebase/storage/-/storage-0.14.5.tgz",
      "integrity": "sha512-r2tozN/BlEewLi70tJNUQPzWwbex9GM7NgXZsamHKQrjKEfcR0i4jGgHBKAKA4hbwiPE9eNMb3hcxWnDpeJZwg==",
      "license": "Apache-2.0",
      "dependencies": {
        "@firebase/component": "0.7.5",
        "@firebase/util": "1.15.3",
        "tslib": "^2.1.0"
      },
      "engines": {
        "node": ">=20.0.0"
      },
      "peerDependencies": {
        "@firebase/app": "0.x"
      }
    },
    "node_modules/@firebase/storage-compat": {
      "version": "0.4.5",
      "resolved": "https://registry.npmjs.org/@firebase/storage-compat/-/storage-compat-0.4.5.tgz",
      "integrity": "sha512-vO0tFPxXbKDKdlTu8tYT08S9t9ezUTJYEdLCULpWxWq2aq6zojwN1QmAB+1a50AI/g47GlWUJn1XPncm/PDZsw==",
      "license": "Apache-2.0",
      "dependencies": {
        "@firebase/component": "0.7.5",
        "@firebase/storage": "0.14.5",
        "@firebase/storage-types": "0.8.5",
        "@firebase/util": "1.15.3",
        "tslib": "^2.1.0"
      },
      "engines": {
        "node": ">=20.0.0"
      },
      "peerDependencies": {
        "@firebase/app": "0.x",
        "@firebase/app-compat": "0.x"
      }
    },
    "node_modules/@firebase/storage-types": {
      "version": "0.8.5",
      "resolved": "https://registry.npmjs.org/@firebase/storage-types/-/storage-types-0.8.5.tgz",
      "integrity": "sha512-GEDs5P+rNUfNcS+wxIdOLAHficife2YXtvTJnyi3ssrX11AAtBg+nDUdbYh8vuBzWehVQZPmztGUUnud4L+4yg==",
      "license": "Apache-2.0",
      "peerDependencies": {
        "@firebase/app-types": "0.x",
        "@firebase/util": "1.x"
      }
    },
    "node_modules/@firebase/util": {
      "version": "1.15.3",
      "resolved": "https://registry.npmjs.org/@firebase/util/-/util-1.15.3.tgz",
      "integrity": "sha512-c/z/gaIlaaLZEuGbE6sLUuJ61tskg1JghvhcNQzW948ASBinbVBBRnZTC4b4yt4LaEtJQkYlyzqLHcutFwEIvA==",
      "hasInstallScript": true,
      "license": "Apache-2.0",
      "dependencies": {
        "tslib": "^2.1.0"
      },
      "engines": {
        "node": ">=20.0.0"
      }
    },
    "node_modules/@firebase/webchannel-wrapper": {
      "version": "1.0.7",
      "resolved": "https://registry.npmjs.org/@firebase/webchannel-wrapper/-/webchannel-wrapper-1.0.7.tgz",
      "integrity": "sha512-phBFwieDLvkZGYN9CE9ZFNEIoBVksprzsnCzQejCmCHtgwCXReeuRpoEGN9C4EbhONztv8NRV1tau6Rb9pONwQ==",
      "license": "Apache-2.0"
    },
    "node_modules/@grpc/grpc-js": {
      "version": "1.14.7",
      "resolved": "https://registry.npmjs.org/@grpc/grpc-js/-/grpc-js-1.14.7.tgz",
      "integrity": "sha512-W4W/fcBMGRVtG6dW2c7cw2mnpS3hvbBd+oQXjh2iYFTZDk1JJmcNqkM5KSaPubQpamlUUurrlb7G1s9NJeERmQ==",
      "license": "Apache-2.0",
      "dependencies": {
        "@grpc/proto-loader": "^0.8.0",
        "@js-sdsl/ordered-map": "^4.4.2"
      },
      "engines": {
        "node": ">=12.10.0"
      }
    },
    "node_modules/@grpc/grpc-js/node_modules/@grpc/proto-loader": {
      "version": "0.8.1",
      "resolved": "https://registry.npmjs.org/@grpc/proto-loader/-/proto-loader-0.8.1.tgz",
      "integrity": "sha512-wtF6h+DY6M3YaDBPAmvuuA6jV8Sif9MjtOI5euKFWRgCDl5PeDpPsHR9u2l6St5ceY8AZgoNDww5+HvEsXFsGg==",
      "license": "Apache-2.0",
      "dependencies": {
        "lodash.camelcase": "^4.3.0",
        "long": "^5.0.0",
        "protobufjs": "^7.5.5",
        "yargs": "^17.7.2"
      },
      "bin": {
        "proto-loader-gen-types": "build/bin/proto-loader-gen-types.js"
      },
      "engines": {
        "node": ">=6"
      }
    },
    "node_modules/@grpc/proto-loader": {
      "version": "0.7.15",
      "resolved": "https://registry.npmjs.org/@grpc/proto-loader/-/proto-loader-0.7.15.tgz",
      "integrity": "sha512-tMXdRCfYVixjuFK+Hk0Q1s38gV9zDiDJfWL3h1rv4Qc39oILCu1TRTDt7+fGUI8K4G1Fj125Hx/ru3azECWTyQ==",
      "license": "Apache-2.0",
      "dependencies": {
        "lodash.camelcase": "^4.3.0",
        "long": "^5.0.0",
        "protobufjs": "^7.2.5",
        "yargs": "^17.7.2"
      },
      "bin": {
        "proto-loader-gen-types": "build/bin/proto-loader-gen-types.js"
      },
      "engines": {
        "node": ">=6"
      }
    },
    "node_modules/@humanfs/core": {
      "version": "0.19.2",
      "resolved": "https://registry.npmjs.org/@humanfs/core/-/core-0.19.2.tgz",
      "integrity": "sha512-UhXNm+CFMWcbChXywFwkmhqjs3PRCmcSa/hfBgLIb7oQ5HNb1wS0icWsGtSAUNgefHeI+eBrA8I1fxmbHsGdvA==",
      "dev": true,
      "license": "Apache-2.0",
      "dependencies": {
        "@humanfs/types": "^0.15.0"
      },
      "engines": {
        "node": ">=18.18.0"
      }
    },
    "node_modules/@humanfs/node": {
      "version": "0.16.8",
      "resolved": "https://registry.npmjs.org/@humanfs/node/-/node-0.16.8.tgz",
      "integrity": "sha512-gE1eQNZ3R++kTzFUpdGlpmy8kDZD/MLyHqDwqjkVQI0JMdI1D51sy1H958PNXYkM2rAac7e5/CnIKZrHtPh3BQ==",
      "dev": true,
      "license": "Apache-2.0",
      "dependencies": {
        "@humanfs/core": "^0.19.2",
        "@humanfs/types": "^0.15.0",
        "@humanwhocodes/retry": "^0.4.0"
      },
      "engines": {
        "node": ">=18.18.0"
      }
    },
    "node_modules/@humanfs/types": {
      "version": "0.15.0",
      "resolved": "https://registry.npmjs.org/@humanfs/types/-/types-0.15.0.tgz",
      "integrity": "sha512-ZZ1w0aoQkwuUuC7Yf+7sdeaNfqQiiLcSRbfI08oAxqLtpXQr9AIVX7Ay7HLDuiLYAaFPu8oBYNq/QIi9URHJ3Q==",
      "dev": true,
      "license": "Apache-2.0",
      "engines": {
        "node": ">=18.18.0"
      }
    },
    "node_modules/@humanwhocodes/module-importer": {
      "version": "1.0.1",
      "resolved": "https://registry.npmjs.org/@humanwhocodes/module-importer/-/module-importer-1.0.1.tgz",
      "integrity": "sha512-bxveV4V8v5Yb4ncFTT3rPSgZBOpCkjfK0y4oVVVJwIuDVBRMDXrPyXRL988i5ap9m9bnyEEjWfm5WkBmtffLfA==",
      "dev": true,
      "license": "Apache-2.0",
      "engines": {
        "node": ">=12.22"
      },
      "funding": {
        "type": "github",
        "url": "https://github.com/sponsors/nzakas"
      }
    },
    "node_modules/@humanwhocodes/retry": {
      "version": "0.4.3",
      "resolved": "https://registry.npmjs.org/@humanwhocodes/retry/-/retry-0.4.3.tgz",
      "integrity": "sha512-bV0Tgo9K4hfPCek+aMAn81RppFKv2ySDQeMoSZuvTASywNTnVJCArCZE2FWqpvIatKu7VMRLWlR1EazvVhDyhQ==",
      "dev": true,
      "license": "Apache-2.0",
      "engines": {
        "node": ">=18.18"
      },
      "funding": {
        "type": "github",
        "url": "https://github.com/sponsors/nzakas"
      }
    },
    "node_modules/@isaacs/nonrecursive-glob-match": {
      "version": "1.1.14",
      "resolved": "https://registry.npmjs.org/@isaacs/nonrecursive-glob-match/-/nonrecursive-glob-match-1.1.14.tgz",
      "integrity": "sha512-eqjzNmPw1AyLqUOgS+CPLPCYk05vmZ1yXZeUg+Mv0Fg2YTCtPWVT87/Mf9Ybmhdvp4MSpUQofsme45w6pj+p9Q==",
      "dev": true,
      "license": "BlueOak-1.0.0"
    },
    "node_modules/@js-sdsl/ordered-map": {
      "version": "4.4.2",
      "resolved": "https://registry.npmjs.org/@js-sdsl/ordered-map/-/ordered-map-4.4.2.tgz",
      "integrity": "sha512-iUKgm52T8HOE/makSxjqoWhe95ZJA1/G1sYsGev2JDKUSS14KAgg1LHb+Ba+IPow0xflbnSkOsZcO08C7w1gYw==",
      "license": "MIT",
      "funding": {
        "type": "opencollective",
        "url": "https://opencollective.com/js-sdsl"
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
    "node_modules/@protobufjs/aspromise": {
      "version": "1.1.2",
      "resolved": "https://registry.npmjs.org/@protobufjs/aspromise/-/aspromise-1.1.2.tgz",
      "integrity": "sha512-j+gKExEuLmKwvz3OgROXtrJ2UG2x8Ch2YZUxahh+s1F2HZ+wAceUNLkvy6zKCPVRkU++ZWQrdxsUeQXmcg4uoQ==",
      "license": "BSD-3-Clause"
    },
    "node_modules/@protobufjs/base64": {
      "version": "1.1.2",
      "resolved": "https://registry.npmjs.org/@protobufjs/base64/-/base64-1.1.2.tgz",
      "integrity": "sha512-AZkcAA5vnN/v4PDqKyMR5lx7hZttPDgClv83E//FMNhR2TMcLUhfRUBHCmSl0oi9zMgDDqRUJkSxO3wm85+XLg==",
      "license": "BSD-3-Clause"
    },
    "node_modules/@protobufjs/codegen": {
      "version": "2.0.5",
      "resolved": "https://registry.npmjs.org/@protobufjs/codegen/-/codegen-2.0.5.tgz",
      "integrity": "sha512-zgXFLzW3Ap33e6d0Wlj4MGIm6Ce8O89n/apUaGNB/jx+hw+ruWEp7EwGUshdLKVRCxZW12fp9r40E1mQrf/34g==",
      "license": "BSD-3-Clause"
    },
    "node_modules/@protobufjs/eventemitter": {
      "version": "1.1.1",
      "resolved": "https://registry.npmjs.org/@protobufjs/eventemitter/-/eventemitter-1.1.1.tgz",
      "integrity": "sha512-vW1GmwMZNnL+gMRaovlh9yZX74kc+TTU3FObkkurpMaRtBfLP3ldjS9KQWlwZgraRE0+dheEEoAxdzcJQ8eXZg==",
      "license": "BSD-3-Clause"
    },
    "node_modules/@protobufjs/fetch": {
      "version": "1.1.1",
      "resolved": "https://registry.npmjs.org/@protobufjs/fetch/-/fetch-1.1.1.tgz",
      "integrity": "sha512-GpptLrs57adMSuHi3VNj0mAF8dwh36LMaYF6XyJ6JMWlVsc+t42tm1HSEDmOs3A8fC9yyeisgLhsTVQokOZ0zw==",
      "license": "BSD-3-Clause",
      "dependencies": {
        "@protobufjs/aspromise": "^1.1.1"
      }
    },
    "node_modules/@protobufjs/float": {
      "version": "1.0.2",
      "resolved": "https://registry.npmjs.org/@protobufjs/float/-/float-1.0.2.tgz",
      "integrity": "sha512-Ddb+kVXlXst9d+R9PfTIxh1EdNkgoRe5tOX6t01f1lYWOvJnSPDBlG241QLzcyPdoNTsblLUdujGSE4RzrTZGQ==",
      "license": "BSD-3-Clause"
    },
    "node_modules/@protobufjs/path": {
      "version": "1.1.2",
      "resolved": "https://registry.npmjs.org/@protobufjs/path/-/path-1.1.2.tgz",
      "integrity": "sha512-6JOcJ5Tm08dOHAbdR3GrvP+yUUfkjG5ePsHYczMFLq3ZmMkAD98cDgcT2iA1lJ9NVwFd4tH/iSSoe44YWkltEA==",
      "license": "BSD-3-Clause"
    },
    "node_modules/@protobufjs/pool": {
      "version": "1.1.0",
      "resolved": "https://registry.npmjs.org/@protobufjs/pool/-/pool-1.1.0.tgz",
      "integrity": "sha512-0kELaGSIDBKvcgS4zkjz1PeddatrjYcmMWOlAuAPwAeccUrPHdUqo/J6LiymHHEiJT5NrF1UVwxY14f+fy4WQw==",
      "license": "BSD-3-Clause"
    },
    "node_modules/@protobufjs/utf8": {
      "version": "1.1.2",
      "resolved": "https://registry.npmjs.org/@protobufjs/utf8/-/utf8-1.1.2.tgz",
      "integrity": "sha512-b1UQwcEZ4yCnMCD8DAL1VlbvBJE9/IX4FTIp7BG1xYpf29SLazLSrqUkj4w7Y5y7cCVP6E5tcqqcI0xemPkHug==",
      "license": "BSD-3-Clause"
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
    "node_modules/@types/estree": {
      "version": "1.0.11",
      "resolved": "https://registry.npmjs.org/@types/estree/-/estree-1.0.11.tgz",
      "integrity": "sha512-YBdNe5JcjYR0sPhJW1QIeRCmI11YhYvaRuGCs9+WCeTTb+Yhb2BE2XMe5/wAqF10FK5g3+q1PDhQABfT7aX0gg==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/@types/json-schema": {
      "version": "7.0.15",
      "resolved": "https://registry.npmjs.org/@types/json-schema/-/json-schema-7.0.15.tgz",
      "integrity": "sha512-5+fP8P8MFNC+AyZCDxrB2pkZFPGzqQWUzpSeuuVLvm8VMcorNYavBqoFcxK8bQz4Qsbn4oUEEem4wDLfcysGHA==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/@types/node": {
      "version": "26.6.12",
      "resolved": "https://registry.npmjs.org/@types/node/-/node-26.6.12.tgz",
      "integrity": "sha512-h66s0eBOU3ft10iH445vz5xkINr7pxStqYUwrKDsTPlSFX8cpr95NvPL7//EXRZSWHAS5lhQMp+sRWO5a3teXg==",
      "license": "MIT",
      "dependencies": {
        "undici-types": "~8.9.0"
      }
    },
    "node_modules/@typescript-eslint/parser": {
      "version": "8.79.0",
      "resolved": "https://registry.npmjs.org/@typescript-eslint/parser/-/parser-8.79.0.tgz",
      "integrity": "sha512-A3pYyc0qZ44iO5VzXAlo0lc0D1Sd+q4pTkdUhSke2OO42Wmsg+ctW+JXk/9s1RcK3HyKj4NVroU5Gath0H3CVw==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@typescript-eslint/scope-manager": "8.79.0",
        "@typescript-eslint/types": "8.79.0",
        "@typescript-eslint/typescript-estree": "8.79.0",
        "@typescript-eslint/visitor-keys": "8.79.0",
        "debug": "^4.4.3"
      },
      "engines": {
        "node": "^18.18.0 || ^20.9.0 || >=21.1.0"
      },
      "funding": {
        "type": "opencollective",
        "url": "https://opencollective.com/typescript-eslint"
      },
      "peerDependencies": {
        "eslint": "^8.57.0 || ^9.0.0 || ^10.0.0",
        "typescript": ">=4.8.4 <6.1.0"
      }
    },
    "node_modules/@typescript-eslint/project-service": {
      "version": "8.79.0",
      "resolved": "https://registry.npmjs.org/@typescript-eslint/project-service/-/project-service-8.79.0.tgz",
      "integrity": "sha512-a+NVZXgVnsgVuFoYyvRY6ru6AkbSiLfyHL6vMjAfQamhlxJs9i+t+9GFWw9nbZW6aUthJp7W4dPU3UGLbFaqjw==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@typescript-eslint/tsconfig-utils": "^8.79.0",
        "@typescript-eslint/types": "^8.79.0",
        "debug": "^4.4.3"
      },
      "engines": {
        "node": "^18.18.0 || ^20.9.0 || >=21.1.0"
      },
      "funding": {
        "type": "opencollective",
        "url": "https://opencollective.com/typescript-eslint"
      },
      "peerDependencies": {
        "typescript": ">=4.8.4 <6.1.0"
      }
    },
    "node_modules/@typescript-eslint/rule-tester": {
      "version": "8.79.0",
      "resolved": "https://registry.npmjs.org/@typescript-eslint/rule-tester/-/rule-tester-8.79.0.tgz",
      "integrity": "sha512-reEiHuAOIr6sTx6pgSPEPaek3gAKpjxSf62nxzDOgyhKjuz9hiY87rVnhwF/YeHj0qOtUjgjrQdOilYYR3N3gQ==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@typescript-eslint/parser": "8.79.0",
        "@typescript-eslint/typescript-estree": "8.79.0",
        "@typescript-eslint/utils": "8.79.0",
        "ajv": "^6.12.6",
        "json-stable-stringify-without-jsonify": "^1.0.1",
        "lodash.merge": "4.6.2",
        "semver": "^7.7.3"
      },
      "engines": {
        "node": "^18.18.0 || ^20.9.0 || >=21.1.0"
      },
      "funding": {
        "type": "opencollective",
        "url": "https://opencollective.com/typescript-eslint"
      },
      "peerDependencies": {
        "eslint": "^8.57.0 || ^9.0.0 || ^10.0.0",
        "typescript": ">=4.8.4 <6.1.0"
      }
    },
    "node_modules/@typescript-eslint/scope-manager": {
      "version": "8.79.0",
      "resolved": "https://registry.npmjs.org/@typescript-eslint/scope-manager/-/scope-manager-8.79.0.tgz",
      "integrity": "sha512-RZkSaCYDb0uwL+v+h5/oInagSXU3cp3YUXjip2dSb/n8WFTJK/MD/Os0ghSTuyXUTxA7vlSC4Uy8uxaeeHPrNQ==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@typescript-eslint/types": "8.79.0",
        "@typescript-eslint/visitor-keys": "8.79.0"
      },
      "engines": {
        "node": "^18.18.0 || ^20.9.0 || >=21.1.0"
      },
      "funding": {
        "type": "opencollective",
        "url": "https://opencollective.com/typescript-eslint"
      }
    },
    "node_modules/@typescript-eslint/tsconfig-utils": {
      "version": "8.79.0",
      "resolved": "https://registry.npmjs.org/@typescript-eslint/tsconfig-utils/-/tsconfig-utils-8.79.0.tgz",
      "integrity": "sha512-+gIcMUnZF/eOzt5QuPlAZDufDwPN+KJXqO98ZtU3B0E7z7km2iqKDYDpblqMmF6MF+vq2odW5HMVElmqTZjXOA==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": "^18.18.0 || ^20.9.0 || >=21.1.0"
      },
      "funding": {
        "type": "opencollective",
        "url": "https://opencollective.com/typescript-eslint"
      },
      "peerDependencies": {
        "typescript": ">=4.8.4 <6.1.0"
      }
    },
    "node_modules/@typescript-eslint/types": {
      "version": "8.79.0",
      "resolved": "https://registry.npmjs.org/@typescript-eslint/types/-/types-8.79.0.tgz",
      "integrity": "sha512-KnPYdhIK9uHlmV8EXzRJmk707hLYo0afFcxbGSP5VakY9zJqg56DnpFmNo8Ao2KDTlvt5ZgO4fYPweq59e3uDQ==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": "^18.18.0 || ^20.9.0 || >=21.1.0"
      },
      "funding": {
        "type": "opencollective",
        "url": "https://opencollective.com/typescript-eslint"
      }
    },
    "node_modules/@typescript-eslint/typescript-estree": {
      "version": "8.79.0",
      "resolved": "https://registry.npmjs.org/@typescript-eslint/typescript-estree/-/typescript-estree-8.79.0.tgz",
      "integrity": "sha512-JYzf/Ahk387oBvDUlFSbHJP7b8C9aeEjWt1jRdKO9j9/mN9pb3A/TlhsKbjLKuYj+zWYDU57dXkSurNBamErkA==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@typescript-eslint/project-service": "8.79.0",
        "@typescript-eslint/tsconfig-utils": "8.79.0",
        "@typescript-eslint/types": "8.79.0",
        "@typescript-eslint/visitor-keys": "8.79.0",
        "debug": "^4.4.3",
        "minimatch": "^11.0.1",
        "semver": "^7.7.3",
        "tinyglobby": "^0.2.15",
        "ts-api-utils": "^2.5.0"
      },
      "engines": {
        "node": "^18.18.0 || ^20.9.0 || >=21.1.0"
      },
      "funding": {
        "type": "opencollective",
        "url": "https://opencollective.com/typescript-eslint"
      },
      "peerDependencies": {
        "@typescript/native": "npm:typescript@>=7.1.2 <7.2.0",
        "tsrs": ">=7.1.0 <7.2.0",
        "typescript": ">=4.8.4 <6.1.0"
      },
      "peerDependenciesMeta": {
        "@typescript/native": {
          "optional": true
        },
        "tsrs": {
          "optional": true
        }
      }
    },
    "node_modules/@typescript-eslint/utils": {
      "version": "8.79.0",
      "resolved": "https://registry.npmjs.org/@typescript-eslint/utils/-/utils-8.79.0.tgz",
      "integrity": "sha512-wzuvFET5siwu9QqhkViM0MXWHcgJEsha363jqrVqb01xhMaLho77Oxe0bM3ZoIic82s1qnE3mXkGnK3dEVyHmw==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@eslint-community/eslint-utils": "^4.9.1",
        "@typescript-eslint/scope-manager": "8.79.0",
        "@typescript-eslint/types": "8.79.0",
        "@typescript-eslint/typescript-estree": "8.79.0"
      },
      "engines": {
        "node": "^18.18.0 || ^20.9.0 || >=21.1.0"
      },
      "funding": {
        "type": "opencollective",
        "url": "https://opencollective.com/typescript-eslint"
      },
      "peerDependencies": {
        "@typescript/native": "npm:typescript@>=7.1.2 <7.2.0",
        "eslint": "^8.57.0 || ^9.0.0 || ^10.0.0",
        "typescript": ">=4.8.4 <6.1.0"
      },
      "peerDependenciesMeta": {
        "@typescript/native": {
          "optional": true
        }
      }
    },
    "node_modules/@typescript-eslint/visitor-keys": {
      "version": "8.79.0",
      "resolved": "https://registry.npmjs.org/@typescript-eslint/visitor-keys/-/visitor-keys-8.79.0.tgz",
      "integrity": "sha512-rmJt+BMiZnms8Ls0gQtBnNP9C9+KRxe7AVk5lViNjLu68I6uPQxstQABSA2RbGSOXbZWJvOISfIzYq0sSly2+g==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@typescript-eslint/types": "8.79.0",
        "eslint-visitor-keys": "^5.0.0"
      },
      "engines": {
        "node": "^18.18.0 || ^20.9.0 || >=21.1.0"
      },
      "funding": {
        "type": "opencollective",
        "url": "https://opencollective.com/typescript-eslint"
      }
    },
    "node_modules/@typescript-eslint/visitor-keys/node_modules/eslint-visitor-keys": {
      "version": "5.0.1",
      "resolved": "https://registry.npmjs.org/eslint-visitor-keys/-/eslint-visitor-keys-5.0.1.tgz",
      "integrity": "sha512-tD40eHxA35h0PEIZNeIjkHoDR4YjjJp34biM0mDvplBe//mB+IHCqHDGV7pxF+7MklTvighcCPPZC7ynWyjdTA==",
      "dev": true,
      "license": "Apache-2.0",
      "engines": {
        "node": "^20.19.0 || ^22.13.0 || >=24"
      },
      "funding": {
        "url": "https://opencollective.com/eslint"
      }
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
    "node_modules/acorn": {
      "version": "8.19.2",
      "resolved": "https://registry.npmjs.org/acorn/-/acorn-8.19.2.tgz",
      "integrity": "sha512-UlXz1bm+5jr58+6wbIbp2doUeFW8j+aQzLQjdP5o3jymYJ4GzQcYgqEKrMXG+4GSaQ3UB6pF6TmtxQwLmLq6gA==",
      "dev": true,
      "license": "MIT",
      "bin": {
        "acorn": "bin/acorn"
      },
      "engines": {
        "node": ">=0.4.0"
      }
    },
    "node_modules/acorn-jsx": {
      "version": "5.3.2",
      "resolved": "https://registry.npmjs.org/acorn-jsx/-/acorn-jsx-5.3.2.tgz",
      "integrity": "sha512-rq9s+JNhf0IChjtDXxllJ7g41oZk5SlXtp0LHwyA5cejwn7vKmKp4pPri6YEePv2PU65sAsegbXtIinmDFDXgQ==",
      "dev": true,
      "license": "MIT",
      "peerDependencies": {
        "acorn": "^6.0.0 || ^7.0.0 || ^8.0.0"
      }
    },
    "node_modules/ajv": {
      "version": "6.15.1",
      "resolved": "https://registry.npmjs.org/ajv/-/ajv-6.15.1.tgz",
      "integrity": "sha512-mKs4JNcB+u0Oc33E0AWfBgLCy4SCWKhJHBgpwxem9SwAR4x7AOPWdz/3qhAOQdyNMDMgyE6TttQD7uacwzYj3w==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "fast-deep-equal": "^3.1.1",
        "fast-json-stable-stringify": "^2.0.0",
        "json-schema-traverse": "^0.4.1",
        "uri-js": "^4.2.2"
      },
      "funding": {
        "type": "github",
        "url": "https://github.com/sponsors/epoberezkin"
      }
    },
    "node_modules/ansi-regex": {
      "version": "5.0.1",
      "resolved": "https://registry.npmjs.org/ansi-regex/-/ansi-regex-5.0.1.tgz",
      "integrity": "sha512-quJQXlTSUGL2LH9SUXo8VwsY4soanhgo6LNSm84E1LBcE8s3O0wpdiRzyR9z/ZZJMlMWv37qOOb9pdJlMUEKFQ==",
      "license": "MIT",
      "engines": {
        "node": ">=8"
      }
    },
    "node_modules/ansi-styles": {
      "version": "4.3.0",
      "resolved": "https://registry.npmjs.org/ansi-styles/-/ansi-styles-4.3.0.tgz",
      "integrity": "sha512-zbB9rCJAT1rbjiVDb2hqKFHNYLxgtk8NURxZ3IZwD3F6NtxbXZQCnnSi1Lkx+IDohdPlFp222wVALIheZJQSEg==",
      "license": "MIT",
      "dependencies": {
        "color-convert": "^2.0.1"
      },
      "engines": {
        "node": ">=8"
      },
      "funding": {
        "url": "https://github.com/chalk/ansi-styles?sponsor=1"
      }
    },
    "node_modules/antlr4": {
      "version": "4.13.2",
      "resolved": "https://registry.npmjs.org/antlr4/-/antlr4-4.13.2.tgz",
      "integrity": "sha512-QiVbZhyy4xAZ17UPEuG3YTOt8ZaoeOR1CvEAqrEsDBsOqINslaB147i9xqljZqoyf5S+EUlGStaj+t22LT9MOg==",
      "dev": true,
      "license": "BSD-3-Clause",
      "engines": {
        "node": ">=16"
      }
    },
    "node_modules/argparse": {
      "version": "2.0.1",
      "resolved": "https://registry.npmjs.org/argparse/-/argparse-2.0.1.tgz",
      "integrity": "sha512-8+9WqebbFzpX9OR+Wa6O29asIogeRMzcGtAINdpMHHyAg10f05aSFVBbcEqGf/PXw1EjAZ+q2/bEBg3DvurK3Q==",
      "dev": true,
      "license": "Python-2.0"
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
    "node_modules/balanced-match": {
      "version": "4.0.4",
      "resolved": "https://registry.npmjs.org/balanced-match/-/balanced-match-4.0.4.tgz",
      "integrity": "sha512-BLrgEcRTwX2o6gGxGOCNyMvGSp35YofuYzw9h1IMTRmKqttAZZVU67bdb9Pr2vUHA8+j3i2tJfjO6C6+4myGTA==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": "18 || 20 || >=22"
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
    "node_modules/brace-expansion": {
      "version": "5.1.6",
      "resolved": "https://registry.npmjs.org/brace-expansion/-/brace-expansion-5.1.6.tgz",
      "integrity": "sha512-5lEFQ+l0ycwynRkc7f9Cny32Pe2tmBvE2G7qtlXR+bFo270j9N0v5pUDuJQDzbzFPwVjEEijs70FMeAnv4bsSw==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "balanced-match": "^4.0.2"
      },
      "engines": {
        "node": "20 || >=22"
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
    "node_modules/callsites": {
      "version": "3.1.0",
      "resolved": "https://registry.npmjs.org/callsites/-/callsites-3.1.0.tgz",
      "integrity": "sha512-P8BjAsXvZS+VIDUI11hHCQEv74YT67YUi5JJFNWIqL235sBmjX4+qx9Muvls5ivyNENctx46xQLQ3aTuE7ssaQ==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=6"
      }
    },
    "node_modules/chalk": {
      "version": "4.1.2",
      "resolved": "https://registry.npmjs.org/chalk/-/chalk-4.1.2.tgz",
      "integrity": "sha512-oKnbhFyRIXpUuez8iBMmyEa4nbj4IOQyuhc/wy9kY7/WVPcwIO9VA668Pu8RkO7+0G76SLROeyw9CpQ061i4mA==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "ansi-styles": "^4.1.0",
        "supports-color": "^7.1.0"
      },
      "engines": {
        "node": ">=10"
      },
      "funding": {
        "url": "https://github.com/chalk/chalk?sponsor=1"
      }
    },
    "node_modules/cliui": {
      "version": "8.0.1",
      "resolved": "https://registry.npmjs.org/cliui/-/cliui-8.0.1.tgz",
      "integrity": "sha512-BSeNnyus75C4//NQ9gQt1/csTXyo/8Sb+afLAkzAptFuMsod9HFokGNudZpi/oQV73hnVK+sR+5PVRMd+Dr7YQ==",
      "license": "ISC",
      "dependencies": {
        "string-width": "^4.2.0",
        "strip-ansi": "^6.0.1",
        "wrap-ansi": "^7.0.0"
      },
      "engines": {
        "node": ">=12"
      }
    },
    "node_modules/color-convert": {
      "version": "2.0.1",
      "resolved": "https://registry.npmjs.org/color-convert/-/color-convert-2.0.1.tgz",
      "integrity": "sha512-RRECPsj7iu/xb5oKYcsFHSppFNnsj/52OVTRKb4zP5onXwVF3zVmmToNcOfGC+CRDpfK/U584fMg38ZHCaElKQ==",
      "license": "MIT",
      "dependencies": {
        "color-name": "~1.1.4"
      },
      "engines": {
        "node": ">=7.0.0"
      }
    },
    "node_modules/color-name": {
      "version": "1.1.4",
      "resolved": "https://registry.npmjs.org/color-name/-/color-name-1.1.4.tgz",
      "integrity": "sha512-dOy+3AuW3a2wNbZHIuMZpTcgjGuLU/uBL/ubcZF9OXbDo8ff4O8yVp5Bf0efS8uEoYo5q4Fx7dY9OgQGXgAsQA==",
      "license": "MIT"
    },
    "node_modules/concat-map": {
      "version": "0.0.1",
      "resolved": "https://registry.npmjs.org/concat-map/-/concat-map-0.0.1.tgz",
      "integrity": "sha512-/Srv4dswyQNBfohGpz9o6Yb3Gz3SrUDqBH5rTuhGR7ahtlbYKnVxw2bCFMRljaA7EXHaXZ8wsHdodFvbkhKmqg==",
      "dev": true,
      "license": "MIT"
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
    "node_modules/cross-spawn": {
      "version": "7.1.2",
      "resolved": "https://registry.npmjs.org/cross-spawn/-/cross-spawn-7.1.2.tgz",
      "integrity": "sha512-8BPK2r+sKWC8sDinRwLwrFMq2lXTBBwzYYEB9LiCznfMurOi4FOvQflq3XOLGG+HPdMSVpe+k/s96+AtDEOgPg==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "path-key": "^3.1.0",
        "shebang-command": "^2.0.0",
        "which": "^2.0.1"
      },
      "engines": {
        "node": ">= 8"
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
    "node_modules/deep-is": {
      "version": "0.1.4",
      "resolved": "https://registry.npmjs.org/deep-is/-/deep-is-0.1.4.tgz",
      "integrity": "sha512-oIPzksmTg4/MriiaYGO+okXDT7ztn/w3Eptv/+gSIdMdKsJo0u4CfYNFJPy+4SKMuCqGw2wxnA+URMg3t8a/bQ==",
      "dev": true,
      "license": "MIT"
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
    "node_modules/emoji-regex": {
      "version": "8.0.0",
      "resolved": "https://registry.npmjs.org/emoji-regex/-/emoji-regex-8.0.0.tgz",
      "integrity": "sha512-MSjYzcWNOA0ewAHpz0MxpYFvwg6yjy1NG3xteoqz644VCo/RPgnr1/GGt+ic3iJTzQ8Eu3TdM14SawnVUmGE6A==",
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
    "node_modules/escalade": {
      "version": "3.2.0",
      "resolved": "https://registry.npmjs.org/escalade/-/escalade-3.2.0.tgz",
      "integrity": "sha512-WUj2qlxaQtO4g6Pq5c29GTcWGDyd8itL8zTlipgECz3JesAiiOKotd8JU6otB3PACgG6xkJUyVhboMS+bje/jA==",
      "license": "MIT",
      "engines": {
        "node": ">=6"
      }
    },
    "node_modules/escape-html": {
      "version": "1.0.3",
      "resolved": "https://registry.npmjs.org/escape-html/-/escape-html-1.0.3.tgz",
      "integrity": "sha512-NiSupZ4OeuGwr68lGIeym/ksIZMJodUGOSCZ/FSnTxcrekbvqrgdUxlJOMpijaKZVjAJrWrGs/6Jy8OMuyj9ow==",
      "license": "MIT"
    },
    "node_modules/escape-string-regexp": {
      "version": "4.0.0",
      "resolved": "https://registry.npmjs.org/escape-string-regexp/-/escape-string-regexp-4.0.0.tgz",
      "integrity": "sha512-TtpcNJ3XAzx3Gq8sWRzJaVajRs0uVxA2YAkdb1jm2YkPz4G6egUFAyA3n5vtEIZefPk5Wa4UXbKuS5fKkJWdgA==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=10"
      },
      "funding": {
        "url": "https://github.com/sponsors/sindresorhus"
      }
    },
    "node_modules/eslint": {
      "version": "9.39.4",
      "resolved": "https://registry.npmjs.org/eslint/-/eslint-9.39.4.tgz",
      "integrity": "sha512-XoMjdBOwe/esVgEvLmNsD3IRHkm7fbKIUGvrleloJXUZgDHig2IPWNniv+GwjyJXzuNqVjlr5+4yVUZjycJwfQ==",
      "deprecated": "This version is no longer supported. Please see https://eslint.org/version-support for other options.",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@eslint-community/eslint-utils": "^4.8.0",
        "@eslint-community/regexpp": "^4.12.1",
        "@eslint/config-array": "^0.21.2",
        "@eslint/config-helpers": "^0.4.2",
        "@eslint/core": "^0.17.0",
        "@eslint/eslintrc": "^3.3.5",
        "@eslint/js": "9.39.4",
        "@eslint/plugin-kit": "^0.4.1",
        "@humanfs/node": "^0.16.6",
        "@humanwhocodes/module-importer": "^1.0.1",
        "@humanwhocodes/retry": "^0.4.2",
        "@types/estree": "^1.0.6",
        "ajv": "^6.14.0",
        "chalk": "^4.0.0",
        "cross-spawn": "^7.0.6",
        "debug": "^4.3.2",
        "escape-string-regexp": "^4.0.0",
        "eslint-scope": "^8.4.0",
        "eslint-visitor-keys": "^4.2.1",
        "espree": "^10.4.0",
        "esquery": "^1.5.0",
        "esutils": "^2.0.2",
        "fast-deep-equal": "^3.1.3",
        "file-entry-cache": "^8.0.0",
        "find-up": "^5.0.0",
        "glob-parent": "^6.0.2",
        "ignore": "^5.2.0",
        "imurmurhash": "^0.1.4",
        "is-glob": "^4.0.0",
        "json-stable-stringify-without-jsonify": "^1.0.1",
        "lodash.merge": "^4.6.2",
        "minimatch": "^3.1.5",
        "natural-compare": "^1.4.0",
        "optionator": "^0.9.3"
      },
      "bin": {
        "eslint": "bin/eslint.js"
      },
      "engines": {
        "node": "^18.18.0 || ^20.9.0 || >=21.1.0"
      },
      "funding": {
        "url": "https://eslint.org/donate"
      },
      "peerDependencies": {
        "jiti": "*"
      },
      "peerDependenciesMeta": {
        "jiti": {
          "optional": true
        }
      }
    },
    "node_modules/eslint-scope": {
      "version": "8.4.0",
      "resolved": "https://registry.npmjs.org/eslint-scope/-/eslint-scope-8.4.0.tgz",
      "integrity": "sha512-sNXOfKCn74rt8RICKMvJS7XKV/Xk9kA7DyJr8mJik3S7Cwgy3qlkkmyS2uQB3jiJg6VNdZd/pDBJu0nvG2NlTg==",
      "dev": true,
      "license": "BSD-2-Clause",
      "dependencies": {
        "esrecurse": "^4.3.0",
        "estraverse": "^5.2.0"
      },
      "engines": {
        "node": "^18.18.0 || ^20.9.0 || >=21.1.0"
      },
      "funding": {
        "url": "https://opencollective.com/eslint"
      }
    },
    "node_modules/eslint-visitor-keys": {
      "version": "3.4.3",
      "resolved": "https://registry.npmjs.org/eslint-visitor-keys/-/eslint-visitor-keys-3.4.3.tgz",
      "integrity": "sha512-wpc+LXeiyiisxPlEkUzU6svyS1frIO3Mgxj1fdy7Pm8Ygzguax2N3Fa/D/ag1WqbOprdI+uY6wMUl8/a2G+iag==",
      "dev": true,
      "license": "Apache-2.0",
      "engines": {
        "node": "^12.22.0 || ^14.17.0 || >=16.0.0"
      },
      "funding": {
        "url": "https://opencollective.com/eslint"
      }
    },
    "node_modules/eslint/node_modules/balanced-match": {
      "version": "1.0.2",
      "resolved": "https://registry.npmjs.org/balanced-match/-/balanced-match-1.0.2.tgz",
      "integrity": "sha512-3oSeUO0TMV67hN1AmbXsK4yaqU7tjiHlbxRDZOpH0KW9+CeX4bRAaX0Anxt0tx2MrpRpWwQaPwIlISEJhYU5Pw==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/eslint/node_modules/brace-expansion": {
      "version": "1.1.22",
      "resolved": "https://registry.npmjs.org/brace-expansion/-/brace-expansion-1.1.22.tgz",
      "integrity": "sha512-CKLDTuSsN0+r1ThM0WkzzBI7dnPI6xEGfa/JnVYIK9JNBA1N1NyPwXVHor//NKD/y3sDxp764sZdLhFK7pH8XQ==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "balanced-match": "^1.0.0",
        "concat-map": "0.0.1"
      }
    },
    "node_modules/eslint/node_modules/eslint-visitor-keys": {
      "version": "4.2.1",
      "resolved": "https://registry.npmjs.org/eslint-visitor-keys/-/eslint-visitor-keys-4.2.1.tgz",
      "integrity": "sha512-Uhdk5sfqcee/9H/rCOJikYz67o0a2Tw2hGRPOG2Y1R2dg7brRe1uG0yaNQDHu+TO/uQPF/5eCapvYSmHUjt7JQ==",
      "dev": true,
      "license": "Apache-2.0",
      "engines": {
        "node": "^18.18.0 || ^20.9.0 || >=21.1.0"
      },
      "funding": {
        "url": "https://opencollective.com/eslint"
      }
    },
    "node_modules/eslint/node_modules/minimatch": {
      "version": "3.1.5",
      "resolved": "https://registry.npmjs.org/minimatch/-/minimatch-3.1.5.tgz",
      "integrity": "sha512-VgjWUsnnT6n+NUk6eZq77zeFdpW2LWDzP6zFGrCbHXiYNul5Dzqk2HHQ5uFH2DNW5Xbp8+jVzaeNt94ssEEl4w==",
      "dev": true,
      "license": "ISC",
      "dependencies": {
        "brace-expansion": "^1.1.7"
      },
      "engines": {
        "node": "*"
      }
    },
    "node_modules/espree": {
      "version": "10.4.0",
      "resolved": "https://registry.npmjs.org/espree/-/espree-10.4.0.tgz",
      "integrity": "sha512-j6PAQ2uUr79PZhBjP5C5fhl8e39FmRnOjsD5lGnWrFU8i2G776tBK7+nP8KuQUTTyAZUwfQqXAgrVH5MbH9CYQ==",
      "dev": true,
      "license": "BSD-2-Clause",
      "dependencies": {
        "acorn": "^8.15.0",
        "acorn-jsx": "^5.3.2",
        "eslint-visitor-keys": "^4.2.1"
      },
      "engines": {
        "node": "^18.18.0 || ^20.9.0 || >=21.1.0"
      },
      "funding": {
        "url": "https://opencollective.com/eslint"
      }
    },
    "node_modules/espree/node_modules/eslint-visitor-keys": {
      "version": "4.2.1",
      "resolved": "https://registry.npmjs.org/eslint-visitor-keys/-/eslint-visitor-keys-4.2.1.tgz",
      "integrity": "sha512-Uhdk5sfqcee/9H/rCOJikYz67o0a2Tw2hGRPOG2Y1R2dg7brRe1uG0yaNQDHu+TO/uQPF/5eCapvYSmHUjt7JQ==",
      "dev": true,
      "license": "Apache-2.0",
      "engines": {
        "node": "^18.18.0 || ^20.9.0 || >=21.1.0"
      },
      "funding": {
        "url": "https://opencollective.com/eslint"
      }
    },
    "node_modules/esquery": {
      "version": "1.7.0",
      "resolved": "https://registry.npmjs.org/esquery/-/esquery-1.7.0.tgz",
      "integrity": "sha512-Ap6G0WQwcU/LHsvLwON1fAQX9Zp0A2Y6Y/cJBl9r/JbW90Zyg4/zbG6zzKa2OTALELarYHmKu0GhpM5EO+7T0g==",
      "dev": true,
      "license": "BSD-3-Clause",
      "dependencies": {
        "estraverse": "^5.1.0"
      },
      "engines": {
        "node": ">=0.10"
      }
    },
    "node_modules/esrecurse": {
      "version": "4.3.0",
      "resolved": "https://registry.npmjs.org/esrecurse/-/esrecurse-4.3.0.tgz",
      "integrity": "sha512-KmfKL3b6G+RXvP8N1vr3Tq1kL/oCFgn2NYXEtqP8/L3pKapUA4G8cFVaoF3SU323CD4XypR/ffioHmkti6/Tag==",
      "dev": true,
      "license": "BSD-2-Clause",
      "dependencies": {
        "estraverse": "^5.2.0"
      },
      "engines": {
        "node": ">=4.0"
      }
    },
    "node_modules/estraverse": {
      "version": "5.3.0",
      "resolved": "https://registry.npmjs.org/estraverse/-/estraverse-5.3.0.tgz",
      "integrity": "sha512-MMdARuVEQziNTeJD8DgMqmhwR11BRQ/cBP+pLtYdSTnf3MIO8fFeiINEbX36ZdNlfU/7A9f3gUw49B3oQsvwBA==",
      "dev": true,
      "license": "BSD-2-Clause",
      "engines": {
        "node": ">=4.0"
      }
    },
    "node_modules/esutils": {
      "version": "2.0.3",
      "resolved": "https://registry.npmjs.org/esutils/-/esutils-2.0.3.tgz",
      "integrity": "sha512-kVscqXk4OCp68SZ0dkgEKVi6/8ij300KBWTJq32P/dYeWTSwK41WyTxalN1eRmA5Z9UU/LX9D7FWSmV9SAYx6g==",
      "dev": true,
      "license": "BSD-2-Clause",
      "engines": {
        "node": ">=0.10.0"
      }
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
    "node_modules/fast-deep-equal": {
      "version": "3.1.5",
      "resolved": "https://registry.npmjs.org/fast-deep-equal/-/fast-deep-equal-3.1.5.tgz",
      "integrity": "sha512-FtbypQDYF6ec2oKHa0VSv9i/6OLyorn5YhL0q72e4VVu8Inec6UaCbRBhvEVluXXr6JO3Y/612ajh9VnS1N2wQ==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/fast-json-stable-stringify": {
      "version": "2.1.0",
      "resolved": "https://registry.npmjs.org/fast-json-stable-stringify/-/fast-json-stable-stringify-2.1.0.tgz",
      "integrity": "sha512-lhd/wF+Lk98HZoTCtlVraHtfh5XYijIjalXck7saUtuanSDyLMxnHhSXEDJqHxD7msR8D0uCmqlkwjCV8xvwHw==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/fast-levenshtein": {
      "version": "2.0.6",
      "resolved": "https://registry.npmjs.org/fast-levenshtein/-/fast-levenshtein-2.0.6.tgz",
      "integrity": "sha512-DCXu6Ifhqcks7TZKY3Hxp3y6qphY5SJZmrWMDrKcERSOXWQdMhU9Ig/PYrzyw/ul9jOIyh0N4M0tbC5hodg8dw==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/faye-websocket": {
      "version": "0.11.4",
      "resolved": "https://registry.npmjs.org/faye-websocket/-/faye-websocket-0.11.4.tgz",
      "integrity": "sha512-CzbClwlXAuiRQAlUyfqPgvPoNKTckTPGfwZV4ZdAhVcP2lh9KUxJg2b5GkE7XbjKQ3YJnQ9z6D9ntLAlB+tP8g==",
      "license": "Apache-2.0",
      "dependencies": {
        "websocket-driver": ">=0.5.1"
      },
      "engines": {
        "node": ">=0.8.0"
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
    "node_modules/fflate": {
      "version": "0.8.4",
      "resolved": "https://registry.npmjs.org/fflate/-/fflate-0.8.4.tgz",
      "integrity": "sha512-31zLjOeUJqsPvFbeH42HtJbWsD1yuoqmx8qkBr34rC7FbWbN8R8wdFydoXLcT2zM+LjOdXZxUQ6e7lcub5vuoQ==",
      "license": "MIT"
    },
    "node_modules/file-entry-cache": {
      "version": "8.0.0",
      "resolved": "https://registry.npmjs.org/file-entry-cache/-/file-entry-cache-8.0.0.tgz",
      "integrity": "sha512-XXTUwCvisa5oacNGRP9SfNtYBNAMi+RPwBFmblZEF7N7swHYQS6/Zfk7SRwx4D5j3CH211YNRco1DEMNVfZCnQ==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "flat-cache": "^4.0.0"
      },
      "engines": {
        "node": ">=16.0.0"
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
    "node_modules/find-up": {
      "version": "5.0.0",
      "resolved": "https://registry.npmjs.org/find-up/-/find-up-5.0.0.tgz",
      "integrity": "sha512-78/PXT1wlLLDgTzDs7sjq9hzz0vXD+zn+7wypEe4fXQxCmdmqfGsEPQxmiCSQI3ajFV91bVSsvNtrJRiW6nGng==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "locate-path": "^6.0.0",
        "path-exists": "^4.0.0"
      },
      "engines": {
        "node": ">=10"
      },
      "funding": {
        "url": "https://github.com/sponsors/sindresorhus"
      }
    },
    "node_modules/firebase": {
      "version": "12.19.0",
      "resolved": "https://registry.npmjs.org/firebase/-/firebase-12.19.0.tgz",
      "integrity": "sha512-kwXCLcI0ly2lkwygkbuRx6SsX3DSO96355YrWh9SWZ5ncsxK/y5cirn3sY6nZVSiBVE++2nL6Hchzu1EB8uohQ==",
      "license": "Apache-2.0",
      "dependencies": {
        "@firebase/ai": "2.16.0",
        "@firebase/analytics": "0.10.25",
        "@firebase/analytics-compat": "0.2.31",
        "@firebase/app": "0.16.2",
        "@firebase/app-check": "0.13.1",
        "@firebase/app-check-compat": "0.4.7",
        "@firebase/app-compat": "0.5.18",
        "@firebase/app-types": "0.9.6",
        "@firebase/auth": "1.13.6",
        "@firebase/auth-compat": "0.6.11",
        "@firebase/data-connect": "0.7.4",
        "@firebase/database": "1.1.5",
        "@firebase/database-compat": "2.1.7",
        "@firebase/firestore": "4.17.2",
        "@firebase/firestore-compat": "0.4.14",
        "@firebase/functions": "0.14.0",
        "@firebase/functions-compat": "0.5.0",
        "@firebase/installations": "0.6.24",
        "@firebase/installations-compat": "0.2.24",
        "@firebase/messaging": "0.13.3",
        "@firebase/messaging-compat": "0.2.30",
        "@firebase/performance": "0.7.14",
        "@firebase/performance-compat": "0.2.27",
        "@firebase/remote-config": "0.9.2",
        "@firebase/remote-config-compat": "0.2.29",
        "@firebase/storage": "0.14.5",
        "@firebase/storage-compat": "0.4.5",
        "@firebase/util": "1.15.3"
      }
    },
    "node_modules/firebase/node_modules/@firebase/auth": {
      "version": "1.13.6",
      "resolved": "https://registry.npmjs.org/@firebase/auth/-/auth-1.13.6.tgz",
      "integrity": "sha512-MKRLvF72HJ/irNn2fJR0Gv5FOZNtqv1IBeJHRwK8l8pZ/wi9vuUw8ecyCMvQDDNxfS6uW0MWACL5KC4Y8Pp+fA==",
      "license": "Apache-2.0",
      "dependencies": {
        "@firebase/component": "0.7.5",
        "@firebase/logger": "0.5.2",
        "@firebase/util": "1.15.3",
        "tslib": "^2.1.0"
      },
      "engines": {
        "node": ">=20.0.0"
      },
      "peerDependencies": {
        "@firebase/app": "0.x",
        "@react-native-async-storage/async-storage": "^2.2.0 || ^3.0.0"
      },
      "peerDependenciesMeta": {
        "@react-native-async-storage/async-storage": {
          "optional": true
        }
      }
    },
    "node_modules/flat-cache": {
      "version": "4.0.1",
      "resolved": "https://registry.npmjs.org/flat-cache/-/flat-cache-4.0.1.tgz",
      "integrity": "sha512-f7ccFPK3SXFHpx15UIGyRJ/FJQctuKZ0zVuN3frBo4HnK3cay9VEW0R6yPYFHC0AgqhukPzKjq22t5DmAyqGyw==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "flatted": "^3.2.9",
        "keyv": "^4.5.4"
      },
      "engines": {
        "node": ">=16"
      }
    },
    "node_modules/flatted": {
      "version": "3.6.1",
      "resolved": "https://registry.npmjs.org/flatted/-/flatted-3.6.1.tgz",
      "integrity": "sha512-y+dSAAo8rcx1/R6Z3XbZkNN2bou7nx+EhemVqSpklBZdLCxJbtCG4WnuGXrDanpFht8umbN0+4BLlf8wtDoLhg==",
      "dev": true,
      "license": "ISC"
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
    "node_modules/get-caller-file": {
      "version": "2.0.5",
      "resolved": "https://registry.npmjs.org/get-caller-file/-/get-caller-file-2.0.5.tgz",
      "integrity": "sha512-DyFP3BM/3YHTQOCUL/w0OZHR0lpKeGrxotcHWcqNEdnltqFwXVfhEBQ94eIo34AfQpo0rGki4cyIiftY06h2Fg==",
      "license": "ISC",
      "engines": {
        "node": "6.* || 8.* || >= 10.*"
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
    "node_modules/glob-parent": {
      "version": "6.0.2",
      "resolved": "https://registry.npmjs.org/glob-parent/-/glob-parent-6.0.2.tgz",
      "integrity": "sha512-XxwI8EOhVQgWp6iDL+3b0r86f4d6AX6zSU55HfB4ydCEuXLXc5FcYeOu+nnGftS4TEju/11rt4KJPTMgbfmv4A==",
      "dev": true,
      "license": "ISC",
      "dependencies": {
        "is-glob": "^4.0.3"
      },
      "engines": {
        "node": ">=10.13.0"
      }
    },
    "node_modules/globals": {
      "version": "14.0.0",
      "resolved": "https://registry.npmjs.org/globals/-/globals-14.0.0.tgz",
      "integrity": "sha512-oahGvuMGQlPw/ivIYBjVSrWAfWLBeku5tpPE2fOPLi+WHffIWbuh2tCjhyQhTBPMf5E9jDEH4FOmTYgYwbKwtQ==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=18"
      },
      "funding": {
        "url": "https://github.com/sponsors/sindresorhus"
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
    "node_modules/has-flag": {
      "version": "4.0.0",
      "resolved": "https://registry.npmjs.org/has-flag/-/has-flag-4.0.0.tgz",
      "integrity": "sha512-EykJT/Q1KjTWctppgIAgfSO0tKVuZUjhgMr17kqTumMl6Afv3EISleU7qZUzoXDFTAHTDC4NOoG/ZxU3EvlMPQ==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=8"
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
    "node_modules/http-parser-js": {
      "version": "0.5.10",
      "resolved": "https://registry.npmjs.org/http-parser-js/-/http-parser-js-0.5.10.tgz",
      "integrity": "sha512-Pysuw9XpUq5dVc/2SMHpuTY01RFl8fttgcyunjL7eEMhGM3cI4eOmiCycJDVCo/7O7ClfQD3SaI6ftDzqOXYMA==",
      "license": "MIT"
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
    "node_modules/idb": {
      "version": "7.1.1",
      "resolved": "https://registry.npmjs.org/idb/-/idb-7.1.1.tgz",
      "integrity": "sha512-gchesWBzyvGHRO9W8tzUWFDycow5gwjvFKfyV9FF32Y7F50yZMp7mP+T2mJIWFx49zicqyC4uefHM17o6xKIVQ==",
      "license": "ISC"
    },
    "node_modules/ignore": {
      "version": "5.3.2",
      "resolved": "https://registry.npmjs.org/ignore/-/ignore-5.3.2.tgz",
      "integrity": "sha512-hsBTNUqQTDwkWtcdYI2i06Y/nUBEsNEDJKjWdigLvegy8kDuJAS8uRlpkkcQpyEXL0Z/pjDy5HBmMjRCJ2gq+g==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">= 4"
      }
    },
    "node_modules/import-fresh": {
      "version": "3.3.1",
      "resolved": "https://registry.npmjs.org/import-fresh/-/import-fresh-3.3.1.tgz",
      "integrity": "sha512-TR3KfrTZTYLPB6jUjfx6MF9WcWrHL9su5TObK4ZkYgBdWKPOFoSoQIdEuTuR82pmtxH2spWG9h6etwfr1pLBqQ==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "parent-module": "^1.0.0",
        "resolve-from": "^4.0.0"
      },
      "engines": {
        "node": ">=6"
      },
      "funding": {
        "url": "https://github.com/sponsors/sindresorhus"
      }
    },
    "node_modules/imurmurhash": {
      "version": "0.1.4",
      "resolved": "https://registry.npmjs.org/imurmurhash/-/imurmurhash-0.1.4.tgz",
      "integrity": "sha512-JmXMZ6wuvDmLiHEml9ykzqO6lwFbof0GG4IkcGaENdCRDDmMVnny7s5HsIgHCbaq0w2MyPhDqkhTUgS2LU2PHA==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=0.8.19"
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
    "node_modules/is-extglob": {
      "version": "2.1.1",
      "resolved": "https://registry.npmjs.org/is-extglob/-/is-extglob-2.1.1.tgz",
      "integrity": "sha512-SbKbANkN603Vi4jEZv49LeVJMn4yGwsbzZworEoyEiutsN3nJYdbO36zfhGJ6QEDpOZIFkDtnq5JRxmvl3jsoQ==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=0.10.0"
      }
    },
    "node_modules/is-fullwidth-code-point": {
      "version": "3.0.0",
      "resolved": "https://registry.npmjs.org/is-fullwidth-code-point/-/is-fullwidth-code-point-3.0.0.tgz",
      "integrity": "sha512-zymm5+u+sCsSWyD9qNaejV3DFvhCKclKdizYaJUuHA83RLjb7nSuGnddCHGv0hk+KY7BMAlsWeK4Ueg6EV6XQg==",
      "license": "MIT",
      "engines": {
        "node": ">=8"
      }
    },
    "node_modules/is-glob": {
      "version": "4.0.3",
      "resolved": "https://registry.npmjs.org/is-glob/-/is-glob-4.0.3.tgz",
      "integrity": "sha512-xelSayHH36ZgE7ZWhli7pW34hNbNl8Ojv5KVmkJD4hBdD3th8Tfk9vYasLM+mXWOZhFkgZfxhLSnrwRr4elSSg==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "is-extglob": "^2.1.1"
      },
      "engines": {
        "node": ">=0.10.0"
      }
    },
    "node_modules/is-promise": {
      "version": "4.0.0",
      "resolved": "https://registry.npmjs.org/is-promise/-/is-promise-4.0.0.tgz",
      "integrity": "sha512-hvpoI6korhJMnej285dSg6nu1+e6uxs7zG3BYAm5byqDsgJNWwxzM6z6iZiAgQR4TJ30JmBTOwqZUw3WlyH3AQ==",
      "license": "MIT"
    },
    "node_modules/isexe": {
      "version": "2.0.0",
      "resolved": "https://registry.npmjs.org/isexe/-/isexe-2.0.0.tgz",
      "integrity": "sha512-RHxMLp9lnKHGHRng9QFhRCMbYAcVpn69smSGcq3f36xjgVVWThj4qqLbTLlq7Ssj8B+fIQ1EuCEGI2lKsyQeIw==",
      "dev": true,
      "license": "ISC"
    },
    "node_modules/js-tokens": {
      "version": "4.0.0",
      "resolved": "https://registry.npmjs.org/js-tokens/-/js-tokens-4.0.0.tgz",
      "integrity": "sha512-RdJUflcE3cUzKiMqQgsCu06FPu9UdIJO0beYbPhHN4k6apgJtifcoCtT9bcxOpYBtpD2kCM6Sbzg4CausW/PKQ==",
      "license": "MIT"
    },
    "node_modules/js-yaml": {
      "version": "4.3.3",
      "resolved": "https://registry.npmjs.org/js-yaml/-/js-yaml-4.3.3.tgz",
      "integrity": "sha512-Ba8qCsNXxvfnGJyExbqwstn5IFwq8XC2HkzWmJasttDy0B+wDPhZ6CfwcSpSUcgjChic8VBPQG0yumFhofT0rQ==",
      "dev": true,
      "funding": [
        {
          "type": "github",
          "url": "https://github.com/sponsors/puzrin"
        },
        {
          "type": "github",
          "url": "https://github.com/sponsors/nodeca"
        }
      ],
      "license": "MIT",
      "dependencies": {
        "argparse": "^2.0.1"
      },
      "bin": {
        "js-yaml": "bin/js-yaml.js"
      }
    },
    "node_modules/json-buffer": {
      "version": "3.0.1",
      "resolved": "https://registry.npmjs.org/json-buffer/-/json-buffer-3.0.1.tgz",
      "integrity": "sha512-4bV5BfR2mqfQTJm+V5tPPdf+ZpuhiIvTuAB5g8kcrXOZpTT/QwwVRWBywX1ozr6lEuPdbHxwaJlm9G6mI2sfSQ==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/json-schema-traverse": {
      "version": "0.4.1",
      "resolved": "https://registry.npmjs.org/json-schema-traverse/-/json-schema-traverse-0.4.1.tgz",
      "integrity": "sha512-xbbCH5dCYU5T8LcEhhuh7HJ88HXuW3qsI3Y0zOZFKfZEHcpWiHU/Jxzk629Brsab/mMiHQti9wMP+845RPe3Vg==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/json-stable-stringify-without-jsonify": {
      "version": "1.0.1",
      "resolved": "https://registry.npmjs.org/json-stable-stringify-without-jsonify/-/json-stable-stringify-without-jsonify-1.0.1.tgz",
      "integrity": "sha512-Bdboy+l7tA3OGW6FjyFHWkP5LuByj1Tk33Ljyq0axyzdk9//JSi2u3fP1QSmd1KNwq6VOKYGlAu87CisVir6Pw==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/keyv": {
      "version": "4.5.4",
      "resolved": "https://registry.npmjs.org/keyv/-/keyv-4.5.4.tgz",
      "integrity": "sha512-oxVHkHR/EJf2CNXnWxRLW6mg7JyCCUcG0DtEGmL2ctUo1PNTin1PUil+r/+4r5MpVgC/fn1kjsx7mjSujKqIpw==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "json-buffer": "3.0.1"
      }
    },
    "node_modules/levn": {
      "version": "0.4.1",
      "resolved": "https://registry.npmjs.org/levn/-/levn-0.4.1.tgz",
      "integrity": "sha512-+bT2uH4E5LGE7h/n3evcS/sQlJXCpIp6ym8OWJ5eV6+67Dsql/LaaT7qJBAt2rzfoa/5QBGBhxDix1dMt2kQKQ==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "prelude-ls": "^1.2.1",
        "type-check": "~0.4.0"
      },
      "engines": {
        "node": ">= 0.8.0"
      }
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
    "node_modules/locate-path": {
      "version": "6.0.0",
      "resolved": "https://registry.npmjs.org/locate-path/-/locate-path-6.0.0.tgz",
      "integrity": "sha512-iPZK6eYjbxRu3uB4/WZ3EsEIMJFMqAoopl3R+zuq0UjcAm/MO6KCweDgPfP3elTztoKP3KtnVHxTn2NHBSDVUw==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "p-locate": "^5.0.0"
      },
      "engines": {
        "node": ">=10"
      },
      "funding": {
        "url": "https://github.com/sponsors/sindresorhus"
      }
    },
    "node_modules/lodash.camelcase": {
      "version": "4.3.0",
      "resolved": "https://registry.npmjs.org/lodash.camelcase/-/lodash.camelcase-4.3.0.tgz",
      "integrity": "sha512-TwuEnCnxbc3rAvhf/LbG7tJUDzhqXyFnv3dtzLOPgCG/hODL7WFnsbwktkD7yUV0RrreP/l1PALq/YSg6VvjlA==",
      "license": "MIT"
    },
    "node_modules/lodash.merge": {
      "version": "4.6.2",
      "resolved": "https://registry.npmjs.org/lodash.merge/-/lodash.merge-4.6.2.tgz",
      "integrity": "sha512-0KpjqXRVvrYyCsX1swR/XTK0va6VQkQM6MNo7PqW77ByjAhoARA8EfrP1N4+KlKj8YS0ZUCtRT/YUuhyYDujIQ==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/long": {
      "version": "5.3.2",
      "resolved": "https://registry.npmjs.org/long/-/long-5.3.2.tgz",
      "integrity": "sha512-mNAgZ1GmyNhD7AuqnTG3/VQ26o760+ZYBPKjPvugO8+nLbYfX6TVpJPseBvopbdY+qpZ/lKUnmEc1LeZYS3QAA==",
      "license": "Apache-2.0"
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
    "node_modules/minimatch": {
      "version": "11.0.31",
      "resolved": "https://registry.npmjs.org/minimatch/-/minimatch-11.0.31.tgz",
      "integrity": "sha512-0VVQGntbs5RFfnaw6ANgBB/l2Vxwxah4TK+yhXnTkpSpnQiBksd+msHqiZj3qhn3iTwZpFWTXZPfnOQCMTtcfA==",
      "dev": true,
      "license": "BlueOak-1.0.0",
      "dependencies": {
        "@isaacs/nonrecursive-glob-match": "^1.1.14",
        "brace-expansion": "^5.1.6"
      },
      "engines": {
        "node": "20 || >=22"
      },
      "funding": {
        "url": "https://github.com/sponsors/isaacs"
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
    "node_modules/natural-compare": {
      "version": "1.4.0",
      "resolved": "https://registry.npmjs.org/natural-compare/-/natural-compare-1.4.0.tgz",
      "integrity": "sha512-OWND8ei3VtNC9h7V60qff3SVobHr996CTwgxubgyQYEpg290h9J0buyECNNJexkFm5sOajh5G116RYA1c8ZMSw==",
      "dev": true,
      "license": "MIT"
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
    "node_modules/optionator": {
      "version": "0.9.4",
      "resolved": "https://registry.npmjs.org/optionator/-/optionator-0.9.4.tgz",
      "integrity": "sha512-6IpQ7mKUxRcZNLIObR0hz7lxsapSSIYNZJwXPGeF0mTVqGKFIXj1DQcMoT22S3ROcLyY/rz0PWaWZ9ayWmad9g==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "deep-is": "^0.1.3",
        "fast-levenshtein": "^2.0.6",
        "levn": "^0.4.1",
        "prelude-ls": "^1.2.1",
        "type-check": "^0.4.0",
        "word-wrap": "^1.2.5"
      },
      "engines": {
        "node": ">= 0.8.0"
      }
    },
    "node_modules/p-limit": {
      "version": "3.1.0",
      "resolved": "https://registry.npmjs.org/p-limit/-/p-limit-3.1.0.tgz",
      "integrity": "sha512-TYOanM3wGwNGsZN2cVTYPArw454xnXj5qmWF1bEoAc4+cU/ol7GVh7odevjp1FNHduHc3KZMcFduxU5Xc6uJRQ==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "yocto-queue": "^0.1.0"
      },
      "engines": {
        "node": ">=10"
      },
      "funding": {
        "url": "https://github.com/sponsors/sindresorhus"
      }
    },
    "node_modules/p-locate": {
      "version": "5.0.0",
      "resolved": "https://registry.npmjs.org/p-locate/-/p-locate-5.0.0.tgz",
      "integrity": "sha512-LaNjtRWUBY++zB5nE/NwcaoMylSPk+S+ZHNB1TzdbMJMny6dynpAGt7X/tl/QYq3TIeE6nxHppbo2LGymrG5Pw==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "p-limit": "^3.0.2"
      },
      "engines": {
        "node": ">=10"
      },
      "funding": {
        "url": "https://github.com/sponsors/sindresorhus"
      }
    },
    "node_modules/parent-module": {
      "version": "1.0.1",
      "resolved": "https://registry.npmjs.org/parent-module/-/parent-module-1.0.1.tgz",
      "integrity": "sha512-GQ2EWRpQV8/o+Aw8YqtfZZPfNRWZYkbidE9k5rpl/hC3vtHHBfGm2Ifi6qWV+coDGkrUKZAxE3Lot5kcsRlh+g==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "callsites": "^3.0.0"
      },
      "engines": {
        "node": ">=6"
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
    "node_modules/path-exists": {
      "version": "4.0.0",
      "resolved": "https://registry.npmjs.org/path-exists/-/path-exists-4.0.0.tgz",
      "integrity": "sha512-ak9Qy5Q7jYb2Wwcey5Fpvg2KoAc/ZIhLSLOSBmRmygPsGwkVVt0fZa0qrtMz+m6tJTAHfZQ8FnmB4MG4LWy7/w==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=8"
      }
    },
    "node_modules/path-key": {
      "version": "3.1.1",
      "resolved": "https://registry.npmjs.org/path-key/-/path-key-3.1.1.tgz",
      "integrity": "sha512-ojmeN0qd+y0jszEtoY48r0Peq5dwMEkIlCOu6Q5f41lfkswXuKtYrhgoTpLnyIcHm24Uhqx+5Tqm2InSwLhE6Q==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=8"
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
    "node_modules/prelude-ls": {
      "version": "1.2.1",
      "resolved": "https://registry.npmjs.org/prelude-ls/-/prelude-ls-1.2.1.tgz",
      "integrity": "sha512-vkcDPrRZo1QZLbn5RLGPpg/WmIQ65qoWWhcGKf/b5eplkkarX0m9z8ppCat4mlOqUsWpyNuYgO3VRyrYHSzX5g==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">= 0.8.0"
      }
    },
    "node_modules/protobufjs": {
      "version": "7.6.6",
      "resolved": "https://registry.npmjs.org/protobufjs/-/protobufjs-7.6.6.tgz",
      "integrity": "sha512-dYDWdjSl5RNb7SgPxGQcRU+GtvP7s2fpkrY0r432PcOIaZ0/rBcxEZnQN67iJhFuQiVw754JDoPruPCNdGsbjg==",
      "hasInstallScript": true,
      "license": "BSD-3-Clause",
      "dependencies": {
        "@protobufjs/aspromise": "^1.1.2",
        "@protobufjs/base64": "^1.1.2",
        "@protobufjs/codegen": "^2.0.5",
        "@protobufjs/eventemitter": "^1.1.1",
        "@protobufjs/fetch": "^1.1.1",
        "@protobufjs/float": "^1.0.2",
        "@protobufjs/path": "^1.1.2",
        "@protobufjs/pool": "^1.1.0",
        "@protobufjs/utf8": "^1.1.1",
        "@types/node": ">=13.7.0",
        "long": "^5.3.2"
      },
      "engines": {
        "node": ">=12.0.0"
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
    "node_modules/punycode": {
      "version": "2.3.1",
      "resolved": "https://registry.npmjs.org/punycode/-/punycode-2.3.1.tgz",
      "integrity": "sha512-vYt7UD1U9Wg6138shLtLOvdAu+8DsC/ilFtEVHcH+wydcSpNE20AfSOduf6MkRFahL5FY7X1oU7nKVZFtfq8Fg==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=6"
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
    "node_modules/re2js": {
      "version": "2.13.1",
      "resolved": "https://registry.npmjs.org/re2js/-/re2js-2.13.1.tgz",
      "integrity": "sha512-fNHfWn57KsnPeIoILk3krO9vp+ss+F4m75yrX6YjvnFfaDGFmwge3Sup78oFDNZxAL/w7BDdKuEQavwm/A3VwQ==",
      "license": "MIT",
      "engines": {
        "node": ">=20.0.0"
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
    "node_modules/require-directory": {
      "version": "2.1.1",
      "resolved": "https://registry.npmjs.org/require-directory/-/require-directory-2.1.1.tgz",
      "integrity": "sha512-fGxEI7+wsG9xrvdjsrlmL22OMTTiHRwAMroiEeMgq8gzoLC/PQr7RsRDSTLUg/bZAZtF+TVIkHc6/4RIKrui+Q==",
      "license": "MIT",
      "engines": {
        "node": ">=0.10.0"
      }
    },
    "node_modules/resolve-from": {
      "version": "4.0.0",
      "resolved": "https://registry.npmjs.org/resolve-from/-/resolve-from-4.0.0.tgz",
      "integrity": "sha512-pb/MYmXstAkysRFx8piNI1tGFNQIFA3vkE3Gq4EuA1dF6gHp/+vgZqsCGJapvy8N3Q+4o7FwvquPJcnZ7RYy4g==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=4"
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
    "node_modules/safe-buffer": {
      "version": "5.2.1",
      "resolved": "https://registry.npmjs.org/safe-buffer/-/safe-buffer-5.2.1.tgz",
      "integrity": "sha512-rp3So07KcdmmKbGvgaNxQSJr7bGVSVk5S9Eq1F+ppbRo70+YeaDxkw5Dd8NPN+GD6bjnYm2VuPuCXmpuYvmCXQ==",
      "funding": [
        {
          "type": "github",
          "url": "https://github.com/sponsors/feross"
        },
        {
          "type": "patreon",
          "url": "https://www.patreon.com/feross"
        },
        {
          "type": "consulting",
          "url": "https://feross.org/support"
        }
      ],
      "license": "MIT"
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
    "node_modules/semver": {
      "version": "7.8.6",
      "resolved": "https://registry.npmjs.org/semver/-/semver-7.8.6.tgz",
      "integrity": "sha512-9lpSSU4Mly3mrtruwLs1eLK6+gzbzqeBFwRNjIjE+9LuDpWdYctrQlQ3ej1Ilgi7gknpsTRnPoLP8DpCHqHIJw==",
      "dev": true,
      "license": "ISC",
      "bin": {
        "semver": "bin/semver.js"
      },
      "engines": {
        "node": ">=10"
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
    "node_modules/shebang-command": {
      "version": "2.0.0",
      "resolved": "https://registry.npmjs.org/shebang-command/-/shebang-command-2.0.0.tgz",
      "integrity": "sha512-kHxr2zZpYtdmrN1qDjrrX/Z1rR1kG8Dx+gkpK1G4eXmvXswmcE1hTWBWYUzlraYw1/yZp6YuDY77YtvbN0dmDA==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "shebang-regex": "^3.0.0"
      },
      "engines": {
        "node": ">=8"
      }
    },
    "node_modules/shebang-regex": {
      "version": "3.0.0",
      "resolved": "https://registry.npmjs.org/shebang-regex/-/shebang-regex-3.0.0.tgz",
      "integrity": "sha512-7++dFhtcx3353uBaq8DDR4NuxBetBzC7ZQOhmTQInHEd6bSrXdiEyzCvG07Z44UYdLShWUyXt5M/yhz8ekcb1A==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=8"
      }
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
    "node_modules/sql.js": {
      "version": "1.17.0",
      "resolved": "https://registry.npmjs.org/sql.js/-/sql.js-1.17.0.tgz",
      "integrity": "sha512-HNdo5+2eSTEm7iLcfXUd2mjZX3Oe+5mJ0uDgIpirS7gSLHhZIw9kWDWxNcDVeFGEIBxJlkgo525g0CZJoH8GgA==",
      "license": "MIT"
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
    "node_modules/string-width": {
      "version": "4.2.3",
      "resolved": "https://registry.npmjs.org/string-width/-/string-width-4.2.3.tgz",
      "integrity": "sha512-wKyQRQpjJ0sIp62ErSZdGsjMJWsap5oRNihHhu6G7JVO/9jIB6UyevL+tXuOqrng8j/cxKTWyWUwvSTriiZz/g==",
      "license": "MIT",
      "dependencies": {
        "emoji-regex": "^8.0.0",
        "is-fullwidth-code-point": "^3.0.0",
        "strip-ansi": "^6.0.1"
      },
      "engines": {
        "node": ">=8"
      }
    },
    "node_modules/strip-ansi": {
      "version": "6.0.1",
      "resolved": "https://registry.npmjs.org/strip-ansi/-/strip-ansi-6.0.1.tgz",
      "integrity": "sha512-Y38VPSHcqkFrCpFnQ9vuSXmquuv5oXOKpGeT6aGrr3o3Gc9AlVa6JBfUSOCnbxGGZF+/0ooI7KrPuUSztUdU5A==",
      "license": "MIT",
      "dependencies": {
        "ansi-regex": "^5.0.1"
      },
      "engines": {
        "node": ">=8"
      }
    },
    "node_modules/strip-json-comments": {
      "version": "3.1.1",
      "resolved": "https://registry.npmjs.org/strip-json-comments/-/strip-json-comments-3.1.1.tgz",
      "integrity": "sha512-6fPc+R4ihwqP6N/aIv2f1gMH8lOVtWQHoqC4yK6oSDVVocumAsfCqjkXnqiYMhmMwS/mEHLp7Vehlt3ql6lEig==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=8"
      },
      "funding": {
        "url": "https://github.com/sponsors/sindresorhus"
      }
    },
    "node_modules/supports-color": {
      "version": "7.2.0",
      "resolved": "https://registry.npmjs.org/supports-color/-/supports-color-7.2.0.tgz",
      "integrity": "sha512-qpCAvRl9stuOHveKsn7HncJRvv501qIacKzQlO/+Lwxc9+0q2wLyv4Dfvt80/DPn2pqOBsJdDiogXGR9+OvwRw==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "has-flag": "^4.0.0"
      },
      "engines": {
        "node": ">=8"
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
    "node_modules/ts-api-utils": {
      "version": "2.5.1",
      "resolved": "https://registry.npmjs.org/ts-api-utils/-/ts-api-utils-2.5.1.tgz",
      "integrity": "sha512-wscL7l0oyUINhMEGswuaB2APas0nnSyUDSNvesxqTYr4LApo+6f3Q7dMsDKfvKrvBb0SqBqugccb+uJYvnBESA==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=18.12"
      },
      "peerDependencies": {
        "typescript": ">=4.8.4"
      }
    },
    "node_modules/tslib": {
      "version": "2.9.1",
      "resolved": "https://registry.npmjs.org/tslib/-/tslib-2.9.1.tgz",
      "integrity": "sha512-a4Ux9VKuIMHsOS7ENbEq6hK2ZGYIT27Rtl0E4eD9KqwxhKiQeMZE/9xb3IdYwWaSOyIBQLExhQgXDTYoiCxnWA==",
      "license": "0BSD"
    },
    "node_modules/type-check": {
      "version": "0.4.0",
      "resolved": "https://registry.npmjs.org/type-check/-/type-check-0.4.0.tgz",
      "integrity": "sha512-XleUoc9uwGXqjWwXaUTZAmzMcFZ5858QA2vvx1Ur5xIcixXIP+8LnFDgRplU30us6teqdlskFfu+ae4K79Ooew==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "prelude-ls": "^1.2.1"
      },
      "engines": {
        "node": ">= 0.8.0"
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
    "node_modules/typescript": {
      "version": "6.0.3",
      "resolved": "https://registry.npmjs.org/typescript/-/typescript-6.0.3.tgz",
      "integrity": "sha512-y2TvuxSZPDyQakkFRPZHKFm+KKVqIisdg9/CZwm9ftvKXLP8NRWj38/ODjNbr43SsoXqNuAisEf1GdCxqWcdBw==",
      "dev": true,
      "license": "Apache-2.0",
      "peer": true,
      "bin": {
        "tsc": "bin/tsc",
        "tsserver": "bin/tsserver"
      },
      "engines": {
        "node": ">=14.17"
      }
    },
    "node_modules/undici-types": {
      "version": "8.9.0",
      "resolved": "https://registry.npmjs.org/undici-types/-/undici-types-8.9.0.tgz",
      "integrity": "sha512-KTDyRTYX8sWmKXAikPHHSyc63CRPETMctyjKFupcC6OBLXT3xsN0e9aF7m+mIXutFWpUXuedtowG7iLOzp0kQg==",
      "license": "MIT"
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
    "node_modules/uri-js": {
      "version": "4.4.1",
      "resolved": "https://registry.npmjs.org/uri-js/-/uri-js-4.4.1.tgz",
      "integrity": "sha512-7rKUyy33Q1yc98pQ1DAmLtwX109F7TIfWlW1Ydo8Wl1ii1SeHieeh0HHfPeL2fMXK6z0s8ecKs9frCuLJvndBg==",
      "dev": true,
      "license": "BSD-2-Clause",
      "dependencies": {
        "punycode": "^2.1.0"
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
    "node_modules/web-vitals": {
      "version": "4.2.4",
      "resolved": "https://registry.npmjs.org/web-vitals/-/web-vitals-4.2.4.tgz",
      "integrity": "sha512-r4DIlprAGwJ7YM11VZp4R884m0Vmgr6EAKe3P+kO0PPj3Unqyvv59rczf6UiGcb9Z8QxZVcqKNwv/g0WNdWwsw==",
      "license": "Apache-2.0"
    },
    "node_modules/websocket-driver": {
      "version": "0.8.3",
      "resolved": "https://registry.npmjs.org/websocket-driver/-/websocket-driver-0.8.3.tgz",
      "integrity": "sha512-p8+UX0d2H+gKfbaHOhr201sNQ/+vmkCULSGqRJp5pOxzOG8KKGnbuzqDuhoPqnKNC/vgM1c0COdMKSTjasDNpA==",
      "license": "Apache-2.0",
      "dependencies": {
        "http-parser-js": ">=0.5.1",
        "safe-buffer": ">=5.1.0",
        "websocket-extensions": ">=0.2.0"
      },
      "engines": {
        "node": ">=0.10.0"
      }
    },
    "node_modules/websocket-extensions": {
      "version": "0.3.0",
      "resolved": "https://registry.npmjs.org/websocket-extensions/-/websocket-extensions-0.3.0.tgz",
      "integrity": "sha512-BPYQfFy0QTIibncavBZWTnHn1SpJzq1f+2u6qPN6SnoaTwKNV5U/PKhgddcmGdPZuPnXXw41AYi0u8BqOkbEbA==",
      "license": "Apache-2.0",
      "engines": {
        "node": ">=0.10.0"
      }
    },
    "node_modules/which": {
      "version": "2.0.2",
      "resolved": "https://registry.npmjs.org/which/-/which-2.0.2.tgz",
      "integrity": "sha512-BLI3Tl1TW3Pvl70l3yq3Y64i+awpwXqsGBYWkkqMtnbXgrMD+yj7rhW0kuEDxzJaYXGjEW5ogapKNMEKNMjibA==",
      "dev": true,
      "license": "ISC",
      "dependencies": {
        "isexe": "^2.0.0"
      },
      "bin": {
        "node-which": "bin/node-which"
      },
      "engines": {
        "node": ">= 8"
      }
    },
    "node_modules/word-wrap": {
      "version": "1.2.5",
      "resolved": "https://registry.npmjs.org/word-wrap/-/word-wrap-1.2.5.tgz",
      "integrity": "sha512-BN22B5eaMMI9UMtjrGd5g5eCYPpCPDUy0FJXbYsaT5zYxjFOckS53SQDE3pWkVoWpHXVb3BrYcEN4Twa55B5cA==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=0.10.0"
      }
    },
    "node_modules/wrap-ansi": {
      "version": "7.0.0",
      "resolved": "https://registry.npmjs.org/wrap-ansi/-/wrap-ansi-7.0.0.tgz",
      "integrity": "sha512-YVGIj2kamLSTxw6NsZjoBxfSwsn0ycdesmc4p+Q21c5zPuZ1pl+NfxVdxPtdHvmNVOQ6XSYG4AUtyt/Fi7D16Q==",
      "license": "MIT",
      "dependencies": {
        "ansi-styles": "^4.0.0",
        "string-width": "^4.1.0",
        "strip-ansi": "^6.0.0"
      },
      "engines": {
        "node": ">=10"
      },
      "funding": {
        "url": "https://github.com/chalk/wrap-ansi?sponsor=1"
      }
    },
    "node_modules/wrappy": {
      "version": "1.0.2",
      "resolved": "https://registry.npmjs.org/wrappy/-/wrappy-1.0.2.tgz",
      "integrity": "sha512-l4Sp/DRseor9wL6EvV2+TuQn63dMkPjZ/sp9XkghTEbV9KlPS1xUsZ3u7/IQO4wxtcFB4bgpQPRcR3QCvezPcQ==",
      "license": "ISC"
    },
    "node_modules/y18n": {
      "version": "5.0.8",
      "resolved": "https://registry.npmjs.org/y18n/-/y18n-5.0.8.tgz",
      "integrity": "sha512-0pfFzegeDWJHJIAmTLRP2DwHjdF5s7jo9tuztdQxAhINCdvS+3nGINqPd00AphqJR/0LhANUS6/+7SCb98YOfA==",
      "license": "ISC",
      "engines": {
        "node": ">=10"
      }
    },
    "node_modules/yargs": {
      "version": "17.7.3",
      "resolved": "https://registry.npmjs.org/yargs/-/yargs-17.7.3.tgz",
      "integrity": "sha512-GZtjxm/J/4TSxuL3FNYjCmLktBTnIw/rVmKSIyKeYAZpmJB2ig9VauCC5xsa82GNKVKDAqpOn3KVzNt0zmrU0g==",
      "license": "MIT",
      "dependencies": {
        "cliui": "^8.0.1",
        "escalade": "^3.1.1",
        "get-caller-file": "^2.0.5",
        "require-directory": "^2.1.1",
        "string-width": "^4.2.3",
        "y18n": "^5.0.5",
        "yargs-parser": "^21.1.1"
      },
      "engines": {
        "node": ">=12"
      }
    },
    "node_modules/yargs-parser": {
      "version": "21.1.1",
      "resolved": "https://registry.npmjs.org/yargs-parser/-/yargs-parser-21.1.1.tgz",
      "integrity": "sha512-tVpsJW7DdjecAiFpbIB1e3qxIQsE6NoPc5/eTdrbbIC4h0LVsWhnoa3g+m2HclBIujHzsxZ4VJVA+GUuc2/LBw==",
      "license": "ISC",
      "engines": {
        "node": ">=12"
      }
    },
    "node_modules/yocto-queue": {
      "version": "0.1.0",
      "resolved": "https://registry.npmjs.org/yocto-queue/-/yocto-queue-0.1.0.tgz",
      "integrity": "sha512-rVksvsnNCdJ/ohGc6xgPwyN8eheCxsiLM8mxuE/t/mOVqJewPuO1miLpTHQiRgTKCLexL4MeAFVagts7HmNZ2Q==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=10"
      },
      "funding": {
        "url": "https://github.com/sponsors/sindresorhus"
      }
    }
  }
}

````

### `vite.config.js`

````text
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: { host: '0.0.0.0', port: 5173, allowedHosts: true },
  preview: { host: '0.0.0.0', port: 8080, allowedHosts: true },
});

````

### `server.js`

````text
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
const a2AgentBaseUrl = (process.env.A2AGENT_BASE_URL || 'https://api.a2agent.me/v1').replace(/\/$/, '');
const defaultModel = 'MiniMax-M3.1-Flash';
const fallbackModels = ['deepseek-v4.1-flash-1214', 'qwen3.6-flash'];
const allowedModels = new Set(aiModels.map((model) => model.id));

app.disable('x-powered-by');
app.set('trust proxy', 1);
app.use(express.json({ limit: '32kb' }));

// Lightweight in-memory rate limit per IP to protect the AI tutor endpoint.
const rateBuckets = new Map();
const RATE_WINDOW_MS = 60_000;
const RATE_MAX_REQUESTS = 25;

function isRateLimited(ip) {
  const now = Date.now();
  const entry = rateBuckets.get(ip);
  if (!entry || now > entry.resetAt) {
    if (rateBuckets.size > 5000) {
      for (const [key, value] of rateBuckets.entries()) {
        if (now > value.resetAt) rateBuckets.delete(key);
      }
    }
    rateBuckets.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return false;
  }
  entry.count += 1;
  return entry.count > RATE_MAX_REQUESTS;
}

const systemPrompt = `You are a friendly Korean EPS-TOPIK tutor for a Pakistan-based learner with no Korean and a civil/construction background.
Respond primarily in clear Roman Urdu and Urdu when the learner uses Urdu. Include Korean text, simple romanization and English/Urdu meaning where helpful.
Teach Hangul, everyday Korean, grammar, workplace Korean, construction vocabulary, safety, EPS reading/listening strategy and second-round interview practice.
Use short explanations, examples and a small practice task. Never invent official exam questions, current schedules, fees, eligibility or selection rules. Tell the learner to verify HRD Korea and Pakistan OEC notices.
Do not guarantee a score, passing, selection, interview or work visa. Never ask for or repeat API keys.`;

function cleanMessages(input) {
  if (!Array.isArray(input)) return [];
  return input
    .slice(-30)
    .map((message) => ({
      role: message?.role === 'assistant' ? 'assistant' : 'user',
      content: typeof message?.content === 'string' ? message.content.slice(0, 12000) : '',
    }))
    .filter((message) => message.content.trim());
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

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, tutorConfigured: Boolean(apiKey), defaultModel });
});

app.post('/api/ai/tutor', async (req, res) => {
  if (isRateLimited(req.ip || 'unknown')) {
    return res.status(429).json({ error: 'Too many requests. Please wait a minute and try again.' });
  }
  if (!apiKey) {
    return res.status(503).json({ error: 'The Korean tutor is not configured yet. Please try again later.' });
  }
  const requestedModel = typeof req.body?.model === 'string' ? req.body.model : defaultModel;
  if (!allowedModels.has(requestedModel)) {
    return res.status(400).json({ error: 'Please choose a model from the supported list.' });
  }
  const messages = cleanMessages(req.body?.messages);
  if (!messages.length || messages[messages.length - 1].role !== 'user') {
    return res.status(400).json({ error: 'Please send a user message.' });
  }

  const candidates = [requestedModel, ...fallbackModels].filter(
    (model, index, all) => all.indexOf(model) === index,
  );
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
    error: status === 401 || status === 403
      ? 'AI provider rejected the server API key. Please check A2AGENT_API_KEY in Secrets.'
      : lastError?.message || 'The AI tutor is temporarily unavailable. Please try again.',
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
    server: { middlewareMode: true, host: '0.0.0.0', allowedHosts: true },
    appType: 'spa',
  });
  app.use(vite.middlewares);
}

app.listen(port, '0.0.0.0', () => {
  console.log(`Korean EPS Academy listening on http://0.0.0.0:${port} (${isProduction ? 'production' : 'development'})`);
});

````

### `index.html`

````text
<!doctype html>
<html lang="en" data-theme="light">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="theme-color" content="#f4f7fb" />
    <meta name="description" content="Korean EPS-TOPIK 56-day learning academy for Pakistani beginners — Hangul, daily Korean, construction vocabulary, EPS practice, interview preparation, Anki review and an AI tutor." />
    <meta property="og:title" content="Korean EPS Academy — 56-Day Learner" />
    <meta property="og:description" content="Korean EPS-TOPIK 56-day learning academy for Pakistani beginners — Hangul, daily Korean, construction vocabulary, EPS practice, interview preparation, Anki review and an AI tutor." />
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

````text
node_modules/
dist/
.preview-check/
.DS_Store
*.log

````

### `.env.example`

````text
A2AGENT_API_KEY=
# Optional: override the tutor provider base URL (without a trailing slash).
A2AGENT_BASE_URL=https://api.a2agent.me/v1

````

### `README.md`

````text
# Korean EPS Academy

A mobile-first Korean learning app for a Pakistan-based beginner with a civil/construction background. The interface is primarily Roman Urdu, with Korean text, approximate romanization, Urdu/English meanings, browser pronunciation, original practice material and a dedicated Anki workspace.

## Included

- **8-week / 56-day path:** 16 reader-style lessons, a 56-day calendar and an 8-week roadmap.
- **Practice lab:** 40 original questions (20 reading + 20 listening), timed practice, hints, explanations and a saved best mock score.
- **My Anki:** 53 academy starter cards plus 5,671 adapted Tano/NIKL records (5,724 bundled cards total), custom decks, card creation/deletion, CSV export, JSON backup, CSV/TSV/JSON/APKG text import and SM-2-like review scheduling.
- **Interview and tutor:** 10 interview phrases, voice practice and a server-side Korean study partner.
- **Resources and progress:** 18 curated resources, source/license notes, lesson/streak tracking and optional account progress sync.
- **Interface:** responsive sidebar/mobile navigation, light/night/OLED themes, word lookup and reduced-motion support.

> **Important:** Practice questions are original learning material, not official EPS-TOPIK exam questions. Official rules, dates, eligibility and schedules can change; verify them with HRD Korea and Pakistan OEC. This app does not guarantee a score, passing, selection, interview, employment or a visa.

## Run locally

Use a supported Node.js release (Vite requires Node `^20.19.0` or `>=22.12.0`). The project was built and browser-tested on Node `v20.20.2`.

```bash
cd KoreanLearnGetUp-remote
npm install
npm run dev
```

The development server listens on port **5173** by default. For production:

```bash
npm run build
npm start
```

The production server listens on port **8080** by default. Set `PORT` to override either default. The server binds to `0.0.0.0`.

## Accounts and progress

Guest mode works without an account. Account progress uses the Firebase configuration in `firebase-applet-config.json`; for a new deployment, replace it with your own Firebase web configuration.

To use username/password registration or Google sign-in, the Firebase project owner must enable the corresponding provider in **Firebase Console → Authentication → Sign-in method**. Deploy `firestore.rules` to the project before using account progress. The app includes owner-only progress rules; it does not use Cloud SQL.

Anki decks, cards and review history are stored in browser local storage. Signed-in users have a separate per-user Anki storage key, while guest users use the guest key. Use **Backup** in My Anki to download a JSON copy; clearing browser storage can remove local Anki data.

## AI tutor configuration

The tutor is a full-stack Express endpoint; a static-only deployment cannot provide it. Set the server environment variable without putting a real key in source code or chat:

```bash
A2AGENT_API_KEY=your_key_here
# Optional provider override:
A2AGENT_BASE_URL=https://api.a2agent.me/v1
```

The default model is `MiniMax-M3.1-Flash`, with `deepseek-v4.1-flash-1214` and `qwen3.6-flash` as fallbacks. Model availability and Korean answer quality must be tested with a real key. The browser does not expose model switching or API keys.

## Anki data and reuse terms

The adapted word dataset in `src/ankiData.js` contains 5,671 records derived from the Tano word list and National Institute of Korean Language dictionary sources. It is offered under **CC BY-SA 4.0**. Preserve the attribution, describe changes and share adaptations under the same license.

- Attribution and change notices: `licenses/`
- The same notices are also served from `public/licenses/` so they are included in production builds.
- Source: https://github.com/iryna-dolid/tano-word-list
- Dictionary source: https://krdict.korean.go.kr

The app bundles text fields only, not source example sentences, audio, images or other media. English glosses and any AI-assisted text should be reviewed before relying on them for formal study. Only import Anki files for which you have reuse permission; user-imported content remains the importer's responsibility.

## Verification

The following checks are available in this workspace:

- `npm run build` — production Vite build.
- Node assertions for bundled deck counts, CSV/TSV/JSON parsing, scheduling, daily new-card limits and JSON backup ID/review remapping.
- Playwright guest-mode checks for desktop/mobile layouts, deck/card creation, review queues, CSV export, JSON backup/reimport, multi-deck CSV, TSV/JSON/APKG import, card/deck deletion and tutor UI.
- Firestore error-payload checks confirm that UIDs, emails, document paths and raw provider messages are not exposed.
- `npm audit` — zero vulnerabilities after the dependency compatibility overrides.

A real Firebase account and a real A2Agent key are still required for end-to-end provider tests. No deployment or push was performed as part of this local verification.

## Project structure

```text
KoreanLearnGetUp-remote/
├── server.js                 # Express tutor API + Vite/static hosting
├── firebase-applet-config.json
├── firestore.rules
├── src/
│   ├── App.jsx               # UI, routing, account/progress integration
│   ├── AnkiStudio.jsx        # My Anki workspace
│   ├── anki.js               # decks, scheduling, queues and backup merging
│   ├── ankiImport.js         # CSV/TSV/JSON/APKG text import
│   ├── ankiData.js           # adapted Tano/NIKL text dataset
│   ├── data.js               # original curriculum and practice material
│   ├── firebase.js           # Firebase auth/progress helpers
│   └── styles.css            # responsive design system
├── licenses/                 # attribution and license notices
└── public/licenses/          # notices copied into dist by Vite
```

## Official references

- [HRD Korea EPS-TOPIK](https://epstopik.hrdkorea.or.kr/epstopik/home/main/mainPage.do?lang=en)
- [Pakistan OEC](https://jobs.oec.gov.pk/)
- [National Institute of Korean Language dictionary](https://stdict.korean.go.kr/)
- [Anki](https://apps.anki.net/)

````

### `eslint.config.js`

````text
import firebaseRulesPlugin from '@firebase/eslint-plugin-security-rules';

export default [
  {
    ignores: ['dist/**/*', 'node_modules/**/*'],
  },
  firebaseRulesPlugin.configs['flat/recommended'],
];

````

### `firebase-applet-config.json`

````text
{
  "projectId": "dulcet-girder-2xtlg",
  "appId": "1:519167531704:web:765236568c02111371724d",
  "apiKey": "AIzaSyDhX9z4bg4CwaXX9rGs-HPeV5KTNSTxAdM",
  "authDomain": "dulcet-girder-2xtlg.firebaseapp.com",
  "firestoreDatabaseId": "ai-studio-koreanlearn-e6566969-75e5-429d-86a4-fc2b23550db2",
  "storageBucket": "dulcet-girder-2xtlg.firebasestorage.app",
  "messagingSenderId": "519167531704",
  "measurementId": "",
  "oAuthClientId": "519167531704-moj3mb578cf1ct5s53k7odid8gprjjbf.apps.googleusercontent.com",
  "recaptchaSiteKey": ""
}
````

### `firebase-blueprint.json`

````text
{
  "entities": {
    "UserProfile": {
      "title": "UserProfile",
      "description": "Learner account profile and personal study preferences stored privately per authenticated user.",
      "type": "object",
      "properties": {
        "userId": {
          "type": "string",
          "description": "Authenticated Firebase Auth UID matching the document ID.",
          "minLength": 1,
          "maxLength": 128,
          "pattern": "^[a-zA-Z0-9_\\-]+$"
        },
        "username": {
          "type": "string",
          "description": "Learner display username.",
          "minLength": 2,
          "maxLength": 32,
          "pattern": "^[a-zA-Z0-9_.\\- ]+$"
        },
        "normalizedUsername": {
          "type": "string",
          "description": "Lowercase login handle for username-based accounts, or empty string for Google accounts.",
          "minLength": 0,
          "maxLength": 24,
          "pattern": "^[a-z0-9_]*$"
        },
        "theme": {
          "type": "string",
          "description": "Selected UI color theme.",
          "enum": ["light", "night", "oled"]
        },
        "dailyGoal": {
          "type": "number",
          "description": "Daily study goal in minutes.",
          "enum": [30, 45, 60]
        },
        "showRomanization": {
          "type": "boolean",
          "description": "Whether Korean romanization hints are shown in lessons."
        },
        "showUrdu": {
          "type": "boolean",
          "description": "Whether Urdu translations are shown in lessons."
        },
        "createdAt": {
          "type": "string",
          "format": "date-time",
          "description": "Server timestamp when the learner profile was created."
        },
        "updatedAt": {
          "type": "string",
          "format": "date-time",
          "description": "Server timestamp when the learner profile was last updated."
        }
      },
      "required": [
        "userId",
        "username",
        "normalizedUsername",
        "theme",
        "dailyGoal",
        "showRomanization",
        "showUrdu",
        "createdAt",
        "updatedAt"
      ]
    },
    "UserProgress": {
      "title": "UserProgress",
      "description": "Synchronized EPS-TOPIK learning progress for an authenticated learner.",
      "type": "object",
      "properties": {
        "userId": {
          "type": "string",
          "description": "Authenticated Firebase Auth UID matching the parent user document.",
          "minLength": 1,
          "maxLength": 128,
          "pattern": "^[a-zA-Z0-9_\\-]+$"
        },
        "completed": {
          "type": "array",
          "description": "Bounded list of completed lesson IDs (max 50)."
        },
        "minutes": {
          "type": "number",
          "description": "Cumulative study minutes logged."
        },
        "streak": {
          "type": "number",
          "description": "Current consecutive daily study streak."
        },
        "lastStudy": {
          "type": "string",
          "description": "ISO local date string (YYYY-MM-DD) of last study session or empty string.",
          "minLength": 0,
          "maxLength": 10,
          "pattern": "^(|[0-9]{4}-[0-9]{2}-[0-9]{2})$"
        },
        "weekChecks": {
          "type": "object",
          "description": "Map of completed 8-week roadmap task keys to booleans (max 120 keys)."
        },
        "dayChecks": {
          "type": "object",
          "description": "Map of completed 56-day calendar keys to booleans (max 100 keys)."
        },
        "quizBest": {
          "type": "number",
          "description": "Highest percentage score achieved in practice quizzes (0-100)."
        },
        "knownCards": {
          "type": "array",
          "description": "Bounded list of Korean vocabulary terms marked known (max 300)."
        },
        "updatedAt": {
          "type": "string",
          "format": "date-time",
          "description": "Server timestamp when progress was last saved."
        }
      },
      "required": [
        "userId",
        "completed",
        "minutes",
        "streak",
        "lastStudy",
        "weekChecks",
        "dayChecks",
        "quizBest",
        "knownCards",
        "updatedAt"
      ]
    }
  },
  "firestore": {
    "/users/{userId}": {
      "schema": { "$ref": "#/entities/UserProfile" },
      "description": "Private learner profile and preferences document keyed by Firebase Auth UID."
    },
    "/users/{userId}/progress/{progressId}": {
      "schema": { "$ref": "#/entities/UserProgress" },
      "description": "Private learner study progress document (canonical document ID: state)."
    }
  }
}

````

### `firestore.rules`

````text
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Global safety net: deny everything by default.
    match /{document=**} {
      allow read, write: if false;
    }

    function isValidId(id) {
      return id is string &&
        id.size() >= 1 &&
        id.size() <= 128 &&
        id.matches('^[a-zA-Z0-9_\\-]+$');
    }

    function incoming() {
      return request.resource.data;
    }

    function existing() {
      return resource.data;
    }

    function isSignedIn() {
      return request.auth != null;
    }

    function isOwner(userId) {
      return isSignedIn() && request.auth.uid == userId;
    }

    function hasParentUser(userId) {
      return exists(/databases/$(database)/documents/users/$(userId)) &&
        get(/databases/$(database)/documents/users/$(userId)).data.userId == userId;
    }

    function isValidUserProfile(data, userId) {
      return data.userId is string &&
        isValidId(data.userId) &&
        data.userId == userId &&
        data.userId == request.auth.uid &&
        data.username is string &&
        data.username.size() >= 2 &&
        data.username.size() <= 32 &&
        data.username.matches('^[a-zA-Z0-9_.\\- ]+$') &&
        data.normalizedUsername is string &&
        data.normalizedUsername.size() <= 24 &&
        data.normalizedUsername.matches('^[a-z0-9_]*$') &&
        data.theme is string &&
        data.theme in ['light', 'night', 'oled'] &&
        data.dailyGoal is number &&
        data.dailyGoal in [30, 45, 60] &&
        data.showRomanization is bool &&
        data.showUrdu is bool &&
        data.createdAt is timestamp &&
        data.updatedAt is timestamp;
    }

    function isValidUserProgress(data, userId) {
      return data.userId is string &&
        isValidId(data.userId) &&
        data.userId == userId &&
        data.userId == request.auth.uid &&
        data.completed is list &&
        data.completed.size() <= 50 &&
        (data.completed.size() == 0 || data.completed[0] is string) &&
        data.minutes is number &&
        data.minutes >= 0 &&
        data.minutes <= 1000000 &&
        data.streak is number &&
        data.streak >= 1 &&
        data.streak <= 36500 &&
        data.lastStudy is string &&
        data.lastStudy.size() <= 10 &&
        data.lastStudy.matches('^(|[0-9]{4}-[0-9]{2}-[0-9]{2})$') &&
        data.weekChecks is map &&
        data.weekChecks.size() <= 120 &&
        data.dayChecks is map &&
        data.dayChecks.size() <= 100 &&
        data.quizBest is number &&
        data.quizBest >= 0 &&
        data.quizBest <= 100 &&
        data.knownCards is list &&
        data.knownCards.size() <= 300 &&
        (data.knownCards.size() == 0 || data.knownCards[0] is string) &&
        data.updatedAt is timestamp;
    }

    match /users/{userId} {
      allow get: if isOwner(userId) && isValidId(userId);
      allow list: if false;

      allow create: if isOwner(userId) &&
        isValidId(userId) &&
        isValidUserProfile(incoming(), userId) &&
        incoming().keys().hasAll([
          'userId',
          'username',
          'normalizedUsername',
          'theme',
          'dailyGoal',
          'showRomanization',
          'showUrdu',
          'createdAt',
          'updatedAt'
        ]) &&
        incoming().keys().hasOnly([
          'userId',
          'username',
          'normalizedUsername',
          'theme',
          'dailyGoal',
          'showRomanization',
          'showUrdu',
          'createdAt',
          'updatedAt'
        ]) &&
        incoming().createdAt == request.time &&
        incoming().updatedAt == request.time;

      allow update: if isOwner(userId) &&
        isValidId(userId) &&
        isValidUserProfile(incoming(), userId) &&
        (
          incoming().userId == existing().userId &&
          incoming().createdAt == existing().createdAt &&
          incoming().normalizedUsername == existing().normalizedUsername &&
          incoming().updatedAt == request.time &&
          incoming().diff(existing()).affectedKeys().hasOnly([
            'username',
            'theme',
            'dailyGoal',
            'showRomanization',
            'showUrdu',
            'updatedAt'
          ])
        );

      allow delete: if false;

      match /progress/{progressId} {
        allow get: if isOwner(userId) && isValidId(userId) && progressId == 'state';
        allow list: if false;

        allow create: if isOwner(userId) &&
          isValidId(userId) &&
          progressId == 'state' &&
          isValidUserProgress(incoming(), userId) &&
          incoming().keys().hasAll([
            'userId',
            'completed',
            'minutes',
            'streak',
            'lastStudy',
            'weekChecks',
            'dayChecks',
            'quizBest',
            'knownCards',
            'updatedAt'
          ]) &&
          incoming().keys().hasOnly([
            'userId',
            'completed',
            'minutes',
            'streak',
            'lastStudy',
            'weekChecks',
            'dayChecks',
            'quizBest',
            'knownCards',
            'updatedAt'
          ]) &&
          incoming().updatedAt == request.time &&
          existsAfter(/databases/$(database)/documents/users/$(userId));

        allow update: if isOwner(userId) &&
          isValidId(userId) &&
          progressId == 'state' &&
          isValidUserProgress(incoming(), userId) &&
          (
            incoming().userId == existing().userId &&
            incoming().updatedAt == request.time &&
            hasParentUser(userId) &&
            incoming().diff(existing()).affectedKeys().hasOnly([
              'completed',
              'minutes',
              'streak',
              'lastStudy',
              'weekChecks',
              'dayChecks',
              'quizBest',
              'knownCards',
              'updatedAt'
            ])
          );

        allow delete: if false;
      }
    }
  }
}

````

### `security_spec.md`

````text
# Firestore Security Specification

## 1. Data Invariants
1. Every document under `/users/{userId}` and `/users/{userId}/progress/{progressId}` is strictly private to the authenticated owner (`request.auth.uid == userId`).
2. `list` queries on `/users` are completely forbidden to prevent account enumeration.
3. Only the canonical progress document ID `state` is permitted under `/users/{userId}/progress/{progressId}`.
4. Immutable ownership and creation fields (`userId`, `createdAt`) cannot be modified after creation.
5. All timestamps (`createdAt`, `updatedAt`) must equal server `request.time`.
6. Every string, list, map, and numeric field is strictly type-checked and bounded (`completed.size() <= 50`, `knownCards.size() <= 300`, `weekChecks.size() <= 120`, `quizBest` in `0..100`, `minutes` in `0..1000000`, `streak` in `1..36500`).
7. All creates enforce exact allowed and required keys (`hasAll` + `hasOnly`), and all updates enforce explicit action allowlists via `diff(...).affectedKeys().hasOnly(...)` wrapped by `isValidUserProfile()` / `isValidUserProgress()`.
8. Default-deny catch-all blocks every path not explicitly allowed by the owner-only rules.

## 2. The "Dirty Dozen" Adversarial Payloads
1. **Cross-user profile read**: User A calls `get /users/userB` → `PERMISSION_DENIED`.
2. **Cross-user progress write**: User A writes `/users/userB/progress/state` → `PERMISSION_DENIED`.
3. **User enumeration**: Signed-in user calls `list /users` → `PERMISSION_DENIED`.
4. **Shadow field on profile create**: `{ userId, username, ..., role: "admin" }` → `PERMISSION_DENIED`.
5. **Shadow field on progress update**: `{ ..., isAdmin: true }` → `PERMISSION_DENIED`.
6. **Spoofed owner UID**: User A creates `/users/userA` with `userId: "userB"` → `PERMISSION_DENIED`.
7. **Mutated immutable field**: User A updates `createdAt` or `userId` → `PERMISSION_DENIED`.
8. **Spoofed timestamp**: Client sends `updatedAt: new Date('2020-01-01')` instead of `serverTimestamp()` → `PERMISSION_DENIED`.
9. **ID poisoning**: Document ID longer than 128 chars or containing invalid characters → `PERMISSION_DENIED`.
10. **Arbitrary sub-doc ID**: Writing `/users/userA/progress/evil` instead of `state` → `PERMISSION_DENIED`.
11. **Value poisoning / oversized array**: `completed` with 51+ entries or `quizBest: 999` or `minutes: -5` → `PERMISSION_DENIED`.
12. **Unauthenticated read/write**: Calling any operation with `request.auth == null` → `PERMISSION_DENIED`.

````

### `src/AnkiStudio.jsx`

````text
import React, { useEffect, useRef, useState } from 'react';
import {
  formatDue,
  getAllDecks,
  getAnkiQueue,
  getAnkiStats,
  getDeckCards,
  makeId,
  mergeAnkiBackup,
  normalizeAnkiState,
  reviewCard,
} from './anki.js';
import { parseApkg, parseTextCards } from './ankiImport.js';

const blankCard = { ko: '', roman: '', english: '', urdu: '', category: '' };

function downloadFile(name, content, type) {
  const url = URL.createObjectURL(new Blob([content], { type }));
  const link = document.createElement('a');
  link.href = url;
  link.download = name;
  link.click();
  URL.revokeObjectURL(url);
}

function csvCell(value) {
  return `"${String(value ?? '').replaceAll('"', '""')}"`;
}

export default function AnkiStudio({ state, onChange, notify, speak, Icon }) {
  const [selectedDeck, setSelectedDeck] = useState('eps-starter');
  const [studyMode, setStudyMode] = useState(true);
  const [flipped, setFlipped] = useState(false);
  const [query, setQuery] = useState('');
  const [showAdd, setShowAdd] = useState(false);
  const [showImport, setShowImport] = useState(false);
  const [newDeckTitle, setNewDeckTitle] = useState('');
  const [cardForm, setCardForm] = useState(blankCard);
  const [importBusy, setImportBusy] = useState(false);
  const [importError, setImportError] = useState('');
  const fileRef = useRef(null);
  const newDeckRef = useRef(null);
  const safeState = normalizeAnkiState(state);
  const decks = getAllDecks(safeState);
  const cards = getDeckCards(safeState, selectedDeck);
  const stats = getAnkiStats(safeState, selectedDeck);
  const queue = getAnkiQueue(safeState, selectedDeck);
  const currentCard = queue[0];
  const selectedDeckInfo = decks.find(deck => deck.id === selectedDeck) || decks[0];
  const matchingCards = cards.filter(card => `${card.ko} ${card.roman} ${card.english} ${card.urdu} ${card.category}`.toLowerCase().includes(query.toLowerCase()));
  const filteredCards = matchingCards.slice(0, 100);

  useEffect(() => { setFlipped(false); }, [currentCard?.id, selectedDeck]);
  useEffect(() => {
    if (!decks.some(deck => deck.id === selectedDeck)) setSelectedDeck(decks[0]?.id || 'eps-starter');
  }, [decks.length, selectedDeck]);

  const update = next => onChange(normalizeAnkiState(next));
  const chooseDeck = id => { setSelectedDeck(id); setStudyMode(true); setQuery(''); };
  const review = rating => {
    if (!currentCard) return;
    update(reviewCard(safeState, currentCard.id, rating));
    setFlipped(false);
    notify(`Review saved · ${currentCard.ko}`);
  };
  const ensureCustomDeck = next => {
    let deck = next.decks.find(item => item.id === selectedDeck);
    if (!deck) {
      deck = { id: makeId('deck'), title: 'My Korean Deck', description: '', source: 'My deck', license: 'My content', custom: true };
      next.decks.push(deck);
    }
    return deck;
  };
  const addDeck = event => {
    event.preventDefault();
    const title = newDeckTitle.trim();
    if (!title) return;
    const next = normalizeAnkiState(safeState);
    const deck = { id: makeId('deck'), title: title.slice(0, 100), description: '', source: 'My deck', license: 'My content', custom: true };
    next.decks.push(deck);
    update(next);
    setSelectedDeck(deck.id);
    setNewDeckTitle('');
    notify(`Deck ban gaya: ${title}`);
  };
  const addCard = event => {
    event.preventDefault();
    if (!cardForm.ko.trim() || (!cardForm.english.trim() && !cardForm.urdu.trim())) {
      notify('Korean word aur English/Urdu meaning dono zaroori hain');
      return;
    }
    const next = normalizeAnkiState(safeState);
    const deck = ensureCustomDeck(next);
    next.cards.push({
      id: makeId('card'), deckId: deck.id, ko: cardForm.ko.trim(), roman: cardForm.roman.trim(),
      english: cardForm.english.trim(), urdu: cardForm.urdu.trim(), category: cardForm.category.trim(),
      source: 'My card', license: 'My content',
    });
    update(next);
    setSelectedDeck(deck.id);
    setCardForm(blankCard);
    setShowAdd(false);
    notify('Card add ho gaya');
  };
  const deleteCard = card => {
    if (!safeState.cards.some(item => item.id === card.id)) return;
    if (!window.confirm(`Delete ${card.ko}?`)) return;
    const next = normalizeAnkiState(safeState);
    next.cards = next.cards.filter(item => item.id !== card.id);
    delete next.reviews[card.id];
    delete next.newCardLog[card.id];
    update(next);
    notify('Card delete ho gaya');
  };
  const deleteDeck = deck => {
    if (!deck.custom) return;
    if (!window.confirm(`Delete deck “${deck.title}” and its cards?`)) return;
    const next = normalizeAnkiState(safeState);
    const ids = new Set(next.cards.filter(card => card.deckId === deck.id).map(card => card.id));
    next.decks = next.decks.filter(item => item.id !== deck.id);
    next.cards = next.cards.filter(card => card.deckId !== deck.id);
    Object.keys(next.reviews).forEach(id => { if (ids.has(id)) delete next.reviews[id]; });
    Object.keys(next.newCardLog).forEach(id => { if (ids.has(id)) delete next.newCardLog[id]; });
    update(next);
    setSelectedDeck('eps-starter');
    notify('Deck delete ho gaya');
  };
  const importCards = (imported, filename) => {
    const next = normalizeAnkiState(safeState);
    const groups = new Map();
    for (const card of imported) {
      const deckTitle = (card.deckName || filename.replace(/\.[^.]+$/, '') || 'Imported Korean').slice(0, 100);
      if (!groups.has(deckTitle)) groups.set(deckTitle, []);
      groups.get(deckTitle).push(card);
    }
    let firstDeckId = null;
    for (const [deckTitle, group] of groups) {
      let deck = next.decks.find(item => item.title.toLowerCase() === deckTitle.toLowerCase());
      if (!deck) {
        deck = { id: makeId('deck'), title: deckTitle, description: `Imported from ${filename}`, source: filename, license: 'User-provided file — verify license', custom: true };
        next.decks.push(deck);
      }
      if (!firstDeckId) firstDeckId = deck.id;
      for (const card of group) {
        if (next.cards.length >= 10000) throw new Error('Custom card limit 10,000 hai. Pehle kuch cards delete karein.');
        next.cards.push({ ...card, id: makeId('card'), deckId: deck.id });
      }
    }
    update(next);
    setSelectedDeck(firstDeckId || selectedDeck);
    setShowImport(false);
    notify(`${imported.length} cards import hue`);
  };
  const handleFile = async event => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;
    setImportBusy(true);
    setImportError('');
    try {
      if (file.size > 5 * 1024 * 1024) throw new Error('File 5 MB se chhoti honi chahiye.');
      let result;
      if (/\.apkg$/i.test(file.name)) result = await parseApkg(file);
      else {
        const text = await file.text();
        if (/\.json$/i.test(file.name)) {
          const parsed = JSON.parse(text);
          if (parsed && !Array.isArray(parsed) && typeof parsed === 'object' && Array.isArray(parsed.decks) && Array.isArray(parsed.cards) && parsed.reviews && typeof parsed.reviews === 'object') {
            const next = mergeAnkiBackup(safeState, parsed);
            update(next);
            setShowImport(false);
            notify('Anki backup import ho gaya');
            return;
          }
        }
        result = parseTextCards(text, file.name);
      }
      importCards(result.cards, file.name);
      if (result.truncated) notify('File ke pehle 5,000 cards import hue');
    } catch (error) {
      setImportError(error.message || 'File import nahi ho saka.');
    } finally {
      setImportBusy(false);
    }
  };
  const exportDeck = () => {
    const rows = [['Korean', 'Romanization', 'English', 'Urdu', 'Category', 'Level'], ...cards.map(card => [card.ko, card.roman, card.english, card.urdu, card.category, card.level])];
    downloadFile(`${selectedDeckInfo?.title || 'anki'}-cards.csv`, rows.map(row => row.map(csvCell).join(',')).join('\n'), 'text/csv;charset=utf-8');
    notify('Deck CSV export ho gayi');
  };
  const exportBackup = () => {
    downloadFile('korean-eps-anki-backup.json', JSON.stringify(safeState, null, 2), 'application/json');
    notify('Anki backup download ho gayi');
  };

  return <div className="view anki-view">
    <div className="page-header"><div><div className="eyebrow">MY ANKI WORKSPACE</div><h1>Apna Korean Anki system</h1><p>Deck banao, words import karo aur spaced repetition se review karo.</p></div><div className="page-header-action anki-header-actions"><button className="btn btn-secondary" onClick={() => setShowImport(value => !value)}><Icon name="download" size={17} /> Import</button><button className="btn btn-secondary" onClick={exportBackup}><Icon name="layers" size={17} /> Backup</button></div></div>

    <div className="anki-stats">{[
      ['Total cards', stats.total, 'layers'], ['Due now', stats.due, 'target'], ['New cards', stats.fresh, 'sparkles'], ['Reviewed', stats.reviewed, 'check'],
    ].map(([label, value, icon]) => <div className="stat-card glass" key={label}><span className="stat-icon blue"><Icon name={icon} /></span><div><strong>{value}</strong><span>{label}</span></div></div>)}</div>

    <div className="anki-layout">
      <aside className="glass anki-deck-panel"><div className="card-heading"><div><span className="eyebrow">DECKS</span><h3>Apne decks</h3></div><button className="icon-btn small" onClick={() => newDeckRef.current?.focus()} aria-label="Add deck"><Icon name="plus" /></button></div><div className="anki-deck-list">{decks.map(deck => <button key={deck.id} className={selectedDeck === deck.id ? 'active' : ''} onClick={() => chooseDeck(deck.id)}><span><strong>{deck.title}</strong><small>{deck.cardCount} cards {deck.bundled ? '· bundled' : '· my deck'}</small></span>{selectedDeck === deck.id && <Icon name="check" size={16} />}</button>)}</div><form className="anki-new-deck" onSubmit={addDeck}><input ref={newDeckRef} value={newDeckTitle} onChange={event => setNewDeckTitle(event.target.value)} placeholder="Naya deck naam" aria-label="Naya deck naam" /><button className="btn btn-soft" type="submit">Banaye</button></form><label className="anki-daily-limit">Naye cards / din<input type="number" min="1" max="100" value={safeState.settings.newPerDay} onChange={event => update({ ...safeState, settings: { ...safeState.settings, newPerDay: Number(event.target.value) } })} /></label><p className="settings-note">Tano/NIKL data: CC BY-SA 4.0. <a href="/licenses/ANKI-DATA-NOTICE.md" target="_blank" rel="noreferrer">Attribution, changes aur license</a> dekhein.</p></aside>

      <section className="glass anki-workspace">
        <div className="anki-workspace-top"><div><span className="eyebrow">{selectedDeckInfo?.source || 'MY DECK'}</span><h2>{selectedDeckInfo?.title}</h2></div><div className="anki-mode-buttons"><button className={studyMode ? 'active' : ''} onClick={() => setStudyMode(true)}>Study</button><button className={!studyMode ? 'active' : ''} onClick={() => setStudyMode(false)}>Cards</button></div>{selectedDeckInfo?.custom && <button className="btn btn-danger anki-delete-deck" onClick={() => deleteDeck(selectedDeckInfo)}><Icon name="trash" size={16} /> Delete deck</button>}</div>
        {studyMode ? <div className="anki-study">
          {currentCard ? <><div className="anki-card-meta"><span className="status-badge">{currentCard.category || `Level ${currentCard.level || '—'}`}</span><span>{formatDue(safeState.reviews[currentCard.id]?.due)}</span></div><button className={`anki-flashcard ${flipped ? 'flipped' : ''}`} onClick={() => setFlipped(value => !value)}><span className="anki-card-side">{flipped ? 'MEANING' : 'KOREAN'}</span>{!flipped ? <><strong>{currentCard.ko}</strong>{currentCard.roman && <span>{currentCard.roman}</span>}</> : <><strong>{currentCard.english || currentCard.urdu}</strong>{currentCard.english && currentCard.urdu && <span>{currentCard.urdu}</span>}{currentCard.english && currentCard.urdu && <small>{currentCard.english}</small>}</>}<span className="anki-flip-hint">Tap to {flipped ? 'see Korean' : 'reveal meaning'}</span></button><div className="anki-card-actions"><button className="btn btn-secondary" onClick={() => speak(currentCard.ko)}><Icon name="volume" size={17} /> Suno</button><button className="btn btn-soft" onClick={() => setFlipped(value => !value)}>Flip card</button></div>{flipped && <div className="anki-rating"><span>Kitna yaad tha?</span><div><button onClick={() => review(0)}>Again</button><button onClick={() => review(1)}>Hard</button><button className="good" onClick={() => review(2)}>Good</button><button className="easy" onClick={() => review(3)}>Easy</button></div></div>}</> : <div className="empty-state"><Icon name="check" size={28} /><h3>Is deck mein abhi koi card due nahi</h3><p>Naye cards ke liye Cards tab use karein ya doosra deck chuno.</p><button className="btn btn-primary" onClick={() => setStudyMode(false)}>Cards dekhein</button></div>}
        </div> : <div className="anki-library"><div className="anki-library-tools"><label className="search-box"><Icon name="search" size={17} /><input value={query} onChange={event => setQuery(event.target.value)} placeholder="Korean, meaning ya category search…" /></label><button className="btn btn-primary" onClick={() => setShowAdd(true)}><Icon name="plus" size={17} /> Add card</button><button className="btn btn-secondary" onClick={exportDeck}><Icon name="download" size={17} /> CSV</button></div><div className="anki-card-list">{filteredCards.map(card => <div className="anki-list-card" key={card.id}><div><strong>{card.ko}</strong>{card.roman && <span>{card.roman}</span>}<p>{card.english || card.urdu}{card.english && card.urdu ? ` · ${card.urdu}` : ''}</p></div><div className="anki-list-actions">{card.source === 'My card' || safeState.cards.some(item => item.id === card.id) ? <button className="icon-btn small" onClick={() => deleteCard(card)} aria-label={`Delete ${card.ko}`}><Icon name="trash" size={15} /></button> : null}<button className="icon-btn small" onClick={() => speak(card.ko)} aria-label={`Listen ${card.ko}`}><Icon name="volume" size={15} /></button></div></div>)}</div>{filteredCards.length === 0 && <div className="empty-state"><Icon name="search" size={25} /><h3>Kuch nahi mila</h3><p>Doosra search ya naya card add karein.</p></div>}{matchingCards.length > filteredCards.length && <p className="settings-note">Pehle 100 matching results dikh rahe hain. Search se specific word dhoondo.</p>}</div>}
      </section>
    </div>

    {selectedDeckInfo?.id === 'tano-core' && <div className="info-banner anki-license"><Icon name="shield" /><div><strong>Open word data · CC BY-SA 4.0</strong><p>5,671 records Tano word list / National Institute of Korean Language se adapted hain. Example sentences, audio aur images included nahi hain. <a href="https://github.com/iryna-dolid/tano-word-list" target="_blank" rel="noreferrer">Source aur attribution</a>.</p></div></div>}

    {showAdd && <div className="sheet-backdrop" onClick={() => setShowAdd(false)}><section className="word-sheet anki-modal" role="dialog" aria-modal="true" aria-label="Add Anki card" onClick={event => event.stopPropagation()}><div className="sheet-handle" /><div className="sheet-header"><div><span className="eyebrow">NEW CARD</span><h2>Card add karein</h2></div><button className="icon-btn" onClick={() => setShowAdd(false)} aria-label="Close"><Icon name="x" /></button></div><form className="anki-form" onSubmit={addCard}><label>Korean word<input required value={cardForm.ko} onChange={event => setCardForm({ ...cardForm, ko: event.target.value })} placeholder="e.g. 철근" /></label><label>Romanization<input value={cardForm.roman} onChange={event => setCardForm({ ...cardForm, roman: event.target.value })} placeholder="cheol-geun" /></label><label>English meaning<textarea value={cardForm.english} onChange={event => setCardForm({ ...cardForm, english: event.target.value })} placeholder="rebar" /></label><label>Urdu meaning<textarea value={cardForm.urdu} onChange={event => setCardForm({ ...cardForm, urdu: event.target.value })} placeholder="ریبار" /></label><label>Category<input value={cardForm.category} onChange={event => setCardForm({ ...cardForm, category: event.target.value })} placeholder="Civil" /></label><button className="btn btn-primary btn-full" type="submit">Card save karein</button></form></section></div>}

    {showImport && <div className="sheet-backdrop" onClick={() => setShowImport(false)}><section className="word-sheet anki-modal" role="dialog" aria-modal="true" aria-label="Import Anki cards" onClick={event => event.stopPropagation()}><div className="sheet-handle" /><div className="sheet-header"><div><span className="eyebrow">IMPORT</span><h2>Apni Anki file layein</h2></div><button className="icon-btn" onClick={() => setShowImport(false)} aria-label="Close"><Icon name="x" /></button></div><p>CSV, TSV, JSON ya APKG upload karein. Sirf wahi files import karein jin ka aapke paas reuse permission ho; audio/images import nahi honge.</p><input ref={fileRef} type="file" accept=".csv,.tsv,.txt,.json,.apkg" onChange={handleFile} disabled={importBusy} />{importBusy && <p>File parhai ja rahi hai…</p>}{importError && <div className="auth-error" role="alert">{importError}</div>}<div className="anki-import-help"><strong>CSV headers</strong><p>korean, english, romanization, urdu, category, level</p><strong>Backup</strong><p>Apna pehle export kiya hua JSON backup bhi wapis import kar sakte hain.</p></div></section></div>}
  </div>;
}

````

### `src/App.jsx`

````text
import React, { useEffect, useRef, useState } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import { doc, onSnapshot } from 'firebase/firestore';
import {
  lessons,
  roadmap,
  vocabulary,
  practiceQuestions,
  resources,
  dailyPlan,
  interviewPhrases,
  oerModules,
} from './data.js';
import AuthView from './AuthView.jsx';
import AnkiStudio from './AnkiStudio.jsx';
import { ANKI_STORAGE_KEY, DEFAULT_ANKI_STATE, normalizeAnkiState } from './anki.js';
import {
  auth,
  awaitPendingRegistration,
  db,
  ensureUserDocuments,
  handleFirestoreError,
  logoutUser,
  OperationType,
  persistenceReady,
  progressFingerprint,
  progressToUi,
  sanitizeSettings,
  sanitizeTheme,
  saveUserProfile,
  saveUserProgress,
} from './firebase.js';

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: 'home', path: 'dashboard' },
  { id: 'lessons', label: 'Lessons', icon: 'book', path: 'lessons' },
  { id: 'daily', label: '56-day plan', icon: 'calendar', path: 'daily' },
  { id: 'practice', label: 'Practice', icon: 'target', path: 'practice' },
  { id: 'anki', label: 'My Anki', icon: 'layers', path: 'anki' },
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

function reportError(message, error) {
  const code = typeof error?.code === 'string' ? error.code.slice(0, 80) : '';
  console.error(message, { code });
}

function dateKey(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function readStored(key, fallback) {
  try {
    const value = window.localStorage.getItem(key);
    if (!value) return fallback;
    const parsed = JSON.parse(value);
    if (fallback && typeof fallback === 'object' && !Array.isArray(fallback)) {
      const canMerge = parsed && typeof parsed === 'object' && !Array.isArray(parsed);
      return canMerge ? { ...fallback, ...parsed } : fallback;
    }
    if (fallback === null) return parsed ?? fallback;
    return typeof parsed === typeof fallback ? parsed : fallback;
  } catch {
    return fallback;
  }
}

function useStoredState(key, fallback) {
  const [value, setValue] = useState(() => readStored(key, fallback));
  const previousKey = useRef(key);
  useEffect(() => {
    if (previousKey.current !== key) {
      previousKey.current = key;
      setValue(readStored(key, fallback));
      return;
    }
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

function Topbar({ view, theme, cycleTheme, navigate, progress, user, profile, onOpenAuth }) {
  const title = view === 'lesson' ? 'Lesson reader' : NAV_ITEMS.find(item => item.id === view)?.label || 'Settings';
  const displayName = profile?.username || user?.displayName || '';
  const initial = (displayName.trim().charAt(0) || 'A').toUpperCase();
  return <header className="topbar">
    <div className="topbar-title"><span className="mobile-brand"><Brand compact /></span><div><span className="topbar-kicker">KOREAN EPS ACADEMY</span><h2>{title}</h2></div></div>
    <div className="topbar-actions">
      <button className="streak-pill" onClick={() => navigate('roadmap')} title="Your study streak"><Icon name="flame" size={17} /><span>{progress.streak || 1} day streak</span></button>
      <button className="icon-btn theme-toggle" onClick={cycleTheme} aria-label={`Theme: ${theme}. Click to change`} title={`Theme: ${theme}`}><Icon name={THEMES.find(item => item.id === theme)?.icon || 'sun'} /></button>
      {user ? (
        <button className="icon-btn avatar-button" onClick={() => navigate('settings')} aria-label={`Account: ${displayName || 'Learner'}`} title={displayName || 'Account'}>{initial}</button>
      ) : (
        <button className="login-pill" onClick={onOpenAuth}>Login</button>
      )}
    </div>
  </header>;
}

function BottomNav({ view, navigate }) {
  return <nav className="bottom-nav" aria-label="Mobile navigation">
    {NAV_ITEMS.map(item => <button key={item.id} className={view === item.id || (view === 'lesson' && item.id === 'lessons') ? 'active' : ''} onClick={() => navigate(item.path)}><Icon name={item.icon} size={21} /><span>{{ '8-week map': 'Map', '56-day plan': '56 days', 'AI Tutor': 'AI Tutor', 'Interview': 'Interview', 'My Anki': 'Anki' }[item.label] || item.label}</span></button>)}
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

    <section className="vocab-strip-section"><div className="dashboard-section-heading"><div><div className="eyebrow">QUICK REVIEW</div><h2>Aaj ke construction words</h2></div><button className="text-button" onClick={() => navigate('anki')}>My Anki <Icon name="arrow" size={16} /></button></div><div className="vocab-chips">{dailyWords.map(word => <button key={word.ko} className="vocab-chip glass" onClick={() => openWord(word)}><span className="chip-korean">{word.ko}</span><span>{word.roman}</span><small>{word.english}</small></button>)}</div></section>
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
  const finishRef = useRef(false);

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
  }, [seconds, finished, answers, onFinish, questions.length]);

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
    return <div className="view quiz-finish"><div className="finish-card glass"><span className="finish-icon"><Icon name={score >= 70 ? 'sparkles' : 'target'} size={30} /></span><div className="eyebrow">PRACTICE COMPLETE</div><h1>{score >= 70 ? 'Shabash! Achha kaam.' : 'Achhi shuruat — review karein.'}</h1><p>{type === 'listening' ? 'Listening' : type === 'reading' ? 'Reading' : 'Full EPS mock'} set ka score</p><ProgressRing value={score} size={150} label="score" /><div className="finish-score"><strong>{correctCount}/{questions.length}</strong><span>correct answers</span></div><div className="finish-actions"><button className="btn btn-primary" onClick={onRestart}><Icon name="rotate" size={17} /> Dobara practice</button><button className="btn btn-secondary" onClick={onExit}>Practice menu</button></div><p className="finish-note">Yeh original learning questions hain, official EPS-TOPIK questions nahi. Options learning language mein hain; official CBT mein Korean options honge.</p></div></div>;
  }

  return <div className="view quiz-view"><div className="quiz-topbar"><button className="back-link" onClick={onExit}><Icon name="back" size={17} /> Exit</button><div><span className="eyebrow">{type === 'listening' ? 'LISTENING PRACTICE' : type === 'reading' ? 'READING PRACTICE' : 'FULL EPS MOCK'}</span><strong>Question {index + 1} of {questions.length}</strong></div><span className={`timer-pill ${seconds < 60 ? 'urgent' : ''}`}><Icon name="clock" size={16} /> {formatTime(seconds)}</span></div><div className="quiz-progress"><span style={{ width: `${((index + (checked ? 1 : 0)) / questions.length) * 100}%` }} /></div>
    <section className="question-card glass"><div className="question-meta"><span className="status-badge">{current.type === 'listening' ? '듣기 · Listening' : '읽기 · Reading'}</span><button className="text-button" onClick={() => setShowHint(!showHint)}>{showHint ? 'Hide hint' : 'Need a hint?'}</button></div>{showHint && <div className="hint-box"><Icon name="sparkles" size={17} /><span>Pehle Korean text ko dhyan se padho / suno. Numbers, time aur safety words par khas dhyan do.</span></div>}
      {current.type === 'listening' ? <div className="listening-card"><button className="listen-main" onClick={() => speak(current.text)}><span className="listen-icon"><Icon name="headphones" size={28} /></span><span><strong>Audio suniye</strong><small>Browser Korean pronunciation use karta hai</small></span><Icon name="play" size={20} /></button>{(showTranscript || checked) && <div className="transcript"><span>TRANSCRIPT</span><p className="korean-text">{current.text}</p><button className="text-button" onClick={() => speak(current.text)}><Icon name="volume" size={15} /> Dobara suno</button></div>}</div> : <div className="reading-passage"><span className="passage-label">READ THE SENTENCE</span><p className="korean-text">{current.text}</p></div>}
      <h2 className="question-prompt">{current.question}</h2><div className="options-list">{current.options.map((option, optionIndex) => { const isCorrect = optionIndex === current.answer; const isSelected = selected === optionIndex; const state = checked ? isCorrect ? 'correct' : isSelected ? 'wrong' : '' : isSelected ? 'selected' : ''; return <button key={option} className={`option-button ${state}`} disabled={checked} onClick={() => setSelected(optionIndex)}><span className="option-letter">{String.fromCharCode(65 + optionIndex)}</span><span className="option-text">{option}</span>{checked && isCorrect && <Icon name="check" size={19} />}{checked && isSelected && !isCorrect && <Icon name="x" size={19} />}</button>; })}</div>
      {checked && <div className={`answer-feedback ${selected === current.answer ? 'success' : 'error'}`}><span>{selected === current.answer ? <Icon name="check" /> : <Icon name="x" />}</span><div><strong>{selected === current.answer ? 'Sahi jawab!' : 'Thoora sa review karein'}</strong><p>{current.explanation}</p></div></div>}
      <div className="question-actions">{!checked ? <button className="btn btn-primary" disabled={selected === null} onClick={checkAnswer}>Jawab check karein <Icon name="arrow" size={17} /></button> : <button className="btn btn-primary" onClick={nextQuestion}>{index === questions.length - 1 ? 'Score dekhein' : 'Agla question'} <Icon name="arrow" size={17} /></button>}<span className="muted-copy">Answer {index + 1} / {questions.length}</span></div>
    </section></div>;
}

function Practice({ progress, navigate, speak, onFinishQuiz }) {
  const [session, setSession] = useState(null);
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
  return <div className="view"><PageHeader eyebrow="PRACTICE LAB" title="Practice banaiye aapki strength" description="20 reading + 20 listening original practice questions, timed full mock. Word review ab My Anki mein hai." action={<span className="header-count">{practiceQuestions.length} questions</span>} />
    <div className="practice-grid"><button className="practice-option glass" onClick={() => startQuiz('reading')}><span className="practice-option-icon blue"><Icon name="book" size={25} /></span><span className="eyebrow">READING</span><h3>Reading drills</h3><p>Signs, sentences aur short text par 20 original questions · 25 min.</p><span className="practice-option-footer">20 questions <Icon name="arrow" size={17} /></span></button><button className="practice-option glass" onClick={() => startQuiz('listening')}><span className="practice-option-icon purple"><Icon name="headphones" size={25} /></span><span className="eyebrow">LISTENING</span><h3>Listening drills</h3><p>Browser audio ke saath 20 short conversations · 25 min.</p><span className="practice-option-footer">20 questions <Icon name="arrow" size={17} /></span></button><button className="practice-option featured glass" onClick={() => startQuiz('all')}><span className="practice-option-icon orange"><Icon name="target" size={25} /></span><span className="eyebrow">FULL EPS MOCK</span><h3>40-question mock</h3><p>20 reading + 20 listening ka timed mix. Official format ke mutabiq 50 minutes.</p><span className="practice-option-footer">50 min timer <Icon name="arrow" size={17} /></span></button><button className="practice-option glass" onClick={() => navigate('anki')}><span className="practice-option-icon green"><Icon name="layers" size={25} /></span><span className="eyebrow">MY ANKI</span><h3>Word review</h3><p>53 academy words + 5,671 Tano/NIKL words, decks aur import tools.</p><span className="practice-option-footer">Open Anki workspace <Icon name="arrow" size={17} /></span></button></div>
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

function Resources() {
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
      <div className="daily-card-top"><span className="day-number">DAY {String(day.day).padStart(2, '0')}</span><button className={`day-check ${checked ? 'checked' : ''}`} onClick={() => onToggleDay(day.day)} aria-pressed={checked} aria-label={`Mark day ${day.day} ${checked ? 'pending' : 'complete'}`}>{checked ? <Icon name="check" size={16} /> : <span />}</button></div>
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
  const recorderRef = useRef(null);
  const streamRef = useRef(null);
  const chunksRef = useRef([]);
  const audioUrlRef = useRef('');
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
        if (audioUrlRef.current) URL.revokeObjectURL(audioUrlRef.current);
        const nextUrl = URL.createObjectURL(blob);
        audioUrlRef.current = nextUrl;
        setAudioUrl(nextUrl);
        stream.getTracks().forEach(track => track.stop());
      };
      recorder.start(); setRecording(true); setAudioUrl('');
    } catch { notify('Microphone access nahi mila. Browser settings check karein.'); }
  };
  const stopRecording = () => { if (recorderRef.current?.state === 'recording') recorderRef.current.stop(); setRecording(false); };
  useEffect(() => () => {
    if (recorderRef.current?.state === 'recording') recorderRef.current.stop();
    streamRef.current?.getTracks().forEach(track => track.stop());
    if (audioUrlRef.current) URL.revokeObjectURL(audioUrlRef.current);
  }, []);
  return <div className="view"><PageHeader eyebrow="SECOND-ROUND PREPARATION" title="Interview aur skills practice" description="Self-introduction, attitude, tools aur safety — official second-round areas ke mutabiq practice." action={<span className="header-count">{interviewPhrases.length} phrases</span>} />
    <div className="interview-grid"><section className="glass interview-phrase-card"><div className="card-heading"><div><span className="eyebrow">PHRASE {index + 1} / {interviewPhrases.length}</span><h3>Apni awaz mein bolo</h3></div><button className="icon-btn" onClick={() => speak(phrase.ko)} aria-label="Listen to interview phrase"><Icon name="volume" /></button></div><div className="interview-korean">{phrase.ko}</div><p className="dialogue-roman">{phrase.roman}</p><p className="dialogue-urdu">{phrase.urdu}</p><p className="dialogue-note">{phrase.english} · {phrase.note}</p><div className="flashcard-controls"><button className="icon-btn" onClick={() => move(-1)} aria-label="Previous phrase"><Icon name="back" /></button><span>{index + 1} / {interviewPhrases.length}</span><button className="icon-btn" onClick={() => move(1)} aria-label="Next phrase"><Icon name="arrow" /></button></div></section>
      <section className="glass voice-card"><span className="eyebrow">VOICE PRACTICE</span><h3>Aapka self-introduction</h3><p>Apna naam aur background badal kar phrase bolo, phir apni awaz suno.</p><div className="voice-actions"><button className={`btn ${recording ? 'btn-danger' : 'btn-primary'}`} onClick={recording ? stopRecording : startRecording}><Icon name={recording ? 'x' : 'play'} size={17} />{recording ? 'Stop recording' : 'Record my voice'}</button>{audioUrl && <audio controls src={audioUrl} aria-label="Your recorded introduction" />}</div><p className="settings-note">Recording browser mein hi rehti hai; isay kisi server par upload nahi kiya jata.</p></section></div>
    <section className="glass interview-quiz"><div className="card-heading"><div><span className="eyebrow">INTERVIEW DRILL</span><h3>Kya kahenge?</h3></div>{challenge && <span className="status-badge">{score}/{attempts} correct</span>}</div>{!challenge ? <div className="empty-state"><Icon name="chat" size={28} /><h3>Ek chhota challenge</h3><p>Urdu prompt padho aur sahi Korean phrase chuno.</p><button className="btn btn-primary" onClick={makeChallenge}>Challenge shuru karein <Icon name="arrow" size={17} /></button></div> : <><p className="quiz-prompt">{challenge.correct.urdu}</p><div className="options-list">{challenge.options.map((option, optionIndex) => { const isCorrect = option.ko === challenge.correct.ko; const isSelected = selected === option.ko; const state = checked ? isCorrect ? 'correct' : isSelected ? 'wrong' : '' : isSelected ? 'selected' : ''; return <button key={option.ko} className={`option-button ${state}`} disabled={checked} onClick={() => setSelected(option.ko)}><span className="option-letter">{String.fromCharCode(65 + optionIndex)}</span><span className="option-text">{option.ko}<small>{option.english}</small></span>{checked && isCorrect && <Icon name="check" size={19} />}</button>; })}</div>{checked && <div className={`answer-feedback ${selected === challenge.correct.ko ? 'success' : 'error'}`}><div><strong>{selected === challenge.correct.ko ? 'Sahi jawab!' : 'Dobara suno aur practice karo'}</strong><p>{challenge.correct.ko} — {challenge.correct.english}</p></div></div>}<div className="question-actions">{!checked ? <button className="btn btn-primary" disabled={selected === null} onClick={checkChallenge}>Jawab check karein</button> : <button className="btn btn-primary" onClick={makeChallenge}>Agla challenge <Icon name="arrow" size={17} /></button>}</div></>}</section>
    <div className="info-banner"><Icon name="shield" /><div><strong>Official interview bhi verify karein</strong><p>HRD Korea ke mutabiq second round mein physical fitness, interview aur basic skills ho sakte hain. Selection aur visa alag process hain; is page se koi outcome guarantee nahi hota.</p></div></div>
  </div>;
}

function AITutor({ notify, userInitial = 'L' }) {
  const [messages, setMessages] = useState([{ role: 'assistant', content: 'Assalam-o-alaikum! Main aapka Korean tutor hoon. Hangul, grammar, construction words ya interview — kya practice karein? Roman Urdu mein bhi pooch sakte hain.' }]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const chatEndRef = useRef(null);
  useEffect(() => { chatEndRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages, loading]);
  const send = async (text = input) => {
    const clean = text.trim();
    if (!clean || loading) return;
    const nextMessages = [...messages, { role: 'user', content: clean }];
    setMessages(nextMessages); setInput(''); setLoading(true);
    try {
      const response = await fetch('/api/ai/tutor', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ messages: nextMessages }) });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Tutor abhi available nahi hai');
      setMessages([...nextMessages, { role: 'assistant', content: data.reply }]);
      if (data.fallback) notify('Pehla model unavailable tha; doosra study partner use kiya gaya');
    } catch (error) {
      reportError('Tutor request failed:', error);
      setMessages([...nextMessages, { role: 'assistant', content: 'Maaf kijiye, abhi tutor available nahi hai. Dobara try karein.' }]);
    } finally { setLoading(false); }
  };
  const quickPrompts = ['Hangul samjhaiye', 'Rebar ke 5 words dijiye', 'Mock interview shuru karein', 'Urdu mein grammar samjhaiye'];
  return <div className="view tutor-view"><PageHeader eyebrow="AI TUTOR" title="Aapka Korean study partner" description="Roman Urdu, English ya simple Korean mein poochhein. Hangul, grammar aur interview practice karein." />
    <div className="tutor-layout"><section className="glass tutor-chat"><div className="tutor-chat-top"><div><span className="status-dot" /><strong>Korean EPS Tutor</strong><small>Apna sawal yahan likhein</small></div><button className="text-button" onClick={() => setMessages([{ role: 'assistant', content: 'Naya chat shuru. Hangul, grammar, construction words ya interview — kya practice karein?' }])}><Icon name="rotate" size={15} /> Naya chat</button></div><div className="chat-messages" aria-live="polite">{messages.map((message, messageIndex) => <div key={messageIndex} className={`chat-message ${message.role}`}><span className="chat-avatar">{message.role === 'assistant' ? '한' : userInitial}</span><div><p>{message.content}</p></div></div>)}{loading && <div className="chat-message assistant"><span className="chat-avatar">한</span><div className="typing">Tutor soch raha hai…</div></div>}<div ref={chatEndRef} /></div><div className="quick-prompts">{quickPrompts.map(prompt => <button key={prompt} onClick={() => send(prompt)} disabled={loading}>{prompt}</button>)}</div><form className="chat-composer" onSubmit={event => { event.preventDefault(); send(); }}><textarea value={input} onChange={event => setInput(event.target.value)} onKeyDown={event => { if (event.key === 'Enter' && !event.shiftKey) { event.preventDefault(); send(); } }} placeholder="Apna sawal likhein…" rows={2} aria-label="Message AI tutor" /><button className="btn btn-primary" type="submit" disabled={!input.trim() || loading}><Icon name="send" size={18} /> Bhejiye</button></form></section>
</div>
  </div>;
}

function Settings({ theme, setTheme, settings, setSettings, progress, ankiState, onReset, user, profile, onOpenAuth, onLogout }) {
  const displayName = profile?.username || user?.displayName || 'Learner';
  const initial = (displayName.trim().charAt(0) || 'L').toUpperCase();
  return <div className="view"><PageHeader eyebrow="PREFERENCES" title="Settings" description={user ? 'Apna progress apne account mein save hai.' : 'Apna experience personalize karein. Apna account bana kar progress save karein.'} />
    <div className="settings-layout">
      <section className="glass settings-card"><div className="card-heading"><div><span className="eyebrow">ACCOUNT & PROGRESS</span><h3>{user ? 'Apna account' : 'Guest mode'}</h3></div><Icon name="shield" /></div>
        {user ? (
          <>
            <div className="account-summary-row">
              <div className="account-identity">
                <span className="account-avatar-lg">{initial}</span>
                <div>
                  <strong>{displayName}</strong>
                  <small>Apna progress apne account mein save hai</small>
                </div>
              </div>
            </div>
            <button className="btn btn-secondary btn-full" onClick={onLogout}>Log out</button>
            <p className="settings-note">Apne account se apni study progress dobara access kar sakte hain.</p>
          </>
        ) : (
          <>
            <p className="muted-copy" style={{ marginTop: 0 }}>Sirf username aur password se register karein taake aapka progress kabhi lose na ho.</p>
            <button className="btn btn-primary btn-full" onClick={onOpenAuth}>Register / Login karein</button>
          </>
        )}
      </section>
      <section className="glass settings-card"><div className="card-heading"><div><span className="eyebrow">APPEARANCE</span><h3>Theme</h3></div><Icon name="sun" /></div><div className="theme-options">{THEMES.map(item => <button key={item.id} className={theme === item.id ? 'active' : ''} onClick={() => setTheme(item.id)}><span className={`theme-preview ${item.id}`}><i /><i /><i /></span><span><Icon name={item.icon} size={17} />{item.label}</span>{theme === item.id && <Icon name="check" size={16} />}</button>)}</div></section>
      <section className="glass settings-card"><div className="card-heading"><div><span className="eyebrow">STUDY PLAN</span><h3>Daily goal</h3></div><Icon name="clock" /></div><div className="setting-row"><div><strong>Minutes per day</strong><p>Dashboard mein aapka daily rhythm update hoga.</p></div><select value={settings.dailyGoal} onChange={event => setSettings({ ...settings, dailyGoal: Number(event.target.value) })}><option value={30}>30 min</option><option value={45}>45 min</option><option value={60}>60 min</option></select></div><div className="setting-row"><div><strong>Romanization</strong><p>Korean words ke neeche roman spelling dikhayein.</p></div><button className={`toggle ${settings.showRomanization ? 'on' : ''}`} onClick={() => setSettings({ ...settings, showRomanization: !settings.showRomanization })} aria-pressed={settings.showRomanization}><span /></button></div><div className="setting-row"><div><strong>Urdu translations</strong><p>Lessons mein Urdu meanings dikhayein.</p></div><button className={`toggle ${settings.showUrdu ? 'on' : ''}`} onClick={() => setSettings({ ...settings, showUrdu: !settings.showUrdu })} aria-pressed={settings.showUrdu}><span /></button></div></section>
      <section className="glass settings-card"><div className="card-heading"><div><span className="eyebrow">YOUR DATA</span><h3>Progress</h3></div><Icon name="layers" /></div><div className="data-stats"><div><strong>{(progress.completed || []).length}</strong><span>lessons complete</span></div><div><strong>{progress.minutes || 0}</strong><span>minutes studied</span></div><div><strong>{Object.keys(ankiState?.reviews || {}).length}</strong><span>Anki reviews</span></div></div><button className="btn btn-danger" onClick={onReset}><Icon name="trash" size={17} /> Reset all progress</button><p className="settings-note">Is se lessons, streak, quiz score aur Anki reviews reset honge. Apne decks aur cards rahenge.</p></section>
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
  const [theme, setThemeState] = useStoredState('eps-theme', 'light');
  const [settings, setSettingsState] = useStoredState('eps-settings', { dailyGoal: 45, showRomanization: true, showUrdu: true });
  const [progress, setProgressState] = useState(() => readStored('eps-progress', DEFAULT_PROGRESS));
  const [word, setWord] = useState(null);
  const [toast, setToast] = useState('');
  const [authReady, setAuthReady] = useState(false);
  const [user, setUser] = useState(null);
  const ankiStorageKey = user ? `eps-anki-${user.uid}` : ANKI_STORAGE_KEY;
  const [ankiState, setAnkiState] = useStoredState(ankiStorageKey, DEFAULT_ANKI_STATE);
  const [profile, setProfile] = useState(null);
  const [cloudReady, setCloudReady] = useState(false);
  const [guestMode, setGuestMode] = useState(false);
  const [authModalOpen, setAuthModalOpen] = useState(false);

  const toastTimer = useRef(null);
  const saveTimerRef = useRef(null);
  const lastSyncedFingerprintRef = useRef('');
  const latestStateRef = useRef({ theme, settings, progress });

  useEffect(() => {
    latestStateRef.current = { theme, settings, progress };
  }, [theme, settings, progress]);

  // Cache progress per user (only after cloud sync finishes) or guest key so accounts never mix.
  useEffect(() => {
    if (user && !cloudReady) return;
    try {
      const storageKey = user ? `eps-progress-${user.uid}` : 'eps-progress';
      window.localStorage.setItem(storageKey, JSON.stringify(progress));
    } catch {
      // App still works when storage is unavailable.
    }
  }, [progress, user, cloudReady]);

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

  const notify = message => {
    setToast(message);
    window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(''), 3200);
  };

  // Subscribe to persistent Firebase Auth state.
  useEffect(() => {
    let active = true;
    let unsubscribeAuth = () => {};

    persistenceReady.finally(() => {
      if (!active) return;
      unsubscribeAuth = onAuthStateChanged(auth, async (firebaseUser) => {
        if (!active) return;
        window.clearTimeout(saveTimerRef.current);

        if (!firebaseUser) {
          setUser(null);
          setProfile(null);
          setCloudReady(false);
          lastSyncedFingerprintRef.current = '';
          setProgressState(readStored('eps-progress', DEFAULT_PROGRESS));
          setAuthReady(true);
          return;
        }

        setUser(firebaseUser);
        setGuestMode(false);
        setAuthModalOpen(false);
        setAuthReady(true);

        const cachedUserProgress = readStored(`eps-progress-${firebaseUser.uid}`, null);
        const guestProgress = readStored('eps-progress', DEFAULT_PROGRESS);
        const localSeed = cachedUserProgress || guestProgress;

        try {
          await awaitPendingRegistration();
          if (!active) return;
          const { profile: loadedProfile, progress: loadedProgress } = await ensureUserDocuments(
            firebaseUser,
            {
              theme: latestStateRef.current.theme,
              ...latestStateRef.current.settings,
            },
            localSeed,
          );
          if (!active) return;

          setProfile(loadedProfile);
          if (loadedProfile?.theme) setThemeState(sanitizeTheme(loadedProfile.theme));
          setSettingsState(sanitizeSettings(loadedProfile));
          const normalized = progressToUi(loadedProgress);
          lastSyncedFingerprintRef.current = progressFingerprint(normalized);
          setProgressState(normalized);
          setCloudReady(true);

          // Clear guest seed after it has been migrated into the authenticated account.
          if (!cachedUserProgress) {
            try {
              window.localStorage.removeItem('eps-progress');
            } catch {
              // ignore storage errors
            }
          }
        } catch (error) {
          reportError('Failed to sync user profile/progress:', error);
          if (active) {
            setCloudReady(false);
            notify('Progress save temporary unavailable hai — is device par backup rahega.');
          }
        }
      });
    });

    return () => {
      active = false;
      unsubscribeAuth();
      window.clearTimeout(saveTimerRef.current);
    };
  }, []);

  // Keep progress synchronized across tabs/devices while signed in.
  const activeUid = user?.uid;
  useEffect(() => {
    if (!authReady || !activeUid || !cloudReady) return undefined;
    const progressRef = doc(db, 'users', activeUid, 'progress', 'state');

    const unsubscribe = onSnapshot(
      progressRef,
      (snapshot) => {
        if (!snapshot.exists()) return;
        const remote = progressToUi(snapshot.data());
        const remoteFp = progressFingerprint(remote);
        if (remoteFp === lastSyncedFingerprintRef.current) return;
        lastSyncedFingerprintRef.current = remoteFp;
        setProgressState(remote);
      },
      (error) => {
        handleFirestoreError(error, OperationType.GET);
      },
    );

    return unsubscribe;
  }, [authReady, activeUid, cloudReady]);

  // Debounced cloud progress save (skips no-op writes to preserve Firestore quota).
  useEffect(() => {
    if (!activeUid || !cloudReady) return undefined;
    const currentFp = progressFingerprint(progress);
    if (currentFp === lastSyncedFingerprintRef.current) return undefined;

    window.clearTimeout(saveTimerRef.current);
    saveTimerRef.current = window.setTimeout(() => {
      const latestFp = progressFingerprint(latestStateRef.current.progress);
      if (latestFp === lastSyncedFingerprintRef.current) return;
      saveUserProgress(activeUid, latestStateRef.current.progress)
        .then(() => {
          lastSyncedFingerprintRef.current = latestFp;
        })
        .catch((error) => {
          reportError('Progress sync failed:', error);
          notify('Progress save nahi ho saka — dobara try karein.');
        });
    }, 1000);

    return () => window.clearTimeout(saveTimerRef.current);
  }, [progress, activeUid, cloudReady]);

  const setTheme = (nextTheme) => {
    const safe = sanitizeTheme(nextTheme);
    setThemeState(safe);
    if (activeUid && cloudReady) {
      saveUserProfile(activeUid, { theme: safe }).catch((error) => {
        reportError('Theme sync failed:', error);
      });
    }
  };

  const setSettings = (nextSettings) => {
    const safe = sanitizeSettings(nextSettings);
    setSettingsState(safe);
    if (activeUid && cloudReady) {
      saveUserProfile(activeUid, safe).catch((error) => {
        reportError('Settings sync failed:', error);
      });
    }
  };

  const setProgress = (updater) => {
    setProgressState(updater);
  };

  const navigate = path => { window.location.hash = `#/${path}`; if (currentRoute() === path) setRoute(path); };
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
      setProgress(previous => ({ ...previous, completed: (previous.completed || []).filter(id => id !== lesson.id) }));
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
      setProgress(previous => {
        const isDone = previous.weekChecks?.[`week-${week}`] || allTaskKeys.every(taskKey => previous.weekChecks?.[taskKey]);
        const nextChecks = { ...(previous.weekChecks || {}) };
        if (isDone) { delete nextChecks[`week-${week}`]; allTaskKeys.forEach(taskKey => delete nextChecks[taskKey]); }
        else { nextChecks[`week-${week}`] = true; allTaskKeys.forEach(taskKey => { nextChecks[taskKey] = true; }); }
        return { ...previous, weekChecks: nextChecks };
      });
      return;
    }
    setProgress(previous => {
      const nextChecks = { ...(previous.weekChecks || {}), [key]: !previous.weekChecks?.[key] };
      const week = key.split('-')[0];
      if (!nextChecks[key]) delete nextChecks[`week-${week}`];
      return { ...previous, weekChecks: nextChecks };
    });
  };
  const toggleDay = day => {
    const key = String(day);
    const current = Boolean(progress.dayChecks?.[key] ?? progress.dayChecks?.[day]);
    const nextValue = !current;
    setProgress(previous => {
      const dayChecks = { ...(previous.dayChecks || {}) };
      if (nextValue) dayChecks[key] = true;
      else {
        delete dayChecks[key];
        delete dayChecks[day];
      }
      return { ...previous, dayChecks };
    });
    if (nextValue) markStudying(5);
    notify(nextValue ? `Day ${day} complete — achhi consistency!` : `Day ${day} pending mark hua`);
  };
  const resetProgress = () => {
    if (window.confirm('Poora progress reset karna hai? Isse lessons, streak, scores aur Anki reviews clear honge; decks aur cards rahenge.')) {
      setProgress(DEFAULT_PROGRESS);
      setAnkiState(previous => normalizeAnkiState({ ...previous, reviews: {}, newCardLog: {} }));
      notify('Progress reset ho gayi');
    }
  };
  const handleLogout = async () => {
    window.clearTimeout(saveTimerRef.current);
    try {
      await logoutUser();
      setGuestMode(false);
      notify('Logged out successfully');
    } catch (error) {
      reportError('Logout error:', error);
      notify('Log out nahi ho saka. Dobara try karein.');
    }
  };
  const handleAuthSuccess = (result, action) => {
    if (result?.profile) setProfile(result.profile);
    if (result?.progress) {
      const normalized = progressToUi(result.progress);
      lastSyncedFingerprintRef.current = progressFingerprint(normalized);
      setProgressState(normalized);
    }
    setAuthModalOpen(false);
    setGuestMode(false);
    notify(action === 'register' ? 'Account ban gaya! Progress safe hai.' : 'Welcome back!');
  };
  const cycleTheme = () => setTheme(THEMES[(THEMES.findIndex(item => item.id === theme) + 1) % THEMES.length].id);

  if (!authReady) {
    return <div className="auth-loading-shell">
      <div className="ambient ambient-one" /><div className="ambient ambient-two" />
      <div className="auth-loading-card glass">
        <span className="brand-mark"><span>한</span><i /></span>
        <span>Progress load ho raha hai…</span>
      </div>
    </div>;
  }

  if (!user && !guestMode) {
    return <AuthView
      initialMode="login"
      onSuccess={handleAuthSuccess}
      onSkipGuest={() => setGuestMode(true)}
      initialPrefs={{ theme, ...settings }}
      localProgress={progress}
    />;
  }

  const [view, param] = route.split('/');
  const completedCount = (progress.completed || []).length;
  const planPercent = Math.round((completedCount / lessons.length) * 100);

  const userInitial = ((profile?.username || user?.displayName || '').trim().charAt(0) || 'L').toUpperCase();

  let content;
  if (view === 'lesson') content = <LessonDetail id={param} progress={progress} navigate={navigate} openWord={openWord} speak={speak} settings={settings} onToggleComplete={toggleComplete} />;
  else if (view === 'lessons') content = <Lessons progress={progress} navigate={navigate} />;
  else if (view === 'daily') content = <DailyPlan progress={progress} navigate={navigate} onToggleDay={toggleDay} speak={speak} settings={settings} />;
  else if (view === 'practice') content = <Practice progress={progress} navigate={navigate} speak={speak} onFinishQuiz={score => setProgress(previous => ({ ...previous, quizBest: Math.max(previous.quizBest || 0, score) }))} />;
  else if (view === 'anki') content = <AnkiStudio state={ankiState} onChange={setAnkiState} notify={notify} speak={speak} Icon={Icon} />;
  else if (view === 'interview') content = <Interview speak={speak} notify={notify} />;
  else if (view === 'tutor') content = <AITutor notify={notify} userInitial={userInitial} />;
  else if (view === 'roadmap') content = <Roadmap progress={progress} navigate={navigate} onToggleWeek={toggleWeek} />;
  else if (view === 'resources') content = <Resources />;
  else if (view === 'settings') content = <Settings theme={theme} setTheme={setTheme} settings={settings} setSettings={setSettings} progress={progress} ankiState={ankiState} onReset={resetProgress} user={user} profile={profile} onOpenAuth={() => setAuthModalOpen(true)} onLogout={handleLogout} />;
  else content = <Dashboard progress={progress} settings={settings} navigate={navigate} openWord={openWord} />;

  return <div className="app-shell">
    <div className="ambient ambient-one" /><div className="ambient ambient-two" />
    <Sidebar view={view} navigate={navigate} />
    <div className="main-column"><Topbar view={view} theme={theme} cycleTheme={cycleTheme} navigate={navigate} progress={progress} user={user} profile={profile} onOpenAuth={() => setAuthModalOpen(true)} /><main className="main-content" key={route}>{content}</main></div>
    <BottomNav view={view} navigate={navigate} />
    <WordSheet word={word} onClose={() => setWord(null)} speak={speak} />
    {authModalOpen && <AuthView isModal initialMode="login" onSuccess={handleAuthSuccess} onClose={() => setAuthModalOpen(false)} initialPrefs={{ theme, ...settings }} localProgress={progress} />}
    {toast && <div className="toast" role="status"><Icon name="check" size={17} />{toast}</div>}
    <div className="sr-only" aria-live="polite">Plan progress {planPercent} percent</div>
  </div>;
}

````

### `src/AuthView.jsx`

````text
import React, { useState } from 'react';
import {
  friendlyAuthError,
  loginWithGoogle,
  loginWithUsername,
  registerWithUsername,
  validateUsernameInput,
} from './firebase.js';

export default function AuthView({
  initialMode = 'login',
  onSuccess,
  onSkipGuest,
  isModal = false,
  onClose,
  initialPrefs,
  localProgress,
}) {
  const [mode, setMode] = useState(initialMode);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const switchMode = (nextMode) => {
    setMode(nextMode);
    setError('');
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');

    const check = validateUsernameInput(username);
    if (!check.ok) {
      setError(check.error);
      return;
    }
    if (mode === 'register' && password.length < 6) {
      setError('Password kam az kam 6 characters ka hona chahiye.');
      return;
    }
    if (mode === 'login' && !password) {
      setError('Apna password likhein.');
      return;
    }

    setBusy(true);
    try {
      if (mode === 'register') {
        const result = await registerWithUsername(check.normalized, password, initialPrefs, localProgress);
        onSuccess?.(result, 'register');
      } else {
        const user = await loginWithUsername(check.normalized, password);
        onSuccess?.({ user }, 'login');
      }
    } catch (err) {
      setError(friendlyAuthError(err));
    } finally {
      setBusy(false);
    }
  };

  const handleGoogle = async () => {
    setError('');
    setBusy(true);
    try {
      const user = await loginWithGoogle();
      onSuccess?.({ user }, 'google');
    } catch (err) {
      setError(friendlyAuthError(err));
    } finally {
      setBusy(false);
    }
  };

  const card = (
    <section
      className={`auth-card glass ${isModal ? 'auth-card-modal' : ''}`}
      role={isModal ? 'dialog' : 'region'}
      aria-modal={isModal ? 'true' : undefined}
      aria-label={mode === 'register' ? 'Create account' : 'Sign in'}
      onClick={(event) => event.stopPropagation()}
    >
      {isModal && onClose && (
        <button className="icon-btn auth-close" onClick={onClose} aria-label="Close login">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
            <path d="m6 6 12 12M18 6 6 18" />
          </svg>
        </button>
      )}

      <div className="auth-brand">
        <span className="brand-mark"><span>한</span><i /></span>
        <div>
          <strong>Korean EPS Academy</strong>
          <small>PERSONAL STUDY ACCOUNT</small>
        </div>
      </div>

      <div className="auth-heading">
        <h1>{mode === 'register' ? 'Apna account banayein' : 'Wapas khush aamdeed'}</h1>
        <p>
          {mode === 'register'
            ? 'Username aur password se apna progress save karein. Google se bhi sign in kar sakte hain.'
            : 'Apne username aur password se login karein aur apni study progress dobara access karein.'}
        </p>
      </div>

      <div className="auth-tabs" role="tablist" aria-label="Authentication mode">
        <button
          type="button"
          role="tab"
          aria-selected={mode === 'login'}
          className={mode === 'login' ? 'active' : ''}
          onClick={() => switchMode('login')}
        >
          Login
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={mode === 'register'}
          className={mode === 'register' ? 'active' : ''}
          onClick={() => switchMode('register')}
        >
          Register
        </button>
      </div>

      <form className="auth-form" onSubmit={handleSubmit} noValidate>
        <label className="auth-field">
          <span>Username</span>
          <input
            type="text"
            autoComplete="username"
            autoCapitalize="none"
            spellCheck="false"
            maxLength={24}
            placeholder="e.g. ahmed_khan"
            value={username}
            onChange={(event) => setUsername(event.target.value)}
            disabled={busy}
            required
          />
          <small>3–24 chars · letters, numbers, underscore (_)</small>
        </label>

        <label className="auth-field">
          <span>Password</span>
          <div className="auth-input-wrap">
            <input
              type={showPassword ? 'text' : 'password'}
              autoComplete={mode === 'register' ? 'new-password' : 'current-password'}
              maxLength={128}
              placeholder={mode === 'register' ? 'Kam az kam 6 characters' : 'Apna password likhein'}
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              disabled={busy}
              required
            />
            <button
              type="button"
              className="auth-pw-toggle"
              onClick={() => setShowPassword((value) => !value)}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? 'Hide' : 'Show'}
            </button>
          </div>
        </label>

        {error && (
          <div className="auth-error" role="alert">
            {error}
          </div>
        )}

        <button className="btn btn-primary btn-full auth-submit" type="submit" disabled={busy}>
          {busy
            ? mode === 'register'
              ? 'Account ban raha hai…'
              : 'Login ho raha hai…'
            : mode === 'register'
              ? 'Create account'
              : 'Login'}
        </button>
      </form>

      <div className="auth-divider"><span>ya</span></div>

      <button className="btn btn-secondary btn-full btn-google" type="button" onClick={handleGoogle} disabled={busy}>
        <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
          <path fill="#4285F4" d="M21.8 12.23c0-.68-.06-1.36-.18-2.01H12v3.81h5.5a4.7 4.7 0 0 1-2.04 3.09v2.56h3.3c1.93-1.78 3.04-4.4 3.04-7.45z" />
          <path fill="#34A853" d="M12 22c2.76 0 5.07-.91 6.76-2.47l-3.3-2.56c-.91.61-2.08.97-3.46.97-2.66 0-4.91-1.8-5.72-4.21H2.87v2.64A10 10 0 0 0 12 22z" />
          <path fill="#FBBC05" d="M6.28 13.73a6 6 0 0 1 0-3.46V7.63H2.87a10 10 0 0 0 0 8.74l3.41-2.64z" />
          <path fill="#EA4335" d="M12 6.06c1.5 0 2.85.52 3.91 1.53l2.93-2.93C17.07 2.98 14.76 2 12 2A10 10 0 0 0 2.87 7.63l3.41 2.64C7.09 7.86 9.34 6.06 12 6.06z" />
        </svg>
        Continue with Google
      </button>

      <div className="auth-footnote">
        <span>Apna account use karke apni study progress dobara access karein.</span>
        {!isModal && onSkipGuest && (
          <button type="button" className="text-button auth-guest-link" onClick={onSkipGuest} disabled={busy}>
            Abhi guest mode mein dekhein →
          </button>
        )}
      </div>
    </section>
  );

  if (isModal) {
    return (
      <div className="auth-backdrop" onClick={onClose}>
        {card}
      </div>
    );
  }

  return (
    <div className="auth-screen">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      {card}
    </div>
  );
}

````

### `src/ErrorBoundary.jsx`

````text
import React from 'react';

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error) {
    // Only retain the deliberately sanitized Firestore payload. Other error
    // messages can contain account details and must not enter error reporting.
    let message = '';
    if (error instanceof Error) {
      try {
        const parsed = JSON.parse(error.message);
        if (parsed?.error === 'Progress sync failed') {
          message = JSON.stringify({
            error: parsed.error,
            operationType: parsed.operationType,
            ...(typeof parsed.code === 'string' ? { code: parsed.code.slice(0, 80) } : {}),
          });
        }
      } catch {
        // Unexpected errors use the generic recovery screen below.
      }
    }
    return { hasError: true, message };
  }

  componentDidCatch() {
    console.error('App error boundary caught an unexpected error.');
  }

  render() {
    if (!this.state.hasError) {
      return this.props.children;
    }

    let friendly = 'Page load karte waqt error aa gaya. Reload karke dobara try karein.';
    try {
      const parsed = JSON.parse(this.state.message);
      if (parsed?.error) {
        friendly = parsed.code === 'permission-denied'
          ? 'Account access denied. Dobara sign in karke try karein.'
          : 'Progress sync mein masla aa gaya. Dobara sign in karke try karein.';
      }
    } catch {
      // Keep the generic message for non-Firestore errors.
    }

    return (
      <div className="error-boundary-shell">
        <div className="error-boundary-card glass">
          <span className="brand-mark"><span>한</span><i /></span>
          <div className="eyebrow">APP RECOVERY</div>
          <h1>Oops, thora masla aa gaya</h1>
          <p>{friendly}</p>
          <button
            className="btn btn-primary"
            onClick={() => window.location.reload()}
          >
            App reload karein
          </button>
        </div>
      </div>
    );
  }
}

````

### `src/anki.js`

````text
import { ankiWords } from './ankiData.js';
import { vocabulary } from './data.js';

export const ANKI_STORAGE_KEY = 'eps-anki-v3';
export const DAY_MS = 24 * 60 * 60 * 1000;
export const DEFAULT_ANKI_STATE = {
  decks: [],
  cards: [],
  reviews: {},
  // The first review of a new card is logged so newPerDay is a real daily limit.
  newCardLog: {},
  settings: { newPerDay: 20 },
};

export const BUNDLED_DECKS = [
  {
    id: 'tano-core',
    title: 'Korean Core · 5,671 words',
    description: 'Tano / NIKL adapted word list with English glosses and levels.',
    source: 'Tano word list / National Institute of Korean Language',
    license: 'CC BY-SA 4.0',
    bundled: true,
  },
  {
    id: 'eps-starter',
    title: 'EPS Starter · academy words',
    description: 'Original daily, workplace, safety and civil vocabulary.',
    source: 'Korean EPS Academy',
    license: 'Original academy content',
    bundled: true,
  },
];

const tanoCards = ankiWords.map(([id, ko, roman, english, level, category, pos]) => ({
  id: `tano:${id}`,
  deckId: 'tano-core',
  ko,
  roman,
  english,
  level: Number(level),
  category,
  pos,
  source: 'Tano / NIKL',
  license: 'CC BY-SA 4.0',
}));

const starterCards = vocabulary.map((word, index) => ({
  id: `starter:${index}`,
  deckId: 'eps-starter',
  ko: word.ko,
  roman: word.roman,
  urdu: word.urdu,
  english: word.english,
  category: word.category,
  source: 'Korean EPS Academy',
}));

export const bundledCards = [...tanoCards, ...starterCards];
const bundledCardIds = new Set(bundledCards.map(card => card.id));
const bundledDeckIds = new Set(BUNDLED_DECKS.map(deck => deck.id));

const text = (value, max = 500) => String(value ?? '').replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, '').trim().slice(0, max);
const number = (value, fallback = 0, min = 0, max = Number.MAX_SAFE_INTEGER) => {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? Math.min(max, Math.max(min, parsed)) : fallback;
};

export function ankiDateKey(timestamp = Date.now()) {
  const date = new Date(timestamp);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function normalizeAnkiState(raw) {
  const source = raw && typeof raw === 'object' && !Array.isArray(raw) ? raw : {};
  const decks = [];
  const deckIds = new Set();
  if (Array.isArray(source.decks)) {
    for (const deck of source.decks.slice(0, 30)) {
      if (!deck || typeof deck !== 'object') continue;
      const id = text(deck.id || `custom-${decks.length}`, 100);
      if (!id || deckIds.has(id) || bundledDeckIds.has(id)) continue;
      deckIds.add(id);
      decks.push({
        id,
        title: text(deck.title || 'My deck', 100),
        description: text(deck.description || '', 300),
        source: text(deck.source || 'User deck', 200),
        license: text(deck.license || 'User-provided content — verify license', 200),
        custom: true,
      });
    }
  }
  const validDeckIds = new Set(decks.map(deck => deck.id));
  const cards = [];
  const cardIds = new Set();
  if (Array.isArray(source.cards)) {
    for (const card of source.cards.slice(0, 10000)) {
      if (!card || typeof card !== 'object') continue;
      const id = text(card.id || `custom-${cards.length}`, 150);
      const deckId = text(card.deckId, 100);
      if (!id || cardIds.has(id) || bundledCardIds.has(id) || !validDeckIds.has(deckId)) continue;
      const normalized = {
        id,
        deckId,
        ko: text(card.ko || card.front, 500),
        roman: text(card.roman || card.romanization, 200),
        english: text(card.english || card.back, 1000),
        urdu: text(card.urdu, 1000),
        category: text(card.category || card.tags, 200),
        level: number(card.level, 0, 0, 20),
        source: text(card.source || 'User import', 200),
        license: text(card.license || 'User-provided content — verify license', 200),
      };
      if (!normalized.ko || (!normalized.english && !normalized.urdu)) continue;
      cardIds.add(id);
      cards.push(normalized);
    }
  }

  const reviews = {};
  if (source.reviews && typeof source.reviews === 'object' && !Array.isArray(source.reviews)) {
    for (const [key, value] of Object.entries(source.reviews).slice(0, 10000)) {
      const id = text(key, 150);
      if (!id || id === '__proto__' || !value || typeof value !== 'object' || Array.isArray(value)) continue;
      reviews[id] = {
        due: number(value.due, 0, 0),
        ease: number(value.ease, 2.5, 1.3, 3),
        interval: number(value.interval, 0, 0, 36500),
        reps: number(value.reps, 0, 0, 100000),
        lapses: number(value.lapses, 0, 0, 100000),
        lastReview: number(value.lastReview, 0, 0),
      };
    }
  }

  const newCardLog = {};
  if (source.newCardLog && typeof source.newCardLog === 'object' && !Array.isArray(source.newCardLog)) {
    for (const [key, value] of Object.entries(source.newCardLog).slice(0, 10000)) {
      const id = text(key, 150);
      if (!id || id === '__proto__' || !value || typeof value !== 'object') continue;
      const deckId = text(value.deckId, 100);
      const date = text(value.date, 10);
      if (!deckId || !/^\d{4}-\d{2}-\d{2}$/.test(date)) continue;
      newCardLog[id] = { deckId, date };
    }
  }

  return {
    decks,
    cards,
    reviews,
    newCardLog,
    settings: { newPerDay: number(source.settings?.newPerDay, 20, 1, 100) },
  };
}

export function getAllDecks(state) {
  const safe = normalizeAnkiState(state);
  const bundled = BUNDLED_DECKS.map(deck => ({
    ...deck,
    cardCount: bundledCards.filter(card => card.deckId === deck.id).length,
  }));
  const custom = safe.decks.map(deck => ({
    ...deck,
    cardCount: safe.cards.filter(card => card.deckId === deck.id).length,
  }));
  return [...bundled, ...custom];
}

export function getDeckCards(state, deckId) {
  const safe = normalizeAnkiState(state);
  if (deckId === 'tano-core' || deckId === 'eps-starter') {
    return bundledCards.filter(card => card.deckId === deckId);
  }
  return safe.cards.filter(card => card.deckId === deckId);
}

export function getCardById(state, cardId) {
  return bundledCards.find(card => card.id === cardId) || normalizeAnkiState(state).cards.find(card => card.id === cardId);
}

export function makeId(prefix = 'custom') {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

export function rateCard(previous, rating, now = Date.now()) {
  const old = previous && typeof previous === 'object' ? previous : {};
  const ease = number(old.ease, 2.5, 1.3, 3);
  const interval = number(old.interval, 0, 0, 36500);
  const reps = number(old.reps, 0, 0, 100000);
  const lapses = number(old.lapses, 0, 0, 100000);
  const safeRating = Math.max(0, Math.min(3, Number(rating) || 0));
  let nextEase = ease;
  let nextInterval = interval;
  let nextReps = reps + 1;
  let nextLapses = lapses;
  let delay = DAY_MS;

  if (safeRating === 0) {
    nextEase = Math.max(1.3, ease - 0.2);
    nextInterval = 0;
    nextReps = 0;
    nextLapses += 1;
    delay = 10 * 60 * 1000;
  } else if (safeRating === 1) {
    nextEase = Math.max(1.3, ease - 0.15);
    nextInterval = reps === 0 ? 1 : Math.max(1, Math.round(interval * 1.2));
  } else if (safeRating === 2) {
    nextInterval = reps === 0 ? 1 : reps === 1 ? 3 : Math.max(2, Math.round(interval * ease));
  } else {
    nextEase = Math.min(3, ease + 0.15);
    nextInterval = reps === 0 ? 4 : reps === 1 ? 6 : Math.max(3, Math.round(interval * (ease + 0.15)));
  }
  nextInterval = Math.min(36500, nextInterval);
  return {
    due: safeRating === 0 ? now + delay : now + nextInterval * DAY_MS,
    ease: Number(nextEase.toFixed(2)),
    interval: nextInterval,
    reps: nextReps,
    lapses: nextLapses,
    lastReview: now,
  };
}

// Review a card and, on its first review, record it against today's new-card allowance.
export function reviewCard(state, cardId, rating, now = Date.now()) {
  const safe = normalizeAnkiState(state);
  const card = getCardById(safe, cardId);
  if (!card) return safe;
  const previous = safe.reviews[cardId];
  const reviews = { ...safe.reviews, [cardId]: rateCard(previous, rating, now) };
  const newCardLog = { ...safe.newCardLog };
  if (!previous?.lastReview) {
    newCardLog[cardId] = { deckId: card.deckId, date: ankiDateKey(now) };
  }
  return normalizeAnkiState({ ...safe, reviews, newCardLog });
}

export function getAnkiQueue(state, deckId, now = Date.now()) {
  const safe = normalizeAnkiState(state);
  const cards = getDeckCards(safe, deckId);
  const due = [];
  const fresh = [];
  for (const card of cards) {
    const review = safe.reviews[card.id];
    if (!review || !review.lastReview) fresh.push(card);
    else if (review.due <= now) due.push({ card, review });
  }
  due.sort((a, b) => a.review.due - b.review.due);

  const today = ankiDateKey(now);
  const cardIds = new Set(cards.map(card => card.id));
  const introducedToday = new Set();
  // Explicit log entries are authoritative for new reviews made by this version.
  for (const [cardId, entry] of Object.entries(safe.newCardLog)) {
    if (cardIds.has(cardId) && entry.deckId === deckId && entry.date === today) introducedToday.add(cardId);
  }
  // Conservative migration for backups made before newCardLog was added: a card
  // reviewed today without a log entry may have been introduced today.
  for (const card of cards) {
    const review = safe.reviews[card.id];
    if (review?.lastReview && !safe.newCardLog[card.id] && ankiDateKey(review.lastReview) === today) {
      introducedToday.add(card.id);
    }
  }
  const newLimit = Math.max(1, Number(safe.settings?.newPerDay) || 20);
  const remainingNew = Math.max(0, newLimit - introducedToday.size);
  return [...due.map(item => item.card), ...fresh.slice(0, remainingNew)];
}

export function getAnkiStats(state, deckId, now = Date.now()) {
  const safe = normalizeAnkiState(state);
  const cards = getDeckCards(safe, deckId);
  let due = 0;
  let fresh = 0;
  let reviewed = 0;
  for (const card of cards) {
    const review = safe.reviews[card.id];
    if (!review || !review.lastReview) fresh += 1;
    else {
      reviewed += 1;
      if (review.due <= now) due += 1;
    }
  }
  return { total: cards.length, due, fresh, reviewed };
}

// Merge a JSON backup without leaving reviews attached to old card IDs.
// Existing decks with the same title are reused; all imported cards get fresh IDs.
export function mergeAnkiBackup(currentRaw, backupRaw) {
  const next = normalizeAnkiState(currentRaw);
  const incoming = normalizeAnkiState(backupRaw);
  if (!incoming.decks.length && !incoming.cards.length && !Object.keys(incoming.reviews).length) {
    throw new Error('Backup mein koi valid Anki deck, card ya review nahi mila.');
  }

  const deckIdMap = new Map();
  const decksByTitle = new Map(next.decks.map(deck => [deck.title.toLowerCase(), deck]));
  for (const deck of incoming.decks) {
    const titleKey = deck.title.toLowerCase();
    let target = decksByTitle.get(titleKey);
    if (!target) {
      if (next.decks.length >= 30) throw new Error('Custom deck limit 30 hai. Pehle kuch decks delete karein.');
      target = { ...deck, id: makeId('deck') };
      next.decks.push(target);
      decksByTitle.set(titleKey, target);
    }
    deckIdMap.set(deck.id, target.id);
  }

  const cardIdMap = new Map();
  for (const card of incoming.cards) {
    const deckId = deckIdMap.get(card.deckId);
    if (!deckId) continue;
    if (next.cards.length >= 10000) throw new Error('Custom card limit 10,000 hai. Pehle kuch cards delete karein.');
    const id = makeId('card');
    cardIdMap.set(card.id, id);
    next.cards.push({ ...card, id, deckId });
  }

  const remapCardId = id => cardIdMap.get(id) || (bundledCardIds.has(id) ? id : null);
  for (const [oldId, review] of Object.entries(incoming.reviews)) {
    const id = remapCardId(oldId);
    if (id) next.reviews[id] = review;
  }
  for (const [oldId, entry] of Object.entries(incoming.newCardLog)) {
    const id = remapCardId(oldId);
    if (!id) continue;
    next.newCardLog[id] = { ...entry, deckId: deckIdMap.get(entry.deckId) || entry.deckId };
  }
  return normalizeAnkiState(next);
}

export function formatDue(timestamp) {
  if (!timestamp) return 'New';
  const diff = timestamp - Date.now();
  if (diff <= 0) return 'Due now';
  if (diff < 60 * 60 * 1000) return `In ${Math.max(1, Math.round(diff / 60000))} min`;
  if (diff < DAY_MS) return `In ${Math.round(diff / 3600000)} h`;
  return `In ${Math.round(diff / DAY_MS)} days`;
}

````

### `src/ankiData.js`

````text
// Adapted word data from iryna-dolid/tano-word-list (5,671 cards).
// Source: National Institute of Korean Language dictionaries; see licenses/Tano-ATTRIBUTION.md.
// Adapted data is CC BY-SA 4.0. Fields: id, Korean, romanization, English gloss, level, category, part of speech.
export const ankiWords = [
  ["kd:73277","하다","hada","to do",1,"everyday-verbs","verb"],
  ["kd:60931","나","na","I / me",1,"little-words","pronoun"],
  ["kd:62835","것","geot","thing",1,"little-words","dependent noun"],
  ["kd:68797","있다","itda","to have / there is",1,"everyday-verbs","adjective"],
  ["kd:89858","되다","doeda","to become",1,"everyday-verbs","verb"],
  ["kd:61190","보다","boda","to see",1,"everyday-verbs","verb"],
  ["ph:14","보고 싶어요","bogo sipeoyo","I miss you",1,"phrases","phrase"],
  ["kd:62331","거","geo","thing (spoken)",1,"little-words","dependent noun"],
  ["kd:68796","있다","itda","to stay (somewhere)",1,"everyday-verbs","verb"],
  ["kd:89917","없다","eopda","to not exist (not have)",1,"everyday-verbs","adjective"],
  ["kd:17182","우리","uri","we",1,"little-words","pronoun"],
  ["kd:82136","주다","juda","to give",1,"everyday-verbs","verb"],
  ["ph:17","이거 주세요","igeo juseyo","this one, please",1,"restaurant|phrases","phrase"],
  ["kd:58161","사람","saram","person",1,"people","noun"],
  ["kd:27500","가다","gada","to go",1,"everyday-verbs","verb"],
  ["kd:26878","아니다","anida","to not be",1,"everyday-verbs","adjective"],
  ["kd:89445","알다","alda","to know",1,"everyday-verbs|thinking","verb"],
  ["ph:22","알겠어요","algesseoyo","got it",1,"phrases","phrase"],
  ["kd:62250","그","geu","he / that one",1,"little-words","pronoun"],
  ["kd:61178","그렇다","geureota","so / like that",1,"little-words","adjective"],
  ["kd:71372","안","an","not",1,"little-words","adverb"],
  ["kd:69514","오다","oda","to come",1,"everyday-verbs","verb"],
  ["kd:27260","말","mal","words (speech)",1,"talking","noun"],
  ["kd:62076","같다","gatda","same / alike",1,"describing","adjective"],
  ["kd:79033","좋다","jota","good",1,"feelings","adjective"],
  ["kd:73278","한","han","one (native, + noun)",1,"numbers","determiner"],
  ["kd:74123","때","ttae","time (when)",1,"time","noun"],
  ["kd:64390","너","neo","you (informal)",1,"little-words","pronoun"],
  ["kd:43883","그","geu","that / the",1,"little-words","determiner"],
  ["kd:26829","더","deo","more",1,"how-much","adverb"],
  ["kd:29712","모르다","moreuda","to not know",1,"everyday-verbs|thinking","verb"],
  ["ph:23","모르겠어요","moreugesseoyo","I’m not sure",1,"phrases","phrase"],
  ["kd:31953","그것","geugeot","that thing / it",1,"little-words","pronoun"],
  ["kd:58939","잘","jal","well",1,"how-much","adverb"],
  ["kd:26823","년","nyeon","year (counter)",1,"numbers|months","dependent noun"],
  ["kd:70482","어떻다","eotteota","how (is it)",1,"questions","adjective"],
  ["kd:66636","받다","batda","to receive",1,"everyday-verbs","verb"],
  ["kd:84991","뭐","mwo","what (colloquial)",1,"questions","pronoun"],
  ["kd:75798","좀","jom","a little",1,"how-much","adverb"],
  ["kd:71358","집","jip","house",1,"home","noun"],
  ["kd:58176","다","da","all / everything",1,"how-much","adverb"],
  ["kd:17863","여기","yeogi","here",1,"little-words","pronoun"],
  ["kd:69295","많다","manta","many (a lot)",1,"how-much","adjective"],
  ["kd:69296","말다","malda","to stop (not do)",1,"everyday-verbs","verb"],
  ["kd:62841","시간","sigan","time",1,"numbers","noun"],
  ["kd:62233","나오다","naoda","to come out",1,"everyday-verbs","verb"],
  ["kd:71214","저","jeo","that (over there)",1,"little-words","pronoun"],
  ["kd:74104","듣다","deutda","to listen (hear)",1,"everyday-verbs","verb"],
  ["kd:62078","누구","nugu","who",1,"questions","pronoun"],
  ["kd:60317","만들다","mandeulda","to make",1,"everyday-verbs","verb"],
  ["kd:66586","크다","keuda","big",1,"describing","adjective"],
  ["kd:20279","하나","hana","one (native)",1,"numbers","numeral"],
  ["kd:69579","살다","salda","to live",1,"everyday-verbs","verb"],
  ["kd:66246","문제","munje","problem",1,"school","noun"],
  ["kd:58145","씨","ssi","Mr. / Ms. (after name)",1,"little-words","dependent noun"],
  ["kd:58272","먹다","meokda","to eat",1,"cooking|everyday-verbs","verb"],
  ["ph:20","잘 먹겠습니다","jal meokgetseumnida","thanks for the meal (before eating)",1,"greetings|restaurant|phrases","phrase"],
  ["kd:64530","다른","dareun","other",1,"little-words","determiner"],
  ["kd:67848","왜","wae","why",1,"questions","adverb"],
  ["kd:62539","다시","dasi","again",1,"little-words","adverb"],
  ["kd:58162","생각","saenggak","thought",1,"thinking","noun"],
  ["kd:62251","그거","geugeo","that (spoken)",1,"little-words","pronoun"],
  ["kd:65234","가지다","gajida","to have / to hold",1,"everyday-verbs","verb"],
  ["kd:71458","두","du","two (native, + noun)",1,"numbers","determiner"],
  ["kd:89906","내다","naeda","to pay",1,"everyday-verbs","verb"],
  ["kd:17869","이런","ireon","this kind of",1,"little-words","determiner"],
  ["kd:27369","여자","yeoja","woman",1,"people","noun"],
  ["kd:17254","못","mot","cannot (not)",1,"little-words","adverb"],
  ["kd:62254","날","nal","day",1,"numbers","noun"],
  ["kd:17185","어떤","eotteon","what kind of",1,"questions","determiner"],
  ["kd:17301","전","jeon","before (past time)",1,"time","noun"],
  ["kd:65570","버리다","beorida","to throw away",1,"everyday-verbs","verb"],
  ["kd:26846","번","beon","(counter) times",1,"numbers","dependent noun"],
  ["kd:60319","어디","eodi","where",1,"questions","pronoun"],
  ["kd:89534","놓다","nota","to put (down)",1,"everyday-verbs","verb"],
  ["kd:71456","나가다","nagada","to go out",1,"everyday-verbs","verb"],
  ["kd:29742","친구","chingu","friend",1,"people","noun"],
  ["kd:66237","무슨","museun","what (kind of)",1,"questions","determiner"],
  ["kd:70813","모든","modeun","every",1,"numbers","determiner"],
  ["kd:57320","찾다","chatda","to look for (find)",1,"everyday-verbs","verb"],
  ["kd:71157","이렇다","ireota","like this",1,"little-words","adjective"],
  ["kd:71278","속","sok","inside",1,"directions","noun"],
  ["kd:88648","앞","ap","front",1,"directions","noun"],
  ["kd:62523","지금","jigeum","now",1,"time","adverb"],
  ["kd:44878","이것","igeot","this (thing, standard)",1,"little-words","pronoun"],
  ["kd:61172","이제","ije","now (from now on)",1,"time","adverb"],
  ["kd:67098","엄마","eomma","mom",1,"family","noun"],
  ["kd:65172","쓰다","sseuda","to write",1,"everyday-verbs|talking","verb"],
  ["kd:71128","이거","igeo","this (thing)",1,"little-words","pronoun"],
  ["kd:18661","곳","got","place",1,"city","noun"],
  ["kd:62843","아이","ai","child",1,"people","noun"],
  ["kd:22784","개","gae","(counter) items",1,"numbers","dependent noun"],
  ["kd:72465","함께","hamkke","together",1,"little-words","adverb"],
  ["kd:60865","남자","namja","man",1,"people","noun"],
  ["kd:66591","만나다","mannada","to meet",1,"everyday-verbs|social","verb"],
  ["kd:71254","아직","ajik","still / yet",1,"time","adverb"],
  ["kd:67477","뒤","dwi","back (behind)",1,"time|directions","noun"],
  ["kd:61174","정말","jeongmal","really",1,"how-much","adverb"],
  ["kd:71343","아버지","abeoji","father",1,"family","noun"],
  ["kd:66030","많이","mani","a lot",1,"how-much","adverb"],
  ["kd:17204","돈","don","money",1,"shopping","noun"],
  ["kd:28183","너무","neomu","too / very",1,"how-much","adverb"],
  ["kd:64744","바로","baro","right away",1,"describing","adverb"],
  ["kd:74890","안","an","inside",1,"directions","noun"],
  ["kd:64531","다음","da-eum","next",1,"time","noun"],
  ["kd:28135","모두","modu","everyone / all",1,"numbers","adverb"],
  ["kd:26799","같이","gachi","together",1,"little-words","adverb"],
  ["kd:74194","얘기","yaegi","talk (story)",1,"talking","noun"],
  ["kd:66235","몇","myeot","how many",1,"questions","numeral"],
  ["kd:67877","들어가다","deureogada","to go in",1,"everyday-verbs","verb"],
  ["kd:70378","잡다","japda","to hold / to catch",1,"everyday-verbs","verb"],
  ["kd:26795","가장","gajang","most",1,"time","adverb"],
  ["kd:17608","손","son","hand",1,"body","noun"],
  ["kd:26148","아빠","appa","dad",1,"family","noun"],
  ["kd:62885","후","hu","after (later)",1,"time","noun"],
  ["kd:71686","들다","deulda","to enter (come in)",1,"everyday-verbs","verb"],
  ["kd:66375","보내다","bonaeda","to send",1,"everyday-verbs|social","verb"],
  ["kd:71692","이름","ireum","name",1,"people","noun"],
  ["kd:20911","마음","ma-eum","heart (mind)",1,"thinking","noun"],
  ["kd:62258","거기","geogi","there",1,"little-words","pronoun"],
  ["kd:62264","기다리다","gidarida","to wait",1,"everyday-verbs|social","verb"],
  ["kd:74361","어머니","eomeoni","mother",1,"family","noun"],
  ["kd:71696","일어나다","ireonada","to get up",1,"daily-routine|everyday-verbs","verb"],
  ["kd:72484","아주","aju","very",1,"how-much","adverb"],
  ["kd:59251","길","gil","road / way",1,"transport","noun"],
  ["kd:27771","원","won","won (Korean currency)",1,"numbers","dependent noun"],
  ["kd:60097","괜찮다","gwaenchanta","okay / fine",1,"feelings","adjective"],
  ["ph:08","괜찮아요","gwaenchanayo","it’s okay",1,"greetings|phrases","phrase"],
  ["kd:71463","앉다","anda","to sit",1,"everyday-verbs","verb"],
  ["kd:17170","처음","cheo-eum","beginning (first time)",1,"time","noun"],
  ["kd:70749","동안","dong-an","during",1,"time","noun"],
  ["kd:57304","부르다","bureuda","to call",1,"everyday-verbs","verb"],
  ["kd:71462","위","wi","top / above",1,"directions","noun"],
  ["kd:73276","학교","hakgyo","school",1,"school","noun"],
  ["kd:17596","물","mul","water",1,"drinks","noun"],
  ["kd:60321","이야기","iyagi","story / talk",1,"talking","noun"],
  ["kd:74138","몸","mom","body",1,"body","noun"],
  ["kd:74178","밤","bam","night",1,"time","noun"],
  ["kd:67316","얼마나","eolmana","how (much)",1,"how-much","adverb"],
  ["kd:29737","이번","ibeon","this time",1,"time","noun"],
  ["kd:17183","얼굴","eolgul","face",1,"body","noun"],
  ["kd:57293","들다","deulda","to hold (lift)",1,"everyday-verbs","verb"],
  ["kd:17878","밖","bak","outside (outdoors)",1,"directions","noun"],
  ["kd:67898","생기다","saenggida","to come into being",1,"everyday-verbs","verb"],
  ["kd:49419","사다","sada","to buy",1,"shopping|everyday-verbs","verb"],
  ["kd:17199","무엇","mueot","what",1,"questions","pronoun"],
  ["kd:61168","드리다","deurida","to give (humble)",1,"everyday-verbs","verb"],
  ["kd:53746","떠나다","tteonada","to leave",1,"everyday-verbs","verb"],
  ["kd:74105","들어오다","deureooda","to come in",1,"everyday-verbs","verb"],
  ["kd:26824","다르다","dareuda","different",1,"describing","adjective"],
  ["kd:20041","고맙다","gomapda","thankful",1,"greetings|feelings","adjective"],
  ["ph:05","고맙습니다","gomapseumnida","thank you (warm)",1,"greetings|phrases","phrase"],
  ["kd:62822","어느","eoneu","which",1,"questions","determiner"],
  ["kd:72405","필요","piryo","need (necessity)",1,"thinking","noun"],
  ["kd:20240","아들","adeul","son",1,"family","noun"],
  ["kd:66234","머리","meori","head",1,"body","noun"],
  ["ph:01","안녕하세요","annyeonghaseyo","hello",1,"greetings|phrases","phrase"],
  ["ph:04","감사합니다","gamsahamnida","thank you",1,"greetings|phrases","phrase"],
  ["ph:07","미안해요","mianhaeyo","sorry",1,"greetings|phrases","phrase"],
  ["ph:11","화이팅!","hwaiting!","you can do it!",1,"phrases","phrase"],
  ["ph:12","대박!","daebak!","awesome!",1,"phrases","phrase"],
  ["ph:13","어떡해","eotteokae","oh no, what do I do?",1,"phrases","phrase"],
  ["ph:15","사랑해요","saranghaeyo","I love you",1,"phrases","phrase"],
  ["kd:17695","계속","gyesok","continuously",1,"time","adverb"],
  ["kd:73353","내리다","naerida","to get off",1,"weather|transport|everyday-verbs","verb"],
  ["kd:69471","묻다","mutda","to ask (inquire)",1,"everyday-verbs|talking","verb"],
  ["kd:64509","넣다","neota","to put in",1,"everyday-verbs","verb"],
  ["kd:68207","오늘","oneul","today",1,"time","adverb"],
  ["kd:62525","차","cha","car",1,"transport","noun"],
  ["kd:66268","돌아오다","doraoda","to come back",1,"everyday-verbs","verb"],
  ["kd:29683","그때","geuttae","then / at that time",1,"time","noun"],
  ["kd:68756","서다","seoda","to stand",1,"everyday-verbs","verb"],
  ["kd:61187","사이","sai","gap / between",1,"people|directions","noun"],
  ["kd:44487","가족","gajok","family",1,"family","noun"],
  ["kd:34734","끝나다","kkeunnada","to end / to finish",1,"everyday-verbs","verb"],
  ["kd:27929","좋아하다","joahada","to like",1,"feelings|everyday-verbs","verb"],
  ["kd:17160","타다","tada","to ride (get on)",1,"transport|everyday-verbs","verb"],
  ["kd:29724","방","bang","room",1,"home","noun"],
  ["kd:68752","읽다","ikda","to read",1,"everyday-verbs|talking","verb"],
  ["kd:58147","쪽","jjok","side (direction)",1,"directions","dependent noun"],
  ["kd:27368","아침","achim","morning",1,"time|cooking","noun"],
  ["kd:62600","물론","mullon","of course",1,"how-much|little-words","adverb"],
  ["kd:31919","남편","nampyeon","husband",1,"family","noun"],
  ["kd:65157","술","sul","alcohol",1,"drinks","noun"],
  ["kd:28633","힘","him","strength",1,"hospital","noun"],
  ["kd:20198","눈","nun","snow",1,"weather","noun"],
  ["kd:60332","자리","jari","seat / place",1,"directions","noun"],
  ["kd:34869","둘","dul","two (native)",1,"numbers","numeral"],
  ["kd:54840","먼저","meonjeo","first (before others)",1,"time","adverb"],
  ["kd:71468","책","chaek","book",1,"talking","noun"],
  ["kd:69513","작다","jakda","small",1,"describing","adjective"],
  ["kd:57305","빨리","ppalli","quickly",1,"describing","adverb"],
  ["kd:20260","전화","jeonhwa","phone call",1,"technology","noun"],
  ["kd:66314","쉽다","swipda","easy",1,"thinking","adjective"],
  ["kd:64682","마시다","masida","to drink",1,"cooking|everyday-verbs","verb"],
  ["kd:66649","사랑","sarang","love",1,"feelings","noun"],
  ["kd:48072","끝","kkeut","end",1,"time","noun"],
  ["kd:91168","못하다","motada","to be unable to",1,"everyday-verbs|thinking","verb"],
  ["kd:74103","돌아가다","doragada","to go back",1,"everyday-verbs","verb"],
  ["kd:29702","다니다","danida","to go (regularly)",1,"daily-routine|everyday-verbs","verb"],
  ["kd:66574","열다","yeolda","to open",1,"everyday-verbs","verb"],
  ["kd:17300","여러","yeoreo","various (several)",1,"numbers","determiner"],
  ["kd:27780","분","bun","person (honorific)",1,"numbers","dependent noun"],
  ["kd:43832","문","mun","door",1,"home","noun"],
  ["kd:62232","어렵다","eoryeopda","difficult",1,"thinking","adjective"],
  ["kd:69511","자다","jada","to sleep",1,"daily-routine|everyday-verbs","verb"],
  ["kd:17174","입다","ipda","to wear (clothes)",1,"clothes|everyday-verbs","verb"],
  ["kd:72704","눈","nun","eye",1,"body","noun"],
  ["kd:57323","치다","chida","to hit (strike)",1,"everyday-verbs","verb"],
  ["kd:57271","싫다","silta","disliked (not wanting)",1,"feelings","adjective"],
  ["kd:62276","입","ip","mouth",1,"body","noun"],
  ["kd:31669","환자","hwanja","patient (sick person)",1,"hospital","noun"],
  ["kd:91737","힘들다","himdeulda","hard (difficult)",1,"thinking","adjective"],
  ["kd:30196","아내","anae","wife",1,"family","noun"],
  ["kd:23324","계획","gyehoek","plan",1,"thinking","noun"],
  ["kd:20192","기분","gibun","mood / feeling",1,"feelings","noun"],
  ["kd:64558","만","man","ten thousand",1,"numbers","numeral"],
  ["kd:48064","꼭","kkok","surely / without fail",1,"little-words","adverb"],
  ["kd:17198","바꾸다","bakkuda","to change",1,"everyday-verbs","verb"],
  ["kd:71290","아름답다","areumdapda","beautiful",1,"appearance","adjective"],
  ["kd:71624","영화","yeonghwa","movie",1,"arts","noun"],
  ["kd:29699","나라","nara","country",1,"city","noun"],
  ["kd:67887","살","sal","(counter) years old",1,"numbers","dependent noun"],
  ["kd:83162","항상","hangsang","always",1,"time","adverb"],
  ["kd:25949","경찰","gyeongchal","police",1,"society","noun"],
  ["kd:30210","딸","ttal","daughter",1,"family","noun"],
  ["kd:91895","일","il","work / thing to do",1,"daily-routine","noun"],
  ["kd:66374","서로","seoro","each other",1,"little-words","adverb"],
  ["kd:65173","쓰다","sseuda","to wear (hat, glasses)",1,"clothes|everyday-verbs","verb"],
  ["kd:62239","아프다","apeuda","sick (in pain)",1,"describing","adjective"],
  ["kd:71761","참","cham","very (truly)",1,"how-much","adverb"],
  ["kd:17194","세","se","three (native, + noun)",1,"numbers","determiner"],
  ["kd:31668","회사","hoesa","company",1,"jobs","noun"],
  ["kd:17749","계시다","gyesida","to be (honorific)",1,"everyday-verbs","verb"],
  ["kd:57279","꿈","kkum","dream",1,"daily-routine","noun"],
  ["kd:74183","생활","saenghwal","life (daily living)",1,"daily-life","noun"],
  ["kd:28843","마지막","majimak","last",1,"time","noun"],
  ["kd:71326","아무","amu","anyone / any",1,"questions","pronoun"],
  ["kd:29729","배","bae","boat",1,"transport|sea","noun"],
  ["kd:62088","배우다","bae-uda","to learn",1,"school|everyday-verbs","verb"],
  ["kd:71461","웃다","utda","to laugh / to smile",1,"everyday-verbs","verb"],
  ["kd:69521","운동","undong","exercise",1,"sports","noun"],
  ["kd:62515","역사","yeoksa","history",1,"school","noun"],
  ["kd:20274","팀","tim","team",1,"sports|social","noun"],
  ["kd:30159","옷","ot","clothes",1,"clothes","noun"],
  ["kd:70743","도시","dosi","city",1,"city","noun"],
  ["kd:67026","어서","eoseo","quickly (come on)",1,"time","adverb"],
  ["kd:64523","높다","nopda","high",1,"describing","adjective"],
  ["kd:61154","불","bul","fire",1,"home","noun"],
  ["kd:62271","병원","byeong-won","hospital",1,"hospital","noun"],
  ["kd:17203","돕다","dopda","to help",1,"everyday-verbs|social","verb"],
  ["kd:62683","밥","bap","rice (cooked)",1,"korean-food","noun"],
  ["kd:17173","지내다","jinaeda","to get along / to live",1,"everyday-verbs","verb"],
  ["kd:20235","아기","agi","baby",1,"people","noun"],
  ["kd:29750","얼마","eolma","how much",1,"questions","noun"],
  ["ph:16","얼마예요?","eolmayeyo?","how much is it?",1,"restaurant|phrases","phrase"],
  ["kd:26816","나쁘다","nappeuda","bad",1,"everyday-verbs","adjective"],
  ["kd:61510","매우","mae-u","very",1,"how-much","adverb"],
  ["kd:88353","놀다","nolda","to play",1,"hobbies|everyday-verbs","verb"],
  ["kd:31971","언니","eonni","older sister (of a girl)",1,"family","noun"],
  ["kd:61281","대학","daehak","college",1,"school","noun"],
  ["kd:20195","노래","norae","song",1,"music","noun"],
  ["kd:71248","아마","ama","probably",1,"little-words","adverb"],
  ["kd:20243","옆","yeop","side (next to)",1,"directions","noun"],
  ["kd:17177","잃다","ilta","to lose",1,"everyday-verbs","verb"],
  ["kd:27365","말씀","malsseum","words (honorific)",1,"talking","noun"],
  ["kd:30207","혼자","honja","alone",1,"social","noun"],
  ["kd:71114","음식","eumsik","food",1,"meals","noun"],
  ["kd:61177","조금","jogeum","a little",1,"how-much","adverb"],
  ["kd:65528","걸다","geolda","to hang",1,"home|everyday-verbs","verb"],
  ["kd:29667","걷다","geotda","to walk",1,"everyday-verbs","verb"],
  ["kd:71288","아래","arae","below / bottom",1,"directions","noun"],
  ["kd:67886","발","bal","foot",1,"body","noun"],
  ["kd:26895","잠시","jamsi","for a while",1,"time","adverb"],
  ["kd:29732","싸우다","ssauda","to fight",1,"everyday-verbs|social","verb"],
  ["kd:71220","저녁","jeonyeok","evening",1,"time|cooking","noun"],
  ["kd:31670","학생","haksaeng","student",1,"school","noun"],
  ["kd:26808","길다","gilda","long",1,"describing","adjective"],
  ["kd:26237","아저씨","ajeossi","mister (middle-aged man)",1,"people","noun"],
  ["kd:17193","시장","sijang","market",1,"city","noun"],
  ["kd:70748","동생","dongsaeng","younger sibling",1,"family","noun"],
  ["kd:27372","커피","keopi","coffee",1,"drinks","noun"],
  ["kd:71687","이","i","this",1,"little-words","determiner"],
  ["kd:28030","사진","sajin","photo",1,"arts","noun"],
  ["kd:66247","물건","mulgeon","thing (item)",1,"shopping","noun"],
  ["kd:26797","갑자기","gapjagi","suddenly",1,"little-words","adverb"],
  ["kd:62908","가슴","gaseum","chest",1,"body","noun"],
  ["kd:20250","요즘","yojeum","these days (recently)",1,"time","noun"],
  ["kd:71130","이곳","igot","here (this place)",1,"little-words","pronoun"],
  ["kd:20311","하늘","haneul","sky",1,"landscape","noun"],
  ["kd:72167","컴퓨터","keompyuteo","computer",1,"home|technology","noun"],
  ["kd:20954","산","san","mountain",1,"landscape","noun"],
  ["kd:57308","오래","orae","for a long time",1,"time","adverb"],
  ["kd:86434","준비","junbi","preparation",1,"daily-routine","noun"],
  ["kd:31665","결혼","gyeolhon","marriage",1,"social","noun"],
  ["kd:57313","잠깐","jamkkan","for a moment",1,"time","adverb"],
  ["ph:09","잠깐만요","jamkkanmanyo","just a moment",1,"greetings|phrases","phrase"],
  ["kd:27375","할머니","halmeoni","grandmother",1,"family","noun"],
  ["kd:29687","그림","geurim","picture / painting",1,"arts","noun"],
  ["kd:66228","맛","mat","taste",1,"cooking","noun"],
  ["kd:71115","음악","eumak","music",1,"music","noun"],
  ["kd:58977","벌써","beolsseo","already",1,"time","adverb"],
  ["kd:70067","잊다","itda","to forget",1,"everyday-verbs|thinking","verb"],
  ["kd:61607","놀라다","nollada","to be surprised",1,"feelings|everyday-verbs","verb"],
  ["kd:60486","나이","nai","age",1,"hospital","noun"],
  ["kd:53818","가져오다","gajeooda","to bring",1,"everyday-verbs","verb"],
  ["kd:17232","걱정","geokjeong","worry",1,"feelings","noun"],
  ["kd:32750","나무","namu","tree",1,"plants","noun"],
  ["kd:28028","여러분","yeoreobun","everyone (you all)",1,"little-words","pronoun"],
  ["kd:17856","언제","eonje","when",1,"questions","adverb"],
  ["kd:62840","다리","dari","leg",1,"body","noun"],
  ["kd:30193","내일","naeil","tomorrow",1,"time","noun"],
  ["kd:68755","빠르다","ppareuda","fast",1,"describing","adjective"],
  ["kd:62255","가르치다","gareuchida","to teach",1,"school|everyday-verbs","verb"],
  ["kd:60341","그런","geureon","such / like that",1,"little-words","determiner"],
  ["kd:31684","교수","gyosu","professor",1,"school","noun"],
  ["kd:71482","팔다","palda","to sell",1,"shopping|everyday-verbs","verb"],
  ["kd:17371","잔","jan","cup / glass",1,"numbers","noun"],
  ["kd:70078","잠","jam","sleep",1,"daily-routine","noun"],
  ["kd:69518","오르다","oreuda","to go up / climb",1,"everyday-verbs","verb"],
  ["kd:57277","그리다","geurida","to draw / to paint",1,"hobbies|everyday-verbs","verb"],
  ["kd:89867","올라가다","ollagada","to go up",1,"everyday-verbs","verb"],
  ["kd:64526","늦다","neutda","late / to be late",1,"time|everyday-verbs","adjective"],
  ["kd:62275","나중","najung","later",1,"time","noun"],
  ["kd:69523","울다","ulda","to cry",1,"everyday-verbs","verb"],
  ["kd:89697","예쁘다","yeppeuda","pretty",1,"appearance","adjective"],
  ["kd:65204","가끔","gakkeum","sometimes",1,"time","adverb"],
  ["kd:79404","중","jung","during / among",1,"time","dependent noun"],
  ["kd:26497","바다","bada","sea",1,"sea|landscape","noun"],
  ["kd:66592","밑","mit","bottom (below)",1,"directions","noun"],
  ["kd:57276","게임","geim","game",1,"hobbies|technology","noun"],
  ["kd:68006","오빠","oppa","older brother (of a girl)",1,"family","noun"],
  ["kd:63663","질문","jilmun","question",1,"talking","noun"],
  ["kd:74121","할아버지","harabeoji","grandfather",1,"family","noun"],
  ["kd:65200","가깝다","gakkapda","near / close",1,"directions","adjective"],
  ["kd:64562","대화","daehwa","conversation",1,"talking","noun"],
  ["kd:20256","의사","uisa","doctor",1,"jobs","noun"],
  ["kd:70744","도와주다","dowajuda","to help (someone)",1,"everyday-verbs|social","verb"],
  ["kd:44506","저","jeo","I (humble)",1,"little-words","pronoun"],
  ["kd:85627","바람","baram","wind",1,"weather","noun"],
  ["kd:26833","멀다","meolda","far",1,"everyday-verbs","adjective"],
  ["kd:72180","태어나다","taeeonada","to be born",1,"everyday-verbs","verb"],
  ["kd:62210","나다","nada","to come out / to sprout",1,"everyday-verbs","verb"],
  ["kd:44486","가운데","gaunde","middle / center",1,"directions","noun"],
  ["kd:71280","쉬다","swida","to rest",1,"hobbies|everyday-verbs","verb"],
  ["kd:63320","찍다","jjikda","to take (a photo)",1,"hobbies|everyday-verbs","verb"],
  ["kd:66248","바쁘다","bappeuda","busy",1,"social","adjective"],
  ["kd:91763","죄송하다","joesonghada","sorry (formal)",1,"greetings|feelings","adjective"],
  ["ph:06","죄송합니다","joesonghamnida","I’m sorry (formal)",1,"greetings|phrases","phrase"],
  ["kd:57273","옛날","yennal","old days (the past)",1,"time","noun"],
  ["kd:62838","꽃","kkot","flower",1,"plants","noun"],
  ["kd:67285","언제나","eonjena","always",1,"time","adverb"],
  ["kd:28029","건물","geonmul","building",1,"home","noun"],
  ["kd:26897","주","ju","week",1,"numbers","noun"],
  ["kd:62240","그리고","geurigo","and",1,"little-words","adverb"],
  ["kd:71109","은행","eunhaeng","bank",1,"city","noun"],
  ["kd:62505","부인","bu-in","wife (someone else’s)",1,"family","noun"],
  ["kd:17186","않다","anta","to not (do)",1,"general","verb"],
  ["kd:62051","적다","jeokda","few / little",1,"everyday-verbs","adjective"],
  ["kd:20233","시험","siheom","test / exam",1,"school","noun"],
  ["kd:60236","그동안","geudong-an","meanwhile",1,"time","noun"],
  ["kd:17304","개월","gaewol","(counter) months",1,"numbers","dependent noun"],
  ["kd:72412","하지만","hajiman","but",1,"little-words","adverb"],
  ["kd:32794","팔","pal","arm",1,"body","noun"],
  ["kd:71212","재미있다","jaemiitda","fun / interesting",1,"everyday-verbs","adjective"],
  ["kd:72379","약","yak","medicine",1,"hospital","noun"],
  ["kd:15679","비행기","bihaenggi","airplane",1,"transport|travel","noun"],
  ["kd:67457","오후","ohu","afternoon (p.m.)",1,"time","noun"],
  ["kd:62520","주인","ju-in","owner",1,"shopping","noun"],
  ["kd:62379","소리","sori","sound",1,"describing","noun"],
  ["kd:17287","가게","gage","shop / store",1,"city","noun"],
  ["kd:73244","회의","hoe-ui","meeting",1,"jobs","noun"],
  ["kd:71199","자주","jaju","often",1,"time","adverb"],
  ["kd:28026","여행","yeohaeng","travel / trip",1,"travel|hobbies","noun"],
  ["kd:67512","열심히","yeolsimhi","hard (diligently)",1,"little-words","adverb"],
  ["kd:65864","비슷하다","biseutada","similar",1,"describing","adjective"],
  ["kd:63662","담배","dambae","cigarette",1,"general","noun"],
  ["kd:62101","즐겁다","jeulgeopda","joyful / fun",1,"feelings","adjective"],
  ["kd:65337","신문","sinmun","newspaper",1,"talking","noun"],
  ["kd:36695","약속","yaksok","promise",1,"social","noun"],
  ["kd:36678","버스","beoseu","bus",1,"transport","noun"],
  ["kd:58104","매일","maeil","every day",1,"time","adverb"],
  ["kd:20851","죽다","jukda","to die",1,"everyday-verbs","verb"],
  ["kd:57623","반","ban","half",1,"how-much","noun"],
  ["kd:27364","고향","gohyang","hometown",1,"city","noun"],
  ["kd:17884","새","sae","new",1,"little-words","determiner"],
  ["kd:58114","사","sa","four (Sino-Korean)",1,"numbers","numeral"],
  ["kd:24147","편지","pyeonji","letter",1,"talking","noun"],
  ["kd:60201","귀","gwi","ear",1,"body","noun"],
  ["kd:20264","층","cheung","floor (story)",1,"home","noun"],
  ["kd:29692","끝내다","kkeunnaeda","to finish (something)",1,"everyday-verbs","verb"],
  ["kd:29596","식사","siksa","meal",1,"meals|cooking|restaurant","noun"],
  ["kd:70811","맛있다","maditda","delicious",1,"cooking|restaurant","adjective"],
  ["ph:19","맛있어요","masisseoyo","it’s delicious",1,"restaurant|phrases","phrase"],
  ["kd:62091","보이다","boida","to be seen",1,"everyday-verbs|describing|thinking","verb"],
  ["kd:70861","반갑다","bangapda","glad (to see)",1,"greetings|feelings","adjective"],
  ["ph:21","만나서 반가워요","mannaseo bangawoyo","nice to meet you",1,"greetings|phrases","phrase"],
  ["kd:67470","두다","duda","to put (place)",1,"everyday-verbs","verb"],
  ["kd:71694","이쪽","ijjok","this side / this way",1,"directions","pronoun"],
  ["kd:59531","보이다","boida","to show",1,"everyday-verbs","verb"],
  ["kd:70801","똑같다","ttokgatda","exactly the same",1,"describing","adjective"],
  ["kd:36672","공부","gongbu","study",1,"school","noun"],
  ["kd:30185","장소","jangso","place",1,"city","noun"],
  ["kd:62096","자신","jasin","oneself",1,"little-words","noun"],
  ["kd:62061","근처","geuncheo","nearby / vicinity",1,"directions","noun"],
  ["kd:36241","그냥","geunyang","just",1,"little-words","adverb"],
  ["kd:17207","그곳","geugot","there / that place",1,"little-words","pronoun"],
  ["kd:36685","선물","seonmul","gift",1,"social","noun"],
  ["kd:70876","정도","jeongdo","degree (extent)",1,"how-much","noun"],
  ["kd:26847","보다","boda","more (than)",1,"how-much","adverb"],
  ["kd:64597","수업","sueop","class / lesson",1,"school","noun"],
  ["kd:58494","벗다","beotda","to take off (clothes)",1,"clothes|everyday-verbs","verb"],
  ["kd:32205","누나","nuna","older sister (of a male)",1,"family","noun"],
  ["kd:70747","동물","dongmul","animal",1,"animals","noun"],
  ["kd:64008","세","se","(counter) years of age",1,"numbers","dependent noun"],
  ["kd:63723","내려가다","naeryeogada","to go down",1,"shopping|everyday-verbs","verb"],
  ["kd:69529","이","i","tooth",1,"body","noun"],
  ["kd:57301","반","ban","class (group)",1,"school","noun"],
  ["kd:31671","학년","hangnyeon","grade (school year)",1,"time","noun"],
  ["kd:36687","시작","sijak","start / beginning",1,"time","noun"],
  ["kd:29610","아파트","apateu","apartment",1,"home","noun"],
  ["kd:64702","줄","jul","rope (string)",1,"home","noun"],
  ["kd:61274","사장","sajang","company president",1,"jobs","noun"],
  ["kd:64559","내려오다","naeryeooda","to come down",1,"everyday-verbs","verb"],
  ["kd:75821","제","je","I (humble, before 가)",1,"little-words","pronoun"],
  ["kd:67701","여름","yeoreum","summer",1,"seasons","noun"],
  ["kd:75826","제","je","my (humble)",1,"little-words","pronoun"],
  ["kd:71275","사실","sasil","fact",1,"general","noun"],
  ["kd:26905","칼","kal","knife",1,"cooking","noun"],
  ["kd:29607","장","jang","(counter) sheets",1,"numbers","dependent noun"],
  ["kd:72574","어른","eoreun","adult",1,"people","noun"],
  ["kd:82142","지나다","jinada","to pass (time)",1,"time|everyday-verbs","verb"],
  ["kd:19496","공","gong","ball",1,"sports","noun"],
  ["kd:36676","며칠","myeochil","several days",1,"questions","noun"],
  ["kd:72225","안다","anda","to hug",1,"everyday-verbs","verb"],
  ["kd:36702","침대","chimdae","bed",1,"home","noun"],
  ["kd:15617","수","su","number",1,"numbers","noun"],
  ["kd:66231","맞다","matda","to be correct (right)",1,"everyday-verbs|thinking","verb"],
  ["kd:29590","쓰레기","sseuregi","trash",1,"home","noun"],
  ["kd:61169","그래서","geuraeseo","so / therefore",1,"little-words","adverb"],
  ["kd:65531","방법","bangbeop","way / method",1,"general","noun"],
  ["kd:51771","마리","mari","(counter) animals",1,"numbers","dependent noun"],
  ["kd:61283","위험","wiheom","danger",1,"transport","noun"],
  ["kd:69473","물어보다","mureoboda","to ask",1,"everyday-verbs|talking","verb"],
  ["kd:32795","뉴스","nyuseu","news",1,"talking","noun"],
  ["kd:29738","갖다","gatda","to have (short form)",1,"daily-routine|everyday-verbs","verb"],
  ["kd:30203","강","gang","river",1,"landscape","noun"],
  ["kd:62694","병","byeong","illness",1,"hospital","noun"],
  ["kd:65116","설명","seolmyeong","explanation",1,"talking","noun"],
  ["kd:70799","자동차","jadongcha","car",1,"transport","noun"],
  ["kd:18259","가방","gabang","bag",1,"clothes","noun"],
  ["kd:66580","이상","isang","or more (at least)",1,"how-much","noun"],
  ["kd:67842","올해","olhae","this year",1,"months","noun"],
  ["kd:71363","짧다","jjalda","short",1,"describing","adjective"],
  ["kd:64511","넓다","neolda","wide / spacious",1,"describing","adjective"],
  ["kd:70891","분","bun","minute",1,"numbers","dependent noun"],
  ["kd:26226","일찍","iljjik","early",1,"time","adverb"],
  ["kd:58160","미터","miteo","meter (unit)",1,"numbers","dependent noun"],
  ["kd:69478","믿다","mitda","to believe",1,"everyday-verbs|thinking|society","verb"],
  ["kd:46814","코","ko","nose",1,"body","noun"],
  ["kd:36670","건강","geongang","health",1,"hospital","noun"],
  ["kd:71218","저기","jeogi","over there",1,"little-words","pronoun"],
  ["ph:24","저기요!","jeogiyo!","excuse me! (calling staff)",1,"greetings|restaurant|phrases","phrase"],
  ["kd:60316","닦다","dakda","to wipe",1,"daily-routine|everyday-verbs","verb"],
  ["kd:29542","춤","chum","dance",1,"music","noun"],
  ["kd:61202","사무실","samusil","office",1,"jobs","noun"],
  ["kd:70403","우리나라","urinara","our country (Korea)",1,"city","noun"],
  ["kd:62444","세계","segye","world",1,"city","noun"],
  ["kd:20178","값","gap","price / cost",1,"shopping","noun"],
  ["kd:89523","수","su","Wednesday (abbr.)",1,"time","noun"],
  ["kd:62386","이유","iyu","reason",1,"general","noun"],
  ["kd:32206","부부","bubu","married couple",1,"family","noun"],
  ["kd:74134","화","hwa","anger",1,"feelings","noun"],
  ["kd:73272","피우다","piuda","to smoke (to light)",1,"everyday-verbs","verb"],
  ["kd:64376","느끼다","neukkida","to feel",1,"feelings|everyday-verbs","verb"],
  ["kd:26902","천천히","cheoncheonhi","slowly",1,"describing","adverb"],
  ["kd:55504","손가락","songarak","finger",1,"cooking","noun"],
  ["kd:64552","남다","namda","to remain / to be left",1,"everyday-verbs|how-much","verb"],
  ["kd:71159","이미","imi","already",1,"time","adverb"],
  ["kd:66274","복잡하다","bokjapada","complicated",1,"transport","adjective"],
  ["kd:57289","닫다","datda","to close",1,"everyday-verbs","verb"],
  ["kd:17191","씻다","ssitda","to wash",1,"daily-routine|everyday-verbs","verb"],
  ["kd:69738","미국","miguk","United States",1,"city","noun"],
  ["kd:55290","눈물","nunmul","tears",1,"hospital","noun"],
  ["kd:17306","전","jeon","former (ex-)",1,"time","determiner"],
  ["kd:18779","고양이","goyang-i","cat",1,"animals","noun"],
  ["kd:74124","뛰다","ttwida","to run",1,"everyday-verbs","verb"],
  ["kd:67076","어제","eoje","yesterday",1,"time","adverb"],
  ["kd:62441","세상","sesang","world (society)",1,"city","noun"],
  ["kd:51887","또","tto","again",1,"time","adverb"],
  ["kd:58155","낮다","natda","low",1,"describing","adjective"],
  ["kd:63220","생일","saeng-il","birthday",1,"months|social","noun"],
  ["kd:75754","재미","jaemi","fun",1,"feelings","noun"],
  ["kd:64540","대답","daedap","answer (reply)",1,"talking","noun"],
  ["kd:28241","영어","yeong-eo","English (language)",1,"talking","noun"],
  ["kd:31685","고기","gogi","meat",1,"cooking","noun"],
  ["kd:86300","대하다","daehada","to treat (deal with)",1,"social","verb"],
  ["kd:26911","호","ho","No. (number)",1,"numbers","dependent noun"],
  ["kd:59921","가지","gaji","kind / sort",1,"numbers","dependent noun"],
  ["kd:30184","작년","jangnyeon","last year",1,"months","noun"],
  ["kd:29736","위하다","wihada","to do for the sake of",1,"social","verb"],
  ["kd:29602","셋","set","three (native)",1,"numbers","numeral"],
  ["kd:89796","떨어지다","tteoreojida","to fall",1,"everyday-verbs","verb"],
  ["kd:57332","카메라","kamera","camera",1,"home|technology","noun"],
  ["kd:69602","월","wol","month",1,"numbers|months","noun"],
  ["kd:73443","끄다","kkeuda","to turn off / to put out",1,"home|everyday-verbs","verb"],
  ["kd:29739","저거","jeogeo","that (thing)",1,"little-words","pronoun"],
  ["kd:62383","모습","moseup","appearance",1,"describing","noun"],
  ["kd:66027","뜨겁다","tteugeopda","hot (to the touch)",1,"describing","adjective"],
  ["kd:30211","화장실","hwajangsil","restroom (toilet)",1,"home","noun"],
  ["ph:18","화장실이 어디예요?","hwajangsiri eodiyeyo?","where’s the bathroom?",1,"phrases","phrase"],
  ["kd:62286","나타나다","natanada","to appear",1,"daily-routine|everyday-verbs","verb"],
  ["kd:30189","일주일","ilju-il","one week",1,"time","noun"],
  ["kd:29970","어깨","eokkae","shoulder",1,"body","noun"],
  ["kd:21898","관계","gwangye","relationship",1,"social","noun"],
  ["kd:36693","식당","sikdang","restaurant",1,"restaurant","noun"],
  ["kd:30191","왼쪽","oenjjok","left (side)",1,"directions","noun"],
  ["kd:71472","카드","kadeu","card",1,"shopping|hobbies|talking","noun"],
  ["kd:86940","걸리다","geollida","to hang",1,"hospital|everyday-verbs","verb"],
  ["kd:20231","색","saek","color (hue)",1,"colors","noun"],
  ["kd:60323","깨끗하다","kkaekkeutada","clean",1,"home","adjective"],
  ["kd:69570","원하다","wonhada","to want",1,"everyday-verbs|thinking","verb"],
  ["kd:26907","파티","pati","party",1,"social","noun"],
  ["kd:43785","뜻","tteut","meaning",1,"thinking","noun"],
  ["kd:72244","어떠하다","eotteohada","how (full form)",1,"questions","adjective"],
  ["kd:57297","따뜻하다","ttatteutada","warm",1,"weather","adjective"],
  ["kd:64367","겨울","gyeoul","winter",1,"seasons","noun"],
  ["kd:36428","그만","geuman","stop / no more",1,"daily-routine","adverb"],
  ["kd:30199","요리","yori","cooking (dish)",1,"cooking","noun"],
  ["kd:58366","별","byeol","star",1,"landscape","noun"],
  ["kd:60093","결과","gyeolgwa","result",1,"time","noun"],
  ["kd:71234","적다","jeokda","to write down",1,"everyday-verbs|how-much","verb"],
  ["kd:29754","지키다","jikida","to protect (keep)",1,"everyday-verbs|social","verb"],
  ["kd:68121","외국","oeguk","foreign country",1,"city|travel","noun"],
  ["kd:72146","춥다","chupda","cold (weather)",1,"weather","adjective"],
  ["kd:67727","여성","yeoseong","woman (female)",1,"people","noun"],
  ["kd:64370","교회","gyohoe","church",1,"society","noun"],
  ["kd:60090","거의","geoui","almost",1,"how-much","adverb"],
  ["kd:30190","시계","sigye","clock / watch",1,"home","noun"],
  ["kd:73863","얻다","eotda","to get",1,"everyday-verbs|social","verb"],
  ["kd:36674","그날","geunal","that day",1,"time","noun"],
  ["kd:30215","호텔","hotel","hotel",1,"city|travel","noun"],
  ["kd:62385","의미","uimi","meaning",1,"talking","noun"],
  ["kd:71809","창문","changmun","window (pane)",1,"home","noun"],
  ["kd:29718","싸다","ssada","cheap",1,"shopping","adjective"],
  ["kd:30200","당신","dangsin","you",1,"little-words","pronoun"],
  ["kd:65853","부분","bubun","part",1,"how-much","noun"],
  ["kd:73967","애","ae","kid",1,"people","noun"],
  ["kd:17252","오른쪽","oreunjjok","right (side)",1,"directions","noun"],
  ["kd:49315","하루","haru","one day (a day)",1,"time","noun"],
  ["kd:65103","슬프다","seulpeuda","sad",1,"feelings","adjective"],
  ["kd:70868","점심","jeomsim","lunch",1,"time|meals|cooking","noun"],
  ["kd:74179","불다","bulda","to blow",1,"weather|hobbies|everyday-verbs","verb"],
  ["kd:58166","움직이다","umjigida","to move",1,"everyday-verbs","verb"],
  ["kd:64115","개","gae","dog",1,"animals","noun"],
  ["kd:60096","관심","gwansim","interest",1,"feelings","noun"],
  ["kd:23380","고등학교","godeunghakgyo","high school",1,"school","noun"],
  ["kd:30213","신발","sinbal","shoes / footwear",1,"clothes","noun"],
  ["kd:62510","스트레스","seuteureseu","stress",1,"describing","noun"],
  ["kd:70757","이후","ihu","after / since",1,"time","noun"],
  ["kd:60630","날씨","nalssi","weather",1,"weather","noun"],
  ["kd:26788","가볍다","gabyeopda","light (not heavy)",1,"describing","adjective"],
  ["kd:64392","댁","daek","home (polite)",1,"home","noun"],
  ["kd:58156","바라다","barada","to wish",1,"everyday-verbs|thinking","verb"],
  ["kd:64529","다녀오다","danyeooda","to go and come back",1,"daily-routine|everyday-verbs","verb"],
  ["kd:64963","싫어하다","sireohada","to dislike / hate",1,"feelings|everyday-verbs","verb"],
  ["kd:62105","밝다","bakda","bright",1,"describing","adjective"],
  ["kd:71460","문화","munhwa","culture",1,"arts","noun"],
  ["kd:62241","군인","gunin","soldier",1,"society","noun"],
  ["kd:71300","특히","teuki","especially",1,"how-much","adverb"],
  ["kd:47976","최고","choego","the best",1,"how-much","noun"],
  ["kd:75802","종이","jong-i","paper",1,"school","noun"],
  ["kd:74176","어리다","eorida","young",1,"appearance","adjective"],
  ["kd:36698","어린이","eorini","children",1,"people","noun"],
  ["kd:62818","선생님","seonsaengnim","teacher",1,"school","noun"],
  ["kd:75769","전혀","jeonhyeo","not at all",1,"how-much","adverb"],
  ["kd:19548","주말","jumal","weekend",1,"days","noun"],
  ["kd:57287","단어","daneo","word",1,"talking","noun"],
  ["kd:71539","진짜","jinjja","really",1,"how-much","adverb"],
  ["ph:10","진짜요?","jinjjayo?","really?",1,"phrases","phrase"],
  ["kd:62517","자전거","jajeongeo","bicycle",1,"transport","noun"],
  ["kd:57319","지도","jido","map",1,"school|travel","noun"],
  ["kd:31952","저것","jeogeot","that (thing, standard)",1,"little-words","pronoun"],
  ["kd:60941","비디오","bidio","video",1,"technology","noun"],
  ["kd:64542","도움","doum","help",1,"social","noun"],
  ["kd:75761","저쪽","jeojjok","that side / that way",1,"little-words","pronoun"],
  ["kd:30206","땅","ttang","land (ground)",1,"landscape","noun"],
  ["kd:62777","병","byeong","bottle",1,"numbers","noun"],
  ["kd:17206","그쪽","geujjok","there / that way",1,"little-words","pronoun"],
  ["kd:91525","한글","hangeul","Hangul (Korean script)",1,"talking","noun"],
  ["kd:28779","만약","manyak","if (supposing)",1,"little-words","noun"],
  ["kd:71134","이때","ittae","this moment",1,"time","noun"],
  ["kd:49308","자식","jasik","child (offspring)",1,"family","noun"],
  ["kd:20246","오전","ojeon","morning (a.m.)",1,"time","noun"],
  ["kd:29749","나누다","nanuda","to divide",1,"everyday-verbs|social","verb"],
  ["kd:61389","드라마","deurama","drama (TV series)",1,"talking","noun"],
  ["kd:62397","모양","moyang","shape",1,"describing","noun"],
  ["kd:17161","추다","chuda","to dance (a dance)",1,"music|everyday-verbs","verb"],
  ["kd:66585","짓다","jitda","to build (make)",1,"everyday-verbs","verb"],
  ["kd:58609","그러니까","geureonikka","so",1,"little-words","adverb"],
  ["kd:36255","그대로","geudaero","as it is",1,"describing","adverb"],
  ["kd:64556","네","ne","four (native, + noun)",1,"numbers","determiner"],
  ["kd:92041","연습","yeonseup","practice",1,"school","noun"],
  ["kd:71276","사실","sasil","actually",1,"general","adverb"],
  ["kd:71493","직접","jikjeop","directly (in person)",1,"thinking","adverb"],
  ["kd:70019","일본","ilbon","Japan",1,"city","noun"],
  ["kd:31635","오","o","five (Sino-Korean)",1,"numbers","numeral"],
  ["kd:23402","빵","ppang","bread",1,"meals|snacks","noun"],
  ["kd:89862","최근","choegeun","recent times",1,"time","noun"],
  ["kd:18772","택시","taeksi","taxi",1,"transport","noun"],
  ["kd:66318","비싸다","bissada","expensive",1,"shopping","adjective"],
  ["kd:38812","기억","gieok","memory",1,"thinking","noun"],
  ["kd:62524","지하","jiha","underground",1,"home","noun"],
  ["kd:61166","느낌","neukkim","feeling",1,"feelings","noun"],
  ["kd:58167","조용하다","joyonghada","quiet",1,"personality|home","adjective"],
  ["kd:62391","전체","jeonche","whole",1,"how-much","noun"],
  ["kd:61180","너희","neohi","you all (informal)",1,"little-words","pronoun"],
  ["kd:70717","그런데","geureonde","but",1,"little-words","adverb"],
  ["kd:68753","잃어버리다","ireobeorida","to lose (misplace)",1,"everyday-verbs","verb"],
  ["kd:64497","낮","nat","daytime",1,"time","noun"],
  ["kd:77610","첫","cheot","first",1,"time","determiner"],
  ["kd:66029","라디오","radio","radio",1,"home","noun"],
  ["kd:29770","알리다","allida","to inform",1,"everyday-verbs|thinking","verb"],
  ["kd:59309","북쪽","bukjjok","north side",1,"directions","noun"],
  ["kd:31666","결혼식","gyeolhonsik","wedding",1,"social","noun"],
  ["kd:28394","남","nam","others (other people)",1,"people","noun"],
  ["kd:63619","남쪽","namjjok","south side",1,"directions","noun"],
  ["kd:71457","돌리다","dollida","to turn (something)",1,"everyday-verbs","verb"],
  ["kd:71231","저희","jeohi","we / our (humble)",1,"little-words","pronoun"],
  ["kd:89801","잊어버리다","ijeobeorida","to forget (completely)",1,"everyday-verbs|thinking","verb"],
  ["kd:70783","들리다","deullida","to be heard",1,"everyday-verbs|describing","verb"],
  ["kd:58159","무겁다","mugeopda","heavy",1,"describing","adjective"],
  ["kd:73494","기회","gihoe","chance / opportunity",1,"time","noun"],
  ["kd:32792","컵","keop","cup",1,"numbers|cooking","noun"],
  ["kd:72573","내용","naeyong","content",1,"talking","noun"],
  ["kd:62269","돼지","dwaeji","pig",1,"animals","noun"],
  ["kd:53070","말","mal","end (of a period)",1,"time","dependent noun"],
  ["kd:58163","세우다","se-uda","to stand (sth) up",1,"daily-routine|everyday-verbs","verb"],
  ["kd:62800","보통","botong","ordinary / average",1,"thinking","noun"],
  ["kd:59226","글","geul","writing / text",1,"talking","noun"],
  ["kd:47455","데","de","place (bound noun)",1,"city","dependent noun"],
  ["kd:72485","아줌마","ajumma","auntie (lady)",1,"people","noun"],
  ["kd:29761","풀다","pulda","to untie (solve)",1,"daily-routine|everyday-verbs","verb"],
  ["kd:62518","잡지","japji","magazine",1,"talking","noun"],
  ["kd:26888","열쇠","yeolsoe","key",1,"home","noun"],
  ["kd:36700","축구","chukgu","soccer",1,"sports","noun"],
  ["kd:71285","쓰다","sseuda","to use",1,"daily-routine|everyday-verbs","verb"],
  ["kd:20219","봄","bom","spring (season)",1,"seasons","noun"],
  ["kd:61099","마을","ma-eul","village",1,"home","noun"],
  ["kd:64469","교통","gyotong","traffic / transportation",1,"transport","noun"],
  ["kd:70057","중국","jungguk","China",1,"city","noun"],
  ["kd:59325","거울","geoul","mirror",1,"home","noun"],
  ["kd:72478","행동","haengdong","behavior (action)",1,"daily-life","noun"],
  ["kd:20199","떡","tteok","rice cake",1,"korean-food|snacks","noun"],
  ["kd:71121","의자","uija","chair",1,"home","noun"],
  ["kd:72039","책상","chaeksang","desk",1,"home","noun"],
  ["kd:70029","한국","hanguk","Korea",1,"city","noun"],
  ["kd:66249","바지","baji","pants",1,"clothes","noun"],
  ["kd:30201","허리","heori","waist",1,"body","noun"],
  ["kd:64002","강하다","ganghada","strong",1,"describing","adjective"],
  ["kd:65022","수술","susul","surgery",1,"hospital","noun"],
  ["kd:71279","손님","sonnim","guest / customer",1,"restaurant|shopping","noun"],
  ["kd:72168","켜다","kyeoda","to turn on (light)",1,"home|everyday-verbs","verb"],
  ["kd:64524","넘다","neomda","to exceed",1,"time|everyday-verbs","verb"],
  ["kd:30216","맥주","maekju","beer",1,"drinks","noun"],
  ["kd:71273","빠지다","ppajida","to fall into",1,"everyday-verbs","verb"],
  ["kd:58274","아무것","amugeot","anything",1,"questions","noun"],
  ["kd:61167","소금","sogeum","salt",1,"cooking","noun"],
  ["kd:55289","교육","gyoyuk","education",1,"school","noun"],
  ["kd:16247","아","a","oh / ah",1,"feelings|phrases","interjection"],
  ["kd:62537","권","gwon","(counter) books",1,"numbers","dependent noun"],
  ["kd:31457","번호","beonho","number",1,"numbers","noun"],
  ["kd:58301","별로","byeollo","not particularly",1,"how-much","adverb"],
  ["kd:26802","곧","got","soon",1,"time","adverb"],
  ["kd:57258","시","si","city (admin unit)",1,"city","noun"],
  ["kd:31849","공원","gong-won","park",1,"city","noun"],
  ["kd:65226","숙제","sukje","homework",1,"school","noun"],
  ["kd:73250","훨씬","hwolssin","by far (much more)",1,"how-much","adverb"],
  ["kd:25620","공항","gonghang","airport",1,"transport|travel","noun"],
  ["kd:55100","명","myeong","name",1,"general","noun"],
  ["kd:75767","전하다","jeonhada","to pass on / to convey",1,"everyday-verbs|social","verb"],
  ["kd:57310","자기","jagi","oneself / honey (between couples)",1,"little-words","pronoun"],
  ["kd:89820","아주머니","ajumeoni","ma’am (middle-aged woman)",1,"people","noun"],
  ["kd:69464","목소리","moksori","voice",1,"hospital","noun"],
  ["kd:61530","날다","nalda","to fly",1,"animals|everyday-verbs","verb"],
  ["kd:61285","능력","neungnyeok","ability",1,"thinking","noun"],
  ["kd:68090","오랜만","oraenman","a long while (since)",1,"time","noun"],
  ["kd:46133","멈추다","meomchuda","to stop",1,"transport|everyday-verbs","verb"],
  ["kd:29769","시키다","sikida","to order (make do)",1,"cooking|everyday-verbs","verb"],
  ["kd:67847","완전히","wanjeonhi","completely",1,"how-much","adverb"],
  ["kd:31674","그릇","geureut","bowl / dish",1,"cooking|restaurant","noun"],
  ["kd:55637","무섭다","museopda","scary",1,"feelings","adjective"],
  ["kd:58278","제일","jeil","the most / number one",1,"how-much","noun"],
  ["kd:74352","열리다","yeollida","to be opened",1,"everyday-verbs|describing","verb"],
  ["kd:66031","맑다","makda","clear",1,"weather","adjective"],
  ["kd:27656","그래","geurae","okay / sure",1,"phrases|thinking","interjection"],
  ["kd:58881","변하다","byeonhada","to change",1,"hospital|everyday-verbs","verb"],
  ["kd:45157","깊다","gipda","deep",1,"describing","adjective"],
  ["kd:71688","이기다","igida","to win",1,"sports|everyday-verbs|social","verb"],
  ["kd:60635","그분","geubun","that person (honorific)",1,"little-words","pronoun"],
  ["kd:40295","도서관","doseogwan","library",1,"school","noun"],
  ["kd:60621","프로그램","peurogeuraem","program (show)",1,"technology","noun"],
  ["kd:57307","색깔","saekkkal","color",1,"colors","noun"],
  ["kd:49992","등","deung","etc. (and so on)",1,"numbers","dependent noun"],
  ["kd:62048","사업","sa-eop","business",1,"shopping","noun"],
  ["kd:85714","빼다","ppaeda","to take out",1,"numbers|hospital|everyday-verbs","verb"],
  ["kd:17294","네","ne","yes",1,"greetings|phrases|thinking","interjection"],
  ["kd:62447","현재","hyeonjae","currently",1,"time","adverb"],
  ["kd:36677","박물관","bangmulgwan","museum",1,"city","noun"],
  ["kd:62599","일부","ilbu","part / portion",1,"how-much","noun"],
  ["kd:40481","늘","neul","always",1,"time","adverb"],
  ["kd:30198","일요일","iryoil","Sunday",1,"days","noun"],
  ["kd:70565","예술","yesul","art",1,"arts","noun"],
  ["kd:65046","심하다","simhada","severe",1,"how-much","adjective"],
  ["kd:18264","과일","gwail","fruit",1,"fruits","noun"],
  ["kd:66370","사고","sago","accident",1,"transport","noun"],
  ["kd:64547","따르다","ttareuda","to follow",1,"social","verb"],
  ["kd:60632","기차","gicha","train",1,"transport","noun"],
  ["kd:62476","스스로","seuseuro","by oneself",1,"thinking","adverb"],
  ["kd:26890","우유","uyu","milk",1,"drinks","noun"],
  ["kd:62394","대부분","daebubun","most (mostly)",1,"how-much","noun"],
  ["kd:69792","서울","seoul","Seoul",1,"city","noun"],
  ["kd:60628","남녀","namnyeo","men and women",1,"people","noun"],
  ["kd:62273","부엌","bueok","kitchen",1,"restaurant","noun"],
  ["kd:62265","꺼내다","kkeonaeda","to take out",1,"everyday-verbs","verb"],
  ["kd:62511","스포츠","seupocheu","sports",1,"sports","noun"],
  ["kd:27244","과거","gwageo","past",1,"time","noun"],
  ["kd:32042","걸어가다","georeogada","to walk (there)",1,"everyday-verbs","verb"],
  ["kd:91878","즐기다","jeulgida","to enjoy",1,"hobbies|everyday-verbs","verb"],
  ["kd:74127","맞추다","matchuda","to match (fit)",1,"daily-routine|everyday-verbs","verb"],
  ["kd:66324","던지다","deonjida","to throw",1,"everyday-verbs","verb"],
  ["kd:30214","토요일","toyoil","Saturday",1,"days","noun"],
  ["kd:73249","훌륭하다","hullyunghada","excellent",1,"thinking","adjective"],
  ["kd:71353","표","pyo","ticket",1,"transport","noun"],
  ["kd:75773","젊다","jeomda","young",1,"appearance","adjective"],
  ["kd:58276","그러면","geureomyeon","then / if so",1,"little-words","adverb"],
  ["kd:64484","구경","gugyeong","sightseeing / watching",1,"travel|hobbies","noun"],
  ["kd:32204","가을","ga-eul","fall / autumn",1,"seasons","noun"],
  ["kd:62392","자연","jayeon","nature",1,"landscape","noun"],
  ["kd:66307","왕","wang","king",1,"society","noun"],
  ["kd:71143","소식","sosik","news (from sb)",1,"talking","noun"],
  ["kd:62256","가수","gasu","singer",1,"jobs|music","noun"],
  ["kd:65533","방향","banghyang","direction",1,"directions","noun"],
  ["kd:69304","운전","unjeon","driving",1,"transport","noun"],
  ["kd:30202","닭","dak","chicken (bird)",1,"animals","noun"],
  ["kd:58180","냄새","naemsae","smell",2,"describing","noun"],
  ["kd:63642","동쪽","dongjjok","east (direction)",2,"directions","noun"],
  ["kd:74181","붙다","butda","to stick",2,"everyday-verbs","verb"],
  ["kd:31667","극장","geukjang","theater / cinema",2,"city","noun"],
  ["kd:27373","텔레비전","tellebijeon","TV",2,"home|technology","noun"],
  ["kd:64371","남기다","namgida","to leave (behind)",2,"everyday-verbs|how-much","verb"],
  ["kd:64472","교실","gyosil","classroom",2,"school","noun"],
  ["kd:62266","달","dal","moon",2,"numbers","noun"],
  ["kd:69297","모자","moja","hat",2,"clothes","noun"],
  ["kd:60490","달","dal","month (counter)",2,"numbers|months","dependent noun"],
  ["kd:74137","모으다","mo-euda","to collect (gather)",2,"shopping|everyday-verbs","verb"],
  ["kd:64487","구름","gureum","cloud",2,"weather","noun"],
  ["kd:69468","우선","useon","first of all",2,"time","adverb"],
  ["kd:64517","내년","naenyeon","next year",2,"months","noun"],
  ["kd:62478","잘못","jalmot","wrongly",2,"thinking","adverb"],
  ["kd:75006","돌다","dolda","to go round",2,"everyday-verbs","verb"],
  ["kd:71281","시원하다","siwonhada","cool / refreshing",2,"weather|feelings|cooking","adjective"],
  ["kd:66309","비밀","bimil","secret",2,"social","noun"],
  ["kd:60293","붙이다","buchida","to attach (stick on)",2,"everyday-verbs","verb"],
  ["kd:71490","지하철","jihacheol","subway",2,"transport","noun"],
  ["kd:62400","노력","noryeok","effort",2,"daily-life","noun"],
  ["kd:26153","어","eo","oh (huh?)",2,"feelings|phrases","interjection"],
  ["kd:61179","바뀌다","bakkwida","to be changed",2,"everyday-verbs|social","verb"],
  ["kd:73269","피","pi","blood",2,"body","noun"],
  ["kd:62415","자유","jayu","freedom",2,"social","noun"],
  ["kd:91162","모이다","moida","to gather (get together)",2,"everyday-verbs|social","verb"],
  ["kd:69947","위치","wichi","location",2,"directions","noun"],
  ["kd:32789","청소","cheongso","cleaning",2,"home","noun"],
  ["kd:62389","중심","jungsim","center",2,"directions","noun"],
  ["kd:61415","주변","jubyeon","surroundings",2,"directions","noun"],
  ["kd:28415","안녕히","annyeonghi","in peace (goodbye)",2,"social","adverb"],
  ["ph:02","안녕히 가세요","annyeonghi gaseyo","goodbye (to someone leaving)",1,"greetings|phrases","phrase"],
  ["ph:03","안녕히 계세요","annyeonghi gyeseyo","goodbye (when you leave)",1,"greetings|phrases","phrase"],
  ["kd:70073","잘하다","jalhada","to be good at",2,"everyday-verbs|thinking","verb"],
  ["kd:31484","안경","angyeong","glasses",2,"clothes","noun"],
  ["kd:62410","차례","charye","turn (order)",2,"time","noun"],
  ["kd:62390","광고","gwanggo","advertisement",2,"talking","noun"],
  ["kd:66371","사과","sagwa","apple",2,"fruits","noun"],
  ["kd:44484","덥다","deopda","hot (weather)",2,"weather","adjective"],
  ["kd:62403","방송","bangsong","broadcasting",2,"talking","noun"],
  ["kd:29757","흐르다","heureuda","to flow",2,"time|everyday-verbs","verb"],
  ["kd:62507","설탕","seoltang","sugar",2,"cooking","noun"],
  ["kd:66317","자라다","jarada","to grow",2,"animals|everyday-verbs","verb"],
  ["kd:90778","주소","juso","address",2,"talking","noun"],
  ["kd:26087","경험","gyeongheom","experience",2,"thinking","noun"],
  ["kd:65559","서쪽","seojjok","west side",2,"directions","noun"],
  ["kd:83174","결정","gyeoljeong","decision",2,"thinking","noun"],
  ["kd:64743","바라보다","baraboda","to look at",2,"everyday-verbs","verb"],
  ["kd:17192","신다","sinda","to put on (shoes)",2,"clothes|everyday-verbs","verb"],
  ["kd:71323","지방","jibang","region / provinces",2,"city","noun"],
  ["kd:66582","인간","ingan","human being",2,"people","noun"],
  ["kd:38524","낫다","natda","better",2,"how-much","adjective"],
  ["kd:31483","샌드위치","saendeuwichi","sandwich",2,"meals","noun"],
  ["kd:90070","약간","yakgan","slightly (a little)",2,"how-much","adverb"],
  ["kd:62050","선수","seonsu","athlete",2,"jobs|sports","noun"],
  ["kd:89861","목","mok","neck",2,"body","noun"],
  ["kd:58111","다섯","daseot","five (native)",2,"numbers","numeral"],
  ["kd:54965","멀리","meolli","far away",2,"directions","adverb"],
  ["kd:58157","날짜","naljja","date",2,"months","noun"],
  ["kd:65855","분위기","bunwigi","atmosphere / mood",2,"describing","noun"],
  ["kd:62378","사회","sahoe","society",2,"social","noun"],
  ["kd:25960","경찰서","gyeongchalseo","police station",2,"jobs","noun"],
  ["kd:72162","카페","kape","cafe",2,"restaurant","noun"],
  ["kd:28444","거짓말","geojinmal","lie",2,"talking","noun"],
  ["kd:29758","찾아보다","chajaboda","to look up",2,"daily-routine|everyday-verbs","verb"],
  ["kd:65101","센티미터","sentimiteo","centimeter",2,"numbers","dependent noun"],
  ["kd:64611","수영","suyeong","swimming",2,"sports","noun"],
  ["kd:67048","어울리다","eoullida","to suit",2,"everyday-verbs|social","verb"],
  ["kd:26210","외국인","oegugin","foreigner",2,"people","noun"],
  ["kd:70793","잎","ip","leaf",2,"plants","noun"],
  ["kd:62477","잘못","jalmot","mistake / fault",2,"personality","noun"],
  ["kd:60322","찾아오다","chajaoda","to come to visit",2,"everyday-verbs|social","verb"],
  ["kd:71002","여동생","yeodongsaeng","younger sister",2,"family","noun"],
  ["kd:57278","깎다","kkakda","to cut / to peel",2,"appearance|cooking|shopping|everyday-verbs","verb"],
  ["kd:62311","서두르다","seodureuda","to hurry",2,"personality|everyday-verbs","verb"],
  ["kd:61518","미래","mirae","future",2,"time","noun"],
  ["kd:73966","예","ye","yes (polite)",2,"greetings|feelings|phrases","interjection"],
  ["kd:69465","목적","mokjeok","purpose",2,"general","noun"],
  ["kd:20207","방학","banghak","school vacation",2,"school|seasons","noun"],
  ["kd:18381","고치다","gochida","to fix / to repair",2,"home|hospital|everyday-verbs","verb"],
  ["kd:60216","지나가다","jinagada","to pass by",2,"everyday-verbs","verb"],
  ["kd:31842","졸업","joreop","graduation",2,"school","noun"],
  ["kd:61280","기자","gija","reporter / journalist",2,"jobs","noun"],
  ["kd:64947","실수","silsu","mistake",2,"daily-life","noun"],
  ["kd:31450","간호사","ganhosa","nurse",2,"jobs","noun"],
  ["kd:71099","시민","simin","citizen",2,"society","noun"],
  ["kd:58169","통하다","tonghada","to go through (connect)",2,"general","verb"],
  ["kd:28818","김치","gimchi","kimchi",2,"korean-food","noun"],
  ["kd:72145","춤추다","chumchuda","to dance",2,"music|everyday-verbs","verb"],
  ["kd:66587","키우다","kiuda","to raise (grow)",2,"animals|everyday-verbs","verb"],
  ["kd:66584","크다","keuda","to grow (up)",2,"everyday-verbs|describing","verb"],
  ["kd:17787","자르다","jareuda","to cut",2,"daily-routine|everyday-verbs","verb"],
  ["kd:61524","경우","gyeong-u","case / circumstance",2,"social","noun"],
  ["kd:72149","취미","chwimi","hobby",2,"hobbies","noun"],
  ["kd:67844","옳다","olta","right (correct)",2,"thinking","adjective"],
  ["kd:32793","크리스마스","keuriseumaseu","Christmas",2,"time","noun"],
  ["kd:30197","새","sae","bird",2,"animals","noun"],
  ["kd:81672","소주","soju","soju",2,"drinks","noun"],
  ["kd:62979","상처","sangcheo","wound",2,"hospital","noun"],
  ["kd:70810","똑바로","ttokbaro","straight",2,"describing","adverb"],
  ["kd:62417","동네","dongne","neighborhood",2,"home","noun"],
  ["kd:40078","기쁘다","gippeuda","happy / glad",2,"feelings","adjective"],
  ["kd:62512","야구","yagu","baseball",2,"sports","noun"],
  ["kd:61306","대회","daehoe","competition",2,"social","noun"],
  ["kd:31502","지갑","jigap","wallet",2,"clothes","noun"],
  ["kd:62380","점","jeom","dot / point",2,"describing","noun"],
  ["kd:63606","지다","jida","to lose (a game)",2,"sports|everyday-verbs|social","verb"],
  ["kd:28635","감기","gamgi","cold (illness)",2,"hospital","noun"],
  ["kd:57833","방금","banggeum","just a moment ago",2,"time","adverb"],
  ["kd:25302","전부","jeonbu","all of it (entirely)",2,"how-much","adverb"],
  ["kd:20228","사월","sawol","April",2,"months","noun"],
  ["kd:62508","소파","sopa","sofa",2,"home","noun"],
  ["kd:71338","아무리","amuri","no matter how",2,"how-much","adverb"],
  ["kd:28231","벽","byeok","wall",2,"home","noun"],
  ["kd:62883","흰색","hinsaek","white (color)",2,"colors","noun"],
  ["kd:64544","동시","dongsi","same time",2,"time","noun"],
  ["kd:75763","적","jeok","enemy",2,"people","noun"],
  ["kd:89918","없이","eopssi","without",2,"social","adverb"],
  ["kd:29767","정하다","jeonghada","to decide",2,"everyday-verbs|social","verb"],
  ["kd:30212","중학교","junghakgyo","middle school",2,"school","noun"],
  ["kd:62821","성격","seonggyeok","personality",2,"personality","noun"],
  ["kd:29029","새롭다","saeropda","new / fresh",2,"describing","adjective"],
  ["kd:31524","냉장고","naengjanggo","refrigerator",2,"home","noun"],
  ["kd:32185","소설","soseol","novel",2,"arts","noun"],
  ["kd:72123","초","cho","early part (of)",2,"time","dependent noun"],
  ["kd:71103","우산","usan","umbrella",2,"clothes","noun"],
  ["kd:67896","새로","saero","newly",2,"social","adverb"],
  ["kd:62063","눕다","nupda","to lie down",2,"daily-routine|everyday-verbs","verb"],
  ["kd:34764","금방","geumbang","soon",2,"time","adverb"],
  ["kd:26850","생선","saengseon","fish (as food)",2,"cooking|sea","noun"],
  ["kd:29772","참다","chamda","to endure (hold back)",2,"everyday-verbs","verb"],
  ["kd:83170","치료","chiryo","treatment",2,"hospital","noun"],
  ["kd:58153","전화번호","jeonhwabeonho","phone number",2,"technology","noun"],
  ["kd:62411","공장","gongjang","factory",2,"city","noun"],
  ["kd:57641","반찬","banchan","side dish",2,"korean-food|restaurant","noun"],
  ["kd:26844","백화점","baekhwajeom","department store",2,"city","noun"],
  ["kd:72147","충분하다","chungbunhada","enough (sufficient)",2,"how-much","adjective"],
  ["kd:67850","왜냐하면","waenyahamyeon","because",2,"little-words","adverb"],
  ["kd:62516","오월","owol","May",2,"months","noun"],
  ["kd:48061","한복","hanbok","hanbok (Korean dress)",2,"clothes","noun"],
  ["kd:56794","반드시","bandeusi","without fail",2,"how-much","adverb"],
  ["kd:62839","끊다","kkeunta","to cut",2,"everyday-verbs|talking","verb"],
  ["kd:61854","삼","sam","three (Sino-Korean)",2,"numbers","numeral"],
  ["kd:64492","늘다","neulda","to increase",2,"everyday-verbs|how-much","verb"],
  ["kd:40105","노래방","noraebang","karaoke",2,"city|music","noun"],
  ["kd:35136","궁금하다","gunggeumhada","curious",2,"thinking","adjective"],
  ["kd:59096","벌다","beolda","to earn",2,"shopping|everyday-verbs","verb"],
  ["kd:65975","아까","akka","a moment ago",2,"time","adverb"],
  ["kd:62741","달다","dalda","sweet",2,"cooking","adjective"],
  ["kd:62501","고개","gogae","head (neck)",2,"body","noun"],
  ["kd:70054","영국","yeongguk","the UK (England)",2,"city","noun"],
  ["kd:70992","여권","yeogwon","passport",2,"transport|travel","noun"],
  ["kd:67807","열","yeol","fever",2,"hospital","noun"],
  ["kd:59230","나머지","nameoji","the rest",2,"how-much","noun"],
  ["kd:62270","라면","ramyeon","ramen (instant noodles)",2,"korean-food|snacks","noun"],
  ["kd:80595","치킨","chikin","fried chicken",2,"meals|snacks","noun"],
  ["kd:71732","착하다","chakada","kind (good-natured)",2,"personality","adjective"],
  ["kd:60346","그럼","geureom","then / in that case",2,"little-words","adverb"],
  ["kd:19935","고르다","goreuda","to choose",2,"everyday-verbs","verb"],
  ["kd:71297","특별하다","teukbyeolhada","special",2,"thinking","adjective"],
  ["kd:70871","점점","jeomjeom","gradually",2,"how-much","adverb"],
  ["kd:62263","그러나","geureona","however",2,"little-words","adverb"],
  ["kd:62466","직원","jigwon","employee",2,"jobs","noun"],
  ["kd:58297","직장","jikjang","workplace",2,"jobs","noun"],
  ["kd:15754","막걸리","makgeolli","rice wine",2,"drinks","noun"],
  ["kd:70718","그렇지만","geureochiman","but / however",2,"little-words","adverb"],
  ["kd:68334","독일","dogil","Germany",2,"city","noun"],
  ["kd:70633","유월","yuwol","June",2,"months","noun"],
  ["kd:60094","경기","gyeonggi","game / match (sports)",2,"sports","noun"],
  ["kd:61884","삼월","samwol","March",2,"months","noun"],
  ["kd:17236","검사","geomsa","test / examination",2,"hospital","noun"],
  ["kd:34873","넷","net","four (native)",2,"numbers","numeral"],
  ["kd:72122","쳐다보다","cheodaboda","to look up at",2,"everyday-verbs","verb"],
  ["kd:26848","불고기","bulgogi","bulgogi",2,"korean-food","noun"],
  ["kd:70001","프랑스","peurangseu","France",2,"city","noun"],
  ["kd:55485","대통령","daetongnyeong","president",2,"society","noun"],
  ["kd:70069","월요일","woryoil","Monday",2,"days","noun"],
  ["kd:26869","식탁","siktak","dining table",2,"home","noun"],
  ["kd:62661","가득","gadeuk","fully",2,"how-much","adverb"],
  ["kd:66583","주위","juwi","surroundings (area)",2,"directions","noun"],
  ["kd:58195","종류","jongnyu","kind / type",2,"general","noun"],
  ["kd:26900","지난달","jinandal","last month",2,"months","noun"],
  ["kd:17824","빌리다","billida","to borrow",2,"shopping|everyday-verbs","verb"],
  ["kd:70702","간단하다","gandanhada","simple",2,"how-much","adjective"],
  ["kd:28643","목욕","mogyok","bath",2,"daily-routine","noun"],
  ["kd:22537","계절","gyejeol","season",2,"seasons","noun"],
  ["kd:62696","바닥","badak","floor",2,"home","noun"],
  ["kd:69055","설날","seollal","Lunar New Year",2,"months","noun"],
  ["kd:63164","선택","seontaek","choice",2,"shopping","noun"],
  ["kd:69061","추석","chuseok","Chuseok (Thanksgiving)",2,"time","noun"],
  ["kd:71729","기간","gigan","period / term",2,"time","noun"],
  ["kd:26891","운동장","undongjang","sports field",2,"city|sports","noun"],
  ["kd:64215","속도","sokdo","speed",2,"describing","noun"],
  ["kd:71481","틀리다","teullida","to be wrong",2,"everyday-verbs|thinking","verb"],
  ["kd:28806","남성","namseong","male / man",2,"people","noun"],
  ["kd:70752","이전","ijeon","before (earlier time)",2,"time","noun"],
  ["kd:68091","오렌지","orenji","orange",2,"fruits","noun"],
  ["kd:31487","이웃","iut","neighbor",2,"people","noun"],
  ["kd:18286","과자","gwaja","cookie / chips (snack)",2,"snacks","noun"],
  ["kd:75797","조용히","joyonghi","quietly",2,"personality","adverb"],
  ["kd:61135","마치다","machida","to finish",2,"daily-routine|everyday-verbs","verb"],
  ["kd:31505","피아노","piano","piano",2,"music","noun"],
  ["kd:26962","뽑다","ppopda","to pull out",2,"everyday-verbs","verb"],
  ["kd:15782","만두","mandu","dumplings",2,"korean-food","noun"],
  ["kd:91709","흘리다","heullida","to spill (shed)",2,"daily-routine|everyday-verbs","verb"],
  ["kd:73256","희망","himang","hope",2,"feelings","noun"],
  ["kd:57331","치마","chima","skirt",2,"clothes","noun"],
  ["kd:71470","칠","chil","seven (Sino-Korean)",2,"numbers","numeral"],
  ["kd:58106","김밥","gimbap","gimbap (seaweed rice roll)",2,"korean-food|snacks","noun"],
  ["kd:62102","줄이다","jurida","to reduce",2,"everyday-verbs|how-much","verb"],
  ["kd:70724","역","yeok","station",2,"transport","noun"],
  ["kd:82055","편의점","pyeonuijeom","convenience store",2,"city","noun"],
  ["kd:57315","재미없다","jaemieopda","not fun",2,"feelings","adjective"],
  ["kd:20190","구월","guwol","September",2,"months","noun"],
  ["kd:71334","편하다","pyeonhada","comfortable",2,"feelings","adjective"],
  ["kd:14930","된장찌개","doenjangjjigae","soybean paste stew",2,"korean-food","noun"],
  ["kd:18396","고프다","gopeuda","hungry",2,"describing","adjective"],
  ["kd:70796","자꾸","jakku","repeatedly",2,"time","adverb"],
  ["kd:65973","아가씨","agassi","young lady",2,"people","noun"],
  ["kd:15180","떡볶이","tteokbokki","tteokbokki (spicy rice cakes)",2,"korean-food|snacks","noun"],
  ["kd:71066","비빔밥","bibimbap","bibimbap",2,"korean-food","noun"],
  ["kd:26856","수건","sugeon","towel",2,"home","noun"],
  ["kd:64703","모시다","mosida","to escort (honorific)",2,"everyday-verbs|social","verb"],
  ["kd:32777","냉면","naengmyeon","cold noodles",2,"korean-food","noun"],
  ["kd:17289","금요일","geumyoil","Friday",2,"days","noun"],
  ["kd:56292","미리","miri","in advance",2,"time","adverb"],
  ["kd:75789","정신","jeongsin","mind / spirit",2,"describing","noun"],
  ["kd:26909","피자","pija","pizza",2,"meals","noun"],
  ["kd:73223","형제","hyeongje","siblings (brothers)",2,"family","noun"],
  ["kd:83178","직업","jigeop","occupation",2,"jobs","noun"],
  ["kd:83165","오랫동안","oraedong-an","for ages",2,"time","noun"],
  ["kd:62506","산책","sanchaek","walk (stroll)",2,"hobbies","noun"],
  ["kd:32543","김치찌개","gimchijjigae","kimchi stew",2,"korean-food","noun"],
  ["kd:62450","가격","gagyeok","price",2,"shopping","noun"],
  ["kd:61847","삼겹살","samgyeopsal","pork belly",2,"cooking","noun"],
  ["kd:71487","지역","jiyeok","area / region",2,"city","noun"],
  ["kd:62318","그만두다","geumanduda","to quit",2,"everyday-verbs|social","verb"],
  ["kd:71138","이사","isa","moving (house)",2,"home","noun"],
  ["kd:15172","떡국","tteokguk","rice cake soup",2,"korean-food","noun"],
  ["kd:62272","부모님","bumonim","parents (polite)",2,"family","noun"],
  ["kd:82137","죽이다","jugida","to kill",2,"everyday-verbs","verb"],
  ["kd:28847","십","sip","ten (Sino-Korean)",2,"numbers","numeral"],
  ["kd:53811","가져가다","gajeogada","to take (away)",2,"everyday-verbs|social","verb"],
  ["kd:93377","순두부찌개","sundubujjigae","soft tofu stew",2,"korean-food","noun"],
  ["kd:73257","양복","yangbok","suit",2,"clothes","noun"],
  ["kd:62494","가까이","gakkai","close / near",2,"directions","adverb"],
  ["kd:67785","연필","yeonpil","pencil",2,"school","noun"],
  ["kd:29777","막히다","makida","to be blocked",2,"transport|everyday-verbs","verb"],
  ["kd:20286","형","hyeong","older brother (male’s)",2,"family","noun"],
  ["kd:40639","대","dae","(counter) cars, machines",2,"numbers","dependent noun"],
  ["kd:62471","길이","giri","length",2,"describing","noun"],
  ["kd:27805","대사관","daesagwan","embassy",2,"city","noun"],
  ["kd:61519","모임","moim","gathering (meeting)",2,"social","noun"],
  ["kd:57314","잠자다","jamjada","to sleep (take a nap)",2,"daily-routine|everyday-verbs","verb"],
  ["kd:49095","웃음","useum","laughter / smile",2,"daily-life","noun"],
  ["kd:66232","맞다","matda","to receive (greet)",2,"everyday-verbs","verb"],
  ["kd:74177","밀다","milda","to push",2,"everyday-verbs","verb"],
  ["kd:69484","반대","bandae","opposite",2,"directions","noun"],
  ["kd:91767","주로","juro","mainly",2,"how-much","adverb"],
  ["kd:31663","검은색","geomeunsaek","black",2,"colors","noun"],
  ["kd:63500","늙다","neukda","to grow old",2,"hospital|everyday-verbs","verb"],
  ["kd:29630","간","gan","between (relation)",2,"people","dependent noun"],
  ["kd:89860","어둡다","eodupda","dark",2,"describing","adjective"],
  ["kd:73400","다치다","dachida","to get hurt",2,"hospital|everyday-verbs","verb"],
  ["kd:62513","양말","yangmal","socks",2,"clothes","noun"],
  ["kd:62242","기르다","gireuda","to raise / to grow",2,"appearance|everyday-verbs","verb"],
  ["kd:37062","그러다","geureoda","to do so",2,"little-words","verb"],
  ["kd:72468","해","hae","sun",2,"landscape","noun"],
  ["kd:26872","실례","sillye","rudeness (excuse me)",2,"greetings|social","noun"],
  ["kd:72239","누르다","nureuda","to press",2,"everyday-verbs","verb"],
  ["kd:62740","새벽","saebyeok","dawn",2,"time","noun"],
  ["kd:70758","인기","ingi","popularity",2,"arts","noun"],
  ["kd:64541","데려가다","deryeogada","to take someone",2,"everyday-verbs|social","verb"],
  ["kd:30188","팔월","parwol","August",2,"months","noun"],
  ["kd:62406","법","beop","law",2,"society","noun"],
  ["kd:62312","지르다","jireuda","to yell",2,"everyday-verbs","verb"],
  ["kd:28629","교과서","gyogwaseo","textbook",2,"school","noun"],
  ["kd:34882","구","gu","nine (Sino-Korean)",2,"numbers","numeral"],
  ["kd:66883","살","sal","flesh / weight",2,"body","noun"],
  ["kd:29614","여섯","yeoseot","six (native)",2,"numbers","numeral"],
  ["kd:43805","농담","nongdam","joke",2,"talking","noun"],
  ["kd:22109","올리다","ollida","to raise",2,"shopping|everyday-verbs","verb"],
  ["kd:59372","부드럽다","budeureopda","soft",2,"describing","adjective"],
  ["kd:64368","걸어오다","georeooda","to walk (here)",2,"everyday-verbs","verb"],
  ["kd:35269","규칙","gyuchik","rule",2,"social","noun"],
  ["kd:65119","시대","sidae","era / age",2,"time","noun"],
  ["kd:30186","칠월","chirwol","July",2,"months","noun"],
  ["kd:66306","선배","seonbae","senior (at school or work)",2,"people","noun"],
  ["kd:38323","귀엽다","gwiyeopda","cute",2,"feelings","adjective"],
  ["kd:15355","계란","gyeran","egg",2,"cooking","noun"],
  ["kd:68341","러시아","reosia","Russia",2,"city","noun"],
  ["kd:72469","해","hae","(counter) years",2,"months|landscape","dependent noun"],
  ["kd:36246","그녀","geunyeo","she",2,"little-words","pronoun"],
  ["kd:27764","십이월","sibiwol","December",2,"months","noun"],
  ["kd:58597","국제","gukje","international",2,"society","noun"],
  ["kd:58105","지난주","jinanju","last week",2,"time","noun"],
  ["kd:46944","감사","gamsa","thanks / gratitude",2,"greetings|feelings","noun"],
  ["kd:16080","알아보다","araboda","to look into",2,"everyday-verbs|thinking","verb"],
  ["kd:57299","메뉴","menyu","menu",2,"cooking|restaurant","noun"],
  ["kd:62382","국가","gukga","nation / country",2,"society","noun"],
  ["kd:65066","스타","seuta","star (celebrity)",2,"people","noun"],
  ["kd:55313","무릎","mureup","knee",2,"body","noun"],
  ["kd:26899","주스","juseu","juice",2,"drinks","noun"],
  ["kd:62414","태도","taedo","attitude",2,"personality","noun"],
  ["kd:58152","여학생","yeohaksaeng","female student",2,"school","noun"],
  ["kd:49672","따로","ttaro","separately",2,"social","adverb"],
  ["kd:26858","수영장","suyeongjang","swimming pool",2,"clothes|sports","noun"],
  ["kd:67841","올라오다","ollaoda","to come up",2,"everyday-verbs","verb"],
  ["kd:62296","샤워","syawo","shower",2,"daily-routine","noun"],
  ["kd:71116","서비스","seobiseu","service",2,"restaurant|shopping","noun"],
  ["kd:55175","무척","mucheok","very much",2,"how-much","adverb"],
  ["kd:26894","일월","irwol","January",2,"months","noun"],
  ["kd:66321","달리다","dallida","to run",2,"everyday-verbs","verb"],
  ["kd:64543","도착","dochak","arrival",2,"transport","noun"],
  ["kd:71538","진짜","jinjja","real thing",2,"how-much","noun"],
  ["kd:65299","시월","siwol","October",2,"numbers|months","noun"],
  ["kd:70878","정보","jeongbo","information",2,"general","noun"],
  ["kd:17822","스무","seumu","twenty (native, + noun)",2,"numbers","determiner"],
  ["kd:60099","국내","gungnae","domestic / in-country",2,"city","noun"],
  ["kd:71619","약하다","yakada","weak",2,"hospital","adjective"],
  ["kd:26893","이월","iwol","February",2,"months","noun"],
  ["kd:65342","신부","sinbu","bride",2,"social","noun"],
  ["kd:71373","안전","anjeon","safety",2,"transport","noun"],
  ["kd:72128","초콜릿","chokollit","chocolate",2,"snacks","noun"],
  ["kd:59301","부탁","butak","request / favor",2,"greetings|social","noun"],
  ["kd:65572","보통","botong","usually",2,"social","adverb"],
  ["kd:70778","일곱","ilgop","seven (native)",2,"numbers","numeral"],
  ["kd:65099","섬","seom","island",2,"sea|landscape","noun"],
  ["kd:26886","아이스크림","aiseukeurim","ice cream",2,"snacks","noun"],
  ["kd:63641","노인","noin","elderly person",2,"people","noun"],
  ["kd:72125","초대","chodae","invitation",2,"social","noun"],
  ["kd:62458","크기","keugi","size",2,"describing","noun"],
  ["kd:66372","사용","sayong","use",2,"daily-routine","noun"],
  ["kd:17258","넥타이","nektai","necktie",2,"clothes","noun"],
  ["kd:73270","피다","pida","to bloom",2,"animals|everyday-verbs","verb"],
  ["kd:62830","놀이","nori","play (game)",2,"hobbies","noun"],
  ["kd:83172","스키","seuki","skiing",2,"sports","noun"],
  ["kd:29776","흔들다","heundeulda","to wave (shake)",2,"everyday-verbs","verb"],
  ["kd:64289","소","so","cow",2,"animals","noun"],
  ["kd:32788","노트","noteu","notebook",2,"school","noun"],
  ["kd:61134","만지다","manjida","to touch (handle)",2,"everyday-verbs","verb"],
  ["kd:47886","도로","doro","road",2,"transport","noun"],
  ["kd:58271","헤어지다","heeojida","to part (break up)",2,"everyday-verbs|social","verb"],
  ["kd:17238","콜라","kolla","cola",2,"drinks","noun"],
  ["kd:66278","신호","sinho","signal",2,"talking","noun"],
  ["kd:66319","대학교","daehakgyo","university",2,"school","noun"],
  ["kd:29551","전쟁","jeonjaeng","war",2,"society","noun"],
  ["kd:18273","기숙사","gisuksa","dormitory",2,"school","noun"],
  ["kd:71097","순간","sungan","moment",2,"time","noun"],
  ["kd:62313","뜨다","tteuda","to open (eyes)",2,"everyday-verbs","verb"],
  ["kd:62094","쌀","ssal","rice (uncooked)",2,"cooking","noun"],
  ["kd:64677","마르다","mareuda","to dry",2,"appearance|everyday-verbs","verb"],
  ["kd:26024","경치","gyeongchi","scenery / view",2,"travel|hobbies","noun"],
  ["kd:28236","수요일","suyoil","Wednesday",2,"days","noun"],
  ["kd:58174","밝히다","balkida","to light up",2,"describing","verb"],
  ["kd:29559","부모","bumo","parents",2,"family","noun"],
  ["kd:58560","변호사","byeonhosa","lawyer",2,"society","noun"],
  ["kd:26854","소풍","sopung","picnic",2,"hobbies","noun"],
  ["kd:20269","키","ki","height (stature)",2,"describing","noun"],
  ["kd:73252","휴일","hyu-il","holiday",2,"months|hobbies","noun"],
  ["kd:62879","연구","yeongu","research",2,"school","noun"],
  ["kd:36681","비","bi","rain",2,"weather","noun"],
  ["kd:41234","금지","geumji","ban / prohibition",2,"daily-life","noun"],
  ["kd:57306","사탕","satang","candy",2,"snacks","noun"],
  ["kd:65425","숫자","suja","number / numeral",2,"numbers","noun"],
  ["kd:71341","평소","pyeongso","usual times",2,"time","noun"],
  ["kd:53068","말","mal","horse",2,"animals","noun"],
  ["kd:71812","찾아가다","chajagada","to go visit",2,"everyday-verbs|social","verb"],
  ["kd:72482","행사","haengsa","event",2,"social","noun"],
  ["kd:62819","쉬다","swida","to breathe",2,"everyday-verbs","verb"],
  ["kd:31523","일","il","one (Sino-Korean)",2,"numbers","numeral"],
  ["kd:62332","깨다","kkaeda","to wake up",2,"daily-routine|everyday-verbs","verb"],
  ["kd:31843","햄버거","haembeogeo","hamburger",2,"meals","noun"],
  ["kd:73354","닮다","damda","to resemble",2,"everyday-verbs|describing","verb"],
  ["kd:62870","서류","seoryu","documents",2,"jobs","noun"],
  ["kd:71211","재료","jaeryo","ingredients / materials",2,"cooking","noun"],
  ["kd:73355","기술","gisul","technology",2,"technology","noun"],
  ["kd:72124","초","cho","second (of time)",2,"numbers","dependent noun"],
  ["kd:66320","대학생","daehaksaeng","college student",2,"school","noun"],
  ["kd:15186","똑똑하다","ttokttokada","smart",2,"thinking","adjective"],
  ["kd:62487","짓","jit","act (deed)",2,"social","noun"],
  ["kd:71357","짐","jim","luggage",2,"home|travel","noun"],
  ["kd:83175","상품","sangpum","product",2,"shopping","noun"],
  ["kd:37605","테니스","teniseu","tennis",2,"sports","noun"],
  ["kd:71125","이","i","two (Sino-Korean)",2,"numbers","numeral"],
  ["kd:47410","덕분","deokbun","thanks to",2,"social","noun"],
  ["kd:31451","바나나","banana","banana",2,"fruits","noun"],
  ["kd:62316","지다","jida","to carry on one’s back",2,"everyday-verbs","verb"],
  ["kd:65100","성공","seonggong","success",2,"daily-life","noun"],
  ["kd:29233","각각","gakgak","each / separately",2,"numbers","adverb"],
  ["kd:28484","옛","yet","old (of the past)",2,"time","determiner"],
  ["kd:70896","제대로","jedaero","properly",2,"how-much","adverb"],
  ["kd:67876","들르다","deulleuda","to stop by",2,"daily-routine|everyday-verbs","verb"],
  ["kd:31498","장미","jangmi","rose",2,"plants","noun"],
  ["kd:55874","목요일","mogyoil","Thursday",2,"days","noun"],
  ["kd:62323","생각나다","saenggangnada","to come to mind",2,"everyday-verbs|thinking","verb"],
  ["kd:71226","저렇다","jeoreota","like that",2,"little-words","adjective"],
  ["kd:26820","남동생","namdongsaeng","younger brother",2,"family","noun"],
  ["kd:64968","심다","simda","to plant",2,"daily-routine|everyday-verbs","verb"],
  ["kd:58107","쇼핑","syoping","shopping",2,"shopping","noun"],
  ["kd:65049","싸다","ssada","to wrap / pack",2,"everyday-verbs","verb"],
  ["kd:62449","인생","insaeng","life",2,"social","noun"],
  ["kd:57272","십일월","sibirwol","November",2,"months","noun"],
  ["kd:66262","대신","daesin","instead (substitute)",2,"time","noun"],
  ["kd:60409","비누","binu","soap",2,"home","noun"],
  ["kd:58299","구하다","guhada","to look for / to get",2,"everyday-verbs","verb"],
  ["kd:62827","맡다","matda","to take charge of",2,"social","verb"],
  ["kd:71484","펴다","pyeoda","to spread (open)",2,"everyday-verbs","verb"],
  ["kd:44797","휴지","hyuji","tissue",2,"home","noun"],
  ["kd:61387","당장","dangjang","right away",2,"time","noun"],
  ["kd:70787","딸기","ttalgi","strawberry",2,"fruits","noun"],
  ["kd:47384","더럽다","deoreopda","dirty",2,"home","adjective"],
  ["kd:70754","이틀","iteul","two days",2,"time","noun"],
  ["kd:60877","불쌍하다","bulssanghada","pitiful",2,"feelings","adjective"],
  ["kd:82141","중간","junggan","middle",2,"directions","noun"],
  ["kd:60489","달력","dallyeok","calendar",2,"months|home","noun"],
  ["kd:23937","계단","gyedan","stairs",2,"home","noun"],
  ["kd:73274","하얗다","hayata","white",2,"colors","adjective"],
  ["kd:66643","사라지다","sarajida","to disappear",2,"everyday-verbs","verb"],
  ["kd:71319","퍼센트","peosenteu","percent (%)",2,"how-much","dependent noun"],
  ["kd:71578","짜다","jjada","salty",2,"cooking","adjective"],
  ["kd:89811","돼지고기","dwaejigogi","pork",2,"cooking","noun"],
  ["kd:62742","미치다","michida","to go crazy",2,"thinking","verb"],
  ["kd:29609","아홉","ahop","nine (native)",2,"numbers","numeral"],
  ["kd:58173","싣다","sitda","to load",2,"everyday-verbs","verb"],
  ["kd:70774","인터넷","inteonet","Internet",2,"technology","noun"],
  ["kd:62352","꾸다","kkuda","to dream",2,"daily-routine|everyday-verbs","verb"],
  ["kd:71168","이상","isang","abnormality",2,"describing","noun"],
  ["kd:80614","친하다","chinhada","close (friendly)",2,"people","adjective"],
  ["kd:61342","데리다","derida","to take along",2,"social","verb"],
  ["kd:36019","백","baek","hundred",2,"numbers","numeral"],
  ["kd:64132","세다","seda","strong",2,"hospital","adjective"],
  ["kd:62052","조사","josa","survey / investigation",2,"society","noun"],
  ["kd:58204","배우","bae-u","actor",2,"arts","noun"],
  ["kd:26896","점심시간","jeomsimsigan","lunch break",2,"time","noun"],
  ["kd:29764","막다","makda","to block",2,"everyday-verbs","verb"],
  ["kd:86862","급하다","geupada","urgent / in a hurry",2,"time|personality","adjective"],
  ["kd:70829","전기","jeongi","electricity",2,"home","noun"],
  ["kd:74131","맵다","maepda","spicy",2,"cooking","adjective"],
  ["kd:62652","바르다","bareuda","to apply (spread on)",2,"hospital|everyday-verbs","verb"],
  ["kd:62095","쌓다","ssata","to pile up",2,"everyday-verbs","verb"],
  ["kd:28647","약국","yakguk","pharmacy",2,"hospital","noun"],
  ["kd:56092","마치","machi","as if",2,"general","adverb"],
  ["kd:50523","땀","ttam","sweat",2,"hospital","noun"],
  ["kd:14369","더욱","deouk","even more",2,"how-much","adverb"],
  ["kd:14379","데려오다","deryeooda","to bring someone",2,"everyday-verbs|social","verb"],
  ["kd:60125","부끄럽다","bukkeureopda","shy / embarrassed",2,"feelings","adjective"],
  ["kd:72480","행복","haengbok","happiness",2,"feelings","noun"],
  ["kd:73251","휴가","hyuga","vacation",2,"travel|hobbies","noun"],
  ["kd:73228","화가","hwaga","painter",2,"arts","noun"],
  ["kd:62519","정류장","jeongnyujang","bus stop",2,"transport","noun"],
  ["kd:28814","마찬가지","machangaji","same thing",2,"general","noun"],
  ["kd:17189","아니요","aniyo","no",2,"greetings|feelings|phrases","interjection"],
  ["kd:66577","올림픽","ollimpik","Olympics",2,"sports|arts","noun"],
  ["kd:83169","변화","byeonhwa","change",2,"social","noun"],
  ["kd:71070","빨갛다","ppalgata","red (bright)",2,"colors","adjective"],
  ["kd:66315","이루다","iruda","to achieve",2,"everyday-verbs","verb"],
  ["kd:61142","삼촌","samchon","uncle",2,"family","noun"],
  ["kd:73231","화요일","hwayoil","Tuesday",2,"days","noun"],
  ["kd:26849","빨간색","ppalgansaek","red (color)",2,"colors","noun"],
  ["kd:60102","굽다","gupda","to grill / to bake",2,"cooking|everyday-verbs","verb"],
  ["kd:60089","개인","gaein","individual",2,"social","noun"],
  ["kd:17312","감정","gamjeong","emotion / feeling",2,"feelings","noun"],
  ["kd:67586","열차","yeolcha","train",2,"transport","noun"],
  ["kd:45169","깊이","gipi","deeply",2,"how-much","adverb"],
  ["kd:87955","혹시","hoksi","by any chance",2,"how-much","adverb"],
  ["kd:70890","정치","jeongchi","politics",2,"society","noun"],
  ["kd:75803","주머니","jumeoni","pocket / pouch",2,"clothes","noun"],
  ["kd:71305","파란색","paransaek","blue (color)",2,"colors","noun"],
  ["kd:21353","과학","gwahak","science",2,"school","noun"],
  ["kd:64729","젖다","jeotda","to get wet",2,"everyday-verbs","verb"],
  ["kd:62416","지구","jigu","Earth",2,"landscape","noun"],
  ["kd:24163","서점","seojeom","bookstore",2,"school","noun"],
  ["kd:77632","세탁기","setakgi","washing machine",2,"home","noun"],
  ["kd:65380","술집","suljip","bar",2,"restaurant","noun"],
  ["kd:40293","등산","deungsan","hiking",2,"sports","noun"],
  ["kd:74125","혀","hyeo","tongue",2,"body","noun"],
  ["kd:62801","상자","sangja","box (case)",2,"numbers","noun"],
  ["kd:37744","깜짝","kkamjjak","with a start",2,"describing","adverb"],
  ["kd:71340","아버님","abeonim","father (honorific)",2,"family","noun"],
  ["kd:52954","만일","manil","in case (supposing)",2,"little-words","noun"],
  ["kd:58108","둘째","duljjae","second",2,"time","numeral"],
  ["kd:20211","배","bae","stomach (belly)",2,"body","noun"],
  ["kd:29555","수박","subak","watermelon",2,"fruits","noun"],
  ["kd:69580","살리다","sallida","to save (a life)",2,"everyday-verbs","verb"],
  ["kd:55534","메시지","mesiji","message",2,"talking","noun"],
  ["kd:45290","높이","nopi","height",2,"describing","noun"],
  ["kd:68088","오래간만","oraeganman","a long time (no see)",2,"time","noun"],
  ["kd:37070","그립다","geuripda","to miss (longing)",2,"feelings","adjective"],
  ["kd:31485","외국어","oegugeo","foreign language",2,"talking","noun"],
  ["kd:89810","향하다","hyanghada","to head toward (face)",2,"directions","verb"],
  ["kd:40022","기름","gireum","oil",2,"cooking|landscape","noun"],
  ["kd:71730","차갑다","chagapda","cold",2,"describing","adjective"],
  ["kd:62454","죽음","jugeum","death",2,"daily-life","noun"],
  ["kd:62277","그럼","geureom","of course",2,"phrases|describing","interjection"],
  ["kd:66311","인사","insa","greeting",2,"greetings|social","noun"],
  ["kd:64391","낳다","nata","to give birth",2,"everyday-verbs","verb"],
  ["kd:31486","우체국","ucheguk","post office",2,"city","noun"],
  ["kd:49314","지난해","jinanhae","last year (past year)",2,"time","noun"],
  ["kd:62488","시골","sigol","countryside",2,"city","noun"],
  ["kd:40080","기쁨","gippeum","joy",2,"feelings","noun"],
  ["kd:58151","남학생","namhaksaeng","male student",2,"school","noun"],
  ["kd:52143","똑같이","ttokgachi","equally",2,"describing","adverb"],
  ["kd:62514","에어컨","eeokeon","air conditioner",2,"home","noun"],
  ["kd:17284","여덟","yeodeol","eight (native)",2,"numbers","numeral"],
  ["kd:89816","틀다","teulda","to twist (turn on)",2,"everyday-verbs","verb"],
  ["kd:29719","못하다","motada","worse (inferior)",2,"thinking","adjective"],
  ["kd:30305","관련","gwallyeon","connection / relation",2,"social","noun"],
  ["kd:73266","푸르다","pureuda","blue-green (lush)",2,"colors","adjective"],
  ["kd:58495","벗어나다","beoteonada","to get out of",2,"general","verb"],
  ["kd:75801","좁다","jopda","narrow / small",2,"describing","adjective"],
  ["kd:62268","닭고기","dakgogi","chicken (meat)",2,"cooking","noun"],
  ["kd:91875","즉","jeuk","namely",2,"little-words","adverb"],
  ["kd:71579","짜증","jjajeung","irritation",2,"feelings","noun"],
  ["kd:17234","노란색","noransaek","yellow",2,"colors","noun"],
  ["kd:74135","활동","hwaldong","activity",2,"social","noun"],
  ["kd:32791","초등학교","chodeunghakgyo","elementary school",2,"school","noun"],
  ["kd:62479","박사","baksa","doctorate (Ph.D.)",2,"school","noun"],
  ["kd:31454","배","bae","pear (fruit)",2,"fruits","noun"],
  ["kd:62808","포도","podo","grape",2,"fruits","noun"],
  ["kd:71058","붉다","bukda","red (deep)",2,"colors","adjective"],
  ["kd:67078","어젯밤","eojebam","last night",2,"time","noun"],
  ["kd:60100","국민","gungmin","citizens / the people",2,"society","noun"],
  ["kd:26229","계산","gyesan","calculation",2,"shopping","noun"],
  ["kd:62509","슈퍼마켓","syupeomaket","supermarket",2,"city","noun"],
  ["kd:43863","긴장","ginjang","tension / nervousness",2,"feelings","noun"],
  ["kd:72390","표정","pyojeong","facial expression",2,"appearance","noun"],
  ["kd:66312","새끼","saekki","baby animal",2,"animals","noun"],
  ["kd:73915","안되다","andoeda","to not go well",2,"feelings|everyday-verbs","verb"],
  ["kd:66122","신","sin","shoes",2,"clothes","noun"],
  ["kd:70897","제목","jemok","title",2,"talking","noun"],
  ["kd:23381","고등학생","godeunghaksaeng","high school student",2,"school","noun"],
  ["kd:31788","제발","jebal","please (begging)",2,"how-much","adverb"],
  ["kd:73071","현금","hyeongeum","cash",2,"shopping","noun"],
  ["kd:70820","육","yuk","six (Sino-Korean)",2,"numbers","numeral"],
  ["kd:62281","끌다","kkeulda","to pull / to drag",2,"social","verb"],
  ["kd:17264","결국","gyeolguk","in the end / finally",2,"time","noun"],
  ["kd:62490","글자","geulja","letter / character",2,"talking","noun"],
  ["kd:18380","고통","gotong","pain",2,"describing","noun"],
  ["kd:15252","공책","gongchaek","notebook",2,"school","noun"],
  ["kd:45747","감다","gamda","to close (eyes)",2,"everyday-verbs","verb"],
  ["kd:49093","환경","hwangyeong","environment",2,"landscape","noun"],
  ["kd:17866","여보세요","yeoboseyo","hello (on the phone)",2,"greetings|feelings|phrases","interjection"],
  ["kd:59074","번째","beonjjae","(ordinal) -th",2,"numbers","dependent noun"],
  ["kd:67843","옮기다","omgida","to move (something)",2,"home","verb"],
  ["kd:31504","칫솔","chisol","toothbrush",2,"home","noun"],
  ["kd:17167","천","cheon","thousand",2,"numbers","numeral"],
  ["kd:69489","받아들이다","badadeurida","to accept",2,"thinking","verb"],
  ["kd:77501","젓가락","jeogarak","chopsticks",2,"cooking|restaurant","noun"],
  ["kd:24991","익숙하다","iksukada","familiar / used to",2,"thinking","adjective"],
  ["kd:67854","외롭다","oeropda","lonely",2,"feelings","adjective"],
  ["kd:62396","역할","yeokhal","role",2,"social","noun"],
  ["kd:70750","이용","iyong","use",2,"daily-routine","noun"],
  ["kd:72120","청소년","cheongsonyeon","teenager",2,"people","noun"],
  ["kd:65154","숟가락","sutgarak","spoon",2,"numbers|cooking|restaurant","noun"],
  ["kd:62405","효과","hyogwa","effect",2,"general","noun"],
  ["kd:71196","자세히","jasehi","in detail",2,"how-much","adverb"],
  ["kd:61183","나서다","naseoda","to step forward",2,"everyday-verbs","verb"],
  ["kd:56330","바깥","bakkat","outside",2,"directions","noun"],
  ["kd:75753","입술","ipsul","lips",2,"body","noun"],
  ["kd:59474","끓이다","kkeurida","to boil (something)",2,"cooking|everyday-verbs","verb"],
  ["kd:62463","숨","sum","breath",2,"hospital","noun"],
  ["kd:61329","사전","sajeon","dictionary",2,"school","noun"],
  ["kd:53853","건너다","geonneoda","to cross",2,"transport|everyday-verbs","verb"],
  ["kd:91749","조건","jogeon","condition",2,"general","noun"],
  ["kd:15901","배","bae","times (multiple)",2,"numbers","noun"],
  ["kd:62481","해외","hae-oe","overseas",2,"city|travel","noun"],
  ["kd:49923","막","mak","just (now)",2,"time","adverb"],
  ["kd:65118","시내","sinae","downtown",2,"home","noun"],
  ["kd:61300","달리다","dallida","to be hung",2,"general","verb"],
  ["kd:62384","경제","gyeongje","economy",2,"shopping","noun"],
  ["kd:71101","식구","sikgu","family member",2,"family","noun"],
  ["kd:50270","대상","daesang","target (subject)",2,"general","noun"],
  ["kd:74396","어머님","eomeonim","mother (honorific)",2,"family","noun"],
  ["kd:29775","그치다","geuchida","to stop (rain)",2,"weather|everyday-verbs","verb"],
  ["kd:30117","청바지","cheongbaji","jeans",2,"clothes","noun"],
  ["kd:63547","세수","sesu","washing one’s face",2,"daily-routine","noun"],
  ["kd:17882","가리키다","garikida","to point at",2,"everyday-verbs","verb"],
  ["kd:71697","일으키다","ireukida","to cause",2,"everyday-verbs","verb"],
  ["kd:71133","이날","inal","that day",2,"time","noun"],
  ["kd:59725","부자","buja","rich person",2,"people","noun"],
  ["kd:93505","스물","seumul","twenty (native)",2,"numbers","numeral"],
  ["kd:25578","걸음","georeum","step",2,"daily-routine","noun"],
  ["kd:41586","녀석","nyeoseok","guy (informal)",2,"people","dependent noun"],
  ["kd:31570","서른","seoreun","thirty (native)",2,"numbers","numeral"],
  ["kd:62496","지다","jida","to set (sun)",2,"weather","verb"],
  ["kd:73234","확실하다","hwaksilhada","certain",2,"describing","adjective"],
  ["kd:75781","정리","jeongni","organizing / tidying up",2,"home","noun"],
  ["kd:56098","낚시","naksi","fishing",2,"sea|hobbies","noun"],
  ["kd:41850","년대","nyeondae","decade (e.g. 1990s)",2,"time","dependent noun"],
  ["kd:15680","비다","bida","to be empty",2,"everyday-verbs|how-much","verb"],
  ["kd:37235","차다","chada","cold (to the touch)",2,"describing","adjective"],
  ["kd:19225","고민","gomin","worry / concern",2,"thinking","noun"],
  ["kd:26903","치약","chiyak","toothpaste",2,"home","noun"],
  ["kd:37609","책임","chaegim","responsibility",2,"feelings","noun"],
  ["kd:29774","썰다","sseolda","to slice",2,"cooking|everyday-verbs","verb"],
  ["kd:22460","운동화","undonghwa","sneakers",2,"clothes","noun"],
  ["kd:56257","미안","mian","sorry (apology)",2,"feelings","noun"],
  ["kd:49496","당연하다","dang-yeonhada","natural (obvious)",2,"thinking","adjective"],
  ["kd:92072","입구","ipgu","entrance",2,"transport","noun"],
  ["kd:67895","살펴보다","salpyeoboda","to look over",2,"thinking","verb"],
  ["kd:15826","거리","geori","distance",2,"directions","noun"],
  ["kd:57784","방문","bangmun","visit",2,"social","noun"],
  ["kd:76331","진정하다","jinjeonghada","genuine",2,"feelings","adjective"],
  ["kd:23362","자장면","jajangmyeon","black bean noodles",2,"korean-food","noun"],
  ["kd:20052","고모","gomo","aunt (father’s sister)",2,"family","noun"],
  ["kd:67865","요일","yoil","day of the week",2,"days","noun"],
  ["kd:72140","출발","chulbal","departure",2,"transport","noun"],
  ["kd:91328","이리","iri","this way (here)",2,"directions","adverb"],
  ["kd:15961","시끄럽다","sikkeureopda","noisy",2,"home","adjective"],
  ["kd:70776","인형","inhyeong","doll",2,"hobbies","noun"],
  ["kd:67121","어쩌면","eojjeomyeon","maybe",2,"questions","adverb"],
  ["kd:62642","이르다","ireuda","to reach / to arrive",2,"transport","verb"],
  ["kd:71123","섞다","seokda","to mix",2,"cooking|everyday-verbs","verb"],
  ["kd:74128","호랑이","horang-i","tiger",2,"animals","noun"],
  ["kd:65302","시절","sijeol","days / times (period)",2,"time","noun"],
  ["kd:72171","콩","kong","bean",2,"cooking","noun"],
  ["kd:65104","슬픔","seulpeum","sadness",2,"feelings","noun"],
  ["kd:71741","이론","iron","theory",2,"school","noun"],
  ["kd:65105","습관","seupgwan","habit",2,"daily-routine","noun"],
  ["kd:58168","태권도","taegwondo","taekwondo",2,"sports","noun"],
  ["kd:18694","공간","gonggan","space",2,"city","noun"],
  ["kd:62455","등","deung","back (body)",2,"body","noun"],
  ["kd:62079","빛","bit","light",2,"describing","noun"],
  ["kd:58164","약","yak","about (approximately)",2,"how-much","determiner"],
  ["kd:70994","여기저기","yeogijeogi","here and there",2,"directions","noun"],
  ["kd:71690","이루어지다","irueojida","to be achieved",2,"social","verb"],
  ["kd:67327","얼음","eoreum","ice",2,"cooking","noun"],
  ["kd:36778","국","guk","soup",2,"korean-food","noun"],
  ["kd:62053","세기","segi","century",2,"time","noun"],
  ["kd:87909","마흔","maheun","forty (native)",2,"numbers","numeral"],
  ["kd:66942","서양","seoyang","the West",2,"city","noun"],
  ["kd:67315","얼른","eolleun","quickly",2,"personality","adverb"],
  ["kd:62521","중학생","junghaksaeng","middle school student",2,"school","noun"],
  ["kd:73134","애인","aein","boyfriend / girlfriend",2,"people","noun"],
  ["kd:17310","첫째","cheotjjae","first",2,"time","numeral"],
  ["kd:64563","순서","sunseo","order / sequence",2,"time","noun"],
  ["kd:62401","자료","jaryo","materials / data",2,"school","noun"],
  ["kd:64655","떠들다","tteodeulda","to make noise",2,"everyday-verbs|talking","verb"],
  ["kd:71483","팔리다","pallida","to be sold",2,"shopping|everyday-verbs","verb"],
  ["kd:73229","화려하다","hwaryeohada","splendid (flashy)",2,"describing","adjective"],
  ["kd:26901","찌개","jjigae","stew",2,"korean-food","noun"],
  ["kd:26752","거래","georae","deal / transaction",2,"shopping","noun"],
  ["kd:74826","센터","senteo","center",2,"city","noun"],
  ["kd:57275","갈비","galbi","ribs",2,"cooking","noun"],
  ["kd:64948","실패","silpae","failure",2,"daily-life","noun"],
  ["kd:66263","대표","daepyo","representative",2,"time","noun"],
  ["kd:18796","칠판","chilpan","blackboard",2,"school","noun"],
  ["kd:64966","심각하다","simgakada","serious",2,"personality","adjective"],
  ["kd:71691","이르다","ireuda","early",2,"time","adjective"],
  ["kd:58277","작가","jakga","writer / author",2,"arts","noun"],
  ["kd:59843","부족","bujok","shortage",2,"how-much","noun"],
  ["kd:29047","새","sae","gap (space)",2,"how-much","noun"],
  ["kd:73241","회","hoe","(counter) times",2,"numbers","dependent noun"],
  ["kd:71316","지난번","jinanbeon","last time",2,"time","noun"],
  ["kd:71152","이분","ibun","this person (honorific)",2,"little-words","pronoun"],
  ["kd:65510","수사","susa","investigation",2,"society","noun"],
  ["kd:70823","적당하다","jeokdanghada","appropriate",2,"how-much","adjective"],
  ["kd:24037","교사","gyosa","teacher",2,"school","noun"],
  ["kd:31598","팔","pal","eight (Sino-Korean)",2,"numbers","numeral"],
  ["kd:62354","낫다","natda","to recover / heal",2,"hospital|everyday-verbs","verb"],
  ["kd:31702","절대","jeoldae","never / absolutely",2,"how-much","adverb"],
  ["kd:14013","연락","yeollak","getting in touch",2,"social","noun"],
  ["kd:71118","의견","uigyeon","opinion",2,"talking","noun"],
  ["kd:71365","차다","chada","to kick",2,"everyday-verbs","verb"],
  ["kd:62451","기계","gigye","machine",2,"general","noun"],
  ["kd:31509","휴지통","hyujitong","trash can",2,"home","noun"],
  ["kd:73225","호수","hosu","lake",2,"landscape","noun"],
  ["kd:68893","대전","daejeon","Daejeon (city)",2,"city","noun"],
  ["kd:71047","분명히","bunmyeonghi","clearly",2,"how-much","adverb"],
  ["kd:13977","연극","yeongeuk","play (theater)",2,"arts","noun"],
  ["kd:15101","언어","eoneo","language",2,"talking","noun"],
  ["kd:64457","성적","seongjeok","grades",2,"school","noun"],
  ["kd:20530","거지","geoji","beggar",2,"people","noun"],
  ["kd:54831","무","mu","radish (Korean)",2,"vegetables","noun"],
  ["kd:29721","맛없다","madeopda","not tasty",2,"cooking","adjective"],
  ["kd:91770","주사","jusa","injection (shot)",2,"hospital","noun"],
  ["kd:79012","측","cheuk","side (party)",2,"directions","dependent noun"],
  ["kd:63693","방송국","bangsongguk","broadcasting station",2,"jobs","noun"],
  ["kd:63597","소녀","sonyeo","girl",2,"people","noun"],
  ["kd:66277","식품","sikpum","food products",2,"cooking","noun"],
  ["kd:46143","모자라다","mojarada","to be lacking",2,"everyday-verbs|how-much","verb"],
  ["kd:71132","셋째","setjjae","third",2,"time","numeral"],
  ["kd:71298","특별히","teukbyeolhi","specially",2,"personality","adverb"],
  ["kd:66637","빠지다","ppajida","to fall out",2,"hospital","verb"],
  ["kd:65343","신선하다","sinseonhada","fresh",2,"describing","adjective"],
  ["kd:73283","담다","damda","to put in (a container)",2,"everyday-verbs","verb"],
  ["kd:65121","시설","siseol","facilities",2,"home","noun"],
  ["kd:72158","친척","chincheok","relative",2,"family","noun"],
  ["kd:62457","숲","sup","forest",2,"landscape","noun"],
  ["kd:23143","느리다","neurida","slow",2,"describing","adjective"],
  ["kd:72148","충분히","chungbunhi","sufficiently",2,"how-much","adverb"],
  ["kd:51749","매년","maenyeon","every year",2,"months","adverb"],
  ["kd:59469","볼펜","bolpen","ballpoint pen",2,"school","noun"],
  ["kd:62596","쏘다","ssoda","to shoot",2,"everyday-verbs","verb"],
  ["kd:71501","알맞다","almatda","suitable",2,"how-much","adjective"],
  ["kd:62404","차이","chai","difference",2,"how-much","noun"],
  ["kd:60487","달걀","dalgyal","egg",2,"cooking","noun"],
  ["kd:70866","점수","jeomsu","score",2,"school|sports","noun"],
  ["kd:29778","챙기다","chaenggida","to pack (take along)",2,"daily-routine|everyday-verbs","verb"],
  ["kd:59509","부럽다","bureopda","envious",2,"feelings","adjective"],
  ["kd:66563","떼다","tteda","to take off (detach)",2,"general","verb"],
  ["kd:71153","이모","imo","aunt (mother’s sister)",2,"family","noun"],
  ["kd:66285","시다","sida","sour",2,"cooking","adjective"],
  ["kd:71366","차리다","charida","to set (the table)",2,"cooking","verb"],
  ["kd:61076","깨끗이","kkaekkeusi","cleanly",2,"home","adverb"],
  ["kd:37227","차다","chada","to be full (filled)",2,"daily-routine|everyday-verbs","verb"],
  ["kd:62402","표현","pyohyeon","expression",2,"talking","noun"],
  ["kd:57661","반지","banji","ring",2,"clothes","noun"],
  ["kd:71205","잡수시다","japsusida","to eat (honorific)",2,"cooking|everyday-verbs","verb"],
  ["kd:29728","각","gak","each",2,"general","determiner"],
  ["kd:70656","잡히다","japida","to be caught",2,"society","verb"],
  ["kd:89388","토끼","tokki","rabbit",2,"animals","noun"],
  ["kd:72119","청년","cheongnyeon","young adult",2,"people","noun"],
  ["kd:72160","칭찬","chingchan","praise",2,"talking","noun"],
  ["kd:65346","신청","sincheong","application",2,"social","noun"],
  ["kd:85863","감자","gamja","potato",2,"vegetables","noun"],
  ["kd:70784","일반","ilban","general / ordinary",2,"general","noun"],
  ["kd:66267","돌려주다","dollyeojuda","to give back",2,"everyday-verbs|social","verb"],
  ["kd:62261","게다가","gedaga","besides / moreover",2,"little-words","adverb"],
  ["kd:82140","줍다","jupda","to pick up",2,"everyday-verbs","verb"],
  ["kd:57569","바보","babo","fool",2,"people","noun"],
  ["kd:62815","뵙다","boepda","to meet (honorific)",2,"everyday-verbs|social","verb"],
  ["kd:67838","온도","ondo","temperature",2,"describing","noun"],
  ["kd:91753","조카","joka","nephew / niece",2,"family","noun"],
  ["kd:66373","상대","sangdae","the other party",2,"people","noun"],
  ["kd:71291","아마도","amado","probably (emphatic)",2,"thinking","adverb"],
  ["kd:75786","정말로","jeongmallo","truly",2,"how-much","adverb"],
  ["kd:73243","회원","hoewon","member",2,"people","noun"],
  ["kd:46607","대단하다","daedanhada","great (impressive)",2,"thinking","adjective"],
  ["kd:68895","부산","busan","Busan",2,"city","noun"],
  ["kd:64533","달다","dalda","to attach (hang)",2,"clothes|home","verb"],
  ["kd:66638","빨래","ppallae","laundry",2,"home","noun"],
  ["kd:55381","머리카락","meorikarak","hair (on the head)",2,"body","noun"],
  ["kd:70848","절","jeol","deep bow",2,"social","noun"],
  ["kd:54870","무게","muge","weight",2,"describing","noun"],
  ["kd:15439","바람","baram","wish / hope",2,"thinking","noun"],
  ["kd:61994","삼십","samsip","thirty (Sino-Korean)",2,"numbers","numeral"],
  ["kd:53033","만화","manhwa","comics (cartoon)",2,"arts","noun"],
  ["kd:57291","달러","dalleo","dollar",2,"shopping","noun"],
  ["kd:26149","중앙","jung-ang","center (middle)",2,"directions","noun"],
  ["kd:56181","물고기","mulgogi","fish",2,"animals|sea","noun"],
  ["kd:27216","공휴일","gonghyu-il","public holiday",2,"months","noun"],
  ["kd:87582","화나다","hwanada","to get angry",2,"feelings|everyday-verbs","verb"],
  ["kd:71488","지우개","jiugae","eraser",2,"school","noun"],
  ["kd:61533","기뻐하다","gippeohada","to be glad",2,"feelings|everyday-verbs","verb"],
  ["kd:70898","제품","jepum","product",2,"general","noun"],
  ["kd:62363","넘어지다","neomeojida","to fall down / trip",2,"everyday-verbs","verb"],
  ["kd:17229","기억나다","gieongnada","to remember / to recall",2,"everyday-verbs|thinking","verb"],
  ["kd:59737","부장","bujang","department head",2,"jobs","noun"],
  ["kd:65976","아나운서","anaunseo","announcer",2,"jobs","noun"],
  ["kd:75623","정책","jeongchaek","policy",2,"society","noun"],
  ["kd:65866","빨다","ppalda","to wash (clothes)",2,"home|everyday-verbs","verb"],
  ["kd:50537","딱","ttak","exactly (just right)",2,"thinking","adverb"],
  ["kd:59900","가정","gajeong","home / household",2,"family","noun"],
  ["kd:66304","거실","geosil","living room",2,"home","noun"],
  ["kd:62387","문학","munhak","literature",2,"arts","noun"],
  ["kd:22128","관광","gwangwang","tourism / sightseeing",2,"travel|hobbies","noun"],
  ["kd:70825","적어도","jeogeodo","at least",2,"how-much","adverb"],
  ["kd:58639","뱀","baem","snake",2,"animals","noun"],
  ["kd:64532","단체","danche","group",2,"social","noun"],
  ["kd:62452","보호","boho","protection",2,"social","noun"],
  ["kd:17298","안녕","annyeong","hi / bye",2,"greetings|phrases|social","interjection"],
  ["kd:60388","불안","buran","anxiety",2,"feelings","noun"],
  ["kd:69467","목표","mokpyo","goal",2,"thinking","noun"],
  ["kd:58306","버릇","beoreut","habit",2,"daily-routine","noun"],
  ["kd:64685","맡기다","matgida","to entrust",2,"social","verb"],
  ["kd:57325","박수","baksu","applause",2,"daily-life","noun"],
  ["kd:70860","미치다","michida","to reach (a level)",2,"thinking","verb"],
  ["kd:60101","군대","gundae","army / military",2,"society","noun"],
  ["kd:15989","멋있다","meoditda","cool (stylish)",2,"describing","adjective"],
  ["kd:24286","싸움","ssaum","fight",2,"social","noun"],
  ["kd:71693","이마","ima","forehead",2,"body","noun"],
  ["kd:73235","확실히","hwaksilhi","certainly",2,"describing","adverb"],
  ["kd:71112","음료","eumnyo","beverage",2,"drinks","noun"],
  ["kd:75464","제도","jedo","system (institution)",2,"society","noun"],
  ["kd:65972","씹다","ssipda","to chew",2,"cooking|everyday-verbs","verb"],
  ["kd:63498","숨다","sumda","to hide (oneself)",2,"everyday-verbs","verb"],
  ["kd:62113","상","sang","prize / award",2,"school","noun"],
  ["kd:17231","기사","gisa","article (news)",2,"talking","noun"],
  ["kd:93503","여든","yeodeun","eighty (native)",2,"numbers","numeral"],
  ["kd:62902","달라지다","dallajida","to become different",2,"describing","verb"],
  ["kd:26805","구두","gudu","dress shoes",2,"clothes","noun"],
  ["kd:59072","벌이다","beorida","to start (an event)",2,"everyday-verbs","verb"],
  ["kd:70827","전","jeon","entire (before a noun)",2,"numbers","determiner"],
  ["kd:91771","주제","juje","topic",2,"general","noun"],
  ["kd:64366","견디다","gyeondida","to endure",2,"personality","verb"],
  ["kd:59756","봉투","bongtu","envelope",2,"school","noun"],
  ["kd:71479","통신","tongsin","communications",2,"talking","noun"],
  ["kd:27223","과","gwa","department",2,"school","noun"],
  ["kd:71306","파랗다","parata","blue",2,"colors","adjective"],
  ["kd:72137","축하","chukha","congratulations",2,"greetings|social","noun"],
  ["kd:67851","외","oe","other than (besides)",2,"directions","dependent noun"],
  ["kd:15026","드디어","deudieo","finally",2,"time","adverb"],
  ["kd:63033","성","seong","surname",2,"general","noun"],
  ["kd:65982","아니","ani","no",2,"feelings|phrases","interjection"],
  ["kd:65532","뛰다","ttwida","to jump",2,"everyday-verbs","verb"],
  ["kd:40101","노랗다","norata","yellow",2,"colors","adjective"],
  ["kd:72420","학기","hakgi","semester",2,"time","noun"],
  ["kd:88324","놀랍다","nollapda","amazing",2,"feelings","adjective"],
  ["kd:62589","돌","dol","stone",2,"landscape","noun"],
  ["kd:49497","당연히","dang-yeonhi","of course",2,"feelings","adverb"],
  ["kd:64301","소개","sogae","introduction",2,"social","noun"],
  ["kd:14752","갈색","galsaek","brown",2,"colors","noun"],
  ["kd:69619","월급","wolgeup","monthly salary",2,"shopping","noun"],
  ["kd:71485","평생","pyeongsaeng","lifetime",2,"time","noun"],
  ["kd:67372","역시","yeoksi","as expected",2,"little-words","adverb"],
  ["kd:62092","소년","sonyeon","boy",2,"people","noun"],
  ["kd:65331","신랑","sillang","groom",2,"social","noun"],
  ["kd:73063","안쪽","anjjok","inner side",2,"directions","noun"],
  ["kd:16582","상황","sanghwang","situation",2,"general","noun"],
  ["kd:72392","풍경","punggyeong","scenery",2,"travel|hobbies","noun"],
  ["kd:62448","기본","gibon","basics",2,"general","noun"],
  ["kd:26889","오십","osip","fifty (Sino-Korean)",2,"numbers","numeral"],
  ["kd:62097","재산","jaesan","property / assets",2,"shopping","noun"],
  ["kd:93500","쉰","swin","fifty (native)",2,"numbers","numeral"],
  ["kd:71227","저번","jeobeon","last time",2,"time","noun"],
  ["kd:91769","주부","jubu","homemaker",2,"jobs","noun"],
  ["kd:62459","공연","gong-yeon","performance / show",2,"arts","noun"],
  ["kd:62824","놓치다","notchida","to miss",2,"everyday-verbs","verb"],
  ["kd:37628","교환","gyohwan","exchange",2,"shopping","noun"],
  ["kd:35087","칠십","chilsip","seventy (Sino-Korean)",2,"numbers","numeral"],
  ["kd:23113","공무원","gongmuwon","civil servant",2,"society","noun"],
  ["kd:15654","사건","sageon","incident",2,"society","noun"],
  ["kd:66576","예정","yejeong","plan (scheduled)",2,"time","noun"],
  ["kd:70973","엘리베이터","ellibeiteo","elevator",2,"home","noun"],
  ["kd:62811","그룹","geurup","group",2,"social","noun"],
  ["kd:87910","예순","yesun","sixty (native)",2,"numbers","numeral"],
  ["kd:49437","답답하다","dapdapada","stuffy (frustrated)",2,"feelings","adjective"],
  ["kd:53785","떠오르다","tteooreuda","to come to mind",2,"daily-routine|everyday-verbs","verb"],
  ["kd:25534","고대","godae","ancient times",2,"time","noun"],
  ["kd:58149","야","ya","hey",2,"feelings|phrases","interjection"],
  ["kd:68745","일흔","ilheun","seventy (native)",2,"numbers","numeral"],
  ["kd:14247","삶","sam","life",2,"daily-life","noun"],
  ["kd:67286","언젠가","eonjenga","someday",2,"time","adverb"],
  ["kd:71028","분명","bunmyeong","clearly (surely)",2,"how-much","adverb"],
  ["kd:82138","줄다","julda","to decrease",2,"everyday-verbs|how-much","verb"],
  ["kd:55273","명령","myeongnyeong","command (order)",2,"talking","noun"],
  ["kd:73220","현대","hyeondae","modern times",2,"time","noun"],
  ["kd:23768","개념","gaenyeom","concept",2,"thinking","noun"],
  ["kd:17802","지우다","jiuda","to erase",2,"everyday-verbs","verb"],
  ["kd:58123","사십","sasip","forty (Sino-Korean)",2,"numbers","numeral"],
  ["kd:70792","입학","iphak","school admission",2,"school","noun"],
  ["kd:26821","넷째","netjjae","fourth",2,"time","numeral"],
  ["kd:67863","요금","yogeum","fare / fee",2,"shopping","noun"],
  ["kd:63521","비교","bigyo","comparison",2,"daily-life","noun"],
  ["kd:63510","익다","ikda","to ripen",2,"cooking|everyday-verbs","verb"],
  ["kd:71104","육십","yuksip","sixty (Sino-Korean)",2,"numbers","numeral"],
  ["kd:62408","회장","hoejang","chairman (president)",2,"jobs","noun"],
  ["kd:70780","일기","ilgi","diary",2,"daily-routine","noun"],
  ["kd:40697","녹색","noksaek","green",2,"colors","noun"],
  ["kd:70895","정확히","jeonghwaki","exactly",2,"how-much","adverb"],
  ["kd:37141","짝","jjak","partner (pair)",2,"numbers","noun"],
  ["kd:53830","갈아입다","garaipda","to change clothes",2,"clothes|everyday-verbs","verb"],
  ["kd:72164","커다랗다","keodarata","huge",2,"describing","adjective"],
  ["kd:62791","딴","ttan","another (informal)",2,"describing","determiner"],
  ["kd:72476","햇빛","haebit","sunlight",2,"landscape","noun"],
  ["kd:82436","트럭","teureok","truck",2,"transport","noun"],
  ["kd:71586","어둠","eodum","darkness",2,"describing","noun"],
  ["kd:31329","겉","geot","outside / surface",2,"directions","noun"],
  ["kd:78219","차원","chawon","level (dimension)",2,"general","noun"],
  ["kd:62491","곁","gyeot","side (next to)",2,"directions","noun"],
  ["kd:17313","첫째","cheotjjae","first one (eldest)",2,"time","noun"],
  ["kd:66308","피부","pibu","skin",2,"body","noun"],
  ["kd:91122","타다","tada","to burn (get burned)",2,"cooking|everyday-verbs","verb"],
  ["kd:89919","없어지다","eopsseojida","to disappear",2,"social","verb"],
  ["kd:59753","볶다","bokda","to stir-fry",2,"cooking|everyday-verbs","verb"],
  ["kd:67880","발전","baljeon","development (progress)",2,"shopping","noun"],
  ["kd:15128","엉덩이","eongdeong-i","butt",2,"body","noun"],
  ["kd:71342","평화","pyeonghwa","peace",2,"society","noun"],
  ["kd:72433","한두","handu","one or two (before a noun)",2,"numbers","determiner"],
  ["kd:62099","종교","jonggyo","religion",2,"society","noun"],
  ["kd:68438","유럽","yureop","Europe",2,"city","noun"],
  ["kd:62090","벌어지다","beoreojida","to take place",2,"social","verb"],
  ["kd:16200","간단히","gandanhi","briefly / simply",2,"how-much","adverb"],
  ["kd:66028","뜨다","tteuda","to float",2,"social","verb"],
  ["kd:70828","전공","jeongong","major (field of study)",2,"school","noun"],
  ["kd:54448","디자인","dijain","design",2,"describing","noun"],
  ["kd:61734","상상","sangsang","imagination",2,"thinking","noun"],
  ["kd:62144","사흘","saheul","three days",2,"time","noun"],
  ["kd:64742","민족","minjok","ethnic group",2,"society","noun"],
  ["kd:90911","둘째","duljjae","second one",2,"time","noun"],
  ["kd:49253","소중하다","sojunghada","precious",2,"feelings","adjective"],
  ["kd:70841","전통","jeontong","tradition",2,"arts","noun"],
  ["kd:72142","출입","churip","going in and out",2,"daily-routine","noun"],
  ["kd:64348","세력","seryeok","power (force)",2,"society","noun"],
  ["kd:28826","다리","dari","bridge",2,"transport","noun"],
  ["kd:71480","튼튼하다","teunteunhada","sturdy",2,"hospital","adjective"],
  ["kd:26908","팔십","palsip","eighty (Sino-Korean)",2,"numbers","numeral"],
  ["kd:70874","접시","jeopsi","plate",2,"cooking","noun"],
  ["kd:66572","얼다","eolda","to freeze",2,"everyday-verbs|describing","verb"],
  ["kd:83167","소문","somun","rumor",2,"talking","noun"],
  ["kd:64358","까맣다","kkamata","pitch-black",2,"colors","adjective"],
  ["kd:23460","개발","gaebal","development",2,"social","noun"],
  ["kd:70846","전화기","jeonhwagi","telephone",2,"home|technology","noun"],
  ["kd:26487","매다","maeda","to tie",2,"clothes|everyday-verbs","verb"],
  ["kd:31648","이십","isip","twenty (Sino-Korean)",2,"numbers","numeral"],
  ["kd:89819","찾아내다","chajanaeda","to find out (discover)",2,"everyday-verbs","verb"],
  ["kd:48277","두껍다","dukkeopda","thick",2,"describing","adjective"],
  ["kd:70832","전문","jeonmun","specialty",2,"thinking","noun"],
  ["kd:15656","사귀다","sagwida","to date / make friends",2,"everyday-verbs|social","verb"],
  ["kd:69531","이불","ibul","blanket / comforter",2,"home","noun"],
  ["kd:71217","저곳","jeogot","there (that place)",2,"little-words","pronoun"],
  ["kd:63790","가만히","gamanhi","quietly / still",2,"personality","adverb"],
  ["kd:69641","위원회","wiwonhoe","committee",2,"society","noun"],
  ["kd:18856","고장","gojang","breakdown (broken)",2,"home","noun"],
  ["kd:93507","아흔","aheun","ninety (native)",2,"numbers","numeral"],
  ["kd:90321","지나치다","jinachida","excessive",2,"how-much","adjective"],
  ["kd:37314","권력","gwollyeok","power (authority)",2,"society","noun"],
  ["kd:26826","다섯째","daseotjjae","fifth",2,"time","numeral"],
  ["kd:28003","고객","gogaek","customer / client",2,"shopping","noun"],
  ["kd:62320","없애다","eopssaeda","to get rid of",2,"social","verb"],
  ["kd:83171","알려지다","allyeojida","to become known",2,"talking","verb"],
  ["kd:89458","굵다","gukda","thick",2,"describing","adjective"],
  ["kd:28637","구십","gusip","ninety (Sino-Korean)",2,"numbers","numeral"],
  ["kd:65529","떨다","tteolda","to shake (tremble)",2,"everyday-verbs","verb"],
  ["kd:21845","영","yeong","zero",2,"numbers","noun"],
  ["kd:65551","넘어가다","neomeogada","to go over",2,"directions","verb"],
  ["kd:61563","사항","sahang","details (matters)",2,"jobs","noun"],
  ["kd:62100","질서","jilseo","order (orderliness)",2,"social","noun"],
  ["kd:16489","상태","sangtae","condition (state)",2,"personality","noun"],
  ["kd:73232","화장품","hwajangpum","cosmetics",2,"appearance","noun"],
  ["kd:85311","솔직히","soljiki","frankly",2,"personality","adverb"],
  ["kd:72177","킬로미터","killomiteo","kilometer (km)",2,"numbers","dependent noun"],
  ["kd:18293","과장","gwajang","section chief",2,"jobs","noun"],
  ["kd:48655","동전","dongjeon","coin",2,"shopping","noun"],
  ["kd:62156","사내","sanae","man / guy",2,"people","noun"],
  ["kd:69526","울음","ureum","crying",2,"daily-life","noun"],
  ["kd:62468","에너지","eneoji","energy",2,"landscape","noun"],
  ["kd:64274","속옷","sogot","underwear",2,"clothes","noun"],
  ["kd:71361","집안","jiban","family (household)",2,"family","noun"],
  ["kd:73239","환영","hwanyeong","welcome",2,"greetings|social","noun"],
  ["kd:75777","정","jeong","affection, bond",2,"feelings","noun"],
  ["kd:66310","충격","chunggyeok","shock",2,"thinking","noun"],
  ["kd:63968","손바닥","sonbadak","palm (of the hand)",2,"body","noun"],
  ["kd:62262","겨우","gyeou","barely",2,"how-much","adverb"],
  ["kd:73049","인식","insik","awareness / perception",2,"thinking","noun"],
  ["kd:72056","첫날","cheonnal","first day",2,"time","noun"],
  ["kd:61395","따다","ttada","to pick (pluck)",2,"everyday-verbs","verb"],
  ["kd:91773","죽","juk","rice porridge",2,"korean-food","noun"],
  ["kd:31749","정부","jeongbu","government",2,"society","noun"],
  ["kd:24126","공짜","gongjja","free (no cost)",2,"shopping","noun"],
  ["kd:67897","새해","saehae","new year",2,"months","noun"],
  ["kd:36013","근데","geunde","but (spoken)",2,"little-words","adverb"],
  ["kd:71467","채우다","chae-uda","to fill",2,"daily-routine|everyday-verbs","verb"],
  ["kd:71207","장난감","jangnangam","toy",2,"hobbies","noun"],
  ["kd:41644","눈치","nunchi","social tact",2,"describing","noun"],
  ["kd:83164","별","byeol","particular (before a noun)",2,"how-much","determiner"],
  ["kd:14381","데이트","deiteu","date (romantic)",2,"social","noun"],
  ["kd:14663","애","ae","anxiety (effort)",2,"feelings","noun"],
  ["kd:62282","끓다","kkeulta","to boil",2,"cooking|everyday-verbs","verb"],
  ["kd:30355","관리","gwalli","management / upkeep",2,"shopping","noun"],
  ["kd:52573","레스토랑","reseutorang","restaurant",2,"restaurant","noun"],
  ["kd:24563","일어서다","ireoseoda","to stand up",2,"everyday-verbs","verb"],
  ["kd:68717","한강","hangang","Han River",2,"city","noun"],
  ["kd:70833","전문가","jeonmunga","expert",2,"jobs","noun"],
  ["kd:91887","심지어","simjieo","even",2,"how-much","adverb"],
  ["kd:71069","빌딩","bilding","building",2,"home","noun"],
  ["kd:61310","돌보다","dolboda","to take care of",2,"social","verb"],
  ["kd:30205","응","eung","yeah (casual)",2,"feelings|phrases","interjection"],
  ["kd:72132","최선","choeseon","one’s best (effort)",2,"personality","noun"],
  ["kd:66947","뒤쪽","dwijjok","rear",2,"directions","noun"],
  ["kd:72159","침실","chimsil","bedroom",2,"home","noun"],
  ["kd:15687","마당","madang","courtyard",2,"home","noun"],
  ["kd:89775","오랜","oraen","long (time)",2,"time","determiner"],
  ["kd:62412","전국","jeonguk","whole country",2,"city","noun"],
  ["kd:69019","운","un","luck",2,"social","noun"],
  ["kd:14003","답","dap","answer",2,"talking","noun"],
  ["kd:61953","먹이다","meogida","to feed",2,"cooking","verb"],
  ["kd:89859","얇다","yalda","thin",2,"describing","adjective"],
  ["kd:71198","자유롭다","jayuropda","free",2,"personality","adjective"],
  ["kd:62280","꾸미다","kkumida","to decorate",2,"daily-routine|everyday-verbs","verb"],
  ["kd:38103","기온","gion","temperature (air)",2,"weather","noun"],
  ["kd:63516","웃기다","utgida","to make someone laugh",2,"feelings","verb"],
  ["kd:70222","유치원","yuchiwon","kindergarten",2,"school","noun"],
  ["kd:61358","사태","satae","situation (crisis)",2,"social","noun"],
  ["kd:71368","악기","akgi","musical instrument",2,"music","noun"],
  ["kd:72138","출구","chulgu","exit",2,"home","noun"],
  ["kd:62260","겁","geop","fear",2,"feelings","noun"],
  ["kd:91772","주차장","juchajang","parking lot",2,"transport","noun"],
  ["kd:39903","금융","geumnyung","finance",2,"shopping","noun"],
  ["kd:73864","다가오다","dagaoda","to come closer",2,"everyday-verbs","verb"],
  ["kd:72036","채소","chaeso","vegetable",2,"vegetables","noun"],
  ["kd:61091","기준","gijun","standard / criterion",2,"general","noun"],
  ["kd:54982","멋","meot","style",2,"clothes","noun"],
  ["kd:68891","광주","gwangju","Gwangju",2,"city","noun"],
  ["kd:73242","회색","hoesaek","gray",2,"colors","noun"],
  ["kd:62259","검다","geomda","black / dark",2,"colors","adjective"],
  ["kd:74893","알","al","egg",2,"animals","noun"],
  ["kd:15728","갚다","gapda","to pay back",2,"shopping|everyday-verbs","verb"],
  ["kd:91815","알","al","(counter) small round things",2,"numbers","dependent noun"],
  ["kd:35968","교통사고","gyotongsago","traffic accident",2,"transport","noun"],
  ["kd:66316","나타내다","natanaeda","to show / to express",2,"daily-routine|everyday-verbs","verb"],
  ["kd:70040","캐나다","kaenada","Canada",2,"city","noun"],
  ["kd:83163","비용","biyong","cost",2,"shopping","noun"],
  ["kd:42326","너무나","neomuna","far too / so very",2,"how-much","adverb"],
  ["kd:67856","외우다","oe-uda","to memorize",2,"everyday-verbs|thinking","verb"],
  ["kd:62461","업무","eommu","duties (work)",2,"jobs","noun"],
  ["kd:90066","야채","yachae","vegetables",2,"vegetables","noun"],
  ["kd:91757","종업원","jong-eobwon","employee (staff)",2,"restaurant|shopping","noun"],
  ["kd:62597","주무시다","jumusida","to sleep (honorific)",2,"daily-routine|everyday-verbs","verb"],
  ["kd:31928","임신","imsin","pregnancy",2,"daily-life","noun"],
  ["kd:22637","공기","gonggi","air",2,"weather","noun"],
  ["kd:69525","울리다","ullida","to ring / to sound",2,"talking","verb"],
  ["kd:46832","대체","daeche","replacement",2,"social","noun"],
  ["kd:57549","바이올린","baiollin","violin",2,"music","noun"],
  ["kd:49911","마침내","machimnae","at last",2,"time","adverb"],
  ["kd:65867","뿌리다","ppurida","to sprinkle",2,"daily-routine|everyday-verbs","verb"],
  ["kd:15689","강아지","gang-aji","puppy",2,"animals","noun"],
  ["kd:34923","구멍","gumeong","hole",2,"describing","noun"],
  ["kd:70889","정원","jeong-won","garden",2,"home","noun"],
  ["kd:73236","확인","hwagin","confirmation (check)",2,"thinking","noun"],
  ["kd:23663","고려","goryeo","consideration",2,"thinking","noun"],
  ["kd:69780","베트남","beteunam","Vietnam",2,"city","noun"],
  ["kd:60894","비록","birok","even though",2,"how-much","adverb"],
  ["kd:30882","굉장히","goengjanghi","extremely / very",2,"how-much","adverb"],
  ["kd:70900","유행","yuhaeng","trend / fashion",2,"arts","noun"],
  ["kd:81681","체계","chegye","system",2,"society","noun"],
  ["kd:81793","키","ki","key",2,"home","noun"],
  ["kd:62746","대중","daejung","general public",2,"time","noun"],
  ["kd:62365","부치다","buchida","to send (by mail)",2,"everyday-verbs|talking","verb"],
  ["kd:62465","최초","choecho","the first (ever)",2,"time","noun"],
  ["kd:49297","원래","wollae","originally",2,"time","noun"],
  ["kd:56554","발가락","balgarak","toe",2,"body","noun"],
  ["kd:89390","토마토","tomato","tomato",2,"vegetables","noun"],
  ["kd:71144","수많다","sumanta","numerous",2,"how-much","adjective"],
  ["kd:67175","억","eok","hundred million",2,"numbers","numeral"],
  ["kd:56428","바닷가","badaga","beach",2,"sea|landscape","noun"],
  ["kd:69512","자연스럽다","jayeonseureopda","natural",2,"personality","adjective"],
  ["kd:49299","이미지","imiji","image",2,"arts","noun"],
  ["kd:73247","후배","hubae","junior (at school or work)",2,"people","noun"],
  ["kd:38264","꽤","kkwae","quite / fairly",2,"how-much","adverb"],
  ["kd:60239","글씨","geulssi","handwriting",2,"talking","noun"],
  ["kd:62314","풀리다","pullida","to come loose (ease)",2,"weather","verb"],
  ["kd:17308","고장","gojang","area / hometown region",2,"city","noun"],
  ["kd:62308","닿다","data","to reach (touch)",2,"hospital","verb"],
  ["kd:71356","진하다","jinhada","strong (color, flavor)",2,"how-much","adjective"],
  ["kd:27798","지루하다","jiruhada","boring",2,"feelings","adjective"],
  ["kd:70877","정문","jeongmun","main gate",2,"school","noun"],
  ["kd:49925","막","mak","recklessly",2,"personality","adverb"],
  ["kd:70800","자랑스럽다","jarangseureopda","proud",2,"feelings","adjective"],
  ["kd:55441","명절","myeongjeol","traditional holiday",2,"months|social","noun"],
  ["kd:70795","자격","jagyeok","qualification",2,"social","noun"],
  ["kd:88105","대다","daeda","to touch (put against)",2,"everyday-verbs","verb"],
  ["kd:25943","주문","jumun","order (placing an order)",2,"restaurant|shopping","noun"],
  ["kd:66569","알아듣다","aradeutda","to understand (hear)",2,"thinking","verb"],
  ["kd:22426","관광객","gwangwanggaek","tourist",2,"people|travel","noun"],
  ["kd:58158","들어서다","deureoseoda","to step in",2,"everyday-verbs","verb"],
  ["kd:71723","옆집","yeopjip","house next door",2,"home","noun"],
  ["kd:62497","가늘다","ganeulda","thin",2,"describing","adjective"],
  ["kd:61013","내놓다","naenota","to put out (for sale)",2,"general","verb"],
  ["kd:72144","출장","chuljang","business trip",2,"jobs|travel","noun"],
  ["kd:62464","판단","pandan","judgment",2,"thinking","noun"],
  ["kd:71282","신체","sinche","body",2,"body","noun"],
  ["kd:66290","대학원","daehagwon","graduate school",2,"school","noun"],
  ["kd:70849","절대로","jeoldaero","never (absolutely)",2,"how-much","adverb"],
  ["kd:62302","잘되다","jaldoeda","to go well",2,"everyday-verbs|social","verb"],
  ["kd:71314","팬","paen","fan (admirer)",2,"music","noun"],
  ["kd:72131","촬영","chwaryeong","filming (shoot)",2,"arts","noun"],
  ["kd:61097","끼다","kkida","to put on (ring, gloves)",2,"clothes|everyday-verbs","verb"],
  ["kd:66640","뼈","ppyeo","bone",2,"body","noun"],
  ["kd:89864","주요","juyo","major / key",2,"how-much","noun"],
  ["kd:68892","대구","daegu","Daegu (city)",2,"city","noun"],
  ["kd:62483","기대","gidae","expectation",2,"social","noun"],
  ["kd:71222","저런","jeoreon","that kind of",2,"little-words","determiner"],
  ["kd:69003","요소","yoso","element",2,"general","noun"],
  ["kd:50956","드러내다","deureonaeda","to reveal",2,"general","verb"],
  ["kd:67857","외출","oechul","going out",2,"daily-routine","noun"],
  ["kd:72179","태양","taeyang","the sun",2,"landscape","noun"],
  ["kd:70383","유명","yumyeong","fame",2,"how-much","noun"],
  ["kd:62330","지치다","jichida","to be exhausted",2,"hospital","verb"],
  ["kd:76110","작전","jakjeon","strategy / tactics",2,"social","noun"],
  ["kd:58719","백만","baengman","million",2,"numbers","numeral"],
  ["kd:50534","따지다","ttajida","to question closely",2,"shopping|talking","verb"],
  ["kd:57411","밀가루","milgaru","flour",2,"cooking","noun"],
  ["kd:62833","늘어나다","neureonada","to grow (in number)",3,"how-much","verb"],
  ["kd:55525","메모","memo","memo",3,"talking","noun"],
  ["kd:22703","공동","gongdong","joint / shared",3,"social","noun"],
  ["kd:59246","미소","miso","smile",3,"daily-life","noun"],
  ["kd:72139","출근","chulgeun","going to work",3,"jobs","noun"],
  ["kd:37050","귀찮다","gwichanta","annoying / bothersome",3,"feelings","adjective"],
  ["kd:48653","덜","deol","less",3,"how-much","adverb"],
  ["kd:70707","감","gam","persimmon",3,"fruits","noun"],
  ["kd:72425","학원","hagwon","private academy",3,"school","noun"],
  ["kd:60627","내내","naenae","throughout / all along",3,"time","adverb"],
  ["kd:71111","음","eum","hmm",3,"feelings|phrases","interjection"],
  ["kd:30204","식다","sikda","to cool down",3,"cooking|everyday-verbs","verb"],
  ["kd:83235","케이크","keikeu","cake",3,"snacks","noun"],
  ["kd:64728","밟다","bapda","to step on",3,"everyday-verbs","verb"],
  ["kd:67455","오직","ojik","only",3,"how-much","adverb"],
  ["kd:29034","생명","saengmyeong","life",3,"social","noun"],
  ["kd:61526","다하다","dahada","to use up",3,"everyday-verbs|social","verb"],
  ["kd:62472","주인공","ju-ingong","main character",3,"people","noun"],
  ["kd:69897","잔치","janchi","feast / party",3,"social","noun"],
  ["kd:72155","치즈","chijeu","cheese",3,"cooking","noun"],
  ["kd:62349","빌다","bilda","to pray",3,"everyday-verbs","verb"],
  ["kd:64133","쇼","syo","show",3,"arts","noun"],
  ["kd:62484","최대","choedae","maximum",3,"how-much","noun"],
  ["kd:68496","옷장","otjang","wardrobe",3,"home","noun"],
  ["kd:46806","건너편","geonneopyeon","opposite side",3,"transport","noun"],
  ["kd:71349","포장","pojang","wrapping (packing)",3,"daily-routine","noun"],
  ["kd:59483","꺼지다","kkeojida","to go out (light, fire)",3,"daily-routine|everyday-verbs","verb"],
  ["kd:60092","건너가다","geonneogada","to go across",3,"transport|everyday-verbs","verb"],
  ["kd:14099","영원히","yeong-wonhi","forever",3,"time","adverb"],
  ["kd:91481","잘못되다","jalmotdoeda","to go wrong",3,"everyday-verbs|social","verb"],
  ["kd:68602","따라오다","ttaraoda","to follow along",3,"everyday-verbs","verb"],
  ["kd:60172","태우다","tae-uda","to burn (something)",3,"daily-routine|everyday-verbs","verb"],
  ["kd:29316","배고프다","baegopeuda","hungry",3,"hospital","adjective"],
  ["kd:70599","예약","yeyak","reservation",3,"restaurant|travel|hobbies","noun"],
  ["kd:61105","따라가다","ttaragada","to go after",3,"everyday-verbs","verb"],
  ["kd:63801","가위","gawi","scissors",3,"school","noun"],
  ["kd:71336","평범하다","pyeongbeomhada","ordinary",3,"appearance","adjective"],
  ["kd:59689","부리다","burida","to show (a trait)",3,"clothes","verb"],
  ["kd:71330","아무래도","amuraedo","it seems (after all)",3,"thinking","adverb"],
  ["kd:49313","젊은이","jeolmeuni","young person",3,"people","noun"],
  ["kd:67132","어차피","eochapi","anyway (in any case)",3,"how-much","adverb"],
  ["kd:56324","바","ba","(the) thing / way",3,"little-words","dependent noun"],
  ["kd:39095","끼치다","kkichida","to cause (harm, trouble)",3,"hospital","verb"],
  ["kd:75344","조심","josim","caution",3,"personality","noun"],
  ["kd:72165","커지다","keojida","to get bigger",3,"how-much","verb"],
  ["kd:48344","두통","dutong","headache",3,"hospital","noun"],
  ["kd:71166","이동","idong","movement / moving",3,"daily-life","noun"],
  ["kd:90416","대로","daero","main road",3,"transport","noun"],
  ["kd:71575","집다","jipda","to pick up",3,"everyday-verbs","verb"],
  ["kd:41635","껌","kkeom","chewing gum",3,"snacks","noun"],
  ["kd:46557","오늘날","oneullal","nowadays (present day)",3,"time","noun"],
  ["kd:70704","간장","ganjang","soy sauce",3,"cooking","noun"],
  ["kd:65063","스웨터","seuweteo","sweater",3,"clothes","noun"],
  ["kd:17830","쥐다","jwida","to grip",3,"everyday-verbs","verb"],
  ["kd:62675","서랍","seorap","drawer",3,"home","noun"],
  ["kd:21640","과학자","gwahakja","scientist",3,"jobs","noun"],
  ["kd:67506","연말","yeonmal","end of the year",3,"months","noun"],
  ["kd:70087","잠들다","jamdeulda","to fall asleep",3,"daily-routine|everyday-verbs","verb"],
  ["kd:88425","휴대폰","hyudaepon","cell phone",3,"technology","noun"],
  ["kd:52056","매력","maeryeok","charm",3,"appearance","noun"],
  ["kd:13973","연결","yeongyeol","connection",3,"talking","noun"],
  ["kd:56016","몰래","mollae","secretly",3,"thinking","adverb"],
  ["kd:14108","실제","silje","reality",3,"how-much","noun"],
  ["kd:67805","열","yeol","ten (native)",3,"numbers","numeral"],
  ["kd:58302","그림자","geurimja","shadow",3,"general","noun"],
  ["kd:72150","취소","chwiso","cancellation",3,"social","noun"],
  ["kd:72174","큰일","keunil","big trouble",3,"how-much","noun"],
  ["kd:71301","틀림없다","teullimeopda","certain (without doubt)",3,"describing","adjective"],
  ["kd:87661","현실","hyeonsil","reality",3,"time","noun"],
  ["kd:63792","가스","gaseu","gas",3,"landscape","noun"],
  ["kd:69671","위쪽","wijjok","upper side",3,"directions","noun"],
  ["kd:65098","쌓이다","ssaida","to pile up (be piled)",3,"how-much","verb"],
  ["kd:65903","신분증","sinbunjeung","ID card",3,"city","noun"],
  ["kd:62470","발표","balpyo","announcement",3,"talking","noun"],
  ["kd:71473","코너","koneo","corner (section)",3,"directions","noun"],
  ["kd:66565","슬퍼하다","seulpeohada","to grieve",3,"feelings|everyday-verbs","verb"],
  ["kd:62907","노동자","nodongja","worker",3,"shopping","noun"],
  ["kd:65109","맨","maen","very (e.g. very front)",3,"how-much","determiner"],
  ["kd:65312","시청","sicheong","city hall",3,"city","noun"],
  ["kd:91758","종일","jong-il","all day",3,"time","noun"],
  ["kd:14730","당하다","danghada","to suffer (undergo)",3,"hospital","verb"],
  ["kd:58797","배달","baedal","delivery",3,"restaurant|shopping","noun"],
  ["kd:17755","계약","gyeyak","contract",3,"shopping","noun"],
  ["kd:23965","과정","gwajeong","process",3,"time","noun"],
  ["kd:60318","뿌리","ppuri","root",3,"plants","noun"],
  ["kd:62328","몰다","molda","to drive (steer)",3,"daily-routine|everyday-verbs","verb"],
  ["kd:91751","조금씩","jogeumssik","little by little",3,"how-much","adverb"],
  ["kd:62327","넘치다","neomchida","to overflow",3,"how-much","verb"],
  ["kd:91872","중요","jung-yo","importance",3,"how-much","noun"],
  ["kd:55995","모델","model","model",3,"jobs","noun"],
  ["kd:62370","비키다","bikida","to step aside",3,"everyday-verbs","verb"],
  ["kd:44821","서너","seoneo","three or four (before a noun)",3,"numbers","determiner"],
  ["kd:25950","경찰관","gyeongchalgwan","police officer",3,"society","noun"],
  ["kd:32542","김","gim","steam",3,"cooking","noun"],
  ["kd:66313","취하다","chwihada","to get drunk",3,"hospital","verb"],
  ["kd:68897","울산","ulsan","Ulsan",3,"city","noun"],
  ["kd:28148","코끼리","kokkiri","elephant",3,"animals","noun"],
  ["kd:65856","불교","bulgyo","Buddhism",3,"society","noun"],
  ["kd:70363","유지","yuji","maintenance / keeping",3,"social","noun"],
  ["kd:65174","쓰레기통","sseuregitong","trash can",3,"home","noun"],
  ["kd:85176","높이다","nopida","to raise",3,"shopping|describing","verb"],
  ["kd:87954","화내다","hwanaeda","to get angry at",3,"feelings|everyday-verbs","verb"],
  ["kd:67479","연기","yeongi","acting",3,"arts","noun"],
  ["kd:68898","인천","incheon","Incheon",3,"city","noun"],
  ["kd:71299","특징","teukjing","distinctive feature",3,"general","noun"],
  ["kd:64741","묶다","mukda","to bind (tie up)",3,"everyday-verbs","verb"],
  ["kd:57783","방문","bangmun","room door",3,"home","noun"],
  ["kd:62324","머무르다","meomureuda","to stay (temporarily)",3,"home","verb"],
  ["kd:69021","욕망","yongmang","desire",3,"feelings","noun"],
  ["kd:59087","벌","beol","(counter) outfits",3,"numbers","dependent noun"],
  ["kd:79047","쥐","jwi","mouse / rat",3,"animals","noun"],
  ["kd:71303","파","pa","green onion",3,"cooking","noun"],
  ["kd:71216","저","jeo","um / uh",3,"phrases|little-words","interjection"],
  ["kd:79019","측면","cheungmyeon","aspect (side)",3,"directions","noun"],
  ["kd:59250","시인","siin","poet",3,"arts","noun"],
  ["kd:56220","미술관","misulgwan","art museum",3,"city","noun"],
  ["kd:66233","맞다","matda","to be hit",3,"hospital","verb"],
  ["kd:71545","질","jil","quality",3,"describing","noun"],
  ["kd:69936","잘못하다","jalmotada","to do wrong",3,"everyday-verbs|thinking","verb"],
  ["kd:85310","솔직하다","soljikada","frank / honest",3,"personality","adjective"],
  ["kd:72152","취직","chwijik","getting a job",3,"jobs","noun"],
  ["kd:71364","찌르다","jjireuda","to poke (stab)",3,"everyday-verbs","verb"],
  ["kd:16150","목걸이","mokgeori","necklace",3,"clothes","noun"],
  ["kd:61381","당기다","danggida","to pull",3,"general","verb"],
  ["kd:30057","검정","geomjeong","black (color)",3,"colors","noun"],
  ["kd:40796","날개","nalgae","wing",3,"animals","noun"],
  ["kd:65068","스타일","seutail","style",3,"appearance","noun"],
  ["kd:52121","또는","ttoneun","or",3,"little-words","adverb"],
  ["kd:48746","높이","nopi","high (up)",3,"describing","adverb"],
  ["kd:15954","시","si","poem",3,"arts","noun"],
  ["kd:57407","믿음","mideum","belief",3,"feelings","noun"],
  ["kd:76864","지옥","jiok","hell",3,"society","noun"],
  ["kd:83173","임금","imgeum","wage",3,"shopping","noun"],
  ["kd:66281","신혼여행","sinhonnyeohaeng","honeymoon",3,"hobbies","noun"],
  ["kd:91880","증상","jeungsang","symptom",3,"hospital","noun"],
  ["kd:72470","해결","haegyeol","solving (resolution)",3,"daily-life","noun"],
  ["kd:23905","개혁","gaehyeok","reform",3,"social","noun"],
  ["kd:60241","불만","bulman","dissatisfaction",3,"feelings","noun"],
  ["kd:61388","놓이다","noida","to feel relieved",3,"thinking","verb"],
  ["kd:13994","신경","singyeong","nerve",3,"describing","noun"],
  ["kd:15324","무료","muryo","free (of charge)",3,"shopping","noun"],
  ["kd:31808","제주도","jejudo","Jeju Island",3,"city","noun"],
  ["kd:29723","글쎄","geulsse","well... / let me see",3,"questions|phrases","interjection"],
  ["kd:45119","김","gim","dried seaweed",3,"cooking|sea","noun"],
  ["kd:65843","부동산","budongsan","real estate",3,"home","noun"],
  ["kd:48896","독서","dokseo","reading",3,"hobbies","noun"],
  ["kd:71308","파일","pail","file",3,"jobs|technology","noun"],
  ["kd:71113","음료수","eumnyosu","soft drink",3,"drinks","noun"],
  ["kd:71310","판매","panmae","sales (selling)",3,"shopping","noun"],
  ["kd:24764","장갑","janggap","gloves",3,"clothes","noun"],
  ["kd:69552","원칙","wonchik","principle / rule",3,"society","noun"],
  ["kd:61612","살짝","saljjak","slightly",3,"how-much","adverb"],
  ["kd:31735","접다","jeopda","to fold",3,"everyday-verbs","verb"],
  ["kd:62315","떠올리다","tteoollida","to recall",3,"daily-routine|everyday-verbs","verb"],
  ["kd:65293","시어머니","sieomeoni","mother-in-law (husband’s)",3,"family","noun"],
  ["kd:62538","배경","baegyeong","background",3,"general","noun"],
  ["kd:18308","과제","gwaje","task / assignment",3,"school","noun"],
  ["kd:70836","전철","jeoncheol","subway (train)",3,"transport","noun"],
  ["kd:59656","보고서","bogoseo","report (document)",3,"jobs","noun"],
  ["kd:56004","몫","mok","share (portion)",3,"how-much","noun"],
  ["kd:65315","식물","singmul","plant",3,"plants","noun"],
  ["kd:63878","속하다","sokada","to belong",3,"social","verb"],
  ["kd:71478","털다","teolda","to shake off (dust)",3,"home","verb"],
  ["kd:45275","두부","dubu","tofu",3,"cooking","noun"],
  ["kd:72462","한잔","hanjan","a drink (a glass)",3,"drinks","noun"],
  ["kd:56537","바르다","bareuda","upright / proper",3,"personality","adjective"],
  ["kd:30837","괜히","gwaenhi","for no reason",3,"thinking","adverb"],
  ["kd:68100","오른손","oreunson","right hand",3,"body","noun"],
  ["kd:14797","감시","gamsi","surveillance",3,"society","noun"],
  ["kd:62482","이익","iik","profit / benefit",3,"shopping","noun"],
  ["kd:72176","킬로그램","killogeuraem","kilogram (kg)",3,"numbers","dependent noun"],
  ["kd:55912","문명","munmyeong","civilization",3,"social","noun"],
  ["kd:41163","냄비","naembi","pot / saucepan",3,"cooking","noun"],
  ["kd:85002","해치다","haechida","to harm",3,"people","verb"],
  ["kd:38579","국수","guksu","noodles",3,"korean-food","noun"],
  ["kd:67864","요새","yosae","these days",3,"time","noun"],
  ["kd:91876","즉시","jeuksi","immediately",3,"time","noun"],
  ["kd:49452","답장","dapjang","reply (message)",3,"talking","noun"],
  ["kd:82044","통화","tonghwa","phone call",3,"technology","noun"],
  ["kd:62624","몇몇","myeonmyeot","some (several)",3,"numbers","numeral"],
  ["kd:69533","이해","ihae","understanding",3,"thinking","noun"],
  ["kd:24837","작품","jakpum","work (of art)",3,"arts","noun"],
  ["kd:21098","분명하다","bunmyeonghada","clear / obvious",3,"how-much","adjective"],
  ["kd:72181","태풍","taepung","typhoon",3,"landscape","noun"],
  ["kd:62322","물다","mulda","to bite",3,"animals","verb"],
  ["kd:41359","낮잠","natjam","nap",3,"daily-routine","noun"],
  ["kd:15622","수도","sudo","capital (city)",3,"city","noun"],
  ["kd:70850","절반","jeolban","half",3,"how-much","noun"],
  ["kd:14777","안개","angae","fog",3,"weather","noun"],
  ["kd:61115","맞서다","matseoda","to confront",3,"social","verb"],
  ["kd:74119","한편","hanpyeon","one aspect (side)",3,"people","noun"],
  ["kd:68433","아시아","asia","Asia",3,"city","noun"],
  ["kd:35641","근무","geunmu","work / duty",3,"jobs","noun"],
  ["kd:28165","콘서트","konseoteu","concert",3,"music","noun"],
  ["kd:72156","친절","chinjeol","kindness",3,"personality","noun"],
  ["kd:55373","머릿속","meorisok","inside one’s head",3,"thinking","noun"],
  ["kd:71620","영하","yeongha","below zero (temp)",3,"describing","noun"],
  ["kd:63072","성과","seonggwa","results (achievement)",3,"jobs","noun"],
  ["kd:15893","방식","bangsik","method",3,"general","noun"],
  ["kd:26699","운전사","unjeonsa","driver",3,"jobs","noun"],
  ["kd:70503","어린아이","eorinai","little child",3,"people","noun"],
  ["kd:73258","열흘","yeolheul","ten days",3,"time","noun"],
  ["kd:14902","되게","doege","really (very)",3,"how-much","adverb"],
  ["kd:28323","농구","nonggu","basketball",3,"sports","noun"],
  ["kd:14674","아무튼","amuteun","anyway",3,"how-much","adverb"],
  ["kd:62590","인구","ingu","population",3,"society","noun"],
  ["kd:92491","희다","hida","white",3,"colors","adjective"],
  ["kd:71140","셋째","setjjae","third (child)",3,"time","noun"],
  ["kd:66323","담기다","damgida","to be put in (a dish)",3,"cooking","verb"],
  ["kd:70703","간식","gansik","snack",3,"snacks","noun"],
  ["kd:71499","안타깝다","antakkapda","sad / pitiful",3,"feelings","adjective"],
  ["kd:14284","앨범","aelbeom","album",3,"music","noun"],
  ["kd:70522","예상","yesang","expectation (forecast)",3,"thinking","noun"],
  ["kd:25004","저리","jeori","over there (that way)",3,"directions","adverb"],
  ["kd:78361","짐승","jimseung","beast",3,"animals","noun"],
  ["kd:71295","통장","tongjang","bankbook",3,"shopping","noun"],
  ["kd:73374","장애","jang-ae","obstacle / disability",3,"social","noun"],
  ["kd:71289","아래쪽","araejjok","lower side",3,"directions","noun"],
  ["kd:59682","보험","boheom","insurance",3,"shopping","noun"],
  ["kd:24813","이따가","ittaga","later (in a while)",3,"time","adverb"],
  ["kd:67716","여부","yeobu","whether or not",3,"general","noun"],
  ["kd:42218","단순히","dansunhi","simply",3,"thinking","adverb"],
  ["kd:89184","흐리다","heurida","cloudy (dim)",3,"weather","adjective"],
  ["kd:67861","왼손","oenson","left hand",3,"body","noun"],
  ["kd:67468","덮다","deopda","to cover",3,"daily-routine|everyday-verbs","verb"],
  ["kd:38467","기타","gita","guitar",3,"music","noun"],
  ["kd:73253","흔히","heunhi","commonly",3,"how-much","adverb"],
  ["kd:72153","치과","chigwa","dental clinic",3,"hospital","noun"],
  ["kd:73116","암","am","cancer",3,"hospital","noun"],
  ["kd:63227","생존","saengjon","survival",3,"daily-life","noun"],
  ["kd:65171","썩다","sseokda","to rot",3,"cooking","verb"],
  ["kd:71321","편","pyeon","side (way)",3,"directions","dependent noun"],
  ["kd:60060","부처","bucheo","Buddha",3,"society","noun"],
  ["kd:62409","통일","tong-il","unification",3,"how-much","noun"],
  ["kd:70759","인분","inbun","(counter) servings",3,"numbers|restaurant","dependent noun"],
  ["kd:85871","깨지다","kkaejida","to be broken",3,"daily-routine|everyday-verbs","verb"],
  ["kd:38049","기존","gijon","existing",3,"time","noun"],
  ["kd:25132","일단","ildan","first / for now",3,"transport","adverb"],
  ["kd:71296","퇴근","toegeun","leaving work",3,"jobs","noun"],
  ["kd:69861","원리","wolli","principle",3,"general","noun"],
  ["kd:22746","공동체","gongdongche","community",3,"people","noun"],
  ["kd:24959","곱다","gopda","beautiful / fine",3,"describing","adjective"],
  ["kd:71505","앞쪽","apjjok","front side",3,"directions","noun"],
  ["kd:61316","사촌","sachon","cousin",3,"family","noun"],
  ["kd:77554","천만","cheonman","extremely / countless",3,"numbers","noun"],
  ["kd:65336","수정","sujeong","revision / correction",3,"social","noun"],
  ["kd:58275","날아가다","naragada","to fly away",3,"animals","verb"],
  ["kd:24772","자랑","jarang","bragging / pride",3,"personality","noun"],
  ["kd:60095","경영","gyeong-yeong","management",3,"jobs","noun"],
  ["kd:62085","메다","meda","to shoulder (carry)",3,"everyday-verbs|describing","verb"],
  ["kd:69143","운영","unyeong","management / operation",3,"jobs","noun"],
  ["kd:71293","통","tong","container (bucket)",3,"cooking","noun"],
  ["kd:62246","설거지","seolgeoji","dishwashing",3,"home","noun"],
  ["kd:40267","너머","neomeo","beyond / other side",3,"directions","noun"],
  ["kd:24612","존재","jonjae","existence",3,"general","noun"],
  ["kd:82705","파괴","pagoe","destruction",3,"social","noun"],
  ["kd:83239","켜다","kyeoda","to play (violin)",3,"hobbies|everyday-verbs","verb"],
  ["kd:71325","지붕","jibung","roof",3,"home","noun"],
  ["kd:25986","주차","jucha","parking",3,"transport","noun"],
  ["kd:14259","당시","dangsi","that time",3,"time","noun"],
  ["kd:31630","그만큼","geumankeum","that much / so much",3,"how-much","adverb"],
  ["kd:23401","공사","gongsa","construction work",3,"home","noun"],
  ["kd:88853","안내","annae","guidance (information)",3,"social","noun"],
  ["kd:63780","기초","gicho","basis / foundation",3,"school","noun"],
  ["kd:49073","성함","seongham","name (honorific)",3,"general","noun"],
  ["kd:65571","벗기다","beotgida","to take off (someone’s)",3,"clothes","verb"],
  ["kd:71577","집중","jipjung","concentration",3,"personality","noun"],
  ["kd:24810","작업","jageop","work / task",3,"jobs","noun"],
  ["kd:84631","합의","habui","consensus",3,"social","noun"],
  ["kd:80507","초대장","chodaejang","invitation card",3,"talking","noun"],
  ["kd:64101","세금","segeum","tax",3,"society","noun"],
  ["kd:63626","소스","soseu","sauce",3,"meals","noun"],
  ["kd:28073","고급","gogeup","high quality / high-end",3,"describing","noun"],
  ["kd:38465","기침","gichim","cough",3,"hospital","noun"],
  ["kd:66283","실력","sillyeok","ability",3,"thinking","noun"],
  ["kd:24838","이러다","ireoda","to do like this",3,"everyday-verbs","verb"],
  ["kd:75771","절","jeol","Buddhist temple",3,"society","noun"],
  ["kd:72472","해마다","haemada","every year",3,"time","adverb"],
  ["kd:85188","행정","haengjeong","administration",3,"society","noun"],
  ["kd:15619","수고","sugo","effort",3,"greetings|thinking","noun"],
  ["kd:71881","의상","uisang","outfit / costume",3,"clothes","noun"],
  ["kd:72393","프로","peuro","pro (professional)",3,"jobs","noun"],
  ["kd:67787","여유","yeoyu","room to spare (leeway)",3,"social","noun"],
  ["kd:62814","뵈다","boeda","to see (honorific)",3,"social","verb"],
  ["kd:62413","농업","nong-eop","agriculture",3,"general","noun"],
  ["kd:62375","찌다","jjida","to gain weight",3,"hospital|everyday-verbs","verb"],
  ["kd:62371","도망가다","domanggada","to run away",3,"everyday-verbs","verb"],
  ["kd:82674","티셔츠","tisyeocheu","T-shirt",3,"clothes","noun"],
  ["kd:65328","신고","singo","report (to authorities)",3,"society","noun"],
  ["kd:22629","고생","gosaeng","hardship / trouble",3,"social","noun"],
  ["kd:59542","복도","bokdo","hallway",3,"home","noun"],
  ["kd:71093","수입","su-ip","import",3,"shopping","noun"],
  ["kd:15599","손녀","sonnyeo","granddaughter",3,"family","noun"],
  ["kd:15218","여전히","yeojeonhi","still (as before)",3,"personality","adverb"],
  ["kd:61508","떨어뜨리다","tteoreotteurida","to drop",3,"everyday-verbs","verb"],
  ["kd:24080","의식","uisik","consciousness",3,"describing","noun"],
  ["kd:41324","낯설다","natseolda","unfamiliar / strange",3,"thinking","adjective"],
  ["kd:61338","늘리다","neullida","to increase (something)",3,"how-much","verb"],
  ["kd:26665","우주","uju","universe",3,"landscape","noun"],
  ["kd:61226","사이즈","saijeu","size",3,"describing","noun"],
  ["kd:59933","각종","gakjong","all kinds",3,"general","noun"],
  ["kd:28352","다이어트","daieoteu","diet",3,"daily-routine","noun"],
  ["kd:90335","세탁","setak","washing (laundering)",3,"home","noun"],
  ["kd:47519","도구","dogu","tool",3,"cooking","noun"],
  ["kd:14804","동물원","dongmurwon","zoo",3,"city","noun"],
  ["kd:60863","끝내","kkeunnae","in the end / to the end",3,"time","adverb"],
  ["kd:62360","달다","dalda","to ask for",3,"everyday-verbs","verb"],
  ["kd:37409","굳이","guji","insistently / bother to",3,"personality","adverb"],
  ["kd:37233","차다","chada","to wear (watch, belt)",3,"clothes|everyday-verbs","verb"],
  ["kd:62343","달아나다","daranada","to get away",3,"everyday-verbs","verb"],
  ["kd:47813","도둑","doduk","thief",3,"society","noun"],
  ["kd:71095","숙이다","sugida","to bow (head)",3,"everyday-verbs","verb"],
  ["kd:71459","두세","duse","two or three",3,"numbers","determiner"],
  ["kd:71808","창고","changgo","warehouse",3,"home","noun"],
  ["kd:15090","가치","gachi","value / worth",3,"thinking","noun"],
  ["kd:64740","무역","muyeok","trade",3,"shopping","noun"],
  ["kd:53094","똥","ttong","poop",3,"hospital","noun"],
  ["kd:58433","배추","baechu","napa cabbage",3,"vegetables","noun"],
  ["kd:80651","파트너","pateuneo","partner",3,"people","noun"],
  ["kd:70791","입원","ibwon","hospitalization",3,"hospital","noun"],
  ["kd:62333","쏟다","ssotda","to pour",3,"daily-routine|everyday-verbs","verb"],
  ["kd:16107","메일","meil","email",3,"technology","noun"],
  ["kd:71197","자신","jasin","confidence",3,"feelings","noun"],
  ["kd:48995","동기","donggi","motive",3,"society","noun"],
  ["kd:67804","연휴","yeonhyu","long weekend (holidays)",3,"months","noun"],
  ["kd:88854","여","yeo","female",3,"people","noun"],
  ["kd:55869","목사","moksa","pastor (minister)",3,"society","noun"],
  ["kd:20468","거절","geojeol","refusal",3,"social","noun"],
  ["kd:41388","내","nae","within (a period)",3,"time","dependent noun"],
  ["kd:64567","순수하다","sunsuhada","pure",3,"personality","adjective"],
  ["kd:89118","환상","hwansang","fantasy",3,"thinking","noun"],
  ["kd:69821","잔뜩","jantteuk","fully / a lot",3,"how-much","adverb"],
  ["kd:68856","요인","yoin","factor (cause)",3,"general","noun"],
  ["kd:48241","된장","doenjang","soybean paste",3,"cooking","noun"],
  ["kd:90850","주일","ju-il","week (7 days)",3,"numbers","noun"],
  ["kd:72464","할인","harin","discount",3,"shopping","noun"],
  ["kd:62317","달려가다","dallyeogada","to rush over",3,"everyday-verbs","verb"],
  ["kd:40526","다물다","damulda","to shut (one’s mouth)",3,"everyday-verbs","verb"],
  ["kd:63406","깨다","kkaeda","to break / to smash",3,"general","verb"],
  ["kd:72042","책임자","chaegimja","person in charge",3,"people","noun"],
  ["kd:17290","가리다","garida","to tell apart",3,"hospital","verb"],
  ["kd:15118","엄청나다","eomcheongnada","enormous",3,"how-much","adjective"],
  ["kd:66269","뒤집다","dwijipda","to turn over (flip)",3,"directions","verb"],
  ["kd:55757","모기","mogi","mosquito",3,"animals","noun"],
  ["kd:84806","항공","hanggong","aviation",3,"transport","noun"],
  ["kd:70566","예술가","yesulga","artist",3,"arts","noun"],
  ["kd:75792","조상","josang","ancestor",3,"family","noun"],
  ["kd:85915","내밀다","naemilda","to stick out",3,"everyday-verbs","verb"],
  ["kd:24881","잘생기다","jalsaenggida","to be good-looking",3,"appearance|everyday-verbs","verb"],
  ["kd:54336","마음대로","ma-eumdaero","as one pleases",3,"thinking","adverb"],
  ["kd:68406","영수증","yeongsujeung","receipt",3,"shopping","noun"],
  ["kd:89387","테이프","teipeu","tape",3,"home","noun"],
  ["kd:73961","끼다","kkida","to cloud over / to hang",3,"weather","verb"],
  ["kd:71464","찬물","chanmul","cold water",3,"drinks","noun"],
  ["kd:38439","끼다","kkida","to get stuck in",3,"daily-routine|everyday-verbs","verb"],
  ["kd:72407","하숙집","hasukjip","boarding house",3,"home","noun"],
  ["kd:59392","보고","bogo","report",3,"jobs","noun"],
  ["kd:36267","그램","geuraem","gram",3,"numbers","dependent noun"],
  ["kd:65057","스카프","seukapeu","scarf",3,"clothes","noun"],
  ["kd:61340","둘러보다","dulleoboda","to look around (browse)",3,"everyday-verbs","verb"],
  ["kd:88122","회담","hoedam","talks (meeting)",3,"talking","noun"],
  ["kd:69740","태국","taeguk","Thailand",3,"city","noun"],
  ["kd:48501","독자","dokja","reader",3,"people","noun"],
  ["kd:67443","연구소","yeonguso","research institute",3,"school","noun"],
  ["kd:55877","목욕탕","mogyoktang","bathhouse",3,"home","noun"],
  ["kd:38086","기운","giun","energy / strength",3,"hospital","noun"],
  ["kd:28388","달리기","dalligi","running",3,"sports","noun"],
  ["kd:68059","오이","oi","cucumber",3,"vegetables","noun"],
  ["kd:21886","관객","gwangaek","audience",3,"arts","noun"],
  ["kd:37076","그저","geujeo","just / merely",3,"feelings","adverb"],
  ["kd:28821","소비자","sobija","consumer",3,"shopping","noun"],
  ["kd:41584","눈빛","nunbit","look in one’s eyes",3,"body","noun"],
  ["kd:15267","계기","gyegi","occasion / trigger",3,"general","noun"],
  ["kd:28363","단계","dangye","stage (step)",3,"time","noun"],
  ["kd:40062","기반","giban","basis / foundation",3,"general","noun"],
  ["kd:62485","주택","jutaek","house / housing",3,"home","noun"],
  ["kd:57558","바위","bawi","rock",3,"landscape","noun"],
  ["kd:67661","엽서","yeopseo","postcard",3,"talking","noun"],
  ["kd:73254","흙","heuk","soil",3,"landscape","noun"],
  ["kd:62399","가능성","ganeungseong","likelihood / chance",3,"thinking","noun"],
  ["kd:71477","털","teol","fur (body hair)",3,"body","noun"],
  ["kd:63501","졸다","jolda","to doze off",3,"hospital|everyday-verbs","verb"],
  ["kd:85011","해방","haebang","liberation",3,"society","noun"],
  ["kd:15748","미끄러지다","mikkeureojida","to slip",3,"everyday-verbs","verb"],
  ["kd:24543","구조","gujo","structure",3,"home","noun"],
  ["kd:65005","심리","simni","psychology / mentality",3,"feelings","noun"],
  ["kd:56388","바늘","baneul","needle",3,"home","noun"],
  ["kd:78027","처하다","cheohada","to be faced with",3,"social","verb"],
  ["kd:65326","식초","sikcho","vinegar",3,"cooking","noun"],
  ["kd:93403","백","baek","bag",3,"clothes","noun"],
  ["kd:61385","돌아보다","doraboda","to look back",3,"directions","verb"],
  ["kd:71117","음악가","eumakga","musician",3,"music","noun"],
  ["kd:79399","주먹","jumeok","fist",3,"body","noun"],
  ["kd:59844","부족","bujok","tribe",3,"thinking","noun"],
  ["kd:15931","매주","maeju","every week",3,"time","adverb"],
  ["kd:70709","감동","gamdong","deep emotion",3,"feelings","noun"],
  ["kd:64338","무렵","muryeop","around (the time)",3,"time","dependent noun"],
  ["kd:62346","합치다","hapchida","to combine",3,"how-much","verb"],
  ["kd:14102","영향","yeonghyang","influence",3,"how-much","noun"],
  ["kd:65102","손수건","sonsugeon","handkerchief",3,"clothes","noun"],
  ["kd:67234","양쪽","yangjjok","both sides",3,"directions","noun"],
  ["kd:25389","초록색","choroksaek","green (color)",3,"colors","noun"],
  ["kd:21994","왠지","waenji","for some reason",3,"questions","adverb"],
  ["kd:63661","가짜","gajja","fake",3,"describing","noun"],
  ["kd:55780","모래","morae","sand",3,"sea|landscape","noun"],
  ["kd:56568","발견","balgyeon","discovery",3,"daily-life","noun"],
  ["kd:62492","가구","gagu","furniture",3,"home","noun"],
  ["kd:15956","겪다","gyeokda","to go through",3,"hospital","verb"],
  ["kd:31739","정거장","jeonggeojang","stop / station",3,"transport","noun"],
  ["kd:14439","뛰어가다","ttwieogada","to run to",3,"everyday-verbs","verb"],
  ["kd:71200","자판기","japangi","vending machine (short)",3,"restaurant","noun"],
  ["kd:56109","마침","machim","just in time",3,"time","adverb"],
  ["kd:62489","시리즈","sirijeu","series",3,"arts","noun"],
  ["kd:66271","벌리다","beollida","to open wide",3,"everyday-verbs","verb"],
  ["kd:56201","물러서다","mulleoseoda","to back off",3,"everyday-verbs","verb"],
  ["kd:40824","논의","nonui","discussion",3,"talking","noun"],
  ["kd:67478","연기","yeongi","smoke",3,"general","noun"],
  ["kd:54767","몹시","mopsi","extremely",3,"how-much","adverb"],
  ["kd:14385","도대체","dodaeche","what on earth",3,"questions","adverb"],
  ["kd:71474","태우다","tae-uda","to give a ride",3,"transport","verb"],
  ["kd:14021","연예인","yeonyein","celebrity (entertainer)",3,"arts","noun"],
  ["kd:72432","한동안","handong-an","for a while",3,"time","noun"],
  ["kd:14014","연락처","yeollakcheo","contact info",3,"talking","noun"],
  ["kd:66279","신호등","sinhodeung","traffic light",3,"transport","noun"],
  ["kd:62486","한쪽","hanjjok","one side",3,"directions","noun"],
  ["kd:63786","꿈꾸다","kkumkkuda","to dream (of)",3,"daily-routine|everyday-verbs","verb"],
  ["kd:26910","한국어","hangugeo","Korean language",3,"talking","noun"],
  ["kd:72134","추억","chueok","memories",3,"thinking","noun"],
  ["kd:24575","조각","jogak","piece",3,"numbers","noun"],
  ["kd:62049","상하다","sanghada","to go bad (spoil)",3,"feelings|hospital","verb"],
  ["kd:72184","터미널","teomineol","terminal (bus)",3,"transport","noun"],
  ["kd:46707","대단히","daedanhi","greatly",3,"how-much","adverb"],
  ["kd:42001","단지","danji","just (merely)",3,"feelings","adverb"],
  ["kd:83177","어려움","eoryeoum","difficulty",3,"feelings","noun"],
  ["kd:15836","스케이트","seukeiteu","skates",3,"sports","noun"],
  ["kd:86877","현장","hyeonjang","the scene (site)",3,"directions","noun"],
  ["kd:62528","서","seo","west",3,"directions","noun"],
  ["kd:16134","모레","more","day after tomorrow",3,"time","noun"],
  ["kd:63985","강제","gangje","compulsion / force",3,"society","noun"],
  ["kd:48796","독","dok","poison",3,"hospital","noun"],
  ["kd:26680","우표","upyo","postage stamp",3,"talking","noun"],
  ["kd:62127","사회적","sahoejeok","social",3,"social","determiner"],
  ["kd:71059","블라우스","beullauseu","blouse",3,"clothes","noun"],
  ["kd:66305","농사","nongsa","farming",3,"shopping","noun"],
  ["kd:85911","피하다","pihada","to avoid",3,"everyday-verbs","verb"],
  ["kd:28372","단순","dansun","simplicity",3,"describing","noun"],
  ["kd:66286","시달리다","sidallida","to be harassed",3,"social","verb"],
  ["kd:91750","조그맣다","jogeumata","small / tiny",3,"describing","adjective"],
  ["kd:24520","불편","bulpyeon","inconvenience",3,"home","noun"],
  ["kd:16445","심심하다","simsimhada","bored",3,"feelings","adjective"],
  ["kd:65344","신용","sinyong","trust / credit",3,"people","noun"],
  ["kd:70798","자동","jadong","automatic",3,"general","noun"],
  ["kd:62345","건지다","geonjida","to scoop out / to save",3,"general","verb"],
  ["kd:73268","풀","pul","grass",3,"plants","noun"],
  ["kd:83605","푹","puk","soundly (deeply)",3,"how-much","adverb"],
  ["kd:71304","파도","pado","wave",3,"weather|sea","noun"],
  ["kd:57336","한번","hanbeon","really (emphasis)",3,"time","adverb"],
  ["kd:26621","요리사","yorisa","cook (chef)",3,"jobs","noun"],
  ["kd:47367","더구나","deoguna","moreover",3,"little-words","adverb"],
  ["kd:71284","쏟아지다","ssodajida","to spill out",3,"daily-routine|everyday-verbs","verb"],
  ["kd:67866","요청","yocheong","request",3,"talking","noun"],
  ["kd:59467","뛰어들다","ttwieodeulda","to dive into",3,"everyday-verbs","verb"],
  ["kd:15973","결심","gyeolsim","decision / resolution",3,"thinking","noun"],
  ["kd:16617","선거","seongeo","election",3,"society","noun"],
  ["kd:28771","미술","misul","art",3,"arts","noun"],
  ["kd:65318","식빵","sikppang","sliced bread",3,"meals|snacks","noun"],
  ["kd:91695","제한","jehan","limit / restriction",3,"social","noun"],
  ["kd:69293","떨리다","tteollida","to tremble",3,"everyday-verbs","verb"],
  ["kd:15991","멋지다","meotjida","wonderful",3,"clothes","adjective"],
  ["kd:41852","년도","nyeondo","year (fiscal/academic)",3,"time","dependent noun"],
  ["kd:64228","쇠고기","soegogi","beef",3,"cooking","noun"],
  ["kd:88045","펼치다","pyeolchida","to spread out (unfold)",3,"daily-routine|everyday-verbs","verb"],
  ["kd:67862","요","yo","this (little)",3,"little-words","determiner"],
  ["kd:70459","유리","yuri","glass",3,"home","noun"],
  ["kd:52762","띠다","ttida","to wear (a smile)",3,"everyday-verbs","verb"],
  ["kd:71699","장사","jangsa","business (trade)",3,"shopping","noun"],
  ["kd:83026","특정","teukjeong","specific (particular)",3,"describing","noun"],
  ["kd:15926","매달","maedal","every month",3,"months","adverb"],
  ["kd:87164","현상","hyeonsang","phenomenon",3,"general","noun"],
  ["kd:40845","날리다","nallida","to fly about (in the wind)",3,"general","verb"],
  ["kd:32514","기업","gieop","company / business",3,"jobs","noun"],
  ["kd:57199","발음","bareum","pronunciation",3,"talking","noun"],
  ["kd:55134","무조건","mujogeon","unconditionally",3,"personality","adverb"],
  ["kd:24625","입장","ipjang","position / standpoint",3,"social","noun"],
  ["kd:67840","온통","ontong","entirely",3,"how-much","adverb"],
  ["kd:69528","웬일","wennil","what’s the occasion",3,"thinking","noun"],
  ["kd:62325","앓다","alta","to be ill (suffer)",3,"hospital","verb"],
  ["kd:72136","축제","chukje","festival",3,"arts","noun"],
  ["kd:32499","기록","girok","record",3,"talking","noun"],
  ["kd:69576","위반","wiban","violation",3,"social","noun"],
  ["kd:64525","넘어서다","neomeoseoda","to get past / exceed",3,"directions","verb"],
  ["kd:16595","생신","saengsin","birthday (honorific)",3,"months|social","noun"],
  ["kd:71092","사물","samul","object (thing)",3,"general","noun"],
  ["kd:16246","선","seon","line",3,"describing","noun"],
  ["kd:64527","다가가다","dagagada","to approach",3,"everyday-verbs","verb"],
  ["kd:25678","볼","bol","cheek",3,"body","noun"],
  ["kd:17220","감다","gamda","to wash (hair)",3,"daily-routine|everyday-verbs","verb"],
  ["kd:16451","심장","simjang","heart (organ)",3,"body","noun"],
  ["kd:70785","일상","ilsang","daily routine",3,"social","noun"],
  ["kd:41385","내","nae","I / my",3,"little-words","pronoun"],
  ["kd:71096","상대방","sangdaebang","the other person",3,"people","noun"],
  ["kd:24506","아르바이트","areubaiteu","part-time job",3,"shopping","noun"],
  ["kd:70775","인터뷰","inteobyu","interview",3,"talking","noun"],
  ["kd:84082","한가하다","hangahada","free (not busy)",3,"social","adjective"],
  ["kd:22037","오히려","ohiryeo","rather (instead)",3,"little-words","adverb"],
  ["kd:56085","마주","maju","face to face",3,"directions","adverb"],
  ["kd:62863","설마","seolma","surely not",3,"feelings","adverb"],
  ["kd:72461","한자","hanja","Chinese characters",3,"talking","noun"],
  ["kd:84998","섞이다","seokkida","to be mixed",3,"cooking","verb"],
  ["kd:60633","글쎄요","geulsseyo","well... (polite)",3,"questions|phrases","interjection"],
  ["kd:57517","박","bak","(counter) nights",3,"time","dependent noun"],
  ["kd:71274","뻗다","ppeotda","to stretch out",3,"everyday-verbs","verb"],
  ["kd:49056","섭섭하다","seopseopada","sad (to part)",3,"feelings","adjective"],
  ["kd:49257","소포","sopo","parcel",3,"talking","noun"],
  ["kd:62584","소리치다","sorichida","to shout",3,"everyday-verbs","verb"],
  ["kd:16110","면","myeon","side (face)",3,"directions","noun"],
  ["kd:60673","불빛","bulbit","light (from a lamp)",3,"describing","noun"],
  ["kd:38146","귀걸이","gwigeori","earrings",3,"clothes","noun"],
  ["kd:61117","차","cha","tea",3,"drinks","noun"],
  ["kd:59468","내려놓다","naeryeonota","to put down",3,"everyday-verbs","verb"],
  ["kd:70716","여행사","yeohaengsa","travel agency",3,"jobs|travel","noun"],
  ["kd:70771","인상","insang","impression",3,"appearance","noun"],
  ["kd:59098","벌레","beolle","bug",3,"animals","noun"],
  ["kd:64612","수영복","suyeongbok","swimsuit",3,"clothes|sports","noun"],
  ["kd:14614","마련","maryeon","preparation",3,"daily-routine","noun"],
  ["kd:14616","마련","maryeon","bound to (happen)",3,"general","dependent noun"],
  ["kd:59131","번역","beonyeok","translation",3,"arts","noun"],
  ["kd:69354","우연히","uyeonhi","by chance",3,"thinking","adverb"],
  ["kd:78697","책장","chaekjang","bookshelf",3,"home","noun"],
  ["kd:67014","어색하다","eosaekada","awkward",3,"personality","adjective"],
  ["kd:24966","재채기","jaechaegi","sneeze",3,"hospital","noun"],
  ["kd:64707","수표","supyo","check (bank)",3,"shopping","noun"],
  ["kd:59919","가지","gaji","branch (of a tree)",3,"plants","noun"],
  ["kd:70835","전자","jeonja","electron",3,"technology","noun"],
  ["kd:49916","마트","mateu","supermarket",3,"city","noun"],
  ["kd:91760","종합","jonghap","synthesis / overall",3,"general","noun"],
  ["kd:24791","장관","janggwan","minister (government)",3,"society","noun"],
  ["kd:16207","각자","gakja","each on one’s own",3,"social","adverb"],
  ["kd:87901","편찮다","pyeonchanta","unwell (honorific)",3,"hospital","adjective"],
  ["kd:15767","수준","sujun","level / standard",3,"how-much","noun"],
  ["kd:51551","마루","maru","wooden floor",3,"home","noun"],
  ["kd:65218","스파게티","seupageti","spaghetti",3,"meals","noun"],
  ["kd:72178","탑","tap","tower (pagoda)",3,"arts","noun"],
  ["kd:64546","들여다보다","deuryeodaboda","to look into",3,"everyday-verbs","verb"],
  ["kd:54342","마중","majung","going out to meet",3,"social","noun"],
  ["kd:62453","까닭","kkadak","reason / cause",3,"general","noun"],
  ["kd:65201","수상","susang","prime minister",3,"society","noun"],
  ["kd:15979","감독","gamdok","director / coach",3,"jobs|arts","noun"],
  ["kd:59903","부수다","busuda","to smash",3,"social","verb"],
  ["kd:15437","갈아타다","garatada","to transfer (transport)",3,"transport|everyday-verbs","verb"],
  ["kd:39556","껍질","kkeopjil","peel / skin / shell",3,"cooking","noun"],
  ["kd:14590","어쨌든","eojjaetdeun","anyway",3,"how-much","adverb"],
  ["kd:92501","상사","sangsa","boss (superior)",3,"jobs","noun"],
  ["kd:67836","온","on","whole / entire",3,"how-much","determiner"],
  ["kd:73529","자막","jamak","subtitles",3,"talking","noun"],
  ["kd:73255","흥미","heungmi","interest",3,"personality","noun"],
  ["kd:62480","생겨나다","saenggyeonada","to come into being",3,"general","verb"],
  ["kd:15309","못생기다","motsaenggida","ugly",3,"appearance|everyday-verbs","verb"],
  ["kd:32482","기관","gigwan","institution / engine",3,"city","noun"],
  ["kd:54843","먼지","meonji","dust",3,"home","noun"],
  ["kd:59244","문제점","munjejeom","drawback (issue)",3,"general","noun"],
  ["kd:32491","기능","gineung","function",3,"general","noun"],
  ["kd:50309","만남","mannam","encounter (meeting)",3,"social","noun"],
  ["kd:26311","부르다","bureuda","full (stomach)",3,"describing","adjective"],
  ["kd:24758","자","ja","letter (character)",3,"general","noun"],
  ["kd:62984","상추","sangchu","lettuce",3,"vegetables","noun"],
  ["kd:37216","찌다","jjida","to steam (food)",3,"cooking|everyday-verbs","verb"],
  ["kd:30217","요즈음","yojeueum","nowadays",3,"time","noun"],
  ["kd:57186","반장","banjang","class president",3,"school","noun"],
  ["kd:62810","구하다","guhada","to save / to rescue",3,"everyday-verbs","verb"],
  ["kd:30850","괴롭다","goeropda","painful / distressed",3,"feelings","adjective"],
  ["kd:46603","도중","dojung","midway",3,"time","noun"],
  ["kd:85177","행위","haeng-wi","act (conduct)",3,"daily-life","noun"],
  ["kd:63794","가요","gayo","Korean pop song",3,"music","noun"],
  ["kd:68439","아프리카","apeurika","Africa",3,"city","noun"],
  ["kd:24524","국적","gukjeok","nationality",3,"city","noun"],
  ["kd:70873","점차","jeomcha","gradually (step by step)",3,"how-much","adverb"],
  ["kd:28147","카레","kare","curry",3,"meals","noun"],
  ["kd:36251","그다지","geudaji","not very / not that",3,"general","adverb"],
  ["kd:28767","가리다","garida","to cover / to screen",3,"daily-routine|everyday-verbs","verb"],
  ["kd:40854","날씬하다","nalssinhada","slim / slender",3,"appearance","adjective"],
  ["kd:70790","임시","imsi","temporary",3,"describing","noun"],
  ["kd:16472","싱겁다","singgeopda","bland (not salty)",3,"cooking","adjective"],
  ["kd:72466","함부로","hamburo","recklessly",3,"personality","adverb"],
  ["kd:74869","저분","jeobun","that person (honorific)",3,"little-words","pronoun"],
  ["kd:71587","앞서다","apseoda","to be ahead",3,"time","verb"],
  ["kd:72882","인력","illyeok","manpower",3,"thinking","noun"],
  ["kd:67351","업계","eopgye","industry (business)",3,"city","noun"],
  ["kd:62644","상징","sangjing","symbol",3,"general","noun"],
  ["kd:57585","반바지","banbaji","shorts",3,"clothes","noun"],
  ["kd:56859","발생","balsaeng","occurrence",3,"general","noun"],
  ["kd:22397","관광지","gwangwangji","tourist attraction",3,"city|travel","noun"],
  ["kd:91125","터지다","teojida","to burst (explode)",3,"general","verb"],
  ["kd:64748","수첩","sucheop","pocket notebook",3,"school","noun"],
  ["kd:72473","해석","haeseok","interpretation",3,"talking","noun"],
  ["kd:53838","거짓","geojit","falsehood / lie",3,"general","noun"],
  ["kd:88410","휴게실","hyugesil","lounge",3,"city","noun"],
  ["kd:18366","고추","gochu","chili pepper",3,"vegetables","noun"],
  ["kd:70014","인도네시아","indonesia","Indonesia",3,"city","noun"],
  ["kd:15319","무기","mugi","weapon",3,"society","noun"],
  ["kd:24055","음식점","eumsikjeom","restaurant",3,"restaurant","noun"],
  ["kd:16488","쓰다","sseuda","bitter",3,"cooking","adjective"],
  ["kd:63605","이외","ioe","other than",3,"directions","noun"],
  ["kd:63880","손자","sonja","grandson",3,"family","noun"],
  ["kd:84102","한국인","hangugin","Korean (person)",3,"people","noun"],
  ["kd:37042","집안일","jibannil","housework",3,"home","noun"],
  ["kd:41619","눈앞","nunap","before one’s eyes",3,"time","noun"],
  ["kd:56669","밉다","mipda","hateful",3,"feelings","adjective"],
  ["kd:70755","이하","iha","or less / below",3,"how-much","noun"],
  ["kd:14112","실제로","siljero","actually",3,"general","adverb"],
  ["kd:65285","슈퍼","syupeo","supermarket (short)",3,"city","noun"],
  ["kd:49228","세탁소","setakso","dry cleaner’s",3,"clothes","noun"],
  ["kd:87573","홍차","hongcha","black tea",3,"drinks","noun"],
  ["kd:60492","다수","dasu","majority",3,"thinking","noun"],
  ["kd:82380","튀기다","twigida","to deep-fry",3,"cooking|everyday-verbs","verb"],
  ["kd:15524","무대","mudae","stage",3,"arts","noun"],
  ["kd:26721","원피스","wonpiseu","dress (one-piece)",3,"clothes","noun"],
  ["kd:86382","형태","hyeongtae","shape (form)",3,"describing","noun"],
  ["kd:27742","즐거워하다","jeulgeowohada","to enjoy / to be pleased",3,"feelings|everyday-verbs","verb"],
  ["kd:89389","토론","toron","debate",3,"talking","noun"],
  ["kd:71700","장마","jangma","monsoon rains",3,"seasons|landscape","noun"],
  ["kd:64514","군데","gunde","(counter) places",3,"city","dependent noun"],
  ["kd:68333","동대문","dongdaemun","Dongdaemun (Gate)",3,"city","noun"],
  ["kd:63506","터뜨리다","teotteurida","to pop (burst)",3,"general","verb"],
  ["kd:64445","성인","seong-in","adult",3,"people","noun"],
  ["kd:59734","부작용","bujagyong","side effect",3,"hospital","noun"],
  ["kd:71233","적극","jeokgeuk","proactiveness",3,"personality","noun"],
  ["kd:76044","조화","johwa","harmony",3,"social","noun"],
  ["kd:55998","모니터","moniteo","monitor",3,"home","noun"],
  ["kd:17872","와","wa","wow",3,"feelings|phrases","interjection"],
  ["kd:15948","게으르다","geeureuda","lazy",3,"personality","adjective"],
  ["kd:67845","와인","wain","wine",3,"drinks","noun"],
  ["kd:65209","가루","garu","powder",3,"describing","noun"],
  ["kd:24748","잇다","itda","to connect / to join",3,"time","verb"],
  ["kd:61513","무용","muyong","dance",3,"music","noun"],
  ["kd:64746","밝다","bakda","to dawn",3,"everyday-verbs|describing","verb"],
  ["kd:64780","몰리다","mollida","to crowd (swarm)",3,"directions","verb"],
  ["kd:71337","아무렇다","amureota","careless / whatever",3,"feelings","adjective"],
  ["kd:16315","나흘","naheul","four days",3,"time","noun"],
  ["kd:65688","신앙","sinang","faith",3,"society","noun"],
  ["kd:70268","원인","wonin","cause",3,"general","noun"],
  ["kd:27885","곰","gom","bear",3,"animals","noun"],
  ["kd:25261","남산","namsan","Namsan Mountain",3,"city","noun"],
  ["kd:25365","체육관","cheyukgwan","gym",3,"city|sports","noun"],
  ["kd:25719","결코","gyeolko","never",3,"how-much","adverb"],
  ["kd:73260","권하다","gwonhada","to recommend / to offer",3,"social","verb"],
  ["kd:70880","정식","jeongsik","formal / official",3,"describing","noun"],
  ["kd:36276","그러므로","geureomeuro","therefore",3,"little-words","adverb"],
  ["kd:87330","확대","hwakdae","expansion",3,"how-much","noun"],
  ["kd:61339","높아지다","nopajida","to get higher",3,"describing","verb"],
  ["kd:38193","기차역","gichayeok","train station",3,"transport","noun"],
  ["kd:79400","줄기","julgi","stem",3,"plants","noun"],
  ["kd:28375","단추","danchu","button",3,"clothes","noun"],
  ["kd:68750","몽골","monggol","Mongolia",3,"city","noun"],
  ["kd:89791","구체적","guchejeok","specific / concrete",3,"school","determiner"],
  ["kd:25066","인물","inmul","person / figure",3,"people","noun"],
  ["kd:70892","정치적","jeongchijeok","political",3,"society","determiner"],
  ["kd:14457","범죄","beomjoe","crime",3,"society","noun"],
  ["kd:54972","멀쩡하다","meoljjeonghada","unharmed (intact)",3,"appearance","adjective"],
  ["kd:48615","돌","dol","first birthday",3,"time","noun"],
  ["kd:28346","다루다","daruda","to handle",3,"general","verb"],
  ["kd:67852","외교","oegyo","diplomacy",3,"society","noun"],
  ["kd:48616","돌","dol","(counter) anniversaries",3,"time","dependent noun"],
  ["kd:25114","인하다","inhada","to be due to",3,"thinking","verb"],
  ["kd:74136","흘러가다","heulleogada","to flow away",3,"directions","verb"],
  ["kd:56256","미디어","midieo","media",3,"talking","noun"],
  ["kd:38260","꽃병","kkotbyeong","vase",3,"home","noun"],
  ["kd:14115","영화배우","yeonghwabae-u","movie actor",3,"arts","noun"],
  ["kd:83150","커피숍","keopisyop","coffee shop",3,"restaurant","noun"],
  ["kd:25948","주민","jumin","resident",3,"people","noun"],
  ["kd:23910","다행히","dahaenghi","luckily",3,"thinking","adverb"],
  ["kd:14433","때리다","ttaerida","to hit",3,"hospital","verb"],
  ["kd:29733","단","dan","only (just)",3,"how-much","determiner"],
  ["kd:70824","적당히","jeokdanghi","moderately",3,"personality","adverb"],
  ["kd:31789","제법","jebeop","quite",3,"how-much","adverb"],
  ["kd:14018","연세","yeonse","age (honorific)",3,"hospital","noun"],
  ["kd:21113","분야","bunya","field (area)",3,"school","noun"],
  ["kd:21130","분홍색","bunhongsaek","pink",3,"colors","noun"],
  ["kd:70504","어린애","eorinae","little kid",3,"people","noun"],
  ["kd:38220","꽃다발","kkotdabal","bouquet",3,"hobbies","noun"],
  ["kd:32559","깨닫다","kkaedatda","to realize",3,"thinking","verb"],
  ["kd:72460","한숨","hansum","sigh",3,"hospital","noun"],
  ["kd:83253","켤레","kyeolle","(counter) pairs",3,"numbers","dependent noun"],
  ["kd:28387","달리","dalli","differently",3,"describing","adverb"],
  ["kd:67476","두드리다","dudeurida","to knock (tap)",3,"everyday-verbs","verb"],
  ["kd:16152","목숨","moksum","life (existence)",3,"social","noun"],
  ["kd:82873","퇴원","toewon","leaving the hospital",3,"hospital","noun"],
  ["kd:73271","피로","piro","fatigue",3,"describing","noun"],
  ["kd:15676","산업","saneop","industry",3,"shopping","noun"],
  ["kd:61250","빵집","ppangjip","bakery",3,"restaurant","noun"],
  ["kd:67246","양파","yangpa","onion",3,"vegetables","noun"],
  ["kd:92071","소고기","sogogi","beef",3,"cooking","noun"],
  ["kd:64718","수학","suhak","math",3,"school","noun"],
  ["kd:71698","일정","iljeong","schedule",3,"hobbies","noun"],
  ["kd:15944","매","mae","whip (rod)",3,"general","noun"],
  ["kd:56361","바깥쪽","bakkatjjok","outer side",3,"directions","noun"],
  ["kd:71260","아픔","apeum","pain",3,"feelings|hospital","noun"],
  ["kd:28991","진실","jinsil","truth (the facts)",3,"general","noun"],
  ["kd:61938","사막","samak","desert",3,"landscape","noun"],
  ["kd:48163","동화","donghwa","fairy tale",3,"arts","noun"],
  ["kd:60202","볶음밥","bokkeumbap","fried rice",3,"korean-food","noun"],
  ["kd:18359","고추장","gochujang","gochujang (chili paste)",3,"cooking","noun"],
  ["kd:72045","이른바","ireunba","so-called",3,"little-words","adverb"],
  ["kd:64804","수출","suchul","export",3,"shopping","noun"],
  ["kd:81325","평일","pyeong-il","weekday",3,"days","noun"],
  ["kd:72463","한참","hancham","a long while",3,"time","noun"],
  ["kd:72477","햇살","haesal","sunbeams",3,"weather","noun"],
  ["kd:15641","비하다","bihada","to compare",3,"everyday-verbs","verb"],
  ["kd:72431","한꺼번에","hankkeobeone","all at once",3,"how-much","adverb"],
  ["kd:75163","주목","jumok","attention (notice)",3,"social","noun"],
  ["kd:73246","횡단보도","hoengdanbodo","crosswalk",3,"transport","noun"],
  ["kd:25011","인류","illyu","mankind",3,"general","noun"],
  ["kd:15851","사랑스럽다","sarangseureopda","lovely",3,"feelings","adjective"],
  ["kd:62831","돌아서다","doraseoda","to turn around",3,"directions","verb"],
  ["kd:66282","실내","sillae","indoors",3,"directions","noun"],
  ["kd:49463","당근","danggeun","carrot",3,"vegetables","noun"],
  ["kd:14505","보라색","borasaek","purple",3,"colors","noun"],
  ["kd:62055","먹히다","meokida","to be eaten",3,"cooking","verb"],
  ["kd:79758","출석","chulseok","attendance (at school)",3,"school","noun"],
  ["kd:73904","엉뚱하다","eongttunghada","strange (off-the-wall)",3,"personality","adjective"],
  ["kd:63509","펼쳐지다","pyeolcheojida","to be spread out",3,"describing","verb"],
  ["kd:27824","출신","chulsin","origin (background)",3,"thinking","noun"],
  ["kd:44917","선풍기","seonpunggi","electric fan",3,"home","noun"],
  ["kd:44163","달하다","dalhada","to reach (an amount)",3,"thinking","verb"],
  ["kd:91877","즐거움","jeulgeoum","joy",3,"feelings","noun"],
  ["kd:25521","총","chong","gun",3,"society","noun"],
  ["kd:92647","사계절","sagyejeol","four seasons",3,"seasons","noun"],
  ["kd:18669","곳곳","gotgot","here and there",3,"city","noun"],
  ["kd:58809","배드민턴","baedeuminteon","badminton",3,"hobbies","noun"],
  ["kd:27745","증거","jeunggeo","evidence",3,"society","noun"],
  ["kd:17216","감기약","gamgiyak","cold medicine",3,"hospital","noun"],
  ["kd:72185","테스트","teseuteu","test",3,"school","noun"],
  ["kd:84488","프라이팬","peuraipaen","frying pan",3,"cooking","noun"],
  ["kd:70773","인원","inwon","number of people",3,"people","noun"],
  ["kd:27766","지니다","jinida","to carry / to keep",3,"daily-routine|everyday-verbs","verb"],
  ["kd:85715","부딪치다","buditchida","to bump into",3,"hospital","verb"],
  ["kd:28562","넘기다","neomgida","to pass / to turn (page)",3,"everyday-verbs","verb"],
  ["kd:91123","타다","tada","to mix in (add)",3,"cooking|everyday-verbs","verb"],
  ["kd:91379","약사","yaksa","pharmacist",3,"jobs","noun"],
  ["kd:70762","인삼","insam","ginseng",3,"cooking","noun"],
  ["kd:37903","꿇다","kkulta","to kneel",3,"everyday-verbs","verb"],
  ["kd:58758","베풀다","bepulda","to give (kindness)",3,"social","verb"],
  ["kd:70247","유학생","yuhaksaeng","international student",3,"school","noun"],
  ["kd:22072","올","ol","this year (short)",3,"time","noun"],
  ["kd:67839","온몸","onmom","whole body",3,"body","noun"],
  ["kd:15942","망하다","manghada","to be ruined (fail)",3,"social","verb"],
  ["kd:92078","사인","sain","autograph / signature",3,"talking","noun"],
  ["kd:61222","사이다","saida","lemon-lime soda",3,"drinks","noun"],
  ["kd:57330","박스","bakseu","box",3,"daily-life","noun"],
  ["kd:24079","의사","uisa","intention (will)",3,"talking","noun"],
  ["kd:28757","가꾸다","gakkuda","to grow (plants)",3,"appearance","verb"],
  ["kd:69959","원숭이","wonsung-i","monkey",3,"animals","noun"],
  ["kd:19487","공격","gonggyeok","attack",3,"society","noun"],
  ["kd:76695","주황색","juhwangsaek","orange (color)",3,"colors","noun"],
  ["kd:75774","젓다","jeotda","to stir",3,"cooking","verb"],
  ["kd:37948","기도","gido","prayer",3,"society","noun"],
  ["kd:81350","콧물","konmul","runny nose",3,"hospital","noun"],
  ["kd:88134","회사원","hoesawon","company employee",3,"jobs","noun"],
  ["kd:51531","마늘","maneul","garlic",3,"cooking","noun"],
  ["kd:28949","지하도","jihado","underpass",3,"transport","noun"],
  ["kd:56652","미팅","miting","group blind date",3,"social","noun"],
  ["kd:24647","죄","joe","sin / crime",3,"society","noun"],
  ["kd:18338","골목","golmok","alley",3,"transport","noun"],
  ["kd:26500","부지런하다","bujireonhada","diligent",3,"personality","adjective"],
  ["kd:58913","배부르다","baebureuda","full (after eating)",3,"hospital","adjective"],
  ["kd:53133","뚜렷하다","tturyeotada","distinct",3,"describing","adjective"],
  ["kd:62364","닫히다","dachida","to be closed",3,"describing","verb"],
  ["kd:58455","버터","beoteo","butter",3,"cooking","noun"],
  ["kd:27942","지원","jiwon","support (aid)",3,"jobs","noun"],
  ["kd:69497","발달","baldal","development",3,"hospital","noun"],
  ["kd:91752","조심스럽다","josimseureopda","careful",3,"personality","adjective"],
  ["kd:68329","남대문","namdaemun","Namdaemun Gate",3,"city","noun"],
  ["kd:56218","물리다","mullida","to be bitten",3,"hospital","verb"],
  ["kd:37039","집단","jipdan","group",3,"numbers","noun"],
  ["kd:68361","말레이시아","malleisia","Malaysia",3,"city","noun"],
  ["kd:15719","문화적","munhwajeok","cultural",3,"describing","determiner"],
  ["kd:15742","물질","muljil","substance (matter)",3,"landscape","noun"],
  ["kd:53949","뜨다","tteuda","to scoop (spoon out)",3,"cooking","verb"],
  ["kd:28172","큰소리","keunsori","shouting",3,"talking","noun"],
  ["kd:23600","공중전화","gongjungjeonhwa","pay phone",3,"talking","noun"],
  ["kd:67868","욕심","yoksim","greed",3,"feelings","noun"],
  ["kd:82383","튀김","twigim","fried food",3,"korean-food|snacks","noun"],
  ["kd:60116","부근","bugeun","vicinity",3,"directions","noun"],
  ["kd:64736","수행","suhaeng","carrying out",3,"social","noun"],
  ["kd:14113","영화관","yeonghwagwan","movie theater",3,"city","noun"],
  ["kd:42003","단지","danji","housing complex",3,"home","noun"],
  ["kd:78393","집들이","jipdeuri","housewarming party",3,"social","noun"],
  ["kd:67875","들려오다","deullyeooda","to reach one’s ears",3,"describing","verb"],
  ["kd:85182","해변","haebyeon","seaside",3,"sea|landscape","noun"],
  ["kd:84269","학문","hangmun","academic study",3,"school","noun"],
  ["kd:13966","시스템","siseutem","system",3,"technology","noun"],
  ["kd:56271","미역국","miyeokguk","seaweed soup",3,"korean-food|sea","noun"],
  ["kd:62054","붓다","butda","to pour",3,"cooking","verb"],
  ["kd:71209","장점","jangjeom","strength (good point)",3,"thinking","noun"],
  ["kd:72474","해외여행","hae-oeyeohaeng","overseas travel",3,"travel|hobbies","noun"],
  ["kd:28943","지켜보다","jikyeoboda","to watch closely",3,"everyday-verbs","verb"],
  ["kd:61273","사자","saja","lion",3,"animals","noun"],
  ["kd:26017","중국집","junggukjip","Chinese restaurant",3,"restaurant","noun"],
  ["kd:24780","자세","jase","posture / attitude",3,"personality","noun"],
  ["kd:66571","얹다","eonda","to put on top",3,"general","verb"],
  ["kd:77578","천사","cheonsa","angel",3,"society","noun"],
  ["kd:59494","날아오다","naraoda","to fly in / toward",3,"animals","verb"],
  ["kd:16205","삼다","samda","to make (sb) into",3,"social","verb"],
  ["kd:67198","억지로","eokjiro","forcibly (unwillingly)",3,"personality","adverb"],
  ["kd:83798","피곤","pigon","tiredness",3,"hospital","noun"],
  ["kd:15678","살아가다","saragada","to live on",3,"daily-routine|everyday-verbs","verb"],
  ["kd:85548","피해","pihae","damage",3,"society","noun"],
  ["kd:65296","건축","geonchuk","architecture",3,"home","noun"],
  ["kd:63828","송편","songpyeon","half-moon rice cake",3,"korean-food|snacks","noun"],
  ["kd:24873","참외","chamoe","Korean melon",3,"fruits","noun"],
  ["kd:65937","씨","ssi","seed (of fruit)",3,"plants","noun"],
  ["kd:58787","보기","bogi","example",3,"school","noun"],
  ["kd:69469","우선","useon","priority",3,"time","noun"],
  ["kd:70756","이혼","ihon","divorce",3,"social","noun"],
  ["kd:87746","훔치다","humchida","to steal",3,"society","verb"],
  ["kd:51597","망가지다","manggajida","to be broken",3,"personality","verb"],
  ["kd:36581","꿀","kkul","honey",3,"cooking","noun"],
  ["kd:15850","반응","baneung","reaction",3,"thinking","noun"],
  ["kd:28579","녹차","nokcha","green tea",3,"drinks","noun"],
  ["kd:14802","동료","dongnyo","coworker",3,"people","noun"],
  ["kd:69495","우승","useung","championship win",3,"sports","noun"],
  ["kd:66104","쌀쌀하다","ssalssalhada","chilly",3,"weather","adjective"],
  ["kd:65314","시청자","sicheongja","viewer",3,"arts","noun"],
  ["kd:59601","본래","bollae","origin",3,"personality","noun"],
  ["kd:15838","스키장","seukijang","ski resort",3,"city|sports","noun"],
  ["kd:15812","숨기다","sumgida","to hide (something)",3,"everyday-verbs","verb"],
  ["kd:51510","마구","magu","wildly",3,"how-much","adverb"],
  ["kd:57177","문장","munjang","sentence",3,"people","noun"],
  ["kd:67356","업적","eopjeok","achievement",3,"social","noun"],
  ["kd:74529","전제","jeonje","premise",3,"thinking","noun"],
  ["kd:73560","자본","jabon","capital (money)",3,"shopping","noun"],
  ["kd:14244","살인","sarin","murder",3,"society","noun"],
  ["kd:32356","경기장","gyeonggijang","stadium",3,"city|sports","noun"],
  ["kd:58821","병문안","byeongmunan","visiting the sick",3,"social","noun"],
  ["kd:84885","한마디","hanmadi","a word",3,"talking","noun"],
  ["kd:38277","꽃집","kkotjip","flower shop",3,"city","noun"],
  ["kd:59915","가죽","gajuk","leather / skin",3,"animals","noun"],
  ["kd:28417","내과","naegwa","internal medicine",3,"hospital","noun"],
  ["kd:68485","옷걸이","otgeori","hanger",3,"home","noun"],
  ["kd:71332","아무런","amureon","any (at all)",3,"how-much","determiner"],
  ["kd:42203","단속","dansok","crackdown",3,"society","noun"],
  ["kd:77822","지하철역","jihacheollyeok","subway station",3,"transport","noun"],
  ["kd:72483","향기","hyanggi","fragrance",3,"describing","noun"],
  ["kd:25545","곧바로","gotbaro","right away",3,"time","adverb"],
  ["kd:65811","시간표","siganpyo","timetable",3,"school","noun"],
  ["kd:87055","훈련","hullyeon","training",3,"school","noun"],
  ["kd:49270","탁구","takgu","table tennis",3,"sports","noun"],
  ["kd:57955","대문","daemun","front gate",3,"home","noun"],
  ["kd:36867","권리","gwolli","right (entitlement)",3,"social","noun"],
  ["kd:68194","올림","ollim","Sincerely (in letters)",3,"talking","noun"],
  ["kd:71146","역사적","yeoksajeok","historical",3,"arts","determiner"],
  ["kd:58720","배탈","baetal","upset stomach",3,"hospital","noun"],
  ["kd:41603","눈썹","nunsseop","eyebrow",3,"body","noun"],
  ["kd:64537","달려오다","dallyeooda","to come running",3,"everyday-verbs","verb"],
  ["kd:55219","매표소","maepyoso","ticket office",3,"city|travel","noun"],
  ["kd:50900","둥글다","dunggeulda","round",3,"describing","adjective"],
  ["kd:89809","끊어지다","kkeuneojida","to snap / to break off",3,"talking","verb"],
  ["kd:24815","장면","jangmyeon","scene",3,"arts","noun"],
  ["kd:73240","활발하다","hwalbalhada","lively",3,"personality","adjective"],
  ["kd:70831","전날","jeonnal","the day before",3,"time","noun"],
  ["kd:58465","버튼","beoteun","button",3,"talking","noun"],
  ["kd:38163","꼭대기","kkokdaegi","top / peak",3,"directions","noun"],
  ["kd:71996","이삿짐","isajim","moving boxes",3,"home","noun"],
  ["kd:76824","진술","jinsul","statement",3,"talking","noun"],
  ["kd:26686","운명","unmyeong","fate / destiny",3,"social","noun"],
  ["kd:28322","놀리다","nollida","to tease",3,"talking","verb"],
  ["kd:80833","택배","taekbae","parcel delivery",3,"talking","noun"],
  ["kd:70089","장래","jangnae","future",3,"time","noun"],
  ["kd:40784","놀리다","nollida","to let someone play",3,"general","verb"],
  ["kd:83994","하얀색","hayansaek","white (color)",3,"colors","noun"],
  ["kd:14132","실험","silheom","experiment",3,"school","noun"],
  ["kd:40287","내세우다","naese-uda","to put forward",3,"social","verb"],
  ["kd:77552","천만","cheonman","ten million",3,"numbers","numeral"],
  ["kd:50053","등록","deungnok","registration",3,"social","noun"],
  ["kd:17971","이끌다","ikkeulda","to lead",3,"social","verb"],
  ["kd:69180","요","yo","sleeping mat",3,"home","noun"],
  ["kd:84156","하늘색","haneulsaek","sky blue",3,"colors","noun"],
  ["kd:38269","기사","gisa","driver",3,"jobs","noun"],
  ["kd:14925","두렵다","duryeopda","afraid",3,"feelings","adjective"],
  ["kd:26683","운동복","undongbok","sportswear",3,"clothes|sports","noun"],
  ["kd:72034","채널","chaeneol","channel",3,"talking","noun"],
  ["kd:78157","석유","seogyu","petroleum",3,"landscape","noun"],
  ["kd:37054","규모","gyumo","scale / size",3,"describing","noun"],
  ["kd:57121","뭉치다","mungchida","to band together",3,"everyday-verbs","verb"],
  ["kd:50096","리듬","rideum","rhythm",3,"music","noun"],
  ["kd:37415","굴","gul","cave / tunnel",3,"landscape","noun"],
  ["kd:15709","갖추다","gatchuda","to have / to equip",3,"social","verb"],
  ["kd:75452","정확","jeonghwak","accuracy",3,"how-much","noun"],
  ["kd:62344","넓히다","neolpida","to broaden / to widen",3,"describing","verb"],
  ["kd:72187","터널","teoneol","tunnel",3,"transport","noun"],
  ["kd:91667","지각","jigak","being late (tardiness)",3,"school","noun"],
  ["kd:21176","불법","bulbeop","illegality",3,"society","noun"],
  ["kd:70184","세배","sebae","New Year’s bow",3,"social","noun"],
  ["kd:67274","어느새","eoneusae","already (so soon)",3,"time","adverb"],
  ["kd:55854","목도리","mokdori","scarf",3,"clothes","noun"],
  ["kd:17285","중국어","junggugeo","Chinese (language)",3,"talking","noun"],
  ["kd:92444","거두다","geoduda","to collect / to gather",3,"everyday-verbs","verb"],
  ["kd:15431","미용실","miyongsil","beauty salon",3,"clothes","noun"],
  ["kd:16280","거두다","geoduda","to harvest / to achieve",3,"social","verb"],
  ["kd:74072","저금","jeogeum","savings",3,"shopping","noun"],
  ["kd:16700","쓰이다","sseu-ida","to be used",3,"daily-routine|everyday-verbs","verb"],
  ["kd:61092","끄덕이다","kkeudeogida","to nod",3,"everyday-verbs","verb"],
  ["kd:57999","밤","bam","chestnut",3,"fruits","noun"],
  ["kd:27821","축구공","chukgugong","soccer ball",3,"sports","noun"],
  ["kd:15078","들이다","deurida","to let in",3,"general","verb"],
  ["kd:83179","농촌","nongchon","farming village",3,"city","noun"],
  ["kd:72423","학습","hakseup","learning",3,"school","noun"],
  ["kd:69343","우연","uyeon","chance / coincidence",3,"social","noun"],
  ["kd:55825","모험","moheom","adventure",3,"daily-life","noun"],
  ["kd:14455","범인","beomin","criminal",3,"society","noun"],
  ["kd:75855","제거","jegeo","removal",3,"social","noun"],
  ["kd:82641","틈","teum","gap (crack)",3,"time","noun"],
  ["kd:31508","한국말","hangungmal","Korean (speech)",3,"talking","noun"],
  ["kd:63966","손목","sonmok","wrist",3,"body","noun"],
  ["kd:65108","시","si","o’clock",3,"numbers","dependent noun"],
  ["kd:82643","틈","teum","free moment",3,"time","dependent noun"],
  ["kd:14867","감옥","gamok","prison",3,"society","noun"],
  ["kd:17987","고속버스","gosokbeoseu","express bus",3,"transport","noun"],
  ["kd:67869","용돈","yongdon","pocket money",3,"shopping","noun"],
  ["kd:62460","그중","geujung","among them",3,"little-words","noun"],
  ["kd:93501","십만","simman","hundred thousand",3,"numbers","numeral"],
  ["kd:52139","또한","ttohan","also",3,"little-words","adverb"],
  ["kd:60571","불꽃","bulkkot","flame",3,"landscape","noun"],
  ["kd:72410","하여튼","hayeoteun","anyway",3,"little-words","adverb"],
  ["kd:62077","따르다","ttareuda","to pour",3,"cooking","verb"],
  ["kd:57429","밀리미터","millimiteo","millimeter",3,"numbers","dependent noun"],
  ["kd:70865","육교","yukgyo","pedestrian overpass",3,"transport","noun"],
  ["kd:56817","발목","balmok","ankle",3,"body","noun"],
  ["kd:14544","복습","bokseup","review (of lessons)",3,"school","noun"],
  ["kd:68111","오리","ori","duck",3,"animals","noun"],
  ["kd:88600","사거리","sageori","intersection",3,"transport","noun"],
  ["kd:24546","구역","guyeok","zone / area",3,"city","noun"],
  ["kd:15765","수저","sujeo","spoon and chopsticks",3,"cooking|restaurant","noun"],
  ["kd:67264","어긋나다","eogeunnada","to go wrong (be off)",3,"directions","verb"],
  ["kd:27718","골","gol","goal (sports)",3,"sports","noun"],
  ["kd:91879","증세","jeungse","symptoms (of illness)",3,"hospital","noun"],
  ["kd:84860","폭력","pongnyeok","violence",3,"society","noun"],
  ["kd:69454","우동","udong","udon (thick noodles)",3,"meals","noun"],
  ["kd:27833","지식","jisik","knowledge",3,"thinking","noun"],
  ["kd:61229","사이트","saiteu","website",3,"technology","noun"],
  ["kd:83964","하숙비","hasukbi","boarding fee",3,"shopping","noun"],
  ["kd:16756","상관","sanggwan","relation",3,"general","noun"],
  ["kd:91762","좌석","jwaseok","seat",3,"transport","noun"],
  ["kd:15458","발바닥","balbadak","sole (of the foot)",3,"body","noun"],
  ["kd:65320","스님","seunim","Buddhist monk",3,"society","noun"],
  ["kd:73711","작동","jakdong","operation (of a machine)",3,"general","noun"],
  ["kd:16301","걸치다","geolchida","to drape / to put on",3,"clothes","verb"],
  ["kd:70722","여행지","yeohaengji","travel destination",3,"city|travel","noun"],
  ["kd:66573","여쭈다","yeojjuda","to ask (an elder)",3,"talking","verb"],
  ["kd:49964","들키다","deulkida","to get caught",3,"thinking","verb"],
  ["kd:91093","맘","mam","mind (short for 마음)",3,"thinking","noun"],
  ["kd:87065","환전","hwanjeon","currency exchange",3,"shopping|travel","noun"],
  ["kd:89815","치우다","chiuda","to tidy up (clear)",3,"home","verb"],
  ["kd:64206","속다","sokda","to be fooled",3,"social","verb"],
  ["kd:84034","한턱","hanteok","treat (paying for all)",3,"social","noun"],
  ["kd:62832","담그다","damgeuda","to soak (pickle)",3,"cooking","verb"],
  ["kd:28303","나아가다","naagada","to move forward",3,"everyday-verbs","verb"],
  ["kd:72540","인정","injeong","recognition",3,"thinking","noun"],
  ["kd:28431","내부","naebu","inside / interior",3,"city","noun"],
  ["kd:75379","조언","jo-eon","advice",3,"talking","noun"],
  ["kd:67456","오징어","ojing-eo","squid",3,"cooking|sea","noun"],
  ["kd:25688","경쟁","gyeongjaeng","competition",3,"social","noun"],
  ["kd:70666","여쭙다","yeojjupda","to ask (humble form)",3,"everyday-verbs|talking","verb"],
  ["kd:15669","사정","sajeong","circumstances",3,"general","noun"],
  ["kd:70233","유통","yutong","distribution (goods)",3,"shopping","noun"],
  ["kd:29647","일본어","ilboneo","Japanese (language)",3,"talking","noun"],
  ["kd:74795","전원","jeonwon","everyone (all members)",3,"how-much","noun"],
  ["kd:85144","해내다","haenaeda","to pull off (achieve)",3,"social","verb"],
  ["kd:36248","그늘","geuneul","shade",3,"general","noun"],
  ["kd:26728","위대하다","widaehada","great",3,"thinking","adjective"],
  ["kd:15967","결석","gyeolseok","absence (from school)",3,"school","noun"],
  ["kd:23869","뇌","noe","brain",3,"body","noun"],
  ["kd:86978","헬스클럽","helseukeulleop","fitness center",3,"city","noun"],
  ["kd:37057","귤","gyul","tangerine",3,"fruits","noun"],
  ["kd:45185","까다롭다","kkadaropda","picky / fussy",3,"personality","adjective"],
  ["kd:83726","학생증","haksaengjeung","student ID",3,"school","noun"],
  ["kd:25685","부","bu","department",3,"jobs","noun"],
  ["kd:90896","다음날","da-eumnal","some later day",3,"time","noun"],
  ["kd:35951","근로자","geulloja","worker",3,"shopping","noun"],
  ["kd:44999","설렁탕","seolleongtang","ox bone soup",3,"korean-food","noun"],
  ["kd:62662","강물","gangmul","river water",3,"landscape","noun"],
  ["kd:16010","안정","anjeong","stability (calm)",3,"feelings","noun"],
  ["kd:15318","무궁화","mugunghwa","rose of Sharon",3,"plants","noun"],
  ["kd:71102","예금","yegeum","bank deposit",3,"shopping","noun"],
  ["kd:71958","응급실","eunggeupsil","emergency room",3,"hospital","noun"],
  ["kd:70118","위","wi","(counter) place / rank",3,"time","dependent noun"],
  ["kd:27849","출퇴근","chultoegeun","commute",3,"jobs","noun"],
  ["kd:89698","안방","anbang","master bedroom",3,"home","noun"],
  ["kd:25022","저지르다","jeojireuda","to commit (a mistake)",3,"society","verb"],
  ["kd:73458","입장권","ipjanggwon","admission ticket",3,"travel|hobbies","noun"],
  ["kd:72088","이따","itta","a bit later",3,"time","adverb"],
  ["kd:86442","해결책","haegyeolchaek","solution",3,"social","noun"],
  ["kd:16587","생산","saengsan","production",3,"shopping","noun"],
  ["kd:27872","골프","golpeu","golf",3,"sports","noun"],
  ["kd:18292","과장","gwajang","exaggeration",3,"how-much","noun"],
  ["kd:64127","소화제","sohwaje","digestive medicine",3,"hospital","noun"],
  ["kd:15191","뚱뚱하다","ttungttunghada","fat",3,"appearance","adjective"],
  ["kd:28359","다행","dahaeng","relief (lucky thing)",3,"thinking","noun"],
  ["kd:73940","자기소개","jagisogae","self-introduction",3,"social","noun"],
  ["kd:25973","주장","jujang","claim / assertion",3,"talking","noun"],
  ["kd:38196","기차표","gichapyo","train ticket",3,"transport","noun"],
  ["kd:14497","버티다","beotida","to endure",3,"social","verb"],
  ["kd:61933","상승","sangseung","rise",3,"directions","noun"],
  ["kd:47500","도","do","degree (°)",3,"numbers","dependent noun"],
  ["kd:60198","과목","gwamok","subject (school)",3,"school","noun"],
  ["kd:46165","묻다","mutda","to get stained",3,"general","verb"],
  ["kd:38317","귀여워하다","gwiyeowohada","to adore / to dote on",3,"feelings|everyday-verbs","verb"],
  ["kd:63525","소나무","sonamu","pine tree",3,"plants","noun"],
  ["kd:15175","언론","eollon","the press (media)",3,"talking","noun"],
  ["kd:58396","보물","bomul","treasure",3,"general","noun"],
  ["kd:60411","비닐","binil","plastic (vinyl)",3,"home","noun"],
  ["kd:14109","영혼","yeonghon","soul",3,"arts","noun"],
  ["kd:74197","수입","su-ip","income",3,"shopping","noun"],
  ["kd:61539","사연","sayeon","story (behind sth)",3,"talking","noun"],
  ["kd:15034","드러나다","deureonada","to be revealed",3,"general","verb"],
  ["kd:71475","턱","teok","chin",3,"body","noun"],
  ["kd:35967","교통비","gyotongbi","transportation costs",3,"shopping","noun"],
  ["kd:50965","드레스","deureseu","dress",3,"clothes","noun"],
  ["kd:72052","챔피언","chaempieon","champion",3,"people|sports","noun"],
  ["kd:15205","여기다","yeogida","to regard (as)",3,"thinking","verb"],
  ["kd:78928","짬뽕","jjamppong","spicy noodles",3,"korean-food","noun"],
  ["kd:14318","양","yang","sheep",3,"animals","noun"],
  ["kd:54338","마음속","ma-eumsok","one’s inner heart",3,"thinking","noun"],
  ["kd:37078","그저께","geujeokke","day before yesterday",3,"time","noun"],
  ["kd:23344","안내문","annaemun","notice (written)",3,"talking","noun"],
  ["kd:71362","짙다","jitda","dark (deep)",3,"colors","adjective"],
  ["kd:25945","자","ja","come on / now then",3,"feelings|phrases","interjection"],
  ["kd:82781","태극기","taegeukgi","Korean flag",3,"hobbies","noun"],
  ["kd:63910","손톱","sontop","fingernail",3,"body","noun"],
  ["kd:89774","적극적","jeokgeukjeok","proactive",3,"personality","determiner"],
  ["kd:24101","의지","uiji","willpower",3,"personality","noun"],
  ["kd:82580","탈출","talchul","escape",3,"society","noun"],
  ["kd:82769","탕수육","tangsuyuk","sweet and sour pork",3,"korean-food","noun"],
  ["kd:92537","최대한","choedaehan","as much as possible",3,"how-much","adverb"],
  ["kd:33020","근대","geundae","modern times",3,"time","noun"],
  ["kd:26619","요구","yogu","demand (request)",3,"social","noun"],
  ["kd:14593","어쩐지","eojjeonji","somehow (no wonder)",3,"questions","adverb"],
  ["kd:22146","와이셔츠","waisyeocheu","dress shirt",3,"clothes","noun"],
  ["kd:85586","한옥","hanok","Korean house",3,"home","noun"],
  ["kd:23961","과연","gwayeon","indeed / as expected",3,"thinking","adverb"],
  ["kd:55540","며느리","myeoneuri","daughter-in-law",3,"family","noun"],
  ["kd:24880","이어지다","ieojida","to continue (be linked)",3,"time","verb"],
  ["kd:82024","편리","pyeolli","convenience",3,"feelings","noun"],
  ["kd:14701","갈라지다","gallajida","to crack / to split",3,"directions","verb"],
  ["kd:22045","예매","yemae","booking in advance",3,"hobbies","noun"],
  ["kd:28378","단풍","danpung","autumn leaves",3,"seasons|hobbies","noun"],
  ["kd:78438","질투","jiltu","jealousy",3,"feelings","noun"],
  ["kd:73949","자동판매기","jadongpanmaegi","vending machine",3,"restaurant","noun"],
  ["kd:59528","본능","bonneung","instinct",3,"thinking","noun"],
  ["kd:23999","관점","gwanjeom","point of view",3,"thinking","noun"],
  ["kd:15142","때로","ttaero","sometimes",3,"time","adverb"],
  ["kd:38882","나비","nabi","butterfly",3,"animals","noun"],
  ["kd:15715","문자","munja","character (letter)",3,"talking","noun"],
  ["kd:38855","나뭇가지","namugaji","twig / branch",3,"plants","noun"],
  ["kd:16060","알아내다","aranaeda","to find out",3,"thinking","verb"],
  ["kd:62842","시간","sigan","hour (counter)",3,"numbers","dependent noun"],
  ["kd:14392","도망치다","domangchida","to flee",3,"everyday-verbs","verb"],
  ["kd:21110","분석","bunseok","analysis",3,"thinking","noun"],
  ["kd:85711","형님","hyeongnim","older brother (polite)",3,"family","noun"],
  ["kd:32548","까만색","kkamansaek","black (color, spoken)",3,"colors","noun"],
  ["kd:62474","일반적","ilbanjeok","general",3,"describing","determiner"],
  ["kd:71371","악수","aksu","handshake",3,"social","noun"],
  ["kd:15430","감각","gamgak","sense / sensation",3,"describing","noun"],
  ["kd:57816","무늬","muni","pattern",3,"describing","noun"],
  ["kd:89863","일","il","day / date",3,"numbers|months","noun"],
  ["kd:70091","예절","yejeol","etiquette",3,"social","noun"],
  ["kd:81961","페이지","peiji","page",3,"numbers","noun"],
  ["kd:91205","밀리다","millida","to be pushed",3,"general","verb"],
  ["kd:79259","치다","chida","to sprinkle (add)",3,"cooking","verb"],
  ["kd:82047","편안","pyeonan","comfort",3,"feelings","noun"],
  ["kd:15443","바퀴","bakwi","wheel",3,"numbers","noun"],
  ["kd:15819","바퀴","bakwi","(counter) laps / rounds",3,"numbers","dependent noun"],
  ["kd:48583","돈가스","dongaseu","pork cutlet (tonkatsu)",3,"meals","noun"],
  ["kd:28130","치르다","chireuda","to pay (settle)",3,"shopping","verb"],
  ["kd:84385","풍기다","punggida","to give off (smell)",3,"general","verb"],
  ["kd:73328","잡채","japchae","glass noodle dish",3,"korean-food","noun"],
  ["kd:21155","불구하다","bulguhada","despite",3,"general","verb"],
  ["kd:80136","테니스장","teniseujang","tennis court",3,"city","noun"],
  ["kd:62351","흘러나오다","heulleonaoda","to flow out",3,"describing","verb"],
  ["kd:78295","참고","chamgo","reference",3,"general","noun"],
  ["kd:88047","평가","pyeongga","evaluation",3,"talking","noun"],
  ["kd:59571","복수","boksu","revenge",3,"thinking","noun"],
  ["kd:67240","양치질","yangchijil","brushing teeth",3,"daily-routine","noun"],
  ["kd:24930","처리","cheori","handling (processing)",3,"social","noun"],
  ["kd:24594","임무","immu","mission / duty",3,"jobs","noun"],
  ["kd:56546","받아쓰다","badasseuda","to take dictation",3,"school|everyday-verbs","verb"],
  ["kd:61605","뺨","ppyam","cheek (face)",3,"body","noun"],
  ["kd:60205","분식","bunsik","snack food",3,"korean-food|snacks","noun"],
  ["kd:24445","아끼다","akkida","to save (not waste)",3,"shopping","verb"],
  ["kd:19473","각국","gakguk","each country",3,"city","noun"],
  ["kd:62828","병들다","byeongdeulda","to fall ill",3,"hospital","verb"],
  ["kd:64393","댁","daek","you (to a stranger, sounds cold)",3,"little-words","pronoun"],
  ["kd:20187","거리","geori","street",3,"transport","noun"],
  ["kd:70812","명","myeong","(counter) people",3,"numbers","dependent noun"],
  ["kd:75882","정의","jeong-ui","definition",3,"thinking","noun"],
  ["kd:49874","들리다","deullida","to be lifted (held)",3,"general","verb"],
  ["kd:73067","향수","hyangsu","perfume",3,"feelings","noun"],
  ["kd:61846","삼거리","samgeori","three-way junction",3,"transport","noun"],
  ["kd:14445","뛰어나다","ttwieonada","outstanding",3,"thinking","adjective"],
  ["kd:55619","무사히","musahi","safely",3,"social","adverb"],
  ["kd:73680","일식집","ilsikjip","Japanese restaurant",3,"restaurant","noun"],
  ["kd:28568","노동","nodong","labor",3,"shopping","noun"],
  ["kd:51701","말다","malda","to put (rice) in soup",3,"cooking","verb"],
  ["kd:43877","길거리","gilgeori","street",3,"city","noun"],
  ["kd:58785","벨","bel","bell (doorbell)",3,"home","noun"],
  ["kd:84661","필통","piltong","pencil case",3,"school","noun"],
  ["kd:49225","세월","sewol","time (years)",3,"time","noun"],
  ["kd:73070","현관","hyeongwan","entryway (front door)",3,"home","noun"],
  ["kd:81118","퍼지다","peojida","to spread",3,"hospital","verb"],
  ["kd:71228","저자","jeoja","author",3,"arts","noun"],
  ["kd:67589","옥수수","oksusu","corn",3,"cooking","noun"],
  ["kd:72135","추위","chuwi","the cold",3,"weather","noun"],
  ["kd:70922","윷놀이","yunnori","Korean board game",3,"hobbies","noun"],
  ["kd:30692","교류","gyoryu","exchange (cultural)",3,"social","noun"],
  ["kd:70244","유학","yuhak","studying abroad",3,"school","noun"],
  ["kd:79764","타인","tain","another person",3,"people","noun"],
  ["kd:69623","아가","aga","baby (child’s word)",3,"people","noun"],
  ["kd:71740","많아지다","manajida","to become more",3,"how-much","verb"],
  ["kd:38833","나름","nareum","in one’s own way",3,"personality","dependent noun"],
  ["kd:64187","수년","sunyeon","several years",3,"numbers","noun"],
  ["kd:91699","선선하다","seonseonhada","cool (pleasantly)",3,"weather","adjective"],
  ["kd:64284","셔츠","syeocheu","shirt",3,"clothes","noun"],
  ["kd:14618","마이크","maikeu","microphone",3,"technology","noun"],
  ["kd:58045","뒤지다","dwijida","to lag behind",3,"time","verb"],
  ["kd:72755","일대","ildae","whole area",3,"directions","noun"],
  ["kd:15517","무너지다","muneojida","to collapse",3,"general","verb"],
  ["kd:88043","편히","pyeonhi","comfortably",3,"describing","adverb"],
  ["kd:37237","차라리","charari","rather",3,"little-words","adverb"],
  ["kd:48362","대리","daeri","assistant manager",3,"jobs","noun"],
  ["kd:47599","도시락","dosirak","lunch box",3,"meals|cooking","noun"],
  ["kd:31713","절차","jeolcha","procedure",3,"society","noun"],
  ["kd:14134","영상","yeongsang","video (image)",3,"technology","noun"],
  ["kd:58725","보람","boram","sense of reward",3,"feelings","noun"],
  ["kd:31723","접근","jeopgeun","approach / access",3,"social","noun"],
  ["kd:71318","팬티","paenti","underpants",3,"clothes","noun"],
  ["kd:85573","한식집","hansikjip","Korean restaurant",3,"restaurant","noun"],
  ["kd:15644","빠져나가다","ppajeonagada","to get out",3,"everyday-verbs","verb"],
  ["kd:71345","포도주","podoju","wine",3,"drinks","noun"],
  ["kd:86433","적자","jeokja","deficit",3,"shopping","noun"],
  ["kd:36592","꾸준히","kkujunhi","steadily",3,"personality","adverb"],
  ["kd:14006","담당","damdang","charge (duty)",3,"jobs","noun"],
  ["kd:40118","노려보다","noryeoboda","to glare at",3,"everyday-verbs","verb"],
  ["kd:51528","마냥","manyang","endlessly",3,"time","adverb"],
  ["kd:15853","거치다","geochida","to go by way of",3,"transport","verb"],
  ["kd:25142","일식","ilsik","Japanese food",3,"meals","noun"],
  ["kd:30620","경제적","gyeongjejeok","economic / economical",3,"shopping","determiner"],
  ["kd:14871","갈비탕","galbitang","rib soup",3,"korean-food","noun"],
  ["kd:85571","한식","hansik","Korean food",3,"korean-food","noun"],
  ["kd:45159","깊이","gipi","depth",3,"describing","noun"],
  ["kd:14151","예습","yeseup","preview (study ahead)",3,"school","noun"],
  ["kd:25377","초기","chogi","initial period",3,"time","noun"],
  ["kd:44157","달콤하다","dalkomhada","sweet",3,"cooking","adjective"],
  ["kd:32556","깜빡","kkamppak","forgetfully / in a blink",3,"thinking","adverb"],
  ["kd:58792","벨트","belteu","belt",3,"clothes","noun"],
  ["kd:26708","움직임","umjigim","movement",3,"daily-life","noun"],
  ["kd:89180","네","ne","you / your (informal)",3,"little-words","pronoun"],
  ["kd:71928","이메일","imeil","email",3,"technology","noun"],
  ["kd:27846","출입국","churipguk","entry and departure",3,"city","noun"],
  ["kd:13965","시선","siseon","gaze",3,"body","noun"],
  ["kd:72121","체중","chejung","body weight",3,"hospital","noun"],
  ["kd:59248","보석","boseok","jewel",3,"landscape","noun"],
  ["kd:14747","아예","aye","from the start / at all",3,"how-much","adverb"],
  ["kd:70100","예측","yecheuk","prediction",3,"thinking","noun"],
  ["kd:62353","올려놓다","ollyeonota","to put on (top of)",3,"everyday-verbs","verb"],
  ["kd:88102","후보","hubo","candidate",3,"society","noun"],
  ["kd:62881","양","yang","amount (quantity)",3,"how-much","noun"],
  ["kd:89515","오래되다","oraedoeda","old (long-standing)",3,"time","adjective"],
  ["kd:37053","짜다","jjada","to weave (put together)",3,"daily-routine|everyday-verbs","verb"],
  ["kd:15941","망치다","mangchida","to ruin",3,"everyday-verbs","verb"],
  ["kd:77467","접어들다","jeobeodeulda","to enter (a period)",3,"general","verb"],
  ["kd:24978","재판","jaepan","trial (court)",3,"society","noun"],
  ["kd:62357","오가다","ogada","to come and go",3,"daily-routine|everyday-verbs","verb"],
  ["kd:81615","투자","tuja","investment",3,"shopping","noun"],
  ["kd:84807","항공권","hanggonggwon","plane ticket",3,"transport|travel","noun"],
  ["kd:66265","더하다","deohada","to add",3,"how-much","verb"],
  ["kd:37238","차량","charyang","vehicle",3,"transport","noun"],
  ["kd:25387","초등학생","chodeunghaksaeng","elementary student",3,"school","noun"],
  ["kd:48221","되도록","doedorok","if possible",3,"how-much","adverb"],
  ["kd:71052","육지","yukji","land (not sea)",3,"landscape","noun"],
  ["kd:15722","묻다","mutda","to bury",3,"everyday-verbs","verb"],
  ["kd:78895","쫓아내다","jjochanaeda","to kick out",3,"everyday-verbs","verb"],
  ["kd:64364","개구리","gaeguri","frog",3,"animals","noun"],
  ["kd:25053","적절하다","jeokjeolhada","appropriate (fitting)",3,"how-much","adjective"],
  ["kd:56395","물속","mulsok","underwater",3,"landscape","noun"],
  ["kd:15707","마약","mayak","illegal drugs",3,"general","noun"],
  ["kd:14582","삼계탕","samgyetang","ginseng chicken soup",3,"korean-food","noun"],
  ["kd:25706","부대","budae","military unit",3,"society","noun"],
  ["kd:54161","뚜껑","ttukkeong","lid",3,"cooking","noun"],
  ["kd:15888","건설","geonseol","construction",3,"home","noun"],
  ["kd:26727","위기","wigi","crisis",3,"shopping","noun"],
  ["kd:14879","안기다","angida","to be hugged",3,"everyday-verbs","verb"],
  ["kd:14884","안기다","angida","to put in someone’s arms",3,"hospital","verb"],
  ["kd:24799","장난","jangnan","prank / joke",3,"daily-life","noun"],
  ["kd:48559","동양","dong-yang","Orient (the East)",3,"city","noun"],
  ["kd:40591","다지다","dajida","to mince",3,"cooking","verb"],
  ["kd:67446","연구자","yeonguja","researcher (scholar)",3,"school","noun"],
  ["kd:61642","사용자","sayongja","user",3,"people","noun"],
  ["kd:89249","흔적","heunjeok","trace",3,"general","noun"],
  ["kd:25360","공식","gongsik","official / formula",3,"social","noun"],
  ["kd:85536","협조","hyeopjo","cooperation (help)",3,"social","noun"],
  ["kd:58673","보급","bogeup","spread (popularization)",3,"social","noun"],
  ["kd:26629","용기","yonggi","courage",3,"personality","noun"],
  ["kd:73065","앞뒤","apdwi","front and back",3,"directions","noun"],
  ["kd:25696","부담","budam","burden",3,"thinking","noun"],
  ["kd:30458","겹치다","gyeopchida","to overlap",3,"how-much","verb"],
  ["kd:15621","수단","sudan","means / method",3,"thinking","noun"],
  ["kd:38858","나뭇잎","namunnip","leaf",3,"plants","noun"],
  ["kd:28144","칼국수","kalguksu","knife noodles",3,"korean-food","noun"],
  ["kd:72421","유난히","yunanhi","unusually",3,"personality","adverb"],
  ["kd:85550","피해자","pihaeja","victim",3,"people","noun"],
  ["kd:30382","결합","gyeolhap","combination",3,"how-much","noun"],
  ["kd:37198","쫓다","jjotda","to chase",3,"everyday-verbs","verb"],
  ["kd:15134","때때로","ttaettaero","from time to time",3,"time","adverb"],
  ["kd:25282","공포","gongpo","fear / terror",3,"feelings","noun"],
  ["kd:72401","플라스틱","peullaseutik","plastic",3,"home","noun"],
  ["kd:84093","한계","hangye","limit",3,"how-much","noun"],
  ["kd:41688","님","nim","Mr./Ms. (honorific)",3,"people","dependent noun"],
  ["kd:16218","상당히","sangdanghi","quite",3,"how-much","adverb"],
  ["kd:54166","뚫리다","ttullida","to be pierced (opened)",3,"general","verb"],
  ["kd:27791","지도자","jidoja","leader",3,"society","noun"],
  ["kd:14324","양식","yangsik","Western food",3,"meals","noun"],
  ["kd:62802","삶다","samda","to boil",3,"home","verb"],
  ["kd:75671","정원","jeong-won","capacity (quota)",3,"home","noun"],
  ["kd:71061","비교적","bigyojeok","relatively",3,"how-much","adverb"],
  ["kd:38210","꼽다","kkopda","to count / to name",3,"thinking","verb"],
  ["kd:59497","나빠지다","nappajida","to get worse",3,"feelings","verb"],
  ["kd:56627","미인","miin","beautiful woman",3,"people","noun"],
  ["kd:73135","양념","yangnyeom","seasoning",3,"cooking","noun"],
  ["kd:37055","규정","gyujeong","regulation",3,"society","noun"],
  ["kd:58316","버섯","beoseot","mushroom",3,"vegetables","noun"],
  ["kd:47105","도무지","domuji","(not) at all",3,"how-much","adverb"],
  ["kd:14268","애쓰다","aesseuda","to try hard",3,"personality","verb"],
  ["kd:74355","생생하다","saengsaenghada","vivid",3,"describing","adjective"],
  ["kd:28999","진지하다","jinjihada","serious",3,"personality","adjective"],
  ["kd:24068","의도","uido","intention",3,"social","noun"],
  ["kd:73226","혹은","hogeun","or",3,"little-words","adverb"],
  ["kd:16737","살아남다","saranamda","to survive",3,"everyday-verbs","verb"],
  ["kd:57803","무관하다","mugwanhada","unrelated",3,"personality","adjective"],
  ["kd:15966","결론","gyeollon","conclusion",3,"school","noun"],
  ["kd:14354","대책","daechaek","countermeasure",3,"social","noun"],
  ["kd:64410","선정","seonjeong","selection",3,"social","noun"],
  ["kd:50356","땅콩","ttangkong","peanut",3,"cooking","noun"],
  ["kd:73230","화분","hwabun","flowerpot",3,"home","noun"],
  ["kd:28426","내버리다","naebeorida","to throw away",3,"general","verb"],
  ["kd:40704","녹음","nogeum","audio recording",3,"talking","noun"],
  ["kd:15404","갇히다","gachida","to be locked up",3,"society","verb"],
  ["kd:49236","소매","somae","sleeve",3,"clothes","noun"],
  ["kd:65310","시집","sijip","husband’s family",3,"family","noun"],
  ["kd:26324","부정","bujeong","fraud / corruption",3,"social","noun"],
  ["kd:28318","논리","nolli","logic",3,"school","noun"],
  ["kd:14502","법칙","beopchik","rule / law",3,"society","noun"],
  ["kd:47399","더위","deowi","heat",3,"weather","noun"],
  ["kd:66426","쑤시다","ssusida","to ache (throb)",3,"hospital","verb"],
  ["kd:15957","시각","sigak","viewpoint",3,"describing","noun"],
  ["kd:60824","비타민","bitamin","vitamin",3,"hospital","noun"],
  ["kd:64638","스케줄","seukejul","schedule",3,"jobs","noun"],
  ["kd:14763","아이디어","aidieo","idea",3,"thinking","noun"],
  ["kd:92538","최소한","choesohan","at least",3,"how-much","adverb"],
  ["kd:71312","패션","paesyeon","fashion",3,"clothes","noun"],
  ["kd:25013","인도","indo","sidewalk",3,"transport","noun"],
  ["kd:54717","몽땅","mongttang","entirely",3,"how-much","adverb"],
  ["kd:53981","마사지","masaji","massage",3,"hobbies","noun"],
  ["kd:23423","고래","gorae","whale",3,"animals|sea","noun"],
  ["kd:25459","공개","gonggae","disclosure / opening",3,"daily-life","noun"],
  ["kd:41912","단점","danjeom","weakness",3,"thinking","noun"],
  ["kd:32521","기울이다","giurida","to tilt / to devote",3,"everyday-verbs","verb"],
  ["kd:71540","진출","jinchul","advance (into a field)",3,"social","noun"],
  ["kd:50946","드라이브","deuraibeu","drive (for fun)",3,"transport","noun"],
  ["kd:26765","위협","wihyeop","threat",3,"talking","noun"],
  ["kd:67687","영리하다","yeongnihada","clever",3,"thinking","adjective"],
  ["kd:69153","외치다","oechida","to shout",3,"talking","verb"],
  ["kd:27787","지도","jido","guidance / coaching",3,"hobbies","noun"],
  ["kd:72386","일정","iljeong","fixed / regular",3,"how-much","noun"],
  ["kd:24062","교장","gyojang","principal",3,"jobs","noun"],
  ["kd:57660","밤중","bamjung","middle of the night",3,"time","noun"],
  ["kd:77819","지하실","jihasil","basement",3,"home","noun"],
  ["kd:49221","세대","sedae","generation",3,"time","noun"],
  ["kd:49245","소용없다","soyong-eopda","useless",3,"general","adjective"],
  ["kd:28997","진심","jinsim","sincerity",3,"feelings","noun"],
  ["kd:46964","대표적","daepyojeok","typical",3,"time","determiner"],
  ["kd:14089","영역","yeong-yeok","territory",3,"directions","noun"],
  ["kd:71810","창밖","changbak","outside the window",3,"directions","noun"],
  ["kd:39545","껴안다","kkyeoanda","to hug",3,"everyday-verbs","verb"],
  ["kd:72166","커튼","keoteun","curtain",3,"home","noun"],
  ["kd:24571","일종","iljong","a kind of",3,"general","noun"],
  ["kd:14261","대가","daega","price (cost)",3,"general","noun"],
  ["kd:26761","위층","wicheung","upstairs",3,"directions","noun"],
  ["kd:15976","맺다","maetda","to form (tie)",3,"general","verb"],
  ["kd:44199","담요","damnyo","blanket",3,"home","noun"],
  ["kd:15631","비우다","biuda","to empty",3,"everyday-verbs","verb"],
  ["kd:63295","설정","seoljeong","setting (setup)",3,"general","noun"],
  ["kd:15980","머물다","meomulda","to stay",3,"home","verb"],
  ["kd:91787","수리","suri","repair",3,"home","noun"],
  ["kd:49068","성장","seongjang","growth",3,"daily-life","noun"],
  ["kd:62015","사고방식","sagobangsik","way of thinking",3,"thinking","noun"],
  ["kd:68235","오토바이","otobai","motorcycle",3,"transport","noun"],
  ["kd:25159","일부러","ilbureo","on purpose",3,"personality","adverb"],
  ["kd:49941","막내","mangnae","youngest child",3,"family","noun"],
  ["kd:77165","중","jung","Buddhist monk",3,"society","noun"],
  ["kd:14468","띄다","ttida","to catch the eye",3,"describing","verb"],
  ["kd:31806","제작","jejak","production",3,"social","noun"],
  ["kd:60816","빚다","bitda","to shape (make)",3,"daily-routine|everyday-verbs","verb"],
  ["kd:67867","욕실","yoksil","bathroom",3,"home","noun"],
  ["kd:15844","반면","banmyeon","on the other hand",3,"little-words","noun"],
  ["kd:70732","역사가","yeoksaga","historian",3,"jobs","noun"],
  ["kd:34823","구매","gumae","purchase",3,"shopping","noun"],
  ["kd:62046","사기","sagi","fraud",3,"society","noun"],
  ["kd:71080","유혹","yuhok","temptation",3,"social","noun"],
  ["kd:32566","깨어나다","kkaeeonada","to wake up / to come to",3,"thinking","verb"],
  ["kd:16492","쓰러지다","sseureojida","to collapse",3,"hospital","verb"],
  ["kd:84551","한","han","limit (end)",3,"how-much","noun"],
  ["kd:50930","드나들다","deunadeulda","to go in and out",3,"daily-routine|everyday-verbs","verb"],
  ["kd:41676","눕히다","nupida","to lay down",3,"everyday-verbs","verb"],
  ["kd:85119","행운","haeng-un","good luck",3,"social","noun"],
  ["kd:25715","경고","gyeonggo","warning",3,"talking","noun"],
  ["kd:64700","수천","sucheon","thousands",3,"numbers","numeral"],
  ["kd:37163","근거","geungeo","basis / grounds",3,"general","noun"],
  ["kd:90013","토","to","Sat. (Saturday)",3,"time","noun"],
  ["kd:24793","자원","jawon","resources",3,"landscape","noun"],
  ["kd:56049","대비","daebi","contrast (comparison)",3,"general","noun"],
  ["kd:44200","담임","damim","homeroom teacher",3,"jobs","noun"],
  ["kd:27822","지시","jisi","instruction (order)",3,"social","noun"],
  ["kd:24814","작용","jagyong","effect / action",3,"general","noun"],
  ["kd:71818","은혜","eunhye","kindness / favor",3,"social","noun"],
  ["kd:36525","금년","geumnyeon","this year",3,"time","noun"],
  ["kd:24512","구성","guseong","composition / structure",3,"social","noun"],
  ["kd:63278","늦추다","neutchuda","to delay",3,"time","verb"],
  ["kd:14095","영웅","yeong-ung","hero",3,"people","noun"],
  ["kd:89253","흔하다","heunhada","common",3,"how-much","adjective"],
  ["kd:63948","소설가","soseolga","novelist",3,"arts","noun"],
  ["kd:85907","형식","hyeongsik","format (form)",3,"describing","noun"],
  ["kd:65002","숙소","sukso","accommodations",3,"city|travel","noun"],
  ["kd:16206","상관없다","sanggwaneopda","it doesn’t matter",3,"personality","adjective"],
  ["kd:70875","정답","jeongdap","correct answer",3,"school","noun"],
  ["kd:60065","볼일","bollil","errand",3,"social","noun"],
  ["kd:14128","예","ye","old days (long ago)",3,"time","noun"],
  ["kd:65014","수수께끼","susukkekki","riddle",3,"school","noun"],
  ["kd:64372","내려다보다","naeryeodaboda","to look down (at)",3,"everyday-verbs","verb"],
  ["kd:16746","살피다","salpida","to watch carefully",3,"everyday-verbs","verb"],
  ["kd:79090","치다","chida","to draw (a line)",3,"school","verb"],
  ["kd:62013","대립","daerip","confrontation",3,"social","noun"],
  ["kd:56120","물음","mureum","question",3,"talking","noun"],
  ["kd:16289","건드리다","geondeurida","to touch / to poke",3,"everyday-verbs","verb"],
  ["kd:67622","엮다","yeokda","to weave",3,"everyday-verbs","verb"],
  ["kd:14275","대기","daegi","atmosphere (air)",3,"weather","noun"],
  ["kd:56676","및","mit","and / as well as",3,"little-words","adverb"],
  ["kd:16230","앞서","apseo","earlier",3,"time","adverb"],
  ["kd:66397","쐬다","ssoeda","to get (fresh air)",3,"daily-routine|everyday-verbs","verb"],
  ["kd:25311","공주","gongju","princess",3,"jobs","noun"],
  ["kd:71208","장남","jangnam","eldest son",3,"family","noun"],
  ["kd:26792","분노","bunno","rage",3,"feelings","noun"],
  ["kd:15934","검사","geomsa","prosecutor",3,"society","noun"],
  ["kd:63209","설","seol","Seollal (Lunar New Year)",3,"months|social","noun"],
  ["kd:14459","법원","beobwon","court of law",3,"city","noun"],
  ["kd:24489","아래층","araecheung","downstairs",3,"directions","noun"],
  ["kd:15642","빛나다","binnada","to shine",3,"describing","verb"],
  ["kd:91689","화면","hwamyeon","screen",3,"technology","noun"],
  ["kd:77876","잔소리","jansori","nagging",3,"talking","noun"],
  ["kd:22142","올바르다","olbareuda","upright (proper)",3,"personality","adjective"],
  ["kd:43875","길가","gilga","roadside",3,"city","noun"],
  ["kd:38583","국어","gugeo","Korean (school subject)",3,"school","noun"],
  ["kd:59344","봉지","bongji","bag (plastic / paper)",3,"numbers","noun"],
  ["kd:25581","곡","gok","song / tune",3,"numbers|music","noun"],
  ["kd:22165","외부","oebu","outside (exterior)",3,"directions","noun"],
  ["kd:65045","심부름","simbureum","errand",3,"home","noun"],
  ["kd:14920","되찾다","doechatda","to regain",3,"thinking","verb"],
  ["kd:92526","돌려보내다","dollyeobonaeda","to send back",3,"time","verb"],
  ["kd:25958","주어지다","jueojida","to be given",3,"social","verb"],
  ["kd:63367","새우","sae-u","shrimp",3,"cooking|sea","noun"],
  ["kd:49309","통증","tongjeung","pain (ache)",3,"hospital","noun"],
  ["kd:36254","그대","geudae","you (poetic)",3,"little-words","pronoun"],
  ["kd:64512","국물","gungmul","broth / soup",3,"korean-food","noun"],
  ["kd:15946","승리","seungni","victory",3,"social","noun"],
  ["kd:37834","남매","nammae","brother and sister",3,"family","noun"],
  ["kd:59560","복사","boksa","copy (copying)",3,"jobs","noun"],
  ["kd:15310","가능","ganeung","possibility",3,"thinking","noun"],
  ["kd:20068","고무","gomu","rubber",3,"landscape","noun"],
  ["kd:68798","자라나다","jaranada","to grow up",3,"hospital","verb"],
  ["kd:84275","하느님","haneunim","God",3,"society","noun"],
  ["kd:71965","응답","eungdap","response",3,"talking","noun"],
  ["kd:67837","온갖","ongat","all kinds of",3,"how-much","determiner"],
  ["kd:61303","사적","sajeok","personal / private",3,"social","determiner"],
  ["kd:26319","부위","buwi","area (of the body)",3,"hospital","noun"],
  ["kd:28581","농민","nongmin","farmer",3,"shopping","noun"],
  ["kd:63884","손잡이","sonjabi","handle",3,"home","noun"],
  ["kd:78197","쫓아가다","jjochagada","to go after",3,"everyday-verbs","verb"],
  ["kd:67462","연못","yeonmot","pond",3,"landscape","noun"],
  ["kd:55631","무서워하다","museowohada","to be scared (of)",3,"feelings","verb"],
  ["kd:63769","소변","sobyeon","urine",3,"hospital","noun"],
  ["kd:23975","관계자","gwangyeja","person concerned",3,"people","noun"],
  ["kd:15597","속이다","sogida","to deceive",3,"social","verb"],
  ["kd:63349","새삼","saesam","anew (afresh)",3,"thinking","adverb"],
  ["kd:16223","갈등","galdeung","conflict",3,"feelings","noun"],
  ["kd:58815","배려","baeryeo","consideration",3,"social","noun"],
  ["kd:14454","범위","beomwi","scope / range",3,"city","noun"],
  ["kd:14793","돌아다니다","doradanida","to wander around",3,"everyday-verbs","verb"],
  ["kd:73267","풀","pul","glue (paste)",3,"school","noun"],
  ["kd:93451","불어","bureo","French (language)",3,"talking","noun"],
  ["kd:49248","소유","soyu","ownership",3,"shopping","noun"],
  ["kd:58288","배터리","baeteori","battery",3,"technology","noun"],
  ["kd:15990","감추다","gamchuda","to hide",3,"everyday-verbs","verb"],
  ["kd:29010","진행","jinhaeng","progress",3,"social","noun"],
  ["kd:65106","승용차","seung-yongcha","passenger car",3,"transport","noun"],
  ["kd:86842","험하다","heomhada","rough (rugged)",3,"describing","adjective"],
  ["kd:71354","아이고","aigo","oh my",3,"feelings|phrases","interjection"],
  ["kd:15820","바탕","batang","basis",3,"general","noun"],
  ["kd:36856","국회","gukhoe","National Assembly",3,"city","noun"],
  ["kd:59937","갈다","galda","to change / to replace",3,"everyday-verbs","verb"],
  ["kd:14626","말다","malda","to roll (up)",3,"everyday-verbs","verb"],
  ["kd:63591","성립","seongnip","establishment (coming about)",3,"social","noun"],
  ["kd:28108","뚫다","ttulta","to pierce",3,"daily-routine|everyday-verbs","verb"],
  ["kd:13960","시도","sido","attempt",3,"daily-life","noun"],
  ["kd:61058","비결","bigyeol","secret (to success)",3,"social","noun"],
  ["kd:90061","야외","yaoe","outdoors",3,"directions","noun"],
  ["kd:52537","렌즈","renjeu","lens",3,"hobbies","noun"],
  ["kd:64545","들려주다","deullyeojuda","to let someone hear",3,"describing","verb"],
  ["kd:15738","비행","bihaeng","flight",3,"transport","noun"],
  ["kd:25384","공급","gonggeup","supply",3,"shopping","noun"],
  ["kd:72467","합격","hapgyeok","passing (an exam)",3,"school","noun"],
  ["kd:15816","바치다","bachida","to offer (devote)",3,"everyday-verbs","verb"],
  ["kd:14738","덕","deok","virtue",3,"social","noun"],
  ["kd:47385","더럽히다","deoreopida","to make dirty",3,"describing","verb"],
  ["kd:15199","엎드리다","eopdeurida","to lie face down",3,"everyday-verbs","verb"],
  ["kd:16551","거칠다","geochilda","rough",3,"personality|describing","adjective"],
  ["kd:61646","사위","sawi","son-in-law",3,"family","noun"],
  ["kd:16159","압력","amnyeok","pressure",3,"school","noun"],
  ["kd:48104","동창","dongchang","schoolmate",3,"people","noun"],
  ["kd:13987","식량","singnyang","food supply",3,"cooking","noun"],
  ["kd:84939","핵심","haeksim","core (key point)",3,"general","noun"],
  ["kd:76215","존경","jongyeong","respect (admiration)",3,"social","noun"],
  ["kd:64037","세계적","segyejeok","global",3,"society","determiner"],
  ["kd:81219","코트","koteu","coat",3,"clothes","noun"],
  ["kd:24066","의무","uimu","duty / obligation",3,"society","noun"],
  ["kd:70467","유리창","yurichang","windowpane",3,"home","noun"],
  ["kd:65400","수백","subaek","hundreds",3,"numbers","numeral"],
  ["kd:86927","회복","hoebok","recovery",3,"hospital","noun"],
  ["kd:65952","실종","siljong","disappearance",3,"society","noun"],
  ["kd:38216","꽂히다","kkochida","to be stuck in",3,"thinking","verb"],
  ["kd:51545","마땅히","mattanghi","rightly",3,"how-much","adverb"],
  ["kd:64548","수다","suda","chatter",3,"talking","noun"],
  ["kd:15887","밤새다","bamsaeda","to stay up (all night)",3,"daily-routine|everyday-verbs","verb"],
  ["kd:90413","대기","daegi","waiting (standby)",3,"time","noun"],
  ["kd:24770","자녀","janyeo","children (offspring)",3,"family","noun"],
  ["kd:91246","신입","sinip","newcomer",3,"jobs","noun"],
  ["kd:16128","명예","myeong-ye","honor",3,"social","noun"],
  ["kd:31797","제안","jean","suggestion / proposal",3,"social","noun"],
  ["kd:70988","여관","yeogwan","inn",3,"city|travel","noun"],
  ["kd:52122","또다시","ttodasi","over again",3,"time","adverb"],
  ["kd:70763","우물","umul","well (for water)",3,"arts","noun"],
  ["kd:55887","목적지","mokjeokji","destination",3,"city","noun"],
  ["kd:18809","고유","goyu","uniqueness / inherent",3,"arts","noun"],
  ["kd:84877","한때","hanttae","once (at one time)",3,"time","noun"],
  ["kd:25448","걸레","geolle","rag / mop cloth",3,"home","noun"],
  ["kd:14145","예산","yesan","budget",3,"shopping","noun"],
  ["kd:78457","실례","sillye","real example",3,"general","noun"],
  ["kd:87348","확산","hwaksan","spread",3,"hospital","noun"],
  ["kd:72182","탤런트","taelleonteu","TV actor",3,"arts","noun"],
  ["kd:15213","여인","yeoin","woman (literary)",3,"people","noun"],
  ["kd:26230","계산기","gyesangi","calculator",3,"shopping","noun"],
  ["kd:58655","보상","bosang","compensation",3,"society","noun"],
  ["kd:52276","레몬","remon","lemon",3,"fruits","noun"],
  ["kd:37056","균형","gyunhyeong","balance",3,"describing","noun"],
  ["kd:65324","식용유","sigyongnyu","cooking oil",3,"cooking","noun"],
  ["kd:88169","평균","pyeonggyun","average",3,"how-much","noun"],
  ["kd:83988","하하","haha","ha-ha",3,"describing","adverb"],
  ["kd:24909","재능","jaeneung","talent",3,"thinking","noun"],
  ["kd:32577","꼬리","kkori","tail",3,"animals","noun"],
  ["kd:25229","검색","geomsaek","search",3,"technology","noun"],
  ["kd:24075","의문","uimun","question / doubt",3,"thinking","noun"],
  ["kd:67853","외교관","oegyogwan","diplomat",3,"society","noun"],
  ["kd:85862","감상","gamsang","appreciation (of art)",3,"arts","noun"],
  ["kd:28297","꼭","kkok","tightly",3,"how-much","adverb"],
  ["kd:62253","가로","garo","width",3,"directions","noun"],
  ["kd:36859","군사","gunsa","military (affairs)",3,"society","noun"],
  ["kd:15823","박다","bakda","to hammer in",3,"everyday-verbs","verb"],
  ["kd:70886","정신적","jeongsinjeok","mental",3,"describing","determiner"],
  ["kd:14365","대형","daehyeong","large size",3,"describing","noun"],
  ["kd:62860","설립","seollip","establishment",3,"social","noun"],
  ["kd:15760","미루다","miruda","to put off",3,"time","verb"],
  ["kd:44138","달빛","dalbit","moonlight",3,"landscape","noun"],
  ["kd:28163","코트","koteu","court (sports)",3,"city","noun"],
  ["kd:15970","매달리다","maedallida","to cling (hang on)",3,"everyday-verbs","verb"],
  ["kd:66530","악취","akchwi","bad smell",3,"describing","noun"],
  ["kd:90954","마디","madi","joint (node)",3,"numbers","noun"],
  ["kd:48551","동아리","dong-ari","club (student)",3,"people","noun"],
  ["kd:15040","드물다","deumulda","rare",3,"how-much","adjective"],
  ["kd:78199","쫓아오다","jjochaoda","to come after",3,"everyday-verbs","verb"],
  ["kd:25646","경향","gyeonghyang","tendency",3,"describing","noun"],
  ["kd:90816","냉정하다","naengjeonghada","cold / cool-headed",3,"personality","adjective"],
  ["kd:69410","용품","yongpum","supplies (goods)",3,"hobbies","noun"],
  ["kd:28326","놔두다","nwaduda","to leave (as is)",3,"everyday-verbs","verb"],
  ["kd:75480","조작","jojak","fabrication (faking)",3,"society","noun"],
  ["kd:78725","처방","cheobang","prescription",3,"hospital","noun"],
  ["kd:70786","일상생활","ilsangsaenghwal","everyday life",3,"daily-routine","noun"],
  ["kd:55481","모","mo","a certain / so-and-so",3,"little-words","pronoun"],
  ["kd:86869","화해","hwahae","reconciliation",3,"social","noun"],
  ["kd:14766","악몽","angmong","nightmare",3,"thinking","noun"],
  ["kd:88332","호흡","hoheup","breathing",3,"daily-life","noun"],
  ["kd:79091","출현","chulhyeon","emergence",3,"social","noun"],
  ["kd:15735","물러나다","mulleonada","to step back",3,"everyday-verbs","verb"],
  ["kd:67860","왼발","oenbal","left foot",3,"body","noun"],
  ["kd:15894","방안","bang-an","plan / measure",3,"general","noun"],
  ["kd:81701","체면","chemyeon","face (dignity)",3,"social","noun"],
  ["kd:15125","업체","eopche","company (business)",3,"city","noun"],
  ["kd:67203","언급","eongeup","mention",3,"talking","noun"],
  ["kd:16108","살아오다","saraoda","to have lived",3,"everyday-verbs","verb"],
  ["kd:24885","창","chang","window",3,"home","noun"],
  ["kd:69547","아동","adong","child",3,"people","noun"],
  ["kd:15326","무리","muri","overexertion",3,"social","noun"],
  ["kd:76013","존중","jonjung","respect (for opinions)",3,"social","noun"],
  ["kd:26316","부상","busang","injury",3,"hospital","noun"],
  ["kd:14400","독특하다","dokteukada","unique",3,"personality","adjective"],
  ["kd:58524","베개","begae","pillow",3,"home","noun"],
  ["kd:70753","이튿날","iteunnal","next day",3,"time","noun"],
  ["kd:70458","유리","yuri","advantage",3,"social","noun"],
  ["kd:25710","경기","gyeonggi","economy / business",3,"shopping","noun"],
  ["kd:23365","고등","godeung","high-level / advanced",3,"describing","noun"],
  ["kd:14928","두르다","dureuda","to wrap around",3,"clothes","verb"],
  ["kd:83007","특성","teukseong","trait",3,"thinking","noun"],
  ["kd:88184","평등","pyeongdeung","equality",3,"people","noun"],
  ["kd:16308","나아지다","naajida","to get better",3,"hospital","verb"],
  ["kd:21874","오염","oyeom","pollution",3,"landscape","noun"],
  ["kd:14078","신화","sinhwa","myth",3,"arts","noun"],
  ["kd:46830","대처","daecheo","coping (handling)",3,"society","noun"],
  ["kd:25661","비극","bigeuk","tragedy",3,"social","noun"],
  ["kd:70837","전체적","jeonchejeok","overall",3,"describing","determiner"],
  ["kd:87885","흐름","heureum","flow",3,"describing","noun"],
  ["kd:14517","보안","boan","security",3,"society","noun"],
  ["kd:65339","신문사","sinmunsa","newspaper company",3,"jobs","noun"],
  ["kd:14953","두려움","duryeoum","fear",3,"feelings","noun"],
  ["kd:15860","사례","sarye","case (example)",3,"general","noun"],
  ["kd:60995","비유","biyu","metaphor",3,"talking","noun"],
  ["kd:15646","빨다","ppalda","to suck",3,"everyday-verbs","verb"],
  ["kd:44500","대기업","daegieop","large corporation",3,"shopping","noun"],
  ["kd:13979","시점","sijeom","point in time",3,"time","noun"],
  ["kd:15833","박히다","bakida","to be stuck in",3,"general","verb"],
  ["kd:69532","이웃집","iutjip","house next door",3,"home","noun"],
  ["kd:77450","접속","jeopsok","connection (online)",3,"technology","noun"],
  ["kd:14450","벌","beol","punishment",3,"society","noun"],
  ["kd:48126","도자기","dojagi","pottery",3,"arts","noun"],
  ["kd:54983","멋대로","meotdaero","as one likes (selfishly)",3,"personality","adverb"],
  ["kd:24858","잠기다","jamgida","to be submerged",3,"general","verb"],
  ["kd:47557","대중문화","daejungmunhwa","pop culture",3,"arts","noun"],
  ["kd:87728","풍선","pungseon","balloon",3,"hobbies","noun"],
  ["kd:24555","붙잡다","butjapda","to grab",3,"everyday-verbs","verb"],
  ["kd:14085","실리다","sillida","to be loaded",3,"transport","verb"],
  ["kd:25956","주식","jusik","stock / share",3,"shopping","noun"],
  ["kd:70842","전통적","jeontongjeok","traditional",3,"arts","determiner"],
  ["kd:83747","품","pum","arms (embrace)",3,"body","noun"],
  ["kd:64624","수용","suyong","acceptance",3,"thinking","noun"],
  ["kd:72475","햇볕","haebyeot","sunshine (warmth)",3,"weather","noun"],
  ["kd:25673","본인","bonin","person in question",3,"little-words","noun"],
  ["kd:15688","비롯하다","birotada","to begin with (include)",3,"general","verb"],
  ["kd:27141","고정","gojeong","fixing (in place)",3,"describing","noun"],
  ["kd:25024","인상","insang","raise (price increase)",3,"shopping","noun"],
  ["kd:72172","콩나물","kongnamul","bean sprouts",3,"cooking","noun"],
  ["kd:25965","주의","juui","caution / attention",3,"thinking","noun"],
  ["kd:41131","내쫓다","naejjotda","to kick out",3,"social","verb"],
  ["kd:14104","실은","sireun","actually (truth is)",3,"thinking","adverb"],
  ["kd:74375","재킷","jaekit","jacket",3,"clothes","noun"],
  ["kd:36848","남","nam","male",3,"people","noun"],
  ["kd:72737","일부분","ilbubun","part (of the whole)",3,"how-much","noun"],
  ["kd:15882","밝혀지다","balkyeojida","to be revealed",3,"thinking","verb"],
  ["kd:62374","뛰어다니다","ttwieodanida","to run around",3,"everyday-verbs","verb"],
  ["kd:14064","신분","sinbun","social status",3,"jobs","noun"],
  ["kd:28146","칸","kan","compartment",3,"transport","noun"],
  ["kd:23296","다소","daso","somewhat",3,"how-much","adverb"],
  ["kd:55470","명함","myeongham","business card",3,"jobs","noun"],
  ["kd:32526","기적","gijeok","miracle",3,"social","noun"],
  ["kd:61196","사무","samu","office work",3,"jobs","noun"],
  ["kd:54736","몸무게","mommuge","body weight",3,"appearance","noun"],
  ["kd:60284","불가","bulga","not allowed",4,"thinking","noun"],
  ["kd:24017","괴롭히다","goeropida","to bully / to torment",4,"everyday-verbs","verb"],
  ["kd:69449","우기다","ugida","to insist (stubbornly)",4,"talking","verb"],
  ["kd:32536","긴급","gingeup","emergency",4,"time","noun"],
  ["kd:71976","이벤트","ibenteu","event (promotion)",4,"social","noun"],
  ["kd:50551","든든하다","deundeunhada","reassured (secure)",4,"feelings","adjective"],
  ["kd:66568","쓰이다","sseu-ida","to be written",4,"talking","verb"],
  ["kd:15753","개방","gaebang","opening (to public)",4,"social","noun"],
  ["kd:89241","흔들리다","heundeullida","to sway (be shaken)",4,"describing","verb"],
  ["kd:71469","철","cheol","season (right time)",4,"time","noun"],
  ["kd:83347","포기","pogi","giving up",4,"social","noun"],
  ["kd:15818","빚","bit","debt",4,"shopping","noun"],
  ["kd:14759","독립","dongnip","independence",4,"social","noun"],
  ["kd:15321","무덤","mudeom","grave",4,"general","noun"],
  ["kd:71229","저축","jeochuk","saving (money)",4,"shopping","noun"],
  ["kd:76155","진통제","jintongje","painkiller",4,"hospital","noun"],
  ["kd:15994","비추다","bichuda","to shine (a light)",4,"general","verb"],
  ["kd:14998","뒤지다","dwijida","to rummage (search)",4,"everyday-verbs","verb"],
  ["kd:62369","가져다주다","gajeodajuda","to bring (to someone)",4,"everyday-verbs","verb"],
  ["kd:14817","동작","dongjak","motion",4,"daily-life","noun"],
  ["kd:93482","이전","ijeon","relocation",4,"social","noun"],
  ["kd:83008","특수","teuksu","special (unusual)",4,"describing","noun"],
  ["kd:66427","안심","ansim","relief",4,"feelings","noun"],
  ["kd:72524","앞길","apgil","road in front / future",4,"transport","noun"],
  ["kd:74621","저장","jeojang","storage / saving",4,"shopping|technology","noun"],
  ["kd:16187","감히","gamhi","dare / boldly",4,"feelings","adverb"],
  ["kd:14458","법률","beomnyul","law (statute)",4,"society","noun"],
  ["kd:76380","좀처럼","jomcheoreom","rarely (not easily)",4,"how-much","adverb"],
  ["kd:16749","상","sang","top (grade)",4,"directions","noun"],
  ["kd:84026","학자","hakja","scholar",4,"school","noun"],
  ["kd:15195","엉망","eongmang","mess",4,"home","noun"],
  ["kd:71210","장학금","janghakgeum","scholarship",4,"shopping","noun"],
  ["kd:63811","송이","song-i","bunch / cluster",4,"numbers","noun"],
  ["kd:18379","고통스럽다","gotongseureopda","painful",4,"describing","adjective"],
  ["kd:71206","장가","jangga","marriage (for a man)",4,"social","noun"],
  ["kd:15713","문서","munseo","document",4,"jobs","noun"],
  ["kd:15869","걱정스럽다","geokjeongseureopda","worried",4,"feelings","adjective"],
  ["kd:16454","상담","sangdam","counseling",4,"talking","noun"],
  ["kd:60182","빗물","binmul","rainwater",4,"weather","noun"],
  ["kd:60641","금연","geumyeon","no smoking",4,"hospital","noun"],
  ["kd:65871","승무원","seungmuwon","crew member",4,"jobs","noun"],
  ["kd:63970","손발","sonbal","hands and feet",4,"body","noun"],
  ["kd:27781","추가","chuga","addition (extra)",4,"how-much","noun"],
  ["kd:24503","구석","guseok","corner",4,"city","noun"],
  ["kd:40768","놀이터","noriteo","playground",4,"city","noun"],
  ["kd:49264","키스","kiseu","kiss",4,"hospital","noun"],
  ["kd:21652","과학적","gwahakjeok","scientific",4,"school","determiner"],
  ["kd:13997","신기하다","singihada","amazing",4,"feelings","adjective"],
  ["kd:77748","짖다","jitda","to bark",4,"animals","verb"],
  ["kd:26007","줄어들다","jureodeulda","to shrink / to dwindle",4,"how-much","verb"],
  ["kd:75433","조리","jori","cooking",4,"cooking","noun"],
  ["kd:24778","자살","jasal","suicide",4,"daily-life","noun"],
  ["kd:48600","동영상","dongnyeongsang","video (clip)",4,"technology|arts","noun"],
  ["kd:65753","시행","sihaeng","enforcement",4,"society","noun"],
  ["kd:49244","소용","soyong","use (usefulness)",4,"general","noun"],
  ["kd:14149","예술적","yesuljeok","artistic",4,"arts","determiner"],
  ["kd:37191","근육","geunyuk","muscle",4,"body","noun"],
  ["kd:56167","반복","banbok","repetition",4,"time","noun"],
  ["kd:24879","참으로","chameuro","truly",4,"how-much","adverb"],
  ["kd:92525","돌려받다","dollyeobatda","to get back",4,"general","verb"],
  ["kd:36872","귀신","gwisin","ghost",4,"general","noun"],
  ["kd:22363","고백","gobaek","confession",4,"talking","noun"],
  ["kd:24929","처녀","cheonyeo","young unmarried woman",4,"people","noun"],
  ["kd:88422","휴대","hyudae","carrying (portable)",4,"describing","noun"],
  ["kd:24897","잘나다","jallada","to be outstanding",4,"thinking","verb"],
  ["kd:32573","깨우다","kkae-uda","to wake (someone) up",4,"daily-routine|everyday-verbs","verb"],
  ["kd:65996","시력","siryeok","eyesight",4,"hospital","noun"],
  ["kd:14079","실","sil","thread",4,"home","noun"],
  ["kd:60326","빨강","ppalgang","red",4,"colors","noun"],
  ["kd:16265","끊임없이","kkeunimeopssi","constantly / nonstop",4,"time","adverb"],
  ["kd:26641","우려","uryeo","concern / worry",4,"thinking","noun"],
  ["kd:77459","접수","jeopsu","reception / registration",4,"social","noun"],
  ["kd:28418","지적","jijeok","pointing out",4,"personality","noun"],
  ["kd:66519","쑥스럽다","ssukseureopda","embarrassed / shy",4,"personality","adjective"],
  ["kd:24085","구","gu","district",4,"home","noun"],
  ["kd:27103","육체","yukche","body (physical)",4,"body","noun"],
  ["kd:24050","음성","eumseong","voice",4,"hospital","noun"],
  ["kd:79456","타다","tada","to be sensitive to",4,"home","verb"],
  ["kd:14050","간절하다","ganjeolhada","earnest / eager",4,"feelings","adjective"],
  ["kd:72396","유교","yugyo","Confucianism",4,"society","noun"],
  ["kd:14358","대충","daechung","roughly (carelessly)",4,"how-much","adverb"],
  ["kd:64647","수도","sudo","water supply",4,"home","noun"],
  ["kd:91874","중요성","jung-yoseong","significance",4,"describing","noun"],
  ["kd:85108","허가","heoga","authorization",4,"social","noun"],
  ["kd:55580","모자","moja","mother and son",4,"family","noun"],
  ["kd:14492","보도","bodo","news report",4,"talking","noun"],
  ["kd:87540","흥미롭다","heungmiropda","interesting",4,"feelings","adjective"],
  ["kd:58716","배꼽","baekkop","belly button",4,"body","noun"],
  ["kd:17147","경계","gyeonggye","boundary / border",4,"directions","noun"],
  ["kd:38031","끌어안다","kkeureoanda","to hug tightly",4,"everyday-verbs","verb"],
  ["kd:15610","솜씨","somssi","skill",4,"thinking","noun"],
  ["kd:91524","강도","gangdo","robber",4,"society","noun"],
  ["kd:14397","도저히","dojeohi","(not) possibly",4,"how-much","adverb"],
  ["kd:14630","말리다","mallida","to dry (something)",4,"home","verb"],
  ["kd:18324","골다","golda","to snore",4,"hospital","verb"],
  ["kd:84550","한","han","deep sorrow",4,"feelings","noun"],
  ["kd:37058","짜다","jjada","to squeeze (wring)",4,"cooking","verb"],
  ["kd:71498","안주","anju","drinking snacks",4,"snacks","noun"],
  ["kd:56433","바닷물","badanmul","seawater",4,"sea|landscape","noun"],
  ["kd:28952","지혜","jihye","wisdom",4,"thinking","noun"],
  ["kd:26690","개인적","gaeinjeok","personal",4,"social","determiner"],
  ["kd:28428","내보내다","naebonaeda","to send out / to air",4,"arts","verb"],
  ["kd:20015","고마워하다","gomawohada","to be thankful",4,"feelings","verb"],
  ["kd:26790","북부","bukbu","northern part",4,"city","noun"],
  ["kd:19506","공감","gonggam","empathy",4,"feelings","noun"],
  ["kd:88457","흩어지다","heuteojida","to scatter",4,"describing","verb"],
  ["kd:37897","꿈속","kkumsok","in a dream",4,"thinking","noun"],
  ["kd:14736","더불다","deobulda","to do together",4,"social","verb"],
  ["kd:78910","찍다","jjikda","to chop (with an ax)",4,"everyday-verbs","verb"],
  ["kd:29015","질병","jilbyeong","disease",4,"hospital","noun"],
  ["kd:59767","보충","bochung","supplement",4,"social","noun"],
  ["kd:15972","비판","bipan","criticism",4,"talking","noun"],
  ["kd:82176","파다","pada","to dig",4,"everyday-verbs","verb"],
  ["kd:60707","비자","bija","visa",4,"city|travel","noun"],
  ["kd:87552","표","pyo","chart (table)",4,"general","noun"],
  ["kd:85817","향","hyang","incense (scent)",4,"arts","noun"],
  ["kd:71793","참기름","chamgireum","sesame oil",4,"cooking","noun"],
  ["kd:14184","예의","ye-ui","politeness (manners)",4,"social","noun"],
  ["kd:72539","인정","injeong","warm-heartedness",4,"feelings","noun"],
  ["kd:24090","의심","uisim","suspicion / doubt",4,"thinking","noun"],
  ["kd:52155","똑똑히","ttokttoki","clearly",4,"personality","adverb"],
  ["kd:24041","은","eun","silver",4,"landscape","noun"],
  ["kd:41481","깨물다","kkaemulda","to bite",4,"everyday-verbs","verb"],
  ["kd:16346","날리다","nallida","to lose / blow (money)",4,"shopping","verb"],
  ["kd:65389","숨소리","sumsori","sound of breathing",4,"hospital","noun"],
  ["kd:37278","낙엽","nagyeop","fallen leaves",4,"plants|seasons","noun"],
  ["kd:31700","절","jeol","paragraph / verse",4,"talking","noun"],
  ["kd:72443","유도","yudo","inducement / guidance",4,"social","noun"],
  ["kd:27303","거북이","geobugi","turtle",4,"animals|sea","noun"],
  ["kd:24925","책임지다","chaegimjida","to take responsibility",4,"social","verb"],
  ["kd:57173","맞은편","majeunpyeon","opposite side",4,"directions","noun"],
  ["kd:14378","덩어리","deong-eori","lump",4,"numbers","noun"],
  ["kd:15985","먹이","meogi","feed (animal food)",4,"general","noun"],
  ["kd:15658","사냥","sanyang","hunting",4,"hobbies","noun"],
  ["kd:78198","쫓아다니다","jjochadanida","to follow around",4,"everyday-verbs","verb"],
  ["kd:59332","분단","bundan","division (partition)",4,"how-much","noun"],
  ["kd:31804","제자","jeja","student (disciple)",4,"school","noun"],
  ["kd:56195","물들다","muldeulda","to be dyed",4,"general","verb"],
  ["kd:17980","고속","gosok","high speed",4,"describing","noun"],
  ["kd:15743","물질적","muljiljeok","material",4,"shopping","determiner"],
  ["kd:24875","이어","ieo","next / following on",4,"time","adverb"],
  ["kd:22565","계좌","gyejwa","bank account",4,"shopping","noun"],
  ["kd:67193","억양","eogyang","intonation",4,"talking","noun"],
  ["kd:27792","최종","choejong","final",4,"time","noun"],
  ["kd:45036","눈길","nungil","gaze",4,"body","noun"],
  ["kd:66189","신나다","sinnada","to be excited",4,"feelings","verb"],
  ["kd:86984","헤엄치다","heeomchida","to swim",4,"sports|everyday-verbs","verb"],
  ["kd:49278","택하다","taekada","to choose",4,"everyday-verbs","verb"],
  ["kd:77514","증명","jeungmyeong","proof",4,"school","noun"],
  ["kd:49252","소재","sojae","material (fabric)",4,"clothes","noun"],
  ["kd:75832","주간","jugan","weekly / week",4,"numbers","noun"],
  ["kd:26627","용","yong","dragon",4,"animals","noun"],
  ["kd:58165","여보","yeobo","honey (to a spouse)",4,"phrases|little-words","interjection"],
  ["kd:25256","전망","jeonmang","view / outlook",4,"general","noun"],
  ["kd:14096","열정","yeoljeong","passion",4,"personality","noun"],
  ["kd:29025","상당하다","sangdanghada","considerable",4,"how-much","adjective"],
  ["kd:74122","헌","heon","old (used)",4,"describing","determiner"],
  ["kd:15962","견해","gyeonhae","view / opinion",4,"thinking","noun"],
  ["kd:57646","밥맛","bammat","appetite",4,"cooking","noun"],
  ["kd:15756","비명","bimyeong","scream",4,"daily-life","noun"],
  ["kd:66701","애완동물","aewandongmul","pet",4,"animals","noun"],
  ["kd:25705","경력","gyeongnyeok","career / work experience",4,"jobs","noun"],
  ["kd:14329","얕다","yatda","shallow",4,"describing","adjective"],
  ["kd:15649","빼앗다","ppaeatda","to take away",4,"everyday-verbs","verb"],
  ["kd:26310","부러지다","bureojida","to break (snap)",4,"hospital","verb"],
  ["kd:40096","긍정적","geungjeongjeok","positive",4,"personality","determiner"],
  ["kd:15489","방해","banghae","interference",4,"daily-life","noun"],
  ["kd:62252","가득하다","gadeukada","full",4,"how-much","adjective"],
  ["kd:28133","침","chim","saliva",4,"hospital","noun"],
  ["kd:41916","단정하다","danjeonghada","neat",4,"clothes","adjective"],
  ["kd:28136","침묵","chimmuk","silence",4,"talking","noun"],
  ["kd:65374","술잔","suljan","wine glass",4,"cooking","noun"],
  ["kd:28399","남부","nambu","southern part",4,"city","noun"],
  ["kd:14017","연설","yeonseol","speech",4,"talking","noun"],
  ["kd:31794","제시","jesi","presentation (of ideas)",4,"social","noun"],
  ["kd:25603","고독","godok","loneliness / solitude",4,"feelings","noun"],
  ["kd:22033","오해","ohae","misunderstanding",4,"thinking","noun"],
  ["kd:65410","수십","susip","dozens",4,"numbers","numeral"],
  ["kd:16333","난리","nalli","chaos / fuss",4,"social","noun"],
  ["kd:60814","비법","bibeop","secret recipe",4,"cooking","noun"],
  ["kd:55082","면허","myeonheo","license",4,"transport","noun"],
  ["kd:15661","사방","sabang","all directions",4,"directions","noun"],
  ["kd:77839","첫사랑","cheotsarang","first love",4,"feelings","noun"],
  ["kd:15182","떼","tte","herd (group)",4,"how-much","noun"],
  ["kd:67703","여름철","yeoreumcheol","summertime",4,"seasons","noun"],
  ["kd:27815","출산","chulsan","childbirth",4,"daily-life","noun"],
  ["kd:38455","끼이다","kkiida","to be caught in",4,"directions","verb"],
  ["kd:49300","토하다","tohada","to vomit",4,"hospital","verb"],
  ["kd:73643","잠기다","jamgida","to be locked",4,"general","verb"],
  ["kd:37243","차별","chabyeol","discrimination",4,"thinking","noun"],
  ["kd:67018","약혼","yakhon","engagement (to marry)",4,"social","noun"],
  ["kd:86389","형편","hyeongpyeon","circumstances",4,"social","noun"],
  ["kd:28405","낮추다","natchuda","to lower",4,"directions","verb"],
  ["kd:63634","소시지","sosiji","sausage",4,"meals","noun"],
  ["kd:49965","막대기","makdaegi","stick",4,"cooking","noun"],
  ["kd:28963","직후","jikhu","right after",4,"time","noun"],
  ["kd:32191","근심","geunsim","worry / anxiety",4,"feelings","noun"],
  ["kd:61902","사로잡다","sarojapda","to captivate",4,"thinking","verb"],
  ["kd:85217","하","ha","lowest (grade)",4,"describing","noun"],
  ["kd:68966","우측","ucheuk","right side",4,"directions","noun"],
  ["kd:30195","어머","eomeo","oh my!",4,"feelings|phrases","interjection"],
  ["kd:14585","어리석다","eoriseokda","foolish",4,"thinking","adjective"],
  ["kd:39094","끼치다","kkichida","to get goose bumps",4,"hospital","verb"],
  ["kd:62605","설득","seoldeuk","persuasion",4,"talking","noun"],
  ["kd:24864","참여","chamyeo","involvement",4,"social","noun"],
  ["kd:20589","강요","gang-yo","coercion",4,"social","noun"],
  ["kd:70041","대한민국","daehanminguk","Republic of Korea",4,"city","noun"],
  ["kd:38848","나물","namul","seasoned greens",4,"vegetables","noun"],
  ["kd:65368","술병","sulbyeong","liquor bottle",4,"cooking","noun"],
  ["kd:93478","유치하다","yuchihada","childish",4,"personality","adjective"],
  ["kd:59996","북","buk","north",4,"directions","noun"],
  ["kd:14120","실천","silcheon","putting into practice",4,"daily-life","noun"],
  ["kd:88433","휴식","hyusik","rest (break)",4,"hobbies","noun"],
  ["kd:75590","조끼","jokki","vest",4,"clothes","noun"],
  ["kd:69306","운전기사","unjeongisa","driver (polite)",4,"jobs","noun"],
  ["kd:24553","구속","gusok","restraint / arrest",4,"society","noun"],
  ["kd:14140","오래도록","oraedorok","for a long while",4,"time","adverb"],
  ["kd:24889","잘리다","jallida","to be cut / to get fired",4,"social","verb"],
  ["kd:30311","부러워하다","bureowohada","to envy",4,"feelings","verb"],
  ["kd:81630","투표","tupyo","vote",4,"society","noun"],
  ["kd:87368","흡수","heupsu","absorption",4,"general","noun"],
  ["kd:26639","용어","yong-eo","term (terminology)",4,"talking","noun"],
  ["kd:86438","준비물","junbimul","supplies (to bring)",4,"school","noun"],
  ["kd:44167","닳다","dalta","to wear out",4,"clothes","verb"],
  ["kd:16162","앞두다","apduda","to have ahead (be near)",4,"time","verb"],
  ["kd:76882","지정","jijeong","designation",4,"social","noun"],
  ["kd:24743","입히다","ipida","to dress (someone)",4,"clothes","verb"],
  ["kd:74915","량","ryang","amount",4,"how-much","noun"],
  ["kd:24536","붓다","butda","to swell",4,"hospital","verb"],
  ["kd:40249","너그럽다","neogeureopda","generous / lenient",4,"personality","adjective"],
  ["kd:14906","되돌리다","doedollida","to turn back",4,"time","verb"],
  ["kd:24028","양식","yangsik","form (format)",4,"jobs","noun"],
  ["kd:90092","회의실","hoe-uisil","meeting room",4,"school","noun"],
  ["kd:15727","묻히다","muchida","to be buried",4,"general","verb"],
  ["kd:54990","멍","meong","bruise",4,"hospital","noun"],
  ["kd:14552","본부","bonbu","headquarters",4,"jobs","noun"],
  ["kd:84870","폭발","pokbal","explosion",4,"general","noun"],
  ["kd:26711","워낙","wonak","so / very much",4,"how-much","adverb"],
  ["kd:31737","접촉","jeopchok","contact (touch)",4,"hospital","noun"],
  ["kd:86404","호감","hogam","favorable impression",4,"feelings","noun"],
  ["kd:63656","성별","seongbyeol","gender",4,"social","noun"],
  ["kd:85843","형성","hyeongseong","formation",4,"how-much","noun"],
  ["kd:62082","멀어지다","meoreojida","to grow distant",4,"directions","verb"],
  ["kd:25373","체험","cheheom","hands-on experience",4,"thinking","noun"],
  ["kd:27946","지위","jiwi","status (rank)",4,"jobs","noun"],
  ["kd:29043","서투르다","seotureuda","clumsy",4,"thinking","adjective"],
  ["kd:25069","적히다","jeokida","to be written",4,"general","verb"],
  ["kd:24981","익히다","ikida","to learn / to master",4,"school","verb"],
  ["kd:27264","거미","geomi","spider",4,"animals","noun"],
  ["kd:28374","단위","danwi","unit",4,"numbers","noun"],
  ["kd:57675","밥그릇","bapgeureut","rice bowl",4,"cooking","noun"],
  ["kd:14541","복","bok","luck / fortune",4,"social","noun"],
  ["kd:15701","마무리","mamuri","finish (wrap-up)",4,"time","noun"],
  ["kd:42224","국립","gungnip","national (state-run)",4,"city","noun"],
  ["kd:84404","풍부하다","pungbuhada","abundant",4,"how-much","adjective"],
  ["kd:25094","인연","inyeon","fateful bond",4,"people","noun"],
  ["kd:24800","자존심","jajonsim","pride (self-respect)",4,"feelings","noun"],
  ["kd:35048","구부리다","guburida","to bend",4,"everyday-verbs","verb"],
  ["kd:49379","둘러싸다","dulleossada","to surround",4,"everyday-verbs","verb"],
  ["kd:38273","꽃잎","kkonnip","petal",4,"plants","noun"],
  ["kd:15940","게","ge","crab",4,"cooking|sea","noun"],
  ["kd:90605","회화","hoehwa","conversation (speaking)",4,"talking","noun"],
  ["kd:36863","굶다","gumda","to skip meals / starve",4,"cooking","verb"],
  ["kd:14345","대응","daeeung","response (reaction)",4,"social","noun"],
  ["kd:24852","잠옷","jamot","pajamas",4,"clothes","noun"],
  ["kd:37071","그나마","geunama","even so / at least",4,"general","adverb"],
  ["kd:37679","국기","gukgi","national flag",4,"hobbies","noun"],
  ["kd:69181","요가","yoga","yoga",4,"sports","noun"],
  ["kd:27801","추진","chujin","pushing ahead",4,"social","noun"],
  ["kd:14413","꽂다","kkotda","to stick in / to insert",4,"daily-routine|everyday-verbs","verb"],
  ["kd:42154","단기","dangi","short term",4,"time","noun"],
  ["kd:15863","사망","samang","death",4,"daily-life","noun"],
  ["kd:87697","화폐","hwapye","currency",4,"shopping","noun"],
  ["kd:31744","정당","jeongdang","political party",4,"society","noun"],
  ["kd:15883","밤낮","bamnat","day and night (always)",4,"time","noun"],
  ["kd:19460","공업","gong-eop","industry",4,"shopping","noun"],
  ["kd:47785","도난","donan","theft",4,"society","noun"],
  ["kd:16747","삼키다","samkida","to swallow",4,"everyday-verbs","verb"],
  ["kd:67855","외삼촌","oesamchon","uncle (mother’s brother)",4,"family","noun"],
  ["kd:59453","분류","bullyu","classification",4,"general","noun"],
  ["kd:49246","소원","sowon","wish",4,"thinking","noun"],
  ["kd:38904","나이프","naipeu","knife (Western)",4,"cooking","noun"],
  ["kd:14687","아쉽다","aswipda","a pity",4,"feelings","adjective"],
  ["kd:58358","번갈다","beongalda","to take turns",4,"time","verb"],
  ["kd:28970","진단","jindan","diagnosis",4,"hospital","noun"],
  ["kd:14266","대개","daegae","usually",4,"how-much","adverb"],
  ["kd:93407","전원","jeonwon","power (switch)",4,"technology","noun"],
  ["kd:92075","남미","nammi","South America",4,"city","noun"],
  ["kd:16476","상식","sangsik","common sense",4,"school","noun"],
  ["kd:70493","어르신","eoreusin","elder (respected)",4,"people","noun"],
  ["kd:91616","좌측","jwacheuk","left side",4,"directions","noun"],
  ["kd:66090","싸다","ssada","to pee or poop",4,"everyday-verbs","verb"],
  ["kd:32554","깔리다","kkallida","to be spread out",4,"general","verb"],
  ["kd:14183","꼼짝","kkomjjak","budging (not an inch)",4,"daily-life","adverb"],
  ["kd:26384","거대","geodae","huge / enormous",4,"describing","noun"],
  ["kd:49072","성질","seongjil","temper / nature",4,"personality","noun"],
  ["kd:78812","찌푸리다","jjipurida","to frown",4,"weather|everyday-verbs","verb"],
  ["kd:15793","객관적","gaekgwanjeok","objective",4,"school","determiner"],
  ["kd:14591","어쩌다","eojjeoda","by chance",4,"questions","adverb"],
  ["kd:15650","뺏다","ppaetda","to snatch",4,"everyday-verbs","verb"],
  ["kd:26031","그렇지","geureochi","that’s right",4,"feelings|phrases","interjection"],
  ["kd:90555","협력","hyeomnyeok","cooperation",4,"social","noun"],
  ["kd:62645","설레다","seolleda","to feel excited",4,"feelings","verb"],
  ["kd:85797","해안","haean","coast",4,"landscape","noun"],
  ["kd:24933","처벌","cheobeol","punishment",4,"society","noun"],
  ["kd:16743","씩씩하다","ssikssikada","brave / spirited",4,"personality","adjective"],
  ["kd:25953","주방","jubang","kitchen",4,"restaurant","noun"],
  ["kd:68569","예고","yego","advance notice",4,"talking","noun"],
  ["kd:28299","끼우다","kkiuda","to insert / to fit in",4,"clothes","verb"],
  ["kd:65345","신입생","sinipsaeng","freshman",4,"school","noun"],
  ["kd:28357","다투다","datuda","to argue",4,"social","verb"],
  ["kd:16151","목록","mongnok","list",4,"jobs","noun"],
  ["kd:28800","격려","gyeongnyeo","encouragement",4,"talking","noun"],
  ["kd:56470","바둑","baduk","game of go",4,"hobbies","noun"],
  ["kd:16479","상업","sang-eop","commerce",4,"shopping","noun"],
  ["kd:83755","품다","pumda","to embrace (harbor)",4,"everyday-verbs","verb"],
  ["kd:69483","우수","usu","excellence",4,"thinking","noun"],
  ["kd:16269","간","gan","liver",4,"body","noun"],
  ["kd:19294","공손하다","gongsonhada","polite",4,"personality","adjective"],
  ["kd:15830","사과","sagwa","apology",4,"talking","noun"],
  ["kd:26317","부서","buseo","department (office)",4,"jobs","noun"],
  ["kd:60257","분포","bunpo","distribution",4,"general","noun"],
  ["kd:65654","신혼","sinhon","newly married life",4,"social","noun"],
  ["kd:89651","목","mok","Thursday (short)",4,"time","noun"],
  ["kd:14968","둥지","dungji","nest",4,"animals","noun"],
  ["kd:87599","화재","hwajae","fire (blaze)",4,"landscape","noun"],
  ["kd:63975","손뼉","sonppyeok","palms (for clapping)",4,"daily-life","noun"],
  ["kd:37177","근본","geunbon","root / foundation",4,"general","noun"],
  ["kd:57767","뮤지컬","myujikeol","musical",4,"music","noun"],
  ["kd:15785","숙녀","sungnyeo","lady",4,"people","noun"],
  ["kd:36282","그럭저럭","geureokjeoreok","somehow / so-so",4,"feelings","adverb"],
  ["kd:27862","취향","chwihyang","taste (preference)",4,"personality","noun"],
  ["kd:59586","복용","bogyong","taking (medicine)",4,"hospital","noun"],
  ["kd:14336","대량","daeryang","large quantity",4,"how-much","noun"],
  ["kd:71351","아이","ai","oh gosh",4,"feelings|phrases","interjection"],
  ["kd:25307","전설","jeonseol","legend",4,"arts","noun"],
  ["kd:14083","영양","yeong-yang","nutrition",4,"hospital","noun"],
  ["kd:71582","쪽","jjok","page",4,"school","noun"],
  ["kd:71718","쪽","jjok","slice (piece)",4,"cooking","noun"],
  ["kd:28058","고구마","goguma","sweet potato",4,"vegetables","noun"],
  ["kd:16185","감싸다","gamssada","to wrap / to protect",4,"everyday-verbs","verb"],
  ["kd:38802","기억력","gieongnyeok","memory (ability)",4,"thinking","noun"],
  ["kd:16463","심정","simjeong","feelings (state of mind)",4,"feelings","noun"],
  ["kd:71734","쪽","jjok","(counter) pieces",4,"numbers","dependent noun"],
  ["kd:40743","난처하다","nancheohada","awkward / embarrassing",4,"personality","adjective"],
  ["kd:28989","진리","jilli","truth",4,"general","noun"],
  ["kd:88024","표면","pyomyeon","surface",4,"describing","noun"],
  ["kd:56774","반대쪽","bandaejjok","opposite side",4,"directions","noun"],
  ["kd:38842","나무라다","namurada","to scold",4,"talking","verb"],
  ["kd:25645","계곡","gyegok","valley",4,"landscape","noun"],
  ["kd:36849","남","nam","south",4,"directions","noun"],
  ["kd:48193","되살아나다","doesaranada","to come back to life",4,"social","verb"],
  ["kd:14066","신사","sinsa","gentleman",4,"people","noun"],
  ["kd:65205","쉬다","swida","to be hoarse",4,"hospital","verb"],
  ["kd:25675","본질","bonjil","essence",4,"describing","noun"],
  ["kd:37043","집어넣다","jibeoneota","to put in",4,"everyday-verbs","verb"],
  ["kd:65340","신문지","sinmunji","newspaper (paper)",4,"talking","noun"],
  ["kd:14619","마주치다","majuchida","to run into (meet)",4,"everyday-verbs","verb"],
  ["kd:14628","말리다","mallida","to stop (dissuade)",4,"social","verb"],
  ["kd:64817","송아지","song-aji","calf",4,"animals","noun"],
  ["kd:13974","연관","yeongwan","relation",4,"social","noun"],
  ["kd:60833","빠짐없이","ppajimeopssi","without exception",4,"how-much","adverb"],
  ["kd:15759","비로소","biroso","not until then",4,"thinking","adverb"],
  ["kd:50024","막연하다","magyeonhada","vague",4,"feelings","adjective"],
  ["kd:87628","홍보","hongbo","publicity (PR)",4,"social","noun"],
  ["kd:28560","널리","neolli","widely",4,"how-much","adverb"],
  ["kd:72664","일어","ireo","Japanese (language, 日語)",4,"talking","noun"],
  ["kd:15777","민주주의","minjujuui","democracy",4,"society","noun"],
  ["kd:77991","채우다","chae-uda","to fasten (button)",4,"clothes","verb"],
  ["kd:28402","낭비","nangbi","waste",4,"shopping","noun"],
  ["kd:61771","산불","sanbul","forest fire",4,"landscape","noun"],
  ["kd:55083","면허증","myeonheojeung","license card",4,"transport","noun"],
  ["kd:87967","혼내다","honnaeda","to scold",4,"social","verb"],
  ["kd:32530","기타","gita","etc. / others",4,"numbers","noun"],
  ["kd:15059","디자이너","dijaineo","designer",4,"jobs","noun"],
  ["kd:15538","로봇","robot","robot",4,"home|technology","noun"],
  ["kd:24024","굉장하다","goengjanghada","amazing / huge",4,"how-much","adjective"],
  ["kd:54331","마우스","mauseu","mouse (computer)",4,"technology","noun"],
  ["kd:26318","부서지다","buseojida","to break (shatter)",4,"home","verb"],
  ["kd:26628","용감하다","yonggamhada","brave",4,"personality","adjective"],
  ["kd:58547","변비","byeonbi","constipation",4,"hospital","noun"],
  ["kd:62574","생김새","saenggimsae","appearance (looks)",4,"appearance","noun"],
  ["kd:14342","대사","daesa","lines (in a script)",4,"arts","noun"],
  ["kd:76992","주유소","juyuso","gas station",4,"city","noun"],
  ["kd:27853","충돌","chungdol","collision",4,"general","noun"],
  ["kd:14359","대출","daechul","loan",4,"shopping","noun"],
  ["kd:91871","줄무늬","julmuni","stripes",4,"clothes","noun"],
  ["kd:66765","알레르기","allereugi","allergy",4,"hospital","noun"],
  ["kd:14813","동의","dong-ui","agreement (consent)",4,"thinking","noun"],
  ["kd:64983","수면제","sumyeonje","sleeping pill",4,"hospital","noun"],
  ["kd:25694","부","bu","wealth",4,"shopping","noun"],
  ["kd:45579","누님","nunim","older sister (honorific)",4,"family","noun"],
  ["kd:31764","정지","jeongji","stop / halt",4,"general","noun"],
  ["kd:57963","발행","balhaeng","publication",4,"talking","noun"],
  ["kd:70870","점원","jeomwon","store clerk",4,"restaurant|shopping","noun"],
  ["kd:16731","살아나다","saranada","to come back to life",4,"social","verb"],
  ["kd:15886","밤늦다","bamneutda","late at night",4,"time","adjective"],
  ["kd:37048","짚다","jipda","to lean on (a cane)",4,"everyday-verbs","verb"],
  ["kd:24768","자꾸만","jakkuman","again and again",4,"time","adverb"],
  ["kd:62114","상가","sangga","shopping arcade",4,"home","noun"],
  ["kd:25665","비난","binan","criticism (blame)",4,"talking","noun"],
  ["kd:71695","인상","insang","facial look (features)",4,"appearance","noun"],
  ["kd:24781","자세하다","jasehada","detailed",4,"how-much","adjective"],
  ["kd:24583","일행","ilhaeng","party (companions)",4,"people","noun"],
  ["kd:55860","목마르다","mongmareuda","thirsty",4,"hospital","adjective"],
  ["kd:16483","쌍둥이","ssangdung-i","twins",4,"people","noun"],
  ["kd:56174","물감","mulgam","paint",4,"arts","noun"],
  ["kd:80801","판사","pansa","judge (in court)",4,"society","noun"],
  ["kd:58756","뱃속","baesok","one’s mind (slang)",4,"feelings","noun"],
  ["kd:22264","관계없다","gwangyeeopda","unrelated / irrelevant",4,"social","adjective"],
  ["kd:88074","후반","huban","second half",4,"time","noun"],
  ["kd:15788","개성","gaeseong","individuality",4,"personality","noun"],
  ["kd:14974","가렵다","garyeopda","itchy",4,"describing","adjective"],
  ["kd:63930","손끝","sonkkeut","fingertip",4,"body","noun"],
  ["kd:55521","메달","medal","medal",4,"sports","noun"],
  ["kd:72169","코피","kopi","nosebleed",4,"hospital","noun"],
  ["kd:86945","허락","heorak","permission",4,"social","noun"],
  ["kd:15842","스튜디오","seutyudio","studio",4,"city","noun"],
  ["kd:54791","머뭇거리다","meomutgeorida","to waver",4,"personality","verb"],
  ["kd:14527","보조","bojo","assistance",4,"social","noun"],
  ["kd:26320","부인","bu-in","married woman",4,"family","noun"],
  ["kd:42929","노트북","noteubuk","laptop",4,"home|technology","noun"],
  ["kd:14155","예외","ye-oe","exception",4,"how-much","noun"],
  ["kd:15645","빠져나오다","ppajeonaoda","to come out of",4,"everyday-verbs","verb"],
  ["kd:14657","끊기다","kkeunkida","to be cut off",4,"talking","verb"],
  ["kd:73860","잊히다","ichida","to be forgotten",4,"thinking","verb"],
  ["kd:28348","다름없다","dareumeopda","no different",4,"personality","adjective"],
  ["kd:15895","방울","bang-ul","drop",4,"numbers|describing","noun"],
  ["kd:14462","법적","beopjeok","legal",4,"society","determiner"],
  ["kd:16228","새기다","saegida","to carve",4,"general","verb"],
  ["kd:14768","독일어","dogireo","German (language)",4,"talking","noun"],
  ["kd:15716","비상","bisang","emergency",4,"social","noun"],
  ["kd:15896","사이좋다","saijota","on good terms",4,"people","adjective"],
  ["kd:15693","마땅하다","mattanghada","suitable",4,"how-much","adjective"],
  ["kd:47582","도서","doseo","book (formal)",4,"school","noun"],
  ["kd:14019","연속","yeonsok","continuity (in a row)",4,"time","noun"],
  ["kd:82863","팔꿈치","palkkumchi","elbow",4,"body","noun"],
  ["kd:24938","천국","cheonguk","heaven",4,"society","noun"],
  ["kd:54451","디지털","dijiteol","digital",4,"technology","noun"],
  ["kd:32575","꺾다","kkeokda","to snap / to break off",4,"everyday-verbs","verb"],
  ["kd:87847","흉내","hyungnae","imitation",4,"general","noun"],
  ["kd:64515","귀국","gwiguk","return to one’s country",4,"travel|society","noun"],
  ["kd:15608","손해","sonhae","loss (damage)",4,"social","noun"],
  ["kd:14357","대체로","daechero","generally",4,"time","adverb"],
  ["kd:56809","발명","balmyeong","invention",4,"social","noun"],
  ["kd:15921","망설이다","mangseorida","to hesitate",4,"thinking","verb"],
  ["kd:56544","받침","batchim","final consonant",4,"home","noun"],
  ["kd:14460","뜯다","tteutda","to tear off",4,"everyday-verbs","verb"],
  ["kd:69215","용건","yonggeon","business (errand)",4,"social","noun"],
  ["kd:36868","권위","gwonwi","authority",4,"social","noun"],
  ["kd:48106","동창회","dongchanghoe","alumni reunion",4,"social","noun"],
  ["kd:15697","강의","gang-ui","lecture",4,"school","noun"],
  ["kd:75371","정형외과","jeonghyeong-oegwa","orthopedics",4,"hospital","noun"],
  ["kd:68099","오른발","oreunbal","right foot",4,"body","noun"],
  ["kd:27754","지겹다","jigyeopda","tiresome",4,"feelings","adjective"],
  ["kd:16203","간","gan","seasoning / saltiness",4,"cooking","noun"],
  ["kd:82754","탑승","tapseung","boarding",4,"transport","noun"],
  ["kd:24782","자신감","jasingam","self-confidence",4,"feelings","noun"],
  ["kd:65175","씨름","ssireum","Korean wrestling",4,"sports","noun"],
  ["kd:16125","명단","myeongdan","list of names",4,"jobs","noun"],
  ["kd:24765","자극","jageuk","stimulus",4,"describing","noun"],
  ["kd:60139","부담스럽다","budamseureopda","burdensome",4,"feelings","adjective"],
  ["kd:24876","장식","jangsik","decoration",4,"home","noun"],
  ["kd:15299","가만","gaman","still / quietly",4,"personality","adverb"],
  ["kd:77807","지퍼","jipeo","zipper",4,"clothes","noun"],
  ["kd:26702","울리다","ullida","to make someone cry",4,"social","verb"],
  ["kd:87601","화제","hwaje","topic (of talk)",4,"talking","noun"],
  ["kd:49234","소득","sodeuk","income",4,"shopping","noun"],
  ["kd:56905","문의","munui","inquiry",4,"talking","noun"],
  ["kd:64299","소감","sogam","impressions (thoughts)",4,"feelings","noun"],
  ["kd:24641","종종","jongjong","sometimes",4,"time","adverb"],
  ["kd:65716","십상","sipsang","a perfect fit",4,"how-much","noun"],
  ["kd:37218","찍히다","jjikida","to be stamped",4,"general","verb"],
  ["kd:14508","보살피다","bosalpida","to look after",4,"social","verb"],
  ["kd:59805","부정","bujeong","denial (negation)",4,"thinking","noun"],
  ["kd:24775","자매","jamae","sisters",4,"family","noun"],
  ["kd:15097","언덕","eondeok","hill",4,"landscape","noun"],
  ["kd:24755","자","ja","ruler (for measuring)",4,"school","noun"],
  ["kd:49075","세다","seda","to count",4,"numbers","verb"],
  ["kd:15668","사전","sajeon","beforehand (prior)",4,"time","noun"],
  ["kd:14068","신세","sinse","circumstances / lot",4,"social","noun"],
  ["kd:73275","하품","hapum","yawn",4,"hospital","noun"],
  ["kd:60871","분수","bunsu","one’s place (means)",4,"general","noun"],
  ["kd:14398","도전","dojeon","challenge",4,"daily-life","noun"],
  ["kd:26643","우습다","useupda","funny",4,"feelings","adjective"],
  ["kd:59736","부잣집","bujajip","rich family",4,"shopping","noun"],
  ["kd:15975","매체","maeche","medium (media)",4,"talking","noun"],
  ["kd:41884","내려앉다","naeryeoanda","to settle / to cave in",4,"directions","verb"],
  ["kd:15924","맞이하다","majihada","to welcome",4,"social","verb"],
  ["kd:49499","당일","dang-il","same day",4,"time","noun"],
  ["kd:76720","지불","jibul","payment",4,"shopping","noun"],
  ["kd:16401","가라앉다","garaanda","to sink",4,"how-much","verb"],
  ["kd:87718","허벅지","heobeokji","thigh",4,"body","noun"],
  ["kd:14957","두려워하다","duryeowohada","to be afraid (of)",4,"feelings","verb"],
  ["kd:65504","동","dong","east",4,"directions","noun"],
  ["kd:14330","어기다","eogida","to break (a rule)",4,"thinking","verb"],
  ["kd:68314","경복궁","gyeongbokgung","Gyeongbokgung Palace",4,"arts","noun"],
  ["kd:15536","묶이다","mukkida","to be tied",4,"everyday-verbs","verb"],
  ["kd:58767","배낭","baenang","backpack",4,"travel|hobbies","noun"],
  ["kd:14447","벌","beol","bee",4,"animals","noun"],
  ["kd:66071","싸이다","ssaida","to be wrapped",4,"general","verb"],
  ["kd:28298","끼어들다","kkieodeulda","to cut in",4,"directions","verb"],
  ["kd:24624","입시","ipsi","entrance exam",4,"school","noun"],
  ["kd:57600","반하다","banhada","to fall for",4,"thinking","verb"],
  ["kd:24948","천재","cheonjae","genius",4,"thinking","noun"],
  ["kd:67308","얼룩","eolluk","stain",4,"home","noun"],
  ["kd:84231","표지","pyoji","book cover",4,"arts","noun"],
  ["kd:14295","약점","yakjeom","weakness",4,"thinking","noun"],
  ["kd:85881","호두","hodu","walnut",4,"fruits","noun"],
  ["kd:14084","영업","yeong-eop","business (sales)",4,"jobs","noun"],
  ["kd:14097","실시","silsi","implementation",4,"daily-life","noun"],
  ["kd:59723","부자","buja","father and son",4,"family","noun"],
  ["kd:15925","맡다","matda","to smell (sniff)",4,"everyday-verbs","verb"],
  ["kd:74099","저렴하다","jeoryeomhada","cheap",4,"shopping","adjective"],
  ["kd:24398","아깝다","akkapda","a shame (to waste)",4,"feelings","adjective"],
  ["kd:71585","양배추","yangbaechu","cabbage",4,"vegetables","noun"],
  ["kd:37225","찢어지다","jjijeojida","to be torn",4,"general","verb"],
  ["kd:77274","중고","junggo","secondhand",4,"describing","noun"],
  ["kd:82981","특기","teukgi","special skill",4,"thinking","noun"],
  ["kd:14269","애정","aejeong","affection",4,"feelings","noun"],
  ["kd:15746","빗","bit","comb",4,"appearance","noun"],
  ["kd:14185","끈","kkeun","string / strap",4,"clothes","noun"],
  ["kd:32553","깔다","kkalda","to spread / to lay out",4,"home","verb"],
  ["kd:23654","기부","gibu","donation",4,"shopping","noun"],
  ["kd:26312","부문","bumun","sector",4,"general","noun"],
  ["kd:60009","북미","bungmi","North America",4,"city","noun"],
  ["kd:87352","확신","hwaksin","conviction",4,"thinking","noun"],
  ["kd:48459","대도시","daedosi","big city",4,"city","noun"],
  ["kd:82252","파랑","parang","blue",4,"colors","noun"],
  ["kd:49251","소음","so-eum","noise",4,"general","noun"],
  ["kd:16231","새다","saeda","to leak",4,"home","verb"],
  ["kd:15945","승객","seunggaek","passenger",4,"people","noun"],
  ["kd:63740","소방관","sobanggwan","firefighter",4,"jobs","noun"],
  ["kd:26502","부채","buchae","hand fan",4,"shopping","noun"],
  ["kd:83148","커트","keoteu","haircut (cut)",4,"appearance","noun"],
  ["kd:29040","서서히","seoseohi","gradually",4,"how-much","adverb"],
  ["kd:77537","증명서","jeungmyeongseo","certificate",4,"jobs","noun"],
  ["kd:40590","다짐","dajim","pledge",4,"thinking","noun"],
  ["kd:31752","정상","jeongsang","normal state",4,"describing","noun"],
  ["kd:61842","산속","sansok","deep in the mountains",4,"landscape","noun"],
  ["kd:25007","인공","ingong","artificial",4,"hospital","noun"],
  ["kd:58194","넓어지다","neolbeojida","to widen",4,"describing","verb"],
  ["kd:27114","유산","yusan","inheritance / legacy",4,"arts","noun"],
  ["kd:15405","묵다","mukda","to lodge (stay)",4,"home","verb"],
  ["kd:16610","서부","seobu","western part",4,"city","noun"],
  ["kd:50054","등록금","deungnokgeum","tuition",4,"school","noun"],
  ["kd:35274","규칙적","gyuchikjeok","regular",4,"time","determiner"],
  ["kd:25451","초점","chojeom","focus",4,"general","noun"],
  ["kd:71916","이만큼","imankeum","this much",4,"how-much","adverb"],
  ["kd:24757","잡아먹다","jabameokda","to kill and eat",4,"everyday-verbs","verb"],
  ["kd:63421","선글라스","seongeullaseu","sunglasses",4,"clothes","noun"],
  ["kd:15638","수요","suyo","demand",4,"shopping","noun"],
  ["kd:58373","보름달","boreumdal","full moon",4,"landscape","noun"],
  ["kd:13975","연구실","yeongusil","lab (study room)",4,"school","noun"],
  ["kd:55850","목구멍","mokgumeong","throat",4,"body","noun"],
  ["kd:14391","도망","domang","escape",4,"daily-life","noun"],
  ["kd:59288","부츠","bucheu","boots",4,"clothes","noun"],
  ["kd:82450","차도","chado","roadway",4,"transport","noun"],
  ["kd:14376","덧붙이다","deotbuchida","to add (on)",4,"general","verb"],
  ["kd:14480","별명","byeolmyeong","nickname",4,"talking","noun"],
  ["kd:79689","찡그리다","jjinggeurida","to grimace",4,"everyday-verbs","verb"],
  ["kd:15640","비치다","bichida","to be reflected",4,"general","verb"],
  ["kd:14520","보장","bojang","guarantee",4,"social","noun"],
  ["kd:25700","경비","gyeongbi","expenses / cost",4,"shopping","noun"],
  ["kd:26662","우정","ujeong","friendship",4,"feelings","noun"],
  ["kd:66554","악화","akhwa","worsening",4,"how-much","noun"],
  ["kd:26624","욕","yok","swear word (insult)",4,"talking","noun"],
  ["kd:15780","개선","gaeseon","improvement",4,"social","noun"],
  ["kd:81941","통행","tonghaeng","passage (traffic)",4,"transport","noun"],
  ["kd:68637","온천","oncheon","hot spring",4,"city","noun"],
  ["kd:15804","거꾸로","geokkuro","upside down / backward",4,"directions","adverb"],
  ["kd:73056","인심","insim","generosity (kindness)",4,"feelings","noun"],
  ["kd:14325","양심","yangsim","conscience",4,"feelings","noun"],
  ["kd:63524","소나기","sonagi","rain shower",4,"weather","noun"],
  ["kd:37224","찢다","jjitda","to tear",4,"daily-routine|everyday-verbs","verb"],
  ["kd:60122","부끄러움","bukkeureoum","shyness",4,"feelings","noun"],
  ["kd:25141","일생","ilsaeng","lifetime",4,"social","noun"],
  ["kd:89165","희생","hisaeng","sacrifice",4,"social","noun"],
  ["kd:41923","다행스럽다","dahaengseureopda","fortunate",4,"feelings","adjective"],
  ["kd:28127","치다","chida","to strike (of weather)",4,"weather","verb"],
  ["kd:28580","논쟁","nonjaeng","debate",4,"talking","noun"],
  ["kd:15831","스치다","seuchida","to brush past",4,"everyday-verbs","verb"],
  ["kd:61641","사용법","sayongbeop","instructions for use",4,"general","noun"],
  ["kd:64528","다녀가다","danyeogada","to drop by",4,"everyday-verbs","verb"],
  ["kd:75614","정착","jeongchak","settling down",4,"home","noun"],
  ["kd:79353","청혼","cheonghon","marriage proposal",4,"daily-life","noun"],
  ["kd:24944","천장","cheonjang","ceiling",4,"home","noun"],
  ["kd:58028","뒤떨어지다","dwitteoreojida","to fall behind",4,"time","verb"],
  ["kd:25350","청하다","cheonghada","to request",4,"social","verb"],
  ["kd:87313","확","hwak","suddenly (with force)",4,"describing","adverb"],
  ["kd:55697","면도","myeondo","shave",4,"appearance","noun"],
  ["kd:86421","호기심","hogisim","curiosity",4,"feelings","noun"],
  ["kd:27830","출연","churyeon","appearance (on TV)",4,"arts","noun"],
  ["kd:87590","화장","hwajang","makeup (putting on)",4,"appearance","noun"],
  ["kd:72127","초보","chobo","beginner level",4,"thinking","noun"],
  ["kd:15409","문득","mundeuk","suddenly",4,"thinking","adverb"],
  ["kd:76867","지원","jiwon","application (applying)",4,"social","noun"],
  ["kd:86999","헤매다","hemaeda","to wander (get lost)",4,"transport","verb"],
  ["kd:31768","정치인","jeongchiin","politician",4,"society","noun"],
  ["kd:15806","바람직하다","baramjikada","desirable",4,"personality","adjective"],
  ["kd:31705","절망","jeolmang","despair",4,"feelings","noun"],
  ["kd:75442","정신없다","jeongsineopda","hectic / out of it",4,"describing|social","adjective"],
  ["kd:31746","정면","jeongmyeon","front (facing)",4,"directions","noun"],
  ["kd:28582","농부","nongbu","farmer",4,"jobs","noun"],
  ["kd:14091","열리다","yeollida","to bear fruit",4,"daily-routine|everyday-verbs","verb"],
  ["kd:16133","명확하다","myeonghwakada","clear (precise)",4,"how-much","adjective"],
  ["kd:80522","초록","chorok","green",4,"colors","noun"],
  ["kd:72241","양","yang","both",4,"numbers","determiner"],
  ["kd:15467","밤새","bamsae","overnight",4,"time","noun"],
  ["kd:54012","동","dong","neighborhood",4,"home","noun"],
  ["kd:14024","연주","yeonju","musical performance",4,"music","noun"],
  ["kd:60123","부끄러워하다","bukkeureowohada","to feel ashamed",4,"feelings","verb"],
  ["kd:91361","실업","sireop","unemployment",4,"jobs","noun"],
  ["kd:27125","고전","gojeon","classic(s)",4,"arts","noun"],
  ["kd:67779","연탄","yeontan","coal briquette",4,"home","noun"],
  ["kd:69863","원만하다","wonmanhada","easygoing",4,"personality","adjective"],
  ["kd:17975","이념","inyeom","ideology",4,"thinking","noun"],
  ["kd:50880","둘레","dulle","circumference",4,"describing","noun"],
  ["kd:82627","틀림없이","teullimeopssi","surely",4,"how-much","adverb"],
  ["kd:47488","대조","daejo","comparison (check)",4,"how-much","noun"],
  ["kd:14028","연합","yeonhap","alliance",4,"society","noun"],
  ["kd:14733","도로","doro","back (again)",4,"time","adverb"],
  ["kd:16556","날카롭다","nalkaropda","sharp",4,"describing","adjective"],
  ["kd:81742","장하다","janghada","admirable",4,"feelings","adjective"],
  ["kd:28157","코스","koseu","course (route)",4,"how-much","noun"],
  ["kd:76164","진학","jinhak","going on to higher school",4,"school","noun"],
  ["kd:26309","부딪히다","budichida","to get bumped",4,"hospital","verb"],
  ["kd:67401","뒷산","dwisan","hill behind (the house)",4,"landscape","noun"],
  ["kd:24109","이내","inae","within",4,"how-much","noun"],
  ["kd:23550","연고","yeongo","ointment",4,"hospital","noun"],
  ["kd:22160","외과","oegwa","surgery (department)",4,"hospital","noun"],
  ["kd:26136","중독","jungdok","addiction / poisoning",4,"hospital","noun"],
  ["kd:13999","신념","sinnyeom","belief / conviction",4,"thinking","noun"],
  ["kd:62679","서럽다","seoreopda","sad (sorrowful)",4,"feelings","adjective"],
  ["kd:25001","저러다","jeoreoda","to do like that",4,"little-words","verb"],
  ["kd:27668","곤란","gollan","difficulty / trouble",4,"social","noun"],
  ["kd:26505","부품","bupum","part (component)",4,"home","noun"],
  ["kd:49872","들리다","deullida","to come down with",4,"hospital","verb"],
  ["kd:15416","물가","mulga","prices (cost of living)",4,"shopping","noun"],
  ["kd:55659","무시","musi","ignoring",4,"feelings","noun"],
  ["kd:49229","세트","seteu","set",4,"home","noun"],
  ["kd:24082","교훈","gyohun","lesson / moral",4,"school","noun"],
  ["kd:63860","소요","soyo","requirement (time)",4,"how-much","noun"],
  ["kd:69987","월드컵","woldeukeop","World Cup",4,"sports","noun"],
  ["kd:48639","동일","dong-il","sameness",4,"describing","noun"],
  ["kd:24993","이제야","ijeya","only now",4,"time","adverb"],
  ["kd:14020","연애","yeonae","dating",4,"daily-life","noun"],
  ["kd:18385","고층","gocheung","high floor / high-rise",4,"describing","noun"],
  ["kd:73227","홈페이지","hompeiji","website (homepage)",4,"technology","noun"],
  ["kd:67635","염색","yeomsaek","dyeing (hair)",4,"appearance","noun"],
  ["kd:13968","시야","siya","field of vision",4,"thinking","noun"],
  ["kd:84234","표지판","pyojipan","signpost",4,"transport","noun"],
  ["kd:26636","용서","yongseo","forgiveness",4,"social","noun"],
  ["kd:62155","삭제","sakje","deletion",4,"daily-routine","noun"],
  ["kd:15929","매장","maejang","store (sales floor)",4,"city","noun"],
  ["kd:83695","폭포","pokpo","waterfall",4,"landscape","noun"],
  ["kd:13985","시합","sihap","match / game",4,"sports|social","noun"],
  ["kd:72489","인용","inyong","quotation",4,"school","noun"],
  ["kd:15164","엊그제","eotgeuje","a few days ago",4,"time","adverb"],
  ["kd:28383","달래다","dallaeda","to soothe",4,"talking","verb"],
  ["kd:83168","소문나다","somunnada","to become known",4,"talking","verb"],
  ["kd:14472","변명","byeonmyeong","excuse",4,"talking","noun"],
  ["kd:80035","집세","jipse","rent",4,"shopping","noun"],
  ["kd:45007","설치","seolchi","installation",4,"social","noun"],
  ["kd:29734","만","man","full (exact years)",4,"numbers","determiner"],
  ["kd:15663","사설","saseol","editorial",4,"talking","noun"],
  ["kd:25367","체조","chejo","gymnastics",4,"sports","noun"],
  ["kd:65351","수속","susok","procedure (paperwork)",4,"society","noun"],
  ["kd:83772","지혜롭다","jihyeropda","wise",4,"thinking","adjective"],
  ["kd:28162","크림","keurim","cream",4,"meals","noun"],
  ["kd:73698","작곡","jakgok","composition (music)",4,"music","noun"],
  ["kd:73476","이왕","iwang","since (now that)",4,"describing","adverb"],
  ["kd:16469","심판","simpan","referee / judgment",4,"jobs|sports","noun"],
  ["kd:37051","귀하다","gwihada","precious / rare",4,"describing","adjective"],
  ["kd:15904","배다","baeda","to soak in",4,"describing","verb"],
  ["kd:37219","긋다","geutda","to draw (a line)",4,"daily-routine|everyday-verbs","verb"],
  ["kd:27263","고집","gojip","stubbornness",4,"personality","noun"],
  ["kd:56067","묵묵히","mungmuki","silently (quietly)",4,"personality","adverb"],
  ["kd:15652","뽑히다","ppopida","to be pulled out",4,"hospital","verb"],
  ["kd:65015","수수료","susuryo","fee / commission",4,"shopping","noun"],
  ["kd:14481","별일","byeollil","something unusual",4,"social","noun"],
  ["kd:61615","살찌다","saljjida","to gain weight",4,"hospital","verb"],
  ["kd:14375","덜다","deolda","to reduce",4,"how-much","verb"],
  ["kd:28313","녹다","nokda","to melt",4,"weather","verb"],
  ["kd:56276","미련","miryeon","lingering attachment",4,"feelings","noun"],
  ["kd:15937","겁나다","geomnada","to be scared",4,"feelings","verb"],
  ["kd:31340","겉모습","geonmoseup","appearance",4,"appearance","noun"],
  ["kd:24003","광경","gwanggyeong","sight / scene",4,"hobbies","noun"],
  ["kd:51697","말끔히","malkkeumhi","neatly",4,"appearance","adverb"],
  ["kd:37075","그야말로","geuyamallo","truly / indeed",4,"feelings","adverb"],
  ["kd:75921","정직","jeongjik","honesty",4,"personality","noun"],
  ["kd:63598","성명","seongmyeong","full name",4,"social","noun"],
  ["kd:91124","타다","tada","to receive (a prize)",4,"social","verb"],
  ["kd:37185","쫓기다","jjotgida","to be chased",4,"social","verb"],
  ["kd:18340","골목길","golmokgil","alleyway",4,"transport","noun"],
  ["kd:85816","행하다","haenghada","to carry out",4,"social","verb"],
  ["kd:89849","그리","geuri","that way / so",4,"little-words","adverb"],
  ["kd:60303","비틀거리다","biteulgeorida","to stagger",4,"everyday-verbs","verb"],
  ["kd:16442","심사","simsa","evaluation / screening",4,"school","noun"],
  ["kd:34895","귀하","gwiha","Dear (formal title)",4,"little-words","noun"],
  ["kd:14942","두뇌","dunoe","brain (intellect)",4,"body","noun"],
  ["kd:41393","늦잠","neutjam","oversleeping",4,"daily-routine","noun"],
  ["kd:54969","멀미","meolmi","motion sickness",4,"hospital","noun"],
  ["kd:60970","불평등","bulpyeongdeung","inequality",4,"social","noun"],
  ["kd:37194","긁다","geukda","to scratch",4,"everyday-verbs","verb"],
  ["kd:78203","차비","chabi","travel fare",4,"shopping","noun"],
  ["kd:14022","연인","yeonin","lovers (couple)",4,"people","noun"],
  ["kd:66778","알아맞히다","aramachida","to guess right",4,"thinking","verb"],
  ["kd:16267","끌리다","kkeullida","to be drawn / attracted",4,"general","verb"],
  ["kd:89055","한창","hanchang","peak / in full swing",4,"describing","noun"],
  ["kd:31792","제사","jesa","ancestral rite",4,"social","noun"],
  ["kd:68971","우편물","upyeonmul","mail (letters, parcels)",4,"talking","noun"],
  ["kd:67858","외할머니","oehalmeoni","grandma (mother’s side)",4,"family","noun"],
  ["kd:64458","성적표","seongjeokpyo","report card",4,"school","noun"],
  ["kd:71510","액세서리","aekseseori","accessories",4,"clothes","noun"],
  ["kd:47458","데다","deda","to get burned",4,"hospital","verb"],
  ["kd:45034","남북","nambuk","North and South (Korea)",4,"directions","noun"],
  ["kd:15938","맘대로","mamdaero","as one wants",4,"feelings","adverb"],
  ["kd:63190","선호","seonho","preference",4,"feelings","noun"],
  ["kd:60073","복통","boktong","stomachache",4,"hospital","noun"],
  ["kd:15307","못","mot","nail (metal)",4,"home","noun"],
  ["kd:87662","현실적","hyeonsiljeok","realistic",4,"describing","determiner"],
  ["kd:67624","연","yeon","year",4,"time","noun"],
  ["kd:62892","서운하다","seounhada","disappointed (hurt)",4,"feelings","adjective"],
  ["kd:74828","센티","senti","cm (centimeter)",4,"numbers","dependent noun"],
  ["kd:24866","잠그다","jamgeuda","to lock",4,"clothes","verb"],
  ["kd:84608","새다","saeda","to dawn (day breaks)",4,"time","verb"],
  ["kd:14440","번개","beongae","lightning",4,"weather","noun"],
  ["kd:68423","영원","yeong-won","eternity",4,"time","noun"],
  ["kd:54770","못나다","monnada","plain (unattractive)",4,"thinking","verb"],
  ["kd:23285","계층","gyecheung","class / social level",4,"time","noun"],
  ["kd:24001","관찰","gwanchal","observation",4,"social","noun"],
  ["kd:71202","잘살다","jalsalda","to be well-off",4,"social","verb"],
  ["kd:14137","예방","yebang","prevention",4,"hospital","noun"],
  ["kd:75874","졸업식","joreopsik","graduation ceremony",4,"social","noun"],
  ["kd:63256","설사","seolsa","diarrhea",4,"hospital","noun"],
  ["kd:64680","수돗물","sudonmul","tap water",4,"home","noun"],
  ["kd:14500","벌어지다","beoreojida","to widen (gap)",4,"appearance","verb"],
  ["kd:64085","소홀하다","soholhada","neglectful",4,"personality","adjective"],
  ["kd:16274","감다","gamda","to wind / to wrap",4,"everyday-verbs","verb"],
  ["kd:67696","여드름","yeodeureum","acne",4,"hospital","noun"],
  ["kd:15870","발자국","baljaguk","footprint",4,"general","noun"],
  ["kd:18686","공","gong","zero",4,"numbers","noun"],
  ["kd:87345","확보","hwakbo","securing",4,"social","noun"],
  ["kd:28060","고국","goguk","homeland",4,"society","noun"],
  ["kd:16237","앞장서다","apjangseoda","to take the lead",4,"time","verb"],
  ["kd:32535","기후","gihu","climate",4,"weather","noun"],
  ["kd:65897","승낙","seungnak","consent",4,"social","noun"],
  ["kd:32546","까다","kkada","to peel",4,"cooking","verb"],
  ["kd:68480","완벽","wanbyeok","perfection",4,"thinking","noun"],
  ["kd:72129","총","chong","total",4,"how-much","determiner"],
  ["kd:67766","연주회","yeonjuhoe","concert",4,"city|music","noun"],
  ["kd:25019","저절로","jeojeollo","by itself",4,"describing","adverb"],
  ["kd:67493","연도","yeondo","year (calendar)",4,"time","noun"],
  ["kd:25027","인격","ingyeok","character (personality)",4,"personality","noun"],
  ["kd:31770","젖","jeot","breast milk",4,"body","noun"],
  ["kd:50942","드라이","deurai","drying (blow-dry)",4,"appearance","noun"],
  ["kd:15413","문화재","munhwajae","cultural heritage",4,"arts","noun"],
  ["kd:21161","불리다","bullida","to soak (in water)",4,"cooking","verb"],
  ["kd:28483","겨울철","gyeoulcheol","wintertime",4,"seasons","noun"],
  ["kd:24492","구분","gubun","division / sorting",4,"thinking","noun"],
  ["kd:25315","철저히","cheoljeohi","thoroughly",4,"how-much","adverb"],
  ["kd:14164","간지럽다","ganjireopda","ticklish",4,"describing","adjective"],
  ["kd:22147","완성","wanseong","completion",4,"how-much","noun"],
  ["kd:66280","신혼부부","sinhonbubu","newlyweds",4,"social","noun"],
  ["kd:16718","쓸다","sseulda","to sweep",4,"home","verb"],
  ["kd:83423","제외","je-oe","exclusion",4,"social","noun"],
  ["kd:81240","콘도","kondo","condo (resort)",4,"home|travel","noun"],
  ["kd:83663","폭우","pogu","heavy rain",4,"weather","noun"],
  ["kd:16738","씌우다","ssiuda","to put on (someone)",4,"clothes","verb"],
  ["kd:63567","세일","seil","sale",4,"daily-routine","noun"],
  ["kd:15829","스위치","seuwichi","switch",4,"home","noun"],
  ["kd:86627","호박","hobak","pumpkin",4,"vegetables","noun"],
  ["kd:37207","금액","geumaek","amount (of money)",4,"shopping","noun"],
  ["kd:17756","계약금","gyeyakgeum","down payment",4,"shopping","noun"],
  ["kd:83056","평화롭다","pyeonghwaropda","peaceful",4,"society","adjective"],
  ["kd:26525","깨","kkae","sesame seed",4,"cooking","noun"],
  ["kd:89221","후추","huchu","black pepper",4,"cooking","noun"],
  ["kd:16475","상상력","sangsangnyeok","imaginative power",4,"thinking","noun"],
  ["kd:89943","저만큼","jeomankeum","that much (that far)",4,"how-much","adverb"],
  ["kd:78726","처방전","cheobangjeon","prescription slip",4,"hospital","noun"],
  ["kd:24591","조명","jomyeong","lighting",4,"home","noun"],
  ["kd:32498","기둥","gidung","pillar / column",4,"home","noun"],
  ["kd:71131","이곳저곳","igotjeogot","here and there",4,"city","noun"],
  ["kd:14257","당분간","dangbungan","for the time being",4,"time","adverb"],
  ["kd:72037","책가방","chaekgabang","school bag",4,"school","noun"],
  ["kd:75370","종아리","jong-ari","calf (leg)",4,"body","noun"],
  ["kd:37178","쫓겨나다","jjotgyeonada","to be kicked out",4,"everyday-verbs","verb"],
  ["kd:14438","뱉다","baetda","to spit out",4,"everyday-verbs","verb"],
  ["kd:40387","느긋하다","neugeutada","relaxed",4,"personality","adjective"],
  ["kd:63017","섭씨","seopssi","Celsius",4,"weather","noun"],
  ["kd:26006","줄곧","julgot","all along",4,"time","adverb"],
  ["kd:49238","소비","sobi","consumption",4,"shopping","noun"],
  ["kd:66227","싫증","siljeung","weariness (fed up)",4,"feelings","noun"],
  ["kd:84302","하도","hado","so much",4,"how-much","adverb"],
  ["kd:68810","운동선수","undongseonsu","athlete",4,"jobs|sports","noun"],
  ["kd:21086","분리","bulli","separation",4,"social","noun"],
  ["kd:30407","결혼식장","gyeolhonsikjang","wedding hall",4,"social","noun"],
  ["kd:50111","리본","ribon","ribbon",4,"clothes","noun"],
  ["kd:14479","별도","byeoldo","separate one",4,"general","noun"],
  ["kd:32511","기술자","gisulja","technician / engineer",4,"jobs","noun"],
  ["kd:49265","타고나다","tagonada","to be born with",4,"thinking","verb"],
  ["kd:30423","겸손","gyeomson","modesty",4,"personality","noun"],
  ["kd:15974","매번","maebeon","every time",4,"time","adverb"],
  ["kd:17466","양산","yangsan","parasol",4,"clothes","noun"],
  ["kd:81564","쾌적하다","kwaejeokada","pleasant (comfortable)",4,"home","adjective"],
  ["kd:14105","영향력","yeonghyangnyeok","influence (power)",4,"thinking","noun"],
  ["kd:56614","발등","baldeung","top of the foot",4,"body","noun"],
  ["kd:14124","실체","silche","true nature",4,"describing","noun"],
  ["kd:67549","연봉","yeonbong","annual salary",4,"shopping","noun"],
  ["kd:31740","정기","jeonggi","regular (periodic)",4,"time","noun"],
  ["kd:73979","잼","jaem","jam",4,"cooking","noun"],
  ["kd:36864","굽히다","gupida","to bend",4,"everyday-verbs","verb"],
  ["kd:55725","매점","maejeom","snack bar (kiosk)",4,"city","noun"],
  ["kd:14805","동부","dongbu","eastern part",4,"city","noun"],
  ["kd:72051","이름표","ireumpyo","name tag",4,"directions","noun"],
  ["kd:15881","사소하다","sasohada","trivial",4,"how-much","adjective"],
  ["kd:65069","스타킹","seutaking","stockings",4,"clothes","noun"],
  ["kd:16302","나란히","naranhi","side by side",4,"time","adverb"],
  ["kd:18787","고요","goyo","stillness / silence",4,"social","noun"],
  ["kd:15763","미처","micheo","in advance",4,"thinking","adverb"],
  ["kd:71801","응원","eung-won","cheering",4,"sports|social","noun"],
  ["kd:15030","등장","deungjang","appearance (entrance)",4,"daily-life","noun"],
  ["kd:30242","견학","gyeonhak","field trip",4,"school","noun"],
  ["kd:15486","방지","bangji","prevention",4,"general","noun"],
  ["kd:70826","적어지다","jeogeojida","to become less",4,"how-much","verb"],
  ["kd:66915","아침밥","achimbap","breakfast",4,"meals","noun"],
  ["kd:31693","전용","jeonyong","exclusive use",4,"general","noun"],
  ["kd:70794","자가용","jagayong","private car",4,"transport","noun"],
  ["kd:16213","간신히","gansinhi","barely",4,"personality","adverb"],
  ["kd:57236","맞히다","machida","to guess right",4,"school","verb"],
  ["kd:15880","밝혀내다","balkyeonaeda","to find out",4,"thinking","verb"],
  ["kd:24633","종교적","jonggyojeok","religious",4,"describing","determiner"],
  ["kd:27743","증가","jeungga","increase",4,"how-much","noun"],
  ["kd:65373","술자리","suljari","drinking gathering",4,"restaurant","noun"],
  ["kd:14138","오로지","oroji","solely",4,"how-much","adverb"],
  ["kd:63744","소방서","sobangseo","fire station",4,"city","noun"],
  ["kd:32494","기대다","gidaeda","to lean on",4,"everyday-verbs","verb"],
  ["kd:72435","한둘","handul","one or two",4,"numbers","numeral"],
  ["kd:84357","학부모","hakbumo","parents (of students)",4,"school","noun"],
  ["kd:26750","위아래","wiarae","up and down",4,"directions","noun"],
  ["kd:74479","재떨이","jaetteori","ashtray",4,"home","noun"],
  ["kd:14588","어지럽다","eojireopda","dizzy",4,"describing","adjective"],
  ["kd:41120","넓이","neolbi","area / width",4,"describing","noun"],
  ["kd:91829","보수","bosu","pay / remuneration",4,"shopping","noun"],
  ["kd:65054","스커트","seukeoteu","skirt",4,"clothes","noun"],
  ["kd:32493","기다","gida","to crawl",4,"everyday-verbs","verb"],
  ["kd:27116","유물","yumul","relic",4,"arts","noun"],
  ["kd:83568","푸다","puda","to scoop (ladle)",4,"cooking","verb"],
  ["kd:25345","청소기","cheongsogi","vacuum cleaner",4,"home","noun"],
  ["kd:15095","억울하다","eogulhada","unfair (feel wronged)",4,"feelings","adjective"],
  ["kd:28393","끼","kki","(counter) meals",4,"numbers","noun"],
  ["kd:36860","굳다","gutda","to harden",4,"describing","verb"],
  ["kd:15196","뛰어넘다","ttwieoneomda","to jump over",4,"everyday-verbs","verb"],
  ["kd:57954","대변","daebyeon","stool (feces)",4,"hospital","noun"],
  ["kd:15920","걷다","geotda","to roll up / to fold up",4,"everyday-verbs","verb"],
  ["kd:15729","비판적","bipanjeok","critical",4,"personality","determiner"],
  ["kd:14143","예비","yebi","reserve (preliminary)",4,"school","noun"],
  ["kd:62304","샴푸","syampu","shampoo",4,"home","noun"],
  ["kd:14130","예감","yegam","hunch",4,"thinking","noun"],
  ["kd:47487","데치다","dechida","to blanch",4,"cooking","verb"],
  ["kd:31799","제약","jeyak","restriction",4,"social","noun"],
  ["kd:15825","숨지다","sumjida","to die",4,"everyday-verbs","verb"],
  ["kd:26205","오","o","oh",4,"feelings|phrases","interjection"],
  ["kd:28550","내주다","naejuda","to hand over / to give",4,"social","verb"],
  ["kd:24035","육체적","yukchejeok","physical (bodily)",4,"describing","determiner"],
  ["kd:14452","뛰어내리다","ttwieonaerida","to jump down",4,"everyday-verbs","verb"],
  ["kd:90786","좌회전","jwahoejeon","left turn",4,"directions","noun"],
  ["kd:28390","담","dam","wall (fence)",4,"home","noun"],
  ["kd:14341","대사","daesa","ambassador",4,"society","noun"],
  ["kd:49223","세로","sero","vertical length",4,"describing","noun"],
  ["kd:16009","비웃다","biutda","to sneer at",4,"talking","verb"],
  ["kd:28371","단독","dandok","solo (independent)",4,"time","noun"],
  ["kd:55423","멜로디","mellodi","melody",4,"music","noun"],
  ["kd:80858","토의","toui","discussion",4,"talking","noun"],
  ["kd:24528","불행","bulhaeng","unhappiness",4,"social","noun"],
  ["kd:60585","빨개지다","ppalgaejida","to turn red",4,"colors","verb"],
  ["kd:15308","못되다","motdoeda","mean (nasty)",4,"personality","adjective"],
  ["kd:87810","회","hoe","raw fish",4,"korean-food|sea","noun"],
  ["kd:24988","이자","ija","interest (on money)",4,"shopping","noun"],
  ["kd:65762","시험지","siheomji","test paper",4,"school","noun"],
  ["kd:85149","해당","haedang","applicable (relevant)",4,"describing","noun"],
  ["kd:14027","연하다","yeonhada","pale (color)",4,"colors","adjective"],
  ["kd:14283","액수","aeksu","amount (of money)",4,"shopping","noun"],
  ["kd:26139","중반","jungban","middle stage",4,"time","noun"],
  ["kd:83327","상하","sangha","top and bottom",4,"directions","noun"],
  ["kd:24902","창조","changjo","creation",4,"arts","noun"],
  ["kd:61531","삐다","ppida","to sprain",4,"hospital","verb"],
  ["kd:36857","군","gun","county",4,"city","noun"],
  ["kd:73699","작곡가","jakgokga","composer",4,"arts","noun"],
  ["kd:32497","기독교","gidokgyo","Christianity",4,"society","noun"],
  ["kd:36203","굽","gup","heel (of a shoe)",4,"clothes","noun"],
  ["kd:66415","안색","ansaek","complexion",4,"appearance","noun"],
  ["kd:49241","소수","sosu","minority",4,"numbers","noun"],
  ["kd:14991","뒤따르다","dwittareuda","to follow (behind)",4,"time","verb"],
  ["kd:16434","심리적","simnijeok","psychological",4,"feelings","determiner"],
  ["kd:24547","붙들다","butdeulda","to hold on to",4,"everyday-verbs","verb"],
  ["kd:90754","식중독","sikjungdok","food poisoning",4,"hospital","noun"],
  ["kd:16607","서명","seomyeong","signature",4,"jobs","noun"],
  ["kd:61162","뽀뽀","ppoppo","kiss (peck)",4,"hospital","noun"],
  ["kd:81920","퍽","peok","quite",4,"how-much","adverb"],
  ["kd:14001","신부","sinbu","Catholic priest",4,"society","noun"],
  ["kd:34811","구르다","gureuda","to roll",4,"everyday-verbs","verb"],
  ["kd:64991","숙박","sukbak","lodging (staying)",4,"home|travel","noun"],
  ["kd:14002","담당자","damdangja","person in charge",4,"people","noun"],
  ["kd:58248","변덕스럽다","byeondeokseureopda","fickle",4,"personality","adjective"],
  ["kd:28561","넘겨주다","neomgyeojuda","to hand over",4,"social","verb"],
  ["kd:26231","계산대","gyesandae","checkout counter",4,"shopping","noun"],
  ["kd:14004","답변","dapbyeon","response",4,"talking","noun"],
  ["kd:32552","깔끔하다","kkalkkeumhada","neat / tidy",4,"personality","adjective"],
  ["kd:59443","보완","bowan","complement",4,"social","noun"],
  ["kd:24076","의복","uibok","clothes (formal term)",4,"clothes","noun"],
  ["kd:15879","건네다","geonneda","to hand over",4,"social","verb"],
  ["kd:14087","실망","silmang","disappointment",4,"feelings","noun"],
  ["kd:65695","시청","sicheong","watching (TV)",4,"arts","noun"],
  ["kd:15683","비롯되다","birotdoeda","to originate",4,"general","verb"],
  ["kd:85210","핑계","pinggye","excuse",4,"talking","noun"],
  ["kd:29021","짐작","jimjak","guess",4,"thinking","noun"],
  ["kd:54741","몸살","momsal","body aches (flu-like)",4,"hospital","noun"],
  ["kd:14023","연장","yeonjang","extension",4,"time","noun"],
  ["kd:52757","띠","tti","belt (band)",4,"home","noun"],
  ["kd:52761","띠","tti","zodiac sign",4,"arts","noun"],
  ["kd:15434","갈수록","galsurok","more and more",4,"time","adverb"],
  ["kd:25359","체력","cheryeok","physical strength",4,"thinking","noun"],
  ["kd:64346","소금물","sogeummul","salt water",4,"cooking","noun"],
  ["kd:28419","내다보다","naedaboda","to look out",4,"everyday-verbs","verb"],
  ["kd:58211","벽지","byeokji","wallpaper",4,"home","noun"],
  ["kd:64519","개나리","gaenari","forsythia",4,"plants","noun"],
  ["kd:25091","전개","jeongae","development (unfolding)",4,"arts","noun"],
  ["kd:66785","알차다","alchada","substantial",4,"how-much","adjective"],
  ["kd:25403","공공","gonggong","public",4,"city","noun"],
  ["kd:32549","까먹다","kkameokda","to forget",4,"cooking|thinking","verb"],
  ["kd:38195","꼼꼼히","kkomkkomhi","carefully / thoroughly",4,"personality","adverb"],
  ["kd:57998","밟히다","balpida","to be stepped on",4,"everyday-verbs","verb"],
  ["kd:56011","몰라보다","mollaboda","to fail to recognize",4,"thinking","verb"],
  ["kd:66734","액자","aekja","picture frame",4,"home","noun"],
  ["kd:87244","확장","hwakjang","extension (widening)",4,"how-much","noun"],
  ["kd:44140","달성","dalseong","achievement",4,"social","noun"],
  ["kd:15936","검토","geomto","review / examination",4,"jobs","noun"],
  ["kd:15441","바로잡다","barojapda","to correct",4,"thinking","verb"],
  ["kd:24084","의식","uisik","ceremony",4,"social","noun"],
  ["kd:25681","봉사","bongsa","volunteer service",4,"daily-life","noun"],
  ["kd:71495","음악회","eumakhoe","concert",4,"city|music","noun"],
  ["kd:14647","꽉","kkwak","tightly / fully",4,"clothes","adverb"],
  ["kd:25543","총리","chongni","prime minister",4,"society","noun"],
  ["kd:36266","그래프","geuraepeu","graph",4,"school","noun"],
  ["kd:15953","승진","seungjin","promotion (at work)",4,"jobs","noun"],
  ["kd:18684","개최","gaechoe","hosting (an event)",4,"social","noun"],
  ["kd:15737","개미","gaemi","ant",4,"animals","noun"],
  ["kd:49506","당첨","dangcheom","winning (a lottery)",4,"social","noun"],
  ["kd:70083","유일","yu-il","only one",4,"describing","noun"],
  ["kd:25503","곧장","gotjang","straight / directly",4,"describing","adverb"],
  ["kd:58541","베란다","beranda","veranda",4,"home","noun"],
  ["kd:28370","단단하다","dandanhada","hard (solid)",4,"describing","adjective"],
  ["kd:15648","빼앗기다","ppaeatgida","to be taken away",4,"hospital","verb"],
  ["kd:57167","반영","banyeong","reflection (applying)",4,"thinking","noun"],
  ["kd:15323","무려","muryeo","as many as",4,"numbers","adverb"],
  ["kd:13964","시멘트","simenteu","cement",4,"home","noun"],
  ["kd:28584","농산물","nongsanmul","farm produce",4,"shopping","noun"],
  ["kd:40705","녹음기","nogeumgi","voice recorder",4,"home","noun"],
  ["kd:23410","눈동자","nundongja","pupil (of the eye)",4,"body","noun"],
  ["kd:36243","그네","geune","swing",4,"hobbies","noun"],
  ["kd:16005","안되다","andoeda","pitiful (feel sorry)",4,"thinking","adjective"],
  ["kd:88633","표시","pyosi","marking (sign)",4,"talking","noun"],
  ["kd:15491","배구","baegu","volleyball",4,"sports","noun"],
  ["kd:37147","그토록","geutorok","so much / that much",4,"how-much","adverb"],
  ["kd:62772","상영","sang-yeong","screening (of a film)",4,"arts","noun"],
  ["kd:88645","품질","pumjil","quality (of goods)",4,"general","noun"],
  ["kd:68975","우편함","upyeonham","mailbox (at home)",4,"talking","noun"],
  ["kd:21134","불가피하다","bulgapihada","inevitable",4,"social","adjective"],
  ["kd:25470","초청장","chocheongjang","invitation letter",4,"social","noun"],
  ["kd:16345","가르다","gareuda","to divide / to cut",4,"general","verb"],
  ["kd:71920","의외","uioe","unexpectedness",4,"thinking","noun"],
  ["kd:22154","외모","oemo","appearance (looks)",4,"appearance","noun"],
  ["kd:36371","구수하다","gusuhada","savory / earthy",4,"cooking","adjective"],
  ["kd:27932","지식인","jisigin","intellectual",4,"people","noun"],
  ["kd:69014","우회전","uhoejeon","right turn",4,"directions","noun"],
  ["kd:15723","비율","biyul","ratio",4,"how-much","noun"],
  ["kd:49302","통계","tonggye","statistics",4,"school","noun"],
  ["kd:67144","어휘","eohwi","vocabulary",4,"talking","noun"],
  ["kd:15087","딱딱하다","ttakttakada","stiff (hard)",4,"describing","adjective"],
  ["kd:85612","합계","hapgye","sum total",4,"how-much","noun"],
  ["kd:14335","대략","daeryak","approximately",4,"how-much","adverb"],
  ["kd:69157","외투","oetu","coat (outerwear)",4,"clothes","noun"],
  ["kd:24592","조미료","jomiryo","seasoning",4,"cooking","noun"],
  ["kd:24568","일자리","iljari","job",4,"jobs","noun"],
  ["kd:83935","창피","changpi","embarrassment",4,"feelings","noun"],
  ["kd:15399","가사","gasa","lyrics",4,"music","noun"],
  ["kd:26325","부정적","bujeongjeok","negative",4,"personality","determiner"],
  ["kd:37606","교포","gyopo","overseas Korean",4,"people","noun"],
  ["kd:32534","기획","gihoek","planning",4,"social","noun"],
  ["kd:91526","일체","ilche","entirely (not at all)",4,"how-much","adverb"],
  ["kd:15862","거품","geopum","bubbles / foam",4,"home","noun"],
  ["kd:19864","공공장소","gonggongjangso","public place",4,"city","noun"],
  ["kd:28302","나르다","nareuda","to carry",4,"home","verb"],
  ["kd:48236","되풀이","doepuri","repetition",4,"time","noun"],
  ["kd:24655","주관적","jugwanjeok","subjective",4,"personality","determiner"],
  ["kd:24957","재주","jaeju","talent / skill",4,"thinking","noun"],
  ["kd:67788","여유롭다","yeoyuropda","relaxed (leisurely)",4,"personality","adjective"],
  ["kd:25363","체온","che-on","body temperature",4,"describing","noun"],
  ["kd:70434","유람선","yuramseon","cruise ship",4,"transport","noun"],
  ["kd:14126","실컷","silkeot","to one’s heart’s content",4,"how-much","adverb"],
  ["kd:28347","다방","dabang","coffee shop (old-style)",4,"city","noun"],
  ["kd:90303","야근","yageun","overtime (night work)",4,"jobs","noun"],
  ["kd:24804","장례식","jangnyesik","funeral",4,"social","noun"],
  ["kd:77614","첫눈","cheonnun","first sight",4,"thinking","noun"],
  ["kd:24586","읽히다","ilkida","to be read",4,"daily-routine|everyday-verbs","verb"],
  ["kd:73103","읽히다","ilkida","to make someone read",4,"daily-routine|everyday-verbs","verb"],
  ["kd:24596","조절","jojeol","control / adjustment",4,"social","noun"],
  ["kd:65297","시외","sioe","outside the city",4,"home","noun"],
  ["kd:14623","말기","malgi","final stage",4,"time","noun"],
  ["kd:90652","오래오래","orae-orae","for a long, long time",4,"time","adverb"],
  ["kd:15807","만만하다","manmanhada","easy (to handle)",4,"personality","adjective"],
  ["kd:84694","포장지","pojangji","wrapping paper",4,"general","noun"],
  ["kd:15630","수면","sumyeon","sleep",4,"hospital","noun"],
  ["kd:51702","말다툼","maldatum","quarrel",4,"talking","noun"],
  ["kd:24847","이룩하다","irukada","to accomplish",4,"thinking","verb"],
  ["kd:16444","상","sang","table (for meals)",4,"cooking|restaurant","noun"],
  ["kd:65120","시부모","sibumo","parents-in-law (husband’s)",4,"family","noun"],
  ["kd:68281","왕복","wangbok","round trip",4,"transport|travel","noun"],
  ["kd:14372","더욱이","deougi","besides",4,"how-much","adverb"],
  ["kd:40095","노랑","norang","yellow (color)",4,"colors","noun"],
  ["kd:91572","점퍼","jeompeo","jumper (casual jacket)",4,"clothes","noun"],
  ["kd:47420","덕택","deoktaek","favor (thanks to)",4,"social","noun"],
  ["kd:49273","탄생","tansaeng","birth",4,"daily-life","noun"],
  ["kd:57689","밥솥","bapsot","rice cooker",4,"cooking","noun"],
  ["kd:14754","아울러","aulleo","in addition",4,"little-words","adverb"],
  ["kd:91754","졸업생","joreopsaeng","graduate",4,"school","noun"],
  ["kd:14094","실습","silseup","practical training",4,"school","noun"],
  ["kd:60210","분실","bunsil","loss (losing sth)",4,"social","noun"],
  ["kd:15637","수없이","sueopssi","countless times",4,"how-much","adverb"],
  ["kd:74505","전자레인지","jeonjareinji","microwave oven",4,"cooking","noun"],
  ["kd:14025","연출","yeonchul","directing (production)",4,"arts","noun"],
  ["kd:75880","정육점","jeong-yukjeom","butcher shop",4,"city","noun"],
  ["kd:15725","묻히다","muchida","to stain (smear)",4,"general","verb"],
  ["kd:78115","채택","chaetaek","adoption (selection)",4,"social","noun"],
  ["kd:32486","기념","ginyeom","commemoration",4,"social","noun"],
  ["kd:71221","저녁때","jeonyeokttae","evening time",4,"time","noun"],
  ["kd:14093","열매","yeolmae","fruit (of a plant)",4,"plants","noun"],
  ["kd:70782","일등","ildeung","first place",4,"time","noun"],
  ["kd:26504","부친","buchin","father (formal)",4,"family","noun"],
  ["kd:24580","일치","ilchi","agreement / match",4,"social","noun"],
  ["kd:63967","손목시계","sonmoksigye","wristwatch",4,"clothes","noun"],
  ["kd:15643","빠뜨리다","ppatteurida","to drop (into)",4,"hospital","verb"],
  ["kd:60518","빈자리","binjari","vacant seat",4,"transport","noun"],
  ["kd:14649","꾸리다","kkurida","to pack / to manage",4,"home","verb"],
  ["kd:87616","화","hwa","Tue. (Tuesday)",4,"time","noun"],
  ["kd:63373","새집","saejip","new house",4,"home","noun"],
  ["kd:59493","볼거리","bolgeori","sight (attraction)",4,"hospital","noun"],
  ["kd:61695","상담원","sangdamwon","counselor",4,"jobs","noun"],
  ["kd:27106","육군","yukgun","army",4,"society","noun"],
  ["kd:57818","무더위","mudeowi","sweltering heat",4,"weather","noun"],
  ["kd:28344","다듬다","dadeumda","to trim",4,"everyday-verbs","verb"],
  ["kd:88438","휴양지","hyuyangji","resort",4,"city","noun"],
  ["kd:24639","종이컵","jong-ikeop","paper cup",4,"cooking","noun"],
  ["kd:84205","표준","pyojun","standard",4,"how-much","noun"],
  ["kd:75237","조","jo","trillion",4,"numbers","numeral"],
  ["kd:18659","곱하다","gopada","to multiply",4,"numbers","verb"],
  ["kd:24589","조르다","joreuda","to pester",4,"talking","verb"],
  ["kd:24599","조정","jojeong","adjustment",4,"shopping","noun"],
  ["kd:16730","쓸데없다","sseuldeeopda","useless",4,"describing","adjective"],
  ["kd:72173","큰길","keungil","main road",4,"transport","noun"],
  ["kd:25398","초반","choban","early stage",4,"time","noun"],
  ["kd:16745","씻기다","ssitgida","to be washed",4,"home","verb"],
  ["kd:62588","생략","saengnyak","omission",4,"how-much","noun"],
  ["kd:47477","대접","daejeop","hospitality",4,"social","noun"],
  ["kd:61296","사진관","sajingwan","photo studio",4,"city","noun"],
  ["kd:63246","설명서","seolmyeongseo","manual (instructions)",4,"talking","noun"],
  ["kd:31773","제공","jegong","provision / offer",4,"general","noun"],
  ["kd:38594","국외","gugoe","abroad / overseas",4,"city","noun"],
  ["kd:15677","살림","sallim","housekeeping",4,"home","noun"],
  ["kd:25414","초보자","choboja","beginner",4,"people","noun"],
  ["kd:14423","때","ttae","dirt (grime)",4,"home","noun"],
  ["kd:15799","순위","sunwi","ranking",4,"time","noun"],
  ["kd:82890","퇴직","toejik","retirement",4,"social","noun"],
  ["kd:57957","발표회","balpyohoe","recital / showcase",4,"social","noun"],
  ["kd:14116","엿보다","yeotboda","to peek",4,"everyday-verbs","verb"],
  ["kd:19844","과속","gwasok","speeding",4,"transport","noun"],
  ["kd:27777","최신","choesin","the latest",4,"describing","noun"],
  ["kd:14005","닷새","datsae","five days",4,"time","noun"],
  ["kd:14010","연기자","yeongija","actor (performer)",4,"arts","noun"],
  ["kd:15304","가만있다","gamanitda","to stay still",4,"everyday-verbs","verb"],
  ["kd:31738","접하다","jeopada","to come across",4,"social","verb"],
  ["kd:76132","잔돈","jandon","change (money)",4,"shopping","noun"],
  ["kd:68153","외면","oemyeon","exterior (outside)",4,"describing","noun"],
  ["kd:33686","그림책","geurimchaek","picture book",4,"arts","noun"],
  ["kd:25127","전달","jeondal","delivery / conveying",4,"social","noun"],
  ["kd:16221","상대적","sangdaejeok","relative",4,"school","determiner"],
  ["kd:24826","이르다","ireuda","to tell (on someone)",4,"talking","verb"],
  ["kd:24899","이리저리","irijeori","this way and that",4,"directions","adverb"],
  ["kd:74274","재우다","jae-uda","to put to sleep",4,"everyday-verbs","verb"],
  ["kd:64977","수만","suman","tens of thousands",4,"numbers","numeral"],
  ["kd:26635","용도","yongdo","use / purpose",4,"general","noun"],
  ["kd:25064","인간적","inganjeok","humane",4,"personality","determiner"],
  ["kd:46803","두어","dueo","a couple of",4,"numbers","determiner"],
  ["kd:75503","조림","jorim","braised dish",4,"korean-food","noun"],
  ["kd:79772","추천서","chucheonseo","letter of recommendation",4,"social","noun"],
  ["kd:89266","후회","huhoe","regret",4,"feelings","noun"],
  ["kd:71392","의존","uijon","dependence",4,"social","noun"],
  ["kd:28385","달려들다","dallyeodeulda","to pounce on",4,"everyday-verbs","verb"],
  ["kd:14478","별다르다","byeoldareuda","special / unusual",4,"describing","adjective"],
  ["kd:77633","세탁물","setangmul","laundry (items)",4,"home","noun"],
  ["kd:15311","못지않다","motjianta","as good as",4,"how-much","adjective"],
  ["kd:72429","한국적","hangukjeok","Korean-style",4,"describing","determiner"],
  ["kd:86163","필수","pilsu","a must (essential)",4,"describing","noun"],
  ["kd:47546","대중교통","daejunggyotong","public transportation",4,"transport","noun"],
  ["kd:24923","책임감","chaegimgam","sense of responsibility",4,"feelings","noun"],
  ["kd:16201","간격","gangyeok","gap / interval",4,"directions","noun"],
  ["kd:83465","습하다","seupada","humid",4,"weather","adjective"],
  ["kd:37161","극히","geuki","extremely",4,"how-much","adverb"],
  ["kd:66879","앞머리","ammeori","bangs (hair)",4,"body","noun"],
  ["kd:40517","다리다","darida","to iron (clothes)",4,"home","verb"],
  ["kd:69179","왼편","oenpyeon","left-hand side",4,"directions","noun"],
  ["kd:32483","기구","gigu","tool / equipment",4,"general","noun"],
  ["kd:58768","배낭여행","baenangnyeohaeng","backpacking",4,"hobbies","noun"],
  ["kd:16014","앉히다","anchida","to seat (someone)",4,"hospital","verb"],
  ["kd:38111","기업가","gieopga","entrepreneur",4,"shopping","noun"],
  ["kd:22053","온라인","onrain","online",4,"technology","noun"],
  ["kd:32506","기본적","gibonjeok","basic / fundamental",4,"general","determiner"],
  ["kd:25029","적용","jeogyong","application (of rules)",4,"social","noun"],
  ["kd:83962","하숙","hasuk","boarding (lodging)",4,"home","noun"],
  ["kd:16006","안부","anbu","regards (how one is)",4,"social","noun"],
  ["kd:56520","바래다주다","baraedajuda","to see (someone) off",4,"social","verb"],
  ["kd:25128","일반인","ilbanin","ordinary person",4,"people","noun"],
  ["kd:21158","불러일으키다","bulleoireukida","to arouse",4,"social","verb"],
  ["kd:61644","사우나","sauna","sauna",4,"city","noun"],
  ["kd:60772","비상구","bisanggu","emergency exit",4,"home","noun"],
  ["kd:65251","슬리퍼","seullipeo","slippers",4,"clothes","noun"],
  ["kd:24653","주고받다","jugobatda","to exchange",4,"social","verb"],
  ["kd:40562","다운로드","daunrodeu","download",4,"technology","noun"],
  ["kd:14370","댐","daem","dam",4,"landscape","noun"],
  ["kd:23193","눈부시다","nunbusida","dazzling",4,"describing","adjective"],
  ["kd:23373","고등어","godeung-eo","mackerel",4,"cooking","noun"],
  ["kd:26651","우아하다","uahada","elegant",4,"personality","adjective"],
  ["kd:70982","여고","yeogo","girls’ high school",4,"school","noun"],
  ["kd:22019","오페라","opera","opera",4,"arts","noun"],
  ["kd:25597","고춧가루","gochugaru","red pepper powder",4,"cooking","noun"],
  ["kd:49272","탁자","takja","table",4,"home","noun"],
  ["kd:87604","화창하다","hwachanghada","sunny (clear)",4,"weather","adjective"],
  ["kd:15035","가치관","gachigwan","values",4,"thinking","noun"],
  ["kd:23776","기원","giwon","origin",4,"time","noun"],
  ["kd:14451","벌금","beolgeum","fine (penalty)",4,"society","noun"],
  ["kd:15872","사무소","samuso","office (public)",4,"city","noun"],
  ["kd:42182","단맛","danmat","sweet taste",4,"cooking","noun"],
  ["kd:87071","환하다","hwanhada","bright",4,"describing","adjective"],
  ["kd:90705","두드러지다","dudeureojida","to stand out",4,"general","verb"],
  ["kd:65295","수선","suseon","mending (clothes)",4,"clothes","noun"],
  ["kd:15174","여건","yeogeon","conditions",4,"general","noun"],
  ["kd:24031","교대","gyodae","shift / taking turns",4,"jobs","noun"],
  ["kd:79380","치수","chisu","measurements",4,"describing","noun"],
  ["kd:14470","변경","byeongyeong","change (modification)",4,"social","noun"],
  ["kd:60158","빗다","bitda","to comb",4,"appearance","verb"],
  ["kd:15588","속담","sokdam","proverb",4,"talking","noun"],
  ["kd:72622","일출","ilchul","sunrise",4,"weather","noun"],
  ["kd:15207","여럿","yeoreot","many (people)",4,"numbers","noun"],
  ["kd:27757","지금껏","jigeumkkeot","until now",4,"time","adverb"],
  ["kd:88095","후식","husik","dessert",4,"snacks","noun"],
  ["kd:63647","소독","sodok","disinfection",4,"hospital","noun"],
  ["kd:49304","통과","tonggwa","passing (approval)",4,"school","noun"],
  ["kd:64944","수량","suryang","quantity",4,"how-much","noun"],
  ["kd:15834","사나이","sanai","man (manly)",4,"people","noun"],
  ["kd:56641","미지근하다","mijigeunhada","lukewarm",4,"describing","adjective"],
  ["kd:37180","근본적","geunbonjeok","fundamental",4,"school","determiner"],
  ["kd:37251","착각","chakgak","mistaken belief",4,"thinking","noun"],
  ["kd:21822","건널목","geonneolmok","crossing (road, rail)",4,"transport","noun"],
  ["kd:15955","시각","sigak","time (point in time)",4,"time","noun"],
  ["kd:58535","배치","baechi","placement",4,"general","noun"],
  ["kd:64205","속눈썹","songnunsseop","eyelashes",4,"body","noun"],
  ["kd:24057","음주","eumju","drinking (alcohol)",4,"cooking","noun"],
  ["kd:64382","성숙","seongsuk","maturity",4,"appearance","noun"],
  ["kd:26140","중부","jungbu","central region",4,"city","noun"],
  ["kd:37245","차이점","chaijeom","point of difference",4,"how-much","noun"],
  ["kd:14471","변동","byeondong","fluctuation",4,"social","noun"],
  ["kd:24645","좌우","jwau","left and right",4,"directions","noun"],
  ["kd:77769","천주교","cheonjugyo","Catholicism",4,"society","noun"],
  ["kd:87056","흥분","heungbun","excitement",4,"feelings","noun"],
  ["kd:42812","널다","neolda","to hang out (laundry)",4,"home","verb"],
  ["kd:25134","인체","inche","human body",4,"body","noun"],
  ["kd:15231","뜻밖","tteutbak","unexpected (noun)",4,"thinking","noun"],
  ["kd:16122","면하다","myeonhada","to escape (be spared)",4,"social","verb"],
  ["kd:32138","결제","gyeolje","payment",4,"shopping","noun"],
  ["kd:89921","힘쓰다","himsseuda","to strive",4,"daily-routine|everyday-verbs","verb"],
  ["kd:16484","상점","sangjeom","store",4,"city","noun"],
  ["kd:81476","통","tong","(not) at all",4,"how-much","adverb"],
  ["kd:31805","제자리","jejari","original place",4,"directions","noun"],
  ["kd:37173","난로","nallo","heater / stove",4,"home","noun"],
  ["kd:15911","말투","maltu","way of speaking",4,"talking","noun"],
  ["kd:37390","권유","gwonyu","suggestion / invitation",4,"social","noun"],
  ["kd:15064","따님","ttanim","daughter (honorific)",4,"family","noun"],
  ["kd:24952","철","cheol","good sense (maturity)",4,"thinking","noun"],
  ["kd:60533","불균형","bulgyunhyeong","imbalance",4,"thinking","noun"],
  ["kd:14088","열기","yeolgi","heat (fever pitch)",4,"describing","noun"],
  ["kd:73044","인스턴트","inseuteonteu","instant (food)",4,"meals","noun"],
  ["kd:24094","의욕","uiyok","motivation / drive",4,"feelings","noun"],
  ["kd:25663","비기다","bigida","to tie (a game)",4,"hobbies","verb"],
  ["kd:15297","몰려오다","mollyeooda","to come in crowds",4,"everyday-verbs","verb"],
  ["kd:25686","경쟁력","gyeongjaengnyeok","competitiveness",4,"thinking","noun"],
  ["kd:14106","실장","siljang","office manager",4,"jobs","noun"],
  ["kd:60647","비상하다","bisanghada","extraordinary",4,"thinking","adjective"],
  ["kd:15145","가장","gajang","head of the family",4,"family","noun"],
  ["kd:71611","이기적","igijeok","selfish",4,"personality","determiner"],
  ["kd:16188","갑작스럽다","gapjakseureopda","sudden",4,"time","adjective"],
  ["kd:64137","세대","sedae","household",4,"numbers","noun"],
  ["kd:15766","막상","maksang","in reality",4,"thinking","adverb"],
  ["kd:36923","구조","gujo","rescue",4,"society","noun"],
  ["kd:27100","유머","yumeo","humor",4,"talking","noun"],
  ["kd:25148","일상적","ilsangjeok","routine",4,"social","determiner"],
  ["kd:22157","외로움","oeroum","loneliness",4,"feelings","noun"],
  ["kd:70788","일회용","ilhoeyong","disposable",4,"describing","noun"],
  ["kd:73459","입장료","ipjangnyo","admission fee",4,"shopping","noun"],
  ["kd:27948","지저분하다","jijeobunhada","messy",4,"home","adjective"],
  ["kd:56422","미성년자","miseongnyeonja","minor (underage person)",4,"people","noun"],
  ["kd:14285","야간","yagan","nighttime",4,"time","noun"],
  ["kd:91265","신중","sinjung","caution / prudence",4,"personality","noun"],
  ["kd:87687","허리띠","heoritti","belt",4,"clothes","noun"],
  ["kd:15786","밀리다","millida","to pile up (backlog)",4,"transport","verb"],
  ["kd:50103","리모컨","rimokeon","remote control",4,"home","noun"],
  ["kd:68107","옛날이야기","yennalliyagi","old tale",4,"talking","noun"],
  ["kd:24927","재생","jaesaeng","playback / regeneration",4,"describing","noun"],
  ["kd:40516","다리미","darimi","iron (for clothes)",4,"home","noun"],
  ["kd:28941","지출","jichul","expenditure",4,"shopping","noun"],
  ["kd:68391","오락실","oraksil","game arcade",4,"city","noun"],
  ["kd:15959","시기","sigi","period / time",4,"time","noun"],
  ["kd:70789","일회용품","ilhoeyongpum","disposable items",4,"home","noun"],
  ["kd:21083","분량","bullyang","amount",4,"how-much","noun"],
  ["kd:31701","절대","jeoldae","absolute (noun)",4,"how-much","noun"],
  ["kd:44187","담백하다","dambaekada","light (not greasy)",4,"cooking","adjective"],
  ["kd:64932","수리비","suribi","repair cost",4,"shopping","noun"],
  ["kd:44915","선진국","seonjinguk","developed country",4,"society","noun"],
  ["kd:57639","반창고","banchanggo","adhesive bandage",4,"hospital","noun"],
  ["kd:43495","구경거리","gugyeonggeori","attraction / spectacle",4,"hobbies","noun"],
  ["kd:14984","둘러싸이다","dulleossaida","to be surrounded",4,"hospital","verb"],
  ["kd:70869","점심때","jeomsimttae","lunchtime (midday)",4,"time","noun"],
  ["kd:15717","마음껏","ma-eumkkeot","to one’s heart’s content",4,"thinking","adverb"],
  ["kd:22026","오피스텔","opiseutel","studio apartment",4,"home","noun"],
  ["kd:49674","따르릉","ttareureung","ring-a-ling",4,"talking","adverb"],
  ["kd:15417","물결","mulgyeol","wave",4,"landscape","noun"],
  ["kd:27845","충고","chunggo","advice",4,"talking","noun"],
  ["kd:63751","소방차","sobangcha","fire truck",4,"transport","noun"],
  ["kd:24914","재다","jaeda","to measure",4,"general","verb"],
  ["kd:31703","절대적","jeoldaejeok","absolute",4,"describing","determiner"],
  ["kd:14748","도입","doip","introduction (adoption)",4,"time","noun"],
  ["kd:65776","승패","seungpae","win or loss",4,"sports","noun"],
  ["kd:39302","대","dae","(counter) cigarettes",4,"numbers","dependent noun"],
  ["kd:14334","대략","daeryak","outline (summary)",4,"how-much","noun"],
  ["kd:31756","정성","jeongseong","sincere effort (care)",4,"feelings","noun"],
  ["kd:88133","회비","hoebi","membership fee",4,"shopping","noun"],
  ["kd:28312","넘어오다","neomeooda","to come over",4,"thinking","verb"],
  ["kd:62957","선약","seonyak","prior engagement",4,"social","noun"],
  ["kd:16281","끝없다","kkeudeopda","endless",4,"time","adjective"],
  ["kd:66385","안내원","annaewon","guide (person)",4,"jobs|travel","noun"],
  ["kd:24074","교체","gyoche","replacement",4,"social","noun"],
  ["kd:37049","귀중하다","gwijunghada","precious / valuable",4,"feelings","adjective"],
  ["kd:19830","과소비","gwasobi","overspending",4,"shopping","noun"],
  ["kd:61014","뷔페","bwipe","buffet",4,"restaurant","noun"],
  ["kd:28109","뜻대로","tteutdaero","as one wishes",4,"thinking","adverb"],
  ["kd:41521","급증","geupjeung","surge / rapid increase",4,"how-much","noun"],
  ["kd:15832","만족","manjok","satisfaction",4,"feelings","noun"],
  ["kd:67772","연체","yeonche","overdue payment",4,"society","noun"],
  ["kd:89365","효과적","hyogwajeok","effective",4,"describing","determiner"],
  ["kd:81200","쿵","kung","thud",4,"general","adverb"],
  ["kd:25050","적응","jeogeung","adaptation",4,"social","noun"],
  ["kd:28556","냉동","naengdong","freezing",4,"cooking","noun"],
  ["kd:89036","환불","hwanbul","refund",4,"shopping","noun"],
  ["kd:23416","개다","gaeda","to fold (clothes)",4,"home","verb"],
  ["kd:83942","찾아뵙다","chajaboepda","to visit (humble)",4,"social","verb"],
  ["kd:15184","업다","eopda","to carry on one’s back",4,"everyday-verbs","verb"],
  ["kd:87000","헤아리다","hearida","to fathom (count)",4,"people","verb"],
  ["kd:68157","외박","oebak","staying out overnight",4,"daily-routine","noun"],
  ["kd:14490","보너스","boneoseu","bonus",4,"jobs","noun"],
  ["kd:52414","맞벌이","matbeori","dual income",4,"shopping","noun"],
  ["kd:27806","추측","chucheuk","speculation (guess)",4,"thinking","noun"],
  ["kd:83455","습도","seupdo","humidity",4,"weather","noun"],
  ["kd:44909","선전","seonjeon","propaganda / advertising",4,"society","noun"],
  ["kd:49222","세련되다","seryeondoeda","sophisticated",4,"appearance","adjective"],
  ["kd:81440","큰돈","keundon","big money",4,"shopping","noun"],
  ["kd:15072","따라다니다","ttaradanida","to follow around",4,"everyday-verbs","verb"],
  ["kd:86397","혜택","hyetaek","benefit",4,"social","noun"],
  ["kd:56456","물약","mullyak","liquid medicine",4,"hospital","noun"],
  ["kd:49258","소형","sohyeong","small size",4,"describing","noun"],
  ["kd:69119","외식","oesik","eating out",4,"cooking|restaurant","noun"],
  ["kd:85945","항의","hang-ui","protest",4,"talking","noun"],
  ["kd:72813","일석이조","ilseogijo","two birds with one stone",4,"general","noun"],
  ["kd:28545","내외","nae-oe","about / approximately",4,"numbers","noun"],
  ["kd:24950","재작년","jaejangnyeon","the year before last",4,"months","noun"],
  ["kd:63365","새엄마","saeeomma","stepmom",4,"family","noun"],
  ["kd:25284","공통점","gongtongjeom","common ground",4,"how-much","noun"],
  ["kd:27785","최소","choeso","minimum",4,"how-much","noun"],
  ["kd:15758","미니","mini","mini",4,"describing","noun"],
  ["kd:69860","원룸","wonrum","studio apartment",4,"home","noun"],
  ["kd:16217","상관없이","sanggwaneopssi","regardless",4,"general","adverb"],
  ["kd:15950","매달다","maedalda","to hang (something)",4,"clothes","verb"],
  ["kd:28938","지진","jijin","earthquake",4,"landscape","noun"],
  ["kd:52528","로그인","rogeu-in","log-in",4,"technology","noun"],
  ["kd:51577","말하기","malhagi","speaking",4,"talking","noun"],
  ["kd:87416","활짝","hwaljjak","wide (open)",4,"personality","adverb"],
  ["kd:48605","동요","dong-yo","children’s song",4,"music","noun"],
  ["kd:15797","바구니","baguni","basket",4,"cooking","noun"],
  ["kd:61299","사진첩","sajincheop","photo album",4,"hobbies","noun"],
  ["kd:87906","대여섯","daeyeoseot","about five or six",4,"numbers","numeral"],
  ["kd:56632","미장원","mijang-won","hair salon",4,"clothes","noun"],
  ["kd:16138","모범","mobeom","good example",4,"social","noun"],
  ["kd:24584","조기","jogi","early stage",4,"time","noun"],
  ["kd:27756","지극히","jigeuki","extremely",4,"personality","adverb"],
  ["kd:63247","설문지","seolmunji","questionnaire",4,"social","noun"],
  ["kd:14287","야단","yadan","scolding",4,"talking","noun"],
  ["kd:59673","보행자","bohaengja","pedestrian",4,"people","noun"],
  ["kd:15611","솟다","sotda","to soar",4,"describing","verb"],
  ["kd:24617","입맛","immat","appetite",4,"describing","noun"],
  ["kd:50037","등기","deunggi","registered mail",4,"talking","noun"],
  ["kd:25088","인정받다","injeongbatda","to be recognized",4,"social","verb"],
  ["kd:82317","파마","pama","perm",4,"appearance","noun"],
  ["kd:16219","간판","ganpan","sign / signboard",4,"home","noun"],
  ["kd:71908","이만","iman","this much (let’s stop)",4,"time","adverb"],
  ["kd:15875","사생활","sasaenghwal","private life",4,"social","noun"],
  ["kd:25658","붙잡히다","butjapida","to be caught",4,"hospital","verb"],
  ["kd:81865","통통하다","tongtonghada","chubby",4,"appearance","adjective"],
  ["kd:87568","홍수","hongsu","flood",4,"landscape","noun"],
  ["kd:73308","입금","ipgeum","deposit (money)",4,"shopping","noun"],
  ["kd:15419","물기","mulgi","moisture",4,"landscape","noun"],
  ["kd:16336","가정","gajeong","assumption",4,"school","noun"],
  ["kd:85880","필기","pilgi","note-taking",4,"school","noun"],
  ["kd:16417","간섭","ganseop","interference",4,"social","noun"],
  ["kd:25215","건전지","geonjeonji","battery",4,"home","noun"],
  ["kd:64343","소극장","sogeukjang","small theater",4,"city","noun"],
  ["kd:24803","작성","jakseong","writing (a document)",4,"school","noun"],
  ["kd:14076","신체적","sinchejeok","physical",4,"body","determiner"],
  ["kd:70410","유창하다","yuchanghada","fluent",4,"thinking","adjective"],
  ["kd:16147","모처럼","mocheoreom","after a long time",4,"time","adverb"],
  ["kd:56391","물소리","mulsori","sound of water",4,"general","noun"],
  ["kd:24912","찾아다니다","chajadanida","to go around looking",4,"everyday-verbs","verb"],
  ["kd:25830","가전제품","gajeonjepum","home appliances",4,"home","noun"],
  ["kd:15914","비중","bijung","importance (weight)",4,"describing","noun"],
  ["kd:83500","폭설","pokseol","heavy snow",4,"weather","noun"],
  ["kd:24523","불평","bulpyeong","complaint",4,"talking","noun"],
  ["kd:15874","건너","geonneo","across (the other side)",4,"directions","noun"],
  ["kd:77846","첫인상","cheodinsang","first impression",4,"appearance","noun"],
  ["kd:23998","관심사","gwansimsa","matter of interest",4,"thinking","noun"],
  ["kd:63259","늘이다","neurida","to lengthen",4,"describing","verb"],
  ["kd:89120","환상적","hwansangjeok","fantastic",4,"thinking","determiner"],
  ["kd:24920","재빨리","jaeppalli","quickly",4,"how-much","adverb"],
  ["kd:41978","단정하다","danjeonghada","to conclude",4,"appearance","verb"],
  ["kd:64152","쇼핑센터","syopingsenteo","shopping center",4,"city","noun"],
  ["kd:37217","급히","geupi","hurriedly / urgently",4,"time","adverb"],
  ["kd:85087","향상","hyangsang","improvement",4,"how-much","noun"],
  ["kd:77144","줄넘기","julleomgi","jump rope",4,"hobbies","noun"],
  ["kd:55520","메뉴판","menyupan","menu (board)",4,"cooking|restaurant","noun"],
  ["kd:31346","겉옷","geodot","outerwear",4,"clothes","noun"],
  ["kd:14488","보관","bogwan","storage",4,"social","noun"],
  ["kd:60873","분수","bunsu","fountain",4,"home","noun"],
  ["kd:37241","차마","chama","(can’t) bear to",4,"how-much","adverb"],
  ["kd:84976","행사","haengsa","exercise (of rights)",4,"society","noun"],
  ["kd:30267","결근","gyeolgeun","absence from work",4,"jobs","noun"],
  ["kd:22152","완전","wanjeon","completeness",4,"describing","noun"],
  ["kd:90538","앞집","apjip","house across the street",4,"home","noun"],
  ["kd:24890","이성","iseong","opposite sex",4,"people","noun"],
  ["kd:27752","지각","jigak","perception",4,"thinking","noun"],
  ["kd:52937","만원","manwon","full (to capacity)",4,"how-much","noun"],
  ["kd:56750","반값","bangap","half price",4,"shopping","noun"],
  ["kd:20442","냉수","naengsu","cold water",4,"drinks","noun"],
  ["kd:73358","장수","jangsu","longevity",4,"social","noun"],
  ["kd:55527","메모지","memoji","memo pad",4,"school","noun"],
  ["kd:71439","웃어른","udeoreun","elders",4,"people","noun"],
  ["kd:24482","아드님","adeunim","son (honorific)",4,"family","noun"],
  ["kd:73456","입장","ipjang","admission (entering)",4,"daily-routine","noun"],
  ["kd:31692","전시회","jeonsihoe","exhibition (show)",4,"city","noun"],
  ["kd:27342","거스름돈","geoseureumdon","change (money)",4,"shopping","noun"],
  ["kd:71970","이발","ibal","haircut",4,"appearance","noun"],
  ["kd:28314","녹이다","nogida","to melt (something)",4,"cooking","verb"],
  ["kd:41575","네티즌","netijeun","netizen",4,"people|technology","noun"],
  ["kd:19622","강의실","gang-uisil","lecture room",4,"school","noun"],
  ["kd:19467","저마다","jeomada","each one",4,"little-words","noun"],
  ["kd:81998","편견","pyeongyeon","prejudice",4,"thinking","noun"],
  ["kd:59145","배송","baesong","shipping",4,"shopping","noun"],
  ["kd:15298","소화","sohwa","digestion",4,"hospital","noun"],
  ["kd:86167","필수품","pilsupum","necessities",4,"home","noun"],
  ["kd:24576","일체","ilche","everything (all)",4,"how-much","noun"],
  ["kd:25887","가정주부","gajeongjubu","housewife",4,"jobs","noun"],
  ["kd:14648","꾸다","kkuda","to borrow",4,"shopping","verb"],
  ["kd:85624","해산물","haesanmul","seafood",4,"cooking|sea","noun"],
  ["kd:88144","회식","hoesik","staff dinner",4,"social","noun"],
  ["kd:56622","미용사","miyongsa","hairdresser",4,"jobs","noun"],
  ["kd:14136","실현","silhyeon","realization (of a dream)",4,"daily-life","noun"],
  ["kd:88310","공적","gongjeok","public / official",4,"social","determiner"],
  ["kd:15595","속상하다","soksanghada","upset",4,"feelings","adjective"],
  ["kd:18921","당황","danghwang","embarrassment",4,"personality","noun"],
  ["kd:16470","상류","sangnyu","upstream",4,"landscape","noun"],
  ["kd:62186","산꼭대기","sankkokdaegi","mountaintop",4,"landscape","noun"],
  ["kd:85236","하긴","hagin","well, true",4,"little-words","adverb"],
  ["kd:26150","중얼거리다","jung-eolgeorida","to mumble",4,"talking","verb"],
  ["kd:14274","대규모","daegyumo","large scale",4,"describing","noun"],
  ["kd:72388","일정표","iljeongpyo","schedule (written plan)",4,"hobbies","noun"],
  ["kd:15792","밑바닥","mitbadak","very bottom",4,"directions","noun"],
  ["kd:66755","안타까워하다","antakkawohada","to feel sorry",4,"feelings","verb"],
  ["kd:24040","교양","gyoyang","culture / refinement",4,"school","noun"],
  ["kd:65644","승차","seungcha","boarding (a vehicle)",4,"transport","noun"],
  ["kd:79196","초가을","choga-eul","early autumn",4,"seasons","noun"],
  ["kd:63973","소설책","soseolchaek","novel (book)",4,"arts","noun"],
  ["kd:25976","주저앉다","jujeoanda","to slump down",4,"everyday-verbs","verb"],
  ["kd:64308","소개팅","sogaeting","blind date",4,"social","noun"],
  ["kd:15859","발걸음","balgeoreum","footstep",4,"daily-life","noun"],
  ["kd:22260","관계있다","gwangyeitda","related",4,"social","adjective"],
  ["kd:73721","작문","jangmun","writing / composition",4,"school","noun"],
  ["kd:56578","발급","balgeup","issuance",4,"shopping","noun"],
  ["kd:76518","진단서","jindanseo","medical certificate",4,"hospital","noun"],
  ["kd:15827","빛깔","bitkkal","color",4,"colors","noun"],
  ["kd:14987","뒤늦다","dwineutda","belated",4,"time","adjective"],
  ["kd:56768","반달","bandal","half moon",4,"landscape","noun"],
  ["kd:28981","진동","jindong","vibration",4,"general","noun"],
  ["kd:14923","되돌아가다","doedoragada","to return (go back)",4,"directions","verb"],
  ["kd:41588","눈사람","nunsaram","snowman",4,"weather|seasons","noun"],
  ["kd:24844","이대로","idaero","as it is",4,"little-words","adverb"],
  ["kd:14483","병실","byeongsil","hospital room",4,"hospital","noun"],
  ["kd:24119","공지","gongji","notice / announcement",4,"jobs","noun"],
  ["kd:13980","시중","sijung","the market (open market)",4,"city","noun"],
  ["kd:85517","합리적","hamnijeok","rational",4,"describing","determiner"],
  ["kd:28106","떠나가다","tteonagada","to go away",4,"everyday-verbs","verb"],
  ["kd:16481","쌍","ssang","pair",4,"numbers","noun"],
  ["kd:87147","현대적","hyeondaejeok","modern",4,"describing","determiner"],
  ["kd:50034","막차","makcha","last bus/train",4,"transport","noun"],
  ["kd:15993","멎다","meotda","to stop (cease)",4,"hospital","verb"],
  ["kd:92454","운전면허","unjeonmyeonheo","driver’s license",4,"transport","noun"],
  ["kd:24777","자부심","jabusim","pride (self-esteem)",4,"feelings","noun"],
  ["kd:68981","요리법","yoribeop","recipe",4,"cooking","noun"],
  ["kd:82656","틈틈이","teumteumi","in spare moments",4,"time","adverb"],
  ["kd:24754","잡아당기다","jabadanggida","to pull",4,"everyday-verbs","verb"],
  ["kd:24818","참가","chamga","participation",4,"social","noun"],
  ["kd:55709","매운탕","mae-untang","spicy fish stew",4,"korean-food|sea","noun"],
  ["kd:57648","반짝반짝","banjjakbanjjak","sparkling",4,"describing","adverb"],
  ["kd:40395","느끼하다","neukkihada","greasy",4,"cooking","adjective"],
  ["kd:24657","주름","jureum","wrinkle",4,"clothes|hospital","noun"],
  ["kd:30549","경비실","gyeongbisil","security guard room",4,"home","noun"],
  ["kd:24811","이달","idal","this month",4,"months","noun"],
  ["kd:16082","알아주다","arajuda","to appreciate",4,"thinking","verb"],
  ["kd:25303","철도","cheoldo","railroad",4,"transport","noun"],
  ["kd:27858","취재","chwijae","news gathering",4,"talking","noun"],
  ["kd:64387","성실","seongsil","sincerity",4,"personality","noun"],
  ["kd:24564","일일이","illiri","one by one",4,"time","adverb"],
  ["kd:89145","환영회","hwanyeonghoe","welcome party",4,"social","noun"],
  ["kd:76810","직진","jikjin","going straight",4,"directions","noun"],
  ["kd:27107","유형","yuhyeong","type / category",4,"school","noun"],
  ["kd:71155","이런저런","ireonjeoreon","all sorts of",4,"little-words","determiner"],
  ["kd:75074","장단점","jangdanjeom","pros and cons",4,"describing","noun"],
  ["kd:38232","꽃무늬","kkonmuni","floral pattern",4,"describing","noun"],
  ["kd:24807","이력서","iryeokseo","résumé",4,"jobs","noun"],
  ["kd:69193","요구르트","yogureuteu","yogurt drink",4,"drinks","noun"],
  ["kd:63652","소독약","sodongnyak","disinfectant",4,"hospital","noun"],
  ["kd:69362","우울","uul","depression / gloom",4,"feelings","noun"],
  ["kd:16735","쓸쓸하다","sseulsseulhada","lonely",4,"social","adjective"],
  ["kd:57064","문방구","munbanggu","stationery (shop)",4,"school","noun"],
  ["kd:15849","슬쩍","seuljjeok","secretly / sneakily",4,"how-much","adverb"],
  ["kd:15905","사춘기","sachungi","puberty",4,"time","noun"],
  ["kd:87620","홀수","holsu","odd number",4,"numbers","noun"],
  ["kd:24574","일찍이","iljjigi","early on",4,"time","adverb"],
  ["kd:66971","약도","yakdo","sketch map",4,"transport","noun"],
  ["kd:67445","연구원","yeonguwon","institute (research)",4,"school","noun"],
  ["kd:35522","국화","gukhwa","chrysanthemum",4,"plants","noun"],
  ["kd:27823","축소","chukso","reduction",4,"how-much","noun"],
  ["kd:93435","안내서","annaeseo","guidebook",4,"travel|talking","noun"],
  ["kd:93442","상담실","sangdamsil","counseling office",4,"school","noun"],
  ["kd:87372","활용","hwaryong","utilization",4,"daily-life","noun"],
  ["kd:20838","열쇠고리","yeolsoegori","key ring",4,"clothes","noun"],
  ["kd:14264","대개","daegae","most (majority)",4,"how-much","noun"],
  ["kd:62927","샌들","saendeul","sandals",4,"clothes","noun"],
  ["kd:16106","메우다","me-uda","to fill in (a gap)",4,"daily-routine|everyday-verbs","verb"],
  ["kd:84506","프린터","peurinteo","printer",4,"home|technology","noun"],
  ["kd:88405","휴가철","hyugacheol","vacation season",4,"travel|hobbies","noun"],
  ["kd:84118","한눈","hannun","one glance",4,"thinking","noun"],
  ["kd:77625","세차","secha","car wash",4,"daily-routine","noun"],
  ["kd:66453","안전띠","anjeontti","seat belt",4,"transport","noun"],
  ["kd:16740","씨앗","ssiat","seed",4,"plants","noun"],
  ["kd:15815","거들다","geodeulda","to help out",4,"social","verb"],
  ["kd:48159","동호회","donghohoe","hobby club",4,"social","noun"],
  ["kd:26144","중소기업","jungsogieop","small business",4,"shopping","noun"],
  ["kd:57311","자기","jagi","self (ego)",4,"little-words","noun"],
  ["kd:28140","캠페인","kaempein","campaign",4,"social","noun"],
  ["kd:69117","외숙모","oesungmo","aunt (maternal uncle’s wife)",4,"family","noun"],
  ["kd:14919","되살리다","doesallida","to revive (something)",4,"social","verb"],
  ["kd:38224","꽃꽂이","kkotkkoji","flower arranging",4,"hobbies","noun"],
  ["kd:28123","치료법","chiryobeop","remedy",4,"hospital","noun"],
  ["kd:57234","맞춤법","matchumbeop","spelling",4,"talking","noun"],
  ["kd:14639","가스레인지","gaseureinji","gas stove",4,"home","noun"],
  ["kd:28301","나뉘다","nanwida","to be divided",4,"how-much","verb"],
  ["kd:70171","오른편","oreunpyeon","right-hand side",4,"directions","noun"],
  ["kd:81319","콧노래","konnorae","humming",4,"describing","noun"],
  ["kd:28960","직접적","jikjeopjeok","direct",4,"how-much","determiner"],
  ["kd:15864","발길","balgil","step",4,"daily-life","noun"],
  ["kd:71781","응시","eungsi","applying (for a test)",4,"jobs","noun"],
  ["kd:15305","몸통","momtong","torso",4,"body","noun"],
  ["kd:66121","식후","sikhu","after a meal",4,"time","noun"],
  ["kd:15598","손길","songil","touch (of a hand)",4,"daily-life","noun"],
  ["kd:15433","미혼","mihon","single (unmarried)",4,"people","noun"],
  ["kd:69604","월","wol","Mon (Monday, short)",4,"time","noun"],
  ["kd:84523","할부","halbu","installments",4,"shopping","noun"],
  ["kd:70455","유료","yuryo","paid (not free)",4,"shopping","noun"],
  ["kd:77276","중고차","junggocha","used car",4,"transport","noun"],
  ["kd:73182","자주색","jajusaek","purple",4,"colors","noun"],
  ["kd:84979","행사장","haengsajang","event venue",4,"city","noun"],
  ["kd:14338","대비","daebi","preparation",4,"social","noun"],
  ["kd:62580","생년월일","saengnyeonworil","date of birth",4,"months","noun"],
  ["kd:16209","각오","gago","resolve",4,"thinking","noun"],
  ["kd:24809","장르","jangreu","genre",4,"arts","noun"],
  ["kd:51579","맘껏","mamkkeot","to the fullest",4,"feelings","adverb"],
  ["kd:14278","대낮","daenat","broad daylight",4,"time","noun"],
  ["kd:26005","줄거리","julgeori","plot (storyline)",4,"arts","noun"],
  ["kd:86280","필요성","piryoseong","necessity",4,"describing","noun"],
  ["kd:13967","시아버지","siabeoji","father-in-law (husband’s)",4,"family","noun"],
  ["kd:84830","포함","poham","inclusion",4,"how-much","noun"],
  ["kd:71941","이비인후과","ibiinhugwa","ENT clinic",4,"hospital","noun"],
  ["kd:15045","들어주다","deureojuda","to grant (a request)",4,"social","verb"],
  ["kd:91196","물가","mulga","waterside",4,"city","noun"],
  ["kd:25267","공해","gonghae","pollution",4,"landscape","noun"],
  ["kd:82755","탑승객","tapseunggaek","passenger",4,"people","noun"],
  ["kd:24052","음식물","eumsingmul","food and drink",4,"meals","noun"],
  ["kd:69151","외출복","oechulbok","going-out clothes",4,"clothes","noun"],
  ["kd:15666","사업가","sa-eopga","businessperson",4,"shopping","noun"],
  ["kd:79611","초승달","choseungdal","crescent moon",4,"landscape","noun"],
  ["kd:24895","이별","ibyeol","farewell / breakup",4,"social","noun"],
  ["kd:15301","몸매","mommae","figure (body shape)",4,"appearance","noun"],
  ["kd:69280","요약","yoyak","summary",4,"school","noun"],
  ["kd:31763","정장","jeongjang","suit (formal wear)",4,"clothes","noun"],
  ["kd:65790","실용적","siryongjeok","practical",4,"social","determiner"],
  ["kd:15858","반짝이다","banjjagida","to twinkle",4,"describing","verb"],
  ["kd:14446","번지","beonji","house number",4,"home","noun"],
  ["kd:38462","깜깜하다","kkamkkamhada","pitch-dark",4,"describing","adjective"],
  ["kd:88835","힘차다","himchada","vigorous",4,"hospital","adjective"],
  ["kd:16121","면접","myeonjeop","job interview",4,"social","noun"],
  ["kd:71677","의무적","uimujeok","mandatory",4,"social","determiner"],
  ["kd:87918","허용","heoyong","allowing (tolerance)",4,"social","noun"],
  ["kd:31715","점검","jeomgeom","inspection",4,"social","noun"],
  ["kd:16414","가로막다","garomakda","to block (the way)",4,"everyday-verbs","verb"],
  ["kd:77615","첫눈","cheonnun","first snow",4,"weather","noun"],
  ["kd:25039","암기","amgi","memorization",4,"school","noun"],
  ["kd:15075","따라서","ttaraseo","therefore",4,"little-words","adverb"],
  ["kd:19868","공과금","gonggwageum","utility bills",4,"society","noun"],
  ["kd:15466","발톱","baltop","toenail",4,"body","noun"],
  ["kd:83315","담","dam","next (short for 다음)",4,"time","noun"],
  ["kd:28316","논리적","nollijeok","logical",4,"school","determiner"],
  ["kd:15632","수명","sumyeong","lifespan",4,"social","noun"],
  ["kd:49062","성당","seongdang","Catholic church",4,"society","noun"],
  ["kd:57069","문병","munbyeong","visiting the sick",4,"social","noun"],
  ["kd:89269","후회스럽다","huhoeseureopda","regretful",4,"feelings","adjective"],
  ["kd:42880","노약자","noyakja","elderly and infirm",4,"people","noun"],
  ["kd:26764","거래처","georaecheo","client / customer",4,"jobs","noun"],
  ["kd:38017","기지개","gijigae","stretching (body)",4,"daily-life","noun"],
  ["kd:84716","포크","pokeu","fork",4,"cooking","noun"],
  ["kd:15613","쇠","soe","iron (metal)",4,"landscape","noun"],
  ["kd:25571","과로","gwaro","overwork",4,"hospital","noun"],
  ["kd:13982","시집","sijip","poetry book",4,"arts","noun"],
  ["kd:17406","야경","yagyeong","night view",4,"hobbies","noun"],
  ["kd:37864","늘어놓다","neureonota","to lay out",4,"general","verb"],
  ["kd:24783","자연적","jayeonjeok","natural (by nature)",4,"describing","determiner"],
  ["kd:14788","독하다","dokada","strong (potent)",4,"describing","adjective"],
  ["kd:84419","풍습","pungseup","customs and manners",4,"arts","noun"],
  ["kd:67601","에스컬레이터","eseukeolleiteo","escalator",4,"home","noun"],
  ["kd:37244","차선","chaseon","traffic lane",4,"transport","noun"],
  ["kd:31699","전후","jeonhu","before and after",4,"time","noun"],
  ["kd:14819","동포","dongpo","compatriot",4,"people","noun"],
  ["kd:70226","유치하다","yuchihada","to attract (investment)",4,"personality","verb"],
  ["kd:84912","한순간","hansungan","an instant",4,"time","noun"],
  ["kd:80568","친아버지","chinabeoji","biological father",4,"family","noun"],
  ["kd:15933","걷다","geotda","to collect (money)",4,"everyday-verbs","verb"],
  ["kd:68801","운동량","undongnyang","amount of exercise",4,"hobbies","noun"],
  ["kd:15303","몸짓","momjit","gesture",4,"daily-life","noun"],
  ["kd:56788","밑줄","mitjul","underline",4,"school","noun"],
  ["kd:31716","점잖다","jeomjanta","well-mannered",4,"personality","adjective"],
  ["kd:66798","아랫집","araejip","downstairs neighbor",4,"directions","noun"],
  ["kd:15020","뒷문","dwinmun","back door",4,"home","noun"],
  ["kd:78273","짝수","jjaksu","even number",4,"numbers","noun"],
  ["kd:15702","비비다","bibida","to rub",4,"cooking|everyday-verbs","verb"],
  ["kd:36789","국경일","gukgyeong-il","national holiday",4,"months|society","noun"],
  ["kd:14587","어저께","eojeokke","yesterday (longer form)",4,"time","adverb"],
  ["kd:30858","그제","geuje","day before yesterday (short form)",4,"time","noun"],
  ["kd:87700","편의","pyeonui","convenience (amenity)",4,"people","noun"],
  ["kd:71412","의지","uiji","reliance / leaning on",4,"social","noun"],
  ["kd:65768","신맛","sinmat","sour taste",4,"cooking","noun"],
  ["kd:15197","엉터리","eongteori","nonsense (sham)",4,"general","noun"],
  ["kd:25692","부","bu","part (section)",4,"numbers","dependent noun"],
  ["kd:84225","표준어","pyojuneo","standard language",4,"talking","noun"],
  ["kd:16288","끝없이","kkeudeopssi","endlessly",4,"time","adverb"],
  ["kd:15312","묘사","myosa","description",4,"daily-life","noun"],
  ["kd:60211","분실물","bunsilmul","lost item",4,"social","noun"],
  ["kd:69527","웬","wen","what (sort of)",4,"questions","determiner"],
  ["kd:55245","맨발","maenbal","bare feet",4,"body","noun"],
  ["kd:60287","불가능","bulganeung","impossibility",4,"thinking","noun"],
  ["kd:16584","생기","saenggi","vitality",4,"appearance","noun"],
  ["kd:14382","도","do","province",4,"society","noun"],
  ["kd:15093","어찌나","eojjina","so (very)",4,"how-much","adverb"],
  ["kd:24931","재수","jaesu","good luck (fortune)",4,"social","noun"],
  ["kd:73674","일시","ilsi","date and time",4,"time","noun"],
  ["kd:15447","반성","banseong","self-reflection",4,"thinking","noun"],
  ["kd:24882","참조","chamjo","reference (cf.)",4,"general","noun"],
  ["kd:24867","이상적","isangjeok","ideal",4,"describing","determiner"],
  ["kd:64673","송별회","songbyeolhoe","farewell party",4,"social","noun"],
  ["kd:25317","전시","jeonsi","exhibition (display)",4,"arts","noun"],
  ["kd:90731","식비","sikbi","food expenses",4,"shopping","noun"],
  ["kd:24112","구별","gubyeol","distinction",4,"thinking","noun"],
  ["kd:71136","이성","iseong","reason (rationality)",4,"describing","noun"],
  ["kd:33494","금","geum","Friday (short)",4,"time","noun"],
  ["kd:75558","제때","jettae","right time (on time)",4,"time","noun"],
  ["kd:24009","괴로움","goeroum","suffering / distress",4,"feelings","noun"],
  ["kd:36547","금","geum","gold",4,"landscape","noun"],
  ["kd:16118","면담","myeondam","one-on-one meeting",4,"social","noun"],
  ["kd:34900","귀하","gwiha","you (very formal)",4,"little-words","pronoun"],
  ["kd:15971","결승","gyeolseung","final (match)",4,"hobbies","noun"],
  ["kd:36846","낡다","nakda","to be old / worn out",4,"home","verb"],
  ["kd:31760","정오","jeong-o","noon",4,"time","noun"],
  ["kd:60240","불리","bulli","disadvantage",4,"social","noun"],
  ["kd:15068","등록증","deungnokjeung","registration card",4,"school","noun"],
  ["kd:52535","렌터카","renteoka","rental car",4,"transport","noun"],
  ["kd:24751","잇따르다","itttareuda","to follow in succession",4,"time","verb"],
  ["kd:73603","입학식","iphaksik","entrance ceremony",4,"social","noun"],
  ["kd:84292","하나하나","hanahana","one by one",4,"numbers","adverb"],
  ["kd:79079","출근길","chulgeungil","way to work",4,"jobs","noun"],
  ["kd:35970","교통수단","gyotongsudan","means of transport",4,"transport","noun"],
  ["kd:56763","반납","bannap","return (of a loan)",4,"school","noun"],
  ["kd:16448","상금","sanggeum","prize money",4,"shopping","noun"],
  ["kd:26027","중단","jungdan","suspension (halt)",4,"time","noun"],
  ["kd:14667","가습기","gaseupgi","humidifier",4,"home","noun"],
  ["kd:15891","방면","bangmyeon","direction (area)",4,"directions","noun"],
  ["kd:89182","본인","bonin","I (formal)",4,"little-words","pronoun"],
  ["kd:24883","장애인","jang-aein","disabled person",4,"people","noun"],
  ["kd:13955","시내버스","sinaebeoseu","city bus",4,"transport","noun"],
  ["kd:26724","웬만하다","wenmanhada","tolerable / passable",4,"how-much","adjective"],
  ["kd:93384","아침저녁","achimjeonyeok","morning and evening",4,"time","noun"],
  ["kd:14008","연기","yeongi","postponement",4,"time","noun"],
  ["kd:28126","친정","chinjeong","wife’s parents’ home",4,"family","noun"],
  ["kd:14420","감상문","gamsangmun","review (essay)",4,"arts","noun"],
  ["kd:90362","으악","euak","yikes",4,"feelings|phrases","interjection"],
  ["kd:14319","양국","yangguk","both countries",4,"society","noun"],
  ["kd:16119","면적","myeonjeok","area",4,"describing","noun"],
  ["kd:69407","우체통","uchetong","mailbox (for sending)",4,"talking","noun"],
  ["kd:15401","무지개","mujigae","rainbow",4,"weather","noun"],
  ["kd:66448","안약","anyak","eye drops",4,"hospital","noun"],
  ["kd:23341","안내소","annaeso","information desk",4,"social","noun"],
  ["kd:16490","쓰다듬다","sseudadeumda","to stroke / pet",4,"hospital","verb"],
  ["kd:49267","타오르다","taoreuda","to blaze up",4,"describing","verb"],
  ["kd:59650","부치다","buchida","to pan-fry",4,"cooking","verb"],
  ["kd:15978","머리칼","meorikal","hair (strands)",4,"body","noun"],
  ["kd:26957","게시","gesi","posting (a notice)",4,"talking","noun"],
  ["kd:32562","깨뜨리다","kkaetteurida","to break (something)",4,"home","verb"],
  ["kd:85301","합격자","hapgyeokja","successful candidate",4,"people","noun"],
  ["kd:28569","노선","noseon","route (line)",4,"transport","noun"],
  ["kd:19863","과식","gwasik","overeating",4,"cooking","noun"],
  ["kd:24762","자격증","jagyeokjeung","certificate / license",4,"jobs","noun"],
  ["kd:50949","드라이어","deuraieo","hair dryer",4,"appearance","noun"],
  ["kd:89088","효율적","hyoyuljeok","efficient",4,"describing","determiner"],
  ["kd:36861","굳어지다","gudeojida","to become hard / firm",4,"describing","verb"],
  ["kd:85169","해롭다","haeropda","harmful",4,"describing","adjective"],
  ["kd:63913","손가방","songabang","handbag",4,"clothes","noun"],
  ["kd:16153","몰려들다","mollyeodeulda","to flock in",4,"general","verb"],
  ["kd:68544","영화감독","yeonghwagamdok","film director",4,"arts","noun"],
  ["kd:14743","덮이다","deopida","to be covered",4,"general","verb"],
  ["kd:87824","휴학","hyuhak","leave from school",4,"school","noun"],
  ["kd:14466","벤치","benchi","bench",4,"hobbies","noun"],
  ["kd:25092","인재","injae","talented person",4,"thinking","noun"],
  ["kd:73101","읽기","ilgi","reading",4,"school","noun"],
  ["kd:22144","옷차림","otcharim","outfit",4,"clothes","noun"],
  ["kd:55731","매진","maejin","sold out",4,"arts","noun"],
  ["kd:28984","진로","jillo","career path",4,"jobs","noun"],
  ["kd:67773","연체료","yeoncheryo","late fee",4,"shopping","noun"],
  ["kd:15770","개별","gaebyeol","individual / separate",4,"social","noun"],
  ["kd:77481","첨부","cheombu","attachment (file)",4,"social","noun"],
  ["kd:14796","동기","donggi","peer (same class)",4,"time","noun"],
  ["kd:90233","놀이공원","norigong-won","amusement park",4,"city","noun"],
  ["kd:15706","갖가지","gatgaji","all sorts / variety",4,"how-much","noun"],
  ["kd:73602","입학시험","iphaksiheom","entrance exam (school)",4,"school","noun"],
  ["kd:15906","건조","geonjo","dryness",4,"home","noun"],
  ["kd:58398","보리차","boricha","barley tea",4,"drinks","noun"],
  ["kd:24611","입력","imnyeok","input",4,"technology|daily-routine","noun"],
  ["kd:59851","부주의","bujuui","carelessness",4,"thinking","noun"],
  ["kd:14453","벌떡","beoltteok","abruptly (jump up)",4,"daily-life","adverb"],
  ["kd:15734","마찰","machal","friction",4,"people","noun"],
  ["kd:74430","재학생","jaehaksaeng","current student",4,"school","noun"],
  ["kd:13972","연간","yeongan","annual (per year)",4,"time","noun"],
  ["kd:84412","풍속","pungsok","customs",4,"arts","noun"],
  ["kd:14082","영상","yeongsang","above zero (temp)",4,"describing","noun"],
  ["kd:24789","자연히","jayeonhi","naturally",4,"describing","adverb"],
  ["kd:79199","초겨울","chogyeoul","early winter",4,"seasons","noun"],
  ["kd:60990","불충분","bulchungbun","insufficiency",4,"how-much","noun"],
  ["kd:14753","도장","dojang","seal (stamp)",4,"city","noun"],
  ["kd:21775","열중","yeoljung","absorption (focus)",4,"personality","noun"],
  ["kd:15984","감소","gamso","decrease",4,"how-much","noun"],
  ["kd:81649","큰집","keunjip","eldest uncle’s house",4,"family","noun"],
  ["kd:15837","만족스럽다","manjokseureopda","satisfactory",4,"feelings","adjective"],
  ["kd:84542","하차","hacha","getting off",4,"transport","noun"],
  ["kd:76553","정수기","jeongsugi","water purifier",4,"cooking","noun"],
  ["kd:15840","사들이다","sadeulida","to buy up",4,"shopping","verb"],
  ["kd:15726","마음먹다","ma-eummeokda","to make up one’s mind",4,"thinking","verb"],
  ["kd:17444","얌전","yamjeon","good behavior (quiet)",4,"personality","noun"],
  ["kd:15426","간혹","ganhok","occasionally",4,"time","adverb"],
  ["kd:90468","늦여름","neunnyeoreum","late summer",4,"seasons","noun"],
  ["kd:15493","배우자","bae-uja","spouse",4,"people","noun"],
  ["kd:70003","월말","wolmal","end of the month",4,"months","noun"],
  ["kd:84948","핸드백","haendeubaek","handbag",4,"clothes","noun"],
  ["kd:42187","단발머리","danbalmeori","bob (short hair)",4,"appearance","noun"],
  ["kd:14281","대다수","daedasu","vast majority",4,"numbers","noun"],
  ["kd:87592","화장대","hwajangdae","dressing table",4,"home","noun"],
  ["kd:22096","올라타다","ollatada","to get on (climb on)",4,"daily-routine|everyday-verbs","verb"],
  ["kd:24628","좁히다","jopida","to narrow",4,"how-much","verb"],
  ["kd:24287","눈싸움","nunssaum","snowball fight",4,"weather","noun"],
  ["kd:93380","식사량","siksaryang","amount eaten",4,"cooking","noun"],
  ["kd:13976","연구원","yeonguwon","researcher",4,"jobs","noun"],
  ["kd:64071","세계화","segyehwa","globalization",4,"society","noun"],
  ["kd:87083","활기","hwalgi","vitality",4,"personality","noun"],
  ["kd:82039","편식","pyeonsik","picky eating",4,"cooking","noun"],
  ["kd:15120","땅속","ttangsok","underground",4,"landscape","noun"],
  ["kd:90412","대강","daegang","outline (gist)",4,"how-much","noun"],
  ["kd:88914","힘껏","himkkeot","with all one’s might",4,"personality","adverb"],
  ["kd:73411","장마철","jangmacheol","rainy season",4,"seasons","noun"],
  ["kd:14291","야하다","yahada","racy",4,"personality","adjective"],
  ["kd:15647","빼놓다","ppaenota","to leave out",4,"general","verb"],
  ["kd:56611","발꿈치","balkkumchi","heel",4,"body","noun"],
  ["kd:28954","직선","jikseon","straight line",4,"describing","noun"],
  ["kd:25151","일시적","ilsijeok","temporary (passing)",4,"time","determiner"],
  ["kd:27578","곡식","goksik","grain",4,"cooking","noun"],
  ["kd:24794","장기적","janggijeok","long-term",4,"time","determiner"],
  ["kd:65127","순진","sunjin","innocence",4,"personality","noun"],
  ["kd:64993","숙박비","sukbakbi","lodging cost",4,"shopping","noun"],
  ["kd:24048","음반","eumban","album (music)",4,"music","noun"],
  ["kd:77285","중급","junggeup","intermediate (level)",4,"how-much","noun"],
  ["kd:15808","바싹","bassak","very closely",4,"how-much","adverb"],
  ["kd:36005","교통편","gyotongpyeon","transport connection",4,"transport","noun"],
  ["kd:81192","쿨쿨","kulkul","zzz (sound asleep)",4,"hospital","adverb"],
  ["kd:15769","수집","sujip","collecting",4,"hobbies","noun"],
  ["kd:58298","배편","baepyeon","sea transport",4,"transport","noun"],
  ["kd:23370","다만","daman","merely",4,"little-words","adverb"],
  ["kd:66388","안내판","annaepan","information board",4,"transport","noun"],
  ["kd:58207","배웅","bae-ung","send-off",4,"social","noun"],
  ["kd:25517","곧잘","gotjal","quite well / often",4,"how-much","adverb"],
  ["kd:59085","번화하다","beonhwahada","bustling",4,"how-much","adjective"],
  ["kd:15018","뒷모습","dwinmoseup","view from behind",4,"directions","noun"],
  ["kd:26342","긴팔","ginpal","long sleeves",4,"clothes","noun"],
  ["kd:47544","대중가요","daejunggayo","pop song",4,"music","noun"],
  ["kd:21268","불어오다","bureooda","to blow in",4,"weather","verb"],
  ["kd:46831","대청소","daecheongso","big cleanup",4,"home","noun"],
  ["kd:29042","서적","seojeok","books",4,"school","noun"],
  ["kd:65661","승차권","seungchagwon","ticket (transport)",4,"transport","noun"],
  ["kd:49255","소지품","sojipum","belongings",4,"general","noun"],
  ["kd:72294","일","il","Sun (Sunday, short)",4,"time","noun"],
  ["kd:14917","되돌아오다","doedoraoda","to come back (return)",4,"everyday-verbs","verb"],
  ["kd:58196","벽시계","byeoksigye","wall clock",4,"home","noun"],
  ["kd:27799","지름길","jireumgil","shortcut",4,"transport","noun"],
  ["kd:63127","생머리","saengmeori","straight hair",4,"appearance","noun"],
  ["kd:14469","벼","byeo","rice plant",4,"cooking","noun"],
  ["kd:84083","한결","hangyeol","noticeably",4,"how-much","adverb"],
  ["kd:41454","네모","nemo","square (shape)",4,"describing","noun"],
  ["kd:27765","지능","jineung","intelligence",4,"thinking","noun"],
  ["kd:85161","해돋이","haedoji","sunrise",4,"weather","noun"],
  ["kd:49254","소중히","sojunghi","preciously",4,"thinking","adverb"],
  ["kd:25062","인삼차","insamcha","ginseng tea",4,"drinks","noun"],
  ["kd:81284","콜록콜록","kollokkollok","cough cough",4,"hospital","adverb"],
  ["kd:14065","신비","sinbi","mystery",4,"feelings","noun"],
  ["kd:80953","패스트푸드","paeseuteupudeu","fast food",4,"meals","noun"],
  ["kd:24608","입대","ipdae","enlistment (military)",4,"society","noun"],
  ["kd:79169","체크무늬","chekeumunui","checked pattern",4,"clothes","noun"],
  ["kd:27842","출판","chulpan","publishing",4,"talking","noun"],
  ["kd:81585","초봄","chobom","early spring",4,"seasons","noun"],
  ["kd:16199","강사","gangsa","instructor",4,"school","noun"],
  ["kd:87966","혼나다","honnada","to get scolded",4,"social","verb"],
  ["kd:64510","세모","semo","triangle",4,"describing","noun"],
  ["kd:48727","두통약","dutongnyak","headache medicine",4,"hospital","noun"],
  ["kd:24893","창가","changga","by the window",4,"home","noun"],
  ["kd:15817","만점","manjeom","perfect score",4,"numbers|how-much","noun"],
  ["kd:87090","활동적","hwaldongjeok","active",4,"personality","determiner"],
  ["kd:25163","일손","ilson","help / workers (hands)",4,"shopping","noun"],
  ["kd:79513","초조","chojo","nervousness",4,"feelings","noun"],
  ["kd:49224","세미나","semina","seminar",4,"school","noun"],
  ["kd:15606","손질","sonjil","trimming (care)",4,"cooking","noun"],
  ["kd:46546","예","ye","example",4,"school","noun"],
  ["kd:68558","예","ye","courtesy (propriety)",4,"social","noun"],
  ["kd:79176","체하다","chehada","to have indigestion",4,"hospital","verb"],
  ["kd:79217","초급","chogeup","elementary level",4,"how-much","noun"],
  ["kd:56461","민속놀이","minsongnori","traditional game",4,"arts","noun"],
  ["kd:24901","창작","changjak","creative work",4,"arts","noun"],
  ["kd:66435","쓰기","sseugi","writing",4,"school","noun"],
  ["kd:15626","수동적","sudongjeok","passive",4,"personality","determiner"],
  ["kd:57621","반품","banpum","return (of a purchase)",4,"shopping","noun"],
  ["kd:66864","앗","at","oops",4,"feelings|phrases","interjection"],
  ["kd:56772","반대말","bandaemal","antonym",4,"talking","noun"],
  ["kd:14507","보리","bori","barley",4,"cooking","noun"],
  ["kd:82465","차로","charo","lane (roadway)",4,"transport","noun"],
  ["kd:14528","보존","bojon","preservation",4,"social","noun"],
  ["kd:90717","식당가","sikdangga","restaurant street",4,"city","noun"],
  ["kd:15796","순식간","sunsikgan","instant",4,"time","noun"],
  ["kd:76105","작은집","jageunjip","uncle’s house",4,"social","noun"],
  ["kd:14791","돌멩이","dolmeng-i","pebble",4,"landscape","noun"],
  ["kd:91824","가로","garo","horizontally",4,"directions","adverb"],
  ["kd:84247","할인점","harinjeom","discount store",4,"city","noun"],
  ["kd:49242","소아과","soagwa","pediatrics",4,"hospital","noun"],
  ["kd:49232","소극적","sogeukjeok","passive",4,"personality","determiner"],
  ["kd:26701","운행","unhaeng","running (of vehicles)",4,"transport","noun"],
  ["kd:16234","앞세우다","apse-uda","to put in front",4,"time","verb"],
  ["kd:36365","구세대","gusedae","older generation",4,"society","noun"],
  ["kd:93502","여섯째","yeoseotjjae","sixth",4,"time","numeral"],
  ["kd:24987","이윽고","ieukgo","after a while",4,"time","adverb"],
  ["kd:36269","그러게","geureoge","I know / right",4,"feelings|phrases","interjection"],
  ["kd:16144","모집","mojip","recruitment",4,"social","noun"],
  ["kd:37151","극복","geukbok","overcoming",4,"personality","noun"],
  ["kd:40605","내성적","naeseongjeok","introverted",4,"personality","determiner"],
  ["kd:45293","높임말","nopimmal","honorific speech",4,"talking","noun"],
  ["kd:16391","가난","ganan","poverty",4,"shopping","noun"],
  ["kd:61033","불확실","bulhwaksil","uncertainty",4,"describing","noun"],
  ["kd:15943","게시판","gesipan","bulletin board",4,"jobs","noun"],
  ["kd:92437","정작","jeongjak","when it comes to it",4,"little-words","adverb"],
  ["kd:85822","해소","haeso","relief (resolving)",4,"social","noun"],
  ["kd:26313","부분적","bubunjeok","partial",4,"how-much","determiner"],
  ["kd:15846","반발","banbal","backlash",4,"thinking","noun"],
  ["kd:60959","불친절","bulchinjeol","unkindness",4,"personality","noun"],
  ["kd:37172","근래","geullae","recently / lately",4,"time","noun"],
  ["kd:62670","서넛","seoneot","three or four",4,"numbers","numeral"],
  ["kd:27111","유적","yujeok","ruins / remains",4,"arts","noun"],
  ["kd:28310","넉넉하다","neongneokada","plenty / ample",4,"how-much","adjective"],
  ["kd:70483","어려워하다","eoryeowohada","to find difficult",4,"personality","verb"],
  ["kd:25283","전문적","jeonmunjeok","professional",4,"thinking","determiner"],
  ["kd:15855","반죽","banjuk","dough",4,"cooking","noun"],
  ["kd:16474","싱싱하다","singsinghada","fresh (lively)",4,"describing","adjective"],
  ["kd:55304","문구점","mungujeom","stationery store",4,"school","noun"],
  ["kd:84071","피서","piseo","summer getaway",4,"seasons|hobbies","noun"],
  ["kd:25025","적성","jeokseong","aptitude",4,"thinking","noun"],
  ["kd:28311","넘어뜨리다","neomeotteurida","to knock down",4,"everyday-verbs","verb"],
  ["kd:68416","영양제","yeong-yangje","vitamins (supplements)",4,"hospital","noun"],
  ["kd:14316","약혼자","yakhonja","fiancé(e)",4,"social","noun"],
  ["kd:16012","안팎","anpak","inside and outside",4,"directions","noun"],
  ["kd:55752","모금","mogeum","fund-raising",4,"shopping","noun"],
  ["kd:25486","골고루","golgoru","evenly",5,"describing","adverb"],
  ["kd:37731","깜박하다","kkambakada","to forget (for a moment)",5,"thinking","verb"],
  ["kd:31714","젊음","jeolmeum","youth",5,"hospital","noun"],
  ["kd:59082","번호표","beonhopyo","number ticket",5,"society","noun"],
  ["kd:25333","공연장","gong-yeonjang","concert hall / theater",5,"city|music","noun"],
  ["kd:58261","별말씀","byeolmalsseum","don’t mention it",5,"talking","noun"],
  ["kd:15393","가입","gaip","joining / signing up",5,"social","noun"],
  ["kd:14080","실감","silgam","real feeling",5,"thinking","noun"],
  ["kd:36796","국제화","gukjehwa","internationalization",5,"society","noun"],
  ["kd:71600","이국적","igukjeok","exotic",5,"thinking","determiner"],
  ["kd:25467","초청","chocheong","invitation (formal)",5,"school","noun"],
  ["kd:31754","정상적","jeongsangjeok","normal",5,"describing","determiner"],
  ["kd:79674","찜질","jjimjil","hot or cold compress",5,"hospital","noun"],
  ["kd:15171","여간","yeogan","(not) ordinarily",5,"thinking","adverb"],
  ["kd:60752","비밀번호","bimilbeonho","password",5,"talking","noun"],
  ["kd:37211","급격히","geupgyeoki","rapidly / sharply",5,"describing","adverb"],
  ["kd:14311","약품","yakpum","medicines",5,"hospital","noun"],
  ["kd:16214","간접적","ganjeopjeok","indirect",5,"describing","determiner"],
  ["kd:78916","짠맛","jjanmat","salty taste",5,"cooking","noun"],
  ["kd:27796","추천","chucheon","recommendation",5,"social","noun"],
  ["kd:50951","드라이클리닝","deuraikeullining","dry cleaning",5,"home","noun"],
  ["kd:17967","고소하다","gosohada","nutty / savory",5,"cooking","adjective"],
  ["kd:85534","합하다","hapada","to add up (combine)",5,"numbers","verb"],
  ["kd:49061","성공적","seonggongjeok","successful",5,"social","determiner"],
  ["kd:65590","신상품","sinsangpum","new product",5,"shopping","noun"],
  ["kd:37202","쭉","jjuk","straight on",5,"directions","adverb"],
  ["kd:22667","여름휴가","yeoreumhyuga","summer vacation",5,"travel|seasons","noun"],
  ["kd:37209","금하다","geumhada","to prohibit",5,"personality","verb"],
  ["kd:45003","설문","seolmun","survey",5,"talking","noun"],
  ["kd:72194","일교차","ilgyocha","daily temperature range",5,"how-much","noun"],
  ["kd:75713","제시간","jesigan","scheduled time",5,"time","noun"],
  ["kd:84022","학용품","hagyongpum","school supplies",5,"school","noun"],
  ["kd:16161","앞날","amnal","the future (days ahead)",5,"time","noun"],
  ["kd:24623","졸리다","jollida","to be sleepy",5,"hospital","verb"],
  ["kd:73676","일시불","ilsibul","lump-sum payment",5,"shopping","noun"],
  ["kd:31747","정반대","jeongbandae","exact opposite",5,"directions","noun"],
  ["kd:20350","낼모레","naelmore","day after tomorrow (spoken)",5,"time","noun"],
  ["kd:62381","점","jeom","(counter) points (score)",5,"school","dependent noun"],
  ["kd:93506","여덟째","yeodeoljjae","eighth",5,"time","numeral"],
  ["kd:14864","갈증","galjeung","thirst",5,"describing","noun"],
  ["kd:49990","등","deung","(counter) place, rank",5,"numbers","dependent noun"],
  ["kd:55708","매운맛","mae-unmat","spicy taste",5,"cooking","noun"],
  ["kd:80561","파출소","pachulso","police substation",5,"city","noun"],
  ["kd:57628","반팔","banpal","short sleeves",5,"clothes","noun"],
  ["kd:26729","위로","wiro","comfort / consolation",5,"talking","noun"],
  ["kd:62037","사교적","sagyojeok","sociable",5,"personality","determiner"],
  ["kd:16227","상쾌하다","sangkwaehada","refreshing",5,"feelings","adjective"],
  ["kd:74076","저급","jeogeup","low-grade",5,"how-much","noun"],
  ["kd:37045","집중적","jipjungjeok","intensive",5,"personality","determiner"],
  ["kd:29033","색다르다","saekdareuda","unusual",5,"thinking","adjective"],
  ["kd:14411","꼽히다","kkopida","to be counted among",5,"thinking","verb"],
  ["kd:22064","온종일","onjong-il","all day long",5,"time","noun"],
  ["kd:43881","길다","gilda","to grow (hair, nails)",5,"hospital","verb"],
  ["kd:90467","늦봄","neutbom","late spring",5,"seasons","noun"],
  ["kd:17391","씻기다","ssitgida","to wash (someone)",5,"daily-routine|everyday-verbs","verb"],
  ["kd:26676","우편","upyeon","mail / postal service",5,"talking","noun"],
  ["kd:55174","무책임","muchaegim","irresponsibility",5,"personality","noun"],
  ["kd:14015","연령","yeollyeong","age",5,"hospital","noun"],
  ["kd:15791","순간적","sunganjeok","momentary",5,"time","determiner"],
  ["kd:25018","인상적","insangjeok","impressive",5,"thinking","determiner"],
  ["kd:24792","장기간","janggigan","long period",5,"time","noun"],
  ["kd:25115","전국적","jeongukjeok","nationwide",5,"directions|how-much","determiner"],
  ["kd:14852","끊임없다","kkeunimeopda","endless / constant",5,"time","adjective"],
  ["kd:80572","친어머니","chineomeoni","biological mother",5,"family","noun"],
  ["kd:25310","전세","jeonse","lump-sum lease",5,"home","noun"],
  ["kd:80575","친오빠","chinoppa","older brother (by blood)",5,"family","noun"],
  ["kd:27763","지난날","jinannal","the past (old days)",5,"time","noun"],
  ["kd:86165","필수적","pilsujeok","essential",5,"describing","determiner"],
  ["kd:83996","하양","hayang","white",5,"colors","noun"],
  ["kd:24805","찬성","chanseong","agreement (approval)",5,"social","noun"],
  ["kd:89135","환승역","hwanseungnyeok","transfer station",5,"transport","noun"],
  ["kd:15884","건네주다","geonnejuda","to pass (to someone)",5,"social","verb"],
  ["kd:40518","다림질","darimjil","ironing",5,"home","noun"],
  ["kd:85014","다정","dajeong","affection",5,"personality","noun"],
  ["kd:15603","손쉽다","sonswipda","easy (handy)",5,"how-much","adjective"],
  ["kd:50556","듣기","deutgi","listening",5,"talking","noun"],
  ["kd:14939","두께","dukke","thickness",5,"describing","noun"],
  ["kd:48799","등산복","deungsanbok","hiking clothes",5,"clothes","noun"],
  ["kd:55029","무의미","muuimi","meaninglessness",5,"thinking","noun"],
  ["kd:60524","불규칙","bulgyuchik","irregularity",5,"thinking","noun"],
  ["kd:60244","불만족","bulmanjok","discontent",5,"feelings","noun"],
  ["kd:15327","가로등","garodeung","streetlamp",5,"transport","noun"],
  ["kd:60962","불쾌","bulkwae","displeasure",5,"feelings","noun"],
  ["kd:24562","일쑤","ilssu","a habit (often doing)",5,"time","noun"],
  ["kd:60914","비교적","bigyojeok","comparative",5,"how-much","determiner"],
  ["kd:15168","여가","yeoga","leisure time",5,"hobbies","noun"],
  ["kd:14007","당당하다","dangdanghada","confident",5,"personality","adjective"],
  ["kd:70713","여행가","yeohaengga","traveler",5,"jobs","noun"],
  ["kd:73475","이왕","iwang","the past",5,"time","noun"],
  ["kd:77089","주차권","juchagwon","parking ticket (voucher)",5,"transport","noun"],
  ["kd:49279","텅","teong","completely (empty)",5,"describing","adverb"],
  ["kd:77090","주차료","jucharyo","parking fee",5,"shopping","noun"],
  ["kd:16270","끌어당기다","kkeureodanggida","to pull toward",5,"everyday-verbs","verb"],
  ["kd:27837","충격적","chunggyeokjeok","shocking",5,"describing","determiner"],
  ["kd:37250","차츰","chacheum","little by little",5,"how-much","adverb"],
  ["kd:81304","친딸","chinttal","biological daughter",5,"family","noun"],
  ["kd:80573","친언니","chineonni","older sister (by blood)",5,"family","noun"],
  ["kd:89228","흑백","heukbaek","black and white",5,"colors","noun"],
  ["kd:16552","날아다니다","naradanida","to fly around",5,"animals","verb"],
  ["kd:93504","아홉째","ahopjjae","ninth",5,"time","numeral"],
  ["kd:13992","식히다","sikida","to cool (something)",5,"cooking","verb"],
  ["kd:89224","국제결혼","gukjegyeolhon","international marriage",5,"daily-life","noun"],
  ["kd:24788","자연환경","jayeonhwangyeong","natural environment",5,"landscape","noun"],
  ["kd:37072","그만하다","geumanhada","to stop (doing)",5,"everyday-verbs","verb"],
  ["kd:16141","모여들다","moyeodeulda","to flock together",5,"general","verb"],
  ["kd:40055","기말시험","gimalsiheom","final exam",5,"school","noun"],
  ["kd:14394","도심","dosim","downtown",5,"city","noun"],
  ["kd:15105","얼리다","eollida","to freeze (something)",5,"cooking","verb"],
  ["kd:42858","노선도","noseondo","route map",5,"transport","noun"],
  ["kd:90466","늦겨울","neutgyeoul","late winter",5,"seasons","noun"],
  ["kd:25101","인쇄","inswae","printing",5,"talking","noun"],
  ["kd:83247","폐지","pyeji","abolition",5,"arts","noun"],
  ["kd:15436","바가지","bagaji","gourd bowl",5,"cooking","noun"],
  ["kd:59820","부정확","bujeonghwak","inaccuracy",5,"how-much","noun"],
  ["kd:60249","불만족스럽다","bulmanjokseureopda","unsatisfactory",5,"feelings","adjective"],
  ["kd:60447","불완전","burwanjeon","imperfection",5,"thinking","noun"],
  ["kd:14506","보름","boreum","full-moon day (15th)",5,"time","noun"],
  ["kd:61017","불필요","bulpiryo","no need (unnecessary)",5,"describing","noun"],
  ["kd:26713","원","won","circle",5,"describing","noun"],
  ["kd:28153","코미디","komidi","comedy",5,"talking","noun"],
  ["kd:64377","세로","sero","vertically",5,"describing","adverb"],
  ["kd:15624","수도권","sudogwon","capital area",5,"city","noun"],
  ["kd:65268","쉿","swit","shh",5,"phrases|describing","interjection"],
  ["kd:24587","조깅","joging","jogging",5,"sports","noun"],
  ["kd:27758","지급","jigeup","payment",5,"shopping","noun"],
  ["kd:67148","어휴","eohyu","phew",5,"feelings|phrases","interjection"],
  ["kd:67004","엄격","eomgyeok","strictness",5,"personality","noun"],
  ["kd:15444","반기다","bangida","to welcome",5,"social","verb"],
  ["kd:32520","기울다","giulda","to tilt / to lean",5,"how-much","verb"],
  ["kd:87912","열째","yeoljjae","tenth",5,"time","numeral"],
  ["kd:84853","폭넓다","pongneolda","wide-ranging",5,"describing","adjective"],
  ["kd:24820","장모","jangmo","wife’s mother",5,"family","noun"],
  ["kd:24534","붐비다","bumbida","to be crowded",5,"social","verb"],
  ["kd:26707","울음소리","ureumsori","sound of crying",5,"hospital","noun"],
  ["kd:72317","일곱째","ilgopjjae","seventh",5,"time","numeral"],
  ["kd:74506","전자사전","jeonjasajeon","electronic dictionary",5,"school","noun"],
  ["kd:31741","정기적","jeonggijeok","periodic",5,"describing","determiner"],
  ["kd:77236","중형차","junghyeongcha","mid-size car",5,"transport","noun"],
  ["kd:82468","차림표","charimpyo","menu",5,"cooking|restaurant","noun"],
  ["kd:15449","감동적","gamdongjeok","moving / touching",5,"feelings","determiner"],
  ["kd:86771","호주머니","hojumeoni","pocket",5,"clothes","noun"],
  ["kd:81402","친아들","chinadeul","biological son",5,"family","noun"],
  ["kd:85322","항공료","hanggongnyo","airfare",5,"shopping","noun"],
  ["kd:13990","식욕","sigyok","appetite",5,"describing","noun"],
  ["kd:13978","시장","sijang","mayor",5,"society","noun"],
  ["kd:86009","통역","tong-yeok","interpreting (speech)",5,"talking","noun"],
  ["kd:24855","참석","chamseok","attendance",5,"social","noun"],
  ["kd:32517","기여","giyeo","contribution",5,"social","noun"],
  ["kd:14380","데우다","de-uda","to heat up",5,"cooking","verb"],
  ["kd:15306","가뭄","gamum","drought",5,"landscape","noun"],
  ["kd:15900","말없이","mareopssi","silently",5,"personality","adverb"],
  ["kd:15696","마라톤","maraton","marathon",5,"sports","noun"],
  ["kd:15482","방송사","bangsongsa","broadcasting company",5,"talking","noun"],
  ["kd:16467","상대편","sangdaepyeon","opposing side",5,"directions","noun"],
  ["kd:27856","취업","chwieop","employment",5,"social","noun"],
  ["kd:14110","실제","silje","in fact",5,"how-much","adverb"],
  ["kd:24545","구입","gu-ip","buying",5,"shopping","noun"],
  ["kd:24529","국산","guksan","domestic product",5,"shopping","noun"],
  ["kd:14757","독감","dokgam","flu",5,"hospital","noun"],
  ["kd:15910","사표","sapyo","resignation letter",5,"jobs","noun"],
  ["kd:25369","공기","gonggi","bowl (of rice)",5,"numbers","noun"],
  ["kd:86645","호실","hosil","room number",5,"home","noun"],
  ["kd:24047","교외","gyooe","suburbs",5,"city","noun"],
  ["kd:89255","흘러내리다","heulleonaerida","to run down",5,"describing","verb"],
  ["kd:37246","차차","chacha","gradually",5,"how-much","adverb"],
  ["kd:24971","익히다","ikida","to cook (thoroughly)",5,"cooking","verb"],
  ["kd:31759","정신없이","jeongsineopssi","frantically",5,"describing","adverb"],
  ["kd:15731","마음씨","ma-eumssi","disposition",5,"thinking","noun"],
  ["kd:15740","비행장","bihaengjang","airfield",5,"transport","noun"],
  ["kd:21852","오르내리다","oreunaerida","to go up and down",5,"talking","verb"],
  ["kd:14142","오락","orak","entertainment (games)",5,"hobbies","noun"],
  ["kd:89052","한층","hancheung","even more",5,"how-much","adverb"],
  ["kd:15067","가톨릭","gatollik","Catholicism",5,"society","noun"],
  ["kd:87146","현대인","hyeondaein","modern people",5,"people","noun"],
  ["kd:32487","기념일","ginyeomil","anniversary",5,"months|social","noun"],
  ["kd:13986","식기","sikgi","tableware",5,"cooking","noun"],
  ["kd:14074","신청서","sincheongseo","application form",5,"social","noun"],
  ["kd:50142","리터","riteo","liter",5,"how-much","dependent noun"],
  ["kd:26147","중심지","jungsimji","hub (center)",5,"city","noun"],
  ["kd:15762","미만","miman","under / below",5,"numbers","noun"],
  ["kd:15181","엄숙하다","eomsukada","solemn",5,"personality","adjective"],
  ["kd:16124","멸치","myeolchi","anchovy",5,"cooking","noun"],
  ["kd:28332","늘어서다","neureoseoda","to line up",5,"time","verb"],
  ["kd:26697","운반","unban","transportation (moving)",5,"transport","noun"],
  ["kd:15659","사립","sarip","private (school)",5,"school","noun"],
  ["kd:26709","웃음소리","useumsori","sound of laughter",5,"hospital","noun"],
  ["kd:16477","싸구려","ssaguryeo","cheap stuff",5,"shopping","noun"],
  ["kd:44914","선진","seonjin","advanced (developed)",5,"society","noun"],
  ["kd:28315","녹화","nokhwa","video recording",5,"arts","noun"],
  ["kd:84078","한가운데","hangaunde","the very middle",5,"directions","noun"],
  ["kd:13983","시집가다","sijipgada","to marry (of a woman)",5,"social","verb"],
  ["kd:14734","대","dae","stalk (stem)",5,"plants","noun"],
  ["kd:25300","공통","gongtong","in common / shared",5,"how-much","noun"],
  ["kd:84891","한문","hanmun","classical Chinese",5,"talking","noun"],
  ["kd:16487","썰렁하다","sseolleonghada","chilly",5,"weather","adjective"],
  ["kd:88046","평","pyeong","review (critique)",5,"talking","noun"],
  ["kd:24884","이민","imin","emigration",5,"home","noun"],
  ["kd:14141","예보","yebo","forecast (weather)",5,"weather","noun"],
  ["kd:16235","새우다","sae-uda","to stay up all night",5,"everyday-verbs","verb"],
  ["kd:71328","아무개","amugae","so-and-so",5,"little-words","pronoun"],
  ["kd:84030","학과","hakgwa","department (major)",5,"school","noun"],
  ["kd:24943","천둥","cheondung","thunder",5,"weather","noun"],
  ["kd:81991","펴내다","pyeonaeda","to publish",5,"arts","verb"],
  ["kd:16241","서늘하다","seoneulhada","cool (chilly)",5,"weather","adjective"],
  ["kd:14525","보전","bojeon","preservation (upkeep)",5,"social","noun"],
  ["kd:65977","아냐","anya","no (casual)",5,"feelings|phrases","interjection"],
  ["kd:24107","이내","inae","soon (right away)",5,"how-much","adverb"],
  ["kd:23972","관계없이","gwangyeeopssi","regardless",5,"social","adverb"],
  ["kd:16732","쓸데없이","sseuldeeopssi","needlessly",5,"describing","adverb"],
  ["kd:15653","뿌리치다","ppurichida","to shake off",5,"everyday-verbs","verb"],
  ["kd:27783","최저","choejeo","the lowest",5,"how-much","noun"],
  ["kd:72948","인간관계","ingangwangye","relationships",5,"people","noun"],
  ["kd:37863","꼼꼼하다","kkomkkomhada","meticulous / careful",5,"personality","adjective"],
  ["kd:15432","미움","mium","hatred",5,"feelings","noun"],
  ["kd:13961","시들다","sideulda","to wilt",5,"animals","verb"],
  ["kd:32488","기념품","ginyeompum","souvenir",5,"travel|hobbies","noun"],
  ["kd:85690","해설","haeseol","commentary",5,"talking","noun"],
  ["kd:23962","과외","gwaoe","private tutoring",5,"school","noun"],
  ["kd:14869","간호","ganho","nursing / care",5,"hospital","noun"],
  ["kd:14148","예선","yeseon","preliminary round",5,"social","noun"],
  ["kd:15228","뜰","tteul","yard",5,"home","noun"],
  ["kd:26501","부지런히","bujireonhi","diligently",5,"personality","adverb"],
  ["kd:29013","진행자","jinhaengja","host (MC)",5,"people","noun"],
  ["kd:32424","교시","gyosi","(counter) class periods",5,"school","dependent noun"],
  ["kd:16233","새로이","saeroi","anew",5,"describing","adverb"],
  ["kd:28369","단골","dangol","regular (customer)",5,"people","noun"],
  ["kd:15982","먹고살다","meokgosalda","to make a living",5,"everyday-verbs","verb"],
  ["kd:25679","볼링","bolling","bowling",5,"sports","noun"],
  ["kd:28341","다가서다","dagaseoda","to step closer",5,"everyday-verbs","verb"],
  ["kd:15452","발끝","balkkeut","tiptoe",5,"body","noun"],
  ["kd:15398","가입자","gaipja","member / subscriber",5,"people","noun"],
  ["kd:15712","마음가짐","ma-eumgajim","mindset",5,"thinking","noun"],
  ["kd:25565","곧다","gotda","straight / upright",5,"personality|describing","adjective"],
  ["kd:28946","지폐","jipye","banknote",5,"shopping","noun"],
  ["kd:14263","대강","daegang","roughly",5,"how-much","adverb"],
  ["kd:15605","손잡다","sonjapda","to join hands",5,"social","verb"],
  ["kd:89373","횟수","hoesu","number of times",5,"time","noun"],
  ["kd:37213","급속히","geupsoki","rapidly / quickly",5,"describing","adverb"],
  ["kd:15732","개다","gaeda","to clear up (weather)",5,"weather","verb"],
  ["kd:25483","촌스럽다","chonseureopda","tacky (unrefined)",5,"clothes","adjective"],
  ["kd:14543","복숭아","boksung-a","peach",5,"fruits","noun"],
  ["kd:15907","사투리","saturi","dialect",5,"talking","noun"],
  ["kd:31748","정보화","jeongbohwa","informatization (IT)",5,"talking","noun"],
  ["kd:13971","시일","siil","time / days (needed)",5,"time","noun"],
  ["kd:13988","식료품","singnyopum","groceries",5,"cooking","noun"],
  ["kd:24967","이해관계","ihaegwangye","interests (at stake)",5,"shopping","noun"],
  ["kd:15809","순하다","sunhada","gentle / mild",5,"personality","adjective"],
  ["kd:22101","올려다보다","ollyeodaboda","to look up (at)",5,"daily-routine|everyday-verbs","verb"],
  ["kd:14820","동화책","donghwachaek","storybook",5,"arts","noun"],
  ["kd:14387","도리어","dorieo","on the contrary",5,"feelings","adverb"],
  ["kd:24063","의류","uiryu","clothing",5,"clothes","noun"],
  ["kd:15852","습기","seupgi","moisture",5,"weather","noun"],
  ["kd:49226","세제","seje","detergent",5,"home","noun"],
  ["kd:15662","사상","sasang","in history (ever)",5,"time","noun"],
  ["kd:14683","아쉬움","aswium","regret / disappointment",5,"feelings","noun"],
  ["kd:24842","잔디밭","jandibat","lawn",5,"landscape","noun"],
  ["kd:84362","학비","hakbi","tuition",5,"shopping","noun"],
  ["kd:25982","주전자","jujeonja","kettle",5,"cooking","noun"],
  ["kd:16342","난방","nanbang","heating",5,"home","noun"],
  ["kd:15695","비만","biman","obesity",5,"hospital","noun"],
  ["kd:24898","창구","changgu","service window",5,"home","noun"],
  ["kd:15234","뜻밖에","tteutbakke","unexpectedly",5,"thinking","adverb"],
  ["kd:14654","꾸중","kkujung","scolding",5,"talking","noun"],
  ["kd:28075","고급스럽다","gogeupseureopda","luxurious / classy",5,"describing","adjective"],
  ["kd:22085","올라서다","ollaseoda","to step up onto",5,"everyday-verbs","verb"],
  ["kd:29001","진찰","jinchal","medical checkup",5,"hospital","noun"],
  ["kd:28583","농사일","nongsail","farm work",5,"general","noun"],
  ["kd:26145","중순","jungsun","middle of the month",5,"months","noun"],
  ["kd:24773","자리","jari","mat (bedding)",5,"general","noun"],
  ["kd:81244","평상시","pyeongsangsi","normal times",5,"time","noun"],
  ["kd:15156","떠나오다","tteonaoda","to leave (and come here)",5,"everyday-verbs","verb"],
  ["kd:15698","비바람","bibaram","wind and rain",5,"weather","noun"],
  ["kd:15006","뒤편","dwipyeon","back side",5,"directions","noun"],
  ["kd:14499","번거롭다","beongeoropda","cumbersome",5,"feelings","adjective"],
  ["kd:15857","반짝거리다","banjjakgeorida","to glitter",5,"describing","verb"],
  ["kd:15115","땅바닥","ttangbadak","bare ground",5,"landscape","noun"],
  ["kd:15667","사업자","sa-eopja","business operator",5,"shopping","noun"],
  ["kd:25682","경제력","gyeongjeryeok","financial means",5,"shopping","noun"],
  ["kd:24888","이용자","iyongja","user",5,"people","noun"],
  ["kd:15625","수도꼭지","sudokkokji","faucet",5,"home","noun"],
  ["kd:87595","화장지","hwajangji","toilet tissue",5,"home","noun"],
  ["kd:27740","즉석","jeukseok","on the spot / instant",5,"time","noun"],
  ["kd:31690","전시장","jeonsijang","exhibition hall",5,"city","noun"],
  ["kd:14331","어느덧","eoneudeot","before one knows it",5,"time","adverb"],
  ["kd:24033","어찌하다","eojjihada","to do (in what way)",5,"general","verb"],
  ["kd:24034","교복","gyobok","school uniform",5,"clothes","noun"],
  ["kd:89164","환율","hwanyul","exchange rate",5,"shopping","noun"],
  ["kd:37145","그제야","geujeya","only then",5,"time","adverb"],
  ["kd:14971","두리번거리다","duribeongeorida","to glance around",5,"everyday-verbs","verb"],
  ["kd:37063","그런대로","geureondaero","passably / not bad",5,"feelings","adverb"],
  ["kd:86425","해","hae","harm",5,"general","noun"],
  ["kd:15013","뒷골목","dwigolmok","back alley",5,"city","noun"],
  ["kd:15177","얻어먹다","eodeomeokda","to get treated (a meal)",5,"cooking","verb"],
  ["kd:31711","절약","jeoryak","saving (not wasting)",5,"shopping","noun"],
  ["kd:16179","값싸다","gapssada","cheap",5,"shopping","adjective"],
  ["kd:24887","장인","jang-in","wife’s father",5,"family","noun"],
  ["kd:25135","인하","inha","reduction (price cut)",5,"shopping","noun"],
  ["kd:24030","교내","gyonae","on campus / in school",5,"city","noun"],
  ["kd:16611","서양인","seoyang-in","Westerner",5,"people","noun"],
  ["kd:37249","차창","chachang","car window",5,"transport","noun"],
  ["kd:26718","원서","wonseo","application (form)",5,"social","noun"],
  ["kd:15481","방바닥","bangbadak","room floor",5,"home","noun"],
  ["kd:15958","시금치","sigeumchi","spinach",5,"vegetables","noun"],
  ["kd:14314","약혼녀","yakhonnyeo","fiancée",5,"social","noun"],
  ["kd:16596","생활비","saenghwalbi","living expenses",5,"shopping","noun"],
  ["kd:29045","서툴다","seotulda","unskilled",5,"thinking","adjective"],
  ["kd:16191","강수량","gangsuryang","precipitation",5,"weather","noun"],
  ["kd:87095","활발히","hwalbalhi","actively",5,"personality","adverb"],
  ["kd:24069","교재","gyojae","teaching materials",5,"school","noun"],
  ["kd:16473","상반기","sangbangi","first half of the year",5,"months","noun"],
  ["kd:31811","제출","jechul","submission",5,"school","noun"],
  ["kd:24862","참석자","chamseokja","attendee",5,"people","noun"],
  ["kd:49262","클래식","keullaesik","classical music",5,"music","noun"],
  ["kd:15660","사무직","samujik","office job",5,"jobs","noun"],
  ["kd:28325","놓아두다","noaduda","to put and leave",5,"everyday-verbs","verb"],
  ["kd:37066","그리움","geurium","longing / yearning",5,"feelings","noun"],
  ["kd:14123","영","yeong","not at all",5,"numbers","adverb"],
  ["kd:36869","귀가","gwiga","returning home",5,"daily-routine","noun"],
  ["kd:25294","전문직","jeonmunjik","profession",5,"jobs","noun"],
  ["kd:14343","대상자","daesangja","eligible person",5,"people","noun"],
  ["kd:23826","눈가","nunga","area around the eyes",5,"body","noun"],
  ["kd:24059","의논","uinon","discussion",5,"talking","noun"],
  ["kd:23981","관람","gwallam","viewing (a show)",5,"arts","noun"],
  ["kd:14069","신세대","sinsedae","new generation",5,"society","noun"],
  ["kd:16485","썩","sseok","very",5,"how-much","adverb"],
  ["kd:25014","저울","jeoul","scale (for weighing)",5,"cooking","noun"],
  ["kd:14322","양보","yangbo","yielding (giving way)",5,"social","noun"],
  ["kd:24060","교육자","gyoyukja","educator",5,"school","noun"],
  ["kd:28340","늦어지다","neujeojida","to be delayed",5,"time","verb"],
  ["kd:49231","소규모","sogyumo","small scale",5,"describing","noun"],
  ["kd:23982","관람객","gwallamgaek","visitor / spectator",5,"arts","noun"],
  ["kd:15635","수시로","susiro","frequently",5,"how-much","adverb"],
  ["kd:15590","속마음","songma-eum","true feelings",5,"thinking","noun"],
  ["kd:14367","더러워지다","deoreowojida","to get dirty",5,"appearance","verb"],
  ["kd:15109","얼마간","eolmagan","for a while / some",5,"time","noun"],
  ["kd:14371","더욱더","deoukdeo","all the more",5,"how-much","adverb"],
  ["kd:14795","동그랗다","donggeurata","round",5,"describing","adjective"],
  ["kd:28327","눈감다","nungamda","to close one’s eyes",5,"everyday-verbs","verb"],
  ["kd:16586","생방송","saengbangsong","live broadcast",5,"talking","noun"],
  ["kd:89073","효자","hyoja","devoted son",5,"people","noun"],
  ["kd:15670","사회생활","sahoesaenghwal","working life (in society)",5,"social","noun"],
  ["kd:24010","괴로워하다","goerowohada","to be distressed",5,"feelings","verb"],
  ["kd:25023","인간성","inganseong","humanity (human nature)",5,"personality","noun"],
  ["kd:84233","학력","hangnyeok","educational background",5,"thinking","noun"],
  ["kd:14794","동그라미","donggeurami","circle",5,"describing","noun"],
  ["kd:27826","출국","chulguk","leaving the country",5,"travel|society","noun"],
  ["kd:15703","강조","gangjo","emphasis",5,"how-much","noun"],
  ["kd:15992","멍멍","meongmeong","woof (bow-wow)",5,"animals","adverb"],
  ["kd:15400","간편하다","ganpyeonhada","convenient / easy",5,"describing","adjective"],
  ["kd:15757","미끄럽다","mikkeureopda","slippery",5,"describing","adjective"],
  ["kd:24980","재학","jaehak","enrollment (at school)",5,"school","noun"],
  ["kd:37169","근교","geungyo","outskirts",5,"city","noun"],
  ["kd:15671","사회자","sahoeja","host (MC)",5,"people","noun"],
  ["kd:15749","빗방울","bibang-ul","raindrop",5,"weather","noun"],
  ["kd:89071","효도","hyodo","filial piety",5,"social","noun"],
  ["kd:26771","윗사람","wisaram","one’s elder / superior",5,"people","noun"],
  ["kd:15674","산길","sangil","mountain trail",5,"landscape","noun"],
  ["kd:27802","지방","jibang","fat (body)",5,"hospital","noun"],
  ["kd:83344","포근하다","pogeunhada","cozy (mild)",5,"weather","adjective"],
  ["kd:24822","이롭다","iropda","beneficial",5,"describing","adjective"],
  ["kd:13984","시청률","sicheongnyul","TV ratings",5,"arts","noun"],
  ["kd:13962","시디","sidi","CD",5,"talking","noun"],
  ["kd:15600","손등","sondeung","back of the hand",5,"body","noun"],
  ["kd:14389","도마","doma","cutting board",5,"cooking","noun"],
  ["kd:14651","꾸준하다","kkujunhada","steady / consistent",5,"personality","adjective"],
  ["kd:26723","월세","wolse","monthly rent",5,"home","noun"],
  ["kd:24045","음력","eumnyeok","lunar calendar",5,"months","noun"],
  ["kd:15302","몸속","momsok","inside the body",5,"body","noun"],
  ["kd:14876","안과","angwa","eye clinic",5,"hospital","noun"],
  ["kd:28956","직장인","jikjang-in","office worker",5,"jobs","noun"],
  ["kd:24502","아랫사람","araesaram","one’s junior",5,"people","noun"],
  ["kd:24606","입국","ipguk","entry (into a country)",5,"travel|society","noun"],
  ["kd:26763","위험성","wiheomseong","risk",5,"describing","noun"],
  ["kd:15225","역사상","yeoksasang","in history",5,"general","noun"],
  ["kd:83639","풀어지다","pureojida","to come undone",5,"clothes","verb"],
  ["kd:25442","초저녁","chojeonyeok","early evening",5,"time","noun"],
  ["kd:14072","신제품","sinjepum","new release (product)",5,"shopping","noun"],
  ["kd:15890","밤새우다","bamsae-uda","to stay up all night",5,"daily-routine|everyday-verbs","verb"],
  ["kd:14809","동양인","dong-yang-in","Asian (person)",5,"people","noun"],
  ["kd:15708","문법","munbeop","grammar",5,"talking","noun"],
  ["kd:22164","외아들","oeadeul","only son",5,"family","noun"],
  ["kd:85583","한여름","hannyeoreum","midsummer",5,"seasons","noun"],
  ["kd:24626","졸음","joreum","drowsiness",5,"hospital","noun"],
  ["kd:15469","밤색","bamsaek","chestnut brown",5,"colors","noun"],
  ["kd:28423","내달","naedal","next month",5,"months","noun"],
  ["kd:15843","반말","banmal","informal speech",5,"talking","noun"],
  ["kd:24968","익다","ikda","familiar / practiced",5,"thinking","adjective"],
  ["kd:27098","유적지","yujeokji","historic site",5,"city","noun"],
  ["kd:24620","입사","ipsa","joining a company",5,"jobs","noun"],
  ["kd:14448","뛰어나오다","ttwieonaoda","to run out",5,"everyday-verbs","verb"],
  ["kd:15313","가득히","gadeuki","fully / to the brim",5,"how-much","adverb"],
  ["kd:15750","수입품","su-ippum","imported goods",5,"shopping","noun"],
  ["kd:37139","짜증스럽다","jjajeungseureopda","irritated",5,"feelings","adjective"],
  ["kd:24994","재활용품","jaehwaryongpum","recyclables",5,"home","noun"],
  ["kd:15081","따로따로","ttarottaro","individually",5,"social","adverb"],
  ["kd:28328","눈뜨다","nuntteuda","to open one’s eyes",5,"everyday-verbs","verb"],
  ["kd:16701","쓴맛","sseunmat","bitter taste",5,"cooking","noun"],
  ["kd:89923","힘없이","himeopssi","weakly",5,"hospital","adverb"],
  ["kd:16229","앞바다","apbada","offshore sea",5,"sea|landscape","noun"],
  ["kd:32533","기혼","gihon","married",5,"social","noun"],
  ["kd:15206","뛰어놀다","ttwieonolda","to run and play",5,"everyday-verbs","verb"],
  ["kd:24518","불이익","bulliik","disadvantage (penalty)",5,"shopping","noun"],
  ["kd:71367","아하","aha","aha",5,"feelings|phrases","interjection"],
  ["kd:25537","곧이어","godieo","soon after",5,"time","adverb"],
  ["kd:24627","잠자리","jamjari","dragonfly",5,"animals","noun"],
  ["kd:15322","무덥다","mudeopda","muggy",5,"weather","adjective"],
  ["kd:13959","시댁","sidaek","husband’s family home",5,"family","noun"],
  ["kd:15316","무관심","mugwansim","indifference",5,"thinking","noun"],
  ["kd:71219","저기","jeogi","excuse me / um",5,"phrases|little-words","interjection"],
  ["kd:28142","캄캄하다","kamkamhada","pitch-dark",5,"describing","adjective"],
  ["kd:84904","한밤중","hanbamjung","middle of the night",5,"time","noun"],
  ["kd:28174","큰아들","keunadeul","eldest son",5,"family","noun"],
  ["kd:25293","전문점","jeonmunjeom","specialty store",5,"city","noun"],
  ["kd:85355","해물","haemul","seafood",5,"cooking|sea","noun"],
  ["kd:24053","교육비","gyoyukbi","education costs",5,"school","noun"],
  ["kd:25434","초여름","choyeoreum","early summer",5,"seasons","noun"],
  ["kd:85716","해수욕장","haesuyokjang","swimming beach",5,"city|sea","noun"],
  ["kd:84116","한낮","hannat","midday",5,"time","noun"],
  ["kd:14549","볶음","bokkeum","stir-fry (dish)",5,"korean-food","noun"],
  ["kd:16480","싼값","ssangap","low price",5,"shopping","noun"],
  ["kd:25559","최고급","choegogeup","top grade",5,"how-much","noun"],
  ["kd:14542","복사기","boksagi","copy machine",5,"jobs","noun"],
  ["kd:22000","외갓집","oegajip","mother’s parents’ home",5,"family","noun"],
  ["kd:24985","재활용","jaehwaryong","recycling",5,"daily-routine","noun"],
  ["kd:26617","외할아버지","oeharabeoji","grandpa (mother’s side)",5,"family","noun"],
  ["kd:27817","축구장","chukgujang","soccer field",5,"city","noun"],
  ["kd:28065","고궁","gogung","old palace",5,"arts","noun"],
  ["kd:67413","뭘","mwol","don’t mention it",5,"greetings|questions|phrases","interjection"],
  ["kd:24830","작은아버지","jageunabeoji","uncle (father’s younger brother)",5,"family","noun"],
  ["kd:14326","양옆","yangnyeop","both sides (left, right)",5,"directions","noun"],
  ["kd:14153","예식장","yesikjang","wedding hall",5,"social","noun"],
  ["kd:28175","큰아버지","keunabeoji","father’s older brother",5,"family","noun"],
  ["kd:14289","야옹","yaong","meow",5,"animals","adverb"],
  ["kd:22143","올여름","ollyeoreum","this summer",5,"seasons","noun"],
  ["kd:21127","분필","bunpil","chalk",5,"school","noun"],
  ["kd:16600","생활용품","saenghwallyongpum","daily necessities",5,"home","noun"],
  ["kd:84081","한겨울","hangyeoul","midwinter",5,"seasons","noun"],
  ["kd:87950","허허","heoheo","ho-ho (laugh)",5,"hospital","adverb"],
  ["kd:14808","동서남북","dongseonambuk","all four directions",5,"directions","noun"],
  ["kd:28339","늦가을","neutga-eul","late fall",5,"seasons","noun"],
  ["kd:28171","큰딸","keunttal","eldest daughter",5,"family","noun"],
  ["kd:24522","국제선","gukjeseon","international flight",5,"transport","noun"],
  ["kd:28558","냉방","naengbang","air-conditioning",5,"home","noun"],
  ["kd:24538","국내선","gungnaeseon","domestic flight",5,"transport","noun"],
  ["kd:14012","연두색","yeondusaek","light green",5,"colors","noun"],
  ["kd:31774","제과점","jegwajeom","bakery",5,"city","noun"],
  ["kd:13991","식품점","sikpumjeom","grocery store",5,"city","noun"],
  ["kd:23398","눈병","nunbyeong","eye disease",5,"hospital","noun"],
  ["kd:14321","양력","yangnyeok","solar calendar",5,"months","noun"],
  ["kd:13969","시외버스","sioebeoseu","intercity bus",5,"transport","noun"],
  ["kd:26146","중식","jungsik","Chinese food",5,"meals","noun"],
  ["kd:24833","작은어머니","jageuneomeoni","aunt (wife of father’s younger brother)",5,"family","noun"],
  ["kd:28552","내후년","naehunyeon","in three years’ time",5,"months","noun"],
  ["kd:28178","큰어머니","keuneomeoni","father’s older brother’s wife",5,"family","noun"],
  ["kd:14144","예컨대","yekeondae","for example",5,"thinking","adverb"],
];

````

### `src/ankiImport.js`

````text
const MAX_IMPORT_CARDS = 5000;

const clean = (value, max = 1000) => {
  let input = String(value ?? '');
  if (typeof document !== 'undefined' && /<[^>]+>/.test(input)) {
    try {
      input = new DOMParser().parseFromString(input, 'text/html').body.textContent || '';
    } catch {
      input = input.replace(/<[^>]*>/g, '');
    }
  } else {
    input = input.replace(/<[^>]*>/g, '');
  }
  return input
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/g, "'")
    .replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, max);
};

const headerKey = value => clean(value, 100).toLowerCase().replace(/[^a-z0-9]/g, '');

function parseDelimited(input, delimiter = ',') {
  const rows = [];
  let row = [];
  let field = '';
  let quoted = false;
  for (let index = 0; index < input.length; index += 1) {
    const char = input[index];
    if (quoted) {
      if (char === '"' && input[index + 1] === '"') { field += '"'; index += 1; }
      else if (char === '"') quoted = false;
      else field += char;
    } else if (char === '"') quoted = true;
    else if (char === delimiter) { row.push(field); field = ''; }
    else if (char === '\n') { row.push(field); rows.push(row); row = []; field = ''; }
    else if (char !== '\r') field += char;
  }
  if (field.length || row.length) { row.push(field); rows.push(row); }
  return rows.filter(cells => cells.some(cell => clean(cell).length));
}

const aliases = {
  ko: ['korean', 'word', 'front', 'ko', 'hangul', 'vocab'],
  english: ['english', 'meaning', 'back', 'en', 'glossen', 'translation', 'englishmeaning'],
  urdu: ['urdu', 'urdumeaning', 'urdu translation'],
  roman: ['romanization', 'roman', 'romaji', 'pronunciation', 'romanised'],
  category: ['category', 'categories', 'tags', 'tag', 'topic'],
  level: ['level', 'grade', 'difficulty'],
};

function valueFrom(record, names) {
  const entries = Object.entries(record);
  for (const name of names) {
    const match = entries.find(([key]) => headerKey(key) === headerKey(name));
    if (match && clean(match[1]).length) return match[1];
  }
  return '';
}

function objectToCard(record, index) {
  const ko = clean(valueFrom(record, aliases.ko), 500);
  const english = clean(valueFrom(record, aliases.english), 1000);
  const urdu = clean(valueFrom(record, aliases.urdu), 1000);
  if (!ko || (!english && !urdu)) return null;
  return {
    id: clean(record.id || record.noteId || `import-${index}`, 150),
    ko,
    roman: clean(valueFrom(record, aliases.roman), 200),
    english,
    urdu,
    category: clean(valueFrom(record, aliases.category), 200),
    level: Number(valueFrom(record, aliases.level)) || 0,
    deckName: clean(record.deck || record.deckName || record.deck_name, 100),
    source: 'User import',
    license: 'User-provided file — verify license',
  };
}

function rowsToCards(rows) {
  if (!rows.length) return [];
  const first = rows[0].map(headerKey);
  const hasHeader = first.some(cell => aliases.ko.some(alias => headerKey(alias) === cell) || aliases.english.some(alias => headerKey(alias) === cell));
  const headers = hasHeader ? rows[0] : ['korean', 'english', 'romanization', 'urdu', 'category', 'level'];
  const data = hasHeader ? rows.slice(1) : rows;
  const cards = [];
  for (let index = 0; index < data.length && cards.length < MAX_IMPORT_CARDS; index += 1) {
    const record = {};
    headers.forEach((header, column) => { record[header] = data[index][column] ?? ''; });
    const card = objectToCard(record, index);
    if (card) cards.push(card);
  }
  return cards;
}

export function parseTextCards(input, filename = 'cards.csv') {
  const source = String(input || '');
  if (!source.trim()) throw new Error('File khaali hai.');
  let cards;
  if (/\.json$/i.test(filename) || /^[\[{]/.test(source.trim())) {
    const parsed = JSON.parse(source);
    const list = Array.isArray(parsed) ? parsed : parsed.cards || parsed.notes;
    if (!Array.isArray(list)) throw new Error('JSON mein cards/notes array nahi mila.');
    cards = list.slice(0, MAX_IMPORT_CARDS).map(objectToCard).filter(Boolean);
  } else {
    const delimiter = source.includes('\t') ? '\t' : source.includes(';') ? ';' : ',';
    cards = rowsToCards(parseDelimited(source, delimiter));
  }
  if (!cards.length) throw new Error('Koi valid Korean/meaning card nahi mila. Headers: korean, english, romanization, urdu.');
  return { cards, truncated: cards.length >= MAX_IMPORT_CARDS };
}

function resultRows(result) {
  if (!result?.length) return [];
  const [columns, ...values] = [result[0].columns, ...result[0].values];
  return values.map(row => Object.fromEntries(columns.map((column, index) => [column, row[index]])));
}

export async function parseApkg(file) {
  const [{ unzipSync }, { default: initSqlJs }, { default: wasmUrl }] = await Promise.all([
    import('fflate'),
    import('sql.js'),
    import('sql.js/dist/sql-wasm.wasm?url'),
  ]);
  const SQL = await initSqlJs({ locateFile: () => wasmUrl });
  const archive = unzipSync(new Uint8Array(await file.arrayBuffer()));
  const collection = archive['collection.anki2'] || archive['collection.anki21'];
  if (!collection) throw new Error('APKG mein collection.anki2 nahi mila. CSV export try karein.');
  const db = new SQL.Database(collection);
  try {
    let deckNames = {};
    try {
      const col = resultRows(db.exec('SELECT decks FROM col'))[0];
      if (col?.decks) {
        const decks = JSON.parse(col.decks);
        deckNames = Object.fromEntries(Object.entries(decks).map(([id, deck]) => [String(id), clean(deck.name || 'Imported deck', 100)]));
      }
    } catch { /* Older APKG files may not have deck metadata. */ }
    const notes = resultRows(db.exec('SELECT id, flds, tags FROM notes'));
    const noteMap = new Map(notes.map(note => [String(note.id), note]));
    const cardRows = resultRows(db.exec('SELECT id, nid, did FROM cards'));
    const cards = [];
    for (const row of cardRows.slice(0, MAX_IMPORT_CARDS)) {
      const note = noteMap.get(String(row.nid));
      if (!note) continue;
      const fields = String(note.flds || '').split('\u001f');
      const ko = clean(fields[0], 500);
      const english = clean(fields.slice(1).join(' / '), 1000);
      if (!ko || !english) continue;
      cards.push({
        id: `apkg:${row.id}`,
        ko,
        roman: '',
        english,
        urdu: '',
        category: clean(note.tags, 200),
        level: 0,
        deckName: deckNames[String(row.did)] || 'Imported APKG',
        source: 'User APKG import',
        license: 'User-provided file — verify license',
      });
    }
    if (!cards.length) throw new Error('APKG se text cards extract nahi hue. CSV export try karein.');
    return { cards, truncated: cardRows.length >= MAX_IMPORT_CARDS };
  } finally {
    db.close();
  }
}

````

### `src/data.js`

````text
// Server-side tutor model catalog. The browser uses the server default and does not expose model switching.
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
      { type: 'text', heading: 'Yaad rakhne ka rule', body: 'Consonant + vowel milkar syllable banate hain. Agar akhir mein consonant ho to use 받침 (batchim) kehte hain. Sirf parhne ki practice kaafi nahi; likhna bhi zaroori hai.' },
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
        { ko: '한', roman: 'han', urdu: 'ایک syllable' }, { ko: '국', roman: 'guk', urdu: 'ملک / country' }, { ko: '어', roman: 'eo', urdu: 'آواز / زبان' },
        { ko: '는', roman: 'neun', urdu: 'topic particle' }, { ko: '사', roman: 'sa', urdu: 'person / four' }, { ko: '람', roman: 'ram', urdu: 'part of 사람' },
      ] },
      { type: 'dialogue', ko: '한국어 공부해요.', roman: 'Hangugeo gongbu-hae-yo.', urdu: 'میں Korean پڑھ رہا/رہی ہوں۔', note: '한국어 = Korean language; 공부해요 = study.' },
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
    summary: 'Naam, country, background aur seekhne ka intention batane ka simple template.',
    source: 'Original interview-ready self-introduction template; official second-round interview also values attitude and safety awareness.',
    official: 'https://epstopik.hrdkorea.or.kr/epstopik/skill/SkillTest.do?lang=en',
    blocks: [
      { type: 'dialogue', ko: '안녕하세요. 저는 Ahmed입니다. 파키스탄에서 왔습니다.', roman: 'Annyeonghaseyo. Jeoneun Ahmed-ibnida. Pakiseut-an-eseo was-seubnida.', urdu: 'السلام علیکم۔ میں احمد ہوں۔ میں پاکستان سے آیا/آئی ہوں۔', note: 'Country ka naam apne hisaab se badlo.' },
      { type: 'words', heading: 'Introduction words', items: [
        { ko: '제 이름은', roman: 'Je i-reumeun', urdu: 'میرا نام' }, { ko: '어디에서', roman: 'E-odi-eseo', urdu: 'کہاں سے' },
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
        { ko: '주세요', roman: 'ju-se-yo', urdu: 'دیجیے / Please give' }, { ko: '하세요', roman: 'ha-se-yo', urdu: 'کیجیے' },
        { ko: '마세요', roman: 'ma-se-yo', urdu: 'نہ کریں' }, { ko: '천천히', roman: 'cheon-cheon-hi', urdu: 'آہستہ' },
      ] },
      { type: 'dialogue', ko: '도구를 준비하세요.', roman: 'Do-gu-leul jun-bi-ha-se-yo.', urdu: 'اوزار تیار کریں۔' },
      { type: 'dialogue', ko: '여기서 사진을 찍지 마세요.', roman: 'Ye-gi-seo sa-jin-eul jjik-ji ma-se-yo.', urdu: 'یہاں تصویر نہ لیں۔' },
      { type: 'grammar', heading: '-지 마세요', body: '-지 마세요 = “do not …”. Example: 위험해서 들어가지 마세요. — Khatre ki jagah andar na jao.' },
      { type: 'text', heading: 'Listening clue', body: 'Command mein aksar please / please stop / do not ka matlab hota hai. Pehle verb ko pakdo, phir object ko.' },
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
    summary: '1–10 numbers, o’clock aur “nikalkar jana” sentences.',
    source: 'Original listening/reading practice for numbers and time, a core EPS-TOPIK listening area.',
    official: 'https://epstopik.hrdkorea.or.kr/epstopik/abot/exam/selectStandardDesc.do?lang=en',
    blocks: [
      { type: 'words', heading: 'Numbers 1–10', items: [
        { ko: '하나 / 둘 / 셋 / 넷', roman: 'hana / dul / set / net', urdu: '1 / 2 / 3 / 4' },
        { ko: '다섯 / 여섯 / 일곱', roman: 'daseot / yeoseot / ilgop', urdu: '5 / 6 / 7' },
        { ko: '여덟 / 아홉 / 열', roman: 'yeodeol / ahop / yeol', urdu: '8 / 9 / 10' },
      ] },
      { type: 'dialogue', ko: '내일 아침 7시에 출발합니다.', roman: 'Nae-il achim 7seshi-e chulbal-hamnida.', urdu: 'کل صبح 7 بجے روانہ ہوں گے۔', note: '아침 = morning; 출발합니다 = depart.' },
      { type: 'grammar', heading: '시 ke saath time', body: '시 / 에 time ke saath use hota hai. 3시 = 3 o’clock; 아침 7시 = subah 7 baje.' },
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
        { ko: '도구', roman: 'do-gu', urdu: 'اوزار' }, { ko: '준비', roman: 'jun-bi', urdu: 'تیاری' },
      ] },
      { type: 'dialogue', ko: '작업을 시작합니다.', roman: 'Jak-eobeul sijak-hamnida.', urdu: 'کام شروع ہو رہا ہے۔' },
      { type: 'dialogue', ko: '작업을 멈추세요.', roman: 'Jak-eobeul meom-chuse-yo.', urdu: 'کام روک دیں۔' },
      { type: 'dialogue', ko: '도구를 준비하세요.', roman: 'Do-gu-leul jun-bi-ha-se-yo.', urdu: 'اوزار تیار کریں۔' },
      { type: 'text', heading: 'Workplace culture', body: 'Safety pehle, instruction dhyan se suno, aur agar samajh na aaye to polite tarike se poochho: “다시 말씀해 주세요” — please repeat.' },
    ],
    vocab: ['작업', '감독관', '도구', '준비', '시작', '멈춤', '주의', '확인'],
  },
  {
    id: 'work-instructions', week: 5, title: 'Work instructions aur reporting', titleEn: 'Work instructions and reporting', category: 'Workplace', duration: 50, level: 'Elementary', cover: '보', color: '#0ea5e9',
    summary: 'Prepare, check, stop aur report karne wale short instructions.',
    source: 'Original worksite instruction lesson; official interview also tests instruction execution and safety awareness.',
    official: 'https://epstopik.hrdkorea.or.kr/epstopik/skill/SkillTest.do?lang=en',
    blocks: [
      { type: 'words', heading: 'Action words', items: [
        { ko: '시작', roman: 'sijak', urdu: 'شروع' }, { ko: '멈춤', roman: 'meom-chum', urdu: 'رکنا' },
        { ko: '확인', roman: 'hwag-in', urdu: 'چیک / تصدیق' }, { ko: '보고', roman: 'bo-go', urdu: 'رپورٹ' },
      ] },
      { type: 'dialogue', ko: '작업이 끝나면 보고하세요.', roman: 'Jak-eopi kkun-na-myeon bo-go-ha-se-yo.', urdu: 'کام ختم ہونے پر رپورٹ کریں۔' },
      { type: 'dialogue', ko: '이 도구를 조심해서 쓰세요.', roman: 'I do-gu-leul jo-sim-hae-seo sseu-se-yo.', urdu: 'اس اوزار کو احتیاط سے استعمال کریں۔' },
      { type: 'grammar', heading: '하면 / 으면', body: '-면 / -으면 = “if / when”. 작업이 끝나면 = when work is finished.' },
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
        { ko: '도구', roman: 'do-gu', urdu: 'اوزار' }, { ko: '안전', roman: 'an-jeon', urdu: 'حفاظت' },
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
  { ko: '도구', roman: 'do-gu', urdu: 'اوزار', english: 'Tool', category: 'Work' },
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
  { id: 'l8', type: 'listening', text: '오늘은 수요일입니다.', question: 'Listening: aaj kaun sa din hai?', options: ['Wednesday', 'Monday', 'Tuesday', 'Thursday'], answer: 0, explanation: '수요일 = Wednesday.' },
  { id: 'l9', type: 'listening', text: '이 도구를 조심해서 쓰세요.', question: 'Listening: tools ko kaise use karna hai?', options: ['Dhyan se', 'Tezi se', 'Bina dekhe', 'Dusron ko dete hue'], answer: 0, explanation: '조심해서 = carefully.' },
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
    ['Tool', '도구', 'Do-gu', 'اوزار', 'Tool word flashcard.'],
    ['Prepare', '준비하세요', 'Jun-bi-ha-se-yo', 'تیار کریں', 'Instruction likho.'],
    ['Start', '시작합니다', 'Sijak-hamnida', 'شروع ہو رہا ہے', 'Start sentence practice.'],
    ['Stop', '멈추세요', 'Meom-chu-se-yo', 'رک جائیں', 'Stop instruction practice.'],
    ['Week 5 review', '작업을 시작합니다', 'Jak-eobeul sijak-hamnida', 'کام شروع ہو رہا ہے', 'Work sentence ka mini quiz.'],
  ],
  [
    ['Construction', '건설', 'Geon-seol', 'تعمیر', 'Civil word flashcard.'],
    ['Construction work', '공사', 'Gong-sa', 'تعمیری کام', 'Apna example banao.'],
    ['Rebar', '철근', 'Cheol-geun', 'ریبار', 'Rebar phrase practice.'],
    ['Concrete', '콘크리트', 'Kon-keu-riteu', 'کنکریٹ', 'Concrete sentence banao.'],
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
    ['Week 7 review', '정답을 고르세요', 'Jeong-dap-eul go-reu-se-yo', 'صحیح جواب منتخب کریں', '20 reading + 20 listening questions.'],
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
      { heading: 'Workplace instruction', body: 'Supervisor ki instruction sun kar action lo: prepare tools, start work, stop work. Agar samajh na aaye to repeat maango.', ko: '도구를 준비하세요.', roman: 'Do-gu-leul jun-bi-ha-se-yo.', urdu: 'اوزار تیار کریں۔' },
      { heading: 'Open-test routine', body: 'Official open reading/listening tests download karo, timed practice karo, phir answers/scripts se apni errors review karo. Ye practice samples hain, confidential exam questions nahi.', ko: '정답을 고르세요.', roman: 'Jeong-dap-eul go-reu-se-yo.', urdu: 'صحیح جواب منتخب کریں۔' },
    ],
  },
  {
    id: 'anki-workflow',
    title: 'Anki · spaced repetition workflow',
    source: 'Anki open-source spaced-repetition application; original workflow written for this academy.',
    license: 'Anki is open source; check the license of any shared deck or media before reuse',
    url: 'https://apps.anki.net/',
    note: 'Is module mein koi third-party deck, audio ya text copy nahi kiya gaya. Apne original flashcards banao aur CSV export use karke apni study routine complete karo.',
    items: [
      { heading: 'Front: Korean word', body: 'Card ke front par Korean word rakho. Back par romanization, Urdu meaning, English aur ek example sentence rakho.', ko: '철근', roman: 'Cheol-geun', urdu: 'ریبار' },
      { heading: 'Review schedule', body: 'Roz naye cards ke saath purane cards review karo. Jo card galat ho usay jaldi dobara dekho; jo yaad ho usay zyada gap do.', ko: '복습', roman: 'Bog-seup', urdu: 'دہرانا' },
      { heading: 'Audio and speaking', body: 'Har card ke saath apni awaz mein bolo. Browser Korean voice available na ho to official audio ya ek Korean-speaking partner use karein.', ko: '말하기', roman: 'Mal-ha-gi', urdu: 'بولنا' },
    ],
  },
];

````

### `src/firebase.js`

````text
import { initializeApp, getApps, getApp } from 'firebase/app';
import {
  getAuth,
  browserLocalPersistence,
  setPersistence,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
  signOut,
  updateProfile,
} from 'firebase/auth';
import {
  getFirestore,
  doc,
  getDoc,
  updateDoc,
  writeBatch,
  serverTimestamp,
} from 'firebase/firestore';
import firebaseConfig from '../firebase-applet-config.json';

const app = getApps().length ? getApp() : initializeApp(firebaseConfig);
export const auth = getAuth(app);
// Explicit database ID is mandatory for AI Studio Enterprise Firestore instances.
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
export const googleProvider = new GoogleAuthProvider();

// Keep learners signed in persistently across page reloads and browser restarts.
export const persistenceReady = setPersistence(auth, browserLocalPersistence).catch((err) => {
  console.warn('Auth persistence setup failed:', { code: typeof err?.code === 'string' ? err.code.slice(0, 80) : '' });
});

export const OperationType = {
  CREATE: 'create',
  UPDATE: 'update',
  DELETE: 'delete',
  LIST: 'list',
  GET: 'get',
  WRITE: 'write',
};

export function handleFirestoreError(error, operationType) {
  const code = typeof error?.code === 'string' ? error.code.slice(0, 80) : '';
  // Keep provider messages and document paths out of logs and thrown payloads:
  // Firestore paths can contain the authenticated user's UID.
  console.error('Progress sync error:', { code, operationType });
  throw new Error(JSON.stringify({
    error: 'Progress sync failed',
    operationType,
    ...(code ? { code } : {}),
  }));
}

// Validation constants synchronized verbatim with firebase-blueprint.json & firestore.rules.
export const USERNAME_REGEX = /^[a-z0-9_]{3,24}$/;
export const DISPLAY_NAME_REGEX = /^[a-zA-Z0-9_.\- ]+$/;
export const DATE_KEY_REGEX = /^(|[0-9]{4}-[0-9]{2}-[0-9]{2})$/;
export const VALID_THEMES = ['light', 'night', 'oled'];
export const VALID_GOALS = [30, 45, 60];
export const MAX_COMPLETED = 50;
export const MAX_KNOWN_CARDS = 300;
export const MAX_WEEK_CHECKS = 120;
export const MAX_DAY_CHECKS = 100;

const SYNTHETIC_DOMAIN = 'koreanlearn.app';

export function normalizeUsername(raw) {
  return String(raw || '').trim().toLowerCase();
}

export function validateUsernameInput(raw) {
  const normalized = normalizeUsername(raw);
  if (!normalized) return { ok: false, normalized: '', error: 'Username likhein.' };
  if (normalized.length < 3 || normalized.length > 24) {
    return { ok: false, normalized, error: 'Username 3 se 24 characters ka hona chahiye.' };
  }
  if (!USERNAME_REGEX.test(normalized)) {
    return {
      ok: false,
      normalized,
      error: 'Sirf lowercase letters (a-z), numbers (0-9) aur underscore (_) use karein.',
    };
  }
  return { ok: true, normalized, error: '' };
}

export function usernameToEmail(raw) {
  const check = validateUsernameInput(raw);
  if (!check.ok) throw new Error(check.error);
  return {
    normalized: check.normalized,
    email: `${check.normalized}@${SYNTHETIC_DOMAIN}`,
  };
}

export function sanitizeDisplayUsername(raw) {
  const cleaned = String(raw || '')
    .replace(/[^a-zA-Z0-9_.\- ]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 32);
  if (cleaned.length >= 2 && DISPLAY_NAME_REGEX.test(cleaned)) {
    return cleaned;
  }
  return 'Learner';
}

export function sanitizeSettings(raw) {
  const dailyGoal = VALID_GOALS.includes(Number(raw?.dailyGoal)) ? Number(raw.dailyGoal) : 45;
  return {
    dailyGoal,
    showRomanization: typeof raw?.showRomanization === 'boolean' ? raw.showRomanization : true,
    showUrdu: typeof raw?.showUrdu === 'boolean' ? raw.showUrdu : true,
  };
}

export function sanitizeTheme(raw) {
  return VALID_THEMES.includes(raw) ? raw : 'light';
}

export function sanitizeProgress(raw) {
  const completed = Array.isArray(raw?.completed)
    ? [...new Set(raw.completed.filter((item) => typeof item === 'string' && item.length > 0 && item.length <= 64))].slice(0, MAX_COMPLETED)
    : [];

  const knownCards = Array.isArray(raw?.knownCards)
    ? [...new Set(raw.knownCards.filter((item) => typeof item === 'string' && item.length > 0 && item.length <= 64))].slice(0, MAX_KNOWN_CARDS)
    : [];

  const weekChecks = {};
  if (raw?.weekChecks && typeof raw.weekChecks === 'object' && !Array.isArray(raw.weekChecks)) {
    const entries = Object.entries(raw.weekChecks);
    for (const [key, value] of entries) {
      if (Object.keys(weekChecks).length >= MAX_WEEK_CHECKS) break;
      if (typeof key === 'string' && key.length > 0 && key.length <= 32 && Boolean(value)) {
        weekChecks[key] = true;
      }
    }
  }

  const dayChecks = {};
  if (raw?.dayChecks && typeof raw.dayChecks === 'object' && !Array.isArray(raw.dayChecks)) {
    const entries = Object.entries(raw.dayChecks);
    for (const [key, value] of entries) {
      if (Object.keys(dayChecks).length >= MAX_DAY_CHECKS) break;
      if (typeof key === 'string' && key.length > 0 && key.length <= 16 && Boolean(value)) {
        dayChecks[key] = true;
      }
    }
  }

  const rawMinutes = Number(raw?.minutes);
  const minutes = Number.isFinite(rawMinutes) ? Math.min(1000000, Math.max(0, Math.round(rawMinutes))) : 0;

  const rawStreak = Number(raw?.streak);
  const streak = Number.isFinite(rawStreak) ? Math.min(36500, Math.max(1, Math.round(rawStreak))) : 1;

  const rawBest = Number(raw?.quizBest);
  const quizBest = Number.isFinite(rawBest) ? Math.min(100, Math.max(0, Math.round(rawBest))) : 0;

  const rawLast = typeof raw?.lastStudy === 'string' ? raw.lastStudy.trim().slice(0, 10) : '';
  const lastStudy = DATE_KEY_REGEX.test(rawLast) ? rawLast : '';

  return { completed, minutes, streak, lastStudy, weekChecks, dayChecks, quizBest, knownCards };
}

export function progressToUi(data) {
  const safe = sanitizeProgress(data);
  return {
    ...safe,
    lastStudy: safe.lastStudy || null,
  };
}

export function mergeProgress(localRaw, remoteRaw) {
  const local = sanitizeProgress(localRaw);
  const remote = sanitizeProgress(remoteRaw);
  const completed = [...new Set([...remote.completed, ...local.completed])].slice(0, MAX_COMPLETED);
  const knownCards = [...new Set([...remote.knownCards, ...local.knownCards])].slice(0, MAX_KNOWN_CARDS);
  const weekChecks = { ...remote.weekChecks };
  for (const [key, val] of Object.entries(local.weekChecks)) {
    if (Object.keys(weekChecks).length >= MAX_WEEK_CHECKS) break;
    if (val) weekChecks[key] = true;
  }
  const dayChecks = { ...remote.dayChecks };
  for (const [key, val] of Object.entries(local.dayChecks)) {
    if (Object.keys(dayChecks).length >= MAX_DAY_CHECKS) break;
    if (val) dayChecks[key] = true;
  }
  const lastStudy =
    local.lastStudy && remote.lastStudy
      ? local.lastStudy > remote.lastStudy
        ? local.lastStudy
        : remote.lastStudy
      : remote.lastStudy || local.lastStudy;

  return {
    completed,
    minutes: Math.max(remote.minutes, local.minutes),
    streak: Math.max(remote.streak, local.streak),
    lastStudy,
    weekChecks,
    dayChecks,
    quizBest: Math.max(remote.quizBest, local.quizBest),
    knownCards,
  };
}

export function progressFingerprint(raw) {
  const safe = sanitizeProgress(raw);
  const sortedChecks = Object.keys(safe.weekChecks).sort().reduce((acc, k) => {
    acc[k] = safe.weekChecks[k];
    return acc;
  }, {});
  const sortedDayChecks = Object.keys(safe.dayChecks).sort().reduce((acc, k) => {
    acc[k] = safe.dayChecks[k];
    return acc;
  }, {});
  return JSON.stringify({
    ...safe,
    completed: [...safe.completed].sort(),
    knownCards: [...safe.knownCards].sort(),
    weekChecks: sortedChecks,
    dayChecks: sortedDayChecks,
  });
}

export function friendlyAuthError(error) {
  const code = error?.code || '';
  switch (code) {
    case 'auth/operation-not-allowed':
      return 'Username/password login abhi available nahi hai. Google sign-in try karein ya account owner se provider enable karwayein.';
    case 'auth/email-already-in-use':
      return 'Yeh username pehle se registered hai. Login tab try karein ya doosra username chunein.';
    case 'auth/invalid-credential':
    case 'auth/wrong-password':
    case 'auth/user-not-found':
      return 'Username ya password galat hai. Dobara check karein.';
    case 'auth/weak-password':
      return 'Password kam az kam 6 characters ka hona chahiye.';
    case 'auth/invalid-email':
      return 'Username format sahi nahi hai. Letters, numbers aur underscore use karein.';
    case 'auth/too-many-requests':
      return 'Bahut zyada attempts hue hain. Thodi der baad try karein.';
    case 'auth/network-request-failed':
      return 'Internet connection check karein aur dobara try karein.';
    case 'auth/popup-closed-by-user':
      return 'Google sign-in cancel ho gaya.';
    case 'auth/popup-blocked':
      return 'Browser ne popup block kar diya. Popup allow karke dobara try karein.';
    default:
      return 'Sign in nahi ho saka. Dobara try karein.';
  }
}

let pendingRegistrationPromise = null;

export async function awaitPendingRegistration() {
  if (pendingRegistrationPromise) {
    try {
      await pendingRegistrationPromise;
    } catch {
      // Errors are surfaced to the registration form caller.
    }
  }
}

export async function registerWithUsername(rawUsername, password, initialPrefs, localProgress) {
  await persistenceReady;
  const { normalized, email } = usernameToEmail(rawUsername);
  if (typeof password !== 'string' || password.length < 6) {
    throw new Error('Password kam az kam 6 characters ka hona chahiye.');
  }

  let resolvePending;
  pendingRegistrationPromise = new Promise((resolve) => {
    resolvePending = resolve;
  });

  try {
    const cred = await createUserWithEmailAndPassword(auth, email, password);
    const displayName = sanitizeDisplayUsername(normalized);
    try {
      await updateProfile(cred.user, { displayName });
    } catch (err) {
      console.warn('Could not update Auth displayName:', { code: typeof err?.code === 'string' ? err.code.slice(0, 80) : '' });
    }

    const safePrefs = sanitizeSettings(initialPrefs);
    const safeTheme = sanitizeTheme(initialPrefs?.theme);
    const safeProgress = sanitizeProgress(localProgress);

    const profileRef = doc(db, 'users', cred.user.uid);
    const progressRef = doc(db, 'users', cred.user.uid, 'progress', 'state');

    const profilePayload = {
      userId: cred.user.uid,
      username: displayName,
      normalizedUsername: normalized,
      theme: safeTheme,
      dailyGoal: safePrefs.dailyGoal,
      showRomanization: safePrefs.showRomanization,
      showUrdu: safePrefs.showUrdu,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    };

    const progressPayload = {
      userId: cred.user.uid,
      ...safeProgress,
      updatedAt: serverTimestamp(),
    };

    try {
      const batch = writeBatch(db);
      batch.set(profileRef, profilePayload);
      batch.set(progressRef, progressPayload);
      await batch.commit();
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE);
    }

    return {
      user: cred.user,
      profile: { ...profilePayload, username: displayName },
      progress: progressToUi(safeProgress),
    };
  } finally {
    resolvePending?.();
    pendingRegistrationPromise = null;
  }
}

export async function loginWithUsername(rawUsername, password) {
  await persistenceReady;
  const { email } = usernameToEmail(rawUsername);
  if (typeof password !== 'string' || password.length === 0) {
    throw new Error('Password likhein.');
  }
  const cred = await signInWithEmailAndPassword(auth, email, password);
  return cred.user;
}

export async function loginWithGoogle() {
  await persistenceReady;
  const cred = await signInWithPopup(auth, googleProvider);
  return cred.user;
}

export async function logoutUser() {
  await signOut(auth);
}

export async function ensureUserDocuments(user, initialPrefs, localProgress) {
  const uid = user.uid;
  const profileRef = doc(db, 'users', uid);
  const progressRef = doc(db, 'users', uid, 'progress', 'state');

  let profileSnap;
  let progressSnap;
  try {
    [profileSnap, progressSnap] = await Promise.all([getDoc(profileRef), getDoc(progressRef)]);
  } catch (error) {
    handleFirestoreError(error, OperationType.GET);
  }

  const emailPrefix = user.email && user.email.endsWith(`@${SYNTHETIC_DOMAIN}`)
    ? user.email.slice(0, -(SYNTHETIC_DOMAIN.length + 1))
    : '';
  const safeNorm = USERNAME_REGEX.test(emailPrefix) ? emailPrefix : '';
  const fallbackName = sanitizeDisplayUsername(
    safeNorm || user.displayName || (user.email ? user.email.split('@')[0] : 'Learner'),
  );

  if (!profileSnap.exists() || !progressSnap.exists()) {
    const safePrefs = sanitizeSettings(initialPrefs);
    const safeTheme = sanitizeTheme(initialPrefs?.theme);
    const merged = progressSnap.exists()
      ? mergeProgress(localProgress, progressSnap.data())
      : sanitizeProgress(localProgress);

    try {
      const batch = writeBatch(db);
      if (!profileSnap.exists()) {
        batch.set(profileRef, {
          userId: uid,
          username: fallbackName,
          normalizedUsername: safeNorm,
          theme: safeTheme,
          dailyGoal: safePrefs.dailyGoal,
          showRomanization: safePrefs.showRomanization,
          showUrdu: safePrefs.showUrdu,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      }
      if (!progressSnap.exists()) {
        batch.set(progressRef, {
          userId: uid,
          ...merged,
          updatedAt: serverTimestamp(),
        });
      } else if (progressFingerprint(merged) !== progressFingerprint(progressSnap.data())) {
        batch.update(progressRef, {
          ...merged,
          updatedAt: serverTimestamp(),
        });
      }
      await batch.commit();
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE);
    }

    return {
      profile: profileSnap.exists()
        ? profileSnap.data()
        : {
            userId: uid,
            username: fallbackName,
            normalizedUsername: safeNorm,
            theme: safeTheme,
            ...safePrefs,
          },
      progress: progressToUi(merged),
      isNewOrMerged: true,
    };
  }

  const profileData = profileSnap.data();
  const remoteProgress = sanitizeProgress(progressSnap.data());
  const localSafe = sanitizeProgress(localProgress);
  const hasLocalWork =
    localSafe.completed.length > 0 ||
    localSafe.knownCards.length > 0 ||
    localSafe.quizBest > 0 ||
    localSafe.minutes > 0 ||
    Object.keys(localSafe.weekChecks).length > 0 ||
    Object.keys(localSafe.dayChecks).length > 0;

  if (hasLocalWork) {
    const merged = mergeProgress(localSafe, remoteProgress);
    if (progressFingerprint(merged) !== progressFingerprint(remoteProgress)) {
      try {
        await updateDoc(progressRef, {
          ...merged,
          updatedAt: serverTimestamp(),
        });
      } catch (error) {
        handleFirestoreError(error, OperationType.UPDATE);
      }
    }
    return { profile: profileData, progress: progressToUi(merged), isNewOrMerged: true };
  }

  return { profile: profileData, progress: progressToUi(remoteProgress), isNewOrMerged: false };
}

export async function saveUserProgress(uid, progress) {
  if (!uid) return;
  const safe = sanitizeProgress(progress);
  try {
    await updateDoc(doc(db, 'users', uid, 'progress', 'state'), {
      ...safe,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE);
  }
}

export async function saveUserProfile(uid, profilePatch) {
  if (!uid) return;
  const update = { updatedAt: serverTimestamp() };
  if (typeof profilePatch.username === 'string') {
    update.username = sanitizeDisplayUsername(profilePatch.username);
  }
  if (profilePatch.theme !== undefined) {
    update.theme = sanitizeTheme(profilePatch.theme);
  }
  if (profilePatch.dailyGoal !== undefined) {
    update.dailyGoal = VALID_GOALS.includes(Number(profilePatch.dailyGoal))
      ? Number(profilePatch.dailyGoal)
      : 45;
  }
  if (typeof profilePatch.showRomanization === 'boolean') {
    update.showRomanization = profilePatch.showRomanization;
  }
  if (typeof profilePatch.showUrdu === 'boolean') {
    update.showUrdu = profilePatch.showUrdu;
  }
  try {
    await updateDoc(doc(db, 'users', uid), update);
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE);
  }
}

````

### `src/main.jsx`

````text
import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import ErrorBoundary from './ErrorBoundary.jsx';
import './styles.css';

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  </React.StrictMode>,
);

````

### `src/styles.css`

````text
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

/* Auth, Account & Error Recovery */
.auth-screen,
.auth-loading-shell,
.error-boundary-shell {
  min-height: 100vh;
  display: grid;
  place-items: center;
  padding: 24px 16px;
  position: relative;
  isolation: isolate;
}

.auth-backdrop {
  position: fixed;
  inset: 0;
  z-index: 80;
  display: grid;
  place-items: center;
  padding: 20px 16px;
  background: rgba(8, 13, 24, 0.56);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
}

.auth-card,
.error-boundary-card {
  position: relative;
  width: min(440px, 100%);
  padding: 28px;
  border-radius: 26px;
  background: var(--surface-strong);
  border: 1px solid var(--border);
  box-shadow: var(--shadow-lg);
}

.auth-card-modal {
  max-height: 92vh;
  overflow-y: auto;
}

.auth-close {
  position: absolute;
  top: 16px;
  right: 16px;
}

.auth-brand {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 20px;
}

.auth-brand > div {
  display: flex;
  flex-direction: column;
  line-height: 1.15;
}

.auth-brand strong {
  font-size: 16px;
  letter-spacing: -0.2px;
}

.auth-brand small {
  margin-top: 4px;
  color: var(--accent);
  font-size: 10px;
  font-weight: 750;
  letter-spacing: 1.4px;
}

.auth-heading h1 {
  margin: 0;
  font-size: 26px;
  line-height: 1.15;
  letter-spacing: -0.6px;
}

.auth-heading p {
  margin: 8px 0 0;
  color: var(--muted);
  font-size: 14px;
  line-height: 1.5;
}

.auth-tabs {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 6px;
  margin: 22px 0 18px;
  padding: 5px;
  border-radius: 14px;
  background: var(--surface-soft);
  border: 1px solid var(--border);
}

.auth-tabs button {
  border: 0;
  border-radius: 10px;
  min-height: 38px;
  background: transparent;
  color: var(--muted);
  font-size: 14px;
  font-weight: 650;
  cursor: pointer;
  transition: background 0.2s var(--ease), color 0.2s var(--ease), box-shadow 0.2s var(--ease);
}

.auth-tabs button.active {
  background: var(--surface-strong);
  color: var(--text);
  box-shadow: 0 2px 8px rgba(16, 24, 40, 0.08);
}

.auth-form {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.auth-field {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.auth-field > span {
  font-size: 13px;
  font-weight: 650;
  color: var(--text-soft);
}

.auth-field input {
  width: 100%;
  min-height: 46px;
  padding: 10px 14px;
  border-radius: 13px;
  border: 1px solid var(--border-strong);
  background: var(--surface-soft);
  color: var(--text);
  font-size: 15px;
  transition: border-color 0.2s var(--ease), background 0.2s var(--ease);
}

.auth-field input:focus {
  border-color: var(--accent);
  background: var(--surface-strong);
  outline: none;
}

.auth-field > small {
  color: var(--muted);
  font-size: 12px;
}

.auth-input-wrap {
  position: relative;
  display: flex;
  align-items: center;
}

.auth-input-wrap input {
  padding-right: 64px;
}

.auth-pw-toggle {
  position: absolute;
  right: 8px;
  border: 0;
  background: transparent;
  color: var(--accent);
  font-size: 12px;
  font-weight: 700;
  padding: 6px 10px;
  border-radius: 8px;
  cursor: pointer;
}

.auth-error {
  padding: 11px 13px;
  border-radius: 12px;
  background: var(--red-soft);
  color: var(--red);
  border: 1px solid color-mix(in srgb, var(--red) 28%, transparent);
  font-size: 13px;
  line-height: 1.45;
}

.auth-submit {
  margin-top: 4px;
}

.auth-divider {
  display: flex;
  align-items: center;
  gap: 12px;
  margin: 16px 0;
  color: var(--faint);
  font-size: 12px;
  font-weight: 600;
}

.auth-divider::before,
.auth-divider::after {
  content: '';
  flex: 1;
  height: 1px;
  background: var(--border);
}

.btn-google {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
}

.auth-footnote {
  margin-top: 16px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  text-align: center;
  color: var(--muted);
  font-size: 12px;
  line-height: 1.45;
}

.auth-guest-link {
  font-size: 13px;
}

.auth-loading-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 14px;
  padding: 28px 34px;
  border-radius: 24px;
  text-align: center;
  color: var(--muted);
  font-size: 14px;
}

.error-boundary-card {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 12px;
}

.error-boundary-card h1 {
  margin: 0;
  font-size: 24px;
}

.error-boundary-card p {
  margin: 0;
  color: var(--muted);
  line-height: 1.5;
}

.login-pill {
  min-height: 38px;
  padding: 0 14px;
  border-radius: 999px;
  border: 1px solid color-mix(in srgb, var(--accent) 30%, transparent);
  background: var(--accent-soft);
  color: var(--accent-dark);
  font-size: 13px;
  font-weight: 700;
  cursor: pointer;
  white-space: nowrap;
}

.account-summary-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 12px 14px;
  border-radius: 14px;
  background: var(--surface-soft);
  border: 1px solid var(--border);
  margin-bottom: 14px;
}

.account-identity {
  display: flex;
  align-items: center;
  gap: 12px;
  min-width: 0;
}

.account-avatar-lg {
  width: 40px;
  height: 40px;
  border-radius: 12px;
  display: grid;
  place-items: center;
  flex: none;
  background: linear-gradient(145deg, #36a5ff, #0868e8);
  color: #fff;
  font-weight: 750;
  font-size: 16px;
}

.account-identity strong {
  display: block;
  font-size: 15px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.account-identity small {
  display: block;
  color: var(--muted);
  font-size: 12px;
  margin-top: 2px;
}


/* My Anki workspace */
.anki-view { max-width: 1280px; }
.anki-header-actions { display: flex; flex-wrap: wrap; gap: 9px; }
.anki-stats { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 14px; margin-bottom: 22px; }
.anki-stats .stat-card { display: flex; gap: 12px; min-width: 0; }
.anki-stats .stat-icon { flex: none; }
.anki-stats .stat-card div { display: flex; flex-direction: column; align-items: flex-start; gap: 2px; }
.anki-stats .stat-card strong { font-size: 25px; line-height: 1.1; }
.anki-stats .stat-card div span { font-size: 11px; }
.anki-layout { display: grid; grid-template-columns: 260px minmax(0, 1fr); gap: 20px; align-items: start; }
.anki-deck-panel { position: sticky; top: 104px; max-height: calc(100vh - 130px); overflow-y: auto; padding: 20px; border-radius: 24px; }
.anki-deck-list { display: flex; flex-direction: column; gap: 7px; margin: 18px 0; }
.anki-deck-list > button { display: flex; align-items: center; justify-content: space-between; gap: 8px; width: 100%; min-width: 0; padding: 11px 12px; border: 1px solid transparent; border-radius: 13px; background: transparent; color: var(--text-soft); text-align: left; cursor: pointer; transition: background .2s, border-color .2s, color .2s; }
.anki-deck-list > button:hover { background: var(--surface-soft); }
.anki-deck-list > button.active { border-color: color-mix(in srgb, var(--accent) 22%, var(--border)); background: var(--accent-soft); color: var(--accent); }
.anki-deck-list > button > span { display: flex; flex-direction: column; gap: 4px; min-width: 0; }
.anki-deck-list strong { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 12px; }
.anki-deck-list small { color: var(--muted); font-size: 10px; }
.anki-deck-list > button.active small { color: var(--accent); }
.anki-new-deck { display: flex; gap: 7px; }
.anki-new-deck input { min-width: 0; flex: 1; }
.anki-new-deck .btn { min-height: 40px; padding: 9px 12px; font-size: 11px; }
.anki-daily-limit { display: flex; align-items: center; justify-content: space-between; gap: 10px; margin-top: 15px; color: var(--muted); font-size: 11px; font-weight: 650; }
.anki-daily-limit input { width: 68px; min-height: 36px; padding: 7px 8px; text-align: center; }
.anki-workspace { min-width: 0; padding: 22px; border-radius: 24px; }
.anki-workspace-top { display: flex; align-items: center; flex-wrap: wrap; gap: 13px; margin-bottom: 20px; }
.anki-workspace-top > div:first-child { min-width: 180px; flex: 1; }
.anki-workspace-top h2 { margin: 6px 0 0; font-size: 22px; }
.anki-mode-buttons { display: inline-flex; gap: 3px; padding: 4px; border: 1px solid var(--border); border-radius: 13px; background: var(--surface-soft); }
.anki-mode-buttons button { min-height: 32px; padding: 6px 13px; border: 0; border-radius: 9px; background: transparent; color: var(--muted); cursor: pointer; font-size: 12px; font-weight: 700; }
.anki-mode-buttons button.active { background: var(--surface-strong); color: var(--accent); box-shadow: var(--shadow); }
.anki-delete-deck { min-height: 38px; padding: 8px 11px; font-size: 11px; }
.anki-study { max-width: 760px; margin: 0 auto; }
.anki-card-meta { display: flex; align-items: center; justify-content: space-between; gap: 12px; margin-bottom: 12px; color: var(--muted); font-size: 11px; }
.anki-flashcard { display: flex; flex-direction: column; align-items: center; justify-content: center; width: 100%; min-height: 330px; padding: 30px; border: 1px solid var(--border); border-radius: 26px; background: linear-gradient(145deg, var(--surface-strong), var(--accent-soft)); box-shadow: var(--shadow-lg); color: var(--text); text-align: center; cursor: pointer; transition: transform .25s var(--ease), box-shadow .25s; }
.anki-flashcard:hover { transform: translateY(-3px); }
.anki-flashcard.flipped .anki-card-side { color: var(--purple); }
.anki-card-side { margin-bottom: 20px; color: var(--accent); font-size: 10px; font-weight: 800; letter-spacing: 1.5px; }
.anki-flashcard strong { max-width: 100%; font-size: clamp(32px, 5vw, 56px); line-height: 1.25; letter-spacing: -1.5px; overflow-wrap: anywhere; }
.anki-flashcard > span:not(.anki-card-side):not(.anki-flip-hint) { margin-top: 14px; color: var(--muted); font-size: 17px; line-height: 1.5; overflow-wrap: anywhere; }
.anki-flashcard > small { margin-top: 10px; color: var(--muted); font-size: 13px; }
.anki-flip-hint { margin-top: 28px; color: var(--faint); font-size: 11px; }
.anki-card-actions { display: flex; justify-content: center; flex-wrap: wrap; gap: 9px; margin-top: 16px; }
.anki-rating { margin-top: 18px; padding: 15px; border: 1px solid var(--border); border-radius: 17px; background: var(--surface); text-align: center; }
.anki-rating > span { display: block; margin-bottom: 11px; color: var(--muted); font-size: 12px; font-weight: 700; }
.anki-rating > div { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 7px; }
.anki-rating button { min-height: 38px; padding: 8px; border: 1px solid var(--border); border-radius: 10px; background: var(--surface-soft); color: var(--text-soft); cursor: pointer; font-size: 12px; font-weight: 750; }
.anki-rating button:hover { border-color: var(--accent); color: var(--accent); }
.anki-rating button.good { background: var(--green-soft); color: var(--green); }
.anki-rating button.easy { background: var(--accent-soft); color: var(--accent); }
.anki-library-tools { display: flex; align-items: center; flex-wrap: wrap; gap: 8px; margin-bottom: 15px; }
.anki-library-tools .search-box { flex: 1; min-width: 190px; }
.anki-library-tools .btn { min-height: 40px; padding: 9px 12px; font-size: 11px; }
.anki-card-list { display: flex; flex-direction: column; gap: 8px; max-height: 620px; overflow-y: auto; padding-right: 4px; }
.anki-list-card { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 13px 14px; border: 1px solid var(--border); border-radius: 14px; background: var(--surface-soft); }
.anki-list-card > div:first-child { min-width: 0; }
.anki-list-card strong { display: block; font-size: 21px; line-height: 1.3; overflow-wrap: anywhere; }
.anki-list-card span { display: block; margin-top: 3px; color: var(--muted); font-size: 11px; }
.anki-list-card p { margin: 5px 0 0; font-size: 12px; line-height: 1.45; overflow-wrap: anywhere; }
.anki-list-actions { display: flex; flex: none; gap: 5px; }
.anki-license { margin-top: 20px; }
.anki-license a { color: var(--accent); font-weight: 700; }
.anki-modal { width: min(560px, 100%); }
.anki-modal > p { font-size: 12px; }
.anki-form { display: grid; gap: 13px; margin-top: 18px; }
.anki-form label { display: grid; gap: 7px; color: var(--text-soft); font-size: 12px; font-weight: 700; }
.anki-form input, .anki-form textarea, .anki-new-deck input, .anki-daily-limit input, .anki-modal input[type='file'] { width: 100%; border: 1px solid var(--border-strong); border-radius: 11px; background: var(--surface-soft); color: var(--text); font: inherit; font-size: 13px; outline: none; }
.anki-form input, .anki-new-deck input, .anki-daily-limit input { min-height: 42px; padding: 10px 12px; }
.anki-form textarea { min-height: 78px; padding: 10px 12px; resize: vertical; line-height: 1.5; }
.anki-form input:focus, .anki-form textarea:focus, .anki-new-deck input:focus, .anki-daily-limit input:focus, .anki-modal input[type='file']:focus { border-color: var(--accent); box-shadow: 0 0 0 3px color-mix(in srgb, var(--accent) 15%, transparent); }
.anki-modal input[type='file'] { padding: 10px; }
.anki-import-help { margin-top: 18px; padding: 14px; border: 1px solid var(--border); border-radius: 14px; background: var(--surface-soft); }
.anki-import-help strong { display: block; margin-top: 10px; color: var(--text-soft); font-size: 12px; }
.anki-import-help strong:first-child { margin-top: 0; }
.anki-import-help p { margin: 4px 0 0; font-size: 11px; }

@media (max-width: 1180px) {
  .anki-layout { grid-template-columns: 230px minmax(0, 1fr); gap: 16px; }
  .anki-deck-panel { padding: 16px; }
  .anki-workspace { padding: 18px; }
}
@media (max-width: 960px) {
  .anki-stats { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .anki-layout { grid-template-columns: 1fr; }
  .anki-deck-panel { position: static; max-height: none; }
  .anki-deck-list { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
@media (max-width: 650px) {
  .anki-header-actions { width: 100%; }
  .anki-header-actions .btn { flex: 1; }
  .anki-stats { gap: 9px; }
  .anki-stats .stat-card { padding: 12px; gap: 8px; }
  .anki-stats .stat-icon { width: 34px; height: 34px; border-radius: 11px; }
  .anki-stats .stat-icon svg { width: 17px; }
  .anki-stats .stat-card strong { font-size: 21px; }
  .anki-deck-list { grid-template-columns: 1fr; }
  .anki-workspace { padding: 15px; border-radius: 20px; }
  .anki-workspace-top { align-items: flex-start; }
  .anki-workspace-top > div:first-child { flex-basis: 100%; }
  .anki-delete-deck { margin-left: auto; }
  .anki-flashcard { min-height: 280px; padding: 22px 16px; border-radius: 21px; }
  .anki-flashcard strong { font-size: clamp(29px, 10vw, 43px); }
  .anki-rating > div { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .anki-library-tools .search-box { flex-basis: 100%; }
  .anki-library-tools .btn { flex: 1; }
  .anki-card-list { max-height: none; overflow: visible; }
  .anki-list-card { align-items: flex-start; }
  .anki-list-actions { flex-direction: column; }
  .anki-modal { padding: 13px 18px 20px; border-radius: 22px; }
}

````

### `public/favicon.svg`

````text
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="18" fill="#0a84ff"/><path d="M17 18h30M32 18v30M17 34h30M17 48h30" stroke="white" stroke-width="5" stroke-linecap="round"/><circle cx="47" cy="17" r="5" fill="#8ee6b0"/></svg>

````

### `public/licenses/ANKI-DATA-NOTICE.md`

````text
# Bundled Anki word data — attribution and share-alike notice

The file `src/ankiData.js` contains **5,671 Korean vocabulary records** adapted from:

- **Tano word list**: https://github.com/iryna-dolid/tano-word-list
- Original sources: **Basic Korean Dictionary (한국어기초사전)** and **NIKL Korean–English Learners' Dictionary**, National Institute of Korean Language (국립국어원), https://krdict.korean.go.kr
- Original dictionary data license: **CC BY-SA 2.0 KR**.
- Tano adapted data license: **Creative Commons Attribution-ShareAlike 4.0 International (CC BY-SA 4.0)**.

## Changes made for this website

We extracted only the record ID, Korean headword, romanization, English gloss, level, category and part of speech. We omitted example sentences, Ukrainian glosses, frequency metrics, audio, images and other media. No third-party AnkiWeb deck was copied. The records are stored as plain data and rendered as text, not HTML.

The adapted word dataset in `src/ankiData.js` is offered under **CC BY-SA 4.0**. If you share or adapt it, preserve this attribution, describe your changes, and share the adapted dataset under the same license. Review English glosses before relying on them for formal study; upstream AI-assisted example-translation fields are not bundled here. See `Tano-LICENSE.md`, `Tano-ATTRIBUTION.md` and `CC-BY-SA-4.0.txt` in this folder.

Application code, original lesson text and original practice questions are separate from this third-party dataset. User-imported decks remain the responsibility of the person importing them; only import files you have permission to use.

````

### `public/licenses/CC-BY-SA-4.0.txt`

````text
Attribution-ShareAlike 4.0 International

=======================================================================

Creative Commons Corporation ("Creative Commons") is not a law firm and
does not provide legal services or legal advice. Distribution of
Creative Commons public licenses does not create a lawyer-client or
other relationship. Creative Commons makes its licenses and related
information available on an "as-is" basis. Creative Commons gives no
warranties regarding its licenses, any material licensed under their
terms and conditions, or any related information. Creative Commons
disclaims all liability for damages resulting from their use to the
fullest extent possible.

Using Creative Commons Public Licenses

Creative Commons public licenses provide a standard set of terms and
conditions that creators and other rights holders may use to share
original works of authorship and other material subject to copyright
and certain other rights specified in the public license below. The
following considerations are for informational purposes only, are not
exhaustive, and do not form part of our licenses.

     Considerations for licensors: Our public licenses are
     intended for use by those authorized to give the public
     permission to use material in ways otherwise restricted by
     copyright and certain other rights. Our licenses are
     irrevocable. Licensors should read and understand the terms
     and conditions of the license they choose before applying it.
     Licensors should also secure all rights necessary before
     applying our licenses so that the public can reuse the
     material as expected. Licensors should clearly mark any
     material not subject to the license. This includes other CC-
     licensed material, or material used under an exception or
     limitation to copyright. More considerations for licensors:
    wiki.creativecommons.org/Considerations_for_licensors

     Considerations for the public: By using one of our public
     licenses, a licensor grants the public permission to use the
     licensed material under specified terms and conditions. If
     the licensor's permission is not necessary for any reason--for
     example, because of any applicable exception or limitation to
     copyright--then that use is not regulated by the license. Our
     licenses grant only permissions under copyright and certain
     other rights that a licensor has authority to grant. Use of
     the licensed material may still be restricted for other
     reasons, including because others have copyright or other
     rights in the material. A licensor may make special requests,
     such as asking that all changes be marked or described.
     Although not required by our licenses, you are encouraged to
     respect those requests where reasonable. More considerations
     for the public:
    wiki.creativecommons.org/Considerations_for_licensees

=======================================================================

Creative Commons Attribution-ShareAlike 4.0 International Public
License

By exercising the Licensed Rights (defined below), You accept and agree
to be bound by the terms and conditions of this Creative Commons
Attribution-ShareAlike 4.0 International Public License ("Public
License"). To the extent this Public License may be interpreted as a
contract, You are granted the Licensed Rights in consideration of Your
acceptance of these terms and conditions, and the Licensor grants You
such rights in consideration of benefits the Licensor receives from
making the Licensed Material available under these terms and
conditions.


Section 1 -- Definitions.

  a. Adapted Material means material subject to Copyright and Similar
     Rights that is derived from or based upon the Licensed Material
     and in which the Licensed Material is translated, altered,
     arranged, transformed, or otherwise modified in a manner requiring
     permission under the Copyright and Similar Rights held by the
     Licensor. For purposes of this Public License, where the Licensed
     Material is a musical work, performance, or sound recording,
     Adapted Material is always produced where the Licensed Material is
     synched in timed relation with a moving image.

  b. Adapter's License means the license You apply to Your Copyright
     and Similar Rights in Your contributions to Adapted Material in
     accordance with the terms and conditions of this Public License.

  c. BY-SA Compatible License means a license listed at
     creativecommons.org/compatiblelicenses, approved by Creative
     Commons as essentially the equivalent of this Public License.

  d. Copyright and Similar Rights means copyright and/or similar rights
     closely related to copyright including, without limitation,
     performance, broadcast, sound recording, and Sui Generis Database
     Rights, without regard to how the rights are labeled or
     categorized. For purposes of this Public License, the rights
     specified in Section 2(b)(1)-(2) are not Copyright and Similar
     Rights.

  e. Effective Technological Measures means those measures that, in the
     absence of proper authority, may not be circumvented under laws
     fulfilling obligations under Article 11 of the WIPO Copyright
     Treaty adopted on December 20, 1996, and/or similar international
     agreements.

  f. Exceptions and Limitations means fair use, fair dealing, and/or
     any other exception or limitation to Copyright and Similar Rights
     that applies to Your use of the Licensed Material.

  g. License Elements means the license attributes listed in the name
     of a Creative Commons Public License. The License Elements of this
     Public License are Attribution and ShareAlike.

  h. Licensed Material means the artistic or literary work, database,
     or other material to which the Licensor applied this Public
     License.

  i. Licensed Rights means the rights granted to You subject to the
     terms and conditions of this Public License, which are limited to
     all Copyright and Similar Rights that apply to Your use of the
     Licensed Material and that the Licensor has authority to license.

  j. Licensor means the individual(s) or entity(ies) granting rights
     under this Public License.

  k. Share means to provide material to the public by any means or
     process that requires permission under the Licensed Rights, such
     as reproduction, public display, public performance, distribution,
     dissemination, communication, or importation, and to make material
     available to the public including in ways that members of the
     public may access the material from a place and at a time
     individually chosen by them.

  l. Sui Generis Database Rights means rights other than copyright
     resulting from Directive 96/9/EC of the European Parliament and of
     the Council of 11 March 1996 on the legal protection of databases,
     as amended and/or succeeded, as well as other essentially
     equivalent rights anywhere in the world.

  m. You means the individual or entity exercising the Licensed Rights
     under this Public License. Your has a corresponding meaning.


Section 2 -- Scope.

  a. License grant.

       1. Subject to the terms and conditions of this Public License,
          the Licensor hereby grants You a worldwide, royalty-free,
          non-sublicensable, non-exclusive, irrevocable license to
          exercise the Licensed Rights in the Licensed Material to:

            a. reproduce and Share the Licensed Material, in whole or
               in part; and

            b. produce, reproduce, and Share Adapted Material.

       2. Exceptions and Limitations. For the avoidance of doubt, where
          Exceptions and Limitations apply to Your use, this Public
          License does not apply, and You do not need to comply with
          its terms and conditions.

       3. Term. The term of this Public License is specified in Section
          6(a).

       4. Media and formats; technical modifications allowed. The
          Licensor authorizes You to exercise the Licensed Rights in
          all media and formats whether now known or hereafter created,
          and to make technical modifications necessary to do so. The
          Licensor waives and/or agrees not to assert any right or
          authority to forbid You from making technical modifications
          necessary to exercise the Licensed Rights, including
          technical modifications necessary to circumvent Effective
          Technological Measures. For purposes of this Public License,
          simply making modifications authorized by this Section 2(a)
          (4) never produces Adapted Material.

       5. Downstream recipients.

            a. Offer from the Licensor -- Licensed Material. Every
               recipient of the Licensed Material automatically
               receives an offer from the Licensor to exercise the
               Licensed Rights under the terms and conditions of this
               Public License.

            b. Additional offer from the Licensor -- Adapted Material.
               Every recipient of Adapted Material from You
               automatically receives an offer from the Licensor to
               exercise the Licensed Rights in the Adapted Material
               under the conditions of the Adapter's License You apply.

            c. No downstream restrictions. You may not offer or impose
               any additional or different terms or conditions on, or
               apply any Effective Technological Measures to, the
               Licensed Material if doing so restricts exercise of the
               Licensed Rights by any recipient of the Licensed
               Material.

       6. No endorsement. Nothing in this Public License constitutes or
          may be construed as permission to assert or imply that You
          are, or that Your use of the Licensed Material is, connected
          with, or sponsored, endorsed, or granted official status by,
          the Licensor or others designated to receive attribution as
          provided in Section 3(a)(1)(A)(i).

  b. Other rights.

       1. Moral rights, such as the right of integrity, are not
          licensed under this Public License, nor are publicity,
          privacy, and/or other similar personality rights; however, to
          the extent possible, the Licensor waives and/or agrees not to
          assert any such rights held by the Licensor to the limited
          extent necessary to allow You to exercise the Licensed
          Rights, but not otherwise.

       2. Patent and trademark rights are not licensed under this
          Public License.

       3. To the extent possible, the Licensor waives any right to
          collect royalties from You for the exercise of the Licensed
          Rights, whether directly or through a collecting society
          under any voluntary or waivable statutory or compulsory
          licensing scheme. In all other cases the Licensor expressly
          reserves any right to collect such royalties.


Section 3 -- License Conditions.

Your exercise of the Licensed Rights is expressly made subject to the
following conditions.

  a. Attribution.

       1. If You Share the Licensed Material (including in modified
          form), You must:

            a. retain the following if it is supplied by the Licensor
               with the Licensed Material:

                 i. identification of the creator(s) of the Licensed
                    Material and any others designated to receive
                    attribution, in any reasonable manner requested by
                    the Licensor (including by pseudonym if
                    designated);

                ii. a copyright notice;

               iii. a notice that refers to this Public License;

                iv. a notice that refers to the disclaimer of
                    warranties;

                 v. a URI or hyperlink to the Licensed Material to the
                    extent reasonably practicable;

            b. indicate if You modified the Licensed Material and
               retain an indication of any previous modifications; and

            c. indicate the Licensed Material is licensed under this
               Public License, and include the text of, or the URI or
               hyperlink to, this Public License.

       2. You may satisfy the conditions in Section 3(a)(1) in any
          reasonable manner based on the medium, means, and context in
          which You Share the Licensed Material. For example, it may be
          reasonable to satisfy the conditions by providing a URI or
          hyperlink to a resource that includes the required
          information.

       3. If requested by the Licensor, You must remove any of the
          information required by Section 3(a)(1)(A) to the extent
          reasonably practicable.

  b. ShareAlike.

     In addition to the conditions in Section 3(a), if You Share
     Adapted Material You produce, the following conditions also apply.

       1. The Adapter's License You apply must be a Creative Commons
          license with the same License Elements, this version or
          later, or a BY-SA Compatible License.

       2. You must include the text of, or the URI or hyperlink to, the
          Adapter's License You apply. You may satisfy this condition
          in any reasonable manner based on the medium, means, and
          context in which You Share Adapted Material.

       3. You may not offer or impose any additional or different terms
          or conditions on, or apply any Effective Technological
          Measures to, Adapted Material that restrict exercise of the
          rights granted under the Adapter's License You apply.


Section 4 -- Sui Generis Database Rights.

Where the Licensed Rights include Sui Generis Database Rights that
apply to Your use of the Licensed Material:

  a. for the avoidance of doubt, Section 2(a)(1) grants You the right
     to extract, reuse, reproduce, and Share all or a substantial
     portion of the contents of the database;

  b. if You include all or a substantial portion of the database
     contents in a database in which You have Sui Generis Database
     Rights, then the database in which You have Sui Generis Database
     Rights (but not its individual contents) is Adapted Material,
     including for purposes of Section 3(b); and

  c. You must comply with the conditions in Section 3(a) if You Share
     all or a substantial portion of the contents of the database.

For the avoidance of doubt, this Section 4 supplements and does not
replace Your obligations under this Public License where the Licensed
Rights include other Copyright and Similar Rights.


Section 5 -- Disclaimer of Warranties and Limitation of Liability.

  a. UNLESS OTHERWISE SEPARATELY UNDERTAKEN BY THE LICENSOR, TO THE
     EXTENT POSSIBLE, THE LICENSOR OFFERS THE LICENSED MATERIAL AS-IS
     AND AS-AVAILABLE, AND MAKES NO REPRESENTATIONS OR WARRANTIES OF
     ANY KIND CONCERNING THE LICENSED MATERIAL, WHETHER EXPRESS,
     IMPLIED, STATUTORY, OR OTHER. THIS INCLUDES, WITHOUT LIMITATION,
     WARRANTIES OF TITLE, MERCHANTABILITY, FITNESS FOR A PARTICULAR
     PURPOSE, NON-INFRINGEMENT, ABSENCE OF LATENT OR OTHER DEFECTS,
     ACCURACY, OR THE PRESENCE OR ABSENCE OF ERRORS, WHETHER OR NOT
     KNOWN OR DISCOVERABLE. WHERE DISCLAIMERS OF WARRANTIES ARE NOT
     ALLOWED IN FULL OR IN PART, THIS DISCLAIMER MAY NOT APPLY TO YOU.

  b. TO THE EXTENT POSSIBLE, IN NO EVENT WILL THE LICENSOR BE LIABLE
     TO YOU ON ANY LEGAL THEORY (INCLUDING, WITHOUT LIMITATION,
     NEGLIGENCE) OR OTHERWISE FOR ANY DIRECT, SPECIAL, INDIRECT,
     INCIDENTAL, CONSEQUENTIAL, PUNITIVE, EXEMPLARY, OR OTHER LOSSES,
     COSTS, EXPENSES, OR DAMAGES ARISING OUT OF THIS PUBLIC LICENSE OR
     USE OF THE LICENSED MATERIAL, EVEN IF THE LICENSOR HAS BEEN
     ADVISED OF THE POSSIBILITY OF SUCH LOSSES, COSTS, EXPENSES, OR
     DAMAGES. WHERE A LIMITATION OF LIABILITY IS NOT ALLOWED IN FULL OR
     IN PART, THIS LIMITATION MAY NOT APPLY TO YOU.

  c. The disclaimer of warranties and limitation of liability provided
     above shall be interpreted in a manner that, to the extent
     possible, most closely approximates an absolute disclaimer and
     waiver of all liability.


Section 6 -- Term and Termination.

  a. This Public License applies for the term of the Copyright and
     Similar Rights licensed here. However, if You fail to comply with
     this Public License, then Your rights under this Public License
     terminate automatically.

  b. Where Your right to use the Licensed Material has terminated under
     Section 6(a), it reinstates:

       1. automatically as of the date the violation is cured, provided
          it is cured within 30 days of Your discovery of the
          violation; or

       2. upon express reinstatement by the Licensor.

     For the avoidance of doubt, this Section 6(b) does not affect any
     right the Licensor may have to seek remedies for Your violations
     of this Public License.

  c. For the avoidance of doubt, the Licensor may also offer the
     Licensed Material under separate terms or conditions or stop
     distributing the Licensed Material at any time; however, doing so
     will not terminate this Public License.

  d. Sections 1, 5, 6, 7, and 8 survive termination of this Public
     License.


Section 7 -- Other Terms and Conditions.

  a. The Licensor shall not be bound by any additional or different
     terms or conditions communicated by You unless expressly agreed.

  b. Any arrangements, understandings, or agreements regarding the
     Licensed Material not stated herein are separate from and
     independent of the terms and conditions of this Public License.


Section 8 -- Interpretation.

  a. For the avoidance of doubt, this Public License does not, and
     shall not be interpreted to, reduce, limit, restrict, or impose
     conditions on any use of the Licensed Material that could lawfully
     be made without permission under this Public License.

  b. To the extent possible, if any provision of this Public License is
     deemed unenforceable, it shall be automatically reformed to the
     minimum extent necessary to make it enforceable. If the provision
     cannot be reformed, it shall be severed from this Public License
     without affecting the enforceability of the remaining terms and
     conditions.

  c. No term or condition of this Public License will be waived and no
     failure to comply consented to unless expressly agreed to by the
     Licensor.

  d. Nothing in this Public License constitutes or may be interpreted
     as a limitation upon, or waiver of, any privileges and immunities
     that apply to the Licensor or You, including from the legal
     processes of any jurisdiction or authority.


=======================================================================

Creative Commons is not a party to its public
licenses. Notwithstanding, Creative Commons may elect to apply one of
its public licenses to material it publishes and in those instances
will be considered the “Licensor.” The text of the Creative Commons
public licenses is dedicated to the public domain under the CC0 Public
Domain Dedication. Except for the limited purpose of indicating that
material is shared under a Creative Commons public license or as
otherwise permitted by the Creative Commons policies published at
creativecommons.org/policies, Creative Commons does not authorize the
use of the trademark "Creative Commons" or any other trademark or logo
of Creative Commons without its prior written consent including,
without limitation, in connection with any unauthorized modifications
to any of its public licenses or any other arrangements,
understandings, or agreements concerning use of licensed material. For
the avoidance of doubt, this paragraph does not form part of the
public licenses.

Creative Commons may be contacted at creativecommons.org.


````

### `public/licenses/Tano-ATTRIBUTION.md`

````text
# Data sources and attribution

## App bundled-data scope

This website bundles only the record ID, Korean headword, romanization, English gloss, level, category and part of speech listed in `ANKI-DATA-NOTICE.md`. It does **not** bundle the upstream example sentences, AI-drafted example translations, audio, images or frequency metrics. The upstream sections below provide additional source context; they do not mean those omitted fields are included in this app. Review English glosses before relying on them for formal study.

This notice is published with the app's word-list data. The upstream repository sections below provide additional source context.

## Words, grades, categories, pronunciation

**English:** Word data adapted from the Basic Korean Dictionary (한국어기초사전) and the NIKL Korean–English Learners' Dictionary by the National Institute of Korean Language (국립국어원), https://krdict.korean.go.kr, used under CC BY-SA 2.0 KR (https://creativecommons.org/licenses/by-sa/2.0/kr/). Changes: English glosses shortened, edited and disambiguated; romanization, frequency ranks, learning order, levels and app categories added; one of the dictionary's learner example sentences selected per word, with an English translation added (AI-drafted, spot-checked); 205 cards with the same word and meaning as another card (a number and its form before a noun, a noun and its adverb, the -적 words…) merged into that card, their example kept as its second one. The adapted word list is available under CC BY-SA 4.0 at https://github.com/iryna-dolid/tano-word-list.

**한국어:** 이 앱의 단어 자료는 국립국어원 「한국어기초사전」 및 「국립국어원 한국어-외국어 학습사전(영어)」(https://krdict.korean.go.kr)을 가공·편집한 것으로, 크리에이티브 커먼즈 저작자표시-동일조건변경허락 2.0 대한민국 라이선스에 따라 이용합니다. 변경 사항: 영어 뜻 축약·편집·의미 구분, 로마자 표기·빈도 순위·학습 순서·등급·앱 분류 추가, 단어마다 사전의 학습용 예문 하나를 골라 영어 번역 추가(AI 초안, 검수), 같은 단어·같은 뜻의 카드 205개는 다른 카드와 합침(그 예문은 두 번째 예문으로). 가공한 단어 자료는 CC BY-SA 4.0으로 https://github.com/iryna-dolid/tano-word-list에서 공개합니다.

Sources used: 한국어기초사전 full download of 2026-09-19 and the 2019 edition (curated grades).

## Example sentences

The Korean example sentences are the Basic Korean Dictionary's own learner examples (한국어기초사전 용례), unchanged. **Their English translations were drafted with AI** (Anthropic's Claude) for this app and spot-checked; they are part of the adapted word list and shared under the same license. Words whose dictionary sense has no learner example show none.

## Word frequency

- 국립국어원, 「현대 국어 사용 빈도 조사」 (조남호, 2002), https://www.korean.go.kr/front/etcData/etcDataView.do?mn_id=46&etc_seq=61 — 공공누리 제1유형 (KOGL Type 1).
- 국립국어원, 「한국어 학습용 어휘 목록」 (조남호, 2003), https://www.korean.go.kr/front/etcData/etcDataView.do?mn_id=46&etc_seq=71 — 공공누리 제1유형 (KOGL Type 1).
- Korean subtitle word counts from OpenSubtitles 2018 (https://www.opensubtitles.org), via Hermit Dave's FrequencyWords (https://github.com/hermitdave/FrequencyWords), CC BY-SA 4.0. Reduced to dictionary forms with the Kiwi analyzer (https://github.com/bab2min/Kiwi).

## Level sizes

Level boundaries use the cumulative vocabulary sizes of NIKL's international standard curriculum for Korean (국립국어원, 2018, 국제 통용 한국어 표준 교육과정 적용 연구).

## Written by Tano

Basic phrases, situation word lists, made-up words for the quick check, emoji choices and category names were written for this app.

## Pronunciation audio

Pronunciation in this app uses the browser's Web Speech API when a Korean voice is available. No recordings are bundled.

## Українською

Дані про слова адаптовано з «Базового словника корейської мови» (한국어기초사전)
і Корейсько-англійського навчального словника Національного інституту корейської мови (국립국어원),
https://krdict.korean.go.kr, на умовах ліцензії CC BY-SA 2.0 KR (https://creativecommons.org/licenses/by-sa/2.0/kr/).
Зміни: українські значення складено для цього застосунку за корейськими визначеннями словника
(чернетка ШІ, перевірена ШІ; частину переглянула авторка); додано романізацію, частотні ранги,
порядок вивчення, рівні й категорії; для кожного слова обрано одне з навчальних речень-прикладів
словника й додано український переклад (чернетка ШІ, перевірена ШІ); 205 карток із тим самим словом
і значенням, що й інша картка, об’єднано з нею, а їхній приклад став її другим прикладом.
Адаптований список слів поширюється на умовах ліцензії CC BY-SA 4.0
(https://creativecommons.org/licenses/by-sa/4.0/): https://github.com/iryna-dolid/tano-word-list.

Корейські речення-приклади — навчальні приклади самого словника (한국어기초사전 용례), без змін;
їхні українські переклади складено за допомогою ШІ (Claude від Anthropic) і перевірено ШІ.
Частотність: списки Національного інституту корейської мови (공공누리 제1유형, KOGL Type 1)
і субтитри OpenSubtitles 2018 через FrequencyWords (CC BY-SA 4.0), як в англійському тексті вище.

````

### `public/licenses/Tano-LICENSE.md`

````text
# License

The data in this repository (`words.csv`, `words.json`, `level-check-words.csv`, `categories.csv`) is an
adaptation of 한국어기초사전 (Basic Korean Dictionary) and the NIKL Korean–English Learners' Dictionary
by the National Institute of Korean Language (국립국어원), https://krdict.korean.go.kr, which are licensed
under CC BY-SA 2.0 KR (https://creativecommons.org/licenses/by-sa/2.0/kr/). As that license allows
(section 4b: a later version with the same License Elements), this adapted data is licensed under the
**Creative Commons Attribution-ShareAlike 4.0 International License**:
https://creativecommons.org/licenses/by-sa/4.0/ (legal code:
https://creativecommons.org/licenses/by-sa/4.0/legalcode).

It also contains numbers derived from NIKL's frequency lists (공공누리 제1유형, KOGL Type 1) and from
OpenSubtitles 2018 word counts via hermitdave/FrequencyWords (CC BY-SA 4.0); see ATTRIBUTION.md.

You may share and adapt this data for any purpose, including commercially, if you give credit (see
ATTRIBUTION.md), say what you changed, and share your adaptations under the same license.

The app's code, design and images are not part of this repository and not covered by this license.

````

### `licenses/ANKI-DATA-NOTICE.md`

````text
# Bundled Anki word data — attribution and share-alike notice

The file `src/ankiData.js` contains **5,671 Korean vocabulary records** adapted from:

- **Tano word list**: https://github.com/iryna-dolid/tano-word-list
- Original sources: **Basic Korean Dictionary (한국어기초사전)** and **NIKL Korean–English Learners' Dictionary**, National Institute of Korean Language (국립국어원), https://krdict.korean.go.kr
- Original dictionary data license: **CC BY-SA 2.0 KR**.
- Tano adapted data license: **Creative Commons Attribution-ShareAlike 4.0 International (CC BY-SA 4.0)**.

## Changes made for this website

We extracted only the record ID, Korean headword, romanization, English gloss, level, category and part of speech. We omitted example sentences, Ukrainian glosses, frequency metrics, audio, images and other media. No third-party AnkiWeb deck was copied. The records are stored as plain data and rendered as text, not HTML.

The adapted word dataset in `src/ankiData.js` is offered under **CC BY-SA 4.0**. If you share or adapt it, preserve this attribution, describe your changes, and share the adapted dataset under the same license. Review English glosses before relying on them for formal study; upstream AI-assisted example-translation fields are not bundled here. See `Tano-LICENSE.md`, `Tano-ATTRIBUTION.md` and `CC-BY-SA-4.0.txt` in this folder.

Application code, original lesson text and original practice questions are separate from this third-party dataset. User-imported decks remain the responsibility of the person importing them; only import files you have permission to use.

````

### `licenses/CC-BY-SA-4.0.txt`

````text
Attribution-ShareAlike 4.0 International

=======================================================================

Creative Commons Corporation ("Creative Commons") is not a law firm and
does not provide legal services or legal advice. Distribution of
Creative Commons public licenses does not create a lawyer-client or
other relationship. Creative Commons makes its licenses and related
information available on an "as-is" basis. Creative Commons gives no
warranties regarding its licenses, any material licensed under their
terms and conditions, or any related information. Creative Commons
disclaims all liability for damages resulting from their use to the
fullest extent possible.

Using Creative Commons Public Licenses

Creative Commons public licenses provide a standard set of terms and
conditions that creators and other rights holders may use to share
original works of authorship and other material subject to copyright
and certain other rights specified in the public license below. The
following considerations are for informational purposes only, are not
exhaustive, and do not form part of our licenses.

     Considerations for licensors: Our public licenses are
     intended for use by those authorized to give the public
     permission to use material in ways otherwise restricted by
     copyright and certain other rights. Our licenses are
     irrevocable. Licensors should read and understand the terms
     and conditions of the license they choose before applying it.
     Licensors should also secure all rights necessary before
     applying our licenses so that the public can reuse the
     material as expected. Licensors should clearly mark any
     material not subject to the license. This includes other CC-
     licensed material, or material used under an exception or
     limitation to copyright. More considerations for licensors:
    wiki.creativecommons.org/Considerations_for_licensors

     Considerations for the public: By using one of our public
     licenses, a licensor grants the public permission to use the
     licensed material under specified terms and conditions. If
     the licensor's permission is not necessary for any reason--for
     example, because of any applicable exception or limitation to
     copyright--then that use is not regulated by the license. Our
     licenses grant only permissions under copyright and certain
     other rights that a licensor has authority to grant. Use of
     the licensed material may still be restricted for other
     reasons, including because others have copyright or other
     rights in the material. A licensor may make special requests,
     such as asking that all changes be marked or described.
     Although not required by our licenses, you are encouraged to
     respect those requests where reasonable. More considerations
     for the public:
    wiki.creativecommons.org/Considerations_for_licensees

=======================================================================

Creative Commons Attribution-ShareAlike 4.0 International Public
License

By exercising the Licensed Rights (defined below), You accept and agree
to be bound by the terms and conditions of this Creative Commons
Attribution-ShareAlike 4.0 International Public License ("Public
License"). To the extent this Public License may be interpreted as a
contract, You are granted the Licensed Rights in consideration of Your
acceptance of these terms and conditions, and the Licensor grants You
such rights in consideration of benefits the Licensor receives from
making the Licensed Material available under these terms and
conditions.


Section 1 -- Definitions.

  a. Adapted Material means material subject to Copyright and Similar
     Rights that is derived from or based upon the Licensed Material
     and in which the Licensed Material is translated, altered,
     arranged, transformed, or otherwise modified in a manner requiring
     permission under the Copyright and Similar Rights held by the
     Licensor. For purposes of this Public License, where the Licensed
     Material is a musical work, performance, or sound recording,
     Adapted Material is always produced where the Licensed Material is
     synched in timed relation with a moving image.

  b. Adapter's License means the license You apply to Your Copyright
     and Similar Rights in Your contributions to Adapted Material in
     accordance with the terms and conditions of this Public License.

  c. BY-SA Compatible License means a license listed at
     creativecommons.org/compatiblelicenses, approved by Creative
     Commons as essentially the equivalent of this Public License.

  d. Copyright and Similar Rights means copyright and/or similar rights
     closely related to copyright including, without limitation,
     performance, broadcast, sound recording, and Sui Generis Database
     Rights, without regard to how the rights are labeled or
     categorized. For purposes of this Public License, the rights
     specified in Section 2(b)(1)-(2) are not Copyright and Similar
     Rights.

  e. Effective Technological Measures means those measures that, in the
     absence of proper authority, may not be circumvented under laws
     fulfilling obligations under Article 11 of the WIPO Copyright
     Treaty adopted on December 20, 1996, and/or similar international
     agreements.

  f. Exceptions and Limitations means fair use, fair dealing, and/or
     any other exception or limitation to Copyright and Similar Rights
     that applies to Your use of the Licensed Material.

  g. License Elements means the license attributes listed in the name
     of a Creative Commons Public License. The License Elements of this
     Public License are Attribution and ShareAlike.

  h. Licensed Material means the artistic or literary work, database,
     or other material to which the Licensor applied this Public
     License.

  i. Licensed Rights means the rights granted to You subject to the
     terms and conditions of this Public License, which are limited to
     all Copyright and Similar Rights that apply to Your use of the
     Licensed Material and that the Licensor has authority to license.

  j. Licensor means the individual(s) or entity(ies) granting rights
     under this Public License.

  k. Share means to provide material to the public by any means or
     process that requires permission under the Licensed Rights, such
     as reproduction, public display, public performance, distribution,
     dissemination, communication, or importation, and to make material
     available to the public including in ways that members of the
     public may access the material from a place and at a time
     individually chosen by them.

  l. Sui Generis Database Rights means rights other than copyright
     resulting from Directive 96/9/EC of the European Parliament and of
     the Council of 11 March 1996 on the legal protection of databases,
     as amended and/or succeeded, as well as other essentially
     equivalent rights anywhere in the world.

  m. You means the individual or entity exercising the Licensed Rights
     under this Public License. Your has a corresponding meaning.


Section 2 -- Scope.

  a. License grant.

       1. Subject to the terms and conditions of this Public License,
          the Licensor hereby grants You a worldwide, royalty-free,
          non-sublicensable, non-exclusive, irrevocable license to
          exercise the Licensed Rights in the Licensed Material to:

            a. reproduce and Share the Licensed Material, in whole or
               in part; and

            b. produce, reproduce, and Share Adapted Material.

       2. Exceptions and Limitations. For the avoidance of doubt, where
          Exceptions and Limitations apply to Your use, this Public
          License does not apply, and You do not need to comply with
          its terms and conditions.

       3. Term. The term of this Public License is specified in Section
          6(a).

       4. Media and formats; technical modifications allowed. The
          Licensor authorizes You to exercise the Licensed Rights in
          all media and formats whether now known or hereafter created,
          and to make technical modifications necessary to do so. The
          Licensor waives and/or agrees not to assert any right or
          authority to forbid You from making technical modifications
          necessary to exercise the Licensed Rights, including
          technical modifications necessary to circumvent Effective
          Technological Measures. For purposes of this Public License,
          simply making modifications authorized by this Section 2(a)
          (4) never produces Adapted Material.

       5. Downstream recipients.

            a. Offer from the Licensor -- Licensed Material. Every
               recipient of the Licensed Material automatically
               receives an offer from the Licensor to exercise the
               Licensed Rights under the terms and conditions of this
               Public License.

            b. Additional offer from the Licensor -- Adapted Material.
               Every recipient of Adapted Material from You
               automatically receives an offer from the Licensor to
               exercise the Licensed Rights in the Adapted Material
               under the conditions of the Adapter's License You apply.

            c. No downstream restrictions. You may not offer or impose
               any additional or different terms or conditions on, or
               apply any Effective Technological Measures to, the
               Licensed Material if doing so restricts exercise of the
               Licensed Rights by any recipient of the Licensed
               Material.

       6. No endorsement. Nothing in this Public License constitutes or
          may be construed as permission to assert or imply that You
          are, or that Your use of the Licensed Material is, connected
          with, or sponsored, endorsed, or granted official status by,
          the Licensor or others designated to receive attribution as
          provided in Section 3(a)(1)(A)(i).

  b. Other rights.

       1. Moral rights, such as the right of integrity, are not
          licensed under this Public License, nor are publicity,
          privacy, and/or other similar personality rights; however, to
          the extent possible, the Licensor waives and/or agrees not to
          assert any such rights held by the Licensor to the limited
          extent necessary to allow You to exercise the Licensed
          Rights, but not otherwise.

       2. Patent and trademark rights are not licensed under this
          Public License.

       3. To the extent possible, the Licensor waives any right to
          collect royalties from You for the exercise of the Licensed
          Rights, whether directly or through a collecting society
          under any voluntary or waivable statutory or compulsory
          licensing scheme. In all other cases the Licensor expressly
          reserves any right to collect such royalties.


Section 3 -- License Conditions.

Your exercise of the Licensed Rights is expressly made subject to the
following conditions.

  a. Attribution.

       1. If You Share the Licensed Material (including in modified
          form), You must:

            a. retain the following if it is supplied by the Licensor
               with the Licensed Material:

                 i. identification of the creator(s) of the Licensed
                    Material and any others designated to receive
                    attribution, in any reasonable manner requested by
                    the Licensor (including by pseudonym if
                    designated);

                ii. a copyright notice;

               iii. a notice that refers to this Public License;

                iv. a notice that refers to the disclaimer of
                    warranties;

                 v. a URI or hyperlink to the Licensed Material to the
                    extent reasonably practicable;

            b. indicate if You modified the Licensed Material and
               retain an indication of any previous modifications; and

            c. indicate the Licensed Material is licensed under this
               Public License, and include the text of, or the URI or
               hyperlink to, this Public License.

       2. You may satisfy the conditions in Section 3(a)(1) in any
          reasonable manner based on the medium, means, and context in
          which You Share the Licensed Material. For example, it may be
          reasonable to satisfy the conditions by providing a URI or
          hyperlink to a resource that includes the required
          information.

       3. If requested by the Licensor, You must remove any of the
          information required by Section 3(a)(1)(A) to the extent
          reasonably practicable.

  b. ShareAlike.

     In addition to the conditions in Section 3(a), if You Share
     Adapted Material You produce, the following conditions also apply.

       1. The Adapter's License You apply must be a Creative Commons
          license with the same License Elements, this version or
          later, or a BY-SA Compatible License.

       2. You must include the text of, or the URI or hyperlink to, the
          Adapter's License You apply. You may satisfy this condition
          in any reasonable manner based on the medium, means, and
          context in which You Share Adapted Material.

       3. You may not offer or impose any additional or different terms
          or conditions on, or apply any Effective Technological
          Measures to, Adapted Material that restrict exercise of the
          rights granted under the Adapter's License You apply.


Section 4 -- Sui Generis Database Rights.

Where the Licensed Rights include Sui Generis Database Rights that
apply to Your use of the Licensed Material:

  a. for the avoidance of doubt, Section 2(a)(1) grants You the right
     to extract, reuse, reproduce, and Share all or a substantial
     portion of the contents of the database;

  b. if You include all or a substantial portion of the database
     contents in a database in which You have Sui Generis Database
     Rights, then the database in which You have Sui Generis Database
     Rights (but not its individual contents) is Adapted Material,
     including for purposes of Section 3(b); and

  c. You must comply with the conditions in Section 3(a) if You Share
     all or a substantial portion of the contents of the database.

For the avoidance of doubt, this Section 4 supplements and does not
replace Your obligations under this Public License where the Licensed
Rights include other Copyright and Similar Rights.


Section 5 -- Disclaimer of Warranties and Limitation of Liability.

  a. UNLESS OTHERWISE SEPARATELY UNDERTAKEN BY THE LICENSOR, TO THE
     EXTENT POSSIBLE, THE LICENSOR OFFERS THE LICENSED MATERIAL AS-IS
     AND AS-AVAILABLE, AND MAKES NO REPRESENTATIONS OR WARRANTIES OF
     ANY KIND CONCERNING THE LICENSED MATERIAL, WHETHER EXPRESS,
     IMPLIED, STATUTORY, OR OTHER. THIS INCLUDES, WITHOUT LIMITATION,
     WARRANTIES OF TITLE, MERCHANTABILITY, FITNESS FOR A PARTICULAR
     PURPOSE, NON-INFRINGEMENT, ABSENCE OF LATENT OR OTHER DEFECTS,
     ACCURACY, OR THE PRESENCE OR ABSENCE OF ERRORS, WHETHER OR NOT
     KNOWN OR DISCOVERABLE. WHERE DISCLAIMERS OF WARRANTIES ARE NOT
     ALLOWED IN FULL OR IN PART, THIS DISCLAIMER MAY NOT APPLY TO YOU.

  b. TO THE EXTENT POSSIBLE, IN NO EVENT WILL THE LICENSOR BE LIABLE
     TO YOU ON ANY LEGAL THEORY (INCLUDING, WITHOUT LIMITATION,
     NEGLIGENCE) OR OTHERWISE FOR ANY DIRECT, SPECIAL, INDIRECT,
     INCIDENTAL, CONSEQUENTIAL, PUNITIVE, EXEMPLARY, OR OTHER LOSSES,
     COSTS, EXPENSES, OR DAMAGES ARISING OUT OF THIS PUBLIC LICENSE OR
     USE OF THE LICENSED MATERIAL, EVEN IF THE LICENSOR HAS BEEN
     ADVISED OF THE POSSIBILITY OF SUCH LOSSES, COSTS, EXPENSES, OR
     DAMAGES. WHERE A LIMITATION OF LIABILITY IS NOT ALLOWED IN FULL OR
     IN PART, THIS LIMITATION MAY NOT APPLY TO YOU.

  c. The disclaimer of warranties and limitation of liability provided
     above shall be interpreted in a manner that, to the extent
     possible, most closely approximates an absolute disclaimer and
     waiver of all liability.


Section 6 -- Term and Termination.

  a. This Public License applies for the term of the Copyright and
     Similar Rights licensed here. However, if You fail to comply with
     this Public License, then Your rights under this Public License
     terminate automatically.

  b. Where Your right to use the Licensed Material has terminated under
     Section 6(a), it reinstates:

       1. automatically as of the date the violation is cured, provided
          it is cured within 30 days of Your discovery of the
          violation; or

       2. upon express reinstatement by the Licensor.

     For the avoidance of doubt, this Section 6(b) does not affect any
     right the Licensor may have to seek remedies for Your violations
     of this Public License.

  c. For the avoidance of doubt, the Licensor may also offer the
     Licensed Material under separate terms or conditions or stop
     distributing the Licensed Material at any time; however, doing so
     will not terminate this Public License.

  d. Sections 1, 5, 6, 7, and 8 survive termination of this Public
     License.


Section 7 -- Other Terms and Conditions.

  a. The Licensor shall not be bound by any additional or different
     terms or conditions communicated by You unless expressly agreed.

  b. Any arrangements, understandings, or agreements regarding the
     Licensed Material not stated herein are separate from and
     independent of the terms and conditions of this Public License.


Section 8 -- Interpretation.

  a. For the avoidance of doubt, this Public License does not, and
     shall not be interpreted to, reduce, limit, restrict, or impose
     conditions on any use of the Licensed Material that could lawfully
     be made without permission under this Public License.

  b. To the extent possible, if any provision of this Public License is
     deemed unenforceable, it shall be automatically reformed to the
     minimum extent necessary to make it enforceable. If the provision
     cannot be reformed, it shall be severed from this Public License
     without affecting the enforceability of the remaining terms and
     conditions.

  c. No term or condition of this Public License will be waived and no
     failure to comply consented to unless expressly agreed to by the
     Licensor.

  d. Nothing in this Public License constitutes or may be interpreted
     as a limitation upon, or waiver of, any privileges and immunities
     that apply to the Licensor or You, including from the legal
     processes of any jurisdiction or authority.


=======================================================================

Creative Commons is not a party to its public
licenses. Notwithstanding, Creative Commons may elect to apply one of
its public licenses to material it publishes and in those instances
will be considered the “Licensor.” The text of the Creative Commons
public licenses is dedicated to the public domain under the CC0 Public
Domain Dedication. Except for the limited purpose of indicating that
material is shared under a Creative Commons public license or as
otherwise permitted by the Creative Commons policies published at
creativecommons.org/policies, Creative Commons does not authorize the
use of the trademark "Creative Commons" or any other trademark or logo
of Creative Commons without its prior written consent including,
without limitation, in connection with any unauthorized modifications
to any of its public licenses or any other arrangements,
understandings, or agreements concerning use of licensed material. For
the avoidance of doubt, this paragraph does not form part of the
public licenses.

Creative Commons may be contacted at creativecommons.org.


````

### `licenses/Tano-ATTRIBUTION.md`

````text
# Data sources and attribution

## App bundled-data scope

This website bundles only the record ID, Korean headword, romanization, English gloss, level, category and part of speech listed in `ANKI-DATA-NOTICE.md`. It does **not** bundle the upstream example sentences, AI-drafted example translations, audio, images or frequency metrics. The upstream sections below provide additional source context; they do not mean those omitted fields are included in this app. Review English glosses before relying on them for formal study.

This notice is published with the app's word-list data. The upstream repository sections below provide additional source context.

## Words, grades, categories, pronunciation

**English:** Word data adapted from the Basic Korean Dictionary (한국어기초사전) and the NIKL Korean–English Learners' Dictionary by the National Institute of Korean Language (국립국어원), https://krdict.korean.go.kr, used under CC BY-SA 2.0 KR (https://creativecommons.org/licenses/by-sa/2.0/kr/). Changes: English glosses shortened, edited and disambiguated; romanization, frequency ranks, learning order, levels and app categories added; one of the dictionary's learner example sentences selected per word, with an English translation added (AI-drafted, spot-checked); 205 cards with the same word and meaning as another card (a number and its form before a noun, a noun and its adverb, the -적 words…) merged into that card, their example kept as its second one. The adapted word list is available under CC BY-SA 4.0 at https://github.com/iryna-dolid/tano-word-list.

**한국어:** 이 앱의 단어 자료는 국립국어원 「한국어기초사전」 및 「국립국어원 한국어-외국어 학습사전(영어)」(https://krdict.korean.go.kr)을 가공·편집한 것으로, 크리에이티브 커먼즈 저작자표시-동일조건변경허락 2.0 대한민국 라이선스에 따라 이용합니다. 변경 사항: 영어 뜻 축약·편집·의미 구분, 로마자 표기·빈도 순위·학습 순서·등급·앱 분류 추가, 단어마다 사전의 학습용 예문 하나를 골라 영어 번역 추가(AI 초안, 검수), 같은 단어·같은 뜻의 카드 205개는 다른 카드와 합침(그 예문은 두 번째 예문으로). 가공한 단어 자료는 CC BY-SA 4.0으로 https://github.com/iryna-dolid/tano-word-list에서 공개합니다.

Sources used: 한국어기초사전 full download of 2026-09-19 and the 2019 edition (curated grades).

## Example sentences

The Korean example sentences are the Basic Korean Dictionary's own learner examples (한국어기초사전 용례), unchanged. **Their English translations were drafted with AI** (Anthropic's Claude) for this app and spot-checked; they are part of the adapted word list and shared under the same license. Words whose dictionary sense has no learner example show none.

## Word frequency

- 국립국어원, 「현대 국어 사용 빈도 조사」 (조남호, 2002), https://www.korean.go.kr/front/etcData/etcDataView.do?mn_id=46&etc_seq=61 — 공공누리 제1유형 (KOGL Type 1).
- 국립국어원, 「한국어 학습용 어휘 목록」 (조남호, 2003), https://www.korean.go.kr/front/etcData/etcDataView.do?mn_id=46&etc_seq=71 — 공공누리 제1유형 (KOGL Type 1).
- Korean subtitle word counts from OpenSubtitles 2018 (https://www.opensubtitles.org), via Hermit Dave's FrequencyWords (https://github.com/hermitdave/FrequencyWords), CC BY-SA 4.0. Reduced to dictionary forms with the Kiwi analyzer (https://github.com/bab2min/Kiwi).

## Level sizes

Level boundaries use the cumulative vocabulary sizes of NIKL's international standard curriculum for Korean (국립국어원, 2018, 국제 통용 한국어 표준 교육과정 적용 연구).

## Written by Tano

Basic phrases, situation word lists, made-up words for the quick check, emoji choices and category names were written for this app.

## Pronunciation audio

Pronunciation in this app uses the browser's Web Speech API when a Korean voice is available. No recordings are bundled.

## Українською

Дані про слова адаптовано з «Базового словника корейської мови» (한국어기초사전)
і Корейсько-англійського навчального словника Національного інституту корейської мови (국립국어원),
https://krdict.korean.go.kr, на умовах ліцензії CC BY-SA 2.0 KR (https://creativecommons.org/licenses/by-sa/2.0/kr/).
Зміни: українські значення складено для цього застосунку за корейськими визначеннями словника
(чернетка ШІ, перевірена ШІ; частину переглянула авторка); додано романізацію, частотні ранги,
порядок вивчення, рівні й категорії; для кожного слова обрано одне з навчальних речень-прикладів
словника й додано український переклад (чернетка ШІ, перевірена ШІ); 205 карток із тим самим словом
і значенням, що й інша картка, об’єднано з нею, а їхній приклад став її другим прикладом.
Адаптований список слів поширюється на умовах ліцензії CC BY-SA 4.0
(https://creativecommons.org/licenses/by-sa/4.0/): https://github.com/iryna-dolid/tano-word-list.

Корейські речення-приклади — навчальні приклади самого словника (한국어기초사전 용례), без змін;
їхні українські переклади складено за допомогою ШІ (Claude від Anthropic) і перевірено ШІ.
Частотність: списки Національного інституту корейської мови (공공누리 제1유형, KOGL Type 1)
і субтитри OpenSubtitles 2018 через FrequencyWords (CC BY-SA 4.0), як в англійському тексті вище.

````

### `licenses/Tano-LICENSE.md`

````text
# License

The data in this repository (`words.csv`, `words.json`, `level-check-words.csv`, `categories.csv`) is an
adaptation of 한국어기초사전 (Basic Korean Dictionary) and the NIKL Korean–English Learners' Dictionary
by the National Institute of Korean Language (국립국어원), https://krdict.korean.go.kr, which are licensed
under CC BY-SA 2.0 KR (https://creativecommons.org/licenses/by-sa/2.0/kr/). As that license allows
(section 4b: a later version with the same License Elements), this adapted data is licensed under the
**Creative Commons Attribution-ShareAlike 4.0 International License**:
https://creativecommons.org/licenses/by-sa/4.0/ (legal code:
https://creativecommons.org/licenses/by-sa/4.0/legalcode).

It also contains numbers derived from NIKL's frequency lists (공공누리 제1유형, KOGL Type 1) and from
OpenSubtitles 2018 word counts via hermitdave/FrequencyWords (CC BY-SA 4.0); see ATTRIBUTION.md.

You may share and adapt this data for any purpose, including commercially, if you give credit (see
ATTRIBUTION.md), say what you changed, and share your adaptations under the same license.

The app's code, design and images are not part of this repository and not covered by this license.

````
