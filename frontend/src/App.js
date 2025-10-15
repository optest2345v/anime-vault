import '@/App.css';
import { DataProvider } from './context/DataContext';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { MainContent } from './components/MainContent';
import { Toaster } from './components/ui/sonner';

function App() {
  return (
    <DataProvider>
      <div className="flex h-screen overflow-hidden bg-background">
        <Sidebar />
        <div className="flex-1 flex flex-col overflow-hidden">
          <Header />
          <MainContent />
        </div>
      </div>
      <Toaster position="top-right" richColors />
    </DataProvider>
  );
}

export default App;
