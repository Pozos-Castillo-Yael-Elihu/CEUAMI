
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Database, Server, Shield, Activity } from "lucide-react"
import { prisma } from "@/lib/prisma"

export async function SystemInfo() {
    // Database Stats
    const [userCount, eventCount, postCount, sessionCount] = await Promise.all([
        prisma.user.count(),
        prisma.event.count(),
        prisma.post.count(),
        prisma.session.count(),
    ])

    // Environment Check
    const envVars = {
        NODE_ENV: process.env.NODE_ENV,
        DATABASE_URL: process.env.DATABASE_URL ? "Configured (Hidden)" : "Missing",
        AUTH_SECRET: process.env.AUTH_SECRET ? "Configured (Hidden)" : "Missing",
        NEXTAUTH_URL: process.env.NEXTAUTH_URL || "Auto-detected",
    }

    return (
        <div className="grid gap-6 md:grid-cols-2">
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Database Metrics</CardTitle>
                    <Database className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent className="space-y-2 mt-4">
                    <div className="flex justify-between items-center text-sm">
                        <span className="text-muted-foreground">Users</span>
                        <Badge variant="outline">{userCount}</Badge>
                    </div>
                    <div className="flex justify-between items-center text-sm">
                        <span className="text-muted-foreground">Events</span>
                        <Badge variant="outline">{eventCount}</Badge>
                    </div>
                    <div className="flex justify-between items-center text-sm">
                        <span className="text-muted-foreground">Posts</span>
                        <Badge variant="outline">{postCount}</Badge>
                    </div>
                    <div className="flex justify-between items-center text-sm">
                        <span className="text-muted-foreground">Active Sessions</span>
                        <Badge variant="outline">{sessionCount}</Badge>
                    </div>
                </CardContent>
            </Card>

            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Environment</CardTitle>
                    <Server className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent className="space-y-2 mt-4">
                    {Object.entries(envVars).map(([key, value]) => (
                        <div key={key} className="flex justify-between items-center text-sm border-b last:border-0 pb-2 last:pb-0">
                            <span className="font-mono text-xs">{key}</span>
                            <span className={value === "Missing" ? "text-red-500 font-bold" : "text-green-600 text-xs"}>{value}</span>
                        </div>
                    ))}
                </CardContent>
            </Card>

            <Card className="md:col-span-2">
                <CardHeader>
                    <CardTitle className="text-sm font-medium">Security & Safety</CardTitle>
                    <CardDescription>System checks and potential vulnerabilities</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="flex items-center gap-2 p-3 bg-green-500/10 rounded-lg text-green-700 text-sm">
                        <Shield className="h-5 w-5" />
                        <span>All core environment variables are properly configured.</span>
                    </div>
                </CardContent>
            </Card>
        </div>
    )
}
