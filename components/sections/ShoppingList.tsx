'use client';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { cn } from '@/utils/cn';
import React, { useState } from 'react';

interface Item {
  id: string;
  name: string;
}

export const ShoppingList = () => {
  const [items, setItems] = useState<Item[]>([]);
  const [value, setValue] = useState('');

  const addItem = () => {
    const trimmed = value.trim();
    if (!trimmed) return;
    setItems((prev) => [...prev, { id: crypto.randomUUID(), name: trimmed }]);
    setValue('');
  };

  const removeItem = (id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  const onSubmit: React.FormEventHandler = (e) => {
    e.preventDefault();
    addItem();
  };

  return (
    <section aria-labelledby="shopping-list-heading" className="w-full">
      <div className="card w-full">
        <div className="card-header mb-4 p-0">
          <h2 id="shopping-list-heading" className="heading-3 m-0">
            Shopping List
          </h2>
        </div>
        <form onSubmit={onSubmit} className="flex items-start gap-2 mb-4 w-full">
          <Input
            name="item"
            placeholder="Add an item"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            aria-label="Item name"
            className="flex-1"
          />
          <Button type="submit" variant="primary" aria-label="Add item">
            Add
          </Button>
        </form>
        <ul className="flex flex-col gap-2 w-full items-stretch" aria-live="polite">
          {items.length === 0 && (
            <li className="text-sm text-muted" aria-hidden="true">
              No items yet.
            </li>
          )}
          {items.map((item) => (
            <li
              key={item.id}
              className={cn(
                'group w-full flex items-center justify-between gap-3 rounded-md border px-3 py-2 text-sm min-w-0',
                'bg-white/60 dark:bg-slate-900/60 border-slate-200 dark:border-slate-700',
              )}
            >
              <span className="flex-1 truncate min-w-0" title={item.name}>
                {item.name}
              </span>
              <button
                type="button"
                onClick={() => removeItem(item.id)}
                className={cn(
                  'btn btn-ghost !px-2 !py-1 text-slate-500 dark:text-slate-400 hover:text-red-600 dark:hover:text-red-400',
                  'transition-colors',
                )}
                aria-label={`Remove ${item.name}`}
              >
                <TrashIcon className="w-4 h-4" />
                <span className="sr-only">Remove</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

const TrashIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    {...props}
  >
    <path d="M3 6h18" />
    <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
    <path d="M10 11v6" />
    <path d="M14 11v6" />
    <path d="M5 6l1 14a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2l1-14" />
  </svg>
);

TrashIcon.displayName = 'TrashIcon';
