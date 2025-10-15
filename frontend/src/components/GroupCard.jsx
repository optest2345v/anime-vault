import { useState } from 'react';
import { useData } from '../context/DataContext';
import { ItemCard } from './ItemCard';
import { AddItemForm } from './AddItemForm';
import { Plus, Edit2, Trash2 } from 'lucide-react';
import { Button } from './ui/button';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from './ui/alert-dialog';
import { Input } from './ui/input';

export const GroupCard = ({ group, groupIndex }) => {
  const { currentCategory, currentSubTab, deleteGroup, editGroup, statusFilter, searchQuery } = useData();
  const [showAddItem, setShowAddItem] = useState(false);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState(group.groupName);

  const handleEdit = () => {
    if (editName.trim()) {
      editGroup(currentCategory, currentSubTab, groupIndex, editName.trim());
      setIsEditing(false);
    }
  };

  const handleDelete = () => {
    deleteGroup(currentCategory, currentSubTab, groupIndex);
    setShowDeleteDialog(false);
  };

  // Filter items based on status and search
  const filteredItems = group.items.filter(item => {
    const matchesStatus = statusFilter === 'All' || item.status === statusFilter;
    const matchesSearch = searchQuery === '' || 
      item.title.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  // Don't show group if no items match and there's a search/filter
  if (filteredItems.length === 0 && (searchQuery !== '' || statusFilter !== 'All')) {
    return null;
  }

  return (
    <div data-testid={`group-${groupIndex}`} className="group relative bg-card border border-border rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300">
      {/* Group Header */}
      <div className="flex items-center justify-between mb-4">
        {isEditing ? (
          <div className="flex items-center gap-2 flex-1">
            <Input
              data-testid={`edit-group-input-${groupIndex}`}
              value={editName}
              onChange={(e) => setEditName(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleEdit()}
              className="max-w-xs"
              autoFocus
            />
            <Button data-testid={`save-group-${groupIndex}`} size="sm" onClick={handleEdit}>Save</Button>
            <Button data-testid={`cancel-edit-group-${groupIndex}`} size="sm" variant="ghost" onClick={() => setIsEditing(false)}>Cancel</Button>
          </div>
        ) : (
          <h3 className="text-2xl font-bold text-foreground flex items-center gap-2">
            {group.groupName}
            <span className="text-sm font-normal text-muted-foreground">({group.items.length})</span>
          </h3>
        )}

        <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <button
            data-testid={`edit-group-${groupIndex}`}
            onClick={() => setIsEditing(true)}
            className="p-2 rounded-lg hover:bg-accent text-muted-foreground hover:text-foreground transition-colors"
          >
            <Edit2 size={16} />
          </button>
          <button
            data-testid={`delete-group-${groupIndex}`}
            onClick={() => setShowDeleteDialog(true)}
            className="p-2 rounded-lg hover:bg-destructive/10 text-muted-foreground hover:text-destructive transition-colors"
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>

      {/* Items */}
      <div className="space-y-3 mb-4">
        {filteredItems.length > 0 ? (
          filteredItems.map((item, itemIndex) => {
            const originalIndex = group.items.indexOf(item);
            return (
              <ItemCard
                key={originalIndex}
                item={item}
                itemIndex={originalIndex}
                groupIndex={groupIndex}
              />
            );
          })
        ) : (
          <p className="text-center text-muted-foreground py-8">No items yet. Add your first one!</p>
        )}
      </div>

      {/* Add Item Button */}
      <Button
        data-testid={`add-item-btn-${groupIndex}`}
        onClick={() => setShowAddItem(true)}
        variant="outline"
        className="w-full border-dashed hover:border-solid hover:bg-accent"
      >
        <Plus size={18} className="mr-2" />
        Add Item
      </Button>

      {/* Add Item Dialog */}
      {showAddItem && (
        <AddItemForm
          groupIndex={groupIndex}
          onClose={() => setShowAddItem(false)}
        />
      )}

      {/* Delete Confirmation */}
      <AlertDialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Group</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete "{group.groupName}"? This will also delete all items in this group.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel data-testid="cancel-delete-group">Cancel</AlertDialogCancel>
            <AlertDialogAction data-testid="confirm-delete-group" onClick={handleDelete} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};
