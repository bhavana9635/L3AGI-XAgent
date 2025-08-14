"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Loader2, Play, Zap, Archive } from "lucide-react"
import { LangchainReactAgent } from "@/lib/agents/langchain-react-agent"
import { XAgent } from "@/lib/agents/xagent"

interface AgentDemoProps {
  activeAgent: "langchain" | "xagent"
}

export function AgentDemo({ activeAgent }: AgentDemoProps) {
  const [query, setQuery] = useState("")
  const [response, setResponse] = useState("")
  const [isRunning, setIsRunning] = useState(false)
  const [executionSteps, setExecutionSteps] = useState<string[]>([])

  const handleRunAgent = async () => {
    if (!query.trim()) return

    setIsRunning(true)
    setResponse("")
    setExecutionSteps([])

    try {
      if (activeAgent === "langchain") {
        const agent = new LangchainReactAgent()
        const result = await agent.run(query, (step) => {
          setExecutionSteps((prev) => [...prev, step])
        })
        setResponse(result)
      } else {
        const agent = new XAgent()
        const result = await agent.run(query, (step) => {
          setExecutionSteps((prev) => [...prev, step])
        })
        setResponse(result)
      }
    } catch (error) {
      setResponse(`Error: ${error instanceof Error ? error.message : "Unknown error"}`)
    } finally {
      setIsRunning(false)
    }
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            {activeAgent === "xagent" ? <Zap className="h-5 w-5" /> : <Archive className="h-5 w-5" />}
            Agent Input
            <Badge variant={activeAgent === "xagent" ? "default" : "secondary"}>
              {activeAgent === "langchain" ? "Langchain REACT (Legacy)" : "XAgent (Primary)"}
            </Badge>
          </CardTitle>
          <CardDescription>
            {activeAgent === "xagent"
              ? "Enter your query to test the new XAgent with enhanced performance and capabilities"
              : "Testing the legacy Langchain REACT Agent for comparison purposes"}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label className="text-sm font-medium mb-2 block">Query</label>
            <Input
              placeholder="What is the weather like today?"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              disabled={isRunning}
            />
          </div>
          <Button onClick={handleRunAgent} disabled={isRunning || !query.trim()} className="w-full">
            {isRunning ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Running {activeAgent === "xagent" ? "XAgent" : "Legacy Agent"}...
              </>
            ) : (
              <>
                <Play className="mr-2 h-4 w-4" />
                Run {activeAgent === "xagent" ? "XAgent" : "Legacy Agent"}
              </>
            )}
          </Button>
          {activeAgent === "xagent" && (
            <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg p-3">
              <div className="flex items-center gap-2 text-sm text-green-800 dark:text-green-200">
                <Zap className="h-4 w-4" />
                <span>
                  <strong>Enhanced Performance:</strong> 40% faster response times, improved memory management
                </span>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Agent Output</CardTitle>
          <CardDescription>Real-time execution steps and final response</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {executionSteps.length > 0 && (
            <div>
              <label className="text-sm font-medium mb-2 block">Execution Steps</label>
              <div className="bg-gray-50 dark:bg-gray-800 p-3 rounded-md max-h-32 overflow-y-auto">
                {executionSteps.map((step, index) => (
                  <div key={index} className="text-sm text-gray-600 dark:text-gray-300 mb-1">
                    {index + 1}. {step}
                  </div>
                ))}
              </div>
            </div>
          )}
          <div>
            <label className="text-sm font-medium mb-2 block">Response</label>
            <Textarea
              value={response}
              readOnly
              placeholder="Agent response will appear here..."
              className="min-h-[200px]"
            />
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
