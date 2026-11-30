/* Learning Center content in all six app languages (public/education.js). Turkish is the source language. */
globalThis.MercekEducationI18n = {
  tr: {
    exChange: "%−4", stripNote: "Gösterilen örnek değerler güncel piyasayı yansıtmaz.",
    metrics: [
      ["Birim fiyat", "Bir adet coin veya tokenın fiyatıdır. Küçük bir sayı, varlığın ucuz olduğunu göstermez."],
      ["Piyasa değeri", "Birim fiyat ile dolaşımdaki miktarın çarpımıdır. Varlığın piyasa büyüklüğünü gösterir."],
      ["24 saatlik hacim", "Veri kaynağının izlediği piyasalarda son 24 saatte bildirilen işlemlerin toplam değeridir."],
      ["Dolaşımdaki arz", "Piyasada dolaşımda olduğu tahmin edilen coin veya token adedidir."],
      ["24 saatlik değişim", "Birim fiyatın 24 saat önceye göre yüzde farkıdır."]
    ],
    extra: [
      ["Oynaklık (volatilite)", "Fiyatın zaman içinde ne kadar değiştiğidir. Bunu anlamak için tek günlük değişim yerine birden fazla günün hareketine bak."],
      ["Likidite", "Bir varlığın fiyatını fazla oynatmadan el değiştirebilmesidir. Geçmiş işlem hacmi, o anda alım ve satım için bekleyen emirlerin derinliğini tek başına göstermez."]
    ],
    safety: [
      ["Kurtarma kelimelerini kimseyle paylaşma", "Cüzdan kurtarma kelimelerini (seed phrase) hiçbir siteye yazma. Destek ekibi olduğunu söyleyen kişilere de gönderme."],
      ["Benzer isimlerde resmî adresi karşılaştır", "İsim ve simge kopyalanabilir. Projenin resmî sayfasındaki ağı ve kontrat adresinin tamamını karşılaştır. Solana tokenlarında mint adresi kullanılır."],
      ["Düşük hacim ve düşük likiditeyi ayrı değerlendir", "Düşük likiditede küçük bir işlem bile fiyatı sert oynatabilir. Bir projenin likiditesinin çekilmesi gibi bir rug pull durumunda ani değer kaybı yaşanabilir. Tek başına düşük hacim dolandırıcılık kanıtı sayılmaz."],
      ["“Garanti kazanç” vaatlerine temkinli yaklaş", "Kesin kâr vaadi, acele ettirme ve önce para gönderme talebi birer uyarı işaretidir."]
    ],
    exampleName: "Eğitim örneği",
    mv: {
      missing: "24 saatlik değişim verisi eksik. Bu süre için fiyatın yönü değerlendirilemiyor.",
      up: "Son 24 saatte fiyat yükselmiş. Hareketin ne kadar sürdüğünü anlamak için daha uzun bir döneme de bak.",
      down: "Son 24 saatte fiyat gerilemiş. Daha düşük birim fiyatı değerlendirirken dolaşımdaki arzı ve piyasa değerini de incele.",
      flat: "Bildirilen 24 saatlik değişim sıfır. Gün içinde fiyat hareket etmiş olabilir."
    },
    act: "Bildirilen 24 saatlik hacim, piyasa değerinin yaklaşık %{n}’i kadar. Bu oran işlem hareketi hakkında fikir verir. Likiditeyi anlamak için bir işlemin fiyatı ne kadar oynatabileceğine de bakılır.",
    actNone: "Hacmi piyasa değeriyle karşılaştırmak için geçerli hacim ve sıfırdan büyük bir piyasa değeri gerekir.",
    sampleBadge: "ÖRNEK VERİ", sampleNote: "Aşağıdaki değerler hayalî bir varlığa aittir ve güncel piyasayı yansıtmaz.",
    all: "Tümü", topics: {basics: "Temel Kavramlar", reading: "Veri Okuma", safety: "Güvenlik", networks: "Piyasa & Ağlar"},
    hub: {
      eyebrow: "ÖĞRENME MERKEZİ", h1: "Kriptoyu adım adım öğren.", lead: "Blokzincir ağlarını tanı, coin karnesindeki verileri yorumla ve temel riskleri fark et.",
      start: "Öğrenmeye başla", search: "Kavram ara", glance: "Başlangıç rotası",
      glanceItems: ["Ağlar ve varlıklar", "Fiyat ve piyasa değeri", "Oynaklık ve likidite", "Güvenlik"],
      filterAria: "Öğrenme merkezinde ara ve filtrele", searchLabel: "Öğrenme merkezinde ara", placeholder: "Örn. market cap, hacim, seed phrase, Solana",
      clear: "Temizle", topicsAria: "Konuya göre filtrele", readFirst: "Önce Şunu Oku", hint: "Bir adım seç. Açıklaması ve coin karnesinde neye bakacağın burada açılır.",
      stepAria: "{n}. adım", stepHeading: "{n}. Adım · {title}", look: "Mercek’te neye bakılır?",
      emptyTitle: "Eşleşen içerik yok", emptyText: "Başka bir kavram yazabilir veya filtreleri temizleyebilirsin.", showAll: "Tüm içerikleri göster",
      netTitle: "Kripto piyasası ve blokzincir ağları",
      netText: "Bitcoin, Ethereum ve Solana farklı blokzincir ağlarıdır. BTC, ETH ve SOL bu ağların kendi varlıklarıdır. Tokenlar bir ağ üzerinde çalışır ve benzer adlarla birden fazla ağda bulunabilir. Bir varlığı incelerken hangi ağa ait olduğunu ve veri kaynağını kontrol et.",
      conceptsTitle: "Temel Kavramlar ve Metrik Rehberi", cgLink: "CoinGecko metrik açıklamaları",
      safetyTitle: "Yeni Başlayanlar İçin Temel Güvenlik Notları", safetyIntro: "Mercek zincir üzerindeki kontratları veya yetkileri doğrulamaz. Aşağıdaki adımlar kendi kontrollerini yapmana yardımcı olur.",
      ethLink: "Ethereum güvenlik rehberi", solLink: "Solana token belgeleri", exampleSummary: "Örnek veri görünümünü dene",
      lessonsTitle: "Uygulamalı okuma notları", mythsTitle: "Yaygın Yanılgılar ve Doğruları", myth: "Yanılgı", truth: "Doğru",
      quizTitle: "Kendini Kontrol Et", quizHint: "Cevabını düşündükten sonra soruyu aç.",
      bridgeTitle: "Şimdi coin karnesinde dene", bridgeText: "Katalogdan bir varlık seç. Karnesinde birim fiyatı, piyasa değerini ve 24 saatlik hacmi bul. Bir alanın verisi eksikse diğer metriklerden o alan için sonuç çıkarma.",
      openCatalog: "Coin kataloğunu aç", shown: "{n} içerik gösteriliyor.", none: "Eşleşen içerik bulunamadı."
    },
    route: [
      ["Kripto ağları nasıl çalışır?", "Ağ, coin ve token arasındaki fark", "Blokzincir ağı işlemlerin kaydını tutar. Coin, kendi ağının yerel varlığıdır. Token ise bir ağ üzerinde oluşturulur.", "Bir varlığın kimliğini anlamak için adına ek olarak hangi ağda çalıştığına bak. Örneğin ETH, Ethereum ağının yerel varlığıdır."],
      ["Fiyat tek başına ne ifade eder?", "Piyasa değeri ve hacim", "Birim fiyat bir coin’in fiyatıdır. Piyasa değeri, bu fiyatın dolaşımdaki arzla çarpımıdır. Hacim, belirli bir sürede gerçekleşen işlemlerin toplam değeridir.", "İki coin’i karşılaştırırken birim fiyatla birlikte piyasa değerine ve 24 saatlik hacme bak. Aynı fiyattaki iki coin’in piyasa değeri farklı olabilir."],
      ["Ani değişimler nasıl yorumlanır?", "Oynaklık ve likidite", "Oynaklık fiyatın ne kadar değiştiğini gösterir. Likidite, bir işlemin fiyatı fazla oynatmadan gerçekleşebilmesidir.", "Son 24 saatlik değişimi daha uzun bir grafikle karşılaştır. Bildirilen işlem hacmini okurken likiditeyi ayrıca değerlendir."],
      ["Kendi güvenliğini nasıl korursun?", "Temel riskler ve yaygın hatalar", "Kurtarma kelimelerini kimseyle paylaşma. Bir token’ın ağını ve adresini projenin resmî kaynağından kontrol et.", "Mercek zincir üstü yetkileri doğrulamaz. Coin karnesindeki kaynak ve veri zamanı, gördüğün bilginin nereden geldiğini anlamana yardımcı olur."]
    ],
    myths: [
      ["Birim fiyat düşükse coin ucuzdur.", "Birim fiyatı dolaşımdaki arz ve piyasa değeriyle birlikte oku. İki varlığın birim fiyatı aynı olsa bile piyasa büyüklükleri farklı olabilir."],
      ["Yüksek hacim varsa işlem her an kolaydır.", "Hacim geçmiş işlemleri, likidite ise bir işlemin fiyatı ne kadar oynatabileceğini anlatır. Likidite sığ olduğunda fiyat sert hareket edebilir. Bir rug pull vakasında likiditenin çekilmesi ani kayba yol açabilir."],
      ["Bir günde yükseldiyse yükseliş sürecektir.", "24 saatlik değişim geçmişi gösterir. Hareketin o güne özgü olup olmadığını anlamak için birkaç dönemi karşılaştır."],
      ["Tokenın adı aynıysa proje de aynıdır.", "Ad ve simge kopyalanabilir. Resmî kaynaktan ağı ve tam kontrat adresini, Solana tokenlarında ise mint adresini karşılaştır."]
    ],
    quiz: [
      ["Aynı fiyatta iki coinin piyasa değeri farklı olabilir mi?", "Evet. Piyasa değeri, fiyat ile dolaşımdaki arzın çarpımıdır. Arzları farklıysa piyasa değerleri de farklı olur."],
      ["24 saatlik hacim o anda likiditeyi tek başına gösterir mi?", "Hayır. Hacim geçmişte gerçekleşen işlemleri ölçer. O anda yapılacak bir işlemin fiyatı ne kadar oynatabileceği likiditeyle ilgilidir."],
      ["Coin bir günde %8 düşmüşse, son hafta boyunca düşmüş müdür?", "Bunu anlamak için haftanın fiyat geçmişine bak. %8 yalnızca son 24 saatteki net değişimi ifade eder."],
      ["Destek ekibi kurtarma kelimelerini isterse ne yaparsın?", "Paylaşma. Mesajdaki bağlantıya tıklama ve gerekiyorsa projenin resmî sitesinden destek kanalını kendin aç."]
    ],
    coin: {
      fields: ["fiyat", "24 saatlik değişim", "piyasa değeri", "24 saatlik hacim", "dolaşımdaki arz", "tam seyreltilmiş değer", "azami arz"],
      flat: "Bildirilen 24 saatlik fark %0. Gün içindeki hareketi görmek için grafiği incele.",
      up: "Bildirilen fiyat son 24 saatte %{n} yükselmiş. Hareketin ne kadar sürdüğünü görmek için daha uzun bir döneme bak.",
      down: "Bildirilen fiyat son 24 saatte %{n} gerilemiş. Hareketin ne kadar sürdüğünü görmek için daha uzun bir döneme bak.",
      ratio: "24 saatlik hacmin piyasa değerine oranı yaklaşık %{n}. Bu oran işlem hareketini özetler. Likiditeyi değerlendirirken emir derinliğini de incelemek gerekir.",
      volume: "Bildirilen 24 saatlik hacim {v}. Hacim geçmiş işlem hareketini gösterir. Fiyatın yönünü okumak için değişim verisi gerekir.",
      cap: "Bildirilen piyasa değeri {v}. Bu metrik varlığın piyasa büyüklüğünü gösterir. Fiyatın yönü için değişim verisini incele.",
      none: "Kısa yorum için 24 saatlik değişim, hacim veya piyasa değeri verisi gerekir.",
      srcSample: "ÖRNEK VERİ · Eğitim amaçlı değerler.", srcStale: "CoinGecko · Son başarılı kayıt, güncel olmayabilir.", srcMarket: "CoinGecko · Piyasa verisi",
      srcPending: "CoinGecko verisi yükleniyor.", srcUnavailable: "CoinGecko bu varlık için piyasa verisi sağlayamadı.",
      title: "{name} için kısa okuma notu", open: "Öğrenme merkezini aç", missing: "Bu kaynakta şu alanlar için veri yok",
      example: "ÖRNEK VERİ · Eğitim örneğini aç", reminder: "Mercek bu varlığı zincir üzerinde doğrulamaz. Bu not yatırım tavsiyesi değildir."
    },
    home: {errTitle: "Piyasa verisi şu anda alınamadı", errText: "Coin kataloğunda arama yapmaya devam edebilirsin.", exampleOpen: "ÖRNEK VERİ · Eğitim örneğini aç"},
    kw: {
      price: "birim fiyat", cap: "piyasa değeri", volume: "işlem hacmi", supply: "arz", change: "değişim yüzde", volatility: "volatilite oynaklık", liquidity: "likidite",
      seed: "kurtarma kelimeleri cüzdan", mint: "kontrat sözleşme adresi", rug: "düşük hacim likidite", guarantee: "garanti kazanç kesin kâr dolandırıcılık", example: "örnek veri arz hacim"
    }
  },
  en: {
    exChange: "−4%", stripNote: "The sample values shown do not reflect the current market.",
    metrics: [
      ["Unit price", "The price of one coin or token. A small number does not mean the asset is cheap."],
      ["Market cap", "The unit price multiplied by the circulating supply. It shows the asset’s market size."],
      ["24-hour volume", "The total value of trades reported over the last 24 hours across the markets the data source tracks."],
      ["Circulating supply", "The estimated number of coins or tokens in circulation on the market."],
      ["24-hour change", "The percentage difference of the unit price compared with 24 hours ago."]
    ],
    extra: [
      ["Volatility", "How much the price changes over time. To understand it, look at the movement over several days instead of a single day’s change."],
      ["Liquidity", "The ability to trade an asset without moving its price much. Past trading volume alone does not show the depth of orders waiting to buy and sell at that moment."]
    ],
    safety: [
      ["Never share your recovery words", "Never type your wallet recovery words (seed phrase) into any website. Do not send them to anyone who claims to be support staff either."],
      ["Compare the official address when names look alike", "Names and icons can be copied. Compare the network and the full contract address on the project’s official page. Solana tokens use a mint address."],
      ["Judge low volume and low liquidity separately", "With low liquidity even a small trade can move the price sharply. If a project’s liquidity is pulled out, as in a rug pull, there can be a sudden loss of value. Low volume alone is not proof of fraud."],
      ["Be wary of “guaranteed profit” promises", "Promises of certain profit, pressure to hurry and requests to send money first are all warning signs."]
    ],
    exampleName: "Learning example",
    mv: {
      missing: "24-hour change data is missing. The price direction cannot be assessed for this period.",
      up: "The price rose over the last 24 hours. To see how long the move lasted, also look at a longer period.",
      down: "The price fell over the last 24 hours. When assessing a lower unit price, also review the circulating supply and the market cap.",
      flat: "The reported 24-hour change is zero. The price may still have moved during the day."
    },
    act: "The reported 24-hour volume is about {n}% of the market cap. This ratio gives an idea of trading activity. To understand liquidity, also look at how much a single trade could move the price.",
    actNone: "To compare volume with market cap, a valid volume and a market cap greater than zero are required.",
    sampleBadge: "SAMPLE DATA", sampleNote: "The values below belong to an imaginary asset and do not reflect the current market.",
    all: "All", topics: {basics: "Basic Concepts", reading: "Reading Data", safety: "Security", networks: "Markets & Networks"},
    hub: {
      eyebrow: "LEARNING CENTER", h1: "Learn crypto step by step.", lead: "Get to know blockchain networks, interpret the data in the coin report card and spot the basic risks.",
      start: "Start learning", search: "Search concepts", glance: "Starting route",
      glanceItems: ["Networks and assets", "Price and market cap", "Volatility and liquidity", "Security"],
      filterAria: "Search and filter in the learning center", searchLabel: "Search the learning center", placeholder: "E.g. market cap, volume, seed phrase, Solana",
      clear: "Clear", topicsAria: "Filter by topic", readFirst: "Read This First", hint: "Pick a step. Its explanation and what to look at in the coin report card open here.",
      stepAria: "Step {n}", stepHeading: "Step {n} · {title}", look: "What to look at in Mercek?",
      emptyTitle: "No matching content", emptyText: "You can type another concept or clear the filters.", showAll: "Show all content",
      netTitle: "The crypto market and blockchain networks",
      netText: "Bitcoin, Ethereum and Solana are different blockchain networks. BTC, ETH and SOL are these networks’ own assets. Tokens run on a network and can exist on more than one network under similar names. When examining an asset, check which network it belongs to and what its data source is.",
      conceptsTitle: "Basic Concepts and Metric Guide", cgLink: "CoinGecko metric explanations",
      safetyTitle: "Basic Security Notes for Beginners", safetyIntro: "Mercek does not verify on-chain contracts or authorities. The steps below help you run your own checks.",
      ethLink: "Ethereum security guide", solLink: "Solana token documentation", exampleSummary: "Try the sample data view",
      lessonsTitle: "Hands-on reading notes", mythsTitle: "Common Misconceptions and the Facts", myth: "Misconception", truth: "Fact",
      quizTitle: "Check Yourself", quizHint: "Think about your answer, then open the question.",
      bridgeTitle: "Now try it in a coin report card", bridgeText: "Pick an asset from the catalog. In its report card find the unit price, the market cap and the 24-hour volume. If the data for a field is missing, do not draw conclusions about that field from the other metrics.",
      openCatalog: "Open the coin catalog", shown: "{n} items shown.", none: "No matching content found."
    },
    route: [
      ["How do crypto networks work?", "The difference between network, coin and token", "A blockchain network keeps the record of transactions. A coin is the native asset of its own network. A token is created on top of a network.", "To understand an asset’s identity, look at which network it runs on in addition to its name. For example, ETH is the native asset of the Ethereum network."],
      ["What does price alone tell you?", "Market cap and volume", "Unit price is the price of one coin. Market cap is this price multiplied by the circulating supply. Volume is the total value of trades over a given period.", "When comparing two coins, look at the market cap and the 24-hour volume together with the unit price. Two coins with the same price can have different market caps."],
      ["How should sudden changes be interpreted?", "Volatility and liquidity", "Volatility shows how much the price changes. Liquidity is the ability to complete a trade without moving the price much.", "Compare the last 24-hour change with a longer chart. When reading the reported trading volume, assess liquidity separately."],
      ["How do you protect your own security?", "Basic risks and common mistakes", "Never share your recovery words. Check a token’s network and address from the project’s official source.", "Mercek does not verify on-chain authorities. The source and data time in the coin report card help you understand where the information you see comes from."]
    ],
    myths: [
      ["A coin is cheap if its unit price is low.", "Read the unit price together with the circulating supply and the market cap. Even if two assets have the same unit price, their market sizes can differ."],
      ["If volume is high, trading is easy at any moment.", "Volume describes past trades, while liquidity describes how much a trade could move the price. When liquidity is shallow, the price can move sharply. In a rug pull, pulling out the liquidity can cause a sudden loss."],
      ["If it rose in a day, the rise will continue.", "The 24-hour change shows the past. Compare several periods to see whether the move was specific to that day."],
      ["If a token has the same name, it is the same project.", "Names and symbols can be copied. Compare the network and the full contract address from the official source, and for Solana tokens the mint address."]
    ],
    quiz: [
      ["Can two coins at the same price have different market caps?", "Yes. Market cap is the price multiplied by the circulating supply. If the supplies differ, the market caps differ too."],
      ["Does 24-hour volume alone show liquidity at that moment?", "No. Volume measures trades that already happened. How much a trade made right now could move the price is a matter of liquidity."],
      ["If a coin fell 8% in a day, has it been falling all week?", "Look at the week’s price history to find out. The 8% only expresses the net change over the last 24 hours."],
      ["What do you do if the support team asks for your recovery words?", "Do not share them. Do not click the link in the message and, if needed, open the support channel yourself from the project’s official site."]
    ],
    coin: {
      fields: ["price", "24-hour change", "market cap", "24-hour volume", "circulating supply", "fully diluted valuation", "max supply"],
      flat: "The reported 24-hour difference is 0%. Check the chart to see the movement during the day.",
      up: "The reported price rose {n}% over the last 24 hours. Look at a longer period to see how long the move lasted.",
      down: "The reported price fell {n}% over the last 24 hours. Look at a longer period to see how long the move lasted.",
      ratio: "The ratio of 24-hour volume to market cap is about {n}%. This ratio summarizes trading activity. When assessing liquidity, order depth also needs to be examined.",
      volume: "The reported 24-hour volume is {v}. Volume shows past trading activity. Change data is needed to read the price direction.",
      cap: "The reported market cap is {v}. This metric shows the asset’s market size. Review the change data for the price direction.",
      none: "A short note needs 24-hour change, volume or market cap data.",
      srcSample: "SAMPLE DATA · Values for learning purposes.", srcStale: "CoinGecko · Last successful record, may not be current.", srcMarket: "CoinGecko · Market data",
      srcPending: "Loading CoinGecko data.", srcUnavailable: "CoinGecko could not provide market data for this asset.",
      title: "Short reading note for {name}", open: "Open the learning center", missing: "This source has no data for these fields",
      example: "SAMPLE DATA · Open the learning example", reminder: "Mercek does not verify this asset on-chain. This note is not investment advice."
    },
    home: {errTitle: "Market data could not be loaded right now", errText: "You can keep searching in the coin catalog.", exampleOpen: "SAMPLE DATA · Open the learning example"},
    kw: {
      price: "unit price", cap: "market cap", volume: "volume 24h trading volume", supply: "circulating supply", change: "24h change percent", volatility: "volatility", liquidity: "liquidity",
      seed: "seed phrase recovery words wallet", mint: "token mint contract address", rug: "rug pull low volume liquidity", guarantee: "guaranteed profit scam fraud", example: "sample data market cap supply volume"
    }
  },
  de: {
    exChange: "−4 %", stripNote: "Die angezeigten Beispielwerte spiegeln den aktuellen Markt nicht wider.",
    metrics: [
      ["Einzelpreis", "Der Preis einer einzelnen Coin oder eines einzelnen Tokens. Eine kleine Zahl bedeutet nicht, dass das Asset billig ist."],
      ["Marktkapitalisierung", "Der Einzelpreis multipliziert mit der umlaufenden Menge. Sie zeigt die Marktgröße des Assets."],
      ["24-Stunden-Volumen", "Der Gesamtwert der Transaktionen, die in den letzten 24 Stunden an den von der Datenquelle beobachteten Märkten gemeldet wurden."],
      ["Umlaufmenge", "Die geschätzte Anzahl der Coins oder Token, die sich am Markt im Umlauf befinden."],
      ["24-Stunden-Veränderung", "Die prozentuale Differenz des Einzelpreises gegenüber vor 24 Stunden."]
    ],
    extra: [
      ["Volatilität", "Wie stark sich der Preis im Zeitverlauf ändert. Um sie zu verstehen, betrachte die Bewegung über mehrere Tage statt die Veränderung an einem einzelnen Tag."],
      ["Liquidität", "Die Fähigkeit, ein Asset zu handeln, ohne den Preis stark zu bewegen. Das vergangene Handelsvolumen allein zeigt nicht die Tiefe der Aufträge, die in diesem Moment zum Kaufen und Verkaufen bereitstehen."]
    ],
    safety: [
      ["Gib deine Wiederherstellungswörter niemals weiter", "Gib die Wiederherstellungswörter deiner Wallet (Seed-Phrase) auf keiner Website ein. Sende sie auch nicht an Personen, die behaupten, zum Support zu gehören."],
      ["Bei ähnlichen Namen die offizielle Adresse vergleichen", "Namen und Symbole lassen sich kopieren. Vergleiche das Netzwerk und die vollständige Vertragsadresse auf der offiziellen Seite des Projekts. Bei Solana-Token wird die Mint-Adresse verwendet."],
      ["Niedriges Volumen und niedrige Liquidität getrennt bewerten", "Bei niedriger Liquidität kann schon ein kleiner Handel den Preis stark bewegen. Wird die Liquidität eines Projekts abgezogen, wie bei einem Rug Pull, kann es zu einem plötzlichen Wertverlust kommen. Niedriges Volumen allein ist kein Beweis für Betrug."],
      ["Sei vorsichtig bei Versprechen von „garantierten Gewinnen“", "Versprechen sicherer Gewinne, Zeitdruck und die Aufforderung, zuerst Geld zu senden, sind Warnzeichen."]
    ],
    exampleName: "Lernbeispiel",
    mv: {
      missing: "Daten zur 24-Stunden-Veränderung fehlen. Die Preisrichtung kann für diesen Zeitraum nicht beurteilt werden.",
      up: "Der Preis ist in den letzten 24 Stunden gestiegen. Um zu sehen, wie lange die Bewegung anhielt, betrachte auch einen längeren Zeitraum.",
      down: "Der Preis ist in den letzten 24 Stunden gefallen. Wenn du einen niedrigeren Einzelpreis beurteilst, prüfe auch die Umlaufmenge und die Marktkapitalisierung.",
      flat: "Die gemeldete 24-Stunden-Veränderung beträgt null. Der Preis kann sich im Tagesverlauf trotzdem bewegt haben."
    },
    act: "Das gemeldete 24-Stunden-Volumen beträgt etwa {n} % der Marktkapitalisierung. Dieses Verhältnis gibt einen Hinweis auf die Handelsaktivität. Um die Liquidität zu verstehen, schaue auch, wie stark ein einzelner Handel den Preis bewegen könnte.",
    actNone: "Um das Volumen mit der Marktkapitalisierung zu vergleichen, braucht es ein gültiges Volumen und eine Marktkapitalisierung größer als null.",
    sampleBadge: "BEISPIELDATEN", sampleNote: "Die folgenden Werte gehören zu einem fiktiven Asset und spiegeln den aktuellen Markt nicht wider.",
    all: "Alle", topics: {basics: "Grundbegriffe", reading: "Daten lesen", safety: "Sicherheit", networks: "Markt & Netzwerke"},
    hub: {
      eyebrow: "LERNZENTRUM", h1: "Lerne Krypto Schritt für Schritt.", lead: "Lerne Blockchain-Netzwerke kennen, deute die Daten im Coin-Bericht und erkenne die grundlegenden Risiken.",
      start: "Mit dem Lernen beginnen", search: "Begriff suchen", glance: "Startroute",
      glanceItems: ["Netzwerke und Assets", "Preis und Marktkapitalisierung", "Volatilität und Liquidität", "Sicherheit"],
      filterAria: "Im Lernzentrum suchen und filtern", searchLabel: "Im Lernzentrum suchen", placeholder: "Z. B. Marktkapitalisierung, Volumen, Seed-Phrase, Solana",
      clear: "Löschen", topicsAria: "Nach Thema filtern", readFirst: "Zuerst lesen", hint: "Wähle einen Schritt. Hier öffnen sich seine Erklärung und der Hinweis, worauf du im Coin-Bericht achten solltest.",
      stepAria: "Schritt {n}", stepHeading: "Schritt {n} · {title}", look: "Worauf achtest du in Mercek?",
      emptyTitle: "Keine passenden Inhalte", emptyText: "Du kannst einen anderen Begriff eingeben oder die Filter löschen.", showAll: "Alle Inhalte anzeigen",
      netTitle: "Der Kryptomarkt und Blockchain-Netzwerke",
      netText: "Bitcoin, Ethereum und Solana sind verschiedene Blockchain-Netzwerke. BTC, ETH und SOL sind die eigenen Assets dieser Netzwerke. Token laufen auf einem Netzwerk und können unter ähnlichen Namen in mehreren Netzwerken existieren. Prüfe bei einem Asset, zu welchem Netzwerk es gehört und welche Datenquelle dahintersteht.",
      conceptsTitle: "Grundbegriffe und Kennzahlen-Leitfaden", cgLink: "Erklärungen der CoinGecko-Kennzahlen",
      safetyTitle: "Grundlegende Sicherheitshinweise für Einsteiger", safetyIntro: "Mercek überprüft keine Verträge oder Berechtigungen auf der Blockchain. Die folgenden Schritte helfen dir, selbst zu prüfen.",
      ethLink: "Ethereum-Sicherheitsleitfaden", solLink: "Solana-Token-Dokumentation", exampleSummary: "Die Ansicht mit Beispieldaten ausprobieren",
      lessonsTitle: "Praxisnahe Lesenotizen", mythsTitle: "Verbreitete Irrtümer und die Fakten", myth: "Irrtum", truth: "Richtig",
      quizTitle: "Dich selbst prüfen", quizHint: "Überlege dir deine Antwort und öffne danach die Frage.",
      bridgeTitle: "Probiere es jetzt im Coin-Bericht aus", bridgeText: "Wähle ein Asset aus dem Katalog. Suche in seinem Bericht den Einzelpreis, die Marktkapitalisierung und das 24-Stunden-Volumen. Fehlen die Daten eines Feldes, schließe aus den anderen Kennzahlen nichts auf dieses Feld.",
      openCatalog: "Coin-Katalog öffnen", shown: "{n} Inhalte angezeigt.", none: "Keine passenden Inhalte gefunden."
    },
    route: [
      ["Wie funktionieren Kryptonetzwerke?", "Der Unterschied zwischen Netzwerk, Coin und Token", "Ein Blockchain-Netzwerk führt das Protokoll der Transaktionen. Eine Coin ist das native Asset ihres eigenen Netzwerks. Ein Token wird auf einem Netzwerk erstellt.", "Um die Identität eines Assets zu verstehen, schaue zusätzlich zum Namen, auf welchem Netzwerk es läuft. ETH ist zum Beispiel das native Asset des Ethereum-Netzwerks."],
      ["Was sagt der Preis allein aus?", "Marktkapitalisierung und Volumen", "Der Einzelpreis ist der Preis einer Coin. Die Marktkapitalisierung ist dieser Preis multipliziert mit der Umlaufmenge. Das Volumen ist der Gesamtwert der Transaktionen in einem bestimmten Zeitraum.", "Wenn du zwei Coins vergleichst, schaue neben dem Einzelpreis auch auf die Marktkapitalisierung und das 24-Stunden-Volumen. Zwei Coins mit demselben Preis können unterschiedliche Marktkapitalisierungen haben."],
      ["Wie deutet man plötzliche Veränderungen?", "Volatilität und Liquidität", "Die Volatilität zeigt, wie stark sich der Preis ändert. Liquidität ist die Möglichkeit, einen Handel abzuschließen, ohne den Preis stark zu bewegen.", "Vergleiche die Veränderung der letzten 24 Stunden mit einem längeren Diagramm. Bewerte beim Lesen des gemeldeten Handelsvolumens die Liquidität gesondert."],
      ["Wie schützt du deine eigene Sicherheit?", "Grundlegende Risiken und häufige Fehler", "Gib deine Wiederherstellungswörter niemals weiter. Prüfe Netzwerk und Adresse eines Tokens über die offizielle Quelle des Projekts.", "Mercek überprüft keine Berechtigungen auf der Blockchain. Quelle und Datenzeitpunkt im Coin-Bericht helfen dir zu verstehen, woher die angezeigte Information stammt."]
    ],
    myths: [
      ["Ist der Einzelpreis niedrig, ist die Coin billig.", "Lies den Einzelpreis zusammen mit der Umlaufmenge und der Marktkapitalisierung. Auch bei gleichem Einzelpreis können zwei Assets unterschiedlich groß sein."],
      ["Bei hohem Volumen ist Handel jederzeit einfach.", "Das Volumen beschreibt vergangene Transaktionen, die Liquidität dagegen, wie stark ein Handel den Preis bewegen könnte. Bei flacher Liquidität kann sich der Preis stark bewegen. Bei einem Rug Pull kann der Abzug der Liquidität zu einem plötzlichen Verlust führen."],
      ["Wenn es an einem Tag gestiegen ist, steigt es weiter.", "Die 24-Stunden-Veränderung zeigt die Vergangenheit. Vergleiche mehrere Zeiträume, um zu sehen, ob die Bewegung nur für diesen Tag typisch war."],
      ["Gleicher Token-Name heißt gleiches Projekt.", "Namen und Symbole lassen sich kopieren. Vergleiche Netzwerk und vollständige Vertragsadresse über die offizielle Quelle, bei Solana-Token die Mint-Adresse."]
    ],
    quiz: [
      ["Können zwei Coins zum gleichen Preis unterschiedliche Marktkapitalisierungen haben?", "Ja. Die Marktkapitalisierung ist der Preis multipliziert mit der Umlaufmenge. Unterscheiden sich die Mengen, unterscheiden sich auch die Marktkapitalisierungen."],
      ["Zeigt das 24-Stunden-Volumen allein die Liquidität in diesem Moment?", "Nein. Das Volumen misst Transaktionen, die bereits stattgefunden haben. Wie stark ein jetzt ausgeführter Handel den Preis bewegen könnte, hängt von der Liquidität ab."],
      ["Wenn eine Coin an einem Tag um 8 % gefallen ist, ist sie dann die ganze Woche gefallen?", "Um das zu erkennen, schau dir die Preisentwicklung der Woche an. Die 8 % drücken nur die Nettoveränderung der letzten 24 Stunden aus."],
      ["Was tust du, wenn das Support-Team nach deinen Wiederherstellungswörtern fragt?", "Gib sie nicht weiter. Klicke nicht auf den Link in der Nachricht und öffne den Support-Kanal bei Bedarf selbst über die offizielle Website des Projekts."]
    ],
    coin: {
      fields: ["Preis", "24-Stunden-Veränderung", "Marktkapitalisierung", "24-Stunden-Volumen", "Umlaufmenge", "vollständig verwässerte Bewertung", "maximale Menge"],
      flat: "Die gemeldete 24-Stunden-Differenz beträgt 0 %. Sieh dir das Diagramm an, um die Bewegung im Tagesverlauf zu erkennen.",
      up: "Der gemeldete Preis ist in den letzten 24 Stunden um {n} % gestiegen. Betrachte einen längeren Zeitraum, um zu sehen, wie lange die Bewegung anhielt.",
      down: "Der gemeldete Preis ist in den letzten 24 Stunden um {n} % gefallen. Betrachte einen längeren Zeitraum, um zu sehen, wie lange die Bewegung anhielt.",
      ratio: "Das Verhältnis von 24-Stunden-Volumen zur Marktkapitalisierung beträgt etwa {n} %. Dieses Verhältnis fasst die Handelsaktivität zusammen. Bei der Beurteilung der Liquidität muss auch die Orderbuch-Tiefe geprüft werden.",
      volume: "Das gemeldete 24-Stunden-Volumen beträgt {v}. Das Volumen zeigt die vergangene Handelsaktivität. Um die Preisrichtung zu lesen, werden Veränderungsdaten benötigt.",
      cap: "Die gemeldete Marktkapitalisierung beträgt {v}. Diese Kennzahl zeigt die Marktgröße des Assets. Prüfe für die Preisrichtung die Veränderungsdaten.",
      none: "Für eine kurze Einschätzung werden Daten zu 24-Stunden-Veränderung, Volumen oder Marktkapitalisierung benötigt.",
      srcSample: "BEISPIELDATEN · Werte zu Lernzwecken.", srcStale: "CoinGecko · Letzter erfolgreicher Eintrag, möglicherweise nicht aktuell.", srcMarket: "CoinGecko · Marktdaten",
      srcPending: "CoinGecko-Daten werden geladen.", srcUnavailable: "CoinGecko konnte für dieses Asset keine Marktdaten liefern.",
      title: "Kurze Lesenotiz zu {name}", open: "Lernzentrum öffnen", missing: "Diese Quelle hat keine Daten für diese Felder",
      example: "BEISPIELDATEN · Lernbeispiel öffnen", reminder: "Mercek überprüft dieses Asset nicht auf der Blockchain. Diese Notiz ist keine Anlageberatung."
    },
    home: {errTitle: "Marktdaten konnten gerade nicht geladen werden", errText: "Du kannst im Coin-Katalog weiter suchen.", exampleOpen: "BEISPIELDATEN · Lernbeispiel öffnen"},
    kw: {
      price: "einzelpreis", cap: "marktkapitalisierung", volume: "handelsvolumen", supply: "umlaufmenge", change: "veränderung prozent", volatility: "volatilität", liquidity: "liquidität",
      seed: "wiederherstellungswörter seed-phrase wallet", mint: "token vertrag adresse mint", rug: "rug pull niedriges volumen liquidität", guarantee: "garantierter gewinn betrug", example: "beispieldaten marktkapitalisierung menge volumen"
    }
  },
  ru: {
    exChange: "−4 %", stripNote: "Показанные примерные значения не отражают текущий рынок.",
    metrics: [
      ["Цена за единицу", "Цена одной монеты или одного токена. Небольшое число не означает, что актив дёшев."],
      ["Рыночная капитализация", "Цена за единицу, умноженная на количество в обращении. Показывает рыночный размер актива."],
      ["Объём за 24 часа", "Общая стоимость сделок, зафиксированных за последние 24 часа на рынках, которые отслеживает источник данных."],
      ["Предложение в обращении", "Оценочное количество монет или токенов, находящихся в обращении на рынке."],
      ["Изменение за 24 часа", "Разница цены за единицу в процентах по сравнению с ценой 24 часа назад."]
    ],
    extra: [
      ["Волатильность", "Насколько сильно цена меняется со временем. Чтобы понять её, смотрите на движение за несколько дней, а не на изменение за один день."],
      ["Ликвидность", "Возможность совершить сделку с активом, не сильно сдвинув цену. Прошлый объём торгов сам по себе не показывает глубину заявок на покупку и продажу в данный момент."]
    ],
    safety: [
      ["Никому не сообщайте слова восстановления", "Не вводите слова восстановления кошелька (seed-фразу) ни на одном сайте. Не отправляйте их и тем, кто называет себя службой поддержки."],
      ["При похожих названиях сверяйте официальный адрес", "Название и значок можно скопировать. Сверьте сеть и полный адрес контракта на официальной странице проекта. У токенов Solana используется mint-адрес."],
      ["Оценивайте низкий объём и низкую ликвидность отдельно", "При низкой ликвидности даже небольшая сделка может резко сдвинуть цену. Если ликвидность проекта выводят, как при rug pull, возможна внезапная потеря стоимости. Низкий объём сам по себе не доказывает мошенничество."],
      ["Осторожно относитесь к обещаниям «гарантированной прибыли»", "Обещание верной прибыли, подгонка со временем и просьба сначала перевести деньги — признаки опасности."]
    ],
    exampleName: "Учебный пример",
    mv: {
      missing: "Нет данных об изменении за 24 часа. Направление цены за этот период оценить нельзя.",
      up: "За последние 24 часа цена выросла. Чтобы понять, как долго шло движение, посмотрите и более длинный период.",
      down: "За последние 24 часа цена снизилась. Оценивая более низкую цену за единицу, изучите также предложение в обращении и рыночную капитализацию.",
      flat: "Сообщаемое изменение за 24 часа равно нулю. В течение дня цена всё же могла двигаться."
    },
    act: "Сообщаемый объём за 24 часа составляет примерно {n} % рыночной капитализации. Это соотношение даёт представление о торговой активности. Чтобы понять ликвидность, посмотрите также, насколько одна сделка может сдвинуть цену.",
    actNone: "Чтобы сравнить объём с рыночной капитализацией, нужны корректный объём и рыночная капитализация больше нуля.",
    sampleBadge: "ПРИМЕРНЫЕ ДАННЫЕ", sampleNote: "Значения ниже относятся к вымышленному активу и не отражают текущий рынок.",
    all: "Все", topics: {basics: "Основные понятия", reading: "Чтение данных", safety: "Безопасность", networks: "Рынок и сети"},
    hub: {
      eyebrow: "ЦЕНТР ОБУЧЕНИЯ", h1: "Изучайте крипто шаг за шагом.", lead: "Познакомьтесь с блокчейн-сетями, учитесь толковать данные в карточке монеты и замечать основные риски.",
      start: "Начать обучение", search: "Найти понятие", glance: "Стартовый маршрут",
      glanceItems: ["Сети и активы", "Цена и рыночная капитализация", "Волатильность и ликвидность", "Безопасность"],
      filterAria: "Поиск и фильтр в центре обучения", searchLabel: "Поиск в центре обучения", placeholder: "Например: рыночная капитализация, объём, seed-фраза, Solana",
      clear: "Очистить", topicsAria: "Фильтр по теме", readFirst: "Сначала прочитайте", hint: "Выберите шаг. Здесь откроется его объяснение и подсказка, на что смотреть в карточке монеты.",
      stepAria: "Шаг {n}", stepHeading: "Шаг {n} · {title}", look: "На что смотреть в Mercek?",
      emptyTitle: "Нет подходящих материалов", emptyText: "Можно ввести другое понятие или очистить фильтры.", showAll: "Показать все материалы",
      netTitle: "Крипторынок и блокчейн-сети",
      netText: "Bitcoin, Ethereum и Solana — разные блокчейн-сети. BTC, ETH и SOL — собственные активы этих сетей. Токены работают в какой-либо сети и под похожими названиями могут существовать в нескольких сетях. Изучая актив, проверяйте, к какой сети он относится и каков источник данных.",
      conceptsTitle: "Основные понятия и руководство по показателям", cgLink: "Пояснения к показателям CoinGecko",
      safetyTitle: "Основные заметки по безопасности для новичков", safetyIntro: "Mercek не проверяет контракты и полномочия в блокчейне. Шаги ниже помогут вам выполнить собственные проверки.",
      ethLink: "Руководство по безопасности Ethereum", solLink: "Документация по токенам Solana", exampleSummary: "Попробовать вид с примерными данными",
      lessonsTitle: "Практические заметки для чтения", mythsTitle: "Распространённые заблуждения и факты", myth: "Заблуждение", truth: "Верно",
      quizTitle: "Проверьте себя", quizHint: "Подумайте над ответом, затем откройте вопрос.",
      bridgeTitle: "Теперь попробуйте в карточке монеты", bridgeText: "Выберите актив в каталоге. В его карточке найдите цену за единицу, рыночную капитализацию и объём за 24 часа. Если данных по какому-то полю нет, не делайте выводов об этом поле по остальным показателям.",
      openCatalog: "Открыть каталог монет", shown: "Показано материалов: {n}.", none: "Подходящих материалов не найдено."
    },
    route: [
      ["Как работают криптосети?", "Разница между сетью, монетой и токеном", "Блокчейн-сеть ведёт учёт транзакций. Монета — собственный актив своей сети. Токен создаётся поверх сети.", "Чтобы понять, что за актив перед вами, смотрите не только на название, но и на то, в какой сети он работает. Например, ETH — собственный актив сети Ethereum."],
      ["Что говорит одна лишь цена?", "Рыночная капитализация и объём", "Цена за единицу — это цена одной монеты. Рыночная капитализация — эта цена, умноженная на предложение в обращении. Объём — общая стоимость сделок за определённый период.", "Сравнивая две монеты, смотрите вместе с ценой за единицу на рыночную капитализацию и объём за 24 часа. У двух монет с одинаковой ценой рыночная капитализация может различаться."],
      ["Как толковать резкие изменения?", "Волатильность и ликвидность", "Волатильность показывает, насколько меняется цена. Ликвидность — возможность совершить сделку, не сильно сдвинув цену.", "Сравните изменение за последние 24 часа с более длинным графиком. Читая сообщаемый объём торгов, оценивайте ликвидность отдельно."],
      ["Как защитить собственную безопасность?", "Основные риски и частые ошибки", "Никому не сообщайте слова восстановления. Проверяйте сеть и адрес токена в официальном источнике проекта.", "Mercek не проверяет полномочия в блокчейне. Источник и время данных в карточке монеты помогают понять, откуда взята информация."]
    ],
    myths: [
      ["Если цена за единицу низкая, монета дешёвая.", "Читайте цену за единицу вместе с предложением в обращении и рыночной капитализацией. Даже при одинаковой цене за единицу рыночный размер двух активов может отличаться."],
      ["Если объём высокий, торговать легко в любой момент.", "Объём описывает прошлые сделки, а ликвидность — насколько сделка может сдвинуть цену. При неглубокой ликвидности цена может резко меняться. При rug pull вывод ликвидности может привести к внезапным потерям."],
      ["Если за день выросло, рост продолжится.", "Изменение за 24 часа показывает прошлое. Сравните несколько периодов, чтобы понять, было ли движение характерно только для этого дня."],
      ["Если у токена то же название, это тот же проект.", "Название и символ можно скопировать. Сверьте сеть и полный адрес контракта по официальному источнику, а у токенов Solana — mint-адрес."]
    ],
    quiz: [
      ["Может ли рыночная капитализация двух монет с одинаковой ценой различаться?", "Да. Рыночная капитализация — это цена, умноженная на предложение в обращении. Если предложение разное, различается и капитализация."],
      ["Показывает ли объём за 24 часа сам по себе ликвидность в данный момент?", "Нет. Объём измеряет уже прошедшие сделки. Насколько сделка, совершённая сейчас, сдвинет цену, зависит от ликвидности."],
      ["Если монета за день упала на 8 %, падала ли она всю неделю?", "Чтобы это понять, посмотрите историю цены за неделю. 8 % выражают лишь чистое изменение за последние 24 часа."],
      ["Что вы сделаете, если служба поддержки попросит слова восстановления?", "Не сообщайте их. Не переходите по ссылке из сообщения и при необходимости сами откройте канал поддержки на официальном сайте проекта."]
    ],
    coin: {
      fields: ["цена", "изменение за 24 часа", "рыночная капитализация", "объём за 24 часа", "предложение в обращении", "полностью разводнённая оценка", "максимальное предложение"],
      flat: "Сообщаемая разница за 24 часа составляет 0 %. Изучите график, чтобы увидеть движение в течение дня.",
      up: "Сообщаемая цена за последние 24 часа выросла на {n} %. Посмотрите более длинный период, чтобы понять, как долго шло движение.",
      down: "Сообщаемая цена за последние 24 часа снизилась на {n} %. Посмотрите более длинный период, чтобы понять, как долго шло движение.",
      ratio: "Отношение объёма за 24 часа к рыночной капитализации составляет примерно {n} %. Это отношение кратко описывает торговую активность. Оценивая ликвидность, нужно также изучить глубину заявок.",
      volume: "Сообщаемый объём за 24 часа — {v}. Объём показывает прошлую торговую активность. Чтобы прочитать направление цены, нужны данные об изменении.",
      cap: "Сообщаемая рыночная капитализация — {v}. Этот показатель отражает рыночный размер актива. Для направления цены изучите данные об изменении.",
      none: "Для краткого комментария нужны данные об изменении за 24 часа, объёме или рыночной капитализации.",
      srcSample: "ПРИМЕРНЫЕ ДАННЫЕ · Значения в учебных целях.", srcStale: "CoinGecko · Последняя успешная запись, может быть неактуальной.", srcMarket: "CoinGecko · Рыночные данные",
      srcPending: "Данные CoinGecko загружаются.", srcUnavailable: "CoinGecko не смог предоставить рыночные данные по этому активу.",
      title: "Краткая заметка для чтения: {name}", open: "Открыть центр обучения", missing: "В этом источнике нет данных по полям",
      example: "ПРИМЕРНЫЕ ДАННЫЕ · Открыть учебный пример", reminder: "Mercek не проверяет этот актив в блокчейне. Эта заметка не является инвестиционной рекомендацией."
    },
    home: {errTitle: "Рыночные данные сейчас не удалось получить", errText: "Вы можете продолжать поиск в каталоге монет.", exampleOpen: "ПРИМЕРНЫЕ ДАННЫЕ · Открыть учебный пример"},
    kw: {
      price: "цена за единицу", cap: "рыночная капитализация", volume: "объём торгов", supply: "предложение", change: "изменение процент", volatility: "волатильность", liquidity: "ликвидность",
      seed: "слова восстановления seed-фраза кошелёк", mint: "токен контракт адрес mint", rug: "rug pull низкий объём ликвидность", guarantee: "гарантированная прибыль мошенничество", example: "примерные данные капитализация предложение объём"
    }
  },
  es: {
    exChange: "−4 %", stripNote: "Los valores de ejemplo mostrados no reflejan el mercado actual.",
    metrics: [
      ["Precio unitario", "El precio de una sola moneda o token. Un número pequeño no indica que el activo sea barato."],
      ["Capitalización de mercado", "El precio unitario multiplicado por el suministro circulante. Muestra el tamaño de mercado del activo."],
      ["Volumen en 24 horas", "El valor total de las operaciones notificadas en las últimas 24 horas en los mercados que sigue la fuente de datos."],
      ["Suministro circulante", "El número estimado de monedas o tokens en circulación en el mercado."],
      ["Variación en 24 horas", "La diferencia porcentual del precio unitario respecto a hace 24 horas."]
    ],
    extra: [
      ["Volatilidad", "Cuánto cambia el precio con el tiempo. Para entenderla, mira el movimiento de varios días en lugar de la variación de un solo día."],
      ["Liquidez", "La capacidad de intercambiar un activo sin mover mucho su precio. El volumen de operaciones pasado, por sí solo, no muestra la profundidad de las órdenes que esperan para comprar y vender en ese momento."]
    ],
    safety: [
      ["No compartas tus palabras de recuperación con nadie", "No escribas las palabras de recuperación de tu cartera (frase semilla) en ningún sitio web. Tampoco se las envíes a quien diga ser del equipo de soporte."],
      ["Con nombres parecidos, compara la dirección oficial", "El nombre y el icono se pueden copiar. Compara la red y la dirección completa del contrato en la página oficial del proyecto. En los tokens de Solana se usa la dirección mint."],
      ["Valora por separado el volumen bajo y la liquidez baja", "Con poca liquidez, incluso una operación pequeña puede mover el precio bruscamente. Si se retira la liquidez de un proyecto, como en un rug pull, puede haber una pérdida repentina de valor. Un volumen bajo por sí solo no es prueba de fraude."],
      ["Desconfía de las promesas de «ganancias garantizadas»", "Las promesas de beneficio seguro, las prisas y las peticiones de enviar dinero primero son señales de alerta."]
    ],
    exampleName: "Ejemplo de aprendizaje",
    mv: {
      missing: "Faltan los datos de variación en 24 horas. No se puede valorar la dirección del precio en este periodo.",
      up: "El precio subió en las últimas 24 horas. Para saber cuánto duró el movimiento, mira también un periodo más largo.",
      down: "El precio bajó en las últimas 24 horas. Al valorar un precio unitario más bajo, revisa también el suministro circulante y la capitalización de mercado.",
      flat: "La variación notificada en 24 horas es cero. Aun así, el precio pudo moverse durante el día."
    },
    act: "El volumen notificado en 24 horas es aproximadamente el {n} % de la capitalización de mercado. Esta proporción da una idea de la actividad de operaciones. Para entender la liquidez, mira también cuánto podría mover el precio una sola operación.",
    actNone: "Para comparar el volumen con la capitalización de mercado hacen falta un volumen válido y una capitalización mayor que cero.",
    sampleBadge: "DATOS DE EJEMPLO", sampleNote: "Los valores siguientes pertenecen a un activo imaginario y no reflejan el mercado actual.",
    all: "Todos", topics: {basics: "Conceptos básicos", reading: "Lectura de datos", safety: "Seguridad", networks: "Mercado y redes"},
    hub: {
      eyebrow: "CENTRO DE APRENDIZAJE", h1: "Aprende cripto paso a paso.", lead: "Conoce las redes blockchain, interpreta los datos de la ficha de la moneda y reconoce los riesgos básicos.",
      start: "Empezar a aprender", search: "Buscar concepto", glance: "Ruta de inicio",
      glanceItems: ["Redes y activos", "Precio y capitalización de mercado", "Volatilidad y liquidez", "Seguridad"],
      filterAria: "Buscar y filtrar en el centro de aprendizaje", searchLabel: "Buscar en el centro de aprendizaje", placeholder: "Ej.: capitalización, volumen, frase semilla, Solana",
      clear: "Borrar", topicsAria: "Filtrar por tema", readFirst: "Lee esto primero", hint: "Elige un paso. Aquí se abre su explicación y qué mirar en la ficha de la moneda.",
      stepAria: "Paso {n}", stepHeading: "Paso {n} · {title}", look: "¿Qué mirar en Mercek?",
      emptyTitle: "No hay contenido coincidente", emptyText: "Puedes escribir otro concepto o borrar los filtros.", showAll: "Mostrar todo el contenido",
      netTitle: "El mercado cripto y las redes blockchain",
      netText: "Bitcoin, Ethereum y Solana son redes blockchain distintas. BTC, ETH y SOL son los activos propios de esas redes. Los tokens funcionan sobre una red y pueden existir en más de una red con nombres parecidos. Al examinar un activo, comprueba a qué red pertenece y cuál es su fuente de datos.",
      conceptsTitle: "Conceptos básicos y guía de métricas", cgLink: "Explicaciones de las métricas de CoinGecko",
      safetyTitle: "Notas básicas de seguridad para principiantes", safetyIntro: "Mercek no verifica los contratos ni las autoridades en la cadena. Los pasos siguientes te ayudan a hacer tus propias comprobaciones.",
      ethLink: "Guía de seguridad de Ethereum", solLink: "Documentación de tokens de Solana", exampleSummary: "Probar la vista con datos de ejemplo",
      lessonsTitle: "Notas prácticas de lectura", mythsTitle: "Errores comunes y la realidad", myth: "Error", truth: "Realidad",
      quizTitle: "Ponte a prueba", quizHint: "Piensa tu respuesta y luego abre la pregunta.",
      bridgeTitle: "Ahora pruébalo en la ficha de una moneda", bridgeText: "Elige un activo del catálogo. En su ficha busca el precio unitario, la capitalización de mercado y el volumen en 24 horas. Si faltan los datos de un campo, no saques conclusiones sobre ese campo a partir de las demás métricas.",
      openCatalog: "Abrir el catálogo de monedas", shown: "Se muestran {n} contenidos.", none: "No se encontró contenido coincidente."
    },
    route: [
      ["¿Cómo funcionan las redes cripto?", "La diferencia entre red, moneda y token", "Una red blockchain lleva el registro de las transacciones. Una moneda es el activo nativo de su propia red. Un token se crea sobre una red.", "Para entender la identidad de un activo, además de su nombre, mira en qué red funciona. Por ejemplo, ETH es el activo nativo de la red Ethereum."],
      ["¿Qué dice el precio por sí solo?", "Capitalización de mercado y volumen", "El precio unitario es el precio de una moneda. La capitalización de mercado es ese precio multiplicado por el suministro circulante. El volumen es el valor total de las operaciones en un periodo determinado.", "Al comparar dos monedas, mira junto con el precio unitario la capitalización de mercado y el volumen en 24 horas. Dos monedas con el mismo precio pueden tener distinta capitalización."],
      ["¿Cómo se interpretan los cambios bruscos?", "Volatilidad y liquidez", "La volatilidad muestra cuánto cambia el precio. La liquidez es la capacidad de completar una operación sin mover mucho el precio.", "Compara la variación de las últimas 24 horas con un gráfico más largo. Al leer el volumen de operaciones notificado, valora la liquidez por separado."],
      ["¿Cómo proteges tu propia seguridad?", "Riesgos básicos y errores comunes", "No compartas tus palabras de recuperación con nadie. Comprueba la red y la dirección de un token en la fuente oficial del proyecto.", "Mercek no verifica las autoridades en la cadena. La fuente y la hora de los datos en la ficha de la moneda te ayudan a entender de dónde viene la información que ves."]
    ],
    myths: [
      ["Si el precio unitario es bajo, la moneda es barata.", "Lee el precio unitario junto con el suministro circulante y la capitalización de mercado. Aunque dos activos tengan el mismo precio unitario, su tamaño de mercado puede ser distinto."],
      ["Si hay mucho volumen, operar es fácil en cualquier momento.", "El volumen describe operaciones pasadas, mientras que la liquidez describe cuánto podría mover el precio una operación. Con liquidez escasa, el precio puede moverse bruscamente. En un rug pull, retirar la liquidez puede causar una pérdida repentina."],
      ["Si subió en un día, la subida continuará.", "La variación en 24 horas muestra el pasado. Compara varios periodos para saber si el movimiento fue propio de ese día."],
      ["Si el token tiene el mismo nombre, es el mismo proyecto.", "El nombre y el símbolo se pueden copiar. Compara la red y la dirección completa del contrato en la fuente oficial y, en los tokens de Solana, la dirección mint."]
    ],
    quiz: [
      ["¿Pueden dos monedas con el mismo precio tener distinta capitalización de mercado?", "Sí. La capitalización es el precio multiplicado por el suministro circulante. Si los suministros difieren, las capitalizaciones también."],
      ["¿El volumen en 24 horas muestra por sí solo la liquidez de ese momento?", "No. El volumen mide operaciones que ya ocurrieron. Cuánto podría mover el precio una operación hecha ahora depende de la liquidez."],
      ["Si una moneda cayó un 8 % en un día, ¿lleva cayendo toda la semana?", "Para saberlo, mira el historial de precios de la semana. El 8 % solo expresa la variación neta de las últimas 24 horas."],
      ["¿Qué haces si el equipo de soporte te pide tus palabras de recuperación?", "No las compartas. No hagas clic en el enlace del mensaje y, si hace falta, abre tú mismo el canal de soporte desde el sitio oficial del proyecto."]
    ],
    coin: {
      fields: ["precio", "variación en 24 horas", "capitalización de mercado", "volumen en 24 horas", "suministro circulante", "valoración totalmente diluida", "suministro máximo"],
      flat: "La diferencia notificada en 24 horas es del 0 %. Examina el gráfico para ver el movimiento durante el día.",
      up: "El precio notificado subió un {n} % en las últimas 24 horas. Mira un periodo más largo para ver cuánto duró el movimiento.",
      down: "El precio notificado bajó un {n} % en las últimas 24 horas. Mira un periodo más largo para ver cuánto duró el movimiento.",
      ratio: "La proporción entre el volumen en 24 horas y la capitalización de mercado es de aproximadamente el {n} %. Esta proporción resume la actividad de operaciones. Al valorar la liquidez también hay que examinar la profundidad de órdenes.",
      volume: "El volumen notificado en 24 horas es {v}. El volumen muestra la actividad de operaciones pasada. Para leer la dirección del precio hacen falta datos de variación.",
      cap: "La capitalización de mercado notificada es {v}. Esta métrica muestra el tamaño de mercado del activo. Para la dirección del precio, revisa los datos de variación.",
      none: "Para una nota breve hacen falta datos de variación en 24 horas, volumen o capitalización de mercado.",
      srcSample: "DATOS DE EJEMPLO · Valores con fines de aprendizaje.", srcStale: "CoinGecko · Último registro correcto, puede no estar actualizado.", srcMarket: "CoinGecko · Datos de mercado",
      srcPending: "Cargando datos de CoinGecko.", srcUnavailable: "CoinGecko no pudo proporcionar datos de mercado para este activo.",
      title: "Nota breve de lectura sobre {name}", open: "Abrir el centro de aprendizaje", missing: "Esta fuente no tiene datos para estos campos",
      example: "DATOS DE EJEMPLO · Abrir el ejemplo de aprendizaje", reminder: "Mercek no verifica este activo en la cadena. Esta nota no es asesoramiento de inversión."
    },
    home: {errTitle: "No se pudieron cargar los datos de mercado ahora mismo", errText: "Puedes seguir buscando en el catálogo de monedas.", exampleOpen: "DATOS DE EJEMPLO · Abrir el ejemplo de aprendizaje"},
    kw: {
      price: "precio unitario", cap: "capitalización de mercado", volume: "volumen de operaciones", supply: "suministro", change: "variación porcentaje", volatility: "volatilidad", liquidity: "liquidez",
      seed: "palabras de recuperación frase semilla cartera", mint: "token contrato dirección mint", rug: "rug pull volumen bajo liquidez", guarantee: "ganancia garantizada estafa fraude", example: "datos de ejemplo capitalización suministro volumen"
    }
  },
  it: {
    exChange: "−4%", stripNote: "I valori di esempio mostrati non riflettono il mercato attuale.",
    metrics: [
      ["Prezzo unitario", "Il prezzo di una singola moneta o di un singolo token. Un numero piccolo non indica che l’asset sia economico."],
      ["Capitalizzazione di mercato", "Il prezzo unitario moltiplicato per l’offerta circolante. Mostra le dimensioni di mercato dell’asset."],
      ["Volume nelle 24 ore", "Il valore totale delle operazioni segnalate nelle ultime 24 ore sui mercati monitorati dalla fonte dei dati."],
      ["Offerta circolante", "Il numero stimato di monete o token in circolazione sul mercato."],
      ["Variazione nelle 24 ore", "La differenza percentuale del prezzo unitario rispetto a 24 ore fa."]
    ],
    extra: [
      ["Volatilità", "Quanto cambia il prezzo nel tempo. Per capirla, guarda il movimento di più giorni invece della variazione di un solo giorno."],
      ["Liquidità", "La possibilità di scambiare un asset senza spostarne molto il prezzo. Il volume di scambi passato, da solo, non mostra la profondità degli ordini in attesa di acquisto e di vendita in quel momento."]
    ],
    safety: [
      ["Non condividere con nessuno le parole di recupero", "Non scrivere le parole di recupero del wallet (seed phrase) in nessun sito. Non inviarle nemmeno a chi dice di far parte dell’assistenza."],
      ["Con nomi simili, confronta l’indirizzo ufficiale", "Nome e icona si possono copiare. Confronta la rete e l’indirizzo completo del contratto sulla pagina ufficiale del progetto. Per i token Solana si usa l’indirizzo mint."],
      ["Valuta separatamente volume basso e liquidità bassa", "Con poca liquidità anche una piccola operazione può spostare bruscamente il prezzo. Se la liquidità di un progetto viene ritirata, come in un rug pull, può verificarsi una perdita improvvisa di valore. Un volume basso da solo non è una prova di frode."],
      ["Diffida delle promesse di «guadagno garantito»", "Promesse di profitto sicuro, pressione a far presto e richieste di inviare prima del denaro sono segnali di allarme."]
    ],
    exampleName: "Esempio didattico",
    mv: {
      missing: "Mancano i dati sulla variazione nelle 24 ore. Per questo periodo non è possibile valutare la direzione del prezzo.",
      up: "Il prezzo è salito nelle ultime 24 ore. Per capire quanto è durato il movimento, guarda anche un periodo più lungo.",
      down: "Il prezzo è sceso nelle ultime 24 ore. Quando valuti un prezzo unitario più basso, esamina anche l’offerta circolante e la capitalizzazione di mercato.",
      flat: "La variazione segnalata nelle 24 ore è zero. Il prezzo potrebbe comunque essersi mosso durante la giornata."
    },
    act: "Il volume segnalato nelle 24 ore è circa il {n}% della capitalizzazione di mercato. Questo rapporto dà un’idea dell’attività di scambio. Per capire la liquidità, guarda anche quanto una singola operazione potrebbe spostare il prezzo.",
    actNone: "Per confrontare il volume con la capitalizzazione di mercato servono un volume valido e una capitalizzazione maggiore di zero.",
    sampleBadge: "DATI DI ESEMPIO", sampleNote: "I valori seguenti appartengono a un asset immaginario e non riflettono il mercato attuale.",
    all: "Tutti", topics: {basics: "Concetti di base", reading: "Lettura dei dati", safety: "Sicurezza", networks: "Mercato e reti"},
    hub: {
      eyebrow: "CENTRO DI APPRENDIMENTO", h1: "Impara le cripto passo dopo passo.", lead: "Conosci le reti blockchain, interpreta i dati della scheda della moneta e riconosci i rischi di base.",
      start: "Inizia a imparare", search: "Cerca un concetto", glance: "Percorso iniziale",
      glanceItems: ["Reti e asset", "Prezzo e capitalizzazione di mercato", "Volatilità e liquidità", "Sicurezza"],
      filterAria: "Cerca e filtra nel centro di apprendimento", searchLabel: "Cerca nel centro di apprendimento", placeholder: "Es.: capitalizzazione, volume, seed phrase, Solana",
      clear: "Cancella", topicsAria: "Filtra per argomento", readFirst: "Leggi prima questo", hint: "Scegli un passo. Qui si aprono la sua spiegazione e cosa guardare nella scheda della moneta.",
      stepAria: "Passo {n}", stepHeading: "Passo {n} · {title}", look: "Cosa guardare in Mercek?",
      emptyTitle: "Nessun contenuto corrispondente", emptyText: "Puoi scrivere un altro concetto o cancellare i filtri.", showAll: "Mostra tutti i contenuti",
      netTitle: "Il mercato cripto e le reti blockchain",
      netText: "Bitcoin, Ethereum e Solana sono reti blockchain diverse. BTC, ETH e SOL sono gli asset propri di queste reti. I token funzionano su una rete e possono esistere su più reti con nomi simili. Quando esamini un asset, controlla a quale rete appartiene e qual è la sua fonte dei dati.",
      conceptsTitle: "Concetti di base e guida alle metriche", cgLink: "Spiegazioni delle metriche di CoinGecko",
      safetyTitle: "Note di sicurezza di base per chi inizia", safetyIntro: "Mercek non verifica i contratti né le autorità on-chain. I passi seguenti ti aiutano a fare i tuoi controlli.",
      ethLink: "Guida alla sicurezza di Ethereum", solLink: "Documentazione sui token Solana", exampleSummary: "Prova la vista con dati di esempio",
      lessonsTitle: "Note pratiche di lettura", mythsTitle: "Falsi miti e verità", myth: "Falso mito", truth: "Verità",
      quizTitle: "Mettiti alla prova", quizHint: "Pensa alla tua risposta, poi apri la domanda.",
      bridgeTitle: "Ora provalo nella scheda di una moneta", bridgeText: "Scegli un asset dal catalogo. Nella sua scheda trova il prezzo unitario, la capitalizzazione di mercato e il volume nelle 24 ore. Se mancano i dati di un campo, non trarre conclusioni su quel campo dalle altre metriche.",
      openCatalog: "Apri il catalogo delle monete", shown: "{n} contenuti mostrati.", none: "Nessun contenuto corrispondente trovato."
    },
    route: [
      ["Come funzionano le reti cripto?", "La differenza tra rete, moneta e token", "Una rete blockchain tiene il registro delle transazioni. Una moneta è l’asset nativo della propria rete. Un token viene creato su una rete.", "Per capire l’identità di un asset, oltre al nome guarda su quale rete funziona. Per esempio, ETH è l’asset nativo della rete Ethereum."],
      ["Cosa dice il prezzo da solo?", "Capitalizzazione di mercato e volume", "Il prezzo unitario è il prezzo di una moneta. La capitalizzazione di mercato è questo prezzo moltiplicato per l’offerta circolante. Il volume è il valore totale delle operazioni in un dato periodo.", "Quando confronti due monete, guarda insieme al prezzo unitario la capitalizzazione di mercato e il volume nelle 24 ore. Due monete con lo stesso prezzo possono avere capitalizzazioni diverse."],
      ["Come si interpretano le variazioni improvvise?", "Volatilità e liquidità", "La volatilità mostra quanto cambia il prezzo. La liquidità è la possibilità di completare un’operazione senza spostare molto il prezzo.", "Confronta la variazione delle ultime 24 ore con un grafico più lungo. Quando leggi il volume di scambi segnalato, valuta la liquidità separatamente."],
      ["Come proteggi la tua sicurezza?", "Rischi di base ed errori comuni", "Non condividere con nessuno le parole di recupero. Controlla la rete e l’indirizzo di un token nella fonte ufficiale del progetto.", "Mercek non verifica le autorità on-chain. La fonte e l’ora dei dati nella scheda della moneta ti aiutano a capire da dove proviene l’informazione che vedi."]
    ],
    myths: [
      ["Se il prezzo unitario è basso, la moneta è economica.", "Leggi il prezzo unitario insieme all’offerta circolante e alla capitalizzazione di mercato. Anche con lo stesso prezzo unitario, due asset possono avere dimensioni di mercato diverse."],
      ["Se il volume è alto, scambiare è facile in ogni momento.", "Il volume descrive le operazioni passate, mentre la liquidità descrive quanto un’operazione potrebbe spostare il prezzo. Con poca liquidità il prezzo può muoversi bruscamente. In un rug pull il ritiro della liquidità può causare una perdita improvvisa."],
      ["Se è salita in un giorno, la salita continuerà.", "La variazione nelle 24 ore mostra il passato. Confronta più periodi per capire se il movimento era specifico di quel giorno."],
      ["Se il token ha lo stesso nome, è lo stesso progetto.", "Nome e simbolo si possono copiare. Confronta la rete e l’indirizzo completo del contratto dalla fonte ufficiale e, per i token Solana, l’indirizzo mint."]
    ],
    quiz: [
      ["Due monete con lo stesso prezzo possono avere capitalizzazioni di mercato diverse?", "Sì. La capitalizzazione è il prezzo moltiplicato per l’offerta circolante. Se le offerte sono diverse, lo sono anche le capitalizzazioni."],
      ["Il volume nelle 24 ore mostra da solo la liquidità di quel momento?", "No. Il volume misura le operazioni già avvenute. Quanto un’operazione fatta ora potrebbe spostare il prezzo dipende dalla liquidità."],
      ["Se una moneta è scesa dell’8% in un giorno, è scesa per tutta la settimana?", "Per capirlo, guarda lo storico dei prezzi della settimana. L’8% esprime solo la variazione netta delle ultime 24 ore."],
      ["Cosa fai se l’assistenza ti chiede le parole di recupero?", "Non condividerle. Non cliccare sul link nel messaggio e, se serve, apri tu stesso il canale di assistenza dal sito ufficiale del progetto."]
    ],
    coin: {
      fields: ["prezzo", "variazione nelle 24 ore", "capitalizzazione di mercato", "volume nelle 24 ore", "offerta circolante", "valutazione completamente diluita", "offerta massima"],
      flat: "La differenza segnalata nelle 24 ore è dello 0%. Esamina il grafico per vedere il movimento durante la giornata.",
      up: "Il prezzo segnalato è salito del {n}% nelle ultime 24 ore. Guarda un periodo più lungo per vedere quanto è durato il movimento.",
      down: "Il prezzo segnalato è sceso del {n}% nelle ultime 24 ore. Guarda un periodo più lungo per vedere quanto è durato il movimento.",
      ratio: "Il rapporto tra volume nelle 24 ore e capitalizzazione di mercato è di circa il {n}%. Questo rapporto riassume l’attività di scambio. Nel valutare la liquidità occorre esaminare anche la profondità degli ordini.",
      volume: "Il volume segnalato nelle 24 ore è {v}. Il volume mostra l’attività di scambio passata. Per leggere la direzione del prezzo servono i dati di variazione.",
      cap: "La capitalizzazione di mercato segnalata è {v}. Questa metrica mostra le dimensioni di mercato dell’asset. Per la direzione del prezzo esamina i dati di variazione.",
      none: "Per una breve nota servono dati su variazione nelle 24 ore, volume o capitalizzazione di mercato.",
      srcSample: "DATI DI ESEMPIO · Valori a scopo didattico.", srcStale: "CoinGecko · Ultimo record riuscito, potrebbe non essere aggiornato.", srcMarket: "CoinGecko · Dati di mercato",
      srcPending: "Caricamento dei dati di CoinGecko.", srcUnavailable: "CoinGecko non ha potuto fornire dati di mercato per questo asset.",
      title: "Breve nota di lettura su {name}", open: "Apri il centro di apprendimento", missing: "Questa fonte non ha dati per questi campi",
      example: "DATI DI ESEMPIO · Apri l’esempio didattico", reminder: "Mercek non verifica questo asset on-chain. Questa nota non è una consulenza finanziaria."
    },
    home: {errTitle: "Al momento non è stato possibile caricare i dati di mercato", errText: "Puoi continuare a cercare nel catalogo delle monete.", exampleOpen: "DATI DI ESEMPIO · Apri l’esempio didattico"},
    kw: {
      price: "prezzo unitario", cap: "capitalizzazione di mercato", volume: "volume di scambi", supply: "offerta", change: "variazione percentuale", volatility: "volatilità", liquidity: "liquidità",
      seed: "parole di recupero seed phrase wallet", mint: "token contratto indirizzo mint", rug: "rug pull volume basso liquidità", guarantee: "guadagno garantito truffa frode", example: "dati di esempio capitalizzazione offerta volume"
    }
  }
};
