'use client';

import { wheels } from '@/data';
import { useBikeStore } from '@/store/bikeStore';
import { Wheel } from '@/types';

export default function WheelSelector() {
  const { config, setWheels } = useBikeStore();
  const selectedWheels = config.wheels;

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('ja-JP', { style: 'currency', currency: 'JPY' }).format(price);
  };

  // Group wheels by brand
  const groupedWheels = wheels.reduce((acc, wheel) => {
    if (!acc[wheel.brand]) {
      acc[wheel.brand] = [];
    }
    acc[wheel.brand].push(wheel);
    return acc;
  }, {} as Record<string, Wheel[]>);

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold">
          3
        </div>
        <div>
          <h2 className="text-xl font-bold text-gray-900">ホイール選択</h2>
          <p className="text-sm text-gray-500">ハイエンドカーボンホイール</p>
        </div>
      </div>

      <div className="grid gap-4">
        {Object.entries(groupedWheels).map(([brand, brandWheels]) => (
          <div key={brand} className="border border-gray-200 rounded-lg overflow-hidden">
            <div className="bg-gray-50 px-4 py-2 border-b border-gray-200">
              <span className="font-semibold text-gray-900">{brand}</span>
            </div>
            <div className="p-2 grid gap-2">
              {brandWheels.map((wheel) => (
                <button
                  key={wheel.id}
                  onClick={() => setWheels(wheel)}
                  className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
                    selectedWheels?.id === wheel.id
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-gray-100 hover:border-gray-300 bg-white'
                  }`}
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-semibold text-gray-900">{wheel.model}</h3>
                      <div className="flex gap-3 mt-1 text-sm text-gray-500">
                        <span>リムハイト: {wheel.rimDepth}mm</span>
                        <span>{wheel.tubeless ? 'チューブレス対応' : 'クリンチャー'}</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-gray-900">{formatPrice(wheel.price)}</p>
                      <p className="text-sm text-gray-500">{wheel.weight}g (ペア)</p>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
