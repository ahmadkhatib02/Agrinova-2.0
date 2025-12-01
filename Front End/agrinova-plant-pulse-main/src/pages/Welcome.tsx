import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { Leaf, User, Lock } from "lucide-react";
import { createUser, loginUser } from "@/lib/userAPI";

const Welcome = () => {
  const navigate = useNavigate();
  const [isSignUp, setIsSignUp] = useState(false);

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const email = formData.email.trim();
      const password = formData.password;

      // Common validation (login + signup)
      if (!email || !password) {
        setError("Please fill in all required fields.");
        return;
      }

      if (isSignUp) {
        // Extra validation for sign up
        if (!formData.firstName.trim() || !formData.lastName.trim()) {
          setError("Please enter your first and last name.");
          return;
        }

        if (password.length < 8) {
          setError("Password must be at least 8 characters long.");
          return;
        }

        if (password !== formData.confirmPassword) {
          setError("Passwords do not match.");
          return;
        }

        // SIGN UP → create a new user
        const res = await createUser({
          firstName: formData.firstName.trim(),
          lastName: formData.lastName.trim(),
          email,
          password,
        });

        if (res.status !== "success") {
          setError(res.message || "Sign up failed.");
          return;
        }

        const userId = res.data._id;
        localStorage.setItem("userId", userId);
        navigate("/plants");
      } else {
        // LOGIN → email + password
        const res = await loginUser(email, password);

        if (res.status !== "success") {
          setError(res.message || "Invalid email or password.");
          return;
        }

        const userId = res.id; // backend: { status, message, id }
        localStorage.setItem("userId", userId);
        navigate("/plants");
      }
    } catch (err) {
      console.error(err);
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-secondary/30 via-primary/20 to-accent/30 dark:from-background dark:via-primary/10 dark:to-accent/20 flex items-center justify-center p-4">
      <div className="w-full max-w-md space-y-8">
        {/* Logo and Title */}
        <div className="text-center space-y-4">
          <div className="flex items-center justify-center space-x-2">
            <div className="w-8 h-8 text-primary">
              <Leaf className="w-full h-full" />
            </div>
            <h1 className="text-4xl font-bold text-foreground">Agrinova</h1>
          </div>
          <p className="text-muted-foreground text-lg">
            Nourish and grow your garden from your smartphone
          </p>
        </div>

        {/* Auth Form */}
        <Card className="glass-card p-8 space-y-6">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* First & Last Name – only for SIGN UP */}
            {isSignUp && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label
                    htmlFor="firstName"
                    className="text-muted-foreground text-sm"
                  >
                    First Name
                  </Label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                    <Input
                      id="firstName"
                      placeholder="Sarah"
                      value={formData.firstName}
                      onChange={(e) =>
                        handleInputChange("firstName", e.target.value)
                      }
                      className="pl-10 bg-background/80 border-primary/20 focus:border-primary"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label
                    htmlFor="lastName"
                    className="text-muted-foreground text-sm"
                  >
                    Last Name
                  </Label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                    <Input
                      id="lastName"
                      placeholder="Jones"
                      value={formData.lastName}
                      onChange={(e) =>
                        handleInputChange("lastName", e.target.value)
                      }
                      className="pl-10 bg-background/80 border-primary/20 focus:border-primary"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Email – used for BOTH login & signup */}
            <div className="space-y-2">
              <Label htmlFor="email" className="text-muted-foreground text-sm">
                Email
              </Label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                <Input
                  id="email"
                  type="email"
                  placeholder="sarah@example.com"
                  value={formData.email}
                  onChange={(e) => handleInputChange("email", e.target.value)}
                  className="pl-10 bg-background/80 border-primary/20 focus:border-primary"
                />
              </div>
            </div>

            {/* Password */}
            <div className="space-y-2">
              <Label
                htmlFor="password"
                className="text-muted-foreground text-sm"
              >
                Password
              </Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  value={formData.password}
                  onChange={(e) =>
                    handleInputChange("password", e.target.value)
                  }
                  className="pl-10 bg-background/80 border-primary/20 focus:border-primary"
                />
              </div>
            </div>

            {/* Confirm Password – only for SIGN UP */}
            {isSignUp && (
              <div className="space-y-2">
                <Label
                  htmlFor="confirmPassword"
                  className="text-muted-foreground text-sm"
                >
                  Confirm Password
                </Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                  <Input
                    id="confirmPassword"
                    type="password"
                    placeholder="••••••••"
                    value={formData.confirmPassword}
                    onChange={(e) =>
                      handleInputChange("confirmPassword", e.target.value)
                    }
                    className="pl-10 bg-background/80 border-primary/20 focus:border-primary"
                  />
                </div>
              </div>
            )}

            {/* Error message */}
            {error && (
              <p className="text-sm text-destructive text-center">{error}</p>
            )}

            {/* Submit button */}
            <Button
              type="submit"
              className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
            >
              <User className="w-4 h-4 mr-2" />
              {loading ? "Please wait..." : isSignUp ? "Sign up" : "Log in"}
            </Button>
          </form>

          {/* Toggle Auth Mode */}
          <div className="text-center space-y-2">
            <p className="text-muted-foreground">
              {isSignUp
                ? "Already have an account?"
                : "Don't have an account?"}
            </p>
            <Button
              variant="outline"
              onClick={() => setIsSignUp(!isSignUp)}
              className="border-primary/20 hover:bg-primary/10"
            >
              <User className="w-4 h-4 mr-2" />
              {isSignUp ? "Log in" : "Sign up"}
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Welcome;
