import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { useUser, useClerk } from "@clerk/react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { format } from "date-fns";

export function DashboardPage() {
  const { user, isLoaded } = useUser();
  const { signOut } = useClerk();

  if (!isLoaded) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!user) {
    return null; // Should be protected by App.tsx router
  }

  return (
    <div className="flex flex-col min-h-[100dvh] bg-gray-50">
      <Navbar />
      
      <main className="flex-grow container mx-auto px-4 py-32 md:py-40 max-w-4xl">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl md:text-4xl font-serif font-bold text-gray-900 mb-2">Welcome Back</h1>
            <p className="text-gray-600">Manage your profile and school connections here.</p>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="md:col-span-1">
            <Card className="border-0 shadow-sm">
              <CardContent className="pt-6 flex flex-col items-center text-center">
                <Avatar className="h-24 w-24 mb-4 border-2 border-white shadow-sm">
                  <AvatarImage src={user.imageUrl} />
                  <AvatarFallback className="bg-primary/10 text-primary text-xl">
                    {user.firstName?.charAt(0) || user.emailAddresses[0]?.emailAddress?.charAt(0) || "U"}
                  </AvatarFallback>
                </Avatar>
                <h2 className="text-xl font-bold text-gray-900">
                  {user.fullName || "User"}
                </h2>
                <p className="text-sm text-gray-500 mb-6 w-full truncate px-2">
                  {user.primaryEmailAddress?.emailAddress}
                </p>
                <div className="w-full border-t border-gray-100 pt-6 space-y-3">
                  <Button variant="outline" className="w-full justify-start" onClick={() => window.open(user.imageUrl, "_blank")}>
                    View Profile Photo
                  </Button>
                  <Button variant="ghost" className="w-full justify-start text-red-600 hover:text-red-700 hover:bg-red-50" onClick={() => signOut()}>
                    Sign Out
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="md:col-span-2 space-y-8">
            <Card className="border-0 shadow-sm">
              <CardHeader className="border-b border-gray-50 pb-4">
                <CardTitle className="text-lg">Account Details</CardTitle>
              </CardHeader>
              <CardContent className="pt-6 space-y-6">
                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <label className="text-sm font-medium text-gray-500 block mb-1">First Name</label>
                    <p className="text-gray-900 font-medium">{user.firstName || "Not provided"}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-500 block mb-1">Last Name</label>
                    <p className="text-gray-900 font-medium">{user.lastName || "Not provided"}</p>
                  </div>
                  <div className="sm:col-span-2">
                    <label className="text-sm font-medium text-gray-500 block mb-1">Email Address</label>
                    <p className="text-gray-900 font-medium">{user.primaryEmailAddress?.emailAddress}</p>
                  </div>
                  <div className="sm:col-span-2">
                    <label className="text-sm font-medium text-gray-500 block mb-1">Member Since</label>
                    <p className="text-gray-900 font-medium">
                      {format(new Date(user.createdAt!), "MMMM d, yyyy")}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-sm bg-primary text-white overflow-hidden relative">
              <div className="absolute right-0 top-0 w-32 h-32 bg-white/10 rounded-full blur-2xl -mr-10 -mt-10" />
              <CardContent className="p-8 relative z-10">
                <h3 className="text-2xl font-serif font-bold mb-2">School Portal Coming Soon</h3>
                <p className="text-primary-foreground/80 mb-6 max-w-md">
                  We are working on adding student tracking, grades, and parent-teacher communication tools to your dashboard.
                </p>
                <Link href="/">
                  <Button variant="secondary" className="bg-white text-primary hover:bg-gray-100">
                    Return to Homepage
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}