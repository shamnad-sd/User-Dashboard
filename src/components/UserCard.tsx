import { Building2, Mail, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { User } from '@/contexts/UserContext';

interface UserCardProps {
  user: User;
}

export const UserCard = ({ user }: UserCardProps) => {
  return (
    <Card className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border-border bg-card overflow-hidden">
      <div className="h-2 bg-gradient-to-r from-primary to-accent" />
      <CardContent className="pt-6 pb-4">
        <div className="space-y-3">
          <h3 className="text-xl font-semibold text-foreground group-hover:text-primary transition-colors">
            {user.name}
          </h3>
          
          <div className="flex items-center gap-2 text-muted-foreground">
            <Mail className="h-4 w-4 flex-shrink-0" />
            <span className="text-sm truncate">{user.email}</span>
          </div>
          
          <div className="flex items-center gap-2 text-muted-foreground">
            <Building2 className="h-4 w-4 flex-shrink-0" />
            <span className="text-sm truncate">{user.company.name}</span>
          </div>
        </div>
      </CardContent>
      
      <CardFooter className="pt-0 pb-6">
        <Link to={`/user/${user.id}`} className="w-full">
          <Button className="w-full group/btn bg-primary hover:bg-primary/90 text-primary-foreground">
            View Details
            <ArrowRight className="ml-2 h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
          </Button>
        </Link>
      </CardFooter>
    </Card>
  );
};
