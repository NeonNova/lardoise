type Props = {
  children: React.ReactNode;
};

export function RecipeIngredients({ children }: Props) {
  return (
    <div className="my-8 p-6 bg-paper border border-ink/10 rounded-sm">
      {children}
    </div>
  );
}
