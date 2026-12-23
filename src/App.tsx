import { useState } from 'react';
import { DonationSection } from './components/DonationSection';
import { DownloadSection } from './components/DownloadSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { PdfReaderModal } from './components/PdfReaderModal';
import { ReaderThesisSection } from './components/ReaderThesisSection';
import { TocPrintModal } from './components/TocPrintModal';
import { TocSection } from './components/TocSection';

export default function App() {
  const [printModalOpen, setPrintModalOpen] = useState(false);
  const [readerOpen, setReaderOpen] = useState(false);
  const [readerPage, setReaderPage] = useState(1);

  const openReaderAtPage = (page = 1) => {
    setReaderPage(page);
    setReaderOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#18181A] text-[#ECE7DD]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-[#D4B06A] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#18181A]"
      >
        Перейти к основному содержанию
      </a>

      <Header />

      <main id="main-content">
        <HeroSection onOpenReader={() => openReaderAtPage(1)} />
        <ReaderThesisSection />
        <TocSection
          onOpenPrintModal={() => setPrintModalOpen(true)}
          onOpenChapter={(page) => openReaderAtPage(page)}
        />
        <DownloadSection
          onOpenPrintModal={() => setPrintModalOpen(true)}
          onOpenReader={() => openReaderAtPage(1)}
        />
        <DonationSection />
      </main>

      <Footer />

      <TocPrintModal open={printModalOpen} onClose={() => setPrintModalOpen(false)} />
      <PdfReaderModal
        open={readerOpen}
        initialPage={readerPage}
        onClose={() => setReaderOpen(false)}
      />
    </div>
  );
}
