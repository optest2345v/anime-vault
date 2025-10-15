import { useData } from '../context/DataContext';
import { Search, Sun, Moon } from 'lucide-react';
import { Input } from './ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';

const statusOptions = ['All', 'Watching', 'Completed', 'Planned', 'Dropped'];

export const Header = () => {
  const { theme, toggleTheme, searchQuery, setSearchQuery, statusFilter, setStatusFilter } = useData();

  return (
    <header data-testid="header" className="sticky top-0 z-20 bg-background/80 backdrop-blur-xl border-b border-border">
      <div className="px-6 py-4 flex flex-col lg:flex-row gap-4 items-center justify-between">
        <div className="flex-1 w-full lg:max-w-md relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
          <Input
            data-testid="search-input"
            type="text"
            placeholder="Search groups or items..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 bg-muted/50 border-border focus:ring-2 focus:ring-violet-500"
          />
        </div>

        <div className="flex items-center gap-3 w-full lg:w-auto">
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger data-testid="status-filter" className="w-full lg:w-[150px] bg-muted/50">
              <SelectValue placeholder="Filter by status" />
            </SelectTrigger>
            <SelectContent>
              {statusOptions.map(status => (
                <SelectItem key={status} value={status} data-testid={`filter-${status.toLowerCase()}`}>
                  {status}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <button
            data-testid="theme-toggle"
            onClick={toggleTheme}
            className="p-2 rounded-lg bg-muted hover:bg-accent transition-colors"
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
          </button>
        </div>
      </div>
    </header>
  );
};
