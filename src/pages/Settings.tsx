// src/pages/Settings.jsx
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";

export default function Settings() {
  return (
    <div className="p-6 space-y-6">
      {/* Page Heading */}
      <h1 className="text-2xl font-bold">Settings</h1>
      <p className="text-gray-600">Manage your account & preferences</p>

      {/* Profile Settings */}
      <Card className="shadow-md rounded-2xl">
        <CardHeader>
          <CardTitle>Profile</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label className="text-sm text-gray-600">Username</label>
            <Input placeholder="Enter your username" defaultValue="User123" />
          </div>
          <div>
            <label className="text-sm text-gray-600">Email</label>
            <Input type="email" placeholder="Enter your email" defaultValue="user@email.com" />
          </div>
        </CardContent>
      </Card>

      {/* Preferences */}
      <Card className="shadow-md rounded-2xl">
        <CardHeader>
          <CardTitle>Preferences</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex justify-between items-center">
            <span>Dark Mode</span>
            <Switch />
          </div>
          <div className="flex justify-between items-center">
            <span>Enable Notifications</span>
            <Switch defaultChecked />
          </div>
        </CardContent>
      </Card>

      {/* Privacy & Security */}
      <Card className="shadow-md rounded-2xl">
        <CardHeader>
          <CardTitle>Privacy & Security</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex justify-between items-center">
            <span>Share anonymous usage data</span>
            <Switch defaultChecked />
          </div>
          <div className="flex justify-between items-center">
            <span>Two-Factor Authentication</span>
            <Switch />
          </div>
        </CardContent>
      </Card>

      {/* Save Button */}
      <div className="flex justify-end">
        <Button className="px-6">Save Changes</Button>
      </div>
    </div>
  );
}
