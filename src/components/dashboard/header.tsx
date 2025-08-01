import { Logo } from "@/components/icons";

export function Header() {
  return (
    <header className="flex items-center gap-3 p-4 border-b bg-card/50">
      <Logo className="h-8 w-8 text-primary" />
      <h1 className="text-xl font-bold text-foreground">
        Guardian Angel Vest
      </h1>
    </header>
  );
}
