import { useState } from 'react';
import { useCart } from '../context/CartContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { UserCircle, Edit, Save } from 'lucide-react';

export default function ProfilePage() {
  const { currentUser, updateUserProfile } = useCart();
  const [isEditing, setIsEditing] = useState(false);
  const { toast } = useToast();

  const [formData, setFormData] = useState({
    name: currentUser?.name || '',
    email: currentUser?.email || '',
    contactNumber: currentUser?.contactNumber || '',
    countryCode: currentUser?.countryCode || '+91',
    role: currentUser?.role || 'student',
  });

  const handleSave = () => {
    updateUserProfile({
      name: formData.name,
      email: formData.email,
      contactNumber: formData.contactNumber,
      countryCode: formData.countryCode,
      role: formData.role,
    });
    
    setIsEditing(false);
    toast({
      title: "Profile Updated",
      description: "Your profile has been updated successfully.",
    });
  };

  if (!currentUser) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-muted-foreground">Please login to view your profile.</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold text-foreground flex items-center gap-3" data-testid="profile-title">
            <UserCircle className="h-8 w-8 text-primary" />
            My Profile
          </h1>
          {!isEditing && (
            <Button onClick={() => setIsEditing(true)} data-testid="edit-profile-button">
              <Edit className="h-4 w-4 mr-2" />
              Edit Profile
            </Button>
          )}
        </div>

        <Card data-testid="profile-card">
          <CardHeader>
            <CardTitle>Personal Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <Label htmlFor="name">Full Name</Label>
                {isEditing ? (
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    data-testid="input-name"
                  />
                ) : (
                  <p className="text-lg font-medium mt-1" data-testid="text-name">{formData.name}</p>
                )}
              </div>

              <div>
                <Label htmlFor="email">Email</Label>
                {isEditing ? (
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    data-testid="input-email"
                  />
                ) : (
                  <p className="text-lg font-medium mt-1" data-testid="text-email">{formData.email}</p>
                )}
              </div>

              <div>
                <Label htmlFor="contactNumber">Contact Number</Label>
                {isEditing ? (
                  <div className="flex gap-2">
                    <Select value={formData.countryCode} onValueChange={(value) => setFormData({ ...formData, countryCode: value })}>
                      <SelectTrigger className="w-24" data-testid="select-country-code">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="+91">+91</SelectItem>
                        <SelectItem value="+1">+1</SelectItem>
                        <SelectItem value="+44">+44</SelectItem>
                      </SelectContent>
                    </Select>
                    <Input
                      id="contactNumber"
                      value={formData.contactNumber}
                      onChange={(e) => setFormData({ ...formData, contactNumber: e.target.value })}
                      data-testid="input-contact"
                    />
                  </div>
                ) : (
                  <p className="text-lg font-medium mt-1" data-testid="text-contact">
                    {formData.countryCode} {formData.contactNumber || 'Not provided'}
                  </p>
                )}
              </div>

              <div>
                <Label htmlFor="role">Role</Label>
                {isEditing ? (
                  <Select value={formData.role} onValueChange={(value) => setFormData({ ...formData, role: value })}>
                    <SelectTrigger data-testid="select-role">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="student">Student</SelectItem>
                      <SelectItem value="professional">Working Professional</SelectItem>
                    </SelectContent>
                  </Select>
                ) : (
                  <p className="text-lg font-medium mt-1 capitalize" data-testid="text-role">
                    {formData.role === 'professional' ? 'Working Professional' : 'Student'}
                  </p>
                )}
              </div>
            </div>

            {isEditing && (
              <div className="flex gap-3 pt-4">
                <Button onClick={handleSave} data-testid="save-changes-button">
                  <Save className="h-4 w-4 mr-2" />
                  Save Changes
                </Button>
                <Button variant="outline" onClick={() => setIsEditing(false)} data-testid="cancel-button">
                  Cancel
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
