import { Code2 } from 'lucide-react';
import CodeInput from '@/components/code-input';
import { StickyHeader } from '../components/sticky-header';

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
      <StickyHeader />

      <main className="flex-grow container mx-auto px-4 py-8 md:py-12 animate-in fade-in duration-1000 delay-300">
        <CodeInput />
      </main>
      
      <footer className="glass border-t backdrop-blur-xl bg-card/80 py-8 animate-in slide-in-from-bottom duration-500">
        <div className="container mx-auto px-4">
          <div className="flex flex-col items-center gap-4">
            <div className="flex items-center gap-2 text-primary">
              <Code2 className="w-5 h-5" />
              <span className="font-semibold">Developed by Priyansh Kumar Paswan</span>
            </div>
            <div className="text-center space-y-1">
              <p className="text-muted-foreground text-sm">
                MCA '27 • National Institute of Technology, Tiruchirappalli
              </p>
              <p className="text-muted-foreground text-sm">
                Built with Next.js 15 • Powered by Halstead Complexity Metrics
              </p>
            </div>
            <p className="text-xs text-muted-foreground/70 mt-2">
              Note: The C parser is a simplified implementation for demonstration purposes.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
