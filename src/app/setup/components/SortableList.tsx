import { useState } from "react";
import type { ReactNode, DragEvent } from "react";

export interface DragHandleProps {
  draggable: boolean;
  onDragStart: (event: DragEvent<HTMLElement>) => void;
  onDragOver: (event: DragEvent<HTMLElement>) => void;
  onDrop: (event: DragEvent<HTMLElement>) => void;
}

interface SortableListProps<T> {
  items: T[];
  onReorder: (items: T[]) => void;
  renderItem: (params: {
    item: T;
    index: number;
    isDragging: boolean;
    dragHandleProps: DragHandleProps;
  }) => ReactNode;
}

export function SortableList<T>({
  items,
  onReorder,
  renderItem,
}: SortableListProps<T>) {
  const [dragIndex, setDragIndex] = useState<number | null>(null);

  const moveItem = (from: number, to: number) => {
    if (from === to || from < 0 || from >= items.length || to < 0 || to > items.length) {
      return;
    }
    const next = [...items];
    const [removed] = next.splice(from, 1);
    next.splice(to, 0, removed);
    onReorder(next);
  };

  return (
    <>
      {items.map((item, index) => {
        const handleDragStart = (event: DragEvent<HTMLElement>) => {
          event.dataTransfer.effectAllowed = "move";
          setDragIndex(index);
        };

        const handleDragOver = (event: DragEvent<HTMLElement>) => {
          event.preventDefault();
        };

        const handleDrop = (event: DragEvent<HTMLElement>) => {
          event.preventDefault();
          if (dragIndex === null) return;
          moveItem(dragIndex, index);
          setDragIndex(null);
        };

        return renderItem({
          item,
          index,
          isDragging: dragIndex === index,
          dragHandleProps: {
            draggable: true,
            onDragStart: handleDragStart,
            onDragOver: handleDragOver,
            onDrop: handleDrop,
          },
        });
      })}
    </>
  );
}

