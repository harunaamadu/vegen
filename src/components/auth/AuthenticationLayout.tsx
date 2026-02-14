"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Mail, Lock, User, Eye, EyeOff } from "lucide-react";
import { useState } from "react";
import Image from "next/image";

const AuthenticationLayout = () => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <form className="w-full max-w-md mx-auto">
      <Tabs defaultValue="sign-in" className="w-full">
        <TabsList variant="line" className="grid grid-cols-2 mb-6">
          <TabsTrigger value="sign-in">Sign In</TabsTrigger>
          <TabsTrigger value="sign-up">Sign Up</TabsTrigger>
        </TabsList>

        {/* ================= SIGN IN ================= */}
        <TabsContent value="sign-in">
          <Card className="shadow-xl border-muted/40">
            <CardHeader className="space-y-1">
              <CardTitle className="text-2xl">Welcome back</CardTitle>
              <CardDescription>
                Enter your details to access your account
              </CardDescription>
            </CardHeader>

            <CardContent className="space-y-4">
              {/* Email */}
              <div className="relative">
                <Mail className="absolute left-3 top-3.5 h-4 w-4 text-muted-foreground" />
                <Input
                  type="email"
                  placeholder="Email"
                  className="h-12 pl-10"
                />
              </div>

              {/* Password */}
              <div className="relative">
                <Lock className="absolute left-3 top-3.5 h-4 w-4 text-muted-foreground" />

                <Input
                  type={showPassword ? "text" : "password"}
                  placeholder="Password"
                  className="h-12 pl-10 pr-10"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-3 text-muted-foreground"
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>

              {/* Remember + Forgot */}
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <Checkbox id="remember" />
                  <Label htmlFor="remember">Remember me</Label>
                </div>

                <button
                  type="button"
                  className="text-primary hover:underline"
                >
                  Forgot password?
                </button>
              </div>

              {/* Submit */}
              <Button className="w-full h-12 text-base">Sign In</Button>

              {/* Divider */}
              <div className="relative text-center text-xs">
                <span className="bg-background px-2 relative z-10 text-muted-foreground">
                  OR CONTINUE WITH
                </span>
                <div className="absolute inset-0 flex items-center">
                  <span className="w-full border-t" />
                </div>
              </div>

              {/* Social */}
              <div className="grid grid-cols-2 gap-3">
                <Button variant="outline" className="h-11">
                  <Image src="/icons/Google.svg" alt="Google icon" width={18} height={18} /> Google
                </Button>
                <Button variant="outline" className="h-11">
                  <Image src="/icons/Github.svg" alt="Google icon" width={18} height={18} /> GitHub
                </Button>
              </div>
            </CardContent>

            <CardFooter className="text-sm text-center justify-center text-muted-foreground">
              Don’t have an account? Switch to Sign Up
            </CardFooter>
          </Card>
        </TabsContent>

        {/* ================= SIGN UP ================= */}
        <TabsContent value="sign-up">
          <Card className="shadow-xl border-muted/40">
            <CardHeader className="space-y-1">
              <CardTitle className="text-2xl">Create account</CardTitle>
              <CardDescription>
                Start shopping in seconds
              </CardDescription>
            </CardHeader>

            <CardContent className="space-y-4">
              {/* Name */}
              <div className="relative">
                <User className="absolute left-3 top-3.5 h-4 w-4 text-muted-foreground" />
                <Input
                  type="text"
                  placeholder="Full name"
                  className="h-12 pl-10"
                />
              </div>

              {/* Email */}
              <div className="relative">
                <Mail className="absolute left-3 top-3.5 h-4 w-4 text-muted-foreground" />
                <Input
                  type="email"
                  placeholder="Email"
                  className="h-12 pl-10"
                />
              </div>

              {/* Password */}
              <div className="relative">
                <Lock className="absolute left-3 top-3.5 h-4 w-4 text-muted-foreground" />

                <Input
                  type={showPassword ? "text" : "password"}
                  placeholder="Password"
                  className="h-12 pl-10 pr-10"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-3 text-muted-foreground"
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>

              {/* Terms */}
              <div className="flex items-start gap-2 text-sm">
                <Checkbox id="terms" className="mt-1" />
                <Label htmlFor="terms" className="leading-relaxed">
                  I agree to the Terms & Conditions
                </Label>
              </div>

              {/* Submit */}
              <Button className="w-full h-12 text-base">
                Create Account
              </Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </form>
  );
};

export default AuthenticationLayout;
