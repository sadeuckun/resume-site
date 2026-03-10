import type { ReactNode } from "react";
import { SortableList, type DragHandleProps } from "./SortableList";

interface DynamicListProps<T> {
  items: T[];
  onChange: (items: T[]) => void;
  createItem: () => T;
  renderItem: (params: {
    item: T;
    index: number;
    updateItem: (partial: Partial<T>) => void;
    remove: () => void;
    dragHandleProps?: DragHandleProps;
    isDragging?: boolean;
  }) => ReactNode;
  addLabel?: string;
  sortable?: boolean;
  merge?: boolean;
}

export function DynamicList<T>({
  items,
  onChange,
  createItem,
  renderItem,
  addLabel = "Add item",
  sortable = false,
  merge = true,
}: DynamicListProps<T>) {
  const handleAdd = () => {
    onChange([...items, createItem()]);
  };

  const handleUpdate = (index: number, partial: Partial<T>) => {
    const next = [...items];
    next[index] = merge
      ? ({ ...(next[index] as object), ...(partial as object) } as T)
      : (partial as T);
    onChange(next);
  };

  const handleRemove = (index: number) => {
    const next = items.filter((_, i) => i !== index);
    onChange(next);
  };

  return (
    <div className="space-y-3">
      {sortable ? (
        <SortableList
          items={items}
          onReorder={onChange}
          renderItem={({ item, index, dragHandleProps, isDragging }) =>
            renderItem({
              item,
              index,
              updateItem: (partial) => handleUpdate(index, partial),
              remove: () => handleRemove(index),
              dragHandleProps,
              isDragging,
            })
          }
        />
      ) : (
        items.map((item, index) =>
          renderItem({
            item,
            index,
            updateItem: (partial) => handleUpdate(index, partial),
            remove: () => handleRemove(index),
          })
        )
      )}
      <button
        type="button"
        onClick={handleAdd}
        className="text-xs font-medium text-foreground hover:text-muted-foreground transition-colors"
      >
        + {addLabel}
      </button>
    </div>
  );
}

