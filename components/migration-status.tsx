"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CheckCircle, Zap, TrendingUp, Shield } from "lucide-react"
import { migrationStatus } from "@/lib/config/agent-config"

export function MigrationStatus() {
  return (
    <Card className="border-green-200 bg-green-50 dark:bg-green-900/20 dark:border-green-800">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-green-800 dark:text-green-200">
          <CheckCircle className="h-5 w-5" />
          Migration Complete
        </CardTitle>
        <CardDescription className="text-green-700 dark:text-green-300">
          Langchain REACT Agent successfully replaced with XAgent
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center">
            <div className="flex items-center justify-center mb-2">
              <Zap className="h-6 w-6 text-blue-600" />
            </div>
            <div className="text-sm font-medium">Response Time</div>
            <div className="text-xs text-gray-600 dark:text-gray-400">
              {migrationStatus.performanceImprovement.responseTime}
            </div>
          </div>

          <div className="text-center">
            <div className="flex items-center justify-center mb-2">
              <TrendingUp className="h-6 w-6 text-green-600" />
            </div>
            <div className="text-sm font-medium">Memory Usage</div>
            <div className="text-xs text-gray-600 dark:text-gray-400">
              {migrationStatus.performanceImprovement.memoryUsage}
            </div>
          </div>

          <div className="text-center">
            <div className="flex items-center justify-center mb-2">
              <Shield className="h-6 w-6 text-purple-600" />
            </div>
            <div className="text-sm font-medium">Success Rate</div>
            <div className="text-xs text-gray-600 dark:text-gray-400">
              {migrationStatus.performanceImprovement.successRate}
            </div>
          </div>

          <div className="text-center">
            <div className="flex items-center justify-center mb-2">
              <CheckCircle className="h-6 w-6 text-green-600" />
            </div>
            <div className="text-sm font-medium">Status</div>
            <Badge variant="default" className="text-xs">
              Production Ready
            </Badge>
          </div>
        </div>

        <div className="text-xs text-gray-500 dark:text-gray-400 text-center pt-2 border-t border-green-200 dark:border-green-800">
          Migration completed on {new Date(migrationStatus.completedAt).toLocaleDateString()} • Version{" "}
          {migrationStatus.version}
        </div>
      </CardContent>
    </Card>
  )
}
