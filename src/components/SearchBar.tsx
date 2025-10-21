import { Search } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { useUsers } from '@/contexts/UserContext';

export const SearchBar = () => {
  const { searchTerm, setSearchTerm } = useUsers();

  return (
    <div className="relative flex-1 max-w-md">
      <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
      <Input
        type="text"
        placeholder="Search by name or email..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="pl-10 bg-card border-border focus-visible:ring-primary"
      />
    </div>
  );
};
