"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/use-auth";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { useToast } from "@/hooks/use-toast";
import { Logo } from "../icons/logo";
import Link from "next/link";

export function LoginForm() {
  const { login } = useAuth();
  const router = useRouter();
  const { toast } = useToast();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(true);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    const ok = login(email);
    setTimeout(() => {
      setIsLoading(false);
      if (ok) {
        toast({ title: "Signed in", description: `Welcome back!` });
        router.push("/dashboard");
      } else {
        toast({ variant: "destructive", title: "Sign in failed", description: "User not found" });
      }
    }, 600);
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center p-6">
      <div className="w-full max-w-md">
        {/* form card centered */}
        <Card className="p-6 flex flex-col justify-center shadow-md">
          <div className="flex items-center gap-4 mb-6">
            <Logo className="h-12 w-12" />
            <div>
              <h2 className="text-2xl font-headline font-semibold">Welcome back</h2>
              <p className="text-sm text-muted-foreground">Please Enter your Account details</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Johndoe@gmail.com" required className="mt-2" />
            </div>

            <div>
              <Label htmlFor="password">Password</Label>
              <Input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" required className="mt-2" />
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Checkbox id="remember" checked={remember} onCheckedChange={(v) => setRemember(!!v)} />
                <Label htmlFor="remember" className="text-sm">Keep me logged in</Label>
              </div>
              <Link href="/auth/forgot" className="text-sm text-primary underline">Forgot Password</Link>
            </div>

            <Button type="submit" className="w-full py-3 text-lg" disabled={isLoading}>{isLoading ? 'Signing in...' : 'Sign in'}</Button>

            {/* minimal login: no social buttons or signup link */}
          </form>
        </Card>
      </div>
    </div>
  );
}
