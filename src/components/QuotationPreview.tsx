import React, { forwardRef } from 'react';
import { QuotationData } from '../types';

interface Props {
  data: QuotationData;
}

const QuotationPreview = forwardRef<HTMLDivElement, Props>(({ data }, ref) => {
  const subtotal = data.items.reduce((acc, item) => acc + item.quantity * item.unitPrice, 0);
  const tax = Math.round(subtotal * 0.05);
  const total = subtotal + tax;

  return (
    <div 
      ref={ref}
      className="bg-white p-12 shadow-2xl mx-auto w-[210mm] min-h-[297mm] text-gray-900 font-sans"
      style={{ boxSizing: 'border-box' }}
    >
      {/* Header */}
      <div className="flex justify-between items-start border-b-2 border-gray-800 pb-8 mb-8">
        <div>
          <h1 className="text-4xl font-bold tracking-widest text-gray-900 mb-2">{data.companyName || '室內設計工作室'}</h1>
          <div className="text-sm text-gray-600 space-y-1">
            <p>{data.companyAddress}</p>
            <p>TEL: {data.companyPhone}</p>
            <p>{data.companyEmail}</p>
          </div>
        </div>
        <div className="text-right">
          <h2 className="text-3xl font-bold text-blue-600 mb-4 tracking-widest">報價單</h2>
          <div className="text-sm space-y-1">
            <p><span className="font-bold">編號：</span>{data.quotationNumber}</p>
            <p><span className="font-bold">日期：</span>{data.date}</p>
          </div>
        </div>
      </div>

      {/* Client Info */}
      <div className="grid grid-cols-2 gap-8 mb-10">
        <div className="bg-gray-50 p-4 rounded-lg">
          <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">客戶資訊</h3>
          <p className="text-lg font-bold">{data.clientName}</p>
          <p className="text-sm text-gray-600 mt-1">{data.clientAddress}</p>
        </div>
        <div className="bg-gray-50 p-4 rounded-lg">
          <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">案場資訊</h3>
          <p className="text-lg font-bold">{data.projectName}</p>
          <p className="text-sm text-gray-600 mt-1">{data.projectAddress}</p>
        </div>
      </div>

      {/* Items Table */}
      <table className="w-full mb-10 border-collapse">
        <thead>
          <tr className="bg-gray-800 text-white text-sm">
            <th className="py-3 px-4 text-left font-medium w-24">類別</th>
            <th className="py-3 px-4 text-left font-medium">項目說明</th>
            <th className="py-3 px-4 text-right font-medium w-20">數量</th>
            <th className="py-3 px-4 text-center font-medium w-16">單位</th>
            <th className="py-3 px-4 text-right font-medium w-32">單價</th>
            <th className="py-3 px-4 text-right font-medium w-32">小計</th>
          </tr>
        </thead>
        <tbody className="text-sm divide-y divide-gray-200">
          {data.items.map((item, index) => (
            <tr key={item.id} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
              <td className="py-4 px-4 text-gray-500">{item.category}</td>
              <td className="py-4 px-4 font-medium">{item.description}</td>
              <td className="py-4 px-4 text-right">{item.quantity}</td>
              <td className="py-4 px-4 text-center">{item.unit}</td>
              <td className="py-4 px-4 text-right">NT$ {item.unitPrice.toLocaleString()}</td>
              <td className="py-4 px-4 text-right font-bold">NT$ {(item.quantity * item.unitPrice).toLocaleString()}</td>
            </tr>
          ))}
          {data.items.length === 0 && (
            <tr>
              <td colSpan={6} className="py-10 text-center text-gray-400 italic">尚未新增任何報價項目</td>
            </tr>
          )}
        </tbody>
      </table>

      {/* Summary */}
      <div className="flex justify-end mb-10">
        <div className="w-64 space-y-3">
          <div className="flex justify-between text-sm text-gray-600">
            <span>合計金額</span>
            <span>NT$ {subtotal.toLocaleString()}</span>
          </div>
          <div className="flex justify-between text-sm text-gray-600">
            <span>營業稅 (5%)</span>
            <span>NT$ {tax.toLocaleString()}</span>
          </div>
          <div className="flex justify-between text-xl font-bold border-t-2 border-gray-800 pt-3 text-blue-600">
            <span>總計金額</span>
            <span>NT$ {total.toLocaleString()}</span>
          </div>
        </div>
      </div>

      {/* Notes */}
      <div className="mb-12">
        <h3 className="text-sm font-bold text-gray-800 mb-3 border-l-4 border-blue-600 pl-2">備註事項</h3>
        <div className="text-sm text-gray-600 whitespace-pre-wrap leading-relaxed bg-gray-50 p-4 rounded-lg min-h-[100px]">
          {data.notes || '無'}
        </div>
      </div>

      {/* Footer / Signatures */}
      <div className="mt-auto pt-12 grid grid-cols-2 gap-20">
        <div className="text-center border-t border-gray-300 pt-4">
          <p className="text-xs text-gray-400 mb-8 uppercase tracking-widest">客戶簽章</p>
          <div className="h-12"></div>
        </div>
        <div className="text-center border-t border-gray-300 pt-4">
          <p className="text-xs text-gray-400 mb-8 uppercase tracking-widest">公司蓋章</p>
          <div className="h-12"></div>
        </div>
      </div>
    </div>
  );
});

QuotationPreview.displayName = 'QuotationPreview';

export default QuotationPreview;
