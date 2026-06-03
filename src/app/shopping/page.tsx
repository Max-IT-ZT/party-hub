import ShoppingList from "@/components/shopping/ShoppingList";

export default function ShoppingPage() {
  return (
    <div className="space-y-8">
      <div>
        <p className="text-sm uppercase tracking-[0.2em] text-muted-foreground">
          Закупівлі
        </p>
        <h1 className="text-3xl font-semibold">Список продуктів</h1>
        <p className="text-sm text-muted-foreground">
          Розподіли покупки між друзями та веди бюджет.
        </p>
      </div>
      <ShoppingList />
    </div>
  );
}
