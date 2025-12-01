import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import {getUser, updateUser} from "@/lib/userAPI";


import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { User, Moon, Sun, LogOut, Edit3, Camera, Upload } from "lucide-react";

const Account = () => {
  const navigate = useNavigate();
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [userInfo, setUserInfo] = useState({
    name: "",
    email: "",
    profilePicture: "", 
  });
  const [isPhotoDialogOpen, setIsPhotoDialogOpen] = useState(false);
  const [userId, setUserId]= useState<string | null>(null);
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
        return;
      }
      const u = res.data;

      const fullName = [u.firstName, u.lastName].filter(Boolean).join(" ");

      setUserInfo((prev) => ({
        ...prev,
        name: fullName,
        email: u.email,
      }));

      const savedTheme = localStorage.getItem("theme");
      if (savedTheme) {
        setIsDarkMode(savedTheme === "dark");
      } else if (typeof u.isDarkMode === "boolean") {
        // fallback: backend
        setIsDarkMode(u.isDarkMode);
      }
    } catch (err) {
      console.error("Error loading user:", err);
    }
  })();
}, [navigate]);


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
    }
  } catch (err) {
    console.error("Error saving theme preference:", err);
  }
};



  const handleSave = async() => {
    if(!userId) return;
    try{
      const trimmedName = userInfo.name.trim();
      const[firstName, ...rest]=trimmedName.split(" ");
      const lastName = rest.join(" ");

      const res = await updateUser(userId, {
        firstName:firstName||"",
        lastName,
        email:userInfo.email,
        isDarkMode,
      });

    const u = res.data;
      const fullName = [u.firstName, u.lastName].filter(Boolean).join(" ");

      setUserInfo((prev) => ({
        ...prev,
        name: fullName,
        email: u.email,
      }));

      setIsEditing(false);
    } catch (err) {
      console.error("Error updating user:", err);
    }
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
              <div className="relative">
                {userInfo.profilePicture ? (
                  <img
                    src={userInfo.profilePicture}
                    alt={userInfo.name}
                    className="w-10 h-10 rounded-full object-cover border-2 border-primary/20"
                  />
                ) : (
                  <div className="w-10 h-10 rounded-full gradient-primary flex items-center justify-center">
                    <User className="h-5 w-5 text-primary-foreground" />
                  </div>
                )}
              </div>
              Profile
            </CardTitle>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => isEditing ? handleSave() : setIsEditing(true)}
              className="text-primary hover:bg-primary/10"
            >
              <Edit3 className="h-4 w-4 mr-2" />
              {isEditing ? "Save" : "Edit"}
            </Button>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Profile Picture Section */}
            <div className="flex flex-col items-center space-y-4">
              <div className="relative">
                {userInfo.profilePicture ? (
                  <img
                    src={userInfo.profilePicture}
                    alt={userInfo.name}
                    className="w-24 h-24 rounded-full object-cover border-4 border-primary/20 shadow-lg"
                  />
                ) : (
                  <div className="w-24 h-24 rounded-full gradient-primary flex items-center justify-center shadow-lg">
                    <User className="h-12 w-12 text-primary-foreground" />
                  </div>
                )}
              </div>
              
              <Dialog open={isPhotoDialogOpen} onOpenChange={setIsPhotoDialogOpen}>
                <DialogTrigger asChild>
                  <Button
                    variant="outline"
                    size="sm"
                    className="glass-card border-glass-border hover:bg-accent/10"
                  >
                    <Camera className="h-4 w-4 mr-2" />
                    {userInfo.profilePicture ? "Change Photo" : "Add Photo"}
                  </Button>
                </DialogTrigger>
                <DialogContent className="glass-card border-0 max-w-sm">
                  <DialogHeader>
                    <DialogTitle className="text-xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                      Update Profile Photo
                    </DialogTitle>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div className="glass-card border-glass-border border-dashed rounded-xl p-6">
                      <div className="text-center">
                        <div className="w-16 h-16 rounded-full gradient-secondary flex items-center justify-center mx-auto mb-4">
                          <Camera className="h-8 w-8 text-accent-foreground" />
                        </div>
                        <p className="text-sm text-muted-foreground mb-4">
                          Choose how to update your profile picture
                        </p>
                        <div className="grid gap-3">
                          <Button
                            variant="outline"
                            className="glass-card border-glass-border hover:bg-accent/10 w-full"
                            onClick={() => {
                              // Simulate camera capture
                              setUserInfo({ 
                                ...userInfo, 
                                profilePicture: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=400&h=400&fit=crop&crop=face" 
                              });
                              setIsPhotoDialogOpen(false);
                            }}
                          >
                            <Camera className="h-4 w-4 mr-2" />
                            Take Photo
                          </Button>
                          <Button
                            variant="outline"
                            className="glass-card border-glass-border hover:bg-accent/10 w-full"
                            onClick={() => {
                              // Simulate gallery selection
                              setUserInfo({ 
                                ...userInfo, 
                                profilePicture: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face" 
                              });
                              setIsPhotoDialogOpen(false);
                            }}
                          >
                            <Upload className="h-4 w-4 mr-2" />
                            Choose from Gallery
                          </Button>
                          {userInfo.profilePicture && (
                            <Button
                              variant="outline"
                              className="text-destructive border-destructive/20 hover:bg-destructive/10 w-full"
                              onClick={() => {
                                setUserInfo({ ...userInfo, profilePicture: "" });
                                setIsPhotoDialogOpen(false);
                              }}
                            >
                              Remove Photo
                            </Button>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
            </div>

            {/* Name and Email Fields */}
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Name</Label>
                <Input
                  id="name"
                  value={userInfo.name}
                  onChange={(e) => setUserInfo({ ...userInfo, name: e.target.value })}
                  disabled={!isEditing}
                  className="glass-card border-glass-border"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  value={userInfo.email}
                  onChange={(e) => setUserInfo({ ...userInfo, email: e.target.value })}
                  disabled={!isEditing}
                  className="glass-card border-glass-border"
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