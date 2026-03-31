import React, { useState, useRef } from 'react';
import { Download, Image as ImageIcon, Layout, Eye, Edit3, Sparkles } from 'lucide-react';
import QuotationForm from './components/QuotationForm';
import QuotationPreview from './components/QuotationPreview';
import { QuotationData } from './types';
import { format } from 'date-fns';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import { motion, AnimatePresence } from 'motion/react';

const initialData: QuotationData = {
  quotationNumber: `QT-${format(new Date(), 'yyyyMMdd')}-001`,
  date: format(new Date(), 'yyyy-MM-dd'),
  clientName: '王小明 先生/小姐',
  clientAddress: '台北市信義區信義路五段7號',
  projectName: '信義區住宅室內裝修工程',
  projectAddress: '台北市信義區信義路五段7號',
  items: [
    { id: '1', category: '拆除', description: '舊有木作隔間牆拆除及清運', quantity: 1, unit: '式', unitPrice: 15000 },
    { id: '2', category: '水電', description: '全室電線更新及開關插座配置', quantity: 1, unit: '式', unitPrice: 45000 },
    { id: '3', category: '木作', description: '客廳造型天花板工程', quantity: 12, unit: '坪', unitPrice: 4500 },
  ],
  notes: '1. 本報價單有效期限為30天。\n2. 簽約後預付30%訂金，工程進度50%支付40%，完工驗收後支付30%。\n3. 以上報價不含燈具、家電及家具。',
  companyName: '匠心室內設計工作室',
  companyAddress: '台北市大安區忠孝東路四段',
  companyPhone: '02-2345-6789',
  companyEmail: 'service@artisan-design.com',
};

export default function App() {
  const [data, setData] = useState<QuotationData>(initialData);
  const [activeTab, setActiveTab] = useState<'edit' | 'preview'>('edit');
  const [isGenerating, setIsGenerating] = useState(false);
  const previewRef = useRef<HTMLDivElement>(null);

  const downloadPDF = async () => {
    if (!previewRef.current) return;
    setIsGenerating(true);
    try {
      await document.fonts.ready;
      const canvas = await html2canvas(previewRef.current, {
        scale: 2,
        useCORS: true,
        allowTaint: true,
        logging: false,
        backgroundColor: '#ffffff',
      });
      
      const imgData = canvas.toDataURL('image/jpeg', 1.0);
      const pdf = new jsPDF('p', 'mm', 'a4');
      const imgProps = pdf.getImageProperties(imgData);
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;
      
      pdf.addImage(imgData, 'JPEG', 0, 0, pdfWidth, pdfHeight);
      pdf.save(`報價單_${data.clientName}_${data.date}.pdf`);
    } catch (error) {
      console.error('PDF generation failed:', error);
    } finally {
      setIsGenerating(false);
    }
  };

  const downloadJPG = async () => {
    if (!previewRef.current) return;
    setIsGenerating(true);
    try {
      await document.fonts.ready;
      const canvas = await html2canvas(previewRef.current, {
        scale: 2,
        useCORS: true,
        allowTaint: true,
        logging: false,
        backgroundColor: '#ffffff',
      });
      
      const link = document.createElement('a');
      link.download = `報價單_${data.clientName}_${data.date}.jpg`;
      link.href = canvas.toDataURL('image/jpeg', 0.9);
      link.click();
    } catch (error) {
      console.error('JPG generation failed:', error);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-blue-600 p-2 rounded-lg">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-xl font-bold text-gray-900 hidden sm:block">室內設計報價單生成器</h1>
          </div>

          <div className="flex items-center gap-2 bg-gray-100 p-1 rounded-lg">
            <button
              onClick={() => setActiveTab('edit')}
              className={`flex items-center gap-2 px-4 py-1.5 rounded-md text-sm font-medium transition-all ${
                activeTab === 'edit' ? 'bg-white text-blue-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              <Edit3 className="w-4 h-4" />
              編輯
            </button>
            <button
              onClick={() => setActiveTab('preview')}
              className={`flex items-center gap-2 px-4 py-1.5 rounded-md text-sm font-medium transition-all ${
                activeTab === 'preview' ? 'bg-white text-blue-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              <Eye className="w-4 h-4" />
              預覽
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={downloadJPG}
              disabled={isGenerating}
              className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-all text-sm font-medium disabled:opacity-50"
            >
              <ImageIcon className="w-4 h-4" />
              <span className="hidden sm:inline">下載 JPG</span>
            </button>
            <button
              onClick={downloadPDF}
              disabled={isGenerating}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all text-sm font-medium shadow-sm disabled:opacity-50"
            >
              <Download className="w-4 h-4" />
              <span className="hidden sm:inline">下載 PDF</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        {/* Hidden Preview for Generation */}
        <div className="fixed -left-[10000px] top-0 pointer-events-none">
          <QuotationPreview data={data} ref={previewRef} />
        </div>

        <AnimatePresence mode="wait">
          {activeTab === 'edit' ? (
            <motion.div
              key="edit"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.2 }}
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                <div className="lg:col-span-8">
                  <QuotationForm data={data} onChange={setData} />
                </div>
                <div className="lg:col-span-4 space-y-6">
                  <div className="bg-blue-50 border border-blue-100 p-6 rounded-xl">
                    <h3 className="text-blue-800 font-bold mb-2 flex items-center gap-2">
                      <Layout className="w-4 h-4" />
                      使用說明
                    </h3>
                    <ul className="text-sm text-blue-700 space-y-2 list-disc list-inside">
                      <li>填寫左側表單，即時更新報價單內容。</li>
                      <li>切換至「預覽」模式查看最終排版。</li>
                      <li>點擊右上角按鈕可下載 PDF 或 JPG 檔案。</li>
                      <li>系統已優化中文字體，確保列印清晰。</li>
                    </ul>
                  </div>
                  
                  <div className="bg-white border border-gray-200 p-6 rounded-xl shadow-sm">
                    <h3 className="text-gray-800 font-bold mb-4">報價摘要</h3>
                    <div className="space-y-3 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-500">項目總數</span>
                        <span className="font-medium">{data.items.length} 項</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-500">合計金額</span>
                        <span className="font-medium">NT$ {data.items.reduce((acc, item) => acc + item.quantity * item.unitPrice, 0).toLocaleString()}</span>
                      </div>
                      <div className="pt-3 border-t border-gray-100 flex justify-between text-lg font-bold text-blue-600">
                        <span>總計 (含稅)</span>
                        <span>NT$ {Math.round(data.items.reduce((acc, item) => acc + item.quantity * item.unitPrice, 0) * 1.05).toLocaleString()}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="preview"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className="flex justify-center"
            >
              <div className="overflow-auto max-w-full pb-10">
                <QuotationPreview data={data} />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Loading Overlay */}
      <AnimatePresence>
        {isGenerating && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center"
          >
            <div className="bg-white p-8 rounded-2xl shadow-xl flex flex-col items-center gap-4">
              <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
              <p className="font-bold text-gray-800">正在生成檔案，請稍候...</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
