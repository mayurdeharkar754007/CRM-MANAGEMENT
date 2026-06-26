import Sidebar from '@/components/Sidebar';
import TopNav from '@/components/TopNav';
import CommandPalette from '@/components/CommandPalette';
import Copilot from '@/components/Copilot';
import KeyboardShortcuts from '@/components/KeyboardShortcuts';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-screen overflow-hidden bg-slate-50 dark:bg-slate-950 transition-colors duration-300 relative">
      <Sidebar />
      <div className="flex flex-1 flex-col overflow-hidden">
        <TopNav />
        <main className="flex-1 overflow-y-auto bg-slate-50 dark:bg-slate-950 p-6 transition-colors duration-300 relative z-0">
          {children}
        </main>
      </div>
      <CommandPalette />
      <Copilot />
      <KeyboardShortcuts />
    </div>
  );
}
