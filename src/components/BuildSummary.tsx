'use client';

import { useBikeStore } from '@/store/bikeStore';

export default function BuildSummary() {
  const { config, getPriceSummary, getWeightSummary, resetConfiguration } = useBikeStore();
  const priceSummary = getPriceSummary();
  const weightSummary = getWeightSummary();

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('ja-JP', { style: 'currency', currency: 'JPY' }).format(price);
  };

  const formatWeight = (weight: number) => {
    if (weight >= 1000) {
      return `${(weight / 1000).toFixed(2)}kg`;
    }
    return `${weight}g`;
  };

  const uciMinWeight = 6800; // 6.8kg in grams
  const weightDiff = uciMinWeight - weightSummary.total;

  const partsSelected = [
    config.frame,
    config.groupset,
    config.wheels,
    config.handlebar,
    config.saddle,
    config.seatpost,
    config.tires,
    config.barTape,
  ].filter(Boolean).length;

  const totalParts = 8;
  const completionPercentage = Math.round((partsSelected / totalParts) * 100);

  return (
    <div className="bg-white rounded-xl shadow-lg border border-gray-200 sticky top-4">
      {/* Header */}
      <div className="p-4 border-b border-gray-200 bg-gradient-to-r from-blue-600 to-blue-700 rounded-t-xl">
        <h2 className="text-xl font-bold text-white">Build Summary</h2>
        <p className="text-blue-100 text-sm">構成サマリー</p>
      </div>

      {/* Progress bar */}
      <div className="p-4 border-b border-gray-100">
        <div className="flex justify-between text-sm mb-2">
          <span className="text-gray-600">構成進捗</span>
          <span className="font-medium text-gray-900">{partsSelected}/{totalParts} パーツ選択済</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-blue-600 h-2 rounded-full transition-all duration-300"
            style={{ width: `${completionPercentage}%` }}
          />
        </div>
      </div>

      {/* Weight section */}
      <div className="p-4 border-b border-gray-100">
        <div className="flex justify-between items-center mb-3">
          <h3 className="font-semibold text-gray-900">総重量</h3>
          <span className={`text-2xl font-bold ${
            weightSummary.total > 0
              ? weightSummary.uciCompliant
                ? 'text-green-600'
                : 'text-orange-500'
              : 'text-gray-400'
          }`}>
            {weightSummary.total > 0 ? formatWeight(weightSummary.total) : '--'}
          </span>
        </div>
        {weightSummary.total > 0 && (
          <div className={`text-sm p-2 rounded ${
            weightSummary.uciCompliant
              ? 'bg-green-50 text-green-700'
              : 'bg-orange-50 text-orange-700'
          }`}>
            {weightSummary.uciCompliant
              ? `UCI規定(6.8kg)クリア`
              : `UCI規定まで あと${formatWeight(Math.abs(weightDiff))}必要`
            }
          </div>
        )}
      </div>

      {/* Parts breakdown */}
      <div className="p-4 border-b border-gray-100 space-y-2 text-sm">
        <div className="flex justify-between">
          <span className={config.frame ? 'text-gray-900' : 'text-gray-400'}>
            フレーム {config.frame && `(${config.frame.brand} ${config.frame.model})`}
          </span>
          <span className={config.frame ? 'font-medium' : 'text-gray-400'}>
            {config.frame ? formatWeight(weightSummary.frame) : '--'}
          </span>
        </div>
        <div className="flex justify-between">
          <span className={config.groupset ? 'text-gray-900' : 'text-gray-400'}>
            グループセット {config.groupset && `(${config.groupset.brand})`}
          </span>
          <span className={config.groupset ? 'font-medium' : 'text-gray-400'}>
            {config.groupset ? formatWeight(weightSummary.groupset) : '--'}
          </span>
        </div>
        <div className="flex justify-between">
          <span className={config.wheels ? 'text-gray-900' : 'text-gray-400'}>
            ホイール {config.wheels && `(${config.wheels.brand})`}
          </span>
          <span className={config.wheels ? 'font-medium' : 'text-gray-400'}>
            {config.wheels ? formatWeight(weightSummary.wheels) : '--'}
          </span>
        </div>
        <div className="flex justify-between">
          <span className={config.handlebar ? 'text-gray-900' : 'text-gray-400'}>
            ハンドル
          </span>
          <span className={config.handlebar ? 'font-medium' : 'text-gray-400'}>
            {config.handlebar ? formatWeight(weightSummary.handlebar) : '--'}
          </span>
        </div>
        <div className="flex justify-between">
          <span className={config.saddle ? 'text-gray-900' : 'text-gray-400'}>
            サドル
          </span>
          <span className={config.saddle ? 'font-medium' : 'text-gray-400'}>
            {config.saddle ? formatWeight(weightSummary.saddle) : '--'}
          </span>
        </div>
        <div className="flex justify-between">
          <span className={config.seatpost ? 'text-gray-900' : 'text-gray-400'}>
            シートポスト
          </span>
          <span className={config.seatpost ? 'font-medium' : 'text-gray-400'}>
            {config.seatpost ? formatWeight(weightSummary.seatpost) : '--'}
          </span>
        </div>
        <div className="flex justify-between">
          <span className={config.tires ? 'text-gray-900' : 'text-gray-400'}>
            タイヤ (x2)
          </span>
          <span className={config.tires ? 'font-medium' : 'text-gray-400'}>
            {config.tires ? formatWeight(weightSummary.tires) : '--'}
          </span>
        </div>
        <div className="flex justify-between">
          <span className={config.barTape ? 'text-gray-900' : 'text-gray-400'}>
            バーテープ
          </span>
          <span className={config.barTape ? 'font-medium' : 'text-gray-400'}>
            {config.barTape ? formatWeight(weightSummary.barTape) : '--'}
          </span>
        </div>
        <div className="flex justify-between text-gray-500 pt-2 border-t border-gray-100">
          <span>その他 (ケーブル等)</span>
          <span>約200g</span>
        </div>
      </div>

      {/* Price section */}
      <div className="p-4 space-y-3">
        <div className="flex justify-between items-center">
          <span className="text-gray-600">小計 (税抜)</span>
          <span className="text-xl font-bold text-gray-900">
            {priceSummary.total > 0 ? formatPrice(priceSummary.total) : '--'}
          </span>
        </div>
        <div className="flex justify-between items-center pb-3 border-b border-gray-200">
          <span className="text-gray-600">消費税 (10%)</span>
          <span className="text-gray-900">
            {priceSummary.total > 0 ? formatPrice(priceSummary.totalWithTax - priceSummary.total) : '--'}
          </span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-lg font-semibold text-gray-900">合計 (税込)</span>
          <span className="text-2xl font-bold text-blue-600">
            {priceSummary.total > 0 ? formatPrice(priceSummary.totalWithTax) : '--'}
          </span>
        </div>
      </div>

      {/* Price breakdown */}
      {priceSummary.total > 0 && (
        <div className="px-4 pb-4">
          <details className="text-sm">
            <summary className="cursor-pointer text-blue-600 hover:text-blue-700 font-medium">
              価格内訳を見る
            </summary>
            <div className="mt-2 space-y-1 text-gray-600 bg-gray-50 p-3 rounded-lg">
              {priceSummary.frame > 0 && (
                <div className="flex justify-between">
                  <span>フレーム</span>
                  <span>{formatPrice(priceSummary.frame)}</span>
                </div>
              )}
              {priceSummary.groupset > 0 && (
                <div className="flex justify-between">
                  <span>グループセット</span>
                  <span>{formatPrice(priceSummary.groupset)}</span>
                </div>
              )}
              {priceSummary.powerMeter > 0 && (
                <div className="flex justify-between">
                  <span>パワーメーター</span>
                  <span>{formatPrice(priceSummary.powerMeter)}</span>
                </div>
              )}
              {priceSummary.wheels > 0 && (
                <div className="flex justify-between">
                  <span>ホイール</span>
                  <span>{formatPrice(priceSummary.wheels)}</span>
                </div>
              )}
              {priceSummary.handlebar > 0 && (
                <div className="flex justify-between">
                  <span>ハンドル</span>
                  <span>{formatPrice(priceSummary.handlebar)}</span>
                </div>
              )}
              {priceSummary.saddle > 0 && (
                <div className="flex justify-between">
                  <span>サドル</span>
                  <span>{formatPrice(priceSummary.saddle)}</span>
                </div>
              )}
              {priceSummary.seatpost > 0 && (
                <div className="flex justify-between">
                  <span>シートポスト</span>
                  <span>{formatPrice(priceSummary.seatpost)}</span>
                </div>
              )}
              {priceSummary.tires > 0 && (
                <div className="flex justify-between">
                  <span>タイヤ (x2)</span>
                  <span>{formatPrice(priceSummary.tires)}</span>
                </div>
              )}
              {priceSummary.barTape > 0 && (
                <div className="flex justify-between">
                  <span>バーテープ</span>
                  <span>{formatPrice(priceSummary.barTape)}</span>
                </div>
              )}
            </div>
          </details>
        </div>
      )}

      {/* Action buttons */}
      <div className="p-4 border-t border-gray-200 space-y-2">
        <button
          onClick={resetConfiguration}
          className="w-full py-2 px-4 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
        >
          構成をリセット
        </button>
      </div>
    </div>
  );
}
