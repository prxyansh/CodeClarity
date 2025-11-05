simport { BrainCircuit } from 'lucide-react';
import CodeInput from '@/components/code-input';

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-br from-background via-background to-muted/20 text-foreground">
      <header className="py-8 md:py-12 glass border-b shadow-lg backdrop-blur-xl">
        <div className="container mx-auto px-4 text-center">
          <div className="flex justify-center items-center gap-4 mb-2 animate-in fade-in-0 slide-in-from-top-4 duration-700">
            <BrainCircuit className="w-10 h-10 text-primary pulse-glow" />
            <h1 className="text-4xl md:text-5xl font-headline font-bold bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent animate-in fade-in-0 duration-1000">
              CodeClarity
            </h1>
          </div>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto animate-in fade-in-0 slide-in-from-bottom-4 duration-700 delay-300">
            A developer-focused tool to parse C source code, calculate Halstead complexity metrics, and provide clear, visual reports to improve code quality.
          </p>
        </div>
      </header>

      <main className="flex-grow container mx-auto px-4 py-8 md:py-12">
        <CodeInput />
      </main>
      
      <footer className="py-8 text-center border-t bg-card/50">
        <div className="container mx-auto px-4 space-y-4">
          <div className="text-foreground">
            <p className="text-xl font-bold">Priyansh Kumar Paswan</p>
            <p className="text-base mt-1">MCA '27</p>
            <p className="text-base">National Institute of Technology, Tiruchirappalli, TN, India</p>
          </div>
          <div className="text-muted-foreground text-sm space-y-1">
            <p>Built with Next.js and ShadCN UI. Powered by Halstead Complexity Metrics.</p>
            <p className="text-xs">Note: The C parser is a simplified implementation for demonstration purposes.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
