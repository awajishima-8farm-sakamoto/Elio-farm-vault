import { motion } from 'motion/react';
import { Leaf, Sun, Sprout, Heart, ShoppingBag, MapPin, ChevronDown, Star, MessageCircle } from 'lucide-react';

const LINKS = {
  shop: 'https://8farmcrops.base.shop',
  line: 'https://line.me/R/ti/p/@507ysnit',
  instagram: 'https://www.instagram.com/awajishima_8_farm',
  tiktok: 'https://www.tiktok.com/@awajishima_8_farm',
};

export default function LandingPage() {
  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.6 }
  };

  return (
    <div className="min-h-screen bg-stone-50 text-stone-800 font-sans selection:bg-emerald-100 selection:text-emerald-900">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-md z-50 border-b border-stone-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-14 sm:h-16 flex items-center justify-between">
          <div className="font-serif font-bold text-lg sm:text-xl tracking-wider text-stone-900">淡路島8farm</div>
          <div className="flex items-center gap-2 sm:gap-3">
            <a href={LINKS.line} target="_blank" rel="noopener noreferrer" aria-label="公式LINE" className="bg-[#06C755] hover:bg-[#05b34c] text-white px-3 py-2 sm:px-5 rounded-full text-xs sm:text-sm font-bold transition-colors duration-300 shadow-sm">
              LINE
            </a>
            <a href={LINKS.shop} target="_blank" rel="noopener noreferrer" className="bg-emerald-700 hover:bg-emerald-800 text-white px-4 py-2 sm:px-5 rounded-full text-xs sm:text-sm font-medium transition-colors duration-300 shadow-sm">
              農家直送で購入する
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-[100svh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="/images/awaji-main.webp"
            fetchPriority="high"
            alt="淡路島の花畑と海"
            className="w-full h-full object-cover opacity-90"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/45 to-black/40"></div>
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-5 sm:px-6 text-center text-white pt-14">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h1 className="font-serif text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-4 sm:mb-6 drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]">
              淡路島の大地の恵みのみで<br />ゆっくり大切に育てています
            </h1>
            <p className="text-base sm:text-lg md:text-xl font-medium mb-8 sm:mb-10 text-stone-100 max-w-2xl mx-auto leading-relaxed drop-shadow-[0_2px_6px_rgba(0,0,0,0.8)]">
              農薬も肥料も使わない『自然栽培』<br />
              生命力あふれる野菜をあなたの食卓へ
            </p>
            <div className="flex justify-center">
              <a href={LINKS.shop} target="_blank" rel="noopener noreferrer" className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 sm:px-8 py-3.5 sm:py-4 rounded-full text-base sm:text-lg font-bold transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1 flex items-center justify-center gap-2 w-full sm:w-auto max-w-xs sm:max-w-none">
                <ShoppingBag className="w-5 h-5" />
                今の季節の野菜を見る
              </a>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="absolute bottom-6 sm:bottom-10 left-1/2 transform -translate-x-1/2 text-stone-400 animate-bounce"
        >
          <ChevronDown className="w-7 h-7 sm:w-8 sm:h-8" />
        </motion.div>
      </section>

      {/* Concept Section */}
      <section className="py-16 sm:py-24 px-5 sm:px-6 bg-stone-50">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div {...fadeInUp}>
            <span className="text-emerald-600 font-bold tracking-widest text-xs sm:text-sm uppercase mb-3 sm:mb-4 block">Our Philosophy</span>
            <h2 className="font-serif text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold mb-8 sm:mb-12 leading-relaxed text-stone-900">
              大切な家族には、<br className="sm:hidden" />「混じりけのないもの」を<br className="sm:hidden" />食べさせたい。
            </h2>
            <div className="space-y-6 sm:space-y-8 text-sm sm:text-base md:text-lg leading-loose text-stone-600 font-light text-left sm:text-center">
              <p>
                スーパーに並ぶ野菜はきれいだけど、どうやって育ったのか分からない。
                毎日食べるものだからこそ、本当に安心できるものを選びたいですよね。
              </p>
              <p>
                私たちも同じ親として、そう思っていました。
                だからこそ、淡路島8farmは決めました。
              </p>
              <p className="font-serif text-base sm:text-lg md:text-xl text-stone-800 py-3 sm:py-4 text-center">
                余計なものは足さない。<br className="sm:hidden" />自然の力だけを信じる。<br />
                それが、私たちがたどり着いた<br className="sm:hidden" />「自然栽培」という答えです。
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Product Value Section */}
      <section className="py-16 sm:py-24 px-5 sm:px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          {/* Feature 1 */}
          <div className="flex flex-col md:flex-row items-center gap-6 sm:gap-8 md:gap-12 mb-16 sm:mb-24">
            <motion.div
              className="w-full md:w-1/2"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="relative rounded-2xl overflow-hidden shadow-xl sm:shadow-2xl aspect-[4/3]">
                <img
                  src="/images/awaji-vegetable.webp"
                  loading="lazy"
                  alt="味の濃い野菜"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
              </div>
            </motion.div>
            <motion.div
              className="w-full md:w-1/2"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="flex items-center gap-3 mb-3 sm:mb-4 text-emerald-600">
                <Sun className="w-5 h-5 sm:w-6 sm:h-6" />
                <span className="font-bold tracking-wider text-xs sm:text-sm">TASTE</span>
              </div>
              <h3 className="font-serif text-xl sm:text-2xl md:text-3xl font-bold mb-4 sm:mb-6 text-stone-900">「野菜って、こんなに味がしたんだ」</h3>
              <p className="text-stone-600 leading-relaxed text-sm sm:text-base md:text-lg">
                自然の力のみでゆっくり成長することにより、細胞がぎゅっと詰まっています。
                繊維がきめ細かく、噛むほどに溢れる野菜本来の濃い旨み。
                お子様が「これなら嫌いな野菜も食べられる！」と喜んでいます。
              </p>
            </motion.div>
          </div>

          {/* Feature 2 */}
          <div className="flex flex-col md:flex-row-reverse items-center gap-6 sm:gap-8 md:gap-12">
            <motion.div
              className="w-full md:w-1/2"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="relative rounded-2xl overflow-hidden shadow-xl sm:shadow-2xl aspect-[4/3]">
                <img
                  src="/images/awaji-food.webp"
                  loading="lazy"
                  alt="身体に優しい野菜"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
              </div>
            </motion.div>
            <motion.div
              className="w-full md:w-1/2"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="flex items-center gap-3 mb-3 sm:mb-4 text-emerald-600">
                <Heart className="w-5 h-5 sm:w-6 sm:h-6" />
                <span className="font-bold tracking-wider text-xs sm:text-sm">HEALTH</span>
              </div>
              <h3 className="font-serif text-xl sm:text-2xl md:text-3xl font-bold mb-4 sm:mb-6 text-stone-900">食べたあと、身体が軽くなる感覚。</h3>
              <p className="text-stone-600 leading-relaxed text-sm sm:text-base md:text-lg">
                農薬も肥料も使わない、大地の恵みだけで育った野菜は、
                とても自然で、優しい味がします。
                毎日食べても飽きない、身体が喜ぶご飯をどうぞ。
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Trust/Profile Section */}
      <section className="py-16 sm:py-24 px-5 sm:px-6 bg-stone-100 relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
          <div className="absolute right-0 top-0 w-96 h-96 bg-emerald-900 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2"></div>
          <div className="absolute left-0 bottom-0 w-96 h-96 bg-stone-900 rounded-full blur-3xl transform -translate-x-1/2 translate-y-1/2"></div>
        </div>

        <div className="max-w-5xl mx-auto relative z-10">
          <motion.div
            className="bg-white rounded-2xl sm:rounded-3xl p-6 sm:p-8 md:p-12 shadow-xl flex flex-col md:flex-row gap-6 sm:gap-8 md:gap-10 items-center"
            {...fadeInUp}
          >
            <div className="w-full md:w-1/3 shrink-0">
              <div className="w-full aspect-[4/3] rounded-xl sm:rounded-2xl overflow-hidden shadow-lg relative group">
                <img
                  src="/images/awaji2.webp"
                  loading="lazy"
                  alt="農家さんの写真"
                  className="w-full h-full object-cover object-[62%_50%] group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/60 to-transparent p-3 sm:p-4">
                  <p className="text-white font-serif font-bold text-base sm:text-lg">淡路島の土と気候が育てる畑</p>
                </div>
              </div>
            </div>
            <div className="w-full md:w-2/3">
              <div className="flex items-center gap-2 text-stone-500 mb-3 sm:mb-4">
                <MapPin className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-600" />
                <span className="text-xs sm:text-sm tracking-wide">兵庫県洲本市五色町鮎原吉田</span>
              </div>
              <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold mb-4 sm:mb-6 text-stone-900">
                淡路島の風と土に、<br />育てられています。
              </h2>
              <div className="space-y-3 sm:space-y-4 text-stone-600 leading-relaxed text-sm sm:text-base">
                <p>
                  淡路島の畑には、やわらかな海風とたっぷりの日差しが届きます。
                  この土地の気候と土が、野菜の甘みと香りをゆっくり引き出してくれます。
                </p>
                <p>
                  淡路島8farmでは、農薬も肥料も使わず、土が本来持つ力を生かす自然栽培を続けています。
                  季節ごとの天候や畑の状態に合わせて、草や水分を細かく管理しながら育てています。
                </p>
                <p className="font-medium text-stone-800">
                  この環境だからこそ生まれる、力強くてやさしい味わいを、収穫したてでお届けします。
                </p>
              </div>
            </div>
          </motion.div>
          <motion.div
            className="mt-6 sm:mt-8 bg-white/90 rounded-2xl p-6 sm:p-8 shadow-lg"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <div className="grid grid-cols-1 md:grid-cols-[220px_1fr] gap-6 md:gap-8 items-start">
              <div className="w-full max-w-[260px] mx-auto md:mx-0">
                <div className="rounded-xl overflow-hidden shadow-md">
                  <img
                    src="https://picsum.photos/seed/awaji-farmer-owner/500/620"
                    alt="淡路島8farm 代表の写真"
                    className="w-full h-auto object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <p className="mt-3 text-sm text-stone-500 text-center md:text-left">淡路島8farm 代表</p>
                <p className="mt-1 font-serif text-xl font-bold text-stone-900 text-center md:text-left">阪本昂平</p>
              </div>
              <div>
                <span className="inline-block bg-emerald-100 text-emerald-800 text-xs font-bold px-3 py-1 rounded-full mb-3">
                  農業者紹介
                </span>
                <h3 className="font-serif text-2xl sm:text-3xl font-bold mb-3 text-stone-900">「家族に食べさせたい野菜」を、毎日畑で育てています。</h3>
                <div className="space-y-3 sm:space-y-4 text-stone-700 leading-relaxed text-sm sm:text-base">
                  <p className="font-medium text-stone-800">
                    はじめまして、淡路島8farm代表です。大切な人に安心して食べてもらえる野菜を届けたくて、この畑に立ち続けています。
                  </p>
                  <p>
                    淡路島8farmは、兵庫県洲本市で家族と仲間が力を合わせ、農薬も肥料も使わない自然栽培に取り組んでいます。
                    収量よりも、土の健康と野菜の生命力を優先し、季節の変化に合わせて一株ずつ丁寧に育てています。
                  </p>
                  <p>
                    目指しているのは、箱を開けた瞬間に「この人から買ってよかった」と感じていただける野菜です。
                    お子さまからご年配の方まで、安心して食べられる味を、畑からまっすぐお届けします。
                  </p>
                  <p className="font-serif text-base sm:text-lg text-stone-900">
                    淡路島の風と土の力を、あなたの食卓へ。
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Voice Section */}
      <section className="py-16 sm:py-24 px-5 sm:px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <motion.div className="text-center mb-10 sm:mb-16" {...fadeInUp}>
            <span className="text-emerald-600 font-bold tracking-widest text-xs sm:text-sm uppercase mb-2 sm:mb-3 block">Voice</span>
            <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold text-stone-900">お客様の声</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            <motion.div
              className="bg-stone-50 p-6 sm:p-8 rounded-2xl border border-stone-100 relative"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <div className="absolute -top-3 sm:-top-4 left-6 sm:left-8 bg-emerald-100 text-emerald-800 px-3 sm:px-4 py-1 rounded-full text-xs font-bold">30代・子育てママ</div>
              <div className="flex gap-1 mb-3 sm:mb-4 text-yellow-400 pt-2 sm:pt-0">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
              </div>
              <p className="text-stone-700 leading-relaxed italic text-sm sm:text-base">
                「人参嫌いだった娘が、8farmさんの人参はポリポリ生で食べました！泥付きで届くのも、土の香りがして嬉しいです。」
              </p>
            </motion.div>

            <motion.div
              className="bg-stone-50 p-6 sm:p-8 rounded-2xl border border-stone-100 relative"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <div className="absolute -top-3 sm:-top-4 left-6 sm:left-8 bg-emerald-100 text-emerald-800 px-3 sm:px-4 py-1 rounded-full text-xs font-bold">50代・健康志向の方</div>
              <div className="flex gap-1 mb-3 sm:mb-4 text-yellow-400 pt-2 sm:pt-0">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
              </div>
              <p className="text-stone-700 leading-relaxed italic text-sm sm:text-base">
                「味が濃いので、シンプルな味付けで十分ご馳走になります。箱を開けた瞬間、畑の空気が届いたような気持ちになりました。」
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Offer Section */}
      <section className="py-16 sm:py-24 px-5 sm:px-6 bg-emerald-50/50">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div {...fadeInUp}>
            <Sprout className="w-10 h-10 sm:w-12 sm:h-12 text-emerald-600 mx-auto mb-4 sm:mb-6" />
            <h2 className="font-serif text-2xl sm:text-3xl md:text-5xl font-bold mb-4 sm:mb-6 text-stone-900">
              今、一番おいしい野菜を<br />詰め合わせました。
            </h2>
            <p className="text-stone-600 mb-8 sm:mb-12 text-sm sm:text-base md:text-lg">
              その日の朝に収穫した、旬の野菜を5〜8品目お届けします。<br />
              <span className="text-xs sm:text-sm text-stone-500">※内容は季節によって変わります。</span>
            </p>

            <div className="bg-white rounded-2xl sm:rounded-3xl shadow-xl overflow-hidden max-w-2xl mx-auto mb-8 sm:mb-12">
              <div className="aspect-video relative">
                <img 
                  src="https://images.unsplash.com/photo-1618512496248-a07fe83aa8cb?auto=format&fit=crop&w=1200&q=80" 
                  alt="野菜セットのイメージ"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-3 right-3 sm:top-4 sm:right-4 bg-white/90 backdrop-blur px-3 py-1.5 sm:px-4 sm:py-2 rounded-lg shadow-sm">
                  <span className="text-emerald-800 font-bold text-xs sm:text-sm">送料無料キャンペーン中</span>
                </div>
              </div>
              <div className="p-5 sm:p-8 md:p-10">
                <h3 className="font-serif text-xl sm:text-2xl font-bold mb-3 sm:mb-4 text-stone-900">季節の自然栽培野菜セット</h3>

                <div className="flex flex-col gap-2.5 sm:gap-3 mb-6 sm:mb-8 text-left bg-stone-50 p-4 sm:p-6 rounded-xl">
                  <div className="flex items-start gap-2.5 sm:gap-3">
                    <div className="w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-emerald-100 flex items-center justify-center shrink-0 mt-0.5">
                      <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-emerald-600"></div>
                    </div>
                    <span className="text-stone-700 text-xs sm:text-sm">初めての方でも安心の「野菜の保存方法・レシピメモ」付き</span>
                  </div>
                  <div className="flex items-start gap-2.5 sm:gap-3">
                    <div className="w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-emerald-100 flex items-center justify-center shrink-0 mt-0.5">
                      <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-emerald-600"></div>
                    </div>
                    <span className="text-stone-700 text-xs sm:text-sm">ご注文を受けてから収穫し、土付きのまま発送します</span>
                  </div>
                </div>

                <a href={LINKS.shop} target="_blank" rel="noopener noreferrer" className="block text-center w-full bg-emerald-700 hover:bg-emerald-800 text-white py-4 sm:py-5 rounded-xl text-base sm:text-xl font-bold transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1">
                  農家直送でお取り寄せする
                </a>
                <p className="mt-3 sm:mt-4 text-xs text-stone-400">
                  ※天候により発送までお時間をいただく場合がございます
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Follow Section */}
      <section className="py-16 sm:py-20 px-5 sm:px-6 bg-white">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div {...fadeInUp}>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold mb-3 sm:mb-4 text-stone-900">畑とつながる</h2>
            <p className="text-stone-600 mb-6 sm:mb-8 text-sm sm:text-base">お問い合わせは公式LINEからどうぞ。</p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
              <a
                href={LINKS.line}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#06C755] hover:bg-[#05b34c] text-white py-4 px-5 rounded-xl text-base font-bold transition-colors duration-300 shadow-md flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-5 h-5" />
                公式LINE
              </a>
              <a
                href={LINKS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#C13584] hover:bg-[#a52d70] text-white py-4 px-5 rounded-xl text-base font-bold transition-colors duration-300 shadow-md flex items-center justify-center gap-2"
              >
                <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current" aria-hidden="true">
                  <path d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2Zm0 1.5A4.25 4.25 0 0 0 3.5 7.75v8.5a4.25 4.25 0 0 0 4.25 4.25h8.5a4.25 4.25 0 0 0 4.25-4.25v-8.5a4.25 4.25 0 0 0-4.25-4.25h-8.5Zm8.9 2.2a1.1 1.1 0 1 1 0 2.2 1.1 1.1 0 0 1 0-2.2ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 1.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7Z" />
                </svg>
                Instagram
              </a>
              <a
                href={LINKS.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-stone-900 hover:bg-stone-700 text-white py-4 px-5 rounded-xl text-base font-bold transition-colors duration-300 shadow-md flex items-center justify-center gap-2"
              >
                <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current" aria-hidden="true">
                  <path d="M14.2 2h2.7c.2 1 .8 2 1.6 2.8.8.8 1.8 1.3 2.9 1.5V9a8 8 0 0 1-4.3-1.3v7.1a5.8 5.8 0 1 1-5.8-5.8h.7v2.8h-.7a3 3 0 1 0 3 3V2Z" />
                </svg>
                TikTok
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Closing Section */}
      <section className="relative py-20 sm:py-32 px-5 sm:px-6 flex items-center justify-center bg-stone-900 text-white overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-40">
           <img
            src="/images/sunset1.webp"
            loading="lazy"
            alt="夕暮れの畑"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="relative z-10 max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 text-emerald-200 mb-6 sm:mb-8">
              <Sun className="w-4 h-4" />
              <span className="text-xs sm:text-sm tracking-widest uppercase">Awajishima 8farm</span>
            </div>
            <p className="font-serif text-lg sm:text-xl md:text-3xl leading-relaxed mb-8 sm:mb-10 font-medium">
              あなたの身体を作る毎日の食事が、<br />
              心満たされる時間になりますように。
            </p>
            <p className="text-stone-300 mb-6 sm:mb-8 text-sm sm:text-base">
              淡路島の畑から、心を込めてお届けします。
            </p>
            <p className="font-serif text-xl sm:text-2xl tracking-widest font-bold">淡路島8farm</p>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-stone-950 text-stone-500 py-8 sm:py-12 px-5 sm:px-6 text-sm">
        <div className="max-w-6xl mx-auto flex flex-col items-center gap-5 sm:gap-6 md:flex-row md:justify-between">
          <div className="flex flex-col items-center md:items-start gap-3">
            <div className="font-serif text-stone-300 text-lg">淡路島8farm</div>
            <div className="flex items-center gap-3">
              <a
                href={LINKS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-9 h-9 rounded-full bg-stone-800 hover:bg-emerald-700 transition-colors flex items-center justify-center"
              >
                <svg viewBox="0 0 24 24" className="w-4.5 h-4.5 text-white fill-current" aria-hidden="true">
                  <path d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2Zm0 1.5A4.25 4.25 0 0 0 3.5 7.75v8.5a4.25 4.25 0 0 0 4.25 4.25h8.5a4.25 4.25 0 0 0 4.25-4.25v-8.5a4.25 4.25 0 0 0-4.25-4.25h-8.5Zm8.9 2.2a1.1 1.1 0 1 1 0 2.2 1.1 1.1 0 0 1 0-2.2ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 1.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7Z" />
                </svg>
              </a>
              <a
                href={LINKS.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TikTok"
                className="w-9 h-9 rounded-full bg-stone-800 hover:bg-emerald-700 transition-colors flex items-center justify-center"
              >
                <svg viewBox="0 0 24 24" className="w-4.5 h-4.5 text-white fill-current" aria-hidden="true">
                  <path d="M14.2 2h2.7c.2 1 .8 2 1.6 2.8.8.8 1.8 1.3 2.9 1.5V9a8 8 0 0 1-4.3-1.3v7.1a5.8 5.8 0 1 1-5.8-5.8h.7v2.8h-.7a3 3 0 1 0 3 3V2Z" />
                </svg>
              </a>
              <a
                href={LINKS.line}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LINE"
                className="w-9 h-9 rounded-full bg-stone-800 hover:bg-emerald-700 transition-colors flex items-center justify-center"
              >
                <span className="text-white text-[10px] font-bold" aria-hidden="true">LINE</span>
              </a>
            </div>
          </div>
          <div className="flex flex-wrap justify-center gap-4 sm:gap-6 text-xs sm:text-sm">
            <a href={`${LINKS.shop}/law`} target="_blank" rel="noopener noreferrer" className="hover:text-emerald-400 transition-colors">特定商取引法に基づく表記</a>
            <a href={LINKS.line} target="_blank" rel="noopener noreferrer" className="hover:text-emerald-400 transition-colors">お問い合わせ</a>
          </div>
          <div className="text-xs">
            &copy; {new Date().getFullYear()} Awajishima 8farm. All Rights Reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
