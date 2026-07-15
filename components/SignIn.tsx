"use client";

import React, { useState } from "react";
import Image from "next/image";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Chromium, Facebook } from "lucide-react";

export default function AuthPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  // Sign In State
  const [signInEmail, setSignInEmail] = useState("");
  const [signInPassword, setSignInPassword] = useState("");

  // Sign Up State
  const [signUpName, setSignUpName] = useState("");
  const [signUpEmail, setSignUpEmail] = useState("");
  const [signUpPassword, setSignUpPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    const callback = await signIn("credentials", {
      email: signInEmail,
      password: signInPassword,
      redirect: false,
    });

    if (callback?.error) {
      alert("Invalid credentials");
    } else if (callback?.ok) {
      router.push("/");
      router.refresh();
    }
  };

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (signUpPassword !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }
    setIsLoading(true);

    try {
      const res = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: signUpName,
          email: signUpEmail,
          password: signUpPassword,
        }),
      });

      if (res.ok) {
        // Automatically sign in after registration
        await signIn("credentials", {
          email: signUpEmail,
          password: signUpPassword,
          redirect: false,
        });
        router.push("/");
        router.refresh();
      } else {
        const data = await res.json();
        alert(data.message || "Registration failed");
      }
    } catch (error) {
      console.error(error);
      alert("Something went wrong");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100 p-4">
      <Card className="w-full max-w-4xl overflow-hidden border-none shadow-2xl p-0">
        <CardContent className="grid p-0 md:grid-cols-2">
          {/* Left Side: Image Banner */}
          <div className="relative hidden md:block">
            <Image
              src="/images/aquarium-bg.png" // Replace with your actual sea turtle image path
              alt="Aquarium Background"
              fill
              className="object-cover h-full w-full"
            />
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white ">
              <div className="bg-gray-900/40 p-8 backdrop-blur-[2px] rounded-lg shadow-lg">
                <div className=" flex justify-center">
                  <div className="mb-6 rounded-lg flex justify-center bg-white p-4 shadow-lg">
                    <img
                      src="/images/logo.png"
                      alt="FishMe Logo"
                      className="h-12 w-12"
                    />
                  </div>
                </div>
                <h2 className="mb-4 text-3xl font-bold leading-tight">
  Discover Premium <br /> Signage Solutions
</h2>
<p className="max-w-xs text-sm leading-relaxed opacity-90">
  Elevate your brand with premium LED signs, illuminated channel letters,
  custom business signage, and branding banners designed to make your business
  stand out day and night.
</p>
              </div>
            </div>
          </div>

          {/* Right Side: Forms */}
          <div className="bg-white p-8 md:p-12">
            <Tabs defaultValue="signin" className="w-full">
              <TabsList className="grid w-fit grid-cols-2 bg-transparent p-0 mb-8">
                <TabsTrigger
                  value="signin"
                  className="rounded-none shadow-transparent border-b-2 border-transparent px-4 pb-2 text-lg font-semibold data-[state=active]:border-b-blue-500 data-[state=active]:text-black data-[state=active]:shadow-none"
                >
                  SIGN IN
                </TabsTrigger>
                <TabsTrigger
                  value="signup"
                  className="rounded-none shadow-transparent border-b-2 border-transparent px-4 pb-2 text-lg font-semibold data-[state=active]:border-b-blue-500 data-[state=active]:text-black data-[state=active]:shadow-none"
                >
                  SIGN UP
                </TabsTrigger>
              </TabsList>

              {/* Sign In Form */}
              <TabsContent value="signin">
                <form onSubmit={handleSignIn} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="signin-email">
                      Email <span className="text-blue-500">*</span>
                    </Label>
                    <Input
                      id="signin-email"
                      type="email"
                      placeholder="Enter email"
                      className="bg-gray-50 border-none h-11"
                      value={signInEmail}
                      onChange={(e) => setSignInEmail(e.target.value)}
                      required
                      disabled={isLoading}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="signin-password">
                      Password <span className="text-blue-500">*</span>
                    </Label>
                    <Input
                      id="signin-password"
                      type="password"
                      placeholder="••••••••"
                      className="bg-gray-50 border-none h-11"
                      value={signInPassword}
                      onChange={(e) => setSignInPassword(e.target.value)}
                      required
                      disabled={isLoading}
                    />
                  </div>
                  <div className="flex items-center justify-between py-2">
                    <div className="flex items-center space-x-2">
                      <Checkbox id="remember" />
                      <label
                        htmlFor="remember"
                        className="text-sm text-gray-600"
                      >
                        Remember Me
                      </label>
                    </div>
                    {/* <a
                      href="#"
                      className="text-sm text-blue-500 hover:underline"
                    >
                      Forgot Password?
                    </a> */}
                  </div>
                  <Button
                    type="submit"
                    disabled={isLoading}
                    className="w-full bg-blue-500 hover:bg-blue-600 h-11 text-lg"
                  >
                    {isLoading ? "Signing In..." : "SIGN IN"}
                  </Button>
                </form>

                <div className="relative my-6 text-center text-sm after:absolute after:inset-0 after:top-1/2 after:z-0 after:flex after:items-center after:border-t after:border-gray-200">
                  <span className="relative z-10 bg-white px-2 text-gray-400">
                    or
                  </span>
                </div>

                {/* <div className="space-y-3">
                  <Button
                    variant="outline"
                    onClick={() => signIn("google", { callbackUrl: "/" })}
                    className="w-full h-11 gap-2 border-gray-200"
                  >
                    <Chromium className="h-4 w-4 text-red-500" /> Sign in with
                    Google
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => signIn("facebook", { callbackUrl: "/" })}
                    className="w-full h-11 gap-2 border-gray-200"
                  >
                    <Facebook className="h-4 w-4 text-blue-600 fill-current" />{" "}
                    Sign in with Facebook
                  </Button>
                </div> */}
              </TabsContent>

              {/* Sign Up Form */}
              <TabsContent value="signup">
                <form onSubmit={handleSignUp} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">
                      Full Name <span className="text-blue-500">*</span>
                    </Label>
                    <Input
                      id="name"
                      placeholder="John Doe"
                      className="bg-gray-50 border-none h-11"
                      value={signUpName}
                      onChange={(e) => setSignUpName(e.target.value)}
                      required
                      disabled={isLoading}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="signup-email">
                      Email <span className="text-blue-500">*</span>
                    </Label>
                    <Input
                      id="signup-email"
                      type="email"
                      placeholder="example@mail.com"
                      className="bg-gray-50 border-none h-11"
                      value={signUpEmail}
                      onChange={(e) => setSignUpEmail(e.target.value)}
                      required
                      disabled={isLoading}
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="new-password">
                        Password <span className="text-blue-500">*</span>
                      </Label>
                      <Input
                        id="new-password"
                        type="password"
                        className="bg-gray-50 border-none h-11"
                        value={signUpPassword}
                        onChange={(e) => setSignUpPassword(e.target.value)}
                        required
                        disabled={isLoading}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="confirm-password">
                        Confirm Password{" "}
                        <span className="text-blue-500">*</span>
                      </Label>
                      <Input
                        id="confirm-password"
                        type="password"
                        className="bg-gray-50 border-none h-11"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        required
                        disabled={isLoading}
                      />
                    </div>
                  </div>
                  <div className="flex items-start space-x-2 py-2">
                    <Checkbox id="terms" className="mt-1" required />
                    <label
                      htmlFor="terms"
                      className="text-xs text-gray-500 leading-tight"
                    >
                      By creating an account, you agree to the{" "}
                      <span className="text-blue-500">terms of service</span>{" "}
                      and <span className="text-blue-500">privacy policy</span>
                    </label>
                  </div>
                  <Button
                    type="submit"
                    disabled={isLoading}
                    className="w-full bg-blue-500 hover:bg-blue-600 h-11 text-lg"
                  >
                    {isLoading ? "Creating Account..." : "SIGN UP"}
                  </Button>
                </form>
              </TabsContent>
            </Tabs>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
