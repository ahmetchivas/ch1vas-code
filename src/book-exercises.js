/* ==================================================================
   Ch1vas Code — Web Tabanlı Uygulama Geliştirme 11 (MEB)
   "Sıra Sizde" uygulamaları (ünite sonu / konu içi alıştırmalar).
   Each exercise is a ready-to-run HTML page. Labels show the book
   page and the exercise number on that page: "Page 60 · Exercise 2".
   Unit 6 (ASP.NET Core / C#) and research-only tasks are not pages.
================================================================== */

const IMG = (seed, w, h) => `https://picsum.photos/seed/ch1vas-${seed}/${w}/${h}`;
const BS = 'https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist';

export const BOOK_EXERCISES = [
  /* ---------------- HTML5 (Unit 3) ---------------- */
  {
    key: 'h1',
    unit: 'html',
    page: 47,
    title: 'HTML5 iskeleti – htmletiketi.html',
    code: `<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="UTF-8">
  <title>HTML5 İskeleti</title>
</head>
<body>
  <h1>HTML5 İskeleti</h1>
  <p>Bu sayfa metin editöründe HTML5 iskeleti yazılarak oluşturuldu.</p>
  <p>Dosya adı: htmletiketi.html</p>
</body>
</html>`,
  },
  {
    key: 'h2',
    unit: 'html',
    page: 49,
    title: 'Meta bilgileri – açıklama, anahtar kelime, yazar',
    code: `<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="UTF-8">
  <meta name="description" content="Web Tabanlı Uygulama Geliştirme 11 – meta etiketleri örneği">
  <meta name="keywords" content="HTML, meta, web tasarımı, Ch1vas Code">
  <meta name="author" content="Öğrenci">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="theme-color" content="#2563eb">
  <title>Meta Etiketleri</title>
</head>
<body>
  <h1>Meta Etiketleri</h1>
  <p>Bu sayfanın &lt;head&gt; bölümüne açıklama, anahtar kelime, yazar ve görüntü alanı meta verileri eklendi.</p>
  <p>Meta bilgileri tarayıcıda görünmez; arama motorları ve tarayıcılar için bilgi taşır.</p>
</body>
</html>`,
  },
  {
    key: 'h3',
    unit: 'html',
    page: 55,
    title: 'script etiketi – Merhaba Dünya ve noscript',
    code: `<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="UTF-8">
  <title>script etiketi</title>
</head>
<body>
  <h1>script ve noscript etiketleri</h1>
  <!-- Aşağıdaki script kodu sayfaya yazı yazar -->
  <script>
    document.write("Merhaba Dünya");
  </script>
  <noscript>Tarayıcınız JavaScript desteklemiyor.</noscript>
  <p>Sayfa kaynak kodunda &lt;script&gt; etiketi kullanılmıştır.</p>
</body>
</html>`,
  },
  {
    key: 'h4',
    unit: 'html',
    page: 56,
    title: 'Başlık etiketleri h1 – h6',
    code: `<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="UTF-8">
  <title>Başlık Etiketleri</title>
</head>
<body>
  <h1>1. Seviye Başlık (h1)</h1>
  <h2>2. Seviye Başlık (h2)</h2>
  <h3>3. Seviye Başlık (h3)</h3>
  <h4>4. Seviye Başlık (h4)</h4>
  <h5>5. Seviye Başlık (h5)</h5>
  <h6>6. Seviye Başlık (h6)</h6>
  <p>Başlık etiketleri içerik yapısını belirler; h1 sayfanın ana başlığıdır.</p>
</body>
</html>`,
  },
  {
    key: 'h5',
    unit: 'html',
    page: 60,
    title: 'b ve strong etiketleri',
    code: `<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="UTF-8">
  <title>b ve strong</title>
</head>
<body>
  <p><b>Bu metin kalın yazılmıştır.</b> (b etiketi sadece görünümü değiştirir.)</p>
  <p><strong>Bu metin çok önemlidir.</strong> (strong etiketi anlam da katar.)</p>
  <p><b>HTML</b>, <b>nroff</b> gibi metinler b etiketiyle kalınlaştırıldı.</p>
  <p><strong>Uyarı:</strong> Bu bilgi arama motorları için önemlidir.</p>
</body>
</html>`,
  },
  {
    key: 'h6',
    unit: 'html',
    page: 60,
    title: 'i ve em etiketleri',
    code: `<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="UTF-8">
  <title>i ve em</title>
</head>
<body>
  <p><i>HTML, nroff</i> : Eğik yazılmış metin (i etiketi).</p>
  <p><em>HTML, nroff</em> : Vurgulanan metin (em etiketi).</p>
  <p><i>Yunus Emre</i> bir eser adıdır; görünüm eğiktir.</p>
  <p><em>Buraya dikkat!</em> em etiketi metne vurgu ekler.</p>
</body>
</html>`,
  },
  {
    key: 'h7',
    unit: 'html',
    page: 61,
    title: 'u ve ins etiketleri',
    code: `<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="UTF-8">
  <title>u ve ins</title>
</head>
<body>
  <p><u>Ya nice okumaktır</u> (u etiketi: altı çizili görünüm)</p>
  <p><ins>Türkçesi varken</ins> (ins etiketi: sonradan eklenen metin)</p>
  <p><i><b>Yunus Emre</b></i></p>
  <p>Görsel olarak u ve ins etiketlerinin ikisi de altı çizili gösterir. ins etiketi anlamsaldır.</p>
</body>
</html>`,
  },
  {
    key: 'h8',
    unit: 'html',
    page: 61,
    title: 'small etiketi – küçük metin',
    code: `<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="UTF-8">
  <title>small etiketi</title>
</head>
<body>
  <p>Bu metin normal büyüklükte yazılmıştır.</p>
  <p><small>Bu metin small etiketi içinde küçük yazılmıştır.</small></p>
  <p>Fiyat: 250 TL <small>(KDV dahildir)</small></p>
</body>
</html>`,
  },
  {
    key: 'h9',
    unit: 'html',
    page: 62,
    title: 'pre etiketi – boşlukları koruma',
    code: `<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="UTF-8">
  <title>pre etiketi</title>
</head>
<body>
  <p>Normal paragrafta     fazla    boşluklar    tek boşluğa iner.</p>
  <pre>
Bu metin pre etiketi içinde.
    Girintiler   ve
        boşluklar aynen korunur.
  </pre>
  <pre>
  * * *
 *     *
*       *
  * * *
  </pre>
</body>
</html>`,
  },
  {
    key: 'h10',
    unit: 'html',
    page: 62,
    title: 'del etiketi – üstü çizili metin',
    code: `<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="UTF-8">
  <title>del etiketi</title>
</head>
<body>
  <p>Türkçesi varken <del>İngilizcesini kullanmak</del></p>
  <p>Eski fiyat: <del>300 TL</del> &nbsp; Yeni fiyat: <ins>250 TL</ins></p>
  <p><del>Silinen bilgi</del> del etiketiyle üstü çizilerek gösterilir.</p>
</body>
</html>`,
  },
  {
    key: 'h11',
    unit: 'html',
    page: 63,
    title: 'sup ve sub etiketleri – üst ve alt simge',
    code: `<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="UTF-8">
  <title>sup ve sub</title>
</head>
<body>
  <p>Matematik: x<sup>2</sup> + y<sup>2</sup> = z<sup>2</sup></p>
  <p>Kimya: H<sub>2</sub>O suyun formülüdür.</p>
  <p>Dipnot: HTML5<sup>(1)</sup> güncel standarttır.</p>
  <p><sup>(1)</sup> HTML5, 2014 yılında standart oldu.</p>
</body>
</html>`,
  },
  {
    key: 'h12',
    unit: 'html',
    page: 63,
    title: 'Sıralı liste (ol)',
    code: `<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="UTF-8">
  <title>Sıralı Liste</title>
</head>
<body>
  <h2>Değerlerimiz</h2>
  <ol>
    <li>Vatanseverlik</li>
    <li>Yardımlaşma</li>
    <li>Sorumluluk</li>
    <li>Merhamet</li>
    <li>Dürüstlük</li>
    <li>Hoşgörü</li>
    <li>Saygı</li>
    <li>Sevgi</li>
  </ol>
</body>
</html>`,
  },
  {
    key: 'h13',
    unit: 'html',
    page: 64,
    title: 'Sırasız liste (ul)',
    code: `<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="UTF-8">
  <title>Sırasız Liste</title>
</head>
<body>
  <h2>Değerlerimiz</h2>
  <ul>
    <li>Vatanseverlik</li>
    <li>Yardımlaşma</li>
    <li>Sorumluluk</li>
    <li>Merhamet</li>
    <li>Dürüstlük</li>
    <li>Hoşgörü</li>
    <li>Saygı</li>
    <li>Sevgi</li>
  </ul>
</body>
</html>`,
  },
  {
    key: 'h14',
    unit: 'html',
    page: 64,
    title: 'Tanım listesi (dl, dt, dd)',
    code: `<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="UTF-8">
  <title>Tanım Listesi</title>
</head>
<body>
  <h2>Web Kavramları</h2>
  <dl>
    <dt>HTML</dt>
    <dd>Web sayfasının iskeletini oluşturan işaretleme dilidir.</dd>
    <dt>CSS</dt>
    <dd>Web sayfasının görünümünü ve tasarımını belirler.</dd>
    <dt>JavaScript</dt>
    <dd>Web sayfasına etkileşim ve hareketlilik katar.</dd>
  </dl>
</body>
</html>`,
  },
  {
    key: 'h15',
    unit: 'html',
    page: 65,
    title: 'Sıralı liste – type, start ve reversed',
    code: `<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="UTF-8">
  <title>Sıralı Liste Özellikleri</title>
</head>
<body>
  <p>type = "A":</p>
  <ol type="A">
    <li>Elma</li>
    <li>Armut</li>
    <li>Kiraz</li>
  </ol>
  <p>type = "a" ve start = "3":</p>
  <ol type="a" start="3">
    <li>Üçüncü madde</li>
    <li>Dördüncü madde</li>
  </ol>
  <p>type = "A" ve start = "5": Başlangıç değeri E olur.</p>
  <ol type="A" start="5">
    <li>Beşinci madde</li>
    <li>Altıncı madde</li>
  </ol>
  <p>reversed: Sıralamayı tersine çevirir.</p>
  <ol reversed>
    <li>Üç</li>
    <li>İki</li>
    <li>Bir</li>
  </ol>
</body>
</html>`,
  },
  {
    key: 'h16',
    unit: 'html',
    page: 67,
    title: 'Tablo – rowspan ile birleştirme',
    code: `<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="UTF-8">
  <title>rowspan</title>
</head>
<body>
  <table border="5">
    <tr>
      <th>Hücre 1</th>
      <th rowspan="2">Hücre 2</th>
      <th>Hücre 3</th>
    </tr>
    <tr>
      <td>Hücre 4</td>
      <td>Hücre 5</td>
    </tr>
  </table>
</body>
</html>`,
  },
  {
    key: 'h17',
    unit: 'html',
    page: 68,
    title: 'Tablo – colspan ile birleştirme',
    code: `<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="UTF-8">
  <title>colspan</title>
</head>
<body>
  <table border="5">
    <tr>
      <th colspan="2">Hücre 1 (iki sütun)</th>
      <th>Hücre 2</th>
    </tr>
    <tr>
      <td>Hücre 3</td>
      <td>Hücre 4</td>
      <td>Hücre 5</td>
    </tr>
  </table>
</body>
</html>`,
  },
  {
    key: 'h18',
    unit: 'html',
    page: 69,
    title: 'Anlamsal tablo – thead, tbody, tfoot',
    code: `<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="UTF-8">
  <title>Anlamsal Tablo</title>
  <style>
    table { border-collapse: collapse; width: 70%; }
    th, td { border: 2px solid #334155; padding: 8px; text-align: center; }
    thead { background-color: #bfdbfe; }
    tfoot { background-color: #fde68a; font-weight: bold; }
  </style>
</head>
<body>
  <h1>Ders Notları</h1>
  <table>
    <thead>
      <tr>
        <th>Ders</th>
        <th>1. Sınav</th>
        <th>2. Sınav</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Matematik</td>
        <td>90</td>
        <td>100</td>
      </tr>
      <tr>
        <td>Web Tasarımı</td>
        <td>95</td>
        <td>100</td>
      </tr>
    </tbody>
    <tfoot>
      <tr>
        <td colspan="3">Ortalama</td>
      </tr>
      <tr>
        <td colspan="3">95</td>
      </tr>
    </tfoot>
  </table>
</body>
</html>`,
  },
  {
    key: 'h19',
    unit: 'html',
    page: 72,
    title: 'div etiketi – farklı renklerde bloklar',
    code: `<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="UTF-8">
  <title>div Blokları</title>
</head>
<body>
  <div style="background-color:red;color:white;padding:30px;">
    <h2>div etiketim</h2>
    <p>Kırmızı kutunun içindeki yazılar.</p>
  </div>
  <div style="background-color:teal;color:white;padding:20px;">
    <h2>Mavi-yeşil kutu</h2>
    <p>İkinci div bloğu.</p>
  </div>
  <div style="background-color:orange;color:black;padding:15px;">
    <p>Turuncu div bloğu da alt alta yerleşir çünkü div blok düzeyindedir.</p>
  </div>
</body>
</html>`,
  },
  {
    key: 'h20',
    unit: 'html',
    page: 73,
    title: 'div yerine span, span yerine div',
    code: `<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="UTF-8">
  <title>div ve span</title>
</head>
<body>
  <p>span etiketi display:block verilince div gibi satır atlar:</p>
  <span style="display:block;background-color:steelblue;color:white;padding:20px;">
    <b>span</b> artık blok gibi davranıyor
  </span>
  <br>
  <p>div etiketi display:inline verilince span gibi davranır:
    <div style="display:inline;color:blue;font-weight:bold;background-color:#fde68a;">bu metne div etiketi ile mavi renk ve kalın font verildi</div>
    paragrafın sonu.</p>
</body>
</html>`,
  },
  {
    key: 'h21',
    unit: 'html',
    page: 76,
    title: 'Anlamsal HTML5 etiketleri – header, nav, section, article, aside, footer',
    code: `<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="UTF-8">
  <title>Anlamsal Etiketler</title>
  <style>
    body { font-family: Arial, sans-serif; margin: 0; background: #f1f5f9; }
    header, nav, footer { background: #1e293b; color: #fff; padding: 14px 20px; }
    nav a { color: #93c5fd; margin-right: 14px; text-decoration: none; }
    .row { display: flex; gap: 12px; padding: 12px; }
    section { flex: 2; padding: 10px; }
    article { background: #fff; border: 1px solid #cbd5e1; border-radius: 8px; padding: 14px; margin-bottom: 10px; }
    aside { flex: 1; background: #dbeafe; border-radius: 8px; padding: 14px; }
    footer { text-align: center; font-size: 14px; }
  </style>
</head>
<body>
  <header>
    <h1>Teknoloji ve Tasarım Kulübü</h1>
  </header>
  <nav>
    <a href="#haberler">Haberler</a>
    <a href="#etkinlik">Etkinlikler</a>
    <a href="#iletisim">İletişim</a>
  </nav>
  <div class="row">
    <section id="haberler">
      <h2>Haberler</h2>
      <article>
        <h3>Web Tasarımı Atölyesi</h3>
        <p>Kulübümüz yeni döneme HTML5 ve CSS eğitimiyle başladı.</p>
      </article>
      <article id="etkinlik">
        <h3>Etkinlik: Kod Haftası</h3>
        <p>Öğrencilerimiz kendi web sayfalarını sergiledi.</p>
      </article>
    </section>
    <aside>
      <h2>Duyuru</h2>
      <p>Yeni üyeler için kayıtlar başlamıştır.</p>
    </aside>
  </div>
  <footer id="iletisim">© 2026 Teknoloji ve Tasarım Kulübü</footer>
</body>
</html>`,
  },
  {
    key: 'h22',
    unit: 'html',
    page: 78,
    title: 'img etiketi – özellikler ve görseller',
    code: `<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="UTF-8">
  <title>Görsel Etiketi</title>
</head>
<body>
  <h1>Görsel Etiketi Özellikleri</h1>
  <p>Genişlik, yükseklik, açıklama (alt) ve başlık (title):</p>
  <img src="${IMG('sira-img-1', 400, 260)}" alt="Dağ manzarası" title="Manzara" width="300">
  <img src="${IMG('sira-img-2', 400, 260)}" alt="Orman yolu" title="Doğa" width="300" height="195">
  <img src="${IMG('sira-img-3', 400, 260)}" alt="Deniz kıyısı" title="Deniz" width="300" style="border:3px solid #334155;border-radius:8px;">
  <p>Görseller farklı klasörlerde olsaydı src="gorseller/manzara.jpg" gibi yol yazılırdı.</p>
</body>
</html>`,
  },
  {
    key: 'h23',
    unit: 'html',
    page: 79,
    title: 'srcset ve sizes ile duyarlı görsel',
    code: `<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="UTF-8">
  <title>srcset ve sizes</title>
</head>
<body>
  <h1>Duyarlı Görsel</h1>
  <p>Tarayıcı ekran genişliğine uygun görseli kendisi seçer.</p>
  <img
    src="${IMG('sira-srcset', 800, 500)}"
    srcset="${IMG('sira-srcset', 400, 250)} 400w, ${IMG('sira-srcset', 800, 500)} 800w, ${IMG('sira-srcset', 1200, 750)} 1200w"
    sizes="(max-width: 600px) 100vw, 50vw"
    alt="Duyarlı manzara görseli"
    style="max-width:100%;height:auto;">
</body>
</html>`,
  },
  {
    key: 'h24',
    unit: 'html',
    page: 92,
    title: 'Form – üyelik formu',
    code: `<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="UTF-8">
  <title>Üyelik Formu</title>
  <style>
    body { font-family: Arial, sans-serif; background: #f8fafc; padding: 16px; }
    form { background: #fff; border: 1px solid #cbd5e1; border-radius: 8px; padding: 16px; max-width: 460px; }
    label { display: block; margin-top: 10px; font-weight: bold; }
    input[type="text"], input[type="email"], input[type="password"], select, textarea { width: 100%; padding: 6px; margin-top: 4px; box-sizing: border-box; }
    .satir { display: flex; gap: 12px; align-items: center; margin-top: 8px; }
    button { margin-top: 14px; padding: 8px 18px; }
  </style>
</head>
<body>
  <h1>Üyelik Formu</h1>
  <form action="uye.html" method="post">
    <label for="ad">Ad</label>
    <input type="text" id="ad" name="ad" placeholder="Adınız">

    <label for="soyad">Soyad</label>
    <input type="text" id="soyad" name="soyad" placeholder="Soyadınız">

    <label for="mail">E-posta</label>
    <input type="email" id="mail" name="mail" placeholder="ornek@eposta.com">

    <label for="sifre">Şifre</label>
    <input type="password" id="sifre" name="sifre">

    <label>Cinsiyet</label>
    <div class="satir">
      <input type="radio" id="kadin" name="cinsiyet" value="kadin" checked><label for="kadin" style="margin:0;font-weight:normal;">Kadın</label>
      <input type="radio" id="erkek" name="cinsiyet" value="erkek"><label for="erkek" style="margin:0;font-weight:normal;">Erkek</label>
    </div>

    <label>İlgi alanları</label>
    <div class="satir">
      <input type="checkbox" id="yazilim" name="ilgi" value="yazilim" checked><label for="yazilim" style="margin:0;font-weight:normal;">Yazılım</label>
      <input type="checkbox" id="tasarim" name="ilgi" value="tasarim"><label for="tasarim" style="margin:0;font-weight:normal;">Tasarım</label>
    </div>

    <label for="ulke">Ülke</label>
    <select id="ulke" name="ulke">
      <option value="tr">Türkiye</option>
      <option value="de">Almanya</option>
      <option value="fr">Fransa</option>
    </select>

    <label for="mesaj">Kısa tanıtım</label>
    <textarea id="mesaj" name="mesaj" rows="3"></textarea>

    <button type="submit">Üye Ol</button>
    <button type="reset">Temizle</button>
  </form>
</body>
</html>`,
  },
  {
    key: 'h25',
    unit: 'html',
    page: 93,
    title: 'Form – randevu formu',
    code: `<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="UTF-8">
  <title>Randevu Formu</title>
  <style>
    body { font-family: Arial, sans-serif; background: #f0fdf4; padding: 16px; }
    form { background: #fff; border: 1px solid #bbf7d0; border-radius: 8px; padding: 16px; max-width: 440px; }
    label { display: block; margin-top: 10px; font-weight: bold; }
    input, select, textarea { width: 100%; padding: 6px; margin-top: 4px; box-sizing: border-box; }
    button { margin-top: 14px; padding: 8px 18px; }
  </style>
</head>
<body>
  <h1>Randevu Formu</h1>
  <form action="randevu.html" method="get">
    <label for="ad">Ad Soyad</label>
    <input type="text" id="ad" name="ad" placeholder="Adınız ve soyadınız" required>

    <label for="tel">Telefon</label>
    <input type="tel" id="tel" name="tel" placeholder="0555 111 22 33">

    <label for="tarih">Tarih</label>
    <input type="date" id="tarih" name="tarih">

    <label for="saat">Saat</label>
    <input type="time" id="saat" name="saat">

    <label for="bolum">Bölüm</label>
    <select id="bolum" name="bolum">
      <option value="dis">Diş</option>
      <option value="goz">Göz</option>
      <option value="ic">İç Hastalıkları</option>
    </select>

    <label for="aciklama">Açıklama</label>
    <textarea id="aciklama" name="aciklama" rows="3"></textarea>

    <button type="submit">Randevu Al</button>
  </form>
</body>
</html>`,
  },
  {
    key: 'h26',
    unit: 'html',
    page: 94,
    title: 'button etiketi – üyelik formu',
    code: `<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="UTF-8">
  <title>button etiketi</title>
  <style>
    body { font-family: Arial, sans-serif; padding: 16px; }
    form { max-width: 420px; border: 1px solid #cbd5e1; border-radius: 8px; padding: 16px; }
    label { display: block; margin-top: 10px; font-weight: bold; }
    input { width: 100%; padding: 6px; margin-top: 4px; box-sizing: border-box; }
    button { margin-top: 14px; padding: 8px 18px; border-radius: 6px; border: 1px solid #475569; cursor: pointer; }
    .gonder { background: #2563eb; color: #fff; border-color: #2563eb; }
    .temizle { background: #e2e8f0; }
  </style>
</head>
<body>
  <h1>Üyelik Formu (button)</h1>
  <form action="uye.html" method="post">
    <label for="ad">Ad Soyad</label>
    <input type="text" id="ad" name="ad">

    <label for="mail">E-posta</label>
    <input type="email" id="mail" name="mail">

    <label for="sifre">Şifre</label>
    <input type="password" id="sifre" name="sifre">

    <button class="gonder" type="submit" value="Gönder">Gönder</button>
    <button class="temizle" type="reset" value="Temizle">Temizle</button>
  </form>
  <p>Bu sayfada submit ve reset işlemleri için &lt;button&gt; etiketi kullanıldı.</p>
</body>
</html>`,
  },
  {
    key: 'h27',
    unit: 'html',
    page: 96,
    title: 'fieldset ve legend – mesajlaşma formu',
    code: `<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="UTF-8">
  <title>Mesajlaşma Formu</title>
  <style>
    body { font-family: Arial, sans-serif; background: #f5f3ff; padding: 16px; }
    form { max-width: 480px; }
    fieldset { border: 2px solid #8b5cf6; border-radius: 8px; margin-bottom: 12px; padding: 12px; background: #fff; }
    legend { font-weight: bold; color: #6d28d9; padding: 0 6px; }
    label { display: block; margin-top: 8px; }
    input, textarea { width: 100%; padding: 6px; margin-top: 4px; box-sizing: border-box; }
    button { margin-top: 10px; padding: 8px 18px; }
  </style>
</head>
<body>
  <h1>Mesajlaşma Formu</h1>
  <form action="mesaj.html" method="post">
    <fieldset>
      <legend>Alıcı Bilgileri</legend>
      <label for="alici">Alıcı</label>
      <input type="text" id="alici" name="alici" placeholder="Kime?">
      <label for="konu">Konu</label>
      <input type="text" id="konu" name="konu" placeholder="Mesaj konusu">
    </fieldset>
    <fieldset>
      <legend>Mesaj</legend>
      <label for="metin">Mesajınız</label>
      <textarea id="metin" name="metin" rows="4" cols="20"></textarea>
      <button type="submit">Gönder</button>
      <button type="reset">Temizle</button>
    </fieldset>
  </form>
</body>
</html>`,
  },
  {
    key: 'h28',
    unit: 'html',
    page: 98,
    title: 'meter etiketi – ders puanları',
    code: `<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="UTF-8">
  <title>meter – Ders Puanları</title>
  <style>
    body { font-family: Arial, sans-serif; padding: 16px; }
    p { margin: 10px 0; }
    label { display: inline-block; width: 120px; font-weight: bold; }
    meter { width: 220px; height: 18px; }
  </style>
</head>
<body>
  <h1>Ders Puanlarım</h1>
  <p><label for="mat">Matematik:</label><meter id="mat" min="0" low="40" high="90" max="100" value="95"></meter> 95</p>
  <p><label for="fiz">Fizik:</label><meter id="fiz" min="0" low="40" high="90" max="100" value="85"></meter> 85</p>
  <p><label for="kim">Kimya:</label><meter id="kim" min="0" low="40" high="90" max="100" value="72"></meter> 72</p>
  <p><label for="bio">Biyoloji:</label><meter id="bio" min="0" low="40" high="90" max="100" value="38"></meter> 38</p>
  <p><label for="web">Web Tasarımı:</label><meter id="web" min="0" low="40" high="90" max="100" value="100"></meter> 100</p>
</body>
</html>`,
  },
  {
    key: 'h29',
    unit: 'html',
    page: 99,
    title: 'progress etiketi – sınıf başkanı seçim sonuçları',
    code: `<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="UTF-8">
  <title>progress – Seçim Sonuçları</title>
  <style>
    body { font-family: Arial, sans-serif; padding: 16px; }
    p { margin: 12px 0; }
    label { display: inline-block; width: 110px; font-weight: bold; }
    progress { width: 240px; height: 18px; }
  </style>
</head>
<body>
  <h1>Sınıf Başkanı Seçim Sonuçları</h1>
  <p><label for="ayse">Ayşe:</label><progress id="ayse" max="100" value="42"></progress> 42 oy</p>
  <p><label for="mehmet">Mehmet:</label><progress id="mehmet" max="100" value="35"></progress> 35 oy</p>
  <p><label for="zeynep">Zeynep:</label><progress id="zeynep" max="100" value="23"></progress> 23 oy</p>
  <p>Toplam 100 oy kullanıldı. En çok oyu Ayşe aldı.</p>
</body>
</html>`,
  },
  {
    key: 'h30',
    unit: 'html',
    page: 99,
    title: 'form özellikleri – action, method, target, autocomplete, novalidate',
    code: `<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="UTF-8">
  <title>Form Özellikleri</title>
  <style>
    body { font-family: Arial, sans-serif; padding: 16px; }
    form { max-width: 420px; border: 1px solid #cbd5e1; border-radius: 8px; padding: 16px; }
    label { display: block; margin-top: 8px; font-weight: bold; }
    input { width: 100%; padding: 6px; margin-top: 4px; box-sizing: border-box; }
    button { margin-top: 12px; padding: 8px 18px; }
  </style>
</head>
<body>
  <h1>Form Özellikleri</h1>
  <!-- action: verinin gönderileceği sayfa, method: gönderme yöntemi, target: sonucun açılacağı pencere -->
  <form action="islemyap.html" method="get" target="_blank" autocomplete="off" novalidate>
    <label for="ad">Ad</label>
    <input type="text" id="ad" name="ad" autocomplete="off">

    <label for="mail">E-posta</label>
    <input type="email" id="mail" name="mail" autocomplete="off">

    <label for="yas">Yaş</label>
    <input type="number" id="yas" name="yas" min="1" max="120">

    <button type="submit">Gönder</button>
  </form>
  <p>Bu formda method="get", target="_blank", autocomplete="off" ve novalidate özellikleri kullanıldı.</p>
</body>
</html>`,
  },
  {
    key: 'h31',
    unit: 'html',
    page: 100,
    title: 'Veri giriş özellikleri – autofocus, list, placeholder, required, pattern',
    code: `<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="UTF-8">
  <title>Veri Giriş Özellikleri</title>
  <style>
    body { font-family: Arial, sans-serif; padding: 16px; }
    form { max-width: 440px; border: 1px solid #cbd5e1; border-radius: 8px; padding: 16px; }
    label { display: block; margin-top: 10px; font-weight: bold; }
    input { width: 100%; padding: 6px; margin-top: 4px; box-sizing: border-box; }
    button { margin-top: 12px; padding: 8px 18px; }
  </style>
</head>
<body>
  <h1>Veri Giriş Özellikleri</h1>
  <form action="islem1.html" method="get" autocomplete="off">
    <label for="ad">Ad (autofocus)</label>
    <input type="text" id="ad" name="ad" autofocus placeholder="Adınızı yazın">

    <label for="sehir">Şehir (list + datalist)</label>
    <input type="text" id="sehir" name="sehir" list="sehirler" placeholder="Şehir seçin">
    <datalist id="sehirler">
      <option value="İstanbul"></option>
      <option value="Ankara"></option>
      <option value="İzmir"></option>
      <option value="Bursa"></option>
    </datalist>

    <label for="tel">Telefon (required + pattern)</label>
    <input type="tel" id="tel" name="tel" required pattern="[0-9]{10}" placeholder="5551112233" maxlength="10">

    <label for="numara">Öğrenci No (readonly)</label>
    <input type="text" id="numara" name="numara" value="1100" readonly>

    <label for="eposta">E-posta (disabled)</label>
    <input type="email" id="eposta" name="eposta" value="ornek@eposta.com" disabled>

    <label for="puan">Puan (min, max, step)</label>
    <input type="number" id="puan" name="puan" min="0" max="100" step="5" value="80">

    <button type="submit">Gönder</button>
  </form>
</body>
</html>`,
  },

  /* ---------------- CSS (Unit 4) ---------------- */
  {
    key: 'c1',
    unit: 'css',
    page: 105,
    title: 'Satır içi CSS – renkli paragraflar',
    code: `<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="UTF-8">
  <title>Satır İçi CSS</title>
</head>
<body>
  <p style="font-size:20px;background-color:red;color:white;padding:8px;">
    İlk satır: yazı boyutu 20px, arka plan rengi kırmızı.
  </p>
  <p style="font-size:16px;background-color:yellow;color:black;padding:8px;">
    İkinci satır: yazı boyutu 16px, arka plan rengi sarı.
  </p>
  <p style="font-size:14px;background-color:lightblue;color:navy;padding:8px;">
    Üçüncü satır: yazı boyutu 14px, arka plan rengi açık mavi.
  </p>
</body>
</html>`,
  },
  {
    key: 'c2',
    unit: 'css',
    page: 106,
    title: 'Dâhilî CSS – görseller 120x80 piksel',
    code: `<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="UTF-8">
  <title>Dâhilî CSS</title>
  <style>
    body { background-color: skyblue; }
    img { width: 120px; height: 80px; margin: 4px; border: 2px solid #fff; }
  </style>
</head>
<body>
  <h1>Galeri</h1>
  <img src="${IMG('sira-gal-1', 300, 200)}" alt="Galeri 1">
  <img src="${IMG('sira-gal-2', 300, 200)}" alt="Galeri 2">
  <img src="${IMG('sira-gal-3', 300, 200)}" alt="Galeri 3">
  <img src="${IMG('sira-gal-4', 300, 200)}" alt="Galeri 4">
</body>
</html>`,
  },
  {
    key: 'c3',
    unit: 'css',
    page: 107,
    title: 'Üç HTML sayfası – kırmızı arka plan',
    code: `<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="UTF-8">
  <title>Kırmızı Arka Plan</title>
  <!-- Bu <style> bloğu üç ayrı HTML sayfasının her birine aynı şekilde eklenmiştir. -->
  <style>
    body { background-color: crimson; color: white; font-family: Arial, sans-serif; text-align: center; padding: 40px; }
    h1 { border-bottom: 3px solid white; padding-bottom: 8px; }
    a { color: #fde68a; }
  </style>
</head>
<body>
  <h1>Sayfa 1</h1>
  <p>Bu sayfanın arka planı kırmızı yapıldı.</p>
  <p>Aynı stil bloğu Sayfa 2 ve Sayfa 3 için de kullanılır.</p>
  <p><a href="#sayfa2">Sayfa 2</a> | <a href="#sayfa3">Sayfa 3</a></p>

  <section id="sayfa2" style="margin-top:40px;border:3px solid white;padding:16px;">
    <h2>Sayfa 2</h2>
    <p>Arka plan rengi: kırmızı (crimson).</p>
  </section>

  <section id="sayfa3" style="margin-top:40px;border:3px solid white;padding:16px;">
    <h2>Sayfa 3</h2>
    <p>Arka plan rengi: kırmızı (crimson).</p>
  </section>
</body>
</html>`,
  },
  {
    key: 'c4',
    unit: 'css',
    page: 108,
    title: 'Haricî CSS – üç HTML sayfasına bağlama',
    code: `<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="UTF-8">
  <title>Haricî CSS</title>
  <!-- Haricî dosya: stil.css -> <link rel="stylesheet" href="stil.css"> -->
  <style>
    /* stil.css dosyasının içeriği */
    body { font-family: Arial, sans-serif; background-color: #0f172a; color: #e2e8f0; padding: 24px; }
    h1 { color: #38bdf8; }
    .kart { background-color: #1e293b; border-left: 6px solid #38bdf8; padding: 14px; margin-bottom: 12px; border-radius: 6px; }
  </style>
</head>
<body>
  <h1>Haricî CSS ile Bağlanan Sayfalar</h1>
  <p>Üç HTML sayfası da aynı <b>stil.css</b> dosyasını &lt;link&gt; etiketi ile kullanır.</p>
  <div class="kart"><h2>Sayfa 1 – Anasayfa</h2><p>Aynı renk ve yazı tipini kullanır.</p></div>
  <div class="kart"><h2>Sayfa 2 – Hakkımda</h2><p>Tek dosyada değişiklik üç sayfayı birlikte değiştirir.</p></div>
  <div class="kart"><h2>Sayfa 3 – İletişim</h2><p>Haricî CSS sayesinde tasarım bütünlüğü sağlanır.</p></div>
</body>
</html>`,
  },
  {
    key: 'c5',
    unit: 'css',
    page: 114,
    title: 'Haricî CSS – iki HTML sayfası, özgün tasarım',
    code: `<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="UTF-8">
  <title>Haricî CSS – İki Sayfa</title>
  <!-- stil.css dosyası iki sayfaya da bağlanır -->
  <style>
    body { margin: 0; font-family: Georgia, serif; background-color: #fef3c7; color: #78350f; }
    header { background-color: #b45309; color: #fff; padding: 18px; text-align: center; }
    main { max-width: 620px; margin: 20px auto; padding: 0 16px; }
    .icerik { background-color: #fff7ed; border: 1px dashed #b45309; border-radius: 10px; padding: 16px; margin-bottom: 14px; }
  </style>
</head>
<body>
  <header><h1>İki Sayfalık Site</h1></header>
  <main>
    <div class="icerik"><h2>Sayfa 1 – Yemek Kültürü</h2><p>Kendi tasarladığım konu: Anadolu mutfağı.</p></div>
    <div class="icerik"><h2>Sayfa 2 – Tarifler</h2><p>Aynı haricî CSS dosyası iki sayfada da kullanılır.</p></div>
  </main>
</body>
</html>`,
  },
  {
    key: 'c6',
    unit: 'css',
    page: 115,
    title: 'ID seçiciler – isim harfleri, farklı renk kutular',
    code: `<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="UTF-8">
  <title>ID Seçiciler</title>
  <style>
    body { background-color: #f1f5f9; font-family: Arial, sans-serif; text-align: center; }
    div { border: 2px solid #334155; width: 50px; height: 50px; background-color: orange; text-align: center; margin: 6px; border-radius: 8px; }
    b { font-size: 30px; line-height: 50px; }
    #kutu1 { background-color: tomato; }
    #kutu2 { background-color: teal; }
    #kutu3 { background-color: purple; }
    #kutu4 { background-color: gold; }
    #kutu5 { background-color: steelblue; }
    #kutu6 { background-color: mediumseagreen; }
  </style>
</head>
<body>
  <h1>Ismim: AHMET</h1>
  <div id="kutu1"><b>A</b></div>
  <div id="kutu2"><b>H</b></div>
  <div id="kutu3"><b>M</b></div>
  <div id="kutu4"><b>E</b></div>
  <div id="kutu5"><b>T</b></div>
  <div id="kutu6"><b>!</b></div>
</body>
</html>`,
  },
  {
    key: 'c7',
    unit: 'css',
    page: 116,
    title: 'Class seçiciler – baş harf ve soyad harfleri',
    code: `<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="UTF-8">
  <title>Class Seçiciler</title>
  <style>
    body { background-color: orange; text-align: center; font-family: Arial, sans-serif; }
    .harf { font-size: 30px; font-weight: bold; }
    #ozelHarf { font-size: 40px; color: white; }
  </style>
</head>
<body>
  <h1>İsim: Ahmet YILMAZ</h1>
  <span id="ozelHarf">A</span>
  <span class="harf">Y</span><span class="harf">I</span><span class="harf">L</span><span class="harf">M</span><span class="harf">A</span><span class="harf">Z</span>
  <p>Adın yalnız baş harfi (A) ID seçici ile; soyadın tüm harfleri class seçici ile biçimlendirildi.</p>
</body>
</html>`,
  },
  {
    key: 'c8',
    unit: 'css',
    page: 118,
    title: 'Çoklu seçiciler – beş görselde ID, class ve evrensel seçici',
    code: `<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="UTF-8">
  <title>Çoklu Seçiciler</title>
  <style>
    body { background-color: #ede9fe; font-family: Arial, sans-serif; padding: 16px; }
    /* Evrensel seçici: tüm resimlere kenar boşluğu */
    * { margin: 0; padding: 0; box-sizing: border-box; }
    img { margin: 8px; border-radius: 6px; vertical-align: middle; }
    /* ID seçici: eklenen ilk resim */
    #ilkResim { width: 220px; height: 140px; border: 4px solid #7c3aed; }
    /* Class seçici: sonraki üç resim */
    .resim { width: 120px; height: 90px; border: 3px solid #6d28d9; }
    /* Son resim için class seçici */
    .kucukResim { width: 60px; height: 60px; border: 2px solid #a78bfa; }
  </style>
</head>
<body>
  <h1>Beş Görsel</h1>
  <img id="ilkResim" src="${IMG('sira-coklu-1', 400, 260)}" alt="İlk resim (ID)">
  <img class="resim" src="${IMG('sira-coklu-2', 300, 220)}" alt="İkinci resim (class)">
  <img class="resim" src="${IMG('sira-coklu-3', 300, 220)}" alt="Üçüncü resim (class)">
  <img class="resim" src="${IMG('sira-coklu-4', 300, 220)}" alt="Dördüncü resim (class)">
  <img class="kucukResim" src="${IMG('sira-coklu-5', 200, 200)}" alt="Beşinci resim (class)">
</body>
</html>`,
  },
  {
    key: 'c9',
    unit: 'css',
    page: 119,
    title: 'Çocuk seçici – div > img ve div > b',
    code: `<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="UTF-8">
  <title>Çocuk Seçici</title>
  <style>
    div { background-color: darkcyan; border: 2px solid; width: 400px; padding: 10px; }
    /* Sadece div'in birinci derece çocuğu olan img ve b etiketleri seçilir */
    div > img { width: 100px; height: 100px; }
    div > b { color: white; }
  </style>
</head>
<body>
  <div>
    <b>Başlık-1: div'in doğrudan çocuğu olduğu için beyaz olur.</b>
    <p><b>Başlık-2: p etiketinin içindeki b, div'in doğrudan çocuğu değildir; bu yüzden div > b kuralı uygulanmaz ve siyah kalır.</b></p>
    <img src="${IMG('sira-child', 300, 300)}" alt="Kutu içindeki görsel">
  </div>
  <p>Sonuç: "Başlık-1" beyaz ve kalın, "Başlık-2" ise varsayılan (siyah) renkte görünür. Görsel 100x100 piksel olur.</p>
</body>
</html>`,
  },
  {
    key: 'c10',
    unit: 'css',
    page: 120,
    title: 'Torun seçici – div b',
    code: `<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="UTF-8">
  <title>Torun Seçici</title>
  <style>
    div { background-color: seagreen; border: 2px solid; width: 400px; padding: 10px; }
    div > img { width: 100px; height: 100px; }
    /* div içindeki her b etiketi seçilir; arada p olsa bile */
    div b { color: white; }
  </style>
</head>
<body>
  <div>
    <b>Başlık-1: beyaz.</b>
    <p><b>Başlık-2: div b (torun seçici) kuralı p içindeki b etiketini de seçtiği için bu da beyaz olur.</b></p>
    <img src="${IMG('sira-desc', 300, 300)}" alt="Kutu içindeki görsel">
  </div>
  <p>Sonuç: torun seçici kullanıldığında "Başlık-1" ve "Başlık-2" birlikte beyaz görünür.</p>
</body>
</html>`,
  },
  {
    key: 'c11',
    unit: 'css',
    page: 122,
    title: 'Sözde sınıf seçiciler – bağlantı durumları ve input',
    code: `<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="UTF-8">
  <title>Sözde Sınıf Seçiciler</title>
  <style>
    body { font-family: Arial, sans-serif; padding: 16px; background: #f8fafc; }
    a:link { color: orange; font-size: 22px; }
    a:visited { color: gray; }
    a:hover { background-color: white; cursor: pointer; }
    a:active { font-size: 30px; }
    input { padding: 8px; width: 260px; border: 2px solid #94a3b8; border-radius: 6px; }
    input:focus { background-color: #fef08a; border-color: #2563eb; outline: none; }
    input:disabled { background-color: #e2e8f0; color: #94a3b8; }
  </style>
</head>
<body>
  <h1>Bağlantı Durumları ve Input</h1>
  <p><a href="#sonuc">Tıklanmamış bağlantı (link)</a></p>
  <p><a href="https://www.meb.gov.tr" target="_blank" rel="noopener">Ziyaret edilmiş bağlantı (visited) – tıklayın</a></p>
  <p><a href="#sonuc">Üzerine gelin (hover) ve basılı tutun (active)</a></p>
  <p><label for="mail">E-posta:</label>
    <input type="email" id="mail" name="mail" placeholder="ornek@eposta.com"></p>
  <p><label for="numara">Kilitli alan:</label>
    <input type="text" id="numara" value="Değiştirilemez" disabled></p>
  <p id="sonuc">İlk bağlantı turuncu ve 22px, tıklanınca gri (visited) olur. Basılı tutunca yazı 30px (active) büyür. Input'a tıklayınca sarı zemin (focus) alır; disabled input gri görünür.</p>
</body>
</html>`,
  },
  {
    key: 'c12',
    unit: 'css',
    page: 124,
    title: 'Sözde eleman seçiciler – before, after, first-letter, first-line',
    code: `<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="UTF-8">
  <title>Sözde Eleman Seçiciler</title>
  <style>
    body { font-family: Georgia, serif; background: #fffbeb; padding: 20px; line-height: 1.7; }
    #icerik_ekleme { color: #b45309; }
    #icerik_ekleme::before { content: "Başlangıç: "; color: crimson; font-weight: bold; }
    #icerik_ekleme::after { content: " :Son"; color: navy; font-weight: bold; }
    p::first-letter { font-size: 20px; font-weight: bold; margin-left: 10px; }
    p::first-line { background-color: orange; color: black; }
  </style>
</head>
<body>
  <h5 id="icerik_ekleme">Before ve After sözde elemanları</h5>
  <p>Bu paragrafın ilk harfi büyük ve kalın olur (::first-letter). Paragrafın ilk satırı ise turuncu arka plan alır (::first-line). Pencere genişliği değişince ilk satır da değişir.</p>
  <p style="max-width:420px;">Bu ikinci paragraf daha dardır; ilk satır yalnızca bu kısa satırı kapsar ve turuncu görünür.</p>
</body>
</html>`,
  },
  {
    key: 'c13',
    unit: 'css',
    page: 134,
    title: 'Göreceli kapsayıcı içinde mutlak konumlandırma',
    code: `<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="UTF-8">
  <title>relative + absolute</title>
  <style>
    body { font-family: Arial, sans-serif; padding: 20px; }
    .goreceliKutu { position: relative; width: 320px; height: 200px; border: 2px solid #334155; background-color: #eff6ff; }
    .kutu { width: 70px; height: 70px; text-align: center; line-height: 70px; color: white; font-weight: bold; border-radius: 8px; }
    .kutu1 { background-color: steelblue; }
    .kutu2 { background-color: seagreen; }
    /* Kutu 3 artık mutlak (absolute) konumlanır; referansı .goreceliKutu yani relative kapsayıcıdır */
    .kutu3 { background-color: tomato; position: absolute; left: 50px; top: 50px; }
  </style>
</head>
<body>
  <h1>Göreceli Kapsayıcı ve Mutlak Kutu</h1>
  <div class="goreceliKutu">
    <div class="kutu kutu1">Kutu 1</div>
    <div class="kutu kutu2">Kutu 2</div>
    <div class="kutu kutu3">Kutu 3</div>
  </div>
  <p>Kutu 3, .goreceliKutu içinde sol kenardan 50px, üst kenardan 50px uzakta durur ve diğer kutuların akışından çıkar.</p>
</body>
</html>`,
  },
  {
    key: 'c14',
    unit: 'css',
    page: 136,
    title: 'Sabit (fixed) konum – sosyal medya bağlantıları',
    code: `<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="UTF-8">
  <title>Sabit Sosyal Medya Bağlantıları</title>
  <style>
    body { font-family: Arial, sans-serif; margin: 0; padding: 20px; background: #f1f5f9; }
    .metin { max-width: 620px; line-height: 1.8; }
    .sosyal { position: fixed; right: 20px; bottom: 90px; display: flex; flex-direction: column; gap: 10px; z-index: 10; }
    .sosyal a { display: block; text-align: center; line-height: 48px; color: white; text-decoration: none; border-radius: 50%; font-weight: bold; }
    .kirmizi { width: 48px; height: 48px; background-color: red; }
    .siyah { width: 56px; height: 56px; background-color: black; line-height: 56px !important; }
    .mavi { width: 40px; height: 40px; background-color: blue; line-height: 40px !important; font-size: 12px; }
  </style>
</head>
<body>
  <h1>Sabit Sosyal Medya Bağlantıları</h1>
  <div class="metin">
    <p id="icerik">Sayfayı aşağı kaydırdığınızda sağ alttaki üç yuvarlak bağlantı ekranda sabit kalır. Kırmızı, siyah ve mavi bağlantılar farklı boylardadır.</p>
    <p>Sabit konumlandırma menü, uyarı yazısı ve reklam gibi sürekli görünmesi gereken elemanlar için kullanılır.</p>
    <!-- Sayfanın kaydırılabilmesi için uzun içerik -->
    <p style="height:200px;">Yordam 1</p>
    <p style="height:200px;">Yordam 2</p>
    <p style="height:200px;">Yordam 3</p>
    <p style="height:200px;">Yordam 4</p>
    <p style="height:200px;">Yordam 5</p>
    <p style="height:200px;">Yordam 6</p>
  </div>
  <div class="sosyal">
    <a class="mavi" href="#icerik" title="Paylaş">pay</a>
    <a class="kirmizi" href="#icerik" title="Beğen">♥</a>
    <a class="siyah" href="#icerik" title="Takip et">+</a>
  </div>
</body>
</html>`,
  },
  {
    key: 'c15',
    unit: 'css',
    page: 151,
    title: 'Medya sorgulama – duyarlı görsel galerisi',
    code: `<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Medya Sorgulama – container</title>
  <style>
    * { box-sizing: border-box; }
    body { font-family: Arial, sans-serif; margin: 0; background: #f8fafc; }
    .container { width: 100%; margin: 0 auto; padding: 10px; display: flex; flex-wrap: wrap; gap: 10px; }
    .container img { width: 100%; border-radius: 8px; display: block; }
    .resim { flex: 1 1 100%; }
    /* 576 piksel ve üzeri: iki sütun */
    @media (min-width: 576px) {
      .resim { flex: 1 1 45%; }
      .container { max-width: 540px; }
    }
    /* 768 piksel ve üzeri: üç sütun */
    @media (min-width: 768px) {
      .resim { flex: 1 1 30%; }
      .container { max-width: 720px; }
    }
    /* 1200 piksel ve üzeri: dört sütun */
    @media (min-width: 1200px) {
      .resim { flex: 1 1 22%; }
      .container { max-width: 1140px; }
    }
  </style>
</head>
<body>
  <h1 style="padding:10px;">Duyarlı Galeri</h1>
  <div class="container">
    <div class="resim"><img src="${IMG('sira-media-1', 500, 320)}" alt="Görsel 1"></div>
    <div class="resim"><img src="${IMG('sira-media-2', 500, 320)}" alt="Görsel 2"></div>
    <div class="resim"><img src="${IMG('sira-media-3', 500, 320)}" alt="Görsel 3"></div>
    <div class="resim"><img src="${IMG('sira-media-4', 500, 320)}" alt="Görsel 4"></div>
  </div>
  <p style="padding:10px;">Ekran küçüldükçe görseller alt alta dizilir; genişledikçe yan yana sütun sayısı artar.</p>
</body>
</html>`,
  },
  {
    key: 'c16',
    unit: 'css',
    page: 157,
    title: 'Bootstrap kartlar – altı ilin turistik yerleri',
    code: `<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Bootstrap Kartlar</title>
  <link href="${BS}/css/bootstrap.min.css" rel="stylesheet">
</head>
<body class="bg-light">
  <div class="container py-4">
    <h1 class="mb-4">Türkiye'nin Altı İli</h1>
    <div class="row row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-lg-6 g-3">
      <div class="col">
        <div class="card h-100">
          <img src="${IMG('sira-il-istanbul', 320, 200)}" class="card-img-top" alt="İstanbul">
          <div class="card-body"><h5 class="card-title">İstanbul</h5><p class="card-text">Boğaz ve tarihi yarımada.</p></div>
        </div>
      </div>
      <div class="col">
        <div class="card h-100">
          <img src="${IMG('sira-il-ankara', 320, 200)}" class="card-img-top" alt="Ankara">
          <div class="card-body"><h5 class="card-title">Ankara</h5><p class="card-text">Anıtkabir ve başkent.</p></div>
        </div>
      </div>
      <div class="col">
        <div class="card h-100">
          <img src="${IMG('sira-il-izmir', 320, 200)}" class="card-img-top" alt="İzmir">
          <div class="card-body"><h5 class="card-title">İzmir</h5><p class="card-text">Ege kıyısı ve saat kulesi.</p></div>
        </div>
      </div>
      <div class="col">
        <div class="card h-100">
          <img src="${IMG('sira-il-antalya', 320, 200)}" class="card-img-top" alt="Antalya">
          <div class="card-body"><h5 class="card-title">Antalya</h5><p class="card-text">Kaleiçi ve deniz.</p></div>
        </div>
      </div>
      <div class="col">
        <div class="card h-100">
          <img src="${IMG('sira-il-nevsehir', 320, 200)}" class="card-img-top" alt="Nevşehir">
          <div class="card-body"><h5 class="card-title">Nevşehir</h5><p class="card-text">Kapadokya ve peri bacaları.</p></div>
        </div>
      </div>
      <div class="col">
        <div class="card h-100">
          <img src="${IMG('sira-il-trabzon', 320, 200)}" class="card-img-top" alt="Trabzon">
          <div class="card-body"><h5 class="card-title">Trabzon</h5><p class="card-text">Sümela ve yeşil yaylalar.</p></div>
        </div>
      </div>
    </div>
    <p class="mt-3">Kartlar en küçük ekranda alt alta, büyüdükçe ikişer, üçer ve geniş ekranda altışar dizilir.</p>
  </div>
</body>
</html>`,
  },
  {
    key: 'c17',
    unit: 'css',
    page: 158,
    title: 'Bootstrap gezinti menüsü – açılır liste',
    code: `<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Gezinti Menüsü</title>
  <link href="${BS}/css/bootstrap.min.css" rel="stylesheet">
</head>
<body>
  <nav class="navbar navbar-expand-lg navbar-dark bg-dark">
    <div class="container">
      <a class="navbar-brand" href="#">Araçlar</a>
      <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#menu" aria-controls="menu" aria-expanded="false" aria-label="Menü">
        <span class="navbar-toggler-icon"></span>
      </button>
      <div class="collapse navbar-collapse" id="menu">
        <ul class="navbar-nav me-auto">
          <li class="nav-item"><a class="nav-link active" href="#">Anasayfa</a></li>
          <li class="nav-item dropdown">
            <a class="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">Araçlar</a>
            <ul class="dropdown-menu">
              <li><a class="dropdown-item" href="#">Otomobil</a></li>
              <li><a class="dropdown-item" href="#">Motosiklet</a></li>
              <li><a class="dropdown-item" href="#">Bisiklet</a></li>
            </ul>
          </li>
          <li class="nav-item"><a class="nav-link" href="#">İletişim</a></li>
        </ul>
      </div>
    </div>
  </nav>
  <div class="container py-4">
    <h1>Araçlar Gezinti Menüsü</h1>
    <p>"Araçlar" başlığına tıklayınca açılır liste görünür. Küçük ekranda menü düğmeye dönüşür.</p>
  </div>
  <script src="${BS}/js/bootstrap.bundle.min.js"></script>
</body>
</html>`,
  },
  {
    key: 'c18',
    unit: 'css',
    page: 159,
    title: 'Bootstrap menü çubuğu (navbar)',
    code: `<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Menü Çubuğu</title>
  <link href="${BS}/css/bootstrap.min.css" rel="stylesheet">
</head>
<body class="bg-light">
  <nav class="navbar navbar-expand-md navbar-light bg-white border-bottom">
    <div class="container">
      <a class="navbar-brand fw-bold text-primary" href="#">Kütüphanem</a>
      <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#kitapMenu" aria-label="Menü">
        <span class="navbar-toggler-icon"></span>
      </button>
      <div class="collapse navbar-collapse" id="kitapMenu">
        <ul class="navbar-nav ms-auto">
          <li class="nav-item"><a class="nav-link active" href="#">Anasayfa</a></li>
          <li class="nav-item"><a class="nav-link" href="#">Kitaplar</a></li>
          <li class="nav-item"><a class="nav-link" href="#">Yazarlar</a></li>
          <li class="nav-item"><a class="nav-link" href="#">İletişim</a></li>
        </ul>
      </div>
    </div>
  </nav>
  <div class="container py-4">
    <h1>Kitaplar</h1>
    <p>Menü çubuğu geniş ekranda yatay, küçük ekranda açılır menü olarak görünür.</p>
  </div>
  <script src="${BS}/js/bootstrap.bundle.min.js"></script>
</body>
</html>`,
  },
  {
    key: 'c19',
    unit: 'css',
    page: 160,
    title: 'Bootstrap form – iletişim formu',
    code: `<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>İletişim Formu</title>
  <link href="${BS}/css/bootstrap.min.css" rel="stylesheet">
</head>
<body class="bg-light">
  <div class="container py-4" style="max-width:640px;">
    <h1 class="mb-3">İletişim Formu</h1>
    <form action="iletisim.html" method="post">
      <div class="row g-3">
        <div class="col-md-6">
          <label class="form-label" for="isim">İsim</label>
          <input class="form-control" id="isim" name="isim" type="text">
        </div>
        <div class="col-md-6">
          <label class="form-label" for="soyisim">Soy isim</label>
          <input class="form-control" id="soyisim" name="soyisim" type="text">
        </div>
        <div class="col-md-6">
          <label class="form-label" for="mail">E-posta</label>
          <input class="form-control" id="mail" name="mail" type="email">
        </div>
        <div class="col-md-6">
          <label class="form-label" for="telefon">Telefon</label>
          <input class="form-control" id="telefon" name="telefon" type="tel">
        </div>
        <div class="col-12">
          <label class="form-label" for="adres">Adres</label>
          <input class="form-control" id="adres" name="adres" type="text">
        </div>
        <div class="col-md-6">
          <label class="form-label" for="ogrenim">Öğrenim durumu</label>
          <select class="form-select" id="ogrenim" name="ogrenim">
            <option value="">Seçiniz</option>
            <option value="ilkokul">İlkokul</option>
            <option value="ortaokul">Ortaokul</option>
            <option value="lise">Lise</option>
            <option value="universite">Üniversite</option>
          </select>
        </div>
        <div class="col-md-6">
          <label class="form-label" for="konu">Konu</label>
          <input class="form-control" id="konu" name="konu" type="text">
        </div>
        <div class="col-12">
          <label class="form-label" for="mesaj">Mesaj</label>
          <textarea class="form-control" id="mesaj" name="mesaj" rows="3"></textarea>
        </div>
        <div class="col-12">
          <button class="btn btn-primary" type="submit">Gönder</button>
          <button class="btn btn-secondary" type="reset">Temizle</button>
        </div>
      </div>
    </form>
  </div>
</body>
</html>`,
  },
  {
    key: 'c20',
    unit: 'css',
    page: 163,
    title: 'Duyarlı site – yedi bölümlü tanıtım sayfası',
    code: `<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Fen ve Teknoloji Kulübü</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; font-family: Arial, sans-serif; color: #0f172a; background: #f8fafc; }
    header { background: #0f172a; color: #fff; padding: 16px; text-align: center; }
    nav { display: flex; flex-wrap: wrap; justify-content: center; gap: 6px; background: #1e293b; padding: 10px; }
    nav a { color: #bae6fd; text-decoration: none; padding: 6px 10px; border-radius: 6px; font-size: 14px; }
    nav a:hover { background: #334155; color: #fff; }
    section { padding: 28px 16px; max-width: 900px; margin: 0 auto; border-bottom: 1px solid #e2e8f0; }
    section h2 { color: #0369a1; }
    .grid { display: flex; flex-wrap: wrap; gap: 12px; }
    .kart { flex: 1 1 240px; background: #fff; border: 1px solid #cbd5e1; border-radius: 10px; padding: 14px; }
    .kart img { width: 100%; border-radius: 8px; }
    footer { background: #0f172a; color: #cbd5e1; text-align: center; padding: 16px; font-size: 14px; }
    @media (max-width: 600px) {
      section { padding: 20px 12px; }
      .kart { flex: 1 1 100%; }
    }
  </style>
</head>
<body>
  <header><h1>Fen ve Teknoloji Kulübü</h1></header>
  <nav>
    <a href="#anasayfa">Anasayfa</a>
    <a href="#hakkimda">Hakkımda</a>
    <a href="#hizmetler">Hizmetler</a>
    <a href="#projeler">Projeler</a>
    <a href="#galeri">Galeri</a>
    <a href="#blog">Blog</a>
    <a href="#iletisim">İletişim</a>
  </nav>
  <main>
    <section id="anasayfa">
      <h2>Anasayfa</h2>
      <p>Bilimi ve teknolojiyi seven öğrenciler için yedi bölümlü duyarlı bir tanıtım sayfası.</p>
    </section>
    <section id="hakkimda">
      <h2>Hakkımda</h2>
      <p>Kulübümüz robotik, kodlama ve web tasarımı alanında çalışmalar yapar.</p>
    </section>
    <section id="hizmetler">
      <h2>Hizmetler</h2>
      <div class="grid">
        <div class="kart"><h3>Kodlama Atölyesi</h3><p>HTML, CSS ve JavaScript eğitimleri.</p></div>
        <div class="kart"><h3>Robotik</h3><p>Çizgi izleyen robot projeleri.</p></div>
        <div class="kart"><h3>Bilim Söyleşileri</h3><p>Konuk bilim insanlarıyla buluşmalar.</p></div>
      </div>
    </section>
    <section id="projeler">
      <h2>Projeler</h2>
      <div class="grid">
        <div class="kart"><h3>Okul Web Sitesi</h3><p>HTML5 ve CSS ile geliştirildi.</p></div>
        <div class="kart"><h3>Hava İstasyonu</h3><p>Sıcaklık ve nem ölçümü yapan sensör.</p></div>
      </div>
    </section>
    <section id="galeri">
      <h2>Galeri</h2>
      <div class="grid">
        <div class="kart"><img src="${IMG('sira-site-1', 400, 260)}" alt="Atölye çalışması"></div>
        <div class="kart"><img src="${IMG('sira-site-2', 400, 260)}" alt="Robot projesi"></div>
        <div class="kart"><img src="${IMG('sira-site-3', 400, 260)}" alt="Söyleşi"></div>
      </div>
    </section>
    <section id="blog">
      <h2>Blog</h2>
      <p>Yeni sürümler, etkinlikler ve öğrenci yazıları bu bölümde paylaşılır.</p>
    </section>
    <section id="iletisim">
      <h2>İletişim</h2>
      <p>E-posta: kulup@okul.edu.tr &nbsp; | &nbsp; Telefon: 0555 000 00 00</p>
    </section>
  </main>
  <footer>© 2026 Fen ve Teknoloji Kulübü – Tüm hakları saklıdır.</footer>
</body>
</html>`,
  },

  /* ---------------- JavaScript (Unit 5) ---------------- */
  {
    key: 'j1',
    unit: 'js',
    page: 174,
    title: 'Haricî JavaScript – alarm.js mesajı',
    code: `<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="UTF-8">
  <title>Haricî JavaScript</title>
  <!-- Kitapta bu sayfaya <script src="alarm.js"></script> bağlantısı yapılır. -->
</head>
<body>
  <h1>Haricî JavaScript</h1>
  <p>alarm.js dosyasının içeriği aşağıdaki gibidir; burada sayfanın içine yazıldı:</p>
  <script>
    // alarm.js dosyasının içeriği
    alert("Haricî Javascript kodu çalışıyor.");
    document.write("<p>Haricî Javascript kodu çalışıyor.</p>");
  </script>
</body>
</html>`,
  },
  {
    key: 'j2',
    unit: 'js',
    page: 172,
    title: 'Değişkenler – tüm veri türlerinden ikişer adet',
    code: `<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="UTF-8">
  <title>Değişkenler</title>
  <style>
    body { font-family: Arial, sans-serif; padding: 16px; }
    #sonuc { background: #f1f5f9; border: 1px solid #cbd5e1; border-radius: 8px; padding: 12px; line-height: 1.8; }
  </style>
</head>
<body>
  <h1>Değişken Türleri</h1>
  <div id="sonuc"></div>
  <script>
    // Metinsel (string)
    var sehir1 = "Ankara";
    var sehir2 = "İzmir";
    // Sayısal (number)
    var yas = 17;
    var boy = 175.5;
    // Mantıksal (boolean)
    var ogrenciMi = true;
    var devamsiz = false;
    // Tanımsız (undefined)
    var adres1;
    var adres2;
    // Boş (null)
    var telefon1 = null;
    var telefon2 = null;
    // Nesne (object) ve dizi (array)
    var kisi = { ad: "Ahmet", soyad: "Yılmaz" };
    var notlar = [90, 85, 100];

    document.getElementById("sonuc").innerHTML =
      "String: " + sehir1 + ", " + sehir2 + "<br>" +
      "Number: " + yas + ", " + boy + "<br>" +
      "Boolean: " + ogrenciMi + ", " + devamsiz + "<br>" +
      "Undefined: " + adres1 + ", " + adres2 + "<br>" +
      "Null: " + telefon1 + ", " + telefon2 + "<br>" +
      "Object: " + kisi.ad + " " + kisi.soyad + " | Array: " + notlar.join(", ");
  </script>
</body>
</html>`,
  },
  {
    key: 'j3',
    unit: 'js',
    page: 178,
    title: 'Üç parametreli, değer döndüren fonksiyon – çarpma',
    code: `<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="UTF-8">
  <title>Üç Parametreli Fonksiyon</title>
  <style>
    body { font-family: Arial, sans-serif; padding: 16px; }
  </style>
</head>
<body>
  <h1>Üç Parametreli Fonksiyon</h1>
  <p id="sonuc"></p>
  <script>
    function carp(a, b, c) {
      return a * b * c;
    }
    var sonuc = carp(4, 5, 6);
    document.getElementById("sonuc").innerHTML =
      "carp(4, 5, 6) işleminin sonucu: <b>" + sonuc + "</b>";
  </script>
</body>
</html>`,
  },
  {
    key: 'j4',
    unit: 'js',
    page: 184,
    title: 'Kullanıcı adı ve şifre kontrolü',
    code: `<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="UTF-8">
  <title>Giriş Kontrolü</title>
  <style>
    body { font-family: Arial, sans-serif; padding: 16px; }
    .kutu { max-width: 320px; border: 1px solid #cbd5e1; border-radius: 8px; padding: 16px; background: #f8fafc; }
    label { display: block; margin-top: 8px; font-weight: bold; }
    input { width: 100%; padding: 6px; margin-top: 4px; box-sizing: border-box; }
    button { margin-top: 12px; padding: 8px 18px; }
    #mesaj { margin-top: 12px; font-weight: bold; }
  </style>
</head>
<body>
  <h1>Giriş Kontrolü</h1>
  <div class="kutu">
    <label for="kullanici">Kullanıcı adı</label>
    <input type="text" id="kullanici" placeholder="Kullanıcı adınız">
    <label for="sifre">Şifre</label>
    <input type="password" id="sifre" placeholder="Şifreniz">
    <button type="button" onclick="girisKontrol()">Giriş Yap</button>
    <p id="mesaj"></p>
  </div>
  <p>Deneme bilgileri: kullanıcı adı <b>Javascript</b>, şifre <b>12345</b></p>
  <script>
    function girisKontrol() {
      var kullanici = document.getElementById("kullanici").value;
      var sifre = document.getElementById("sifre").value;
      var mesaj = document.getElementById("mesaj");
      if (kullanici == "Javascript" && sifre == "12345") {
        mesaj.style.color = "green";
        mesaj.innerHTML = "Girişiniz Onaylandı.";
      } else {
        mesaj.style.color = "red";
        mesaj.innerHTML = "Kullanıcı adı veya şifre hatalı.";
      }
    }
  </script>
</body>
</html>`,
  },
  {
    key: 'j5',
    unit: 'js',
    page: 191,
    title: 'Dizi – 100 rastgele sayıyı büyükten küçüğe sıralama',
    code: `<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="UTF-8">
  <title>Rastgele Sayılar</title>
  <style>
    body { font-family: Arial, sans-serif; padding: 16px; }
    #sonuc { background: #f1f5f9; border: 1px solid #cbd5e1; border-radius: 8px; padding: 12px; line-height: 1.7; word-break: break-word; }
  </style>
</head>
<body>
  <h1>100 Rastgele Sayı (Büyükten Küçüğe)</h1>
  <div id="sonuc"></div>
  <script>
    var sayilar = [];
    for (var i = 0; i < 100; i++) {
      sayilar.push(Math.floor(Math.random() * 1000) + 1);
    }
    sayilar.sort(function (a, b) { return b - a; });
    document.getElementById("sonuc").innerHTML = sayilar.join(", ");
  </script>
</body>
</html>`,
  },
  {
    key: 'j6',
    unit: 'js',
    page: 195,
    title: 'Zamanlayıcı – 60’tan 0’a bir dakikada sayma',
    code: `<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="UTF-8">
  <title>Geri Sayım</title>
  <style>
    body { font-family: Arial, sans-serif; padding: 16px; }
    #sayilar { display: flex; flex-wrap: wrap; gap: 6px; max-width: 640px; }
    #sayilar span { background: #dbeafe; border: 1px solid #93c5fd; border-radius: 6px; padding: 4px 10px; font-weight: bold; }
    span.yazi { background: #fde68a; border-color: #f59e0b; }
  </style>
</head>
<body>
  <h1>60’tan 0’a Geri Sayım</h1>
  <p>Bir dakika boyunca saniyede bir sayı yazılır. Son dört sayı (3, 2, 1, 0) yazıyla gösterilir.</p>
  <div id="sayilar"></div>
  <script>
    var sayi = 60;
    var yazilar = { 3: "üç", 2: "iki", 1: "bir", 0: "sıfır" };
    var metronom = setInterval(function () {
      var kutu = document.createElement("span");
      if (sayi <= 3) {
        kutu.className = "yazi";
        kutu.textContent = yazilar[sayi];
      } else {
        kutu.textContent = sayi;
      }
      document.getElementById("sayilar").appendChild(kutu);
      if (sayi === 0) {
        clearInterval(metronom);
      }
      sayi--;
    }, 1000);
  </script>
</body>
</html>`,
  },
];

export const BOOK_EXERCISE_TOTAL = BOOK_EXERCISES.length;
