export type ChatMessage = {
  role: "user" | "assistant"
  content: string
}

export const messageLimit = 500
export const historyLimit = 6
