import axios from 'axios'

// API Configuration
const CHAT_API_BASE_URL = process.env.EXPO_PUBLIC_CHAT_API_URL

// Create axios instance
export const chatApiClient = axios.create({
  baseURL: CHAT_API_BASE_URL,
  timeout: 1000,
  headers: {
    'Content-Type': 'application/json',
  },
})

export const getChatToken = async (user_id: string, name: string) => {
    const response = await chatApiClient.post('/api/auth/stream-chat-auth', {
        user_id: user_id,
        name: name,
    })
    console.log("response", response.data.token)
  return response.data.token
}

// export const getChatChannels = async () => {
//   const response = await apiClient.get('/chat/channels')
//   return response.data
// }