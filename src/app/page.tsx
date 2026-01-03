'use client';

import { useState } from 'react';
import {
  FrameSelector,
  GroupsetSelector,
  WheelSelector,
  ComponentSelector,
  BuildSummary,
} from '@/components';

type TabType = 'frame' | 'groupset' | 'wheels' | 'components';

export default function Home() {
  const [activeTab, setActiveTab] = useState<TabType>('frame');

  const tabs: { id: TabType; label: string; labelJa: string }[] = [
    { id: 'frame', label: 'Frame', labelJa: 'フレーム' },
    { id: 'groupset', label: 'Groupset', labelJa: 'グループセット' },
    { id: 'wheels', label: 'Wheels', labelJa: 'ホイール' },
    { id: 'components', label: 'Parts', labelJa: 'その他' },
  ];

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="bg-gradient-to-r from-gray-900 to-gray-800 text-white">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold">
                Hi-End Road Bike Simulator
              </h1>
              <p className="text-gray-300 mt-1">
                Tour de France Grade Components Only
              </p>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-sm">
                <span className="text-gray-400">Powered by</span>
                <div className="font-semibold">
                  Shimano Dura-Ace | SRAM RED | Campagnolo Super Record
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Tab navigation for mobile */}
      <div className="md:hidden bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="flex overflow-x-auto">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 min-w-max px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
                activeTab === tab.id
                  ? 'border-blue-500 text-blue-600 bg-blue-50'
                  : 'border-transparent text-gray-600 hover:text-gray-900'
              }`}
            >
              {tab.labelJa}
            </button>
          ))}
        </div>
      </div>

      {/* Main content */}
      <main className="max-w-7xl mx-auto px-4 py-6">
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Left panel - Parts selection */}
          <div className="flex-1 order-2 lg:order-1">
            {/* Desktop tabs */}
            <div className="hidden md:flex mb-6 bg-white rounded-lg shadow-sm border border-gray-200 p-1">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex-1 px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                    activeTab === tab.id
                      ? 'bg-blue-600 text-white'
                      : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                  }`}
                >
                  <span className="hidden lg:inline">{tab.labelJa}</span>
                  <span className="lg:hidden">{tab.label}</span>
                </button>
              ))}
            </div>

            {/* Tab content */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              {activeTab === 'frame' && <FrameSelector />}
              {activeTab === 'groupset' && <GroupsetSelector />}
              {activeTab === 'wheels' && <WheelSelector />}
              {activeTab === 'components' && <ComponentSelector />}
            </div>
          </div>

          {/* Right panel - Summary */}
          <div className="w-full lg:w-96 order-1 lg:order-2">
            <BuildSummary />
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white mt-12">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <h3 className="font-bold text-lg mb-3">About</h3>
              <p className="text-gray-400 text-sm">
                ツール・ド・フランス出場フレームと最高峰グループセットによる、
                プロスペックのドリームバイク構築シミュレーター。
              </p>
            </div>
            <div>
              <h3 className="font-bold text-lg mb-3">対象グループセット</h3>
              <ul className="text-gray-400 text-sm space-y-1">
                <li>Shimano Dura-Ace R9200 Di2</li>
                <li>SRAM RED eTap AXS</li>
                <li>Campagnolo Super Record Wireless</li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-lg mb-3">注意事項</h3>
              <p className="text-gray-400 text-sm">
                表示価格はメーカー希望小売価格を基準とした参考値です。
                実際の購入価格とは異なる場合があります。
              </p>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-500 text-sm">
            <p>Hi-End Road Bike Simulator - Tour de France Grade Build</p>
            <p className="mt-1">UCI規定最低重量: 6.8kg</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
