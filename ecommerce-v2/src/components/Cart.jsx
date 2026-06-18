import { useMemo } from "react";

export default function Cart({
  cartItems,
  isOpen,
  onClose,
  onIncrease,
  onDecrease,
  onRemove,
  stockLimitMap
}) {
  const totalQuantity = useMemo(() => {
    return cartItems.reduce((sum, item) => sum + item.quantity, 0);
  }, [cartItems]);

  const totalPrice = useMemo(() => {
    return cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  }, [cartItems]);

  return (
    <>
      {/* overlay */}
      <div
        onClick={onClose}
        className={
          "fixed inset-0 z-40 transition-opacity duration-300 " +
          (isOpen
            ? "bg-black/50 opacity-100 pointer-events-auto"
            : "bg-black/0 opacity-0 pointer-events-none")
        }
      ></div>

      {/* drawer */}
      <div
        className={
          "fixed top-0 right-0 z-50 h-full w-full max-w-md bg-white shadow-2xl transform transition-transform duration-300 flex flex-col " +
          (isOpen ? "translate-x-0" : "translate-x-full")
        }
      >
        {/* header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-200">
          <h3 className="text-lg font-extrabold text-gray-900">
            Sepetim ({totalQuantity} Ürün)
          </h3>
          <button
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors text-gray-500 hover:text-gray-700 cursor-pointer"
          >
            ✕
          </button>
        </div>

        {/* item list */}
        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-3">
          {cartItems.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center py-16">
              <span className="text-5xl mb-4">🛒</span>
              <p className="text-gray-500 font-semibold">Sepetiniz şu anda boş.</p>
              <p className="text-xs text-gray-400 mt-1">
                Alışverişe başlamak için ürünlerin üzerindeki + butonuna tıklayın.
              </p>
            </div>
          ) : (
            cartItems.map((item) => {
              const stockLimit = stockLimitMap?.[item.id] ?? Infinity;
              const isAtMaxStock = item.quantity >= stockLimit;
              const isAtMinStock = item.quantity <= 1;

              return (
                <div
                  key={item.id}
                  className="flex items-start gap-3 p-3 bg-gray-50 rounded-xl border border-gray-100"
                >
                  {/* product info */}
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-gray-800 truncate">
                      {item.title}
                    </p>
                    <p className="text-xs text-gray-500 mt-0.5">
                      {item.price.toFixed(2)} TL
                    </p>

                    {/* quantity controls */}
                    <div className="flex items-center gap-2 mt-2">
                      <button
                        onClick={() => onDecrease(item.id)}
                        disabled={isAtMinStock}
                        className={
                          "w-7 h-7 flex items-center justify-center rounded-lg text-sm font-bold transition-colors cursor-pointer " +
                          (isAtMinStock
                            ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                            : "bg-white border border-gray-300 text-gray-700 hover:bg-red-50 hover:border-red-300 hover:text-red-500")
                        }
                      >
                        −
                      </button>
                      <span className="w-8 text-center text-sm font-bold text-gray-900">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => onIncrease(item.id)}
                        disabled={isAtMaxStock}
                        className={
                          "w-7 h-7 flex items-center justify-center rounded-lg text-sm font-bold transition-colors cursor-pointer " +
                          (isAtMaxStock
                            ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                            : "bg-white border border-gray-300 text-gray-700 hover:bg-green-50 hover:border-green-300 hover:text-green-500")
                        }
                      >
                        +
                      </button>

                      {/* stock warning */}
                      {isAtMaxStock && stockLimit > 0 && (
                        <span className="text-[10px] text-red-500 font-semibold ml-1">
                          Stok kalmadı
                        </span>
                      )}
                    </div>
                  </div>

                  {/* right side: line total + remove */}
                  <div className="flex flex-col items-end gap-2 shrink-0">
                    <span className="text-sm font-extrabold text-gray-900 whitespace-nowrap">
                      {(item.price * item.quantity).toFixed(2)} TL
                    </span>
                    <button
                      onClick={() => onRemove(item.id)}
                      className="text-[11px] font-semibold text-red-400 hover:text-red-600 transition-colors cursor-pointer"
                    >
                      Sil
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* checkout footer */}
        {cartItems.length > 0 && (
          <div className="border-t border-gray-200 px-5 py-4 bg-white space-y-3">
            {/* subtotal */}
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-500 font-medium">Ara Toplam</span>
              <span className="font-bold text-gray-900">
                {totalPrice.toFixed(2)} TL
              </span>
            </div>

            {/* divider */}
            <div className="border-t border-gray-100"></div>

            {/* grand total */}
            <div className="flex items-center justify-between">
              <span className="text-base font-extrabold text-gray-900">
                Genel Toplam
              </span>
              <span className="text-lg font-extrabold text-red-600">
                {totalPrice.toFixed(2)} TL
              </span>
            </div>

            {/* checkout button */}
            <button className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-3.5 rounded-xl transition-all shadow-sm cursor-pointer active:scale-[0.98] text-sm tracking-wide">
              Alışverişi Tamamla
            </button>
          </div>
        )}
      </div>
    </>
  );
}
