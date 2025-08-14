import { XAgent } from "./xagent"
import { LangchainReactAgent } from "./langchain-react-agent"
import type { AgentConfig } from "./base-agent"
import { defaultConfig } from "../config/agent-config"

export type AgentType = "xagent" | "langchain"

export class AgentFactory {
  /**
   * Creates an agent instance based on type
   * XAgent is now the default after successful migration
   */
  static createAgent(type?: AgentType, config?: AgentConfig) {
    // Use XAgent as default after replacement
    const agentType = type || defaultConfig.defaultAgent

    switch (agentType) {
      case "xagent":
        return new XAgent(config || defaultConfig.xagentConfig)

      case "langchain":
        // Legacy mode - kept for comparison and fallback
        console.warn("Using legacy Langchain REACT Agent. Consider migrating to XAgent for better performance.")
        return new LangchainReactAgent(config || defaultConfig.langchainConfig)

      default:
        // Fallback to XAgent if unknown type
        console.warn(`Unknown agent type: ${agentType}. Falling back to XAgent.`)
        return new XAgent(config || defaultConfig.xagentConfig)
    }
  }

  /**
   * Get the recommended agent (XAgent after migration)
   */
  static getRecommendedAgent(config?: AgentConfig) {
    return new XAgent(config || defaultConfig.xagentConfig)
  }

  /**
   * Get legacy agent for comparison purposes
   */
  static getLegacyAgent(config?: AgentConfig) {
    return new LangchainReactAgent(config || defaultConfig.langchainConfig)
  }

  /**
   * Check if migration is complete
   */
  static isMigrationComplete(): boolean {
    return defaultConfig.defaultAgent === "xagent"
  }
}
