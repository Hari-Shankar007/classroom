"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { GraduationCap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const accounts = [
  "admin@educhess.test / Admin@1234",
  "coach@educhess.test / Coach@1234",
  "student@educhess.test / Student@1234",
  "parent@educhess.test / Parent@1234"
];

export default function LoginPage() {
  const [error, setError] = useState("");

  async function onSubmit(formData: FormData) {
    setError("");
    const result = await signIn("credentials", {
      email: formData.get("email"),
      password: formData.get("password"),
      redirect: false,
      callbackUrl: "/admin"
    });
    if (result?.error) setError("Invalid email or password");
    if (result?.url) window.location.href = result.url;
  }

  return (
    <main className="grid min-h-screen place-items-center bg-background px-4">
      <div className="w-full max-w-md">
        <div className="mb-8 flex items-center justify-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-md bg-primary text-primary-foreground">
            <GraduationCap className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-2xl font-semibold">EduChess Classroom</h1>
            <p className="text-sm text-muted-foreground">Secure academy login</p>
          </div>
        </div>
        <Card>
          <CardHeader>
            <CardTitle>Welcome back</CardTitle>
            <CardDescription>Use your academy account to continue.</CardDescription>
          </CardHeader>
          <CardContent>
            <form action={onSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" name="email" type="email" defaultValue="admin@educhess.test" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input id="password" name="password" type="password" defaultValue="Admin@1234" required />
              </div>
              {error ? <p className="text-sm text-destructive">{error}</p> : null}
              <Button className="w-full" type="submit">
                Sign in
              </Button>
            </form>
            <div className="mt-6 rounded-md bg-muted p-3 text-xs text-muted-foreground">
              {accounts.map((account) => (
                <div key={account}>{account}</div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
