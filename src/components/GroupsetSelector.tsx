'use client';

import { groupsets } from '@/data';
import { useBikeStore } from '@/store/bikeStore';

const brandColors: Record<string, string> = {
  'Shimano': 'from-gray-700 to-gray-900',
  'SRAM': 'from-red-600 to-red-800',
  'Campagnolo': 'from-yellow-600 to-yellow-800',
};

const brandBorderColors: Record<string, string> = {
  'Shimano': 'border-gray-500',
  'SRAM': 'border-red-500',
  'Campagnolo': 'border-yellow-600',
};

export default function GroupsetSelector() {
  const {
    config,
    setGroupset,
    setCrankLength,
    setChainring,
    setCassette,
    setWithPowerMeter,
  } = useBikeStore();

  const selectedGroupset = config.groupset;

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('ja-JP', { style: 'currency', currency: 'JPY' }).format(price);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold">
          2
        </div>
        <div>
          <h2 className="text-xl font-bold text-gray-900">グループセット選択</h2>
          <p className="text-sm text-gray-500">最高峰コンポーネント</p>
        </div>
      </div>

      <div className="grid gap-4">
        {groupsets.map((groupset) => (
          <button
            key={groupset.id}
            onClick={() => setGroupset(groupset)}
            className={`w-full text-left rounded-xl overflow-hidden border-2 transition-all ${
              selectedGroupset?.id === groupset.id
                ? brandBorderColors[groupset.brand]
                : 'border-gray-200 hover:border-gray-400'
            }`}
          >
            <div className={`bg-gradient-to-r ${brandColors[groupset.brand]} text-white px-4 py-3`}>
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="font-bold text-lg">{groupset.brand}</h3>
                  <p className="text-sm opacity-90">{groupset.model}</p>
                </div>
                <div className="text-right">
                  <p className="font-bold">{formatPrice(groupset.price)}</p>
                  <p className="text-sm opacity-90">{groupset.speeds}速 電動</p>
                </div>
              </div>
            </div>
            <div className="bg-white px-4 py-3">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-gray-500">重量:</span>
                  <span className="ml-2 text-gray-900 font-medium">{groupset.weight}g</span>
                </div>
                <div>
                  <span className="text-gray-500">シフト方式:</span>
                  <span className="ml-2 text-gray-900 font-medium">
                    {groupset.brand === 'SRAM' ? 'eTap ワイヤレス' : 'ワイヤレス電動'}
                  </span>
                </div>
              </div>
            </div>
          </button>
        ))}
      </div>

      {/* Groupset options */}
      {selectedGroupset && (
        <div className="mt-6 p-4 bg-gray-50 rounded-lg border border-gray-200 space-y-4">
          <div>
            <h3 className="font-semibold text-gray-900 mb-2">クランク長</h3>
            <div className="flex flex-wrap gap-2">
              {selectedGroupset.crankLengths.map((length) => (
                <button
                  key={length}
                  onClick={() => setCrankLength(length)}
                  className={`px-4 py-2 rounded-lg border-2 font-medium transition-all ${
                    config.crankLength === length
                      ? 'border-blue-500 bg-blue-500 text-white'
                      : 'border-gray-300 bg-white text-gray-700 hover:border-blue-300'
                  }`}
                >
                  {length}mm
                </button>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-gray-900 mb-2">チェーンリング</h3>
            <div className="flex flex-wrap gap-2">
              {selectedGroupset.chainrings.map((chainring) => (
                <button
                  key={chainring}
                  onClick={() => setChainring(chainring)}
                  className={`px-4 py-2 rounded-lg border-2 font-medium transition-all ${
                    config.chainring === chainring
                      ? 'border-blue-500 bg-blue-500 text-white'
                      : 'border-gray-300 bg-white text-gray-700 hover:border-blue-300'
                  }`}
                >
                  {chainring}
                </button>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-gray-900 mb-2">カセットスプロケット</h3>
            <div className="flex flex-wrap gap-2">
              {selectedGroupset.cassettes.map((cassette) => (
                <button
                  key={cassette}
                  onClick={() => setCassette(cassette)}
                  className={`px-4 py-2 rounded-lg border-2 font-medium transition-all ${
                    config.cassette === cassette
                      ? 'border-blue-500 bg-blue-500 text-white'
                      : 'border-gray-300 bg-white text-gray-700 hover:border-blue-300'
                  }`}
                >
                  {cassette}
                </button>
              ))}
            </div>
          </div>

          {selectedGroupset.hasPowerMeter && (
            <div className="pt-4 border-t border-gray-200">
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={config.withPowerMeter}
                  onChange={(e) => setWithPowerMeter(e.target.checked)}
                  className="w-5 h-5 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                />
                <div>
                  <span className="font-medium text-gray-900">パワーメーター追加</span>
                  <span className="ml-2 text-gray-500">
                    (+{formatPrice(selectedGroupset.powerMeterPrice ?? 0)})
                  </span>
                </div>
              </label>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
