import { useState } from 'react';
import { useData } from '../context/DataContext';
import { SubTabs } from './SubTabs';
import { GroupCard } from './GroupCard';
import { AddGroupForm } from './AddGroupForm';
import { Button } from './ui/button';
import { Plus } from 'lucide-react';

export const MainContent = () => {
  const { data, currentCategory, currentSubTab, searchQuery } = useData();
  const [showAddGroup, setShowAddGroup] = useState(false);

  const groups = data[currentCategory]?.[currentSubTab] || [];

  // Filter groups based on search
  const filteredGroups = groups.filter(group => {
    if (searchQuery === '') return true;
    const query = searchQuery.toLowerCase();
    const groupMatches = group.groupName.toLowerCase().includes(query);
    const itemsMatch = group.items.some(item => 
      item.title.toLowerCase().includes(query)
    );
    return groupMatches || itemsMatch;
  });

  return (
    <div data-testid="main-content" className="flex-1 overflow-auto">
      <div className="p-6 max-w-7xl mx-auto">
        {/* Sub Tabs */}
        <div className="mb-6">
          <SubTabs />
        </div>

        {/* Add Group Button */}
        <div className="mb-6">
          <Button
            data-testid="add-group-btn"
            onClick={() => setShowAddGroup(true)}
            className="bg-gradient-to-r from-violet-500 to-fuchsia-500 hover:from-violet-600 hover:to-fuchsia-600 text-white shadow-lg"
          >
            <Plus size={18} className="mr-2" />
            Add Group
          </Button>
        </div>

        {/* Groups Grid */}
        {filteredGroups.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {filteredGroups.map((group, index) => {
              const originalIndex = groups.indexOf(group);
              return (
                <GroupCard key={originalIndex} group={group} groupIndex={originalIndex} />
              );
            })}
          </div>
        ) : (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">📺</div>
            <h3 className="text-2xl font-bold text-foreground mb-2">
              {searchQuery ? 'No matches found' : 'No groups yet'}
            </h3>
            <p className="text-muted-foreground mb-6">
              {searchQuery
                ? 'Try adjusting your search or filters'
                : 'Start organizing your watchlist by adding a group'}
            </p>
            {!searchQuery && (
              <Button
                data-testid="add-first-group-btn"
                onClick={() => setShowAddGroup(true)}
                className="bg-gradient-to-r from-violet-500 to-fuchsia-500 hover:from-violet-600 hover:to-fuchsia-600 text-white"
              >
                <Plus size={18} className="mr-2" />
                Add Your First Group
              </Button>
            )}
          </div>
        )}
      </div>

      {/* Add Group Dialog */}
      {showAddGroup && (
        <AddGroupForm open={showAddGroup} onClose={() => setShowAddGroup(false)} />
      )}
    </div>
  );
};
