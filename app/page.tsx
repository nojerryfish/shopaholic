import { ShoppingList } from '@/components/sections/ShoppingList';

export default function Page() {
  return (
    <main className="min-h-[calc(100vh-3.5rem)] w-full flex flex-col items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-6xl flex flex-col items-center gap-12">
        <div className="flex flex-col items-center gap-2 text-center max-w-2xl mx-auto">
          <h1 className="heading-display-2">Welcome to Shopaholic</h1>
          <p className="paragraph text-lg text-slate-600 dark:text-slate-300">
            Your one-stop shop for managing shopping lists and favorite items.
          </p>
        </div>
        <div className="w-full">
          <ShoppingList />
        </div>
      </div>
    </main>
  );
}
