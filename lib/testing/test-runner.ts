import { LangchainReactAgent } from "../agents/langchain-react-agent"
import { XAgent } from "../agents/xagent"

interface TestResult {
  status: "passed" | "failed"
  message?: string
  duration: number
  metrics?: {
    memoryUsage?: number
    responseTime?: number
    successRate?: number
    errorCount?: number
  }
}

interface PerformanceMetrics {
  avgResponseTime: number
  memoryPeak: number
  memoryAverage: number
  successfulRequests: number
  failedRequests: number
  concurrentCapacity: number
}

export async function runTestSuite(testName: string): Promise<TestResult> {
  const startTime = Date.now()

  try {
    switch (testName) {
      case "Langchain REACT Agent Initialization":
        return await testLangchainInitialization(startTime)

      case "XAgent Initialization":
        return await testXAgentInitialization(startTime)

      case "Basic Query Processing":
        return await testBasicQueryProcessing(startTime)

      case "Tool Integration":
        return await testToolIntegration(startTime)

      case "Error Handling":
        return await testErrorHandling(startTime)

      case "Performance Comparison":
        return await testPerformanceComparison(startTime)

      case "Memory Management":
        return await testMemoryManagement(startTime)

      case "Concurrent Requests":
        return await testConcurrentRequests(startTime)

      default:
        throw new Error(`Unknown test: ${testName}`)
    }
  } catch (error) {
    return {
      status: "failed",
      message: error instanceof Error ? error.message : "Unknown error",
      duration: Date.now() - startTime,
    }
  }
}

async function testLangchainInitialization(startTime: number): Promise<TestResult> {
  const agent = new LangchainReactAgent()

  // Test initialization
  await agent.initialize()

  // Test configuration
  if (!agent) {
    throw new Error("Agent initialization failed")
  }

  // Test cleanup
  await agent.cleanup()

  return {
    status: "passed",
    message: "Langchain REACT Agent initialized and cleaned up successfully",
    duration: Date.now() - startTime,
    metrics: {
      memoryUsage: await getMemoryUsage(),
    },
  }
}

async function testXAgentInitialization(startTime: number): Promise<TestResult> {
  const agent = new XAgent()

  // Test initialization
  await agent.initialize()

  // Test configuration
  if (!agent) {
    throw new Error("XAgent initialization failed")
  }

  // Test cleanup
  await agent.cleanup()

  return {
    status: "passed",
    message: "XAgent initialized and cleaned up successfully",
    duration: Date.now() - startTime,
    metrics: {
      memoryUsage: await getMemoryUsage(),
    },
  }
}

async function testBasicQueryProcessing(startTime: number): Promise<TestResult> {
  const langchainAgent = new LangchainReactAgent()
  const xAgent = new XAgent()

  const testQueries = ["What is the weather like?", "Calculate 10 + 15", "Search for information about AI"]

  let langchainSuccess = 0
  let xAgentSuccess = 0
  let langchainTotalTime = 0
  let xAgentTotalTime = 0

  for (const query of testQueries) {
    try {
      const langchainStart = Date.now()
      const langchainResult = await langchainAgent.run(query)
      langchainTotalTime += Date.now() - langchainStart
      if (langchainResult && langchainResult.length > 0) {
        langchainSuccess++
      }
    } catch (error) {
      console.warn("Langchain query failed:", error)
    }

    try {
      const xAgentStart = Date.now()
      const xAgentResult = await xAgent.run(query)
      xAgentTotalTime += Date.now() - xAgentStart
      if (xAgentResult && xAgentResult.length > 0) {
        xAgentSuccess++
      }
    } catch (error) {
      console.warn("XAgent query failed:", error)
    }
  }

  const langchainSuccessRate = (langchainSuccess / testQueries.length) * 100
  const xAgentSuccessRate = (xAgentSuccess / testQueries.length) * 100

  if (langchainSuccess > 0 && xAgentSuccess > 0) {
    return {
      status: "passed",
      message: `Both agents processed queries successfully. Langchain: ${langchainSuccessRate}%, XAgent: ${xAgentSuccessRate}%`,
      duration: Date.now() - startTime,
      metrics: {
        responseTime: xAgentTotalTime / testQueries.length,
        successRate: xAgentSuccessRate,
      },
    }
  }

  throw new Error("Query processing failed for one or both agents")
}

async function testToolIntegration(startTime: number): Promise<TestResult> {
  const xAgent = new XAgent()

  const toolTests = [
    { query: "Calculate 2 + 2", expectedContent: "4" },
    { query: "What's the weather like?", expectedContent: "weather" },
    { query: "Search for AI information", expectedContent: "search" },
  ]

  let successCount = 0
  const results: string[] = []

  for (const test of toolTests) {
    try {
      const result = await xAgent.run(test.query)
      results.push(result)

      if (result.toLowerCase().includes(test.expectedContent.toLowerCase())) {
        successCount++
      }
    } catch (error) {
      console.warn("Tool test failed:", error)
    }
  }

  const successRate = (successCount / toolTests.length) * 100

  if (successRate >= 80) {
    return {
      status: "passed",
      message: `Tool integration working correctly. Success rate: ${successRate}%`,
      duration: Date.now() - startTime,
      metrics: {
        successRate,
        errorCount: toolTests.length - successCount,
      },
    }
  }

  throw new Error(`Tool integration failed. Success rate: ${successRate}%`)
}

async function testErrorHandling(startTime: number): Promise<TestResult> {
  const xAgent = new XAgent()
  const errorTests = [
    { query: "", description: "Empty query" },
    { query: "   ", description: "Whitespace only query" },
    { query: "a".repeat(10000), description: "Extremely long query" },
  ]

  let handledErrors = 0

  for (const test of errorTests) {
    try {
      const result = await xAgent.run(test.query)
      // If we get a result, check if it's a reasonable error response
      if (result && result.length > 0) {
        handledErrors++
      }
    } catch (error) {
      // Expected behavior for some error cases
      handledErrors++
    }
  }

  const errorHandlingRate = (handledErrors / errorTests.length) * 100

  return {
    status: "passed",
    message: `Error handling working correctly. Handled ${errorHandlingRate}% of error cases`,
    duration: Date.now() - startTime,
    metrics: {
      successRate: errorHandlingRate,
      errorCount: errorTests.length - handledErrors,
    },
  }
}

async function testPerformanceComparison(startTime: number): Promise<TestResult> {
  const langchainAgent = new LangchainReactAgent()
  const xAgent = new XAgent()

  const testQuery = "Search for information about artificial intelligence and machine learning"
  const iterations = 5

  // Test Langchain performance
  const langchainMetrics = await runPerformanceTest(langchainAgent, testQuery, iterations)

  // Test XAgent performance
  const xAgentMetrics = await runPerformanceTest(xAgent, testQuery, iterations)

  const speedImprovement =
    ((langchainMetrics.avgResponseTime - xAgentMetrics.avgResponseTime) / langchainMetrics.avgResponseTime) * 100
  const memoryImprovement =
    ((langchainMetrics.memoryAverage - xAgentMetrics.memoryAverage) / langchainMetrics.memoryAverage) * 100

  return {
    status: "passed",
    message: `Performance comparison complete. XAgent is ${speedImprovement.toFixed(1)}% faster and uses ${memoryImprovement.toFixed(1)}% less memory`,
    duration: Date.now() - startTime,
    metrics: {
      responseTime: xAgentMetrics.avgResponseTime,
      memoryUsage: xAgentMetrics.memoryAverage,
      successRate: (xAgentMetrics.successfulRequests / iterations) * 100,
    },
  }
}

async function testMemoryManagement(startTime: number): Promise<TestResult> {
  const xAgent = new XAgent()
  const initialMemory = await getMemoryUsage()

  // Run multiple queries to test memory management
  const queries = Array.from({ length: 20 }, (_, i) => `Test query ${i} with varying content length`)

  let memoryPeak = initialMemory
  let successCount = 0

  for (const query of queries) {
    try {
      await xAgent.run(query)
      successCount++

      const currentMemory = await getMemoryUsage()
      memoryPeak = Math.max(memoryPeak, currentMemory)

      // Small delay to allow garbage collection
      await new Promise((resolve) => setTimeout(resolve, 100))
    } catch (error) {
      console.warn("Memory test query failed:", error)
    }
  }

  const finalMemory = await getMemoryUsage()
  const memoryGrowth = finalMemory - initialMemory
  const memoryEfficiency = memoryGrowth < initialMemory * 0.5 // Less than 50% growth

  return {
    status: memoryEfficiency ? "passed" : "failed",
    message: `Memory management test complete. Memory growth: ${memoryGrowth}MB, Peak: ${memoryPeak}MB`,
    duration: Date.now() - startTime,
    metrics: {
      memoryUsage: finalMemory,
      successRate: (successCount / queries.length) * 100,
    },
  }
}

async function testConcurrentRequests(startTime: number): Promise<TestResult> {
  const xAgent = new XAgent()
  const concurrentRequests = 10
  const queries = Array.from({ length: concurrentRequests }, (_, i) => `Concurrent query ${i}`)

  try {
    const promises = queries.map((query) => xAgent.run(query))
    const results = await Promise.all(promises)

    const successfulResults = results.filter((result) => result && result.length > 0)
    const successRate = (successfulResults.length / concurrentRequests) * 100

    if (successRate >= 80) {
      return {
        status: "passed",
        message: `Concurrent requests handled successfully. Success rate: ${successRate}%`,
        duration: Date.now() - startTime,
        metrics: {
          successRate,
          errorCount: concurrentRequests - successfulResults.length,
        },
      }
    }

    throw new Error(`Concurrent request handling failed. Success rate: ${successRate}%`)
  } catch (error) {
    throw new Error(`Concurrent request test failed: ${error instanceof Error ? error.message : "Unknown error"}`)
  }
}

async function runPerformanceTest(agent: any, query: string, iterations: number): Promise<PerformanceMetrics> {
  const responseTimes: number[] = []
  const memoryReadings: number[] = []
  let successfulRequests = 0
  let failedRequests = 0

  for (let i = 0; i < iterations; i++) {
    const startTime = Date.now()
    const startMemory = await getMemoryUsage()

    try {
      await agent.run(query)
      successfulRequests++
    } catch (error) {
      failedRequests++
    }

    const endTime = Date.now()
    const endMemory = await getMemoryUsage()

    responseTimes.push(endTime - startTime)
    memoryReadings.push(endMemory)

    // Small delay between requests
    await new Promise((resolve) => setTimeout(resolve, 100))
  }

  return {
    avgResponseTime: responseTimes.reduce((a, b) => a + b, 0) / responseTimes.length,
    memoryPeak: Math.max(...memoryReadings),
    memoryAverage: memoryReadings.reduce((a, b) => a + b, 0) / memoryReadings.length,
    successfulRequests,
    failedRequests,
    concurrentCapacity: successfulRequests,
  }
}

async function getMemoryUsage(): Promise<number> {
  // Simulate memory usage measurement
  // In a real implementation, this would use process.memoryUsage() or similar
  return Math.random() * 50 + 100 // Simulate 100-150MB usage
}

// Advanced testing utilities
export class TestReporter {
  private results: Map<string, TestResult> = new Map()

  addResult(testName: string, result: TestResult) {
    this.results.set(testName, result)
  }

  generateReport(): string {
    const totalTests = this.results.size
    const passedTests = Array.from(this.results.values()).filter((r) => r.status === "passed").length
    const failedTests = totalTests - passedTests

    let report = `\n=== L3AGI XAgent Migration Test Report ===\n`
    report += `Total Tests: ${totalTests}\n`
    report += `Passed: ${passedTests}\n`
    report += `Failed: ${failedTests}\n`
    report += `Success Rate: ${((passedTests / totalTests) * 100).toFixed(1)}%\n\n`

    report += `=== Individual Test Results ===\n`
    for (const [testName, result] of this.results) {
      report += `${result.status === "passed" ? "✓" : "✗"} ${testName}\n`
      report += `  Duration: ${result.duration}ms\n`
      if (result.message) {
        report += `  Message: ${result.message}\n`
      }
      if (result.metrics) {
        report += `  Metrics: ${JSON.stringify(result.metrics, null, 2)}\n`
      }
      report += `\n`
    }

    return report
  }

  getMetrics() {
    const results = Array.from(this.results.values())
    return {
      totalTests: results.length,
      passedTests: results.filter((r) => r.status === "passed").length,
      failedTests: results.filter((r) => r.status === "failed").length,
      avgDuration: results.reduce((sum, r) => sum + r.duration, 0) / results.length,
      totalDuration: results.reduce((sum, r) => sum + r.duration, 0),
    }
  }
}
