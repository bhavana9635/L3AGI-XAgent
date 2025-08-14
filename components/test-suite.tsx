"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { CheckCircle, XCircle, Loader2, Play, BarChart3, Clock, Zap } from "lucide-react"
import { runTestSuite, TestReporter } from "@/lib/testing/test-runner"

interface TestResult {
  name: string
  status: "pending" | "running" | "passed" | "failed"
  message?: string
  duration?: number
  metrics?: {
    memoryUsage?: number
    responseTime?: number
    successRate?: number
    errorCount?: number
  }
}

export function TestSuite() {
  const [tests, setTests] = useState<TestResult[]>([
    { name: "Langchain REACT Agent Initialization", status: "pending" },
    { name: "XAgent Initialization", status: "pending" },
    { name: "Basic Query Processing", status: "pending" },
    { name: "Tool Integration", status: "pending" },
    { name: "Error Handling", status: "pending" },
    { name: "Performance Comparison", status: "pending" },
    { name: "Memory Management", status: "pending" },
    { name: "Concurrent Requests", status: "pending" },
  ])
  const [isRunning, setIsRunning] = useState(false)
  const [progress, setProgress] = useState(0)
  const [testReport, setTestReport] = useState<string>("")
  const [overallMetrics, setOverallMetrics] = useState<any>(null)

  const runTests = async () => {
    setIsRunning(true)
    setProgress(0)
    setTestReport("")

    const updatedTests = [...tests]
    const reporter = new TestReporter()

    for (let i = 0; i < updatedTests.length; i++) {
      updatedTests[i].status = "running"
      setTests([...updatedTests])

      try {
        const result = await runTestSuite(updatedTests[i].name)
        updatedTests[i] = {
          ...updatedTests[i],
          status: result.status,
          message: result.message,
          duration: result.duration,
          metrics: result.metrics,
        }
        reporter.addResult(updatedTests[i].name, result)
      } catch (error) {
        updatedTests[i].status = "failed"
        updatedTests[i].message = error instanceof Error ? error.message : "Unknown error"
      }

      setTests([...updatedTests])
      setProgress(((i + 1) / updatedTests.length) * 100)

      // Simulate test execution time
      await new Promise((resolve) => setTimeout(resolve, 1000))
    }

    // Generate final report
    setTestReport(reporter.generateReport())
    setOverallMetrics(reporter.getMetrics())
    setIsRunning(false)
  }

  const passedTests = tests.filter((t) => t.status === "passed").length
  const failedTests = tests.filter((t) => t.status === "failed").length
  const avgResponseTime =
    tests.filter((t) => t.metrics?.responseTime).reduce((sum, t) => sum + (t.metrics?.responseTime || 0), 0) /
      tests.filter((t) => t.metrics?.responseTime).length || 0

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Test Suite Dashboard</CardTitle>
          <CardDescription>Comprehensive testing of Langchain to XAgent migration</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex gap-4">
              <Badge variant="default">{passedTests} Passed</Badge>
              <Badge variant="destructive">{failedTests} Failed</Badge>
              <Badge variant="secondary">{tests.length - passedTests - failedTests} Pending</Badge>
            </div>
            <Button onClick={runTests} disabled={isRunning}>
              {isRunning ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Running Tests...
                </>
              ) : (
                <>
                  <Play className="mr-2 h-4 w-4" />
                  Run All Tests
                </>
              )}
            </Button>
          </div>

          {isRunning && (
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Progress</span>
                <span>{Math.round(progress)}%</span>
              </div>
              <Progress value={progress} />
            </div>
          )}

          {overallMetrics && (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4 border-t">
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">{overallMetrics.passedTests}</div>
                <div className="text-sm text-gray-500">Tests Passed</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">{Math.round(overallMetrics.avgDuration)}ms</div>
                <div className="text-sm text-gray-500">Avg Duration</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-purple-600">{Math.round(avgResponseTime)}ms</div>
                <div className="text-sm text-gray-500">Avg Response</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-orange-600">
                  {Math.round(overallMetrics.totalDuration / 1000)}s
                </div>
                <div className="text-sm text-gray-500">Total Time</div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      <Tabs defaultValue="results" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="results">Test Results</TabsTrigger>
          <TabsTrigger value="report">Detailed Report</TabsTrigger>
        </TabsList>

        <TabsContent value="results" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {tests.map((test, index) => (
              <Card key={index}>
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <h4 className="font-medium text-sm">{test.name}</h4>
                      {test.message && <p className="text-xs text-gray-500 mt-1">{test.message}</p>}

                      <div className="flex items-center gap-4 mt-2 text-xs text-gray-400">
                        {test.duration && (
                          <div className="flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            {test.duration}ms
                          </div>
                        )}
                        {test.metrics?.responseTime && (
                          <div className="flex items-center gap-1">
                            <Zap className="h-3 w-3" />
                            {Math.round(test.metrics.responseTime)}ms
                          </div>
                        )}
                        {test.metrics?.successRate && (
                          <div className="flex items-center gap-1">
                            <BarChart3 className="h-3 w-3" />
                            {Math.round(test.metrics.successRate)}%
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="ml-4">
                      {test.status === "pending" && <div className="w-5 h-5 rounded-full bg-gray-200" />}
                      {test.status === "running" && <Loader2 className="w-5 h-5 animate-spin text-blue-500" />}
                      {test.status === "passed" && <CheckCircle className="w-5 h-5 text-green-500" />}
                      {test.status === "failed" && <XCircle className="w-5 h-5 text-red-500" />}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="report" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Detailed Test Report</CardTitle>
              <CardDescription>Comprehensive analysis of test execution and results</CardDescription>
            </CardHeader>
            <CardContent>
              {testReport ? (
                <pre className="text-sm bg-gray-50 dark:bg-gray-800 p-4 rounded-md overflow-auto max-h-96 whitespace-pre-wrap">
                  {testReport}
                </pre>
              ) : (
                <div className="text-center text-gray-500 py-8">Run tests to generate detailed report</div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
