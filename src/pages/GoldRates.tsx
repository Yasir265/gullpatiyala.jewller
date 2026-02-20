import SectionHeader from '@/components/SectionHeader';
import { TrendingUp, TrendingDown, Clock, RefreshCw } from 'lucide-react';
import { useState, useEffect, useRef } from 'react';

const GoldRates = () => {
  const today = new Date().toLocaleDateString('en-PK', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const INTERVAL = 60 * 1000; // 60 seconds
  const API_KEY = '75907e5b8b7efe6571b071beceef3282'; // Your MetalpriceAPI key
  const API_BASE_URL = 'https://api.metalpriceapi.com/v1/latest';

  const [gold24KGram, setGold24KGram] = useState(44904); // fallback approx today
  const [gold24KTola, setGold24KTola] = useState(523762);
  const [silverGram, setSilverGram] = useState(285);
  const [prevGold24KTola, setPrevGold24KTola] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const isFirstFetch = useRef(true);

  const TOLA_GRAMS = 11.6638; // Pakistan tola
  const TROY_OZ_GRAMS = 31.1034768;

  // const fetchRates = async () => {
  //   setLoading(true);
  //   setError(null);

  //   try {
  //     const url = `${API_BASE_URL}?api_key=${API_KEY}&base=PKR&currencies=XAU,XAG`;
  //     const res = await fetch(url, {
  //       headers: {
  //         'X-API-KEY': API_KEY, // some setups need both query + header; safe
  //       },
  //     });

  //     if (!res.ok) {
  //       throw new Error(`HTTP ${res.status}: ${res.statusText}`);
  //     }

  //     const data = await res.json();

  //     if (!data.success || !data.rates?.XAU) {
  //       throw new Error('Invalid response from API');
  //     }

  //     // If base=PKR, rates.XAU = troy oz per 1 PKR → price per oz = 1 / rates.XAU
  //     const goldOzInPkr = 1 / data.rates.XAU;
  //     const silverOzInPkr = 1 / data.rates.XAG;

  //     const goldGramPkr = goldOzInPkr / TROY_OZ_GRAMS;
  //     const silverGramPkr = silverOzInPkr / TROY_OZ_GRAMS;

  //     const goldTolaPkr = goldGramPkr * TOLA_GRAMS;

  //     const oldTola = gold24KTola;

  //     setGold24KGram(Math.round(goldGramPkr));
  //     setGold24KTola(Math.round(goldTolaPkr));
  //     setSilverGram(Math.round(silverGramPkr));

  //     if (!isFirstFetch.current && oldTola > 0) {
  //       setPrevGold24KTola(oldTola);
  //     }
  //     isFirstFetch.current = false;

  //     console.log('Fetched rates:', { goldTolaPkr, goldGramPkr, silverGramPkr });
  //   } catch (err: any) {
  //     console.error('Fetch error:', err);
  //     setError(`Live rates fetch failed: ${err.message}. Using latest known values.`);
  //   } finally {
  //     setLoading(false);
  //   }
  // };

const fetchRates = async () => {
  setLoading(true);
  setError(null);

  try {
    const url = `${API_BASE_URL}?api_key=${API_KEY}&base=PKR&currencies=XAU,XAG`;
    
    const res = await fetch(url);   // ← header remove kar diya, query param enough hai

    if (!res.ok) {
      throw new Error(`API responded with status ${res.status}`);
    }

    const data = await res.json();

    console.log("Full API response:", data); // ← yeh zaroor dekho browser console mein

    if (!data.success || !data.rates?.XAU || !data.rates?.XAG) {
      throw new Error('Invalid API response - rates missing');
    }

    // Base = PKR → rates.XAU = troy oz per 1 PKR
    const goldPricePerOzPKR = 1 / data.rates.XAU;
    const silverPricePerOzPKR = 1 / data.rates.XAG;

    const goldGramPKR = goldPricePerOzPKR / TROY_OZ_GRAMS;
    const silverGramPKR = silverPricePerOzPKR / TROY_OZ_GRAMS;

    const goldTolaPKR = goldGramPKR * TOLA_GRAMS;

    const oldTola = gold24KTola;

    setGold24KGram(Math.round(goldGramPKR));
    setGold24KTola(Math.round(goldTolaPKR));
    setSilverGram(Math.round(silverGramPKR));

    if (!isFirstFetch.current && oldTola !== null) {
      setPrevGold24KTola(oldTola);
    }
    isFirstFetch.current = false;

  } catch (err: any) {
    console.error("Fetch failed:", err);
    setError(`Live rates nahi load ho paye: ${err.message}. Pehlay saved values use ho rahe hain.`);
  } finally {
    setLoading(false);
  }
};
  useEffect(() => {
    fetchRates();
    const intervalId = setInterval(fetchRates, INTERVAL);
    return () => clearInterval(intervalId);
  }, []);

  const formatPrice = (price: number) => new Intl.NumberFormat('en-PK').format(price);

  if (loading && gold24KTola === 0) {
    return (
      <main className="pt-20">
        <section className="relative py-16 md:py-24 bg-luxury-dark text-center">
          <p className="text-gold text-xl">Loading live gold & silver rates...</p>
        </section>
      </main>
    );
  }

  const changeTola = prevGold24KTola !== null ? gold24KTola - prevGold24KTola : 0;

  const calculateRate = (karat: number, label: string) => {
    const ratio = karat / 24;
    const perGram = Math.round(gold24KGram * ratio);
    const per10Gram = perGram * 10;
    const perTola = Math.round(gold24KTola * ratio);
    const change = Math.round(changeTola * ratio);
    const up = change >= 0;
    return { karat: label, perGram, per10Gram, perTola, change: Math.abs(change), up };
  };

  const rates = [
    calculateRate(24, '24K Pure Gold'),
    calculateRate(22, '22K Gold'),
    calculateRate(21, '21K Gold'),
    calculateRate(18, '18K Gold'),
  ];

  const silverPerGram = silverGram || 285;
  const silverRates = {
    perGram: Math.round(silverPerGram),
    per10Gram: Math.round(silverPerGram * 10),
    perTola: Math.round(silverPerGram * TOLA_GRAMS),
  };

  return (
    <main className="pt-20">
      {/* Hero Banner */}
      <section className="relative py-16 md:py-24 bg-luxury-dark">
        <div className="container mx-auto px-4 text-center">
          <p className="text-gold text-sm uppercase tracking-widest mb-4">Live Rates</p>
          <h1 className="font-heading text-4xl md:text-6xl font-bold text-cream mb-4">
            Today's Gold Rates in Pakistan
          </h1>
          <p className="text-cream/70 text-lg mb-6">{today}</p>
          <div className="flex items-center justify-center gap-2 text-gold">
            <RefreshCw size={16} />
            <span className="text-sm">Rates updated every minute</span>
          </div>
          {/* {error && <p className="text-red-500 mt-4 text-lg font-medium">{error}</p>} */}
        </div>
      </section>

      {/* Rates Table - same as before */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <div className="bg-card rounded-2xl border border-border overflow-hidden shadow-lg">
              <div className="grid grid-cols-5 gap-4 p-4 md:p-6 bg-luxury-dark text-cream text-sm font-semibold">
                <div>Purity</div>
                <div className="text-center">Per Gram</div>
                <div className="text-center hidden sm:block">Per 10 Grams</div>
                <div className="text-center">Per Tola</div>
                <div className="text-center">Change</div>
              </div>

              {rates.map((rate, index) => (
                <div
                  key={rate.karat}
                  className={`grid grid-cols-5 gap-4 p-4 md:p-6 items-center ${
                    index !== rates.length - 1 ? 'border-b border-border' : ''
                  }`}
                >
                  <div className="font-heading font-semibold text-foreground">{rate.karat}</div>
                  <div className="text-center">
                    <span className="text-gold font-bold">₨ {formatPrice(rate.perGram)}</span>
                  </div>
                  <div className="text-center hidden sm:block">
                    <span className="text-foreground">₨ {formatPrice(rate.per10Gram)}</span>
                  </div>
                  <div className="text-center">
                    <span className="text-foreground font-semibold">₨ {formatPrice(rate.perTola)}</span>
                  </div>
                  <div className="text-center flex items-center justify-center gap-1">
                    {rate.change > 0 ? (
                      <>
                        <TrendingUp size={16} className="text-green-500" />
                        <span className="text-green-500">
                          +₨{formatPrice(rate.change)}
                        </span>
                      </>
                    ) : rate.change < 0 ? (
                      <>
                        <TrendingDown size={16} className="text-red-500" />
                        <span className="text-red-500">
                          -₨{formatPrice(rate.change)}
                        </span>
                      </>
                    ) : (
                      <span className="text-muted-foreground">No change</span>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Disclaimer - same */}
            <div className="mt-8 p-6 bg-cream rounded-xl">
              <div className="flex items-start gap-3">
                <Clock size={20} className="text-gold flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-heading font-semibold text-foreground mb-2">Important Note</h4>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    Gold rates are indicative and may vary slightly at different jewellers. 
                    Final rates at Gull Patiyala Jewellers include making charges which vary by design complexity. 
                    For exact pricing, please contact us on WhatsApp or visit our showroom.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Silver Rates - same */}
      <section className="py-16 bg-cream">
        <div className="container mx-auto px-4">
          <SectionHeader
            subtitle="Silver"
            title="Today's Silver Rates"
            description="Current silver prices in Pakistan"
          />
          <div className="max-w-2xl mx-auto">
            <div className="bg-card rounded-xl border border-border p-6">
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <p className="text-muted-foreground text-sm mb-2">Per Gram</p>
                  <p className="text-gold font-bold text-xl">₨ {formatPrice(silverRates.perGram)}</p>
                </div>
                <div>
                  <p className="text-muted-foreground text-sm mb-2">Per 10 Grams</p>
                  <p className="text-foreground font-semibold text-xl">₨ {formatPrice(silverRates.per10Gram)}</p>
                </div>
                <div>
                  <p className="text-muted-foreground text-sm mb-2">Per Tola</p>
                  <p className="text-foreground font-semibold text-xl">₨ {formatPrice(silverRates.perTola)}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA - same */}
      <section className="py-16 md:py-24 bg-luxury-dark">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-cream mb-4">
            Want Live Rate Updates?
          </h2>
          <p className="text-cream/70 mb-8 max-w-xl mx-auto">
            Save our WhatsApp number and message us anytime for the latest gold rates and exclusive offers.
          </p>
          <a
            href="https://wa.me/+923345371671?text=Hi! I would like to get today's gold rates."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-8 py-4 bg-gold text-luxury-black font-semibold rounded-lg hover:bg-gold-light transition-all duration-300"
          >
            Get Live Rates on WhatsApp
          </a>
        </div>
      </section>
    </main>
  );
};

export default GoldRates;


