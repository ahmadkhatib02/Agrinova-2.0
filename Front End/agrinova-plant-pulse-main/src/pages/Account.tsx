import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { getUser, updateUser } from "@/lib/userAPI";
import { User, Moon, Sun, LogOut, Edit3, Save, X } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const Account = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [userInfo, setUserInfo] = useState({
    firstName: "",
    lastName: "",
    email: "",
  });
  const [originalUserInfo, setOriginalUserInfo] = useState({
    firstName: "",
    lastName: "",
    email: "",
  });
  const [userId, setUserId] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  useEffect(() => {
    const id = localStorage.getItem("userId");
    if (!id) {
      navigate("/");
      return;
    }

    setUserId(id);

    (async () => {
      try {
        const res = await getUser(id);
        if (res.status !== "success") {
          console.error("Failed to load user", res);
          toast({
            title: "Error",
            description: "Failed to load user information",
            variant: "destructive",
          });
          return;
        }
        const u = res.data;

        const userData = {
          firstName: u.firstName || "",
          lastName: u.lastName || "",
          email: u.email || "",
        };

        setUserInfo(userData);
        setOriginalUserInfo(userData);

        const savedTheme = localStorage.getItem("theme");
        if (savedTheme) {
          setIsDarkMode(savedTheme === "dark");
        } else if (typeof u.isDarkMode === "boolean") {
          setIsDarkMode(u.isDarkMode);
        }
      } catch (err) {
        console.error("Error loading user:", err);
        toast({
          title: "Error",
          description: "Failed to load user information",
          variant: "destructive",
        });
      }
    })();
  }, [navigate, toast]);


  const toggleTheme = async (value: boolean) => {
    setIsDarkMode(value);

    if (value) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }

    if (!userId) return;

    try {
      const res = await updateUser(userId, { isDarkMode: value });

      if (res.status !== "success") {
        console.error("Failed to save theme preference:", res);
        toast({
          title: "Error",
          description: "Failed to save theme preference",
          variant: "destructive",
        });
      }
    } catch (err) {
      console.error("Error saving theme preference:", err);
      toast({
        title: "Error",
        description: "Failed to save theme preference",
        variant: "destructive",
      });
    }
  };



  const handleSave = async () => {
    if (!userId) return;

    // Validation
    if (!userInfo.firstName.trim()) {
      toast({
        title: "Validation Error",
        description: "First name is required",
        variant: "destructive",
      });
      return;
    }

    if (!userInfo.email.trim()) {
      toast({
        title: "Validation Error",
        description: "Email is required",
        variant: "destructive",
      });
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(userInfo.email)) {
      toast({
        title: "Validation Error",
        description: "Please enter a valid email address",
        variant: "destructive",
      });
      return;
    }

    setLoading(true);
    try {
      const res = await updateUser(userId, {
        firstName: userInfo.firstName.trim(),
        lastName: userInfo.lastName.trim(),
        email: userInfo.email.trim(),
        isDarkMode,
      });

      if (res.status !== "success") {
        throw new Error(res.message || "Failed to update user");
      }

      const u = res.data;
      const updatedUserInfo = {
        firstName: u.firstName || "",
        lastName: u.lastName || "",
        email: u.email || "",
      };

      setUserInfo(updatedUserInfo);
      setOriginalUserInfo(updatedUserInfo);
      setIsEditing(false);

      toast({
        title: "Success",
        description: "Your profile has been updated successfully",
      });
    } catch (err: any) {
      console.error("Error updating user:", err);
      toast({
        title: "Error",
        description: err.message || "Failed to update profile. Please try again.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    setUserInfo(originalUserInfo);
    setIsEditing(false);
  };

  const hasChanges = () => {
    return (
      userInfo.firstName !== originalUserInfo.firstName ||
      userInfo.lastName !== originalUserInfo.lastName ||
      userInfo.email !== originalUserInfo.email
    );
  };
    const handleLogout = () => {
    localStorage.removeItem("userId");
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <header className="glass-card sticky top-0 z-40 px-6 py-4 mb-6">
        <h1 className="text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
          Account
        </h1>
        <p className="text-sm text-muted-foreground">Manage your profile and preferences</p>
      </header>

      <div className="px-6 space-y-6">
        {/* Profile Section */}
        <Card className="glass-card border-0">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full gradient-primary flex items-center justify-center">
                <User className="h-5 w-5 text-primary-foreground" />
              </div>
              Profile Information
            </CardTitle>
            {!isEditing ? (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsEditing(true)}
                className="text-primary hover:bg-primary/10"
              >
                <Edit3 className="h-4 w-4 mr-2" />
                Edit
              </Button>
            ) : (
              <div className="flex gap-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleCancel}
                  disabled={loading}
                  className="text-muted-foreground hover:bg-muted"
                >
                  <X className="h-4 w-4 mr-2" />
                  Cancel
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleSave}
                  disabled={loading || !hasChanges()}
                  className="text-primary hover:bg-primary/10"
                >
                  <Save className="h-4 w-4 mr-2" />
                  {loading ? "Saving..." : "Save"}
                </Button>
              </div>
            )}
          </CardHeader>
          <CardContent className="space-y-6">
            {/* User Info Fields */}
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="firstName">First Name</Label>
                <Input
                  id="firstName"
                  value={userInfo.firstName}
                  onChange={(e) =>
                    setUserInfo({ ...userInfo, firstName: e.target.value })
                  }
                  disabled={!isEditing}
                  className="glass-card border-glass-border"
                  placeholder="Enter your first name"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="lastName">Last Name</Label>
                <Input
                  id="lastName"
                  value={userInfo.lastName}
                  onChange={(e) =>
                    setUserInfo({ ...userInfo, lastName: e.target.value })
                  }
                  disabled={!isEditing}
                  className="glass-card border-glass-border"
                  placeholder="Enter your last name"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  value={userInfo.email}
                  onChange={(e) =>
                    setUserInfo({ ...userInfo, email: e.target.value })
                  }
                  disabled={!isEditing}
                  className="glass-card border-glass-border"
                  placeholder="Enter your email"
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Theme Section */}
        <Card className="glass-card border-0">
          <CardHeader>
            <CardTitle className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full gradient-secondary flex items-center justify-center">
                {isDarkMode ? (
                  <Moon className="h-5 w-5 text-accent-foreground" />
                ) : (
                  <Sun className="h-5 w-5 text-accent-foreground" />
                )}
              </div>
              Theme
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Dark Mode</p>
                <p className="text-sm text-muted-foreground">
                  Switch between light and dark themes
                </p>
              </div>
              <Switch
                 checked={isDarkMode}
                 onCheckedChange={toggleTheme}
                 className="data-[state=checked]:bg-primary"
                 />

            </div>
          </CardContent>
        </Card>

        {/* Logout Section */}
        <Card className="glass-card border-0">
          <CardContent className="pt-6">
            <Button 
              variant="outline" 
              className="w-full text-destructive border-destructive/20 hover:bg-destructive/10 hover:border-destructive/30"
              onClick={handleLogout}
            >
              <LogOut className="h-4 w-4 mr-2" />
              Log Out
            </Button>
          </CardContent>
        </Card>

        {/* App Info */}
        <div className="text-center text-sm text-muted-foreground pt-6">
          <p>Agrinova v1.0.0</p>
          <p className="text-xs">Futuristic plant monitoring</p>
        </div>
      </div>
    </div>
  );
};

export default Account;