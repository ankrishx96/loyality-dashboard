"use client";

import { OTPBasedLogin } from "@/components/login";
// import { LoginForm } from "@/components/login";
// import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { TENANT_CONFIG } from "@/config";
import dayjs from "dayjs";

export default function LoginPage() {
  return (
    <div className="grid min-h-svh lg:grid-cols-2">
      {/* Left Side - Image Banner */}
      <div className="bg-muted relative hidden lg:block overflow-hidden group">
        {/* Image */}
        <img
          src={TENANT_CONFIG.branding.banner}
          alt="Banner"
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />

        {/* Dark Overlay for better text visibility */}
        <div className="absolute inset-0 bg-linear-to-br from-black/60 via-black/50 to-black/60 z-10 pointer-events-none" />
        <div className="absolute inset-0 bg-linear-to-t from-black/70 via-transparent to-transparent z-10 pointer-events-none" />

        {/* Overlay Content */}
        <div className="absolute inset-0 z-20 flex flex-col items-center justify-center p-12 text-white">
          <div className="max-w-lg space-y-6 text-center">
            {/* Badge with enhanced background */}
            <div className="inline-block bg-white/20 backdrop-blur-lg rounded-2xl px-6 py-3 border border-white/30 shadow-2xl">
              <p className="text-sm font-semibold text-white drop-shadow-lg">
                Enterprise Dashboard
              </p>
            </div>

            {/* Main heading with stronger shadow */}
            <h2 className="text-4xl md:text-5xl font-bold leading-tight text-white drop-shadow-[0_4px_12px_rgba(0,0,0,0.8)]">
              Your Business Intelligence Hub
            </h2>

            {/* Description with shadow */}
            <p className="text-lg text-white leading-relaxed drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]">
              Access real-time insights, analytics, and data-driven decisions
              all in one place
            </p>
          </div>
        </div>
      </div>

      {/* Right Side - Login Form */}
      <div className="flex flex-col gap-4 p-6 md:p-10 relative overflow-hidden">
        {/* Logo Header */}
        <div className="flex justify-center gap-2 relative z-10">
          <a href="#" className="flex items-center gap-3 font-semibold text-lg">
            <div className="relative">
              <div className="absolute inset-0" />
              <img
                src={TENANT_CONFIG.branding.logoUrl}
                alt={TENANT_CONFIG.name}
                className="h-8 relative z-10"
              />
            </div>
            <span className="bg-linear-to-r from-foreground to-foreground/80 bg-clip-text text-transparent">
              {TENANT_CONFIG.name}
            </span>
          </a>
        </div>

        {/* Login Form Container - OTP only; tabs and FA Identity commented out */}
        <div className="flex flex-1 items-center justify-center relative z-10">
          <div className="w-full max-w-md">
            <OTPBasedLogin />
            {/* Tabs and FA Identity flow commented out - uncomment to restore
            <Tabs defaultValue="fa" className="w-full">
              <TabsList className="grid w-full grid-cols-2 mb-4">
                <TabsTrigger value="fa">FA Identity</TabsTrigger>
                <TabsTrigger value="otp">OTP</TabsTrigger>
              </TabsList>
              <TabsContent value="fa">
                <LoginForm />
              </TabsContent>
              <TabsContent value="otp">
                <OTPBasedLogin />
              </TabsContent>
            </Tabs>
            */}
          </div>
        </div>

        {/* Footer */}
        <div className="text-center text-xs text-muted-foreground relative z-10">
          <p>
            © {dayjs().year()} {TENANT_CONFIG.name}. All rights reserved.
          </p>
        </div>
      </div>
    </div>
  );
}
