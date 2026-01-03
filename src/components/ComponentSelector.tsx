'use client';

import { handlebars, saddles, seatposts, tires, barTapes } from '@/data';
import { useBikeStore } from '@/store/bikeStore';

export default function ComponentSelector() {
  const {
    config,
    setHandlebar,
    setHandlebarWidth,
    setSaddle,
    setSaddleWidth,
    setSeatpost,
    setTires,
    setBarTape,
  } = useBikeStore();

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('ja-JP', { style: 'currency', currency: 'JPY' }).format(price);
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold">
          4
        </div>
        <div>
          <h2 className="text-xl font-bold text-gray-900">その他パーツ選択</h2>
          <p className="text-sm text-gray-500">ハンドル・サドル・タイヤなど</p>
        </div>
      </div>

      {/* Handlebar */}
      <div className="space-y-3">
        <h3 className="font-semibold text-gray-900 border-b pb-2">ハンドルバー</h3>
        <div className="grid gap-2 max-h-64 overflow-y-auto">
          {handlebars.map((handlebar) => (
            <button
              key={handlebar.id}
              onClick={() => setHandlebar(handlebar)}
              className={`w-full text-left p-3 rounded-lg border-2 transition-all ${
                config.handlebar?.id === handlebar.id
                  ? 'border-blue-500 bg-blue-50'
                  : 'border-gray-100 hover:border-gray-300 bg-white'
              }`}
            >
              <div className="flex justify-between items-center">
                <div>
                  <span className="font-medium text-gray-900">{handlebar.brand}</span>
                  <span className="text-gray-600 ml-2">{handlebar.model}</span>
                  <span className={`ml-2 px-2 py-0.5 text-xs rounded ${
                    handlebar.type === 'integrated'
                      ? 'bg-purple-100 text-purple-700'
                      : 'bg-gray-100 text-gray-700'
                  }`}>
                    {handlebar.type === 'integrated' ? '一体型' : 'セパレート'}
                  </span>
                </div>
                <div className="text-right">
                  <span className="font-medium text-gray-900">{formatPrice(handlebar.price)}</span>
                  <span className="text-sm text-gray-500 ml-2">{handlebar.weight}g</span>
                </div>
              </div>
            </button>
          ))}
        </div>
        {config.handlebar && (
          <div className="p-3 bg-gray-50 rounded-lg">
            <span className="text-sm text-gray-600 mr-3">幅:</span>
            <div className="inline-flex flex-wrap gap-2">
              {config.handlebar.width.map((width) => (
                <button
                  key={width}
                  onClick={() => setHandlebarWidth(width)}
                  className={`px-3 py-1 rounded border text-sm ${
                    config.handlebarWidth === width
                      ? 'border-blue-500 bg-blue-500 text-white'
                      : 'border-gray-300 bg-white text-gray-700'
                  }`}
                >
                  {width}mm
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Saddle */}
      <div className="space-y-3">
        <h3 className="font-semibold text-gray-900 border-b pb-2">サドル</h3>
        <div className="grid gap-2 max-h-64 overflow-y-auto">
          {saddles.map((saddle) => (
            <button
              key={saddle.id}
              onClick={() => setSaddle(saddle)}
              className={`w-full text-left p-3 rounded-lg border-2 transition-all ${
                config.saddle?.id === saddle.id
                  ? 'border-blue-500 bg-blue-50'
                  : 'border-gray-100 hover:border-gray-300 bg-white'
              }`}
            >
              <div className="flex justify-between items-center">
                <div>
                  <span className="font-medium text-gray-900">{saddle.brand}</span>
                  <span className="text-gray-600 ml-2">{saddle.model}</span>
                </div>
                <div className="text-right">
                  <span className="font-medium text-gray-900">{formatPrice(saddle.price)}</span>
                  <span className="text-sm text-gray-500 ml-2">{saddle.weight}g</span>
                </div>
              </div>
            </button>
          ))}
        </div>
        {config.saddle && (
          <div className="p-3 bg-gray-50 rounded-lg">
            <span className="text-sm text-gray-600 mr-3">幅:</span>
            <div className="inline-flex flex-wrap gap-2">
              {config.saddle.width.map((width) => (
                <button
                  key={width}
                  onClick={() => setSaddleWidth(width)}
                  className={`px-3 py-1 rounded border text-sm ${
                    config.saddleWidth === width
                      ? 'border-blue-500 bg-blue-500 text-white'
                      : 'border-gray-300 bg-white text-gray-700'
                  }`}
                >
                  {width}mm
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Seatpost */}
      <div className="space-y-3">
        <h3 className="font-semibold text-gray-900 border-b pb-2">シートポスト</h3>
        <div className="grid gap-2">
          {seatposts.map((seatpost) => (
            <button
              key={seatpost.id}
              onClick={() => setSeatpost(seatpost)}
              className={`w-full text-left p-3 rounded-lg border-2 transition-all ${
                config.seatpost?.id === seatpost.id
                  ? 'border-blue-500 bg-blue-50'
                  : 'border-gray-100 hover:border-gray-300 bg-white'
              }`}
            >
              <div className="flex justify-between items-center">
                <div>
                  <span className="font-medium text-gray-900">{seatpost.brand}</span>
                  <span className="text-gray-600 ml-2">{seatpost.model}</span>
                </div>
                <div className="text-right">
                  <span className="font-medium text-gray-900">{formatPrice(seatpost.price)}</span>
                  <span className="text-sm text-gray-500 ml-2">{seatpost.weight}g</span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Tires */}
      <div className="space-y-3">
        <h3 className="font-semibold text-gray-900 border-b pb-2">タイヤ</h3>
        <div className="grid gap-2 max-h-64 overflow-y-auto">
          {tires.map((tire) => (
            <button
              key={tire.id}
              onClick={() => setTires(tire)}
              className={`w-full text-left p-3 rounded-lg border-2 transition-all ${
                config.tires?.id === tire.id
                  ? 'border-blue-500 bg-blue-50'
                  : 'border-gray-100 hover:border-gray-300 bg-white'
              }`}
            >
              <div className="flex justify-between items-center">
                <div>
                  <span className="font-medium text-gray-900">{tire.brand}</span>
                  <span className="text-gray-600 ml-2">{tire.model}</span>
                  <span className="text-sm text-gray-500 ml-2">{tire.width}mm</span>
                  {tire.tubeless && (
                    <span className="ml-2 px-2 py-0.5 text-xs rounded bg-green-100 text-green-700">
                      TL対応
                    </span>
                  )}
                </div>
                <div className="text-right">
                  <span className="font-medium text-gray-900">{formatPrice(tire.price)}/本</span>
                  <span className="text-sm text-gray-500 ml-2">{tire.weight}g</span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Bar Tape */}
      <div className="space-y-3">
        <h3 className="font-semibold text-gray-900 border-b pb-2">バーテープ</h3>
        <div className="grid gap-2">
          {barTapes.map((barTape) => (
            <button
              key={barTape.id}
              onClick={() => setBarTape(barTape)}
              className={`w-full text-left p-3 rounded-lg border-2 transition-all ${
                config.barTape?.id === barTape.id
                  ? 'border-blue-500 bg-blue-50'
                  : 'border-gray-100 hover:border-gray-300 bg-white'
              }`}
            >
              <div className="flex justify-between items-center">
                <div>
                  <span className="font-medium text-gray-900">{barTape.brand}</span>
                  <span className="text-gray-600 ml-2">{barTape.model}</span>
                </div>
                <div className="text-right">
                  <span className="font-medium text-gray-900">{formatPrice(barTape.price)}</span>
                  <span className="text-sm text-gray-500 ml-2">{barTape.weight}g</span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
