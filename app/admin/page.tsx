'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Database, 
  Users, 
  Video, 
  Activity as ActivityIcon,
  Settings,
  RefreshCw,
  CheckCircle,
  XCircle,
  Clock
} from 'lucide-react';

export default function AdminDashboard() {
  const [webhookUrl, setWebhookUrl] = useState('https://thepiyushlabs-production.up.railway.app/api/webhook/telegram');
  const [webhookStatus, setWebhookStatus] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const setWebhook = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/admin/webhook', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url: webhookUrl })
      });
      const data = await response.json();
      alert(data.success ? 'Webhook set successfully!' : 'Failed to set webhook');
      refreshWebhookStatus();
    } catch (error) {
      alert('Error setting webhook');
    }
    setLoading(false);
  };

  const refreshWebhookStatus = async () => {
    try {
      const response = await fetch('/api/admin/webhook');
      const data = await response.json();
      setWebhookStatus(data);
    } catch (error) {
      console.error('Error fetching webhook status:', error);
    }
  };

  useEffect(() => {
    refreshWebhookStatus();
  }, []);

  return (
    <div className="min-h-screen bg-[#0F1221] p-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">Admin Dashboard</h1>
          <p className="text-gray-400">Manage your ThePiyushLabs platform</p>
        </div>

        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="bg-[#1A1D2E]">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="webhook">Webhook</TabsTrigger>
            <TabsTrigger value="database">Database</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card className="bg-[#1A1D2E] border-gray-800">
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium text-gray-400">Total Users</CardTitle>
                  <Users className="h-4 w-4 text-[#6C5CE7]" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-white">0</div>
                  <p className="text-xs text-gray-500 mt-1">No users yet</p>
                </CardContent>
              </Card>

              <Card className="bg-[#1A1D2E] border-gray-800">
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium text-gray-400">Videos Generated</CardTitle>
                  <Video className="h-4 w-4 text-[#00E5FF]" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-white">0</div>
                  <p className="text-xs text-gray-500 mt-1">No videos yet</p>
                </CardContent>
              </Card>

              <Card className="bg-[#1A1D2E] border-gray-800">
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium text-gray-400">Queue Status</CardTitle>
                  <Clock className="h-4 w-4 text-yellow-500" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-white">0</div>
                  <p className="text-xs text-gray-500 mt-1">Items in queue</p>
                </CardContent>
              </Card>

              <Card className="bg-[#1A1D2E] border-gray-800">
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium text-gray-400">System Status</CardTitle>
                  <ActivityIcon className="h-4 w-4 text-green-500" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-white">
                    <Badge className="bg-green-500/10 text-green-500 border-green-500/20">
                      Operational
                    </Badge>
                  </div>
                  <p className="text-xs text-gray-500 mt-1">All systems running</p>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="webhook" className="space-y-6">
            <Card className="bg-[#1A1D2E] border-gray-800">
              <CardHeader>
                <CardTitle className="text-white">Telegram Webhook Configuration</CardTitle>
                <CardDescription>Configure your Telegram bot webhook URL</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm text-gray-400">Webhook URL</label>
                  <Input
                    value={webhookUrl}
                    onChange={(e) => setWebhookUrl(e.target.value)}
                    className="bg-[#0F1221] border-gray-700 text-white"
                    placeholder="https://your-domain.com/api/webhook/telegram"
                  />
                </div>
                <div className="flex gap-2">
                  <Button 
                    onClick={setWebhook} 
                    disabled={loading}
                    className="bg-[#6C5CE7] hover:bg-[#5B4BC6]"
                  >
                    {loading ? 'Setting...' : 'Set Webhook'}
                  </Button>
                  <Button 
                    onClick={refreshWebhookStatus}
                    variant="outline"
                    className="border-gray-700"
                  >
                    <RefreshCw className="h-4 w-4 mr-2" />
                    Refresh
                  </Button>
                </div>

                {webhookStatus && (
                  <div className="mt-4 p-4 bg-[#0F1221] rounded-lg border border-gray-800">
                    <h3 className="text-sm font-medium text-white mb-2">Current Status</h3>
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center gap-2">
                        {webhookStatus.ok ? (
                          <CheckCircle className="h-4 w-4 text-green-500" />
                        ) : (
                          <XCircle className="h-4 w-4 text-red-500" />
                        )}
                        <span className="text-gray-400">
                          Status: <span className="text-white">{webhookStatus.ok ? 'Active' : 'Inactive'}</span>
                        </span>
                      </div>
                      {webhookStatus.result?.url && (
                        <div className="text-gray-400">
                          URL: <span className="text-white break-all">{webhookStatus.result.url}</span>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="database" className="space-y-6">
            <Card className="bg-[#1A1D2E] border-gray-800">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <Database className="h-5 w-5" />
                  Database Information
                </CardTitle>
                <CardDescription>PostgreSQL database status and tables</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-3 bg-[#0F1221] rounded-lg border border-gray-800">
                    <span className="text-gray-400">Database Type</span>
                    <Badge className="bg-blue-500/10 text-blue-500 border-blue-500/20">
                      PostgreSQL
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-[#0F1221] rounded-lg border border-gray-800">
                    <span className="text-gray-400">Tables Created</span>
                    <span className="text-white font-medium">7 tables</span>
                  </div>
                  <div className="mt-4">
                    <h4 className="text-sm font-medium text-white mb-2">Database Tables:</h4>
                    <div className="grid grid-cols-2 gap-2">
                      {['users', 'videos', 'processing_queue', 'usage_analytics', 'api_keys', 'subscriptions', 'contact_messages'].map((table) => (
                        <div key={table} className="flex items-center gap-2 p-2 bg-[#0F1221] rounded border border-gray-800">
                          <CheckCircle className="h-4 w-4 text-green-500" />
                          <span className="text-sm text-gray-300">{table}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
