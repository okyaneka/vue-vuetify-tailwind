import '@mdi/font/css/materialdesignicons.css'
import 'vuetify/styles'

import { createVuetify, type ThemeDefinition } from 'vuetify'
import * as components from 'vuetify/components'
import * as directives from 'vuetify/directives'

const myTheme: Partial<ThemeDefinition> = {
  colors: {
    primary: '#DA291C',
  },
}

const vuetify = createVuetify({
  components,
  directives,
  ssr: true,
  theme: {
    defaultTheme: 'myTheme',
    themes: { myTheme },
  },
})

export default vuetify
