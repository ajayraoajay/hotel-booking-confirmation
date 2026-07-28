import barcodeIcon from '../../assets/images/icon-barcode.svg'
import { receiptItems } from '../../data/receipt'
import DateBlock from './DateBlock'

function ReceiptCard() {
  return (
    <article className="receipt-paper rounded-[18px] bg-white/90 p-[24px] shadow-[0_22px_34px_rgba(43,38,32,0.12)] ring-1 ring-[hsl(36,22%,86%)]/55 backdrop-blur">
      <div className="font-mono-brand flex justify-between text-[10px] uppercase leading-[1.45] tracking-[0.18em] text-[hsl(33,17%,41%)]">
        <span>Receipt</span>
        <span className="text-right">
          No MS-2026
          <br />
          0421-AH
        </span>
      </div>

      <h2 className="font-display mt-1 text-[22px] leading-none">
        Your stay
      </h2>

      <div className="mt-[10px] border-t border-dashed border-[hsl(36,22%,86%)] pt-[13px]">
        <div className="grid grid-cols-2 gap-4 pb-[13px]">
          <DateBlock label="Check in" date="25 Apr" detail="Saturday · 15:00" />
          <DateBlock label="Check out" date="29 Apr" detail="Wednesday · 11:00" />
        </div>
      </div>

      <div className="border-y border-dashed border-[hsl(36,22%,86%)] py-[10px] text-[13px] leading-[1.62]">
        {receiptItems.map(([label, price]) => (
          <div key={label} className="flex justify-between gap-4">
            <span>{label}</span>
            <span className="font-mono-brand whitespace-nowrap">{price}</span>
          </div>
        ))}
      </div>

      <div className="mt-[12px] border-t border-[hsl(33,15%,15%)] pt-[12px]">
        <div className="flex items-end justify-between">
          <span className="font-mono-brand text-[10px] uppercase tracking-[0.34em] text-[hsl(33,17%,41%)]">
            Total paid
          </span>
          <span className="font-display text-[29px] leading-none">€ 730.40</span>
        </div>
      </div>

      <div className="mt-[18px] flex items-end justify-between">
        <span className="font-mono-brand text-[10px] uppercase tracking-[0.2em] text-[hsl(33,17%,41%)]">
          Paid · Wise · GBP
        </span>
        <img src={barcodeIcon} alt="" aria-hidden="true" className="h-7 w-[93px]" />
      </div>
    </article>
  )
}

export default ReceiptCard
