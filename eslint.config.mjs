// @ts-check
import withNuxt from './.nuxt/eslint.config.mjs'
import eslintComments from '@eslint-community/eslint-plugin-eslint-comments'

export default withNuxt(
  {
    plugins: { 'eslint-comments': eslintComments },
    rules: {
      'eslint-comments/require-description': 'error',
      'eslint-comments/no-unlimited-disable': 'error',
      '@typescript-eslint/no-explicit-any': 'error'
    }
  },
  {
    files: ['app/**/*.{ts,js,vue}'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          paths: [
            { name: 'jquery', message: 'Vue 專案請使用響應式狀態與 template ref，不使用 jQuery。' }
          ],
          patterns: [
            { regex: '(^|[/#])server(/|$)', message: 'app 不能匯入 server 程式碼或伺服器密鑰。' },
            {
              group: ['jquery/*'],
              message: 'Vue 專案請使用響應式狀態與 template ref，不使用 jQuery。'
            }
          ]
        }
      ]
    }
  },
  {
    files: ['app/{middleware,plugins}/**/*.{ts,js}'],
    ignores: ['app/**/*.client.{ts,js}'],
    rules: {
      'no-restricted-globals': [
        'error',
        { name: 'window', message: '這段程式可能於 SSR 執行；瀏覽器 API 請移到 .client 檔案。' },
        { name: 'document', message: '這段程式可能於 SSR 執行；瀏覽器 API 請移到 .client 檔案。' }
      ]
    }
  },
  {
    files: ['app/**/*.{ts,js,vue}'],
    ignores: ['app/api/**', 'app/store/**'],
    rules: {
      'no-restricted-syntax': [
        'error',
        {
          selector:
            "CallExpression[callee.name='$fetch'], CallExpression[callee.name='useFetch'], CallExpression[callee.name='fetch']",
          message: 'API 請求請封裝在 app/api，並定義 request / response 型別。'
        },
        {
          selector: "CallExpression[callee.name='defineStore']",
          message: 'Pinia store 請定義在 app/store。'
        }
      ]
    }
  },
  {
    files: ['app/store/**/*.{ts,js}'],
    rules: {
      'no-restricted-syntax': [
        'error',
        {
          selector:
            "CallExpression[callee.name='$fetch'], CallExpression[callee.name='useFetch'], CallExpression[callee.name='fetch']",
          message: 'API 請求請封裝在 app/api，並定義 request / response 型別。'
        }
      ]
    }
  },
  {
    files: ['app/**/*.vue'],
    rules: {
      'vue/component-api-style': ['error', ['script-setup']],
      'vue/no-v-html': 'error',
      'no-restricted-syntax': [
        'error',
        {
          selector:
            "CallExpression[callee.name='$'], CallExpression[callee.name='jQuery'], CallExpression[callee.object.name='window'][callee.property.name='$'], CallExpression[callee.object.name='window'][callee.property.name='jQuery'], CallExpression[callee.object.name='globalThis'][callee.property.name='$'], CallExpression[callee.object.name='globalThis'][callee.property.name='jQuery']",
          message: 'Vue 元件請使用響應式狀態與 template ref，不使用 jQuery。'
        },
        {
          selector:
            'CallExpression[callee.property.name=/^(querySelector|querySelectorAll|getElementById|getElementsByClassName|getElementsByTagName)$/]',
          message: 'Vue 元件請使用 template ref 操作元素。'
        },
        {
          selector:
            "CallExpression[callee.name='$fetch'], CallExpression[callee.name='useFetch'], CallExpression[callee.name='fetch']",
          message: 'API 請求請封裝在 app/api，並定義 request / response 型別。'
        },
        {
          selector: "CallExpression[callee.name='defineStore']",
          message: 'Pinia store 請定義在 app/store。'
        }
      ]
    }
  },
  {
    files: ['app/api/**/*.{ts,js}'],
    rules: {
      'no-restricted-syntax': [
        'error',
        {
          selector:
            "CallExpression[callee.name='$fetch']:not([typeArguments]), CallExpression[callee.name='useFetch']:not([typeArguments])",
          message: 'API 回應請明確標註型別，例如 $fetch<Response>。'
        }
      ],
      '@typescript-eslint/explicit-function-return-type': 'error',
      '@typescript-eslint/typedef': ['error', { parameter: true }]
    }
  },
  {
    files: ['**/*{auth,Auth,login,Login,token,Token,session,Session,refresh,Refresh}*.{ts,js,vue}'],
    rules: {
      'no-restricted-globals': [
        'error',
        {
          name: 'localStorage',
          message: '驗證憑證不得存於 Web Storage；請使用伺服器設定的 HttpOnly cookie。'
        },
        {
          name: 'sessionStorage',
          message: '驗證憑證不得存於 Web Storage；請使用伺服器設定的 HttpOnly cookie。'
        },
        { name: 'window', message: '驗證程式不得直接依賴瀏覽器全域物件，SSR 時請使用 Nuxt API。' },
        { name: 'document', message: '驗證程式不得直接依賴瀏覽器全域物件，SSR 時請使用 Nuxt API。' }
      ],
      'no-restricted-properties': [
        'error',
        { object: 'window', property: 'localStorage', message: '驗證憑證不得存於 Web Storage。' },
        { object: 'window', property: 'sessionStorage', message: '驗證憑證不得存於 Web Storage。' },
        {
          object: 'globalThis',
          property: 'localStorage',
          message: '驗證憑證不得存於 Web Storage。'
        },
        {
          object: 'globalThis',
          property: 'sessionStorage',
          message: '驗證憑證不得存於 Web Storage。'
        },
        {
          object: 'document',
          property: 'cookie',
          message: '驗證 cookie 請由伺服器設定 HttpOnly，前端不可直接讀寫。'
        }
      ]
    }
  }
)
