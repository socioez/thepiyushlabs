'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Database, Bot, Webhook, Users, Video, Activity } from 'lucide-react';

export default function AdminDashboard() {
  const [webhookInfo, setWebhookInfo] = useState<any>(null);
  const [webhookUrl, setWebhookUrl] = useState('https://thepiyushlabs.lindy.site/api/webhook/telegram');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchWebhookInfo();
  }, []);

  const fetchWebhookInfo = async () => {
    try {
      const response = await fetch('/api/admin/webhook');
      const data = await response.json();
      setWebhookInfo(data.info);
    } catch (error) {
      console.error('Error fetching webhook info:', error);
    }
  };

  const setupWebhook = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/admin/webhook', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ webhookUrl }),
      });
      const data = await response.json();
      alert(data.result.ok ? 'Webhook configured successfully!' : 'Failed to configure webhook');
      fetchWebhookInfo();
    } catch (error) {
      alert('Error configuring webhook');
    } finally {
      setLoading(false);
    }
  };

  const deleteWebhook = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/admin/webhook', { method: 'DELETE' });
      const data = await response.json();
      alert(data.result.ok ? 'Webhook deleted successfully!' : 'Failed to delete webhook');
      fetchWebhookInfo();
    } catch (error) {
      alert('Error deleting webhook');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0F1221] text-white p-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Admin Dashboard</h1>
          <p className="text-gray-400">Manage ThePiyushLabs backend and Telegram bot</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="bg-[#1A1F35] border-gray-800">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-400">Database</CardTitle>
              <Database className="h-4 w-4 text-[#6C5CE7]" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-white">PostgreSQL</div>
              <p className="text-xs text-gray-500 mt-1">7 tables created</p>
            </CardContent>
          </Card>

          <Card className="bg-[#1A1F35] border-gray-800">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-400">Telegram Bot</CardTitle>
              <Bot className="h-4 w-4 text-[#00E5FF]" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-white">Active</div>
              <p className="text-xs text-gray-500 mt-1">@ThePiyushLabsbot</p>
            </CardContent>
          </Card>

          <Card className="bg-[#1A1F35] border-gray-800">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-400">API Endpoints</CardTitle>
              <Activity className="h-4 w-4 text-[#6C5CE7]" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-white">8</div>
              <p className="text-xs text-gray-500 mt-1">REST API ready</p>
            </CardContent>
          </Card>

          <Card className="bg-[#1A1F35] border-gray-800">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-400">Webhook Status</CardTitle>
              <Webhook className="h-4 w-4 text-[#00E5FF]" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-white">
                {webhookInfo?.result?.url ? 'Configured' : 'Not Set'}
              </div>
              <p className="text-xs text-gray-500 mt-1">
                {webhookInfo?.result?.pending_update_count || 0} pending
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Webhook Configuration */}
        <Card className="bg-[#1A1F35] border-gray-800 mb-8">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <Webhook className="h-5 w-5 text-[#6C5CE7]" />
              Webhook Configuration
            </CardTitle>
            <CardDescription className="text-gray-400">
              Configure Telegram bot webhook for production
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="text-sm text-gray-400 mb-2 block">Webhook URL</label>
              <Input
                value={webhookUrl}
                onChange={(e) => setWebhookUrl(e.target.value)}
                className="bg-[#0F1221] border-gray-700 text-white"
                placeholder="https://your-domain.com/api/webhook/telegram"
              />
            </div>

            {webhookInfo?.result && (
              <div className="bg-[#0F1221] p-4 rounded-lg space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-400">Current URL:</span>
                  <span className="text-sm text-white">
                    {webhookInfo.result.url || 'Not configured'}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-400">Pending Updates:</span>
                  <Badge variant="secondary">{webhookInfo.result.pending_update_count}</Badge>
                </div>
                {webhookInfo.result.last_error_message && (
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-400">Last Error:</span>
                    <span className="text-sm text-red-400">
                      {webhookInfo.result.last_error_message}
                    </span>
                  </div>
                )}
              </div>
            )}

            <div className="flex gap-4">
              <Button
                onClick={setupWebhook}
                disabled={loading}
                className="bg-[#6C5CE7] hover:bg-[#5B4BC6] text-white"
              >
                {loading ? 'Setting up...' : 'Set Webhook'}
              </Button>
              <Button
                onClick={deleteWebhook}
                disabled={loading}
                variant="outline"
                className="border-gray-700 text-white hover:bg-[#1A1F35]"
              >
                Delete Webhook
              </Button>
              <Button
                onClick={fetchWebhookInfo}
                variant="outline"
                className="border-gray-700 text-white hover:bg-[#1A1F35]"
              >
                Refresh
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* API Endpoints */}
        <Card className="bg-[#1A1F35] border-gray-800 mb-8">
          <CardHeader>
            <CardTitle className="text-white">API Endpoints</CardTitle>
            <CardDescription className="text-gray-400">
              Available REST API endpoints
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <EndpointItem method="POST" path="/api/auth/telegram" description="Authenticate user" />
              <EndpointItem method="GET" path="/api/users/me" description="Get user profile" />
              <EndpointItem method="POST" path="/api/videos/create" description="Create video" />
              <EndpointItem method="GET" path="/api/videos/status" description="Get video status" />
              <EndpointItem method="GET" path="/api/videos/history" description="Get video history" />
              <EndpointItem method="POST" path="/api/webhook/telegram" description="Telegram webhook" />
              <EndpointItem method="POST" path="/api/admin/webhook" description="Set webhook" />
              <EndpointItem method="GET" path="/api/admin/webhook" description="Get webhook info" />
            </div>
          </CardContent>
        </Card>

        {/* Database Schema */}
        <Card className="bg-[#1A1F35] border-gray-800">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <Database className="h-5 w-5 text-[#6C5CE7]" />
              Database Schema
            </CardTitle>
            <CardDescription className="text-gray-400">
              PostgreSQL tables and structure
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <TableItem name="users" description="User accounts and subscriptions" />
              <TableItem name="videos" description="Video generation records" />
              <TableItem name="processing_queue" description="Video processing queue" />
              <TableItem name="usage_analytics" description="User activity tracking" />
              <TableItem name="api_keys" description="Enterprise API keys" />
              <TableItem name="subscriptions" description="Subscription management" />
              <TableItem name="contact_messages" description="Contact form submissions" />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function EndpointItem({ method, path, description }: { method: string; path: string; description: string }) {
  const methodColors: Record<string, string> = {
    GET: 'bg-green-500/20 text-green-400',
    POST: 'bg-blue-500/20 text-blue-400',
    PUT: 'bg-yellow-500/20 text-yellow-400',
    DELETE: 'bg-red-500/20 text-red-400',
  };

  return (
    <div className="flex items-center gap-4 p-3 bg-[#0F1221] rounded-lg">
      <Badge className={`${methodColors[method]} font-mono text-xs`}>{method}</Badge>
      <code className="text-sm text-[#00E5FF] flex-1">{path}</code>
      <span className="text-sm text-gray-400">{description}</span>
    </div>
  );
}

function TableItem({ name, description }: { name: string; description: string }) {
  return (
    <div className="p-4 bg-[#0F1221] rounded-lg">
      <div className="flex items-center gap-2 mb-1">
        <Database className="h-4 w-4 text-[#6C5CE7]" />
        <code className="text-sm font-mono text-white">{name}</code>
      </div>
      <p className="text-xs text-gray-400">{description}</p>
    </div>
  );
}
