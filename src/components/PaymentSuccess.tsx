'use client';

type PaymentScreenProps = {
  onNext: () => void;
};

export default function PaymentScreen({ onNext }: PaymentScreenProps) {
  return (
    <div className="max-w-md mx-auto p-6 bg-white rounded-xl shadow-lg">
      <h2 className="text-xl text-blue-600 font-bold mb-4">Complete Payment</h2>
      <p className="mb-4 text-gray-700">
        Your payment has been initiated. Once confirmed on-chain, you can proceed.
      </p>
      <button
        onClick={onNext}
        className="w-full bg-green-600 text-white py-2 rounded"
      >
        Payment Confirmed → Next
      </button>
    </div>
  );
}
