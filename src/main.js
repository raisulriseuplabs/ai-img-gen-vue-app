import './assets/main.css'
import { createApp } from 'vue'
import App from './App.vue'
import cors from 'cors'

const app = createApp(App)
app.mount('#app')

app.use(cors({ origin: "http://localhost:5173" }));