import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-semibold">Settings</h2>
      <Card>
        <CardHeader>
          <CardTitle>Academy profile</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <Label>Academy name</Label>
            <Input defaultValue="EduChess Academy" />
          </div>
          <div className="space-y-2">
            <Label>Default timezone</Label>
            <Input defaultValue="Asia/Kolkata" />
          </div>
          <div className="space-y-2">
            <Label>Storage driver</Label>
            <Input defaultValue="local" />
          </div>
          <div className="space-y-2">
            <Label>Socket.IO URL</Label>
            <Input defaultValue="http://localhost:3001" />
          </div>
          <Button className="md:col-span-2">Save settings</Button>
        </CardContent>
      </Card>
    </div>
  );
}
