import TowersCanvas  from '@/components/TowersCanvas';
import Navbar         from '@/components/Navbar';
import GCCSidebar     from '@/components/GCCSidebar';
import GCCPanel       from '@/components/GCCPanel';
import AmirsStrip     from '@/components/AmirsStrip';
import Quiz           from '@/components/Quiz';
import Cursor         from '@/components/Cursor';

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-x-hidden">
      {/* Kuwait flag top strip */}
      <div className="fixed top-0 left-0 right-0 h-[6px] flex z-[300]">
        <div className="flex-1 bg-kw-green" />
        <div className="flex-1 bg-white" />
        <div className="flex-1 bg-kw-red" />
      </div>

      <Cursor />
      <TowersCanvas />
      <Navbar />
      <GCCSidebar />
      <GCCPanel />

      {/* Main scrollable content — offset for fixed navbar (58px) + flag strip (6px) */}
      <div className="relative z-10 pt-[70px]">
        <AmirsStrip />
        <div className="max-w-3xl mx-auto px-4 pb-20">
          <Quiz />
        </div>
      </div>
    </main>
  );
}
