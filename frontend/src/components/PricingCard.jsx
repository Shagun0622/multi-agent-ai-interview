import { FiCheck } from 'react-icons/fi'
import { GiTwoCoins } from 'react-icons/gi'

function PricingCard({ title, price, coins, button, features, popular, disabled, onBuy }) {
    return (
        <article className={`relative flex w-full max-w-[360px] flex-col overflow-hidden rounded-2xl border bg-white p-6 transition hover:-translate-y-0.5 hover:shadow-[0_16px_36px_rgba(0,0,0,.08)] ${popular ? 'border-black shadow-[0_8px_30px_rgba(0,0,0,.08)]' : 'border-slate-200 shadow-sm'}`}>
            {popular && <span className="absolute right-4 top-4 rounded-full bg-black px-2.5 py-1 text-[10px] font-semibold text-white">Popular</span>}
            <h2 className="text-base font-semibold text-slate-900">{title}</h2>
            <div className="mt-4 flex items-end gap-2">
                <span className="text-4xl font-semibold tracking-tight text-black">{price}</span>
                {price !== 'Free' && <span className="pb-1.5 text-xs text-slate-500">INR</span>}
            </div>
            <div className="mt-5 flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 p-3 text-slate-800">
                <GiTwoCoins size={16} className="text-neutral-600" />
                <span className="text-sm font-medium">{coins} Interview Coins</span>
            </div>
            <div className="mt-5 flex-1 space-y-3">
                {features.map((feature) => <div key={feature} className="flex items-start gap-2.5 text-sm text-slate-600"><FiCheck className="mt-0.5 shrink-0 text-black" size={15} /><span>{feature}</span></div>)}
            </div>
            <button disabled={disabled} onClick={onBuy} className={`mt-6 w-full rounded-lg py-2.5 text-sm font-semibold transition ${disabled ? 'cursor-not-allowed border border-slate-200 bg-slate-100 text-slate-400' : popular ? 'bg-black text-white hover:bg-neutral-800' : 'border border-slate-300 bg-white text-slate-900 hover:border-black hover:bg-slate-50'}`}>
                {button}
            </button>
        </article>
    )
}

export default PricingCard
