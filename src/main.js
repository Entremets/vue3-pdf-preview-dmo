import { createApp } from 'vue'
import App from './App.vue'
import './App.css'

import { router } from './route'

createApp(App).use(router).mount('#app')
