import { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, 
  Mail, 
  Phone, 
  Globe, 
  MapPin, 
  Building2,
  Briefcase 
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { useUsers } from '@/contexts/UserContext';
import { User } from '@/contexts/UserContext';

const UserDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { fetchUserById } = useUsers();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadUser = async () => {
      if (!id) return;
      
      setLoading(true);
      const userData = await fetchUserById(parseInt(id));
      
      if (userData) {
        setUser(userData);
        // Save last visited user to localStorage
        localStorage.setItem('lastVisitedUser', id);
      } else {
        navigate('/');
      }
      
      setLoading(false);
    };

    loadUser();
  }, [id, fetchUserById, navigate]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background to-secondary/30">
        <div className="container mx-auto px-4 py-8 max-w-4xl">
          <Skeleton className="h-10 w-40 mb-8" />
          <Card>
            <CardHeader>
              <Skeleton className="h-8 w-3/4 mb-2" />
              <Skeleton className="h-4 w-1/2" />
            </CardHeader>
            <CardContent className="space-y-6">
              {Array.from({ length: 6 }).map((_, i) => (
                <Skeleton key={i} className="h-16 w-full" />
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  if (!user) return null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-secondary/30">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Back Button */}
        <Link to="/">
          <Button variant="ghost" className="mb-8 hover:bg-card">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Dashboard
          </Button>
        </Link>

        {/* User Info Card */}
        <Card className="border-border bg-card overflow-hidden">
          <div className="h-3 bg-gradient-to-r from-primary to-accent" />
          
          <CardHeader className="pb-4">
            <div className="flex items-start justify-between">
              <div>
                <CardTitle className="text-3xl mb-2 text-foreground">{user.name}</CardTitle>
                <p className="text-muted-foreground">@{user.username}</p>
              </div>
              <div className="p-3 rounded-lg bg-gradient-to-br from-primary/10 to-accent/10">
                <Briefcase className="h-6 w-6 text-primary" />
              </div>
            </div>
          </CardHeader>

          <CardContent className="space-y-6">
            {/* Contact Information */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-foreground border-b border-border pb-2">
                Contact Information
              </h3>
              
              <InfoItem 
                icon={<Mail className="h-5 w-5" />}
                label="Email"
                value={user.email}
                href={`mailto:${user.email}`}
              />
              
              <InfoItem 
                icon={<Phone className="h-5 w-5" />}
                label="Phone"
                value={user.phone}
                href={`tel:${user.phone}`}
              />
              
              <InfoItem 
                icon={<Globe className="h-5 w-5" />}
                label="Website"
                value={user.website}
                href={`https://${user.website}`}
              />
            </div>

            {/* Address */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-foreground border-b border-border pb-2">
                Address
              </h3>
              
              <InfoItem 
                icon={<MapPin className="h-5 w-5" />}
                label="Location"
                value={`${user.address.suite}, ${user.address.street}, ${user.address.city}, ${user.address.zipcode}`}
              />
            </div>

            {/* Company */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-foreground border-b border-border pb-2">
                Company
              </h3>
              
              <InfoItem 
                icon={<Building2 className="h-5 w-5" />}
                label="Company Name"
                value={user.company.name}
              />
              
              <div className="bg-muted/50 rounded-lg p-4 space-y-2">
                <p className="text-sm font-medium text-muted-foreground">Tagline</p>
                <p className="text-foreground italic">"{user.company.catchPhrase}"</p>
              </div>
              
              <div className="bg-muted/50 rounded-lg p-4 space-y-2">
                <p className="text-sm font-medium text-muted-foreground">Business</p>
                <p className="text-foreground">{user.company.bs}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

interface InfoItemProps {
  icon: React.ReactNode;
  label: string;
  value: string;
  href?: string;
}

const InfoItem = ({ icon, label, value, href }: InfoItemProps) => {
  const content = (
    <div className="flex items-start gap-4 p-4 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors">
      <div className="p-2 rounded-md bg-primary/10 text-primary flex-shrink-0">
        {icon}
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-muted-foreground mb-1">{label}</p>
        <p className={`text-foreground break-words ${href ? 'hover:text-primary' : ''}`}>
          {value}
        </p>
      </div>
    </div>
  );

  if (href) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer">
        {content}
      </a>
    );
  }

  return content;
};

export default UserDetail;
