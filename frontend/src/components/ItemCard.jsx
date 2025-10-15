import { useState } from 'react';
import { useData } from '../context/DataContext';
import { Edit2, Trash2 } from 'lucide-react';
import { Badge } from './ui/badge';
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
import { EditItemForm } from './EditItemForm';

const statusColors = {
  Watching: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
  Completed: 'bg-green-500/20 text-green-400 border-green-500/30',
  Planned: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
  Dropped: 'bg-red-500/20 text-red-400 border-red-500/30'
};

export const ItemCard = ({ item, itemIndex, groupIndex }) => {
  const { currentCategory, currentSubTab, deleteItem } = useData();
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [showEditDialog, setShowEditDialog] = useState(false);

  const handleDelete = () => {
    deleteItem(currentCategory, currentSubTab, groupIndex, itemIndex);
    setShowDeleteDialog(false);
  };

  return (
    <>
      <div data-testid={`item-${groupIndex}-${itemIndex}`} className="group/item relative bg-muted/30 border border-border rounded-xl p-4 hover:bg-muted/50 transition-all duration-200">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1 min-w-0">
            <h4 className="text-lg font-semibold text-foreground mb-2 truncate">{item.title}</h4>
            
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <Badge className={`${statusColors[item.status]} border`} data-testid={`item-status-${groupIndex}-${itemIndex}`}>
                {item.status}
              </Badge>
              {item.progress && (
                <span className="text-sm text-muted-foreground" data-testid={`item-progress-${groupIndex}-${itemIndex}`}>
                  Progress: {item.progress}
                </span>
              )}
            </div>

            {item.notes && (
              <p className="text-sm text-muted-foreground line-clamp-2" data-testid={`item-notes-${groupIndex}-${itemIndex}`}>
                {item.notes}
              </p>
            )}
          </div>

          <div className="flex items-center gap-1 opacity-0 group-hover/item:opacity-100 transition-opacity">
            <button
              data-testid={`edit-item-${groupIndex}-${itemIndex}`}
              onClick={() => setShowEditDialog(true)}
              className="p-2 rounded-lg hover:bg-accent text-muted-foreground hover:text-foreground transition-colors"
            >
              <Edit2 size={14} />
            </button>
            <button
              data-testid={`delete-item-${groupIndex}-${itemIndex}`}
              onClick={() => setShowDeleteDialog(true)}
              className="p-2 rounded-lg hover:bg-destructive/10 text-muted-foreground hover:text-destructive transition-colors"
            >
              <Trash2 size={14} />
            </button>
          </div>
        </div>
      </div>

      {/* Edit Dialog */}
      {showEditDialog && (
        <EditItemForm
          item={item}
          itemIndex={itemIndex}
          groupIndex={groupIndex}
          onClose={() => setShowEditDialog(false)}
        />
      )}

      {/* Delete Confirmation */}
      <AlertDialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Item</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete "{item.title}"?
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel data-testid="cancel-delete-item">Cancel</AlertDialogCancel>
            <AlertDialogAction data-testid="confirm-delete-item" onClick={handleDelete} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
};
