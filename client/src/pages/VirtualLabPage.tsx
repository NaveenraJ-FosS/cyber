import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Play, Server, Shield, CheckCircle } from 'lucide-react';

export default function VirtualLabPage() {
  const handleStartLab = () => {
    // In a real implementation, this would launch the lab environment
    alert('Virtual lab environment would launch here');
  };

  const handleLaunchVM = () => {
    // In a real implementation, this would launch a virtual machine
    alert('Virtual machine would launch here');
  };

  const handleFirewallConfig = () => {
    // In a real implementation, this would open firewall configuration practice
    alert('Firewall configuration practice would start here');
  };

  return (
    <div>
      {/* Hero Section */}
      <div className="gradient-hero text-primary-foreground py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4" data-testid="hero-title">
            Virtual Networking Lab
          </h1>
          <p className="text-xl text-primary-foreground/90" data-testid="hero-subtitle">
            Hands-on practice environment for real-world scenarios
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Lab Actions */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          <Card className="hover:shadow-lg transition-shadow" data-testid="start-lab-card">
            <CardHeader>
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                <Play className="w-8 h-8 text-primary" />
              </div>
              <CardTitle>Start Lab Environment</CardTitle>
              <CardDescription>Launch your personal networking lab instance</CardDescription>
            </CardHeader>
            <CardContent>
              <Button 
                onClick={handleStartLab}
                className="w-full" 
                data-testid="button-start-lab"
              >
                Start Lab
              </Button>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow" data-testid="launch-vm-card">
            <CardHeader>
              <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mb-4">
                <Server className="w-8 h-8 text-accent" />
              </div>
              <CardTitle>Launch Virtual Machine</CardTitle>
              <CardDescription>Access pre-configured network VMs</CardDescription>
            </CardHeader>
            <CardContent>
              <Button 
                onClick={handleLaunchVM}
                className="w-full bg-accent hover:bg-accent/90" 
                data-testid="button-launch-vm"
              >
                Launch VM
              </Button>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow" data-testid="firewall-config-card">
            <CardHeader>
              <div className="w-16 h-16 bg-green-500/10 rounded-full flex items-center justify-center mb-4">
                <Shield className="w-8 h-8 text-green-600" />
              </div>
              <CardTitle>Firewall Configuration</CardTitle>
              <CardDescription>Practice firewall rules and policies</CardDescription>
            </CardHeader>
            <CardContent>
              <Button 
                onClick={handleFirewallConfig}
                className="w-full bg-green-600 hover:bg-green-700" 
                data-testid="button-firewall-config"
              >
                Practice Firewall Config
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Lab Features */}
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">Lab Features</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="flex items-start">
                <CheckCircle className="w-5 h-5 text-green-600 mr-3 mt-0.5 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold mb-1">Real Network Topology</h4>
                  <p className="text-muted-foreground text-sm">
                    Practice on realistic network environments
                  </p>
                </div>
              </div>
              
              <div className="flex items-start">
                <CheckCircle className="w-5 h-5 text-green-600 mr-3 mt-0.5 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold mb-1">Guided Scenarios</h4>
                  <p className="text-muted-foreground text-sm">
                    Step-by-step labs for all skill levels
                  </p>
                </div>
              </div>
              
              <div className="flex items-start">
                <CheckCircle className="w-5 h-5 text-green-600 mr-3 mt-0.5 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold mb-1">Save & Resume</h4>
                  <p className="text-muted-foreground text-sm">
                    Continue your work anytime
                  </p>
                </div>
              </div>
              
              <div className="flex items-start">
                <CheckCircle className="w-5 h-5 text-green-600 mr-3 mt-0.5 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold mb-1">Performance Metrics</h4>
                  <p className="text-muted-foreground text-sm">
                    Track your lab progress
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Lab Requirements */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle>System Requirements</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-6 text-sm">
              <div>
                <h4 className="font-semibold mb-2">Minimum Requirements</h4>
                <ul className="space-y-1 text-muted-foreground">
                  <li>• 4GB RAM</li>
                  <li>• Modern web browser</li>
                  <li>• Stable internet connection</li>
                  <li>• JavaScript enabled</li>
                </ul>
              </div>
              
              <div>
                <h4 className="font-semibold mb-2">Recommended</h4>
                <ul className="space-y-1 text-muted-foreground">
                  <li>• 8GB+ RAM</li>
                  <li>• Chrome or Firefox</li>
                  <li>• High-speed internet</li>
                  <li>• Dual monitor setup</li>
                </ul>
              </div>
              
              <div>
                <h4 className="font-semibold mb-2">Supported Platforms</h4>
                <ul className="space-y-1 text-muted-foreground">
                  <li>• Windows 10/11</li>
                  <li>• macOS 10.15+</li>
                  <li>• Linux (Ubuntu/CentOS)</li>
                  <li>• Mobile (limited features)</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
