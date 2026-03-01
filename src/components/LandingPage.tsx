import { motion } from 'motion/react';
import { Leaf, Sun, Sprout, Heart, ShoppingBag, MapPin, ChevronDown, Star } from 'lucide-react';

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
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="font-serif font-bold text-xl tracking-wider text-stone-900">淡路島8farm</div>
          <button className="bg-emerald-700 hover:bg-emerald-800 text-white px-5 py-2 rounded-full text-sm font-medium transition-colors duration-300 shadow-sm">
            農家直送で購入する
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://picsum.photos/seed/awaji-farm-hero/1920/1080?blur=2" 
            alt="淡路島の畑と空" 
            className="w-full h-full object-cover opacity-90"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-stone-50/90"></div>
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center text-white">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6 drop-shadow-lg">
              淡路島の土と、<br className="hidden md:block" />お日さまだけで育てました。
            </h1>
            <p className="text-lg md:text-xl font-medium mb-10 text-stone-100 max-w-2xl mx-auto leading-relaxed drop-shadow-md">
              農薬も肥料も使わない「自然栽培」。<br />
              兵庫県洲本市から、生命力あふれる野菜をあなたの食卓へ。
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-4 rounded-full text-lg font-bold transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1 flex items-center justify-center gap-2">
                <ShoppingBag className="w-5 h-5" />
                今の季節の野菜を見る
              </button>
            </div>
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2 text-stone-400 animate-bounce"
        >
          <ChevronDown className="w-8 h-8" />
        </motion.div>
      </section>

      {/* Concept Section */}
      <section className="py-24 px-4 bg-stone-50">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div {...fadeInUp}>
            <span className="text-emerald-600 font-bold tracking-widest text-sm uppercase mb-4 block">Our Philosophy</span>
            <h2 className="font-serif text-3xl md:text-4xl font-bold mb-12 leading-relaxed text-stone-900">
              大切な家族には、<br />
              「混じりけのないもの」を食べさせたい。
            </h2>
            <div className="space-y-8 text-lg leading-loose text-stone-600 font-light">
              <p>
                スーパーに並ぶ野菜はきれいだけど、どうやって育ったのか分からない。<br />
                毎日食べるものだからこそ、本当に安心できるものを選びたいですよね。
              </p>
              <p>
                私たちも同じ親として、そう思っていました。<br />
                だからこそ、淡路島8farmは決めました。
              </p>
              <p className="font-serif text-xl text-stone-800 py-4">
                余計なものは足さない。自然の力だけを信じる。<br />
                それが、私たちがたどり着いた「自然栽培」という答えです。
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Product Value Section */}
      <section className="py-24 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          {/* Feature 1 */}
          <div className="flex flex-col md:flex-row items-center gap-12 mb-24">
            <motion.div 
              className="w-full md:w-1/2"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="relative rounded-2xl overflow-hidden shadow-2xl aspect-[4/3]">
                <img 
                  src="https://picsum.photos/seed/vegetable-taste/800/600" 
                  alt="味の濃い野菜" 
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
              </div>
            </motion.div>
            <motion.div 
              className="w-full md:w-1/2"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="flex items-center gap-3 mb-4 text-emerald-600">
                <Sun className="w-6 h-6" />
                <span className="font-bold tracking-wider text-sm">TASTE</span>
              </div>
              <h3 className="font-serif text-3xl font-bold mb-6 text-stone-900">「野菜って、こんなに味がしたんだ」</h3>
              <p className="text-stone-600 leading-relaxed text-lg mb-6">
                肥料で無理に大きくしないから、細胞がぎゅっと詰まっています。
                繊維がきめ細かく、噛むほどに溢れる野菜本来の濃い旨み。
                お子様が「これなら食べる！」と驚くことも少なくありません。
              </p>
            </motion.div>
          </div>

          {/* Feature 2 */}
          <div className="flex flex-col md:flex-row-reverse items-center gap-12">
            <motion.div 
              className="w-full md:w-1/2"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="relative rounded-2xl overflow-hidden shadow-2xl aspect-[4/3]">
                <img 
                  src="https://picsum.photos/seed/healthy-body/800/600" 
                  alt="身体に優しい野菜" 
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
              </div>
            </motion.div>
            <motion.div 
              className="w-full md:w-1/2"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="flex items-center gap-3 mb-4 text-emerald-600">
                <Heart className="w-6 h-6" />
                <span className="font-bold tracking-wider text-sm">HEALTH</span>
              </div>
              <h3 className="font-serif text-3xl font-bold mb-6 text-stone-900">食べたあと、身体が軽くなる感覚。</h3>
              <p className="text-stone-600 leading-relaxed text-lg mb-6">
                農薬も肥料も使わない、大地の恵みだけで育った野菜は、
                とても自然で、優しい味がします。
                毎日食べても飽きない、身体が喜ぶご飯をどうぞ。
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Trust/Profile Section */}
      <section className="py-24 px-4 bg-stone-100 relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
          <div className="absolute right-0 top-0 w-96 h-96 bg-emerald-900 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2"></div>
          <div className="absolute left-0 bottom-0 w-96 h-96 bg-stone-900 rounded-full blur-3xl transform -translate-x-1/2 translate-y-1/2"></div>
        </div>

        <div className="max-w-5xl mx-auto relative z-10">
          <motion.div 
            className="bg-white rounded-3xl p-8 md:p-12 shadow-xl flex flex-col md:flex-row gap-10 items-center"
            {...fadeInUp}
          >
            <div className="w-full md:w-1/3 shrink-0">
              <div className="aspect-[3/4] rounded-2xl overflow-hidden shadow-lg relative group">
                <img 
                  src="https://picsum.photos/seed/farmer-portrait/600/800" 
                  alt="農家さんの写真" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/60 to-transparent p-4">
                  <p className="text-white font-serif font-bold text-lg">淡路島8farm 代表</p>
                </div>
              </div>
            </div>
            <div className="w-full md:w-2/3">
              <div className="flex items-center gap-2 text-stone-500 mb-4">
                <MapPin className="w-5 h-5 text-emerald-600" />
                <span className="text-sm tracking-wide">兵庫県洲本市五色町鮎原吉田</span>
              </div>
              <h2 className="font-serif text-3xl md:text-4xl font-bold mb-6 text-stone-900">
                淡路島の風と土に、<br />育てられています。
              </h2>
              <div className="space-y-4 text-stone-600 leading-relaxed">
                <p>
                  ここは、豊かな水と穏やかな気候に恵まれた場所です。
                </p>
                <p>
                  「自然栽培」は、草取りや虫の管理など、手間ひまがかかります。
                  それでも、この土で育つ野菜の力強さを知っているから、
                  毎日畑に立ち続けています。
                </p>
                <p className="font-medium text-stone-800">
                  私たちが手塩にかけて育てた「我が子」のような野菜たちです。
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Voice Section */}
      <section className="py-24 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <motion.div className="text-center mb-16" {...fadeInUp}>
            <span className="text-emerald-600 font-bold tracking-widest text-sm uppercase mb-3 block">Voice</span>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-stone-900">お客様の声</h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            <motion.div 
              className="bg-stone-50 p-8 rounded-2xl border border-stone-100 relative"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <div className="absolute -top-4 left-8 bg-emerald-100 text-emerald-800 px-4 py-1 rounded-full text-xs font-bold">30代・子育てママ</div>
              <div className="flex gap-1 mb-4 text-yellow-400">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
              </div>
              <p className="text-stone-700 leading-relaxed italic mb-4">
                「人参嫌いだった娘が、8farmさんの人参はポリポリ生で食べました！泥付きで届くのも、土の香りがして嬉しいです。」
              </p>
            </motion.div>

            <motion.div 
              className="bg-stone-50 p-8 rounded-2xl border border-stone-100 relative"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <div className="absolute -top-4 left-8 bg-emerald-100 text-emerald-800 px-4 py-1 rounded-full text-xs font-bold">50代・健康志向の方</div>
              <div className="flex gap-1 mb-4 text-yellow-400">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
              </div>
              <p className="text-stone-700 leading-relaxed italic mb-4">
                「味が濃いので、シンプルな味付けで十分ご馳走になります。箱を開けた瞬間、畑の空気が届いたような気持ちになりました。」
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Offer Section */}
      <section className="py-24 px-4 bg-emerald-50/50">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div {...fadeInUp}>
            <Sprout className="w-12 h-12 text-emerald-600 mx-auto mb-6" />
            <h2 className="font-serif text-3xl md:text-5xl font-bold mb-6 text-stone-900">
              今、一番おいしい野菜を<br />詰め合わせました。
            </h2>
            <p className="text-stone-600 mb-12 text-lg">
              その日の朝に収穫した、旬の野菜を5〜8品目お届けします。<br />
              <span className="text-sm text-stone-500">※内容は季節によって変わります。</span>
            </p>

            <div className="bg-white rounded-3xl shadow-xl overflow-hidden max-w-2xl mx-auto mb-12">
              <div className="aspect-video relative">
                <img 
                  src="https://picsum.photos/seed/vegetable-box/800/450" 
                  alt="野菜セットのイメージ" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-4 py-2 rounded-lg shadow-sm">
                  <span className="text-emerald-800 font-bold text-sm">送料無料キャンペーン中</span>
                </div>
              </div>
              <div className="p-8 md:p-10">
                <h3 className="font-serif text-2xl font-bold mb-4 text-stone-900">季節の自然栽培野菜セット</h3>
                
                <div className="flex flex-col gap-3 mb-8 text-left bg-stone-50 p-6 rounded-xl">
                  <div className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-emerald-100 flex items-center justify-center shrink-0 mt-0.5">
                      <div className="w-2 h-2 rounded-full bg-emerald-600"></div>
                    </div>
                    <span className="text-stone-700 text-sm">初めての方でも安心の「野菜の保存方法・レシピメモ」付き</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-emerald-100 flex items-center justify-center shrink-0 mt-0.5">
                      <div className="w-2 h-2 rounded-full bg-emerald-600"></div>
                    </div>
                    <span className="text-stone-700 text-sm">ご注文を受けてから収穫し、土付きのまま発送します</span>
                  </div>
                </div>

                <button className="w-full bg-emerald-700 hover:bg-emerald-800 text-white py-5 rounded-xl text-xl font-bold transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1">
                  農家直送でお取り寄せする
                </button>
                <p className="mt-4 text-xs text-stone-400">
                  ※天候により発送までお時間をいただく場合がございます
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Closing Section */}
      <section className="relative py-32 px-4 flex items-center justify-center bg-stone-900 text-white overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-40">
           <img 
            src="https://picsum.photos/seed/sunset-farm/1920/1080?blur=4" 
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
            <Leaf className="w-10 h-10 text-emerald-400 mx-auto mb-8 opacity-80" />
            <p className="font-serif text-xl md:text-3xl leading-relaxed mb-10 font-medium">
              あなたの身体を作る毎日の食事が、<br />
              心満たされる時間になりますように。
            </p>
            <p className="text-stone-300 mb-8">
              淡路島の畑から、心を込めてお届けします。
            </p>
            <p className="font-serif text-2xl tracking-widest font-bold">淡路島8farm</p>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-stone-950 text-stone-500 py-12 px-4 text-sm">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="font-serif text-stone-300 text-lg">淡路島8farm</div>
          <div className="flex gap-6">
            <a href="#" className="hover:text-emerald-400 transition-colors">特定商取引法に基づく表記</a>
            <a href="#" className="hover:text-emerald-400 transition-colors">お問い合わせ</a>
            <a href="#" className="hover:text-emerald-400 transition-colors">Instagram</a>
          </div>
          <div className="text-xs">
            &copy; {new Date().getFullYear()} Awajishima 8farm. All Rights Reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
