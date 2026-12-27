export default function Pi({ price }: { price: number }) {
  return (
    <span className="text-xl font-bold text-orange-600">
      π {price.toFixed(2)}
    </span>
  );
}