/* ==================================================================
   Ch1vas Code — Web Tabanlı Uygulama Geliştirme 11 (MEB) uygulamaları
   Each application is a ready-to-run HTML page taken from the book:
   HTML5 (Unit 3), CSS (Unit 4) and JavaScript (Unit 5).
   Labels use the book page and application number: "Page 100 · 4".
================================================================== */

const IMG = (seed, w, h) => `https://picsum.photos/seed/ch1vas-${seed}/${w}/${h}`;

export const BOOK_UNITS = [
  {
    id: 'html',
    apps: [
      {
        page: 47,
        no: 1,
        title: 'HTML iskeleti – İlk HTML sayfam',
        code: `<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="utf-8">
  <title>İlk HTML Sayfam</title>
</head>
<body>
  <h1>Merhaba Dünya</h1>
  <p>Bu benim ilk web sayfam</p>
</body>
</html>`,
      },
      {
        page: 49,
        no: 2,
        title: 'Meta etiketleri – head bölümü',
        code: `<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="UTF-8">
  <meta name="description" content="Web Tasarımı ve Programlama">
  <meta name="keywords" content="HTML, CSS, JavaScript">
  <meta name="author" content="İKRA">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Meta Etiketleri</title>
</head>
<body>
  <h1>Meta Etiketleri</h1>
  <p>Sayfa kaynak kodunu görmek için sayfaya sağ tıklayın ve "Sayfa Kaynağını Görüntüle" seçeneğini seçin.</p>
</body>
</html>`,
      },
      {
        page: 50,
        no: 3,
        title: 'Viewport ayarı – tüm cihazlarda düzgün görünüm',
        code: `<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>WEB TABANLI UYGULAMA GELİŞTİRME</title>
  <style>
    body { background-color: #eaf4ff; font-family: Arial, sans-serif; padding: 20px; }
  </style>
</head>
<body>
  <h1>Viewport Ayarı</h1>
  <p>Bu sayfa tüm cihazlarda düzgün görüntülenir.</p>
</body>
</html>`,
      },
      {
        page: 51,
        no: 4,
        title: 'Title etiketi – ANASAYFA, HAKKIMDA, İLETİŞİM sayfaları',
        code: `<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="utf-8">
  <title>ANASAYFA</title>
</head>
<body>
  <!-- HAKKIMDA sayfası için: <title>HAKKIMDA</title> -->
  <!-- İLETİŞİM sayfası için: <title>İLETİŞİM</title> -->
  <h1>ANASAYFA</h1>
  <p>Bu sayfanın sekme başlığı ANASAYFA'dır.</p>
</body>
</html>`,
      },
      {
        page: 56,
        no: 5,
        title: 'Başlık etiketleri h1 – h6',
        code: `<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="utf-8">
  <title>Başlık Etiketleri</title>
</head>
<body>
  <h1>Türkiye</h1>
  <h2>Türkiye</h2>
  <h3>Türkiye</h3>
  <h4>Türkiye</h4>
  <h5>Türkiye</h5>
  <h6>Türkiye</h6>
</body>
</html>`,
      },
      {
        page: 57,
        no: 6,
        title: 'Paragraflar ve metin biçimlendirme',
        code: `<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="utf-8">
  <title>Metin Biçimlendirme Uygulaması</title>
</head>
<body>
  <p>
    Bu, <u>metnin</u> altını çizer <br>
    Bu <b>kalın</b> bir metindir <br>
    Bu <strong>Güçlü</strong> bir metin <br>
    Bu <i>italik</i> metindir <br>
    Bu, metin <em>vurgulu</em> <br>
    Bu, kelime <mark>işaretli</mark> <br>
    Bu <small>küçük</small> bir metin <br>
    Bu <big>büyük</big> metin <br>
    Bu <del>metin değil</del> bu metin olmalı <br>
    Lütfen ŞU yerine <ins>BUNU</ins> ekleyin <br>
    H<sub>2</sub>O <br>
    <hr>
    x<sup>3</sup> <br>
    Ben <strike>bu metni değil</strike> bu metni istiyorum <br>
    Bu <tt>farklı</tt> bir yazı tipidir
  </p>
</body>
</html>`,
      },
      {
        page: 62,
        no: 7,
        title: 'Atatürk’ün Gençliğe Hitabesi',
        code: `<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="utf-8">
  <title>Gençliğe Hitabe</title>
</head>
<body>
  <p><strong>ATATÜRK'ÜN GENÇLİĞE HİTABESİ</strong></p>
  <p>
    <b>Ey Türk gençliği!</b> <ins>Birinci vazifen;</ins> <br>
    Türk istiklalini, <br>
    Türk cumhuriyetini, <u>ilelebet muhafaza ve müdafaa etmektir.</u>
  </p>
  <p>
    <mark>Mevcudiyetinin ve istikbalinin yegâne temeli budur.</mark> Bu temel, senin en kıymetli hazinendir.
    İstikbalde dahi seni bu hazineden mahrum etmek isteyecek dâhilî ve haricî bedhahların olacaktır.
    Bir gün, istiklal ve cumhuriyeti müdafaa mecburiyetine düşersen, vazifeye atılmak için içinde
    bulunacağın vaziyetin imkân ve şeraitini düşünmeyeceksin. Bu imkân ve şerait, çok namüsait bir
    mahiyette tezahür edebilir. İstiklal ve cumhuriyetine kastedecek düşmanlar, bütün dünyada emsali
    görülmemiş bir galibiyetin mümessili olabilirler. Cebren ve hile ile aziz vatanın bütün kaleleri
    zapt edilmiş, bütün tersanelerine girilmiş, bütün orduları dağıtılmış ve memleketin her köşesi
    bilfiil işgal edilmiş olabilir. Bütün bu şeraitten daha elim ve daha vahim olmak üzere, memleketin
    dâhilinde iktidara sahip olanlar, gaflet ve dalalet ve hatta hıyanet içinde bulunabilirler. Hatta
    bu iktidar sahipleri, şahsi menfaatlerini müstevlilerin siyasi emelleriyle tevhit edebilirler.
    Millet, fakruzaruret içinde harap ve bitap düşmüş olabilir.
  </p>
  <p>
    <b>Ey Türk istikbalinin evladı!</b>
    <em>İşte, bu ahval ve şerait içinde dahi vazifen, Türk istiklal ve cumhuriyetini kurtarmaktır.
    Muhtaç olduğun kudret, damarlarındaki asil kanda mevcuttur.</em>
  </p>
  <p><b>Mustafa Kemal Atatürk</b></p>
  <small>20 Ekim 1927</small>
</body>
</html>`,
      },
      {
        page: 68,
        no: 8,
        title: 'Anlamsal HTML tablo komutları – Yazılı Notları',
        code: `<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="utf-8">
  <title>Anlamsal Tablo</title>
</head>
<body>
  <table border="1" cellpadding="5">
    <caption>Yazılı Notları</caption>
    <thead>
      <tr>
        <th>İsim</th>
        <th>Not</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Halide Edip</td>
        <td>100</td>
      </tr>
      <tr>
        <td>Sabiha</td>
        <td>90</td>
      </tr>
      <tr>
        <td>Gökçen</td>
        <td>80</td>
      </tr>
    </tbody>
    <tfoot>
      <tr>
        <td>Ortalama</td>
        <td>95</td>
      </tr>
    </tfoot>
  </table>
</body>
</html>`,
      },
      {
        page: 69,
        no: 9,
        title: 'Metin biçimlendirmede kullanılan diğer etiketler',
        code: `<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="utf-8">
  <title>Diğer Metin Etiketleri</title>
</head>
<body>
  <p><abbr title="Hyper Text Markup Language">HTML</abbr></p>
  <p><bdo dir="ltr">Bu metin soldan sağa doğru.</bdo></p>
  <p><bdo dir="rtl">Bu metin sağdan sola doğru.</bdo></p>
  <p><cite>Web Tabanlı Uygulama Geliştirme</cite> Komisyon, 2021.</p>
  <p>HTML <code>table</code> etiketi tablo oluşturur.</p>
  <p><dfn>HTML</dfn> standart metin işaretleme dilidir.</p>
  <p><dfn title="Hyper Text Markup Language">HTML</dfn> standart metin işaretleme dilidir.</p>
  <p><dfn><abbr title="HyperText Markup Language">HTML</abbr></dfn> standart metin işaretleme dilidir.</p>
  <p><dfn id="htmlreferans">HTML</dfn> standart metin işaretleme dilidir.</p>
  <p>Kopyalama klavye kısayolu: <kbd>Ctrl</kbd>+<kbd>C</kbd></p>
  <p>Bakınız, şair vatanı ne güzel tarif ediyor:<br><q>Bayrakları bayrak yapan üstündeki kandır.<br>Toprak eğer uğrunda ölen varsa vatandır.</q></p>
  <p><samp>Örnek bilgisayar program çıktısı</samp></p>
  <p>İlk ders <time>09:00</time>'da başlıyor.</p>
  <p>Matematik Kuralı: <var>x</var>(<var>y</var>+<var>z</var>)=<var>xy</var>+<var>xz</var></p>
  <details>
    <summary>Göster / Gizle</summary>
    <p>Başlık tıklandığında içeriğe ulaşabilirsiniz.</p>
  </details>
</body>
</html>`,
      },
      {
        page: 70,
        no: 10,
        title: 'HTML5 belge şablonu – div etiketiyle',
        code: `<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="utf-8">
  <title>DIV ile HTML Şablonu</title>
  <style>
    body { margin: 0; font-family: Arial, sans-serif; }
    .header, .nav, .aside, .footer, .header2, .article, .footer2 {
      padding: 12px; border: 1px solid #8a93a3; margin: 4px; background: #eef3fa;
    }
    .section { display: block; padding: 4px; }
  </style>
</head>
<body>
  <div class="header">header</div>
  <div class="nav">nav</div>
  <div class="section">
    <div class="header2">header2</div>
    <div class="article">article</div>
    <div class="footer2">footer2</div>
  </div>
  <div class="aside">aside</div>
  <div class="footer">footer</div>
</body>
</html>`,
      },
      {
        page: 82,
        no: 11,
        title: 'Video etiketi ile sayfaya video ekleme',
        code: `<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="utf-8">
  <title>Video Ekleme</title>
</head>
<body>
  <h1>Video Ekleme</h1>
  <video controls width="480">
    <source src="http://meb.ai/KR71t6" type="video/mp4">
    Tarayıcınız video ögesini desteklemiyor.
  </video>
  <br><br>
  <video controls width="480">
    <source src="http://meb.ai/UeSk1O" type="video/mp4">
    Tarayıcınız video ögesini desteklemiyor.
  </video>
</body>
</html>`,
      },
      {
        page: 85,
        no: 12,
        title: 'Audio etiketi ile sayfaya ses ekleme',
        code: `<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="utf-8">
  <title>Ses Ekleme</title>
</head>
<body>
  <h1>Ses Ekleme</h1>
  <audio controls>
    <source src="http://meb.ai/fN7MRY" type="audio/mp3">
    Tarayıcınız ses ögesini desteklemiyor.
  </audio>
  <br><br>
  <audio controls>
    <source src="http://meb.ai/U4S81U" type="audio/mp3">
    Tarayıcınız ses ögesini desteklemiyor.
  </audio>
</body>
</html>`,
      },
      {
        page: 86,
        no: 13,
        title: 'Href özelliği ve bağlantı türleri',
        code: `<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="utf-8">
  <title>Href Özelliği</title>
</head>
<body>
  <h1>Bağlantı Türleri</h1>
  <p><a href="#">Hedefsiz bağlantı</a></p>
  <p><a href="#cipa">Aynı sayfada bir etiket</a></p>
  <p><a href="aynisite-sayfa.html">Aynı sitede sayfa bağlantısı</a></p>
  <p><a href="aynisite-dosya.pdf">Aynı sitede dosya bağlantısı</a></p>
  <p><a href="https://mtegm.meb.gov.tr">Başka bir site bağlantısı</a></p>
  <p><a href="https://mtegm.meb.gov.tr/www/sss.php">Başka sitede sayfa bağlantısı</a></p>
  <p><a href="https://mtegm.meb.gov.tr" target="_blank">Yeni sekmede açılır (target="_blank")</a></p>
  <p><a href="mailto:info@site.com.tr">e-posta gönder</a></p>
  <br><br><br><br><br><br><br><br><br><br>
  <h2 id="cipa">Çıpa hedefi</h2>
  <p>"Aynı sayfada bir etiket" bağlantısı buraya gelir.</p>
</body>
</html>`,
      },
      {
        page: 87,
        no: 14,
        title: 'Sayfa içi bağlantılar – name özelliği',
        code: `<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="utf-8">
  <title>Sayfa İçi Bağlantılar</title>
</head>
<body>
  <nav>
    <a name="icindekiler"><h2>İÇİNDEKİLER</h2></a>
    <ul>
      <li><a href="#Bolum1">HTML5</a></li>
      <li><a href="#Bolum2">CSS</a></li>
      <li><a href="#Bolum3">JavaScript</a></li>
      <li><a href="#Bolum4">ASP.Net Core</a></li>
    </ul>
    <p>Açıklama<br>………<br>………</p>
  </nav>
  <figure>
    <img src="${IMG('logo', 120, 120)}" alt="logom">
    <figcaption><a href="https://www.eba.gov.tr">Benim Logom</a>, daha fazla bilgi için</figcaption>
  </figure>
  <p>Web Sayfası İçeriği</p>
  <article>
    <section>
      <a name="Bolum1">HTML5 Bölümü</a> <a href="#icindekiler">İçindekiler</a>
      <p>Açıklama<br>………<br>………</p>
    </section>
  </article>
  <br><br><br>
  <article>
    <section>
      <a name="Bolum2">CSS Bölümü</a> <a href="#icindekiler">İçindekiler</a>
      <p>Açıklama<br>………<br>………</p>
    </section>
  </article>
  <br><br><br>
  <article>
    <section>
      <a name="Bolum3">JavaScript Bölümü</a> <a href="#icindekiler">İçindekiler</a>
      <p>Açıklama<br>………<br>………</p>
    </section>
  </article>
  <br><br><br>
  <article>
    <section>
      <a name="Bolum4">ASP.Net Core Bölümü</a> <a href="#icindekiler">İçindekiler</a>
      <p>Açıklama<br>………<br>………</p>
    </section>
  </article>
  <footer>
    <h3 id="yazar">HTML5 Yazarı</h3>
  </footer>
</body>
</html>`,
      },
      {
        page: 90,
        no: 15,
        title: 'HTML bağlantıları – site sayfaları arası bağlantılar',
        code: `<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="utf-8">
  <title>Bağlantılar – Anasayfa</title>
</head>
<body>
  <h1>Bu ANASAYFA</h1>
  <p>
    <a href="index.html">anasayfa</a> |
    <a href="hakkimda.html">hakkımda</a> |
    <a href="galeri.html">galeri</a> |
    <a href="urunler.html">ürünler</a> |
    <a href="iletisim.html">iletişim</a> |
    <a href="mailto:mailadresim@benimwebsayfam.com.tr">Eposta Gönder</a>
  </p>
  <h2>Diğer bağlantı örnekleri</h2>
  <p><a href="https://www.eba.gov.tr"><img src="${IMG('kopru', 180, 100)}" alt="Köprü resmi"></a></p>
  <p><a href="dosya.pdf">Dosyayı İndir</a></p>
  <p><a href="http://www.eba.gov.tr/dosya.pdf">Dosyayı İndir (başka site)</a></p>
</body>
</html>`,
      },
      {
        page: 93,
        no: 16,
        title: 'HTML5 form – diğer input veri tipleri',
        code: `<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="utf-8">
  <title>Form Veri Tipleri</title>
</head>
<body>
  <h1>Form Veri Tipleri</h1>
  <form>
    <p>Renk seçin: <input type="color" name="renk"></p>
    <p>Doğum tarihi: <input type="date" name="dogumtarihi"></p>
    <p>Doğum günü: <input type="datetime-local" name="dogumgunu"></p>
    <p>Ay ve Yıl: <input type="month" name="ay"></p>
    <p>Hafta ve Yıl: <input type="week" name="hafta"></p>
    <p>Randevu saati: <input type="time" name="randevusaat"></p>
    <p>Randevu tarihi ve saati: <input type="datetime-local" name="randevutarih"></p>
    <p>E-posta: <input type="email" name="eposta"></p>
    <p>Web sayfanız: <input type="url" name="weburl"></p>
    <p>Sayı (1-9): <input type="number" name="sec" min="1" max="9"></p>
    <p>Parola: <input type="password" name="sifre"></p>
    <p>Aralık (1-9): <input type="range" name="secim" min="1" max="9"></p>
    <p>Arama: <input type="search" name="arama"></p>
    <p>GSM: <input type="tel" name="gsmno"></p>
    <p>Dosya: <input type="file" name="dosya"></p>
  </form>
</body>
</html>`,
      },
    ],
  },
  {
    id: 'css',
    apps: [
      {
        page: 105,
        no: 1,
        title: 'Satır içi CSS – renkli paragraf',
        code: `<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="utf-8">
  <title>Satır İçi CSS</title>
</head>
<body>
  <p style="color:white; background-color:red;">
    Korkma, sönmez bu şafaklarda yüzen al sancak;<br>
    Sönmeden yurdumun üstünde tüten en son ocak.<br>
    O benim milletimin yıldızıdır, parlayacak;<br>
    O benimdir, o benim milletimindir ancak.
  </p>
</body>
</html>`,
      },
      {
        page: 107,
        no: 2,
        title: 'Haricî CSS ekleme yöntemi',
        code: `<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="utf-8">
  <title>Harici CSS</title>
  <!-- Kitapta bu kurallar KutuAyarlari.css ve ResimAyarlari.css dosyalarındadır. -->
  <style>
    div { font-size:34px; color:white; background-color:purple; }
    img { width: 200px; height: 200px; }
  </style>
</head>
<body>
  <div>
    Web sitenize <b>harici CSS</b> sayfaları ekleyerek sayfalarınızı tasarlamak çok kolaylaşmaktadır.
  </div>
  <img src="${IMG('harici', 200, 200)}" alt="Galeri resmi">
</body>
</html>`,
      },
      {
        page: 112,
        no: 3,
        title: 'Etiket seçici – sıralı liste ve resimler',
        code: `<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="utf-8">
  <title>Etiket Seçiciler</title>
  <style>
    body { background-color:skyblue; }
    li { color:black; font-size: 16px; text-decoration: underline; }
    img { width:220px; height:130px; }
  </style>
</head>
<body>
  <ol type="1">
    <li>HTML</li>
    <li>CSS</li>
    <li>JAVASCRIPT</li>
    <li>ASP .NET CORE</li>
  </ol>
  <img src="${IMG('etiket1', 220, 130)}" alt="Resim 1">
  <img src="${IMG('etiket2', 220, 130)}" alt="Resim 2">
</body>
</html>`,
      },
      {
        page: 113,
        no: 4,
        title: 'Etiket seçici – HTML harfleri',
        code: `<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="utf-8">
  <title>HTML Harfleri</title>
  <style>
    body { background-color:skyblue; }
    div {
      border:2px solid gray;
      width: 20px;
      height: 20px;
      background-color: orange;
      text-align: center;
    }
  </style>
</head>
<body>
  <div><b>H</b></div>
  <div><b>T</b></div>
  <div><b>M</b></div>
  <div><b>L</b></div>
</body>
</html>`,
      },
      {
        page: 114,
        no: 5,
        title: 'ID seçici – manzara kartı',
        code: `<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="utf-8">
  <title>ID Seçiciler</title>
  <style>
    body { background-color:orange; }
    #resim { width:220px; height:130px; border-radius: 20px; }
    #baslik { margin-left:65px; }
  </style>
</head>
<body>
  <img src="${IMG('manzara', 220, 130)}" id="resim" alt="Manzara">
  <h3 id="baslik">Manzara</h3>
</body>
</html>`,
      },
      {
        page: 115,
        no: 6,
        title: 'ID seçici – CSS harfleri',
        code: `<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="utf-8">
  <title>CSS Harfleri</title>
  <style>
    div { width:35px; height:35px; font-size:30px; text-align: center; }
    #kutu1 { background-color: tomato; }
    #kutu2 { background-color: teal; }
    #kutu3 { background-color: purple; }
  </style>
</head>
<body>
  <div id="kutu1"><b>C</b></div>
  <div id="kutu2"><b>S</b></div>
  <div id="kutu3"><b>S</b></div>
</body>
</html>`,
      },
      {
        page: 115,
        no: 7,
        title: 'Sınıf (class) seçici – resim galerisi',
        code: `<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="utf-8">
  <title>Class Seçiciler</title>
  <style>
    body { background-color:lightcyan; }
    .galeri {
      width: 160px;
      height: 90px;
      border-style: solid;
      border-width: 2px;
      border-color: darkorange;
      border-radius: 10px;
    }
  </style>
</head>
<body>
  <img src="${IMG('uzay', 160, 90)}" class="galeri" alt="Uzay">
  <img src="${IMG('kumsal', 160, 90)}" class="galeri" alt="Kumsal">
  <img src="${IMG('gunbatimi', 160, 90)}" class="galeri" alt="Gün batımı">
  <img src="${IMG('yildizlar', 160, 90)}" class="galeri" alt="Yıldızlar">
</body>
</html>`,
      },
      {
        page: 116,
        no: 8,
        title: 'Sınıf ve ID seçici – JavaScript harfleri',
        code: `<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="utf-8">
  <title>JavaScript Harfleri</title>
  <style>
    body { background-color:orange; }
    .harf { font-size:30px; }
    #ozelHarf { font-size:40px; color:white; }
  </style>
</head>
<body>
  <span class="harf" id="ozelHarf"><b>J</b></span>
  <span class="harf"><b>S</b></span>
  <span class="harf"><b>C</b></span>
  <span class="harf"><b>R</b></span>
  <span class="harf"><b>I</b></span>
  <span class="harf"><b>P</b></span>
  <span class="harf"><b>T</b></span>
</body>
</html>`,
      },
      {
        page: 117,
        no: 9,
        title: 'Çoklu (multiple) seçiciler',
        code: `<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="utf-8">
  <title>Çoklu Seçiciler</title>
  <style>
    body { background-color:purple; }
    p,b,ul { color:white; font-size:16px; width: 300px; }
  </style>
</head>
<body>
  <p><b>Program</b>, herhangi bir elektronik cihaza bir işlem yaptırmak için
  yazılan komutlar dizisidir.</p>
  <b>Elektronik cihazlar;</b>
  <ul>
    <li>Bilgisayar</li>
    <li>Cep telefonu</li>
    <li>Tablet</li>
    <li>Elektronik ev aletleri vb.</li>
  </ul>
</body>
</html>`,
      },
      {
        page: 118,
        no: 10,
        title: 'Çocuk (child) seçiciler – kullanıcı profili',
        code: `<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="utf-8">
  <title>Çocuk Seçiciler</title>
  <style>
    div { background-color:darkcyan; border:2px solid; width:400px; }
    div > img { width: 100px; height:100px; }
    div > b { color:white; }
  </style>
</head>
<body>
  <div>
    <b>KULLANICI PROFİLİ</b>
    <hr>
    <img src="${IMG('profil-bayan', 100, 100)}" alt="Profil resmi">
    <b>Zeynep</b>
    <p>
      <b>HTML, CSS kodlayabiliyor.</b>
    </p>
  </div>
</body>
</html>`,
      },
      {
        page: 119,
        no: 11,
        title: 'Torun (descendant) ve çocuk seçiciler',
        code: `<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="utf-8">
  <title>Torun Seçiciler</title>
  <style>
    div { background-color:seagreen; border:2px solid; width:400px; }
    div > img { width: 100px; height:100px; }
    div b { color:white; }
  </style>
</head>
<body>
  <div>
    <b>KULLANICI PROFİLİ</b>
    <hr>
    <img src="${IMG('profil-bay', 100, 100)}" alt="Profil resmi">
    <b>Mehmet Ali</b>
    <p>
      <b>Python kodlayabiliyor.</b>
    </p>
  </div>
</body>
</html>`,
      },
      {
        page: 121,
        no: 12,
        title: 'Sözde sınıf seçiciler – bağlantı durumları',
        code: `<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="utf-8">
  <title>Sözde Sınıf Seçiciler</title>
  <style>
    body { background-color: indigo; }
    a:link { color:orange; font-size:22px; }
    a:visited { color:gray; }
    a:hover { background-color:white; cursor:pointer; }
    a:active { font-size: 30px; }
  </style>
</head>
<body>
  <ul>
    <li><a href="#etiket">Etiket</a></li>
    <li><a href="#ozellik">Özellik</a></li>
    <li><a href="#deger">Değer</a></li>
    <li><a href="#fonksiyon">Fonksiyon</a></li>
  </ul>
</body>
</html>`,
      },
      {
        page: 123,
        no: 13,
        title: 'Sözde eleman seçiciler – first-letter ve first-line',
        code: `<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="utf-8">
  <title>Sözde Eleman Seçiciler</title>
  <style>
    div { width: 250px; background-color:indigo; color:white; border-radius: 5px; padding: 8px; }
    p::first-letter { font-size:20px; font-weight: bold; margin-left:10px; }
    p::first-line { background-color: orange; color:black; }
  </style>
</head>
<body>
  <div>
    <p>Makine dili "1" ve "0" lardan oluşan kod blokları ile yazılır.
    Makine dilinde kod yazılması ve yazılan kodun anlaşılması oldukça zordur.</p>
    <p>"0" sayısı ilk olarak Hârezmî tarafından tanımlanmıştır.</p>
  </div>
</body>
</html>`,
      },
      {
        page: 128,
        no: 14,
        title: 'Görünüm ayarları – display: inline',
        code: `<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="utf-8">
  <title>Display Ayarları</title>
  <style>
    body { background-color: purple; }
    div { background-color:orange; width: 100px; height: 100px; display: inline; }
  </style>
</head>
<body>
  <div>kutu1</div>
  <div>kutu2</div>
</body>
</html>`,
      },
      {
        page: 129,
        no: 15,
        title: 'Float ve clear ile sayfa tasarımı',
        code: `<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="utf-8">
  <title>Float ve Clear</title>
  <style>
    html, body { height: 100%; margin: 0; }
    body { text-align: center; }
    #banner { background-color: tomato; width: 100%; height: 40px; }
    #left { background-color: lightseagreen; width: 25%; height: 80%; float:left; }
    #center { width: 50%; height: 80%; float: left; }
    #right { background-color: lightseagreen; width: 25%; height: 80%; float: left; }
    #footer { background-color: darkgray; width: 100%; height: 40px; clear: both; }
  </style>
</head>
<body>
  <div id="banner">Üst Bölüm (Menüler vs.)</div>
  <div id="left">Sol İçerik Bölümü</div>
  <div id="center">Orta İçerik Bölümü</div>
  <div id="right">Sağ İçerik Bölümü</div>
  <div id="footer">Alt Bölüm</div>
</body>
</html>`,
      },
      {
        page: 130,
        no: 16,
        title: 'Mesajlaşma uygulaması – gelen mesaj kutuları',
        code: `<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="utf-8">
  <title>Gelen Mesaj Kutusu</title>
  <style>
    body { background-color:lightyellow; }
    a { text-decoration: none; }
    .mesajKutusu {
      clear: both; margin-top: 10px; background-color:lightsteelblue;
      width: 250px; height: 60px; border-radius: 15px;
    }
    .mesajKutusu:hover { background-color:lavender; cursor:pointer; }
    .mesajKutusu img { width: 50px; height: 50px; border-radius: 35px; float: left; margin:5px; }
    span { font-size: 18px; margin-left: 20px; margin-top:20px; }
    .adSoyad { padding-top:10px; color:black; margin-left: 20px; }
    .tarih { padding-top:5px; font-size:10px; color:dimgray; margin-left: 20px; }
  </style>
</head>
<body>
  <div class="mesajKutusu">
    <a href="mesajlar1.html">
      <img src="${IMG('kisi1', 50, 50)}" alt="Kişi 1">
      <div class="adSoyad">Harun (Mühendis)</div>
      <div class="tarih">bugün 22:00</div>
    </a>
  </div>
  <div class="mesajKutusu">
    <a href="mesajlar2.html">
      <img src="${IMG('kisi2', 50, 50)}" alt="Kişi 2">
      <div class="adSoyad">Zeynep (Öğretmen)</div>
      <div class="tarih">bugün 21:15</div>
    </a>
  </div>
  <div class="mesajKutusu">
    <a href="mesajlar3.html">
      <img src="${IMG('kisi3', 50, 50)}" alt="Kişi 3">
      <div class="adSoyad">Mert (Öğrenci)</div>
      <div class="tarih">dün 18:40</div>
    </a>
  </div>
  <div class="mesajKutusu">
    <a href="mesajlar4.html">
      <img src="${IMG('kisi4', 50, 50)}" alt="Kişi 4">
      <div class="adSoyad">Elif (Doktor)</div>
      <div class="tarih">dün 09:05</div>
    </a>
  </div>
</body>
</html>`,
      },
      {
        page: 133,
        no: 17,
        title: 'Göreceli (relative) pozisyon',
        code: `<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="utf-8">
  <title>Göreceli Pozisyon</title>
  <style>
    .kutuSablonu {
      display: inline-block; width: 50px; height: 50px;
      background-color: lightskyblue; border: 2px solid black;
    }
    .goreceliKutu { position: relative; left:30px; top:30px; }
  </style>
</head>
<body>
  <div class="kutuSablonu">Kutu 1</div>
  <div class="kutuSablonu">Kutu 2</div>
  <div class="kutuSablonu goreceliKutu">Kutu 3</div>
  <div class="kutuSablonu">Kutu 4</div>
</body>
</html>`,
      },
      {
        page: 134,
        no: 18,
        title: 'Göreceli kapsayıcı içinde mutlak (absolute) pozisyon',
        code: `<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="utf-8">
  <title>Mutlak Pozisyon</title>
  <style>
    div { background-color: lightskyblue; display: inline-block; border: 2px solid black; }
    .kutu1 { width: 100px; height: 150px; }
    .kutu2 { width: 200px; height: 150px; position: relative; }
    .kutu3 { width: 120px; height: 70px; position: absolute; left: 50px; top: 50px; }
  </style>
</head>
<body>
  <div class="kutu1">Kutu 1</div>
  <div class="kutu2">
    Kutu 2
    <div class="kutu3">Kutu 3</div>
  </div>
</body>
</html>`,
      },
      {
        page: 135,
        no: 19,
        title: 'Sabit (fixed) pozisyon – aşağı kaydırma oku',
        code: `<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="utf-8">
  <title>Sabit Pozisyon</title>
  <style>
    html, body { height: 100%; margin: 0; }
    body { text-align: center; }
    #banner { background-color: tomato; width: 100%; height: 40px; }
    #left { background-color: lightseagreen; width: 25%; height: 80%; float:left; }
    #center { width: 50%; height: 80%; float: left; }
    #right { background-color: lightseagreen; width: 25%; height: 80%; float: left; }
    #footer { background-color: darkgray; width: 100%; height: 40px; clear: both; }
    #kaydirmaCubugu { position: fixed; bottom:60px; right: 20px; width:30px; height:30px; }
  </style>
</head>
<body>
  <div id="banner">Üst Bölüm (Menüler vs.)</div>
  <div id="left">Sol İçerik Bölümü</div>
  <div id="center">Orta İçerik Bölümü</div>
  <div id="right">Sağ İçerik Bölümü</div>
  <div id="footer">Alt Bölüm</div>
  <img id="kaydirmaCubugu" src="${IMG('asagi-ok', 60, 60)}" alt="Aşağı ok">
</body>
</html>`,
      },
      {
        page: 136,
        no: 20,
        title: 'CSS ile özel kart tasarımı',
        code: `<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="utf-8">
  <title>Özel Kart Tasarımı</title>
  <style>
    .kart {
      width: 150px; height:200px; background-color: #021037; color:white;
      border-radius: 10px; text-align: center; display: inline-block;
      margin-right:20px; box-shadow: 10px 10px 5px 0px rgba(0,0,0,0.75);
    }
    .profilSablon {
      position: relative; width: 150px; height: 100px;
      background: url("${IMG('yildizlar-bg', 150, 100)}");
      background-size: 150px 100px; background-position: center;
      border-top-left-radius: 10px; border-top-right-radius: 10px;
    }
    .profilResim {
      position: absolute; left:50px; top:75px; width: 50px; height: 50px;
      border-radius: 25px; border:2px solid white; z-index: 2;
    }
    .kart p { font-size: 10px; margin-top: 30px; }
    .kart b { font-size: 12px; }
    .kart hr { width: 100px; margin-left:25px; }
  </style>
</head>
<body>
  <div class="kart">
    <div class="profilSablon">
      <img src="${IMG('personel1', 50, 50)}" class="profilResim" alt="Personel 1">
    </div>
    <p><b>Personel 1</b><br>Personel ile ilgili bilgiler buraya yazılacaktır.</p><hr>
  </div>
  <div class="kart">
    <div class="profilSablon">
      <img src="${IMG('personel2', 50, 50)}" class="profilResim" alt="Personel 2">
    </div>
    <p><b>Personel 2</b><br>Personel ile ilgili bilgiler buraya yazılacaktır.</p><hr>
  </div>
  <div class="kart">
    <div class="profilSablon">
      <img src="${IMG('personel3', 50, 50)}" class="profilResim" alt="Personel 3">
    </div>
    <p><b>Personel 3</b><br>Personel ile ilgili bilgiler buraya yazılacaktır.</p><hr>
  </div>
</body>
</html>`,
      },
      {
        page: 139,
        no: 21,
        title: 'Klasik ve geçişli renkler – renkli kutular',
        code: `<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="utf-8">
  <title>Renkli Kutular</title>
  <style>
    div { height: 100px; color:white; font-size:20px; border-radius: 10px; }
    .gecisli1 { width: 20%; background: linear-gradient(to right, skyblue, #23538A); }
    .gecisli2 { width: 30%; background: linear-gradient(to left, red, black); }
    .gecisli3 { width: 40%; background: linear-gradient(to right top, #0cbaba, #380036, darksalmon); }
    div:hover {
      width: 1000px;
      cursor:pointer;
      transition-property: width;
      transition-duration: 0.5s;
      transition-delay: 0.1s;
    }
  </style>
</head>
<body>
  <div class="gecisli1">Renkli Kutu 1</div>
  <div class="gecisli2">Renkli Kutu 2</div>
  <div class="gecisli3">Renkli Kutu 3</div>
</body>
</html>`,
      },
      {
        page: 141,
        no: 22,
        title: 'Tipografi kodları – makale biçimlendirme',
        code: `<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="utf-8">
  <title>Makale</title>
  <style>
    .makale { width: 618px; margin:auto; }
    h2 {
      font-size: 2.5em; font-family: Georgia; text-shadow: 1px 1px 1px gainsboro;
      letter-spacing: 0.1em; color: rgb(231, 62, 46);
    }
    h2 span {
      display: block; margin-top: 0.5em; font-family: Verdana; font-size: 0.6em;
      font-weight: normal; letter-spacing: 0em; text-shadow: none;
    }
    .yazar_tarih {
      font-family: Georgia; color: dimgray; font-size: 0.85em; font-style: italic;
      letter-spacing: 0.25em; padding-bottom: 0.5em; border-bottom: 1px solid gainsboro;
    }
    .yazar_tarih span { text-transform: capitalize; font-style: normal; color: #999; }
    .icerik p { font-family: Verdana; line-height: 1.5em; color: black; }
    .icerik p:first-child {
      font-size: 1.25em; font-family: Georgia; font-style: italic; letter-spacing: 0.1em;
    }
    .icerik p:first-child:first-line { font-weight: bold; }
  </style>
</head>
<body>
  <div class="makale">
    <h2>Bugün siz de <span>yazılıma başlayarak hayatınızı değiştirin.</span></h2>
    <div class="yazar_tarih">Konu Yazarı: Zeynep Sare</div>
    <div class="icerik">
      <p>Günümüzde yazılım, tüm dünyayı yakından ilgilendiren bir kavramdır.</p>
      <p>Hiç düşündünüz mü, "hayatımızdan yazılımı çıkarsaydık ne olurdu?". Sanırım hareket
      kabiliyetimiz kısıtlanır, yaşam kalitemiz düşer, iletişim kurmada problemler yaşar
      ve daha birçok konuda sıkıntılı bir hayatımız olurdu.</p>
      <div class="yazar_tarih">Oluşturma: 25 Şubat 2021 Perşembe</div>
    </div>
  </div>
</body>
</html>`,
      },
      {
        page: 144,
        no: 23,
        title: 'Medya sorgulama – duyarlı arka plan renkleri',
        code: `<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Duyarlı Arka Plan</title>
  <style>
    body { background-color: #a8dadc; color:white; padding: 16px; }
    @media screen and (min-width: 600px) { body { background-color: #e76f51; } }
    @media screen and (min-width: 800px) { body { background-color: #457b9d; } }
    @media screen and (min-width: 1200px) { body { background-color: #e9c46a; } }
  </style>
</head>
<body>
  <h1>Duyarlı Arka Plan Renkleri</h1>
  <p>Önizleme genişliğini değiştirerek arka plan renginin nasıl değiştiğini görün.</p>
</body>
</html>`,
      },
      {
        page: 145,
        no: 24,
        title: 'Medya sorgulama – duyarlı reklam görseli',
        code: `<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Duyarlı Reklam</title>
  <style>
    div { text-align: center; }
    @media screen and (min-device-width:215px) {
      #kucukReklam { display: inline; }
      #buyukReklam { display: none; }
    }
    @media screen and (min-device-width:750px) {
      #buyukReklam { display: inline; }
      #kucukReklam { display: none; }
    }
  </style>
</head>
<body>
  <div class="reklamAlani">
    <img src="${IMG('reklam1', 215, 120)}" id="kucukReklam" alt="Küçük reklam">
    <img src="${IMG('reklam2', 750, 240)}" id="buyukReklam" alt="Büyük reklam">
  </div>
</body>
</html>`,
      },
      {
        page: 146,
        no: 25,
        title: 'Bootstrap Framework bağlantıları',
        code: `<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Bootstrap Kullanımı</title>
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@4.6.0/dist/css/bootstrap.min.css">
</head>
<body class="p-3">
  <div class="alert alert-success">
    <strong>Başardınız!</strong> Artık Bootstrap 4 Framework kullanıyorsunuz.
  </div>
  <script src="https://code.jquery.com/jquery-3.5.1.slim.min.js"></script>
  <script src="https://cdn.jsdelivr.net/npm/bootstrap@4.6.0/dist/js/bootstrap.bundle.min.js"></script>
</body>
</html>`,
      },
      {
        page: 150,
        no: 26,
        title: 'Bootstrap grid yapısı – ekranı bölümlere ayırma',
        code: `<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Bootstrap Grid</title>
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@4.6.0/dist/css/bootstrap.min.css">
</head>
<body class="p-3">
  <div class="container">
    <div class="row">
      <div class="col-12 col-sm-8 col-md-6 col-lg-4 col-xl-2 bg-primary">Kutu1</div>
      <div class="col-12 col-sm-4 col-md-6 col-lg-4 col-xl-2 bg-success">Kutu2</div>
      <div class="col-12 col-sm-8 col-md-6 col-lg-4 col-xl-2 bg-info">Kutu3</div>
      <div class="col-12 col-sm-4 col-md-6 col-lg-4 col-xl-2 bg-warning">Kutu4</div>
      <div class="col-12 col-sm-8 col-md-6 col-lg-4 col-xl-2 bg-dark">Kutu5</div>
      <div class="col-12 col-sm-4 col-md-6 col-lg-4 col-xl-2 bg-secondary">Kutu6</div>
    </div>
  </div>
  <script src="https://code.jquery.com/jquery-3.5.1.slim.min.js"></script>
  <script src="https://cdn.jsdelivr.net/npm/bootstrap@4.6.0/dist/js/bootstrap.bundle.min.js"></script>
</body>
</html>`,
      },
      {
        page: 151,
        no: 27,
        title: 'Bootstrap tipografi elemanları',
        code: `<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Bootstrap Tipografi</title>
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@4.6.0/dist/css/bootstrap.min.css">
</head>
<body class="p-3">
  <div class="container">
    <div class="row bg-light">
      <div class="col-12">
        <h3>Büyük Başlık <small>Küçük Başlık</small></h3>
        <blockquote class="blockquote">
          <p>HTML bir web sitesinin vücudunu oluşturur. CSS ise o vücudun üzerindeki
          elbiseleri, aksesuarları ve makyajı oluşturur.</p>
          <footer class="blockquote-footer">11. Sınıf Web Tabanlı Uygulama Geliştirme Kitabı</footer>
        </blockquote>
        <dl>
          <dt>HTML, CSS</dt>
          <dd>- Ön Uç (Frontend) dillerdir.</dd>
          <dt>ASP, PHP</dt>
          <dd>- Arka Uç (Backend) dillerdir.</dd>
        </dl>
        <p>Yazdığınız kodları sık sık <kbd>ctrl + s</kbd> ile kaydetmelisiniz.</p>
        <pre>Bu etiket kullanmadan yazılan
metin içerikleri satır sonuna kadar
yan yana yazılır.</pre>
      </div>
    </div>
  </div>
  <script src="https://code.jquery.com/jquery-3.5.1.slim.min.js"></script>
  <script src="https://cdn.jsdelivr.net/npm/bootstrap@4.6.0/dist/js/bootstrap.bundle.min.js"></script>
</body>
</html>`,
      },
      {
        page: 153,
        no: 28,
        title: 'Bootstrap table sınıfı – tablo biçimlendirme',
        code: `<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Bootstrap Tablo</title>
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@4.6.0/dist/css/bootstrap.min.css">
</head>
<body class="p-3">
  <div class="container">
    <table class="table table-hover table-primary table-striped table-bordered table-sm">
      <thead class="thead-dark">
        <tr>
          <th>Ad</th>
          <th>Soyad</th>
          <th>Şehir</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>Melih</td>
          <td>BOZKURT</td>
          <td>Yozgat</td>
        </tr>
        <tr>
          <td class="table-danger">Hüma</td>
          <td>AVCI</td>
          <td>Bursa</td>
        </tr>
        <tr class="table-light">
          <td>Ayşegül</td>
          <td>KAYA</td>
          <td>Tokat</td>
        </tr>
        <tr>
          <td class="table-warning">Beyza</td>
          <td>ASLANHAN</td>
          <td>Bayburt</td>
        </tr>
      </tbody>
    </table>
  </div>
  <script src="https://code.jquery.com/jquery-3.5.1.slim.min.js"></script>
  <script src="https://cdn.jsdelivr.net/npm/bootstrap@4.6.0/dist/js/bootstrap.bundle.min.js"></script>
</body>
</html>`,
      },
    ],
  },
  {
    id: 'js',
    apps: [
      {
        page: 170,
        no: 1,
        title: 'Metinsel ifadeler ile toplama',
        code: `<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="utf-8">
  <title>Metinsel Toplama</title>
</head>
<body>
  <h1>Metinsel Toplama</h1>
  <p>Sayfa açıldığında ekrana "1988" mesajı gelir.</p>
  <script>
    var a = "1";
    var b = "98";
    var c = "8";
    var Toplam = a + b + c;
    alert(Toplam);
  </script>
</body>
</html>`,
      },
      {
        page: 175,
        no: 2,
        title: 'Parametresiz fonksiyonlar – resim galerisi',
        code: `<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="utf-8">
  <title>Resim Galerisi</title>
  <style>
    body { background-color: orange; }
    #galeri { position: relative; width:300px; height: 200px; margin-bottom:10px; }
    img { width:300px; height: 200px; position: absolute; left:0px; right: 0px; }
  </style>
</head>
<body>
  <div id="galeri">
    <img src="${IMG('gunbatimi-g', 300, 200)}" id="resim1" alt="Gün batımı">
    <img src="${IMG('kahve', 300, 200)}" id="resim2" alt="Kahve ve bilgisayar">
    <img src="${IMG('kumsal-g', 300, 200)}" id="resim3" alt="Kumsal">
  </div>
  <div>
    <input type="button" onmousemove="resmiGoster1()" value="Resim 1">
    <input type="button" onmousemove="resmiGoster2()" value="Resim 2">
    <input type="button" onmousemove="resmiGoster3()" value="Resim 3">
  </div>
  <script>
    function resmiGoster1(){
      document.getElementById("resim1").style.zIndex = 2;
      document.getElementById("resim2").style.zIndex = 1;
      document.getElementById("resim3").style.zIndex = 1;
    }
    function resmiGoster2(){
      document.getElementById("resim1").style.zIndex = 1;
      document.getElementById("resim2").style.zIndex = 2;
      document.getElementById("resim3").style.zIndex = 1;
    }
    function resmiGoster3(){
      document.getElementById("resim1").style.zIndex = 1;
      document.getElementById("resim2").style.zIndex = 1;
      document.getElementById("resim3").style.zIndex = 2;
    }
  </script>
</body>
</html>`,
      },
      {
        page: 177,
        no: 3,
        title: 'Parametreli fonksiyonlar – kenar yuvarlama',
        code: `<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="utf-8">
  <title>Kenar Yuvarlama</title>
  <style>
    body { background-color: gray; color:white; font-weight: bold; }
    #cerceve { background-color: orange; width: 100px; height: 100px; }
  </style>
</head>
<body>
  <div id="cerceve"></div>
  <form>
    <input type="radio" name="secim" onclick="kenarYuvarla('0px')" value="0"> <label>0 piksel</label><br>
    <input type="radio" name="secim" onclick="kenarYuvarla('10px')" value="10"> <label>10 piksel</label><br>
    <input type="radio" name="secim" onclick="kenarYuvarla('25px')" value="25"> <label>25 piksel</label><br>
    <input type="radio" name="secim" onclick="kenarYuvarla('50px')" value="50"> <label>50 piksel</label><br>
  </form>
  <script>
    function kenarYuvarla(derece){
      document.getElementById("cerceve").style.borderRadius = derece;
    }
  </script>
</body>
</html>`,
      },
      {
        page: 178,
        no: 4,
        title: 'Parametreli fonksiyonlar – girilen sayının karesi',
        code: `<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="utf-8">
  <title>Sayının Karesi</title>
</head>
<body>
  <form>
    <input type="text" placeholder="Sayı giriniz." value="0" onkeypress="kareAl(this)">
    <p id="sonuc">0</p>
  </form>
  <script>
    function kareAl(a){
      var sayi = a.value;
      var sonuc = sayi * sayi;
      document.getElementById("sonuc").innerHTML = sonuc;
    }
  </script>
</body>
</html>`,
      },
      {
        page: 179,
        no: 5,
        title: 'Giriş elemanına yazılan mesajları anlık listeleme',
        code: `<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="utf-8">
  <title>Mesajlaşma Arayüzü</title>
  <style>
    body { background-color: gray; font-weight: bold; }
    #genelCerceve { background-color:lightblue; border-radius: 10px; width: 400px; height: 500px; }
    #mesajGirisi { background-color: white; border-radius: 10px; width: 400px; height: 70px; }
    #mesajGirisi > img { width: 50px; height: 50px; float: left; margin-left:30px; margin-top:10px; border-radius: 25px; }
    #mesajGirisi > input { margin-top:30px; margin-left:10px; }
    #mesajKutulari { background-color: white; border-radius: 3px; width: 380px; height: auto; margin-left:10px; }
    .gidenMesaj { border-bottom:2px gray solid; padding: 4px; }
    .gidenMesaj > img { width: 20px; height: 20px; margin:5px 5px 0px 5px; border-radius: 10px; }
    #tarih { color:gray; font-size:10px; }
  </style>
</head>
<body>
  <div id="genelCerceve">
    <div id="mesajGirisi">
      <img src="${IMG('profil-mesaj', 50, 50)}" alt="Profil">
      <input type="text" id="mesaj" placeholder="Mesajınızı giriniz.">
      <input type="button" value="Gönder" onclick="mesajGonder()">
    </div>
    <hr>
    <div id="mesajKutulari">
      <!-- Buraya innerHTML komutu ile kodlar eklenecek -->
    </div>
  </div>
  <script>
    function mesajGonder(){
      var mesaj = document.getElementById("mesaj").value;
      var d = new Date();
      var saat = d.getHours();
      var dakika = d.getMinutes();
      document.getElementById("mesajKutulari").innerHTML +=
        "<div class='gidenMesaj'> <img src='${IMG('profil-mesaj', 50, 50)}'>" +
        mesaj + "<span id='tarih'>" + saat + ":" + dakika + "</span></div>";
      document.getElementById("mesaj").value = "";
    }
  </script>
</body>
</html>`,
      },
      {
        page: 181,
        no: 6,
        title: 'if yapısı – zamana göre reklam gösterme',
        code: `<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="utf-8">
  <title>Reklam Gösterimi</title>
</head>
<body onload="reklamKaldir()">
  <h1>Hoş geldiniz</h1>
  <div id="reklam">
    <img src="${IMG('urun-reklam', 320, 180)}" alt="Ürün tanıtımı">
  </div>
  <p>Sayfaya girdiğiniz dakika 15 veya sonrasıysa reklam kaldırılır.</p>
  <script>
    function reklamKaldir(){
      var d = new Date();
      var dakika = d.getMinutes();
      if(dakika >= 15){
        document.getElementById("reklam").style.display = "none";
      }
    }
  </script>
</body>
</html>`,
      },
      {
        page: 182,
        no: 7,
        title: 'if-else yapısı – görüntü modu (koyu / açık)',
        code: `<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="utf-8">
  <title>Görüntü Modu</title>
</head>
<body>
  <div style="background-color: gray; padding: 10px;">
    <form>
      Web sayfasını <b>koyu</b> modda kullanmak ister misiniz?<br>
      <input type="radio" name="mod" id="evet">Evet<br>
      <input type="radio" name="mod" id="hayir">Hayır<br>
      <input type="button" value="Mod Ayarla" onclick="modDegis()">
    </form>
  </div>
  <script>
    function modDegis(){
      if(document.getElementById("evet").checked == true){
        document.getElementsByTagName("body")[0].style.backgroundColor = "black";
        document.getElementsByTagName("body")[0].style.color = "white";
      } else {
        document.getElementsByTagName("body")[0].style.backgroundColor = "white";
        document.getElementsByTagName("body")[0].style.color = "black";
      }
    }
  </script>
</body>
</html>`,
      },
      {
        page: 183,
        no: 8,
        title: 'else if yapısı – net sayısına göre test sonucu',
        code: `<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="utf-8">
  <title>Test Sonucu</title>
</head>
<body>
  <h1>Net Kontrolü</h1>
  <input type="text" id="netler" placeholder="Net sayısı">
  <input type="button" value="Kontrol Et" onclick="kontrol()">
  <p id="ekran">Test sonucu burada gösterilecek.</p>
  <script>
    function kontrol(){
      var netSayisi = document.getElementById("netler").value;
      if(netSayisi < 0){
        document.getElementById("ekran").innerText = "Geçersiz sayı!";
      } else if(netSayisi < 10){
        document.getElementById("ekran").innerText = "Net sayınız ortalamanın altında";
      } else if(netSayisi < 25){
        document.getElementById("ekran").innerText = "Net sayınız ortalamaya yakın";
      } else if(netSayisi <= 40){
        document.getElementById("ekran").innerText = "Net sayınız ortalamanın üstünde";
      } else {
        document.getElementById("ekran").innerText = "Geçersiz sayı!";
      }
    }
  </script>
</body>
</html>`,
      },
      {
        page: 185,
        no: 9,
        title: 'switch-case yapısı – haftanın günü',
        code: `<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="utf-8">
  <title>Haftanın Günü</title>
</head>
<body>
  <h1>Hangi gündeyiz?</h1>
  <input type="button" onclick="hangiGun()" value="Kontrol Et">
  <script>
    function hangiGun(){
      var tarih = new Date();
      var gun = tarih.getDay();
      switch(gun){
        case 0: alert("Pazar"); break;
        case 1: alert("Pazartesi"); break;
        case 2: alert("Salı"); break;
        case 3: alert("Çarşamba"); break;
        case 4: alert("Perşembe"); break;
        case 5: alert("Cuma"); break;
        case 6: alert("Cumartesi"); break;
      }
    }
  </script>
</body>
</html>`,
      },
      {
        page: 187,
        no: 10,
        title: 'Diziler – ders notu ortalaması',
        code: `<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="utf-8">
  <title>Not Ortalaması</title>
</head>
<body>
  <h1>Ders Notu Ortalaması</h1>
  <p>Sayfa açıldığında genel ortalama mesaj olarak gösterilir.</p>
  <script>
    var matematik = [60, 90, 100];
    var tarih = [80, 80];
    var fizik = [100, 90, 75];
    var ortalamalar = [];
    var ort1 = (matematik[0] + matematik[1] + matematik[2]) / 3;
    var ort2 = (tarih[0] + tarih[1]) / 2;
    var ort3 = (fizik[0] + fizik[1] + fizik[2]) / 3;
    ortalamalar.push(ort1);
    ortalamalar.push(ort2);
    ortalamalar.push(ort3);
    var genelOrtalama = 0;
    genelOrtalama = (ortalamalar[0] + ortalamalar[1] + ortalamalar[2]) / 3;
    alert(genelOrtalama);
  </script>
</body>
</html>`,
      },
      {
        page: 187,
        no: 11,
        title: 'Diziler – dijital sözlük',
        code: `<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="utf-8">
  <title>Dijital Sözlük</title>
</head>
<body style="background-color: orange;">
  <div>
    <input type="text" id="arananKelime" placeholder="İngilizce Kelime">
    <input type="button" value="Çevir" onclick="cevir()">
    <h3 id="turkce">Kelimenin Türkçe Karşılığı</h3>
  </div>
  <script>
    var ingilizce = ["apple","bottle","computer","book","mouse","wall","pen","paper","table"];
    var turkce = ["elma","şişe","bilgisayar","kitap","fare","duvar","kalem","kağıt","masa"];
    function cevir(){
      var siraNo = ingilizce.indexOf(document.getElementById("arananKelime").value);
      if(siraNo >= 0){
        document.getElementById("turkce").innerText = turkce[siraNo];
      } else {
        document.getElementById("turkce").innerText = "Kelime bulunamadı";
      }
    }
  </script>
</body>
</html>`,
      },
      {
        page: 189,
        no: 12,
        title: 'Sayaçlar – sayıyı arttırma ve azaltma',
        code: `<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="utf-8">
  <title>Sayaçlar</title>
</head>
<body>
  <div style="background-color: lightskyblue; padding: 10px;">
    <input type="button" onclick="arttir()" value="Sayıyı Artır">
    <h1 id="sayac">0</h1>
    <input type="button" onclick="azalt()" value="Sayıyı Azalt">
  </div>
  <script>
    function arttir(){
      document.getElementById("sayac").innerText++;
    }
    function azalt(){
      document.getElementById("sayac").innerText--;
    }
  </script>
</body>
</html>`,
      },
      {
        page: 190,
        no: 13,
        title: 'For döngüsü – sekiz kutuyu rastgele boyama',
        code: `<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="utf-8">
  <title>Renkli Kutular</title>
  <style>
    div { width:20px; height:20px; border:2px solid gray; margin:2px; text-align:center; float:left; }
  </style>
</head>
<body>
  <div>1</div> <div>2</div> <div>3</div> <div>4</div>
  <div>5</div> <div>6</div> <div>7</div> <div>8</div>
  <br style="clear:both">
  <input type="button" onclick="renkDegistir()" value="Renkleri Değiştir">
  <script>
    function renkDegistir(){
      var renkler = ["red","green","blue","yellow","pink","orange","gray","white"];
      var rastgele;
      var i;
      for(i = 0; i < 8; i++){
        rastgele = Math.floor(Math.random() * 8);
        document.getElementsByTagName("div")[i].style.backgroundColor = renkler[rastgele];
      }
    }
  </script>
</body>
</html>`,
      },
      {
        page: 191,
        no: 14,
        title: 'İç içe for döngüsü – satranç tahtası',
        code: `<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="utf-8">
  <title>Satranç Tahtası</title>
  <style>
    #tahtaCerceve { width: 240px; height: 240px; border:3px solid black; }
    .kareBeyaz { width: 30px; height:30px; background-color: white; float: left; }
    .kareSiyah { width: 30px; height:30px; background-color: black; float: left; }
  </style>
</head>
<body>
  <div id="tahtaCerceve"></div>
  <br style="clear:both">
  <input type="button" onclick="satranc()" value="Tahtayı Oluştur">
  <script>
    function satranc(){
      var i, j;
      for(i = 0; i < 8; i++){
        for(j = 0; j < 8; j++){
          if((j + i) % 2 == 0){
            document.getElementById("tahtaCerceve").innerHTML += "<div class='kareBeyaz'></div>";
          } else {
            document.getElementById("tahtaCerceve").innerHTML += "<div class='kareSiyah'></div>";
          }
        }
      }
    }
  </script>
</body>
</html>`,
      },
      {
        page: 192,
        no: 15,
        title: 'While ve do-while döngüleri – 0’dan 10’a sayılar',
        code: `<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="utf-8">
  <title>While ve Do-While</title>
</head>
<body>
  <h1>While döngüsü (0 → 10)</h1>
  <div id="ekran1"></div>
  <h1>Do-while döngüsü (10 → 0)</h1>
  <div id="ekran2"></div>
  <script>
    var sayi1 = 0;
    while(sayi1 <= 10){
      document.getElementById("ekran1").innerHTML += sayi1 + " ";
      sayi1++;
    }
    var sayi2 = 10;
    do {
      document.getElementById("ekran2").innerHTML += sayi2 + " ";
      sayi2--;
    } while(sayi2 >= 0);
  </script>
</body>
</html>`,
      },
      {
        page: 194,
        no: 16,
        title: 'Zamanlayıcılar – rastgele notalardan melodi',
        code: `<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="utf-8">
  <title>Melodi Oluşturma</title>
</head>
<body>
  <h1>Melodi</h1>
  <h3 id="potre"></h3>
  <input type="button" onclick="melodiBaslat()" value="Melodi Başlat">
  <input type="button" onclick="melodiDurdur()" value="Melodi Durdur">
  <script>
    var metronom;
    function melodiBaslat(){
      var notalar = ["do","re","mi","fa","sol","la","si"];
      metronom = setInterval(function(){
        var rastgele = Math.floor(Math.random() * 7);
        document.getElementById("potre").innerText += notalar[rastgele] + "_";
      }, 2000);
    }
    function melodiDurdur(){
      clearInterval(metronom);
    }
  </script>
</body>
</html>`,
      },
      {
        page: 197,
        no: 17,
        title: 'jQuery – değer okuma ve yazma fonksiyonları',
        code: `<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="utf-8">
  <title>jQuery Metin Aktarma</title>
  <script src="https://code.jquery.com/jquery-3.6.0.js"></script>
</head>
<body style="background-color:purple; color:white">
  <h1>jQuery Metin Aktarma</h1>
  <input type="text" placeholder="Açıklama Yazınız" id="aciklama">
  <input type="button" id="buton1" value="Metni Aktar">
  <p id="icerik1"></p>
  <p id="icerik2"></p>
  <script>
    $(document).ready(function(){
      $("#buton1").click(function(){
        var a = $("#aciklama").val();
        $("#icerik1").html("<h3>" + a + "</h3>");
        $("#icerik2").text(a);
      });
    });
  </script>
</body>
</html>`,
      },
      {
        page: 198,
        no: 18,
        title: 'jQuery – içerik ekleme ve stil değiştirme',
        code: `<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="utf-8">
  <title>jQuery İçerik Fonksiyonları</title>
  <script src="https://code.jquery.com/jquery-3.6.0.js"></script>
  <style>
    span {
      width:50px; height:50px; background-color:white; margin-right:10px;
      display: inline-block; font-size:20px; color:darkslateblue; text-align: center;
    }
    input { width: 240px; margin-top: 3px; }
  </style>
</head>
<body style="background-color: darkslateblue; color:white">
  <div id="cerceve">
    <span id="kutu1">Kutu <br>1</span>
    <span id="kutu2">Kutu <br>2</span>
    <span id="kutu3">Kutu <br>3</span>
    <span id="kutu4"><b>Kutu <br>4</b></span>
  </div>
  <br>
  <input type="button" id="islem1" value="Tüm Kutuları Boya"><br>
  <input type="button" id="islem2" value="Kutu 2'den Önce Ekle"><br>
  <input type="button" id="islem3" value="Kutu 2'den Sonra Ekle"><br>
  <input type="button" id="islem4" value="Tüm Kutuların Önüne Ekle"><br>
  <input type="button" id="islem5" value="Tüm Kutuların Sonuna Ekle"><br>
  <input type="button" id="islem6" value="Kutu 4'ün İçini Boşalt"><br>
  <input type="button" id="islem7" value="Kutu 4'ü Kaldır"><br>
  <script>
    $(document).ready(function(){
      $("#islem1").click(function(){
        $("span").css({"backgroundColor":"tomato","color":"white"});
      });
      $("#islem2").click(function(){
        $("#kutu2").before("<span><u>Yeni<br>Kutu</u></span>");
      });
      $("#islem3").click(function(){
        $("#kutu2").after("<span><u>Yeni<br>Kutu</u></span>");
      });
      $("#islem4").click(function(){
        $("#cerceve").prepend("<span><u>Yeni<br>Kutu</u></span>");
      });
      $("#islem5").click(function(){
        $("#cerceve").append("<span><u>Yeni<br>Kutu</u></span>");
      });
      $("#islem6").click(function(){
        $("#kutu4").empty();
      });
      $("#islem7").click(function(){
        $("#kutu4").remove();
      });
    });
  </script>
</body>
</html>`,
      },
    ],
  },
];

export const BOOK_APP_TOTAL = BOOK_UNITS.reduce((sum, unit) => sum + unit.apps.length, 0);
