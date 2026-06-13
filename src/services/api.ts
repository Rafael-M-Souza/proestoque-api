// npm install axios (no projeto do app React Native)
import axios from "axios";

// Em desenvolvimento: IP da sua máquina na rede local
// Não use 'localhost' no emulador Android — use o IP real da máquina
// No iOS Simulator, 'localhost' funciona normalmente
// Para descobrir seu IP: ipconfig (Windows) ou ifconfig (Mac/Linux)

const BASE_URL = __DEV__
  ? "http://192.168.1.100:3333/api"  // ← troque pelo seu IP local
  : "https://proestoque-api.onrender.com/api"; // produção (Aula 13)

export const api = axios.create({
  baseURL: BASE_URL,
  timeout: 10000, // 10 segundos
  headers: { "Content-Type": "application/json" },
});

// Interceptor: adiciona o JWT em toda requisição (Aula 11)
// api.interceptors.request.use(async (config) => {
//   const token = await AsyncStorage.getItem("@proestoque:token");
//   if (token) config.headers.Authorization = `Bearer ${token}`;
//   return config;
// });