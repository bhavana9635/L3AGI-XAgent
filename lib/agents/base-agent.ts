// Base agent interface for L3AGI framework
export interface BaseAgent {
  run(query: string, onStep?: (step: string) => void): Promise<string>
  initialize(): Promise<void>
  cleanup(): Promise<void>
}

export interface AgentConfig {
  model?: string
  temperature?: number
  maxTokens?: number
  tools?: string[]
}

export abstract class Agent implements BaseAgent {
  protected config: AgentConfig
  protected initialized = false

  constructor(config: AgentConfig = {}) {
    this.config = {
      model: "gpt-3.5-turbo",
      temperature: 0.7,
      maxTokens: 1000,
      tools: ["search", "calculator", "weather"],
      ...config,
    }
  }

  abstract run(query: string, onStep?: (step: string) => void): Promise<string>

  async initialize(): Promise<void> {
    if (this.initialized) return
    // Base initialization logic
    this.initialized = true
  }

  async cleanup(): Promise<void> {
    this.initialized = false
  }

  protected log(step: string, onStep?: (step: string) => void): void {
    console.log(`[${this.constructor.name}] ${step}`)
    onStep?.(step)
  }
}
