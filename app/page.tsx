"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { AgentDemo } from "@/components/agent-demo"
import { TestSuite } from "@/components/test-suite"
import { DocumentationReport } from "@/components/documentation-report"

export default function Home() {
  const [activeAgent, setActiveAgent] = useState<"langchain" | "xagent">("xagent")

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
      <div className="container mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">L3AGI Framework Integration</h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 mb-6">Langchain REACT Agent → XAgent Migration Demo</p>
          <div className="flex justify-center items-center gap-4 mb-6">
            <Badge variant="default" className="bg-green-600 hover:bg-green-700">
              ✓ Migration Complete
            </Badge>
            <Badge variant={activeAgent === "xagent" ? "default" : "secondary"}>
              Current: {activeAgent === "xagent" ? "XAgent (Primary)" : "Langchain REACT (Legacy)"}
            </Badge>
            <Button
              onClick={() => setActiveAgent(activeAgent === "langchain" ? "xagent" : "langchain")}
              variant="outline"
            >
              Switch to {activeAgent === "langchain" ? "XAgent" : "Legacy Langchain"}
            </Button>
          </div>
          {activeAgent === "langchain" && (
            <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-4 mb-6 max-w-2xl mx-auto">
              <p className="text-sm text-yellow-800 dark:text-yellow-200">
                <strong>Notice:</strong> You are viewing the legacy Langchain REACT Agent for comparison purposes.
                XAgent is now the primary agent with improved performance and capabilities.
              </p>
            </div>
          )}
        </div>

        <Tabs defaultValue="demo" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="demo">Agent Demo</TabsTrigger>
            <TabsTrigger value="testing">Testing Suite</TabsTrigger>
            <TabsTrigger value="documentation">Documentation</TabsTrigger>
          </TabsList>

          <TabsContent value="demo" className="space-y-6">
            <AgentDemo activeAgent={activeAgent} />
          </TabsContent>

          <TabsContent value="testing" className="space-y-6">
            <TestSuite />
          </TabsContent>

          <TabsContent value="documentation" className="space-y-6">
            <DocumentationReport />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
