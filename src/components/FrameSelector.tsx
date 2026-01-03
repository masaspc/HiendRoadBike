'use client';

import { frames } from '@/data';
import { useBikeStore } from '@/store/bikeStore';
import { Frame } from '@/types';

const brandLogos: Record<string, string> = {
  'Colnago': '🇮🇹',
  'Specialized': '🇺🇸',
  'Pinarello': '🇮🇹',
  'Canyon': '🇩🇪',
  'Cervélo': '🇨🇦',
  'Trek': '🇺🇸',
  'Bianchi': '🇮🇹',
  'Giant': '🇹🇼',
  'Scott': '🇨🇭',
  'Cannondale': '🇺🇸',
  'Merida': '🇹🇼',
  'Wilier': '🇮🇹',
  'Look': '🇫🇷',
  'Cube': '🇩🇪',
  'Factor': '🇬🇧',
  'ENVE': '🇺🇸',
  'BMC': '🇨🇭',
  'Ridley': '🇧🇪',
  'Lapierre': '🇫🇷',
};

export default function FrameSelector() {
  const { config, setFrame, setFrameSize, setFrameColor } = useBikeStore();
  const selectedFrame = config.frame;

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('ja-JP', { style: 'currency', currency: 'JPY' }).format(price);
  };

  const groupedFrames = frames.reduce((acc, frame) => {
    if (!acc[frame.brand]) {
      acc[frame.brand] = [];
    }
    acc[frame.brand].push(frame);
    return acc;
  }, {} as Record<string, Frame[]>);

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold">
          1
        </div>
        <div>
          <h2 className="text-xl font-bold text-gray-900">フレーム選択</h2>
          <p className="text-sm text-gray-500">Tour de France 2024-2025 出場フレーム</p>
        </div>
      </div>

      <div className="grid gap-4">
        {Object.entries(groupedFrames).map(([brand, brandFrames]) => (
          <div key={brand} className="border border-gray-200 rounded-lg overflow-hidden">
            <div className="bg-gray-50 px-4 py-2 border-b border-gray-200">
              <span className="font-semibold text-gray-900">
                {brandLogos[brand] || ''} {brand}
              </span>
            </div>
            <div className="p-2 grid gap-2">
              {brandFrames.map((frame) => (
                <button
                  key={frame.id}
                  onClick={() => setFrame(frame)}
                  className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
                    selectedFrame?.id === frame.id
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-gray-100 hover:border-gray-300 bg-white'
                  }`}
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-semibold text-gray-900">{frame.model}</h3>
                      <p className="text-sm text-gray-500">{frame.team}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-gray-900">{formatPrice(frame.price)}</p>
                      <p className="text-sm text-gray-500">{frame.weight}g</p>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Frame size and color selection */}
      {selectedFrame && (
        <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200 space-y-4">
          <div>
            <h3 className="font-semibold text-gray-900 mb-2">サイズ選択</h3>
            <div className="flex flex-wrap gap-2">
              {selectedFrame.sizes.map((size) => (
                <button
                  key={size}
                  onClick={() => setFrameSize(size)}
                  className={`px-4 py-2 rounded-lg border-2 font-medium transition-all ${
                    config.frameSize === size
                      ? 'border-blue-500 bg-blue-500 text-white'
                      : 'border-gray-300 bg-white text-gray-700 hover:border-blue-300'
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-gray-900 mb-2">カラー選択</h3>
            <div className="flex flex-wrap gap-2">
              {selectedFrame.colors.map((color) => (
                <button
                  key={color.id}
                  onClick={() => setFrameColor(color)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg border-2 font-medium transition-all ${
                    config.frameColor?.id === color.id
                      ? 'border-blue-500 bg-blue-100'
                      : 'border-gray-300 bg-white hover:border-blue-300'
                  }`}
                >
                  <span
                    className="w-4 h-4 rounded-full border border-gray-400"
                    style={{ backgroundColor: color.hex }}
                  />
                  <span className="text-gray-700">{color.nameJa}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
