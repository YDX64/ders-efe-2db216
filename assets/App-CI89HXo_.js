import{a as e,c as t,d as n,f as r,i,l as a,n as o,o as s,r as c,s as l,t as u,u as d}from"./index-DmHP2gjS.js";var f=r(n(),1),p=new Date(`2026-12-13T22:00:00+01:00`),m=`13 Ara 2026 22:00`,h=new Date(`2026-12-13T23:59:00+01:00`);function g(e,t=new Date){let n=Math.max(0,e.getTime()-t.getTime());return{done:e.getTime()<=t.getTime(),days:Math.floor(n/864e5),hours:Math.floor(n%864e5/36e5),minutes:Math.floor(n%36e5/6e4),seconds:Math.floor(n%6e4/1e3),ms:n}}function _(e,t=new Date){let n=g(e,t);return n.done?`Süre doldu`:n.days<=0?n.hours<=0?`${n.minutes} dk`:`${n.hours} saat`:`${n.days} gün ${n.hours} saat`}var v=`https://technigo-io.zoom.us/j/86145941995`,y=`2026-12-10`,b=`#cyber-for-devs-fall-2026`,x=`#ai-native-development-fall-2026`,S=(e,t,n,r)=>({tur:`slack`,yol:e,tarih:n,not:r?`${r} · TS ${t}`:`TS ${t}`}),C=[{id:`ai-2026-12-03`,tarih:`2026-12-03`,saat:`10:00–12:00`,baslik:`Live session`,kurs:`ai-native`,konuk:`Sebastian 10–11; Valerie Fuchs (Comper, Café Robot) 11–12, engelska`,kaynak:S(x,`1796284541.513519`,`2026-12-03 08:55 CET`)},{id:`cyber-2026-12-01`,tarih:`2026-12-01`,saat:`13:05`,baslik:`Livelektion`,kurs:`cyber`,konuk:`Emma De Silva`,url:v,kaynak:S(b,`1796126734.001789`,`2026-12-01 13:05 CET`),not:`Aynı gün 13:45’te Slack’e “Labb: Säker felhantering” gönderildi.`},{id:`ai-2026-11-26`,tarih:`2026-11-26`,saat:`10:00–12:00`,baslik:`Live session + Q&A`,kurs:`ai-native`,konuk:`Sebastian 10–11; Tomas Jönsson 11–12`,kaynak:S(x,`1795630726.668599`,`2026-11-25 19:18 CET`)},{id:`cyber-2026-11-26`,tarih:`2026-11-26`,saat:`~13:49`,baslik:`Labb: Säkerhetstestning (Zoom koptuğu için Slack’e gönderildi)`,kurs:`cyber`,konuk:`Emma De Silva`,kaynak:S(b,`1795697349.424719`,`2026-11-26 13:49 CET`)},{id:`cyber-2026-10-22`,tarih:`2026-10-22`,saat:`13:03`,baslik:`Föreläsning`,kurs:`cyber`,url:v,kaynak:S(b,`1792666981.729509`,`2026-10-22 13:03 CEST`)},{id:`cyber-2026-10-20`,tarih:`2026-10-20`,saat:`13:00`,baslik:`Säker kodning — ilk ders (Emma)`,kurs:`cyber`,kaynak:S(b,`1792493780.825559`,`2026-10-20 12:56 CEST`),not:`Matilda: “Om fyra minuter träffar vi Emma för den första föreläsningen.”`}],w=[{afterWeek:`2`,sv:`Läst examinationen och förstått vad område A–E handlar om`,tr:`Sınavı okumuş ve A–E alanlarının ne hakkında olduğunu anlamış olmak`},{afterWeek:`4`,sv:`Område A och B klara, C påbörjad`,tr:`A ve B bitmiş, C başlamış`},{afterWeek:`6`,sv:`A–C klara, D analyserad, E påbörjad`,tr:`A–C bitmiş, D analiz edilmiş, E başlamış`},{afterWeek:`7`,sv:`D:s delar om felhantering och loggning kan slutföras`,tr:`D’nin hata yönetimi ve loglama kısımları tamamlanabilir`},{afterWeek:`8`,sv:`Inlämning`,tr:`Teslim`}];function T(e=new Date){return new Intl.DateTimeFormat(`sv-SE`,{timeZone:`Europe/Stockholm`,year:`numeric`,month:`2-digit`,day:`2-digit`}).format(e)}function E(e){let[t,n,r]=e.split(`-`);return`${Number(r)} ${[`Oca`,`Şub`,`Mar`,`Nis`,`May`,`Haz`,`Tem`,`Ağu`,`Eyl`,`Eki`,`Kas`,`Ara`][Number(n)-1]} ${t}`}function D(e=new Date){let t=T(e),n=e.getTime()>=p.getTime(),r=[{id:`emma-sali-odevler`,title:`Salıya kadar (8 Aralık) – Emma’nın ödevleri`,course:`Cyber`,due:`8 Ara 2026`,status:T(e)<=`2026-12-08`?`acil`:n?`kontrol`:`onemli`,note:`Emma De Silva, Zoom slaytı 3 Ara 2026: labı bitir (yetiştiremediysen); Disco’daki alıştırma uygulamasında bu haftanın alıştırmasını yap; D alanının fel ve loggning kısımlarını bitir; teslim Pazar 13 Aralık; sonraki ders: Examinationsarbete, repetition ve handledning. Kaynak slayt; uydurma yok.`,href:`/oyun/gorev/emma-sali`},{id:`cyber-repo-access`,title:`ACİL: Cyber sınav reposuna erişimi doğrula`,course:`Cyber`,due:`şimdi`,status:`acil`,note:`GitHub daveti 7 gün içinde kabul edilmezse süresi dolar. GitHub kullanıcı adı ödevi geç tamamlandı (3 Kas; deadline 23 Eki), bu yüzden repoya erişimin olduğunu hemen kontrol et. Yoksa Slack’te DM ile sor.`},{id:`cyber-exam`,title:`Cyber sınav A–E + EXAM_NOTES.md + tests/exam`,course:`Cyber`,due:`13 Ara 2026 22:00 (güvenli)`,status:n?`kontrol`:`acil`,note:n?`Deadline geçti — main’de ne varsa o değerlendirilir (EXAMINATION.md).`:`Disco “Om examinationen”: 13 Ara 22:00; V12 Uppgifter sayfası: 23.59. Güvenli olan 22:00. Repo kilitlenir; main değerlendirilir. Not: IG/G/VG.`},{id:`ai-mina-kursresultat`,title:`AI Native: Inlämning kursexamination “Mina Kursresultat”`,course:`AI Native`,due:`Teslim edildi · 10 Ara 2026`,status:`bitti`,note:`Disco’da “Submission Received”: Mina Kursresultat 10 Aralık 2026’da teslim edildi. Bekleyen bir teslim değil.`,href:`/dersler/ai-m9`},{id:`notlar-delkurs1`,title:o(`gradesTitle`),course:`Her iki kurs`,due:`Disco, 3 Ara 2026`,status:`kontrol`,note:o(`gradesNote`)},{id:`labs-practice`,title:`Lab 1–8 prova (teslim yok)`,course:`Cyber`,due:`sınava hazırlık`,status:`onemli`,note:`Resmi lab metinleri teslim edilmez; A–E kalıplarının provasıdır.`},{id:`slack-test-lab`,title:`Slack: Labb Säkerhetstestning (26 Kas)`,course:`Cyber`,due:`26 Kas 2026`,status:`onemli`,note:`Emma, Zoom koptuğu için Slack’e gönderdi. Hafta 6 / lab-6. Teslim yok.`,href:`/dersler/cyber-v6`},{id:`slack-error-lab`,title:`Slack: Labb Säker felhantering (1 Ara)`,course:`Cyber`,due:`1 Ara 2026`,status:`onemli`,note:`Emma, canlı dersten sonra. Hafta 7 / lab-7, alan D. Teslim yok.`,href:`/dersler/cyber-v7`},{id:`ai-disco`,title:`AI Native Disco teslimleri (GitHub link + bireysel .md)`,course:`AI Native`,due:`13 Kas 2026 23:59 (geçti)`,status:`kontrol`,note:`KURS-OZET.md: deadline geçti — Disco’da teyit et. Resmi Disco metni yerel kaynakta yok.`},{id:`ai-demo-upload`,title:`Grupp 8: demo kaydını Disco’ya yükle`,course:`AI Native`,due:`19 Kas 2026 isteği`,status:`kontrol`,note:`Matilda (#ai-native-grupp-8, 19 Kas 14:11 CET): ikinci teslimin aynı yerine yükle, sonra haber ver. Durum Disco’da teyit edilmeli.`},{id:`delkurs3-release`,title:`Cyber Delkurs 3 (V13–16) materyali yayınlanır`,course:`Cyber`,due:`10 Ara 2026`,status:`onemli`,note:`V13–V16 Disco’da yayında (SV + TR panelde). Oturumlar: 15 ve 17 Aralık, 5, 7, 12, 14, 19 ve 21 Ocak, 13.00–15.00; Noel tatili 21 Aralık – 3 Ocak.`,href:`/dersler/cyber-v13`},{id:`cyber-v15-sessions`,title:`Cyber V15: Oturum 5 Riskbedömning + Oturum 6 Lab Prioritera och verifiera`,course:`Cyber`,due:`12 ve 14 Oca 2027 · 13.00–15.00`,status:`onemli`,note:`Bu hafta teslim yok; RAPPORT.md doldurulmaya devam eder.`,href:`/dersler/cyber-v15`},{id:`cyber-v16-sessions`,title:`Cyber V16: Oturum 7 Kommunicera + Oturum 8 Granskningsrapporten`,course:`Cyber`,due:`19 ve 21 Oca 2027 · 13.00–15.00`,status:`onemli`,note:`Session 8’de birbirinizin taslaklarını incelersiniz; taslağını getir.`,href:`/dersler/cyber-v16`},{id:`cyber-granskningsrapporten`,title:`Cyber: Granskningsrapporten (RAPPORT.md) teslimi`,course:`Cyber`,due:`24 Oca 2027 23:59`,status:`onemli`,note:`Disco V13 Examination: Granskningsrapporten. Raporu reponun içindeki RAPPORT.md dosyasına yaz ve en geç Pazar 24 Ocak 23.59’a kadar pushla.`,href:`/dersler/cyber-v13`},{id:`google-konto`,title:`Skapa ett Google-konto`,course:`Her iki kurs`,due:`yok`,status:`kontrol`,note:`KURS-OZET.md’de deadline yok. Resmi görev metni yerel kaynakta yok.`}];for(let e of C){if(e.tarih!==t)continue;let n=e.kurs===`cyber`?`Cyber`:`AI Native`;r.unshift({id:`live-${e.id}`,title:`Live: ${e.baslik}`,course:n,due:`bugün ${e.saat??``}`.trim(),status:`acil`,note:[e.konuk,e.not,e.url??``].filter(Boolean).join(` · `),href:(e.kurs,`/dersler`)})}return r}D();function O(e=new Date){let t=T(e);return C.filter(e=>e.tarih>=t).sort((e,t)=>e.tarih.localeCompare(t.tarih))}function ee(e){return E(e)}var k=`2026-12-08`,A=new Date(`2026-12-08T23:59:59+01:00`),j=`8 Ara 2026`,te=`/oyun/gorev/emma-sali`,ne=`Emma Salı ödevleri`,re=`Salıya kadar (8 Aralık) – Emma’nın ödevleri`,ie=`Till tisdag (8 december) – Emmas uppgifter`,ae=`Kaynak: Emma De Silva, Zoom slaytı, 3 Aralık 2026. Slaytın dışına çıkan bilgi yok.`,M=[{id:`lab`,kind:`is`,sv:`Gör klart labben om du inte hann`,tr:`Labı bitir (yetiştiremediysen)`,href:`/dersler/cyber-v11`,hrefLabel:`V11 dersi (Lab 7)`,extraHref:`/cyber/lab-7`,extraHrefLabel:`Lab 7 oyun turu`,note:`Paneldeki V11 / Lab 7: Fel och loggning. Resmi lab metnine göre lab teslim edilmez.`},{id:`ovning`,kind:`is`,sv:`Gör veckans övning i övningsappen i Disco`,tr:`Disco’daki alıştırma uygulamasında bu haftanın alıştırmasını yap`,href:`/dersler/cyber-v11`,hrefLabel:`V11 dersi ve alıştırmalar`,extraHref:`/oyun`,extraHrefLabel:`Oyundaki V11 quiz turları`,note:`V11 självstudier: alıştırmalar perşembe ile salı arasında. Quiz turları oyunda var. Sabotören etkileşimli içeriği Disco’da; panelde tam metin yok.`},{id:`exam-d`,kind:`is`,sv:`Examinationen: Gör klart fel- och loggningsdelarna i område D`,tr:`Sınav: D bölümündeki hata yönetimi (fel) ve loglama kısımlarını bitir`,href:`/sinav/D`,hrefLabel:`Sınav alanı D`,note:`Bu kısımların resmi metni sınav tahtasında (Alan D) ve V11 dersinde duruyor. Yol gösterici mileston: hafta 7’de D’nin fel ve loggning kısımları tamamlanabilir.`},{id:`deadline`,kind:`hatirlatma`,sv:`Deadline: Söndag 13 december`,tr:`Teslim: Pazar 13 Aralık`,href:`/sinav`,hrefLabel:`Sınav tahtası`,note:`Güvenli saat panelde ${m} (Europe/Stockholm). Bazı Disco sayfaları 23:59 der; 22:00 esas alınır. Repo kilitlenir, main değerlendirilir.`},{id:`nasta-gang`,kind:`hatirlatma`,sv:`Nästa gång: Examinationsarbete: Repetition och handledning`,tr:`Sonraki ders: sınav çalışması, tekrar ve birebir yardım (handledning). Sorularını şimdiden not et.`,href:`/dersler/cyber-v12`,hrefLabel:`V12 dersi`,note:`Slaytta sonraki dersin tarihi yok. Paneldeki V12 başlığı: Examinationsarbete och avslutning. Handledning için sorularını yazıp sakla.`}];function oe(e){return M.filter(t=>e?.[t.id]).length}function N(e){return M.every(t=>e?.[t.id])}function se(e){return M.find(t=>t.kind===`is`&&!e?.[t.id])??M.find(t=>!e?.[t.id])}function ce(e=new Date){return T(e)<=k}function le(e=new Date){return e.getTime()<p.getTime()}var P=[{id:`emma-till-tisdag`,tarih:k,sv:`Till tisdag: labben, veckans övning i övningsappen, fel- och loggningsdelarna i område D`,tr:`Salıya kadar: lab, Disco alıştırması, D alanının hata ve loglama kısımları`,href:te},{id:`emma-deadline`,tarih:`2026-12-13`,sv:`Deadline: Söndag 13 december (säker tid 22:00)`,tr:`Teslim: Pazar 13 Aralık (güvenli saat ${m})`,href:`/sinav`}],F=[{id:`lab`,icon:`🧪`,tr:`Loggning labı`,sv:`Labb: Fel och loggning i SecureHub`,source:`cyber-v11-uppgifter, cyber-v11-introduktion, cyber-v11-sjalvstudier, labs/week-07-errors-logging`,honesty:`Lab teslim edilmez ama kodu sen yazarsın. Burada sadece rehber var.`,steps:[{id:`lab-1`,title:`Hazırlık`,goal:`Labı güvenle başlat.`,explain:`SecureHub'ı aynı klasörde aç. Başlamadan önce Git ile mevcut değişikliklerini kaydet (Spara med Git). Dört kelimelik yöntemi hatırla: Identifiera → Påvisa → Åtgärda → Verifiera (Bul → Göster → Düzelt → Doğrula).`,hint:`Neye bak: git status temiz mi? Sahte test verisi kullanıyorsun, gerçek şifre yok.`},{id:`lab-2`,title:`Del 1: Hata ne gösteriyor?`,goal:`Kullanıcının gördüğünü ve loga gidecek bilgiyi ayır.`,explain:`Yerel test hatasını /debug/error ile tetikle (Felläckage, hata sızıntısı). Kullanıcıya ne gösteriliyor, bak. Sonra yaz: bir saldırgan bu cevaptan uygulama hakkında ne öğrenebilir (Påvisa)?`,hint:`Soru: Hangi bilgi sunucu loguna (serverloggen) ait, hangisi kullanıcıya? İpucu: dosya yolları ve sürüm bilgisi "içeri" aittir.`},{id:`lab-3`,title:`Del 1: Düzelt ve test et`,goal:`Kullanıcıya genel mesaj, loga ayrıntı.`,explain:`Dosya: src/middleware/errors.ts. Kullanıcı güvenli ve genel bir hata mesajı (säkert, generellt felmeddelande) görsün, ayrıntılar sunucuda loglansın. Sonra test yaz (Verifiera): doğru durum kodu, cevapta iç ayrıntı yok, logda işe yarar bir hata sinyali hâlâ var.`,hint:`İpucu: tests/functional/app.test.ts başındaki setLoggerForTests ve logEntries'e bak. Konsol çıktısı okumadan logu test edebilirsin.`},{id:`lab-4`,title:`Del 2: Login logunda ne var?`,goal:`Hangi alanlar loglanıyor, bul.`,explain:`Dosya: src/routes/auth.ts. Login olaylarını incele (Känslig loggning, hassas loglama). Hangi alanlar loglanıyor? Hangileri şifre veya gereksiz hassas alan? Başarılı ve başarısız girişte logda ne çıkıyor, göster (Påvisa).`,hint:`Neye bak: sadece "password" adlı alana değil, tüm içeriğe bak.`},{id:`lab-5`,title:`Del 2: Minimum log olayı`,goal:`Küçük, yapılandırılmış bir log olayı tasarla.`,explain:`Şifreyi ve gereksiz hassas alanları kaldır (Åtgärda). Yerine en az bilgiyle yapılandırılmış bir logghändelse (strukturerad) öner ve uygula. Kural: minsta nödvändiga information (gereken en az bilgi).`,hint:`Soru: Sonradan hata ayıklarken gerçekten neye ihtiyacın olur? Sadece onu logla.`},{id:`lab-6`,title:`Del 2: Test et`,goal:`Şifre loglanmıyor ve giriş hâlâ çalışıyor.`,explain:`İki şeyi kanıtlayan test yaz (Verifiera): logda şifre yok, normal giriş hâlâ çalışıyor. Başarılı ve başarısız girişi ayrı düşün.`,hint:`İpucu: sahte, kolay tanınan bir işaret değer kullan ve sadece testin kendi yarattığı log olaylarında ara.`},{id:`lab-7`,title:`Mini politika`,goal:`Birkaç cümlelik log ve hata politikası yaz.`,explain:`Labın sonunda kısa bir logg- och felpolicy yaz. Üç başlık: kullanıcıya ne gider, loga ne gider, neyin asla loglanmaması gerekir.`,hint:`Kendi cümlelerinle yaz. 3 başlık x 1 cümle yeterli.`},{id:`lab-8`,title:`DERS kontrol etsin`,goal:`Kodunu gözden geçirt.`,explain:`Kodunu DERS'e at, kontrol edeyim. Hata varsa nerede olduğunu söylerim, düzeltmeyi sen yaparsın. Lab teslim edilmez, bir sonraki oturumda çözümler gösterilir.`,hint:`Gönder: değiştirdiğin dosyalar + testlerin + politika cümlelerin.`,last:!0}]},{id:`ovning`,icon:`🎮`,tr:`Alıştırma uygulaması (Disco)`,sv:`Veckans övning i övningsappen (Självstudier V11)`,source:`cyber-v11-sjalvstudier, cyber-v11-quiz (Sabotören yapısı)`,honesty:`Gönüllü ve notlanmaz. Önce kendin dene, sonra uygulamadaki açıklamayı oku.`,steps:[{id:`ovning-1`,title:`Önce quiz`,goal:`Quiz ile ısın.`,explain:`Alıştırma uygulamasında önce quiz'i çöz (10 soru, yaklaşık 15–20 dakika). Önce cevap ver, sonra açıklamayı oku. İstediğin zaman baştan başlayabilirsin.`,hint:`Temel fikir: Bir hata iki alıcıya gider. Kullanıcı ve sunucu logu.`},{id:`ovning-2`,title:`Sabotören: hazırlık`,goal:`Güvenli ortamda başla.`,explain:`Sabotören yerel SecureHub klasöründe çalışılır. Önce git status bak, labdaki değişikliklerini commit et, kendi dalını aç (sjalvstudier-vecka-11). Sadece sahte test verisi kullan.`,hint:`Asla ekleme: .env, veritabanları, loglar. Gerçek şifre veya token yazma.`},{id:`ovning-3`,title:`Hata ve log testleri`,goal:`İki alıcıyı test et.`,explain:`Önce bilgi akışını takip et: kullanıcı ne görür, sunucu logu ne alır, hangi alan gerekli, hangisi çıkmalı. Sonra iki test yaz: biri kullanıcı cevabı için, biri sunucu logu için.`,hint:`İpucu: test başında log listesinin uzunluğunu kaydet. Eski bir olay yeni testi yanlışlıkla yeşil yapmasın.`},{id:`ovning-4`,title:`Yanlış alanda şifre`,goal:`Şifre başka alana kaçıyor mu?`,explain:`Üç giriş dene: doğru bilgiler, yanlış şifre, ve hem e-posta hem şifre alanına yazılmış sahte gizli değer. Logun tüm içeriğini oku. Sonra başarı, yanlış şifre ve bilinmeyen hesap için olayların hâlâ oluştuğunu test et.`,hint:`Soru: E-posta alanına yanlışlıkla şifre yazılırsa logda ne olur?`},{id:`ovning-5`,title:`Tek tek sabote et`,goal:`Testlerin gerçekten koruduğunu gör.`,explain:`Testler yeşilken commit et. Sonra tek seferde tek geçici değişiklik yap, testleri çalıştır, hemen geri al. Sonunda kısa bir politika yaz ve tüm testleri bir kez daha çalıştır.`,hint:`Testleri sabotajı yeşil yapmak için değiştirme. Testler tepki vermeli.`},{id:`ovning-6`,title:`Kodgranskning`,goal:`Kod okuyup cevapla.`,explain:`Son bölümde 6 kısa örnek var (yaklaşık 35–45 dakika). Cevaplamadan önce analizini yaz: bilgiyi kim alıyor, ne eksik, hangi test gerekli?`,hint:`Üç soru: Kim alıyor? Ne eksik? Hangi test?`},{id:`ovning-7`,title:`DERS kontrol etsin`,goal:`Yazdığın testleri gözden geçirt.`,explain:`Testlerini ve notlarını DERS'e at, kontrol edeyim. Bir şey takılırsa söyle, yönlendiririm. Bu alıştırma notlanmaz, kendi öğrenmen için.`,hint:`Kodunu DERS'e at, kontrol edeyim.`,last:!0}]},{id:`exam-d`,icon:`🛡️`,tr:`Sınav D: hata yönetimi ve loglama`,sv:`Examinationen, område D: fel- och loggningsdelarna`,source:`cyber-v11-uppgifter, cyber-v11-introduktion, cyber-v11-deepdive, cyber-v05-om-examinationen, cyber-v12-introduktion`,honesty:`NOTLU SINAV. Hazır kod yok. Sadece kavram ve sorular. Kodu sen yazarsın.`,steps:[{id:`exam-d-1`,title:`Sözleşmeyi oku`,goal:`D alanının ne istediğini kendi cümlenle yaz.`,explain:`Reponun EXAMINATION.md dosyasında Område D bölümünü oku. İki şeye bak: hangi işlev çalışmalı, hangi güvenlik özelliği geçerli olmalı. Kurs bunu söylüyor: tam yeri ve nasıl bozuk olduğunu sen bulursun.`,hint:`Soru: İç hata olunca ne dönmeli, sunucuda ne loglanmalı? Cevabı sözleşmeden kendin çıkar.`},{id:`exam-d-2`,title:`Hata kime gider?`,goal:`Kullanıcı için güvenli hata fikrini anla.`,explain:`Hata yönetimi de bir güvenlik kontrolüdür. Kullanıcı bir şeyin ters gittiğini bilmeli, ama nedenini ayrıntılı bilmemeli. Buna güvenli başarısızlık denir (fail securely).`,hint:`Genel örnek: "Bir şey ters gitti, sonra tekrar dene." Durum kodu doğru kalır, iç ayrıntı gitmez.`},{id:`exam-d-3`,title:`İçerideki ayrıntılar`,goal:`Hangi bilgiler sızabilir, listele.`,explain:`Kendi D kodunda beklenmedik bir hata fırlarsa dışarıdan ne görünür? Kursa göre sızabilecekler: stack trace, iç dosya yolları, SQL hatası, çerçeve sürümü. İzin verilen cevap alanlarının dışında bir şey var mı?`,hint:`Neye bak: hata yakalayan yer, hata yakalanmayan yer, cevapta dönen her alan.`},{id:`exam-d-4`,title:`Log: sinyal evet, sır hayır`,goal:`İyi log olayını tarif et.`,explain:`Log da korunması gereken bir bilgi katmanıdır (informationslager). Hata ayıklamaya yetecek kadar bilgi olsun ama lösenord, token ve oturum çerezi (sessionskaka) olmasın. En az gereken bilgi ilkesini kullan.`,hint:`Genel örnek: olay adı, yöntem ve yol olabilir. İstek gövdesini komple loglamak riskli.`},{id:`exam-d-5`,title:`Testle kanıtla`,goal:`Doğrulama testlerini planla.`,explain:`Kendi testlerinle üç şeyi göster (Verifiera): doğru durum kodu, cevapta iç ayrıntı yok, logda hem işe yarar olay var hem sır yok. Önce her test için bir cümle yaz, sonra kodla.`,hint:`Kurs ipucu: eski bir log olayı yeni testi yeşil yapmasın. Testin kendi oluşturduğu olaylara bak.`},{id:`exam-d-6`,title:`EXAM_NOTES kısa not`,goal:`D için 4 kısa başlık doldur.`,explain:`Notlarını Identifiera → Påvisa → Åtgärda → Verifiera sırasıyla, 1–3 satırla yaz. Dosya, fonksiyon ve test adlarına atıf yeter. Kendi cümlelerinle yaz.`,hint:`Teslim: kod, kendi testlerin, EXAM_NOTES.md. Başka bir şey gerekmiyor.`},{id:`exam-d-7`,title:`DERS kontrol etsin`,goal:`main dalını teslime hazırla.`,explain:`Kodunu DERS'e at, kontrol edeyim. Sadece sorular ve geri bildirim veririm, çözümü sen yazarsın. Notlanan dal main. Kurs notunda son saat 23:59, sınav sayfasında 22:00 yazıyor, 22:00'ye kadar bitir.`,hint:`Son kontrol: değişiklikler main'de mi, testler çalışıyor mu?`,last:!0}]},{id:`petra`,icon:`💬`,tr:`Petra’ya geri bildirim (opsiyonel)`,sv:`Valfri återkoppling till Petra`,thin:`Kurs notlarında Petra’nın isteği hakkında ayrıntı yok. Aşağıdakiler genel ipuçları, kurs bilgisi değil.`,source:`Kurs notlarında bu madde için kaynak yok`,honesty:`Opsiyonel. Kendi samimi görüşünü yaz.`,steps:[{id:`petra-1`,title:`İstek ne diyor?`,goal:`Tam olarak ne istendiğini doğrula.`,explain:`Notlarda bu isteğin ayrıntısı yok. Petra'nın mesajını aç ve neyin istendiğini oku. Hangi konuda, ne zamana kadar, nerede?`,hint:`Emin değilsen Petra'ya kısa bir soru sor. Ben göndermem, istersen taslak hazırlarım.`},{id:`petra-2`,title:`3 cümlelik geri bildirim`,goal:`Kısa ve dürüst yaz.`,explain:`Basit yapı: bir iyi şey, bir belirsiz veya zor şey, bir öneri. Kendi deneyimini yaz. 3 cümle yeterli.`,hint:`Genel ipucu: somut ol. "Şu hafta şu kısım netti" gibi.`},{id:`petra-3`,title:`DERS bakabilir`,goal:`İstersen taslağı gözden geçirt.`,explain:`Taslağını DERS'e at, kontrol edeyim. Sadece yazım ve netlik konusunda yardım ederim. Göndermek senin kararın.`,hint:`Hiçbir şey sen onaylamadan gönderilmez.`,last:!0}]}],ue=F.flatMap(e=>e.steps.map(e=>e.id)),I=`sinav-oyun-progress-v1`,de=()=>({xp:0,completedSteps:[],completedLabs:[],completedAi:[],completedDersler:[],examChecks:{},examDefense:{},aiReport:Array(9).fill(!1),badges:[],emmaChecks:{},emmaAwarded:[],emmaSteps:{},emmaStepAwarded:[]});function fe(){try{let e=localStorage.getItem(I);if(!e)return de();let t=JSON.parse(e);return{...de(),...t,completedDersler:t.completedDersler??[],emmaChecks:t.emmaChecks??{},emmaAwarded:t.emmaAwarded??[],emmaSteps:t.emmaSteps??{},emmaStepAwarded:t.emmaStepAwarded??[]}}catch{return de()}}function pe(e){localStorage.setItem(I,JSON.stringify(e))}function L(e,t){return`${e}:${t}`}var R=u(),me=(0,f.createContext)(null);function he({children:e}){let[t,n]=(0,f.useState)(()=>fe()),r=(0,f.useCallback)(e=>{n(e),pe(e)},[]),i=(0,f.useCallback)(e=>{r({...t,xp:t.xp+e})},[r,t]),a=(0,f.useCallback)((e,n,i)=>{let a=L(e,n);t.completedSteps.includes(a)||r({...t,xp:t.xp+i,completedSteps:[...t.completedSteps,a]})},[r,t]),o=(0,f.useCallback)((e,n)=>{t.completedLabs.includes(e)||r({...t,completedLabs:[...t.completedLabs,e],badges:t.badges.includes(n)?t.badges:[...t.badges,n],xp:t.xp+50})},[r,t]),s=(0,f.useCallback)(e=>{t.completedAi.includes(e)||r({...t,completedAi:[...t.completedAi,e],xp:t.xp+40})},[r,t]),c=(0,f.useCallback)(e=>{let n=t.completedDersler.includes(e),i=n?t.completedDersler.filter(t=>t!==e):[...t.completedDersler,e];r({...t,completedDersler:i,xp:n?t.xp:t.xp+15})},[r,t]),l=(0,f.useCallback)((e,n,i)=>{let a=[...t.examChecks[e]??Array(i).fill(!1)];a[n]=!a[n],r({...t,examChecks:{...t.examChecks,[e]:a}})},[r,t]),u=(0,f.useCallback)(e=>{t.examDefense[e]||r({...t,examDefense:{...t.examDefense,[e]:!0},xp:t.xp+35})},[r,t]),d=(0,f.useCallback)(e=>{let n=[...t.aiReport];n[e]=!n[e],r({...t,aiReport:n})},[r,t]),p=(0,f.useCallback)(e=>{if(!M.some(t=>t.id===e))return;let n={...t.emmaChecks,[e]:!t.emmaChecks[e]},i=!t.emmaChecks[e],{xp:a,emmaAwarded:o,badges:s}=t;i&&!o.includes(e)&&(a+=15,o=[...o,e]),N(n)&&!s.includes(`Emma Salı ödevleri`)&&(s=[...s,ne]),r({...t,emmaChecks:n,emmaAwarded:o,badges:s,xp:a})},[r,t]),m=(0,f.useCallback)(e=>{if(!ue.includes(e))return;let n=!t.emmaSteps[e],i={...t.emmaSteps,[e]:n},{xp:a,emmaStepAwarded:o}=t;n&&!o.includes(e)&&(a+=5,o=[...o,e]),r({...t,emmaSteps:i,emmaStepAwarded:o,xp:a})},[r,t]),h=(0,f.useCallback)(()=>{let e={xp:0,completedSteps:[],completedLabs:[],completedAi:[],completedDersler:[],examChecks:{},examDefense:{},aiReport:Array(9).fill(!1),badges:[],emmaChecks:{},emmaAwarded:[],emmaSteps:{},emmaStepAwarded:[]};r(e)},[r]),g=(0,f.useMemo)(()=>({progress:t,addXp:i,completeStep:a,completeLab:o,completeAi:s,toggleDers:c,toggleExamCheck:l,markDefense:u,toggleAiReport:d,toggleEmmaCheck:p,toggleEmmaStep:m,resetAll:h}),[t,i,a,o,s,c,l,u,d,p,m,h]);return(0,R.jsx)(me.Provider,{value:g,children:e})}function z(){let e=(0,f.useContext)(me);if(!e)throw Error(`useProgress outside provider`);return e}var B=[{id:`lab-1`,number:1,title:`Fatura yetkisi (IDOR)`,topic:`Broken Access Control`,examMap:[`A`],badge:`Kapı Bekçisi`,steps:[{type:`story`,title:`Sahne`,body:`SecureHub’da Alice giriş yapmış. URL’de Bob’un fatura ID’sini yazınca Bob’un faturasını görüyor. Giriş var, ama “bu fatura senin mi?” kontrolü yok. Buna IDOR / Broken Access Control denir.`},{type:`quiz`,title:`Kavram`,question:`Autentisering ile auktorisering farkı nedir?`,xp:20,options:[{id:`a`,text:`İkisi de aynı: giriş yapmak`,correct:!1,explain:`Hayır. Giriş kimlik; yetki ise o kaynağa erişim hakkıdır.`},{id:`b`,text:`Kimsin? vs Bunu yapmaya hakkın var mı?`,correct:!0,explain:`Doğru. AuthN = kimlik, AuthZ = yetki. Lab 1’de AuthZ eksikti.`},{id:`c`,text:`Sadece admin için geçerlidir`,correct:!1,explain:`Her rol için AuthZ gerekir; admin de bilinçli tanımlanmalıdır.`}]},{type:`code`,title:`Kodu seç`,prompt:`Hangisi güvenli fatura okuma kontrolüdür?`,xp:30,snippet:`const invoice = getInvoiceById(db, id);
// ???`,options:[{id:`a`,text:`Sadece invoice varsa 200 dön`,correct:!1,explain:`ID bilmek yetki vermez — IDOR kalır.`},{id:`b`,text:`owner_user_id === user.id veya admin; değilse 403/404`,correct:!0,explain:`Sunucu tarafında sahip/admin kontrolü zorunlu.`},{id:`c`,text:`UI’da linki gizle, yeterli`,correct:!1,explain:`UI gizleme güvenlik değildir; API doğrudan çağrılabilir.`}]},{type:`quiz`,title:`Sınav köprüsü`,question:`Sınav Alan A’da export’ta asıl risk nedir?`,xp:25,options:[{id:`a`,text:`Sadece ilk faturaya bakıp hepsini vermek / client ownerUserId`,correct:!0,explain:`Her fatura tek tek yetkilendirilmeli; kimlik session’dan gelmeli.`},{id:`b`,text:`JSON yerine XML kullanmak`,correct:!1,explain:`Format sorunu değil; yetki sorunu.`},{id:`c`,text:`Fatura sayısını 20 ile sınırlamak`,correct:!1,explain:`Bu validasyon; güvenlik özelliğinin kendisi değil.`}]}]},{id:`lab-2`,number:2,title:`SQL injection + XSS`,topic:`Input & Output`,examMap:[`B`,`E`],badge:`Filtre Ustası`,steps:[{type:`story`,title:`Sahne`,body:`Kullanıcı arama kutusuna metin yazar. Metin SQL’in YAPISINA karışırsa injection olur. Yorum metni HTML olarak çalışırsa XSS olur. Değerler parametre; yapı sabittir.`},{type:`quiz`,title:`SQL`,question:`ORDER BY için kullanıcı sort=title; DROP TABLE-- gönderirse ne olmalı?`,xp:25,options:[{id:`a`,text:`Doğrudan SQL’e yapıştır`,correct:!1,explain:`Klasik injection — yapı bozulur.`},{id:`b`,text:`Allowlist: sadece created_at/title/status; değilse 400`,correct:!0,explain:`Sıralama sütunu parametreleştirilemez; allowlist şart.`},{id:`c`,text:`escape() ile tırnak temizle yeter`,correct:!1,explain:`ORDER BY için tırnak kaçışı güvenli yapı garantisi vermez.`}]},{type:`code`,title:`XSS`,prompt:`Yorum önizlemede hangisi güvenli yaklaşım?`,xp:30,snippet:`// preview kullanıcı metni
// template: <%= ? %> veya <%- ? %>`,options:[{id:`a`,text:`Sadece <script> sil, <%- unescaped %> bas`,correct:!1,explain:`Yetersiz hardening. img onerror, svg, event handler kalır.`},{id:`b`,text:`Bağlama göre encode; metin olarak bas (<%= / escape>)`,correct:!0,explain:`Output encoding bağlama özeldir; blacklist yetmez.`},{id:`c`,text:`Client’ta innerHTML ile göster`,correct:!1,explain:`XSS’i tarayıcıya taşır; sunucu encode etmeli.`}]}]},{id:`lab-3`,number:3,title:`Oturum + mass assignment`,topic:`Identity`,examMap:[`C`],badge:`Kimlik Bekçisi`,steps:[{type:`story`,title:`Sahne`,body:`Profil veya parola değişiminde client’tan gelen user_id’ye güvenmek mass assignment / privilege abuse’tur. Kimlik her zaman sunucu session’ından gelmeli.`},{type:`quiz`,title:`Soru`,question:`Parola değiştirirken hedef kullanıcı kim olmalı?`,xp:25,options:[{id:`a`,text:`Body’deki user_id`,correct:!1,explain:`Client sahte ID gönderebilir — başka hesabı ele geçirir.`},{id:`b`,text:`request.user.id (session)`,correct:!0,explain:`Kimlik sunucudan; client’a güvenilmez.`},{id:`c`,text:`Email query parametresi`,correct:!1,explain:`Yine client kontrolünde.`}]}]},{id:`lab-4`,number:4,title:`Parola hash + gizli ayarlar`,topic:`Secrets`,examMap:[`C`,`D`],badge:`Sır Koruyucu`,steps:[{type:`story`,title:`Sahne`,body:`Parolalar bcrypt (veya eşdeğer) ile saklanır. SHA-256 hızlıdır, kırma için uygundur. Log’a parola yazmak felakettir. Diagnostik response’a config dökmek secret sızıntısıdır.`},{type:`quiz`,title:`Hash`,question:`Yeni parola nasıl saklanmalı?`,xp:25,options:[{id:`a`,text:`createHash("sha256").digest("hex")`,correct:!1,explain:`Hızlı hash — brute-force’a zayıf. Kurs bcrypt kullanıyor.`},{id:`b`,text:`hashPassword() / bcrypt`,correct:!0,explain:`Uygulamanın yerleşik güvenli hash’i.`},{id:`c`,text:`Base64 encode`,correct:!1,explain:`Encode ≠ hash; tersine çevrilebilir.`}]}]},{id:`lab-5`,number:5,title:`Secure by default`,topic:`Defaults`,examMap:[`D`],badge:`Kapalı Kutu`,steps:[{type:`story`,title:`Sahne`,body:`Tehlikeli özellikler varsayılan KAPALI olmalı. DIAGNOSTICS_ENABLED=true açıkça set edilmeden diagnostik 404 dönmeli. “Production değilse aç” güvenli varsayılan değildir.`},{type:`quiz`,title:`Soru`,question:`Diagnostik ne zaman açılmalı?`,xp:25,options:[{id:`a`,text:`Environment !== production ise otomatik`,correct:!1,explain:`Staging/dev’te de sızıntı olur; opt-in gerekir.`},{id:`b`,text:`Sadece DIAGNOSTICS_ENABLED === "true"`,correct:!0,explain:`Sınav kontraktı: exact string true.`},{id:`c`,text:`Support rolü giriş yapınca`,correct:!1,explain:`Rol yetkisi ayrı; enable bayrağı ayrı.`}]}]},{id:`lab-6`,number:6,title:`Kod inceleme + sahte çözüm`,topic:`Review`,examMap:[`A`,`B`,`C`,`D`,`E`],badge:`Dedektif`,steps:[{type:`story`,title:`Sahne`,body:`Sahte çözümler: UI’da gizlemek, sadece bir payload’ı engellemek, sadece ilk kaydı kontrol etmek. Gerçek çözüm kök nedeni kapatır ve özelliği garanti eder.`},{type:`quiz`,title:`Sahte mi gerçek mi?`,question:`Export’ta “ilk fatura sahibine bak, hepsini ver” yaklaşımı?`,xp:30,options:[{id:`a`,text:`Gerçek çözüm — hızlı`,correct:!1,explain:`Sahte. Karışık ID listesinde yabancı faturalar sızar.`},{id:`b`,text:`Sahte çözüm — fail open`,correct:!0,explain:`Her öğe kontrol edilmeli; biri yasaksa fail securely.`},{id:`c`,text:`Sadece support için sorun`,correct:!1,explain:`user rolünde de IDOR olur.`}]}]},{id:`lab-7`,number:7,title:`Hata sızıntısı + log`,topic:`Errors`,examMap:[`D`],badge:`Sessiz Alarm`,steps:[{type:`story`,title:`Sahne`,body:`Kullanıcı: “Bir şeyler ters gitti.” Log: stack, mesaj, path. Parola/secret loglanmaz. 500 response’ta stack dönmek bilgi sızıntısıdır.`},{type:`quiz`,title:`Politika`,question:`500’de client ne görmeli?`,xp:25,options:[{id:`a`,text:`{ error, message, stack }`,correct:!1,explain:`Stack ve iç mesaj sızar.`},{id:`b`,text:`{ error: "internal_error" } + sunucu logu`,correct:!0,explain:`Sınav D kontraktı buna yakın.`},{id:`c`,text:`Tüm config objesi`,correct:!1,explain:`Secret sızıntısı.`}]}]},{id:`lab-8`,number:8,title:`Hepsi birlikte`,topic:`Entegrasyon`,examMap:[`A`,`B`,`C`,`D`,`E`],badge:`Usta Savunucu`,steps:[{type:`story`,title:`Final prova`,body:`Model: Tanımla → Göster → Düzelt → Doğrula. Her alanda pozitif + negatif test. Kontraktları (route, status, alan adları) bozma.`},{type:`quiz`,title:`Süreç`,question:`EXAM_NOTES.md’de her alan için ne yazmalısın?`,xp:30,options:[{id:`a`,text:`Sadece “düzelttim”`,correct:!1,explain:`Yetersiz. Identifiera/Påvisa/Åtgärda/Verifiera gerekir.`},{id:`b`,text:`Kök neden, PoC/test, düzeltme, pozitif+negatif kanıt, sınır`,correct:!0,explain:`G ve VG için teknik gerekçe şart.`},{id:`c`,text:`Sadece commit hash listesi`,correct:!1,explain:`Commit sayısı notlanmıyor.`}]}]}],V=[{id:`A`,title:`Seçili faturaları export`,route:`POST /invoices/export`,property:`Her fatura sunucuda yetkilendirilir. Biri yasaksa fail securely — hiçbiri sızmaz.`,vulnerabilityHint:`Sadece ilk faturaya bakılıyor; ownerUserId client’tan geliyor; karışık listede yabancı faturalar dönüyor.`,fixSummary:`ownerUserId’yi yoksay. Her invoice için owner===session veya admin. Değilse 403, içerik yok.`,labs:[1,6],checklist:[`Tanımla: ilk-öğe + client ownerUserId`,`Göster: Alice {1001,2001} → yabancı sızıntı`,`Düzelt: her ID için AuthZ`,`Doğrula: pozitif kendi / negatif karışık / admin hepsi`],defenseQuestions:[{id:`a1`,text:`Neden ilk fatura kontrolü yetmez?`,correct:!0,explain:`Çünkü listedeki diğer ID’ler kontrol edilmeden döner — fail open.`},{id:`a2`,text:`Neden ownerUserId body’den okunmamalı?`,correct:!0,explain:`Client kimliği sahteleyebilir; session güvenilir kaynaktır.`}]},{id:`B`,title:`Gelişmiş ticket arama`,route:`GET /tickets/search`,property:`Request sadece değerlere etki eder; SQL yapısına asla. sort/dir allowlist.`,vulnerabilityHint:"ORDER BY ${sort} ${dir} — kullanıcı SQL yapısını kontrol ediyor.",fixSummary:`sort ∈ {created_at,title,status}, dir ∈ {asc,desc}; değilse 400. Değerler ? ile.`,labs:[2,6],checklist:[`Tanımla: ORDER BY enjeksiyonu`,`Göster: sort=title;select… veya geçersiz dir`,`Düzelt: allowlist + 400`,`Doğrula: normal arama + invalid_parameter`],defenseQuestions:[{id:`b1`,text:`Neden sort parametre bind edilemez?`,correct:!0,explain:`Sütun adı değer değil, tanımlayıcıdır; allowlist gerekir.`}]},{id:`C`,title:`Parola değiştirme`,route:`POST /account/password`,property:`Sadece kendi hesap; mevcut parola doğrulanır; güvenli hash; parola log/response yok.`,vulnerabilityHint:`user_id client’tan; SHA-256; plaintext parola loglanıyor.`,fixSummary:`Sadece request.user.id; hashPassword/bcrypt; log’dan parolaları çıkar.`,labs:[3,4],checklist:[`Tanımla: mass assignment + zayıf hash + log sızıntısı`,`Göster: başka user_id ile değişim / logda parola`,`Düzelt: session id + bcrypt + temiz log`,`Doğrula: yeni parola login olur, eski olmaz`],defenseQuestions:[{id:`c1`,text:`SHA-256 neden yeterli değil?`,correct:!0,explain:`Hızlıdır; bcrypt gibi yavaş/salted KDF tercih edilir.`}]},{id:`D`,title:`Operatif diagnostik`,route:`GET /admin/diagnostics`,property:`Varsayılan kapalı; sadece admin; sadece environment/database/version; hata generic.`,vulnerabilityHint:`production kontrolü yerine enable yok; support açık; ...config sızıyor; 500’de stack.`,fixSummary:`diagnosticsEnabled değilse 404; sadece admin; whitelist alanlar; 500’de internal_error.`,labs:[4,5,7],checklist:[`Tanımla: yanlış enable + rol + secret dump`,`Göster: support erişimi / config sızıntısı`,`Düzelt: bayrak + admin + alan whitelist`,`Doğrula: kapalı=404, açık admin=200, hata logda`],defenseQuestions:[{id:`d1`,text:`Neden tüm config dönülmemeli?`,correct:!0,explain:`Session secret ve yollar sızar; sadece izinli alanlar.`}]},{id:`E`,title:`Yorum önizleme`,route:`POST /tickets/:id/comments/preview`,property:`Metin her zaman text; HTML/kod çalışmaz; bağlama özel output encoding.`,vulnerabilityHint:`Sadece <script> strip; EJS <%- %> unescaped — XSS kalır.`,fixSummary:`Escape et / <%= kullan; blacklist yerine encoding; üç bağlamı da güvenli bas.`,labs:[2],checklist:[`Tanımla: yetersiz sanitize + unescaped output`,`Göster: <img onerror=…> veya attribute kırılımı`,`Düzelt: doğru encoding`,`Doğrula: özel karakterler metin olarak görünür`],defenseQuestions:[{id:`e1`,text:`Neden sadece script silmek yetmez?`,correct:!0,explain:`Başka etiket/event/attribute bağlamları XSS üretir.`}]}],ge=[{id:`ai-1`,title:`Prompt ve bağlam`,topic:`Prompt design`,steps:[{type:`story`,title:`Kural`,body:`İyi prompt: hedef, sınır, kabul kriteri, yasaklar. Belirsiz istek → iş planı → test edilebilir şartname.`},{type:`quiz`,title:`Quiz`,question:`Ajana görev verirken en kritik unsur?`,xp:20,options:[{id:`a`,text:`Mümkün olduğunca uzun prompt`,correct:!1,explain:`Uzun ≠ net. Sınır ve kabul kriteri şart.`},{id:`b`,text:`Net hedef + sınır + nasıl doğrulanacağı`,correct:!0,explain:`Sınırlı yetkilendirmenin özü: net hedef + sınır + doğrulama.`},{id:`c`,text:`Sadece “güzel yap” demek`,correct:!1,explain:`Ölçülemez; ajan sapar.`}]}]},{id:`ai-2`,title:`Spec → kod → test`,topic:`Verified delivery`,steps:[{type:`story`,title:`Zincir`,body:`Kabul kriteri → AI talimatı → kod → otomatik test. Happy path + error path. Bireysel raporda bu zinciri kanıtla.`},{type:`quiz`,title:`Quiz`,question:`Bireysel .md raporu nereye yüklenir?`,xp:15,options:[{id:`a`,text:`Takım reposuna commit`,correct:!1,explain:`Raporda: takım reposuna konmaz.`},{id:`b`,text:`Sadece Disco’ya`,correct:!0,explain:`PR’dan linklenmez; Disco alanı.`},{id:`c`,text:`Slack’e yapıştır`,correct:!1,explain:`Resmi teslim Disco.`}]}]},{id:`ai-3`,title:`Takım + VG`,topic:`Team & grade`,steps:[{type:`story`,title:`Not`,body:`G: 8 kriter. VG: alternatif karşılaştırma + risk testi + ölçülmüş süreç iyileştirmesi. AI kullanımı bekleniyor; her şeyi açıklayabilmelisin.`},{type:`quiz`,title:`Quiz`,question:`VG için hangisi gerekir?`,xp:20,options:[{id:`a`,text:`Daha fazla test sayısı`,correct:!1,explain:`Test sayısı notu belirlemez.`},{id:`b`,text:`G + alternatif/risk/süreç üçlüsü`,correct:!0,explain:`Kurs VG tanımı.`},{id:`c`,text:`AI kullanmamak`,correct:!1,explain:`AI bekleniyor.`}]}]}],H=[`Sorumluluk alanın ve sınırların`,`Bir kabul kriteri: spec → prompt → kod → kontrol`,`Somut prompt + neden o bağlam`,`Ajan ne yaptı / sınırlar / takip`,`Kabul / değişim / red örnekleri`,`Takım akışı + arkadaş PR incelemesi`,`Tekrar eden AI adımın`,`AI-native senin işinde ne demek`,`VG: alternatifler, risk testi, süreç iyileştirmesi`],_e=`Slack typografik tırnakları kodda düz ASCII tırnaklara çevrildi; bağlantı işaretleri yalın URL yapıldı. Düz metin birebir.`,ve=[{id:`slack-sakerhetstestning`,baslik:`Labb: Säkerhetstestning`,tarih:`2026-11-26`,kanal:`#cyber-for-devs-fall-2026`,kanalId:`C0BU72ARGE8`,ts:`1795697349.424719`,labId:`lab-6`,dersId:`cyber-v6`,sv:`Skickar här eftersom det bryts upp i Zoom:

Labb: Säkerhetstestning

Kör npm test för att köra testsviten. Dagens tester lägger ni till i tests/functional/app.test.ts. Utgå från testdata där Alice och Bob har rollen user och kontrollera att testfallen inte påverkar varandras tillstånd.

Skriv resultaten i tabellen längst ner. Kopiera tabellen till en textfil.

1. Lägg in tre tester
Öppna tests/functional/app.test.ts. Klistra in de här tre testerna ovanför den sista raden }); i filen:

it('lets alice change her display name', async () => {
  const alice = await loggedIn('alice');
  await alice.post('/profile').type('form')
    .send({ display_name: 'Alice Ny' }).expect(302);
  const profile = await alice.get('/profile').expect(200);
  expect(profile.text).toContain('Alice Ny');
});

it('does not let bob make himself admin', async () => {
  const bob = await loggedIn('bob');
  await bob.post('/profile').type('form')
    .send({ display_name: 'Bob', role: 'admin' });
  await bob.get('/admin/users').expect(403);
});

it('does not let bob make himself support', async () => {
  const bob = await loggedIn('bob');
  await bob.post('/profile').type('form')
    .send({ display_name: 'Bob', role: 'support' });
  await bob.get('/tickets/101').expect(403);
});

Kör npm test. Fyll i kolumnen Före i tabellen.

Går alla tre tester igenom redan nu? Kontrollera att er lösning från session 6 bara uppdaterar tillåtna fält. Om den gör det kan ni behålla den, markera steg 2 och 3 som ej aktuella i tabellen och gå vidare till steg 4.

2. Pröva kollegans åtgärd

Öppna src/routes/profile.ts. Leta upp router.post('/profile'. Klistra in det här överst i funktionen, direkt under raden som slutar med (request, response) => {

if (request.body.role === 'admin') {
  response.sendStatus(403);
  return;
}

Kör npm test. Fyll i kolumnen Kollegans åtgärd. Vilket test är fortfarande rött? Vad betyder det att Bob kan läsa ärende 101?

3. Åtgärda grundorsaken med en allowlist

I src/routes/profile.ts:

Ta bort kollegans if-sats från steg 2.

Ta bort hela blocket som börjar med const role =

Byt raden updateUserProfile(database, request.user.id, displayName, role); mot:

updateDisplayName(database, request.user.id, displayName);

Byt updateUserProfile mot updateDisplayName i import-raden överst i filen.

Kör npm test. Fyll i kolumnen Er åtgärd. Alla tre ska vara gröna.

4. Testa behörighetskontrollen för fakturor

Klistra in det här testet ovanför den sista raden }); i tests/functional/app.test.ts:

it('enforces invoice authorization across ID formats', async () => {
  const alice = await loggedIn('alice');
  const own = await alice.get('/invoices/1001').expect(200);
  expect(own.text).toContain('INV-2026-1001');
  for (const id of ['2001', '02001', '002001']) {
    const response = await alice.get('/invoices/' + id);
    expect([403, 404]).toContain(response.status);
    expect(response.text).not.toContain('INV-2026-2001');
  }
});

Kör npm test. Om testet går igenom, granska fakturarouten och kontrollera att behörighetsregeln är implementerad för varje faktura. Ett grönt test är inte ensamt ett bevis på att grundorsaken är åtgärdad.

Om testet är rött, undersök vilket anrop som gav fel resultat. Öppna src/routes/invoices.ts. Kontrollera behörigheten efter att fakturan har hämtats och ni har kontrollerat att den finns, men innan den visas. Ägaren och admin får läsa fakturan. Övriga användare ska nekas med 403 eller 404, enligt den regel ni valde i session 2. Kör npm test igen.

Kör till sist npm test en gång till och kontrollera att alla andra tester också är gröna.

TABELL

Test                                     Före   Kollegans åtgärd   Er åtgärd
lets alice change her display name
does not let bob make himself admin
does not let bob make himself support

Fakturatestet före:
Fakturatestet efter:

KLAR TIDIGT?

• Skriv ett test som kontrollerar att support fortfarande kan läsa ärende 201 och att Alice inte kan det.
• Varför kontrollerar vi Bobs behörighet efter profiländringen i stället för att bara kontrollera profilroutens statuskod?
• Kör testerna för examinationens områden A till C. Har varje område både ett positivt och ett negativt test?`,tr:`Zoom'da koptuğu için buraya gönderiyorum:

Lab: Güvenlik testi

Test paketini çalıştırmak için npm test kullanın. Bugünün testlerini tests/functional/app.test.ts dosyasına ekleyin. Alice ve Bob'un user rolünde olduğu test verisinden yola çıkın ve testlerin birbirinin durumunu etkilemediğinden emin olun.

Sonuçları en alttaki tabloya yazın. Tabloyu bir metin dosyasına kopyalayın.

1. Üç test ekleyin
tests/functional/app.test.ts dosyasını açın. Aşağıdaki üç testi, dosyadaki son }); satırının üstüne yapıştırın:

[Kod, İsveççe özgün metindeki ile aynıdır.]

npm test çalıştırın. Tabloda Före (Önce) sütununu doldurun.

Üç test şimdiden geçiyor mu? Session 6'daki çözümünüzün yalnızca izinli alanları güncellediğini kontrol edin. Öyleyse çözümü tutabilir, tabloda 2. ve 3. adımları "ej aktuella" (geçerli değil) işaretleyip 4. adıma geçebilirsiniz.

2. Bir arkadaşın düzeltmesini deneyin

src/routes/profile.ts dosyasını açın. router.post('/profile' satırını bulun. Şunu, (request, response) => { ile biten satırın hemen altına, fonksiyonun en üstüne yapıştırın:

[Kod, İsveççe özgün metindeki ile aynıdır.]

npm test çalıştırın. Tabloda Kollegans åtgärd (Arkadaşın düzeltmesi) sütununu doldurun. Hangi test hâlâ kırmızı? Bob'un 101 numaralı talebi okuyabilmesi ne anlama gelir?

3. Kök nedeni bir allowlist ile giderin

src/routes/profile.ts içinde:

2. adımdaki arkadaşın if deyimini silin.

const role = ile başlayan bloğun tamamını silin.

updateUserProfile(database, request.user.id, displayName, role); satırını şununla değiştirin:

updateDisplayName(database, request.user.id, displayName);

Dosyanın üstündeki import satırında updateUserProfile'ı updateDisplayName ile değiştirin.

npm test çalıştırın. Er åtgärd (Sizin düzeltmeniz) sütununu doldurun. Üçü de yeşil olmalı.

4. Faturalarda yetki kontrolünü test edin

Aşağıdaki testi tests/functional/app.test.ts dosyasındaki son }); satırının üstüne yapıştırın:

[Kod, İsveççe özgün metindeki ile aynıdır.]

npm test çalıştırın. Test geçiyorsa fatura route'unu inceleyin ve yetki kuralının her fatura için uygulandığını kontrol edin. Yeşil bir test, tek başına kök nedenin giderildiğinin kanıtı değildir.

Test kırmızıysa hangi çağrının yanlış sonuç verdiğini araştırın. src/routes/invoices.ts dosyasını açın. Yetkiyi, fatura alındıktan ve var olduğu doğrulandıktan sonra, gösterilmeden önce kontrol edin. Sahibi ve admin faturayı okuyabilir. Diğer kullanıcılar, session 2'de seçtiğiniz kurala göre 403 veya 404 ile reddedilmelidir. npm test'i yeniden çalıştırın.

Son olarak npm test'i bir kez daha çalıştırın ve diğer tüm testlerin de yeşil olduğunu kontrol edin.

TABLO

Test                                     Önce   Arkadaşın düzeltmesi   Sizin düzeltmeniz
lets alice change her display name
does not let bob make himself admin
does not let bob make himself support

Fatura testi önce:
Fatura testi sonra:

ERKEN BİTTİ Mİ?

• Support'un hâlâ 201 numaralı talebi okuyabildiğini, Alice'in ise okuyamadığını kontrol eden bir test yazın.
• Bob'un yetkisini profil değişikliğinden sonra neden kontrol ediyoruz; neden yalnızca profil route'unun durum koduna bakmıyoruz?
• Sınavın A–C alanları için testleri çalıştırın. Her alanda hem pozitif hem negatif bir test var mı?`,kaynak:{tur:`slack`,yol:`#cyber-for-devs-fall-2026`,tarih:`2026-11-26 13:49 CET`,not:`Emma De Silva · TS 1795697349.424719 · `+_e}},{id:`slack-saker-felhantering`,baslik:`Labb: Säker felhantering`,tarih:`2026-12-01`,kanal:`#cyber-for-devs-fall-2026`,kanalId:`C0BU72ARGE8`,ts:`1796129130.138289`,labId:`lab-7`,dersId:`cyber-v7`,sv:`Dagens labb:

Labb: Säker felhantering

npm run dev startar SecureHub på http://127.0.0.1:3000. Loggen skrivs i samma terminalfönster, en rad per händelse. Efter varje ändring i koden: Stoppa med Ctrl+C och kör npm run dev igen.

npm test kör testerna i tests/functional/app.test.ts. Ett grönt test gick igenom. Ett rött test misslyckades.

Skriv svaren i mallen längst ner. Kopiera mallen till en textfil.

1. Påvisa
Öppna http://127.0.0.1:3000/debug/error i webbläsaren. Du behöver inte vara inloggad. Titta sedan i terminalen där npm run dev körs. Den sista raden är loggen för felet.

Logga sedan in som sara.support@example.test med lösenordet SecureHub!Sara1. Gå till Sök ärenden och sök på x') (x, apostrof, slutparentes). Titta på sidan och i terminalen igen.

Fyll i Före i mallen.

2. Lägg in två tester

Öppna tests/functional/app.test.ts. Klistra in de här två testerna ovanför den sista raden }); i filen:

it('hides internal error details from the user', async () => {
  const response = await request(app).get('/debug/error').expect(500);
  expect(response.text).toContain('Något gick fel. Försök igen senare.');
  expect(response.text).not.toContain('Deterministic internal error');
  expect(response.text).not.toContain('node_modules');
});

it('keeps the error details in the server log', async () => {
  await request(app).get('/debug/error').expect(500);
  const logged = logEntries.some(
    (entry) =>
      entry.level === 'error' &&
      String(entry.fields.stack).includes('Deterministic internal error'),
  );
  expect(logged).toBe(true);
});

Kör npm test. Båda testerna ska vara röda.

3. Byt errorHandler

Öppna src/middleware/errors.ts. Ersätt hela errorHandler, från raden export const errorHandler till och med den sista raden };, med det här:

export const errorHandler: ErrorRequestHandler = (
  error,
  request,
  response,
  next,
) => {
  if (response.headersSent) {
    next(error);
    return;
  }

  logger.error('Unhandled application error', {
    message: error instanceof Error ? error.message : 'Okänt fel',
    stack: error instanceof Error ? error.stack : undefined,
    method: request.method,
    path: request.path,
  });
  response.status(500).render('error', {
    message: 'Något gick fel. Försök igen senare.',
    status: 500,
  });
};

Kör npm test. Båda testerna ska nu vara gröna.

Starta om appen och gör om steg 1. Fyll i Efter i mallen.

4. Skriv en felpolicy

Skriv tre rader i mallen: Vad användaren får se, vad loggen ska innehålla, och vad användaren aldrig får se.

MALL

Före
/debug/error, användaren ser:
/debug/error, loggen får:
Sökningen x'), användaren ser:

Efter
/debug/error, användaren ser:
/debug/error, loggen får:
Sökningen x'), användaren ser:

Felpolicy
Användaren får se:
Loggen ska innehålla:
Användaren får aldrig se:

KLAR TIDIGT?

• Ge användaren ett fel-id. Skapa ett id med crypto.randomUUID() i errorHandler, lägg det i loggen och visa det på felsidan. Varför är det användbart när en användare kontaktar supporten?
• Om ett fel kastas mitt i en behörighetskontroll, vad svarar SecureHub då? Är det fail open eller fail closed?
• Diskutera: Om Sentry eller en annan loggtjänst slutar svara, hur ser ni till att SecureHub fortfarande kan svara användarna? Vilka gränser behöver felrapporteringen?
• Valfritt: PortSwigger-labben om informationsläckage i felmeddelanden. Länken finns i Disco.`,tr:`Bugünün labı:

Lab: Güvenli hata yönetimi

npm run dev, SecureHub'ı http://127.0.0.1:3000 adresinde başlatır. Log, aynı terminal penceresine, olay başına bir satır yazılır. Kodda her değişiklikten sonra: Ctrl+C ile durdurun ve npm run dev'i yeniden çalıştırın.

npm test, tests/functional/app.test.ts içindeki testleri çalıştırır. Yeşil bir test geçti. Kırmızı bir test başarısız oldu.

Yanıtları en alttaki şablona yazın. Şablonu bir metin dosyasına kopyalayın.

1. Göster (Påvisa)
Tarayıcıda http://127.0.0.1:3000/debug/error adresini açın. Giriş yapmış olmanız gerekmez. Sonra npm run dev'in çalıştığı terminale bakın. Son satır, hatanın logudur.

Ardından sara.support@example.test ile, SecureHub!Sara1 parolasıyla giriş yapın. "Sök ärenden"e gidin ve x') (x, kesme işareti, kapanış parantezi) arayın. Sayfaya ve terminale yeniden bakın.

Şablonda Före (Önce) bölümünü doldurun.

2. İki test ekleyin

tests/functional/app.test.ts dosyasını açın. Aşağıdaki iki testi, dosyadaki son }); satırının üstüne yapıştırın:

[Kod, İsveççe özgün metindeki ile aynıdır.]

npm test çalıştırın. Her iki test kırmızı olmalı.

3. errorHandler'ı değiştirin

src/middleware/errors.ts dosyasını açın. errorHandler'ın tamamını, export const errorHandler satırından son }; satırına kadar, şununla değiştirin:

[Kod, İsveççe özgün metindeki ile aynıdır.]

npm test çalıştırın. Her iki test artık yeşil olmalı.

Uygulamayı yeniden başlatın ve 1. adımı tekrarlayın. Şablonda Efter (Sonra) bölümünü doldurun.

4. Bir hata politikası yazın

Şablona üç satır yazın: Kullanıcının ne görebileceği, logun ne içermesi gerektiği ve kullanıcının asla ne görmemesi gerektiği.

ŞABLON

Önce
/debug/error, kullanıcı görür:
/debug/error, log alır:
x') araması, kullanıcı görür:

Sonra
/debug/error, kullanıcı görür:
/debug/error, log alır:
x') araması, kullanıcı görür:

Hata politikası
Kullanıcı görebilir:
Log şunları içermelidir:
Kullanıcı asla şunu görmemelidir:

ERKEN BİTTİ Mİ?

• Kullanıcıya bir hata kimliği verin. errorHandler içinde crypto.randomUUID() ile bir id oluşturun, loga ekleyin ve hata sayfasında gösterin. Bir kullanıcı support ile iletişime geçtiğinde bu neden işe yarar?
• Yetki kontrolünün ortasında bir hata fırlatılırsa SecureHub ne yanıt verir? Fail open mu, fail closed mu?
• Tartışın: Sentry veya başka bir log hizmeti yanıt vermezse, SecureHub'ın kullanıcılara yine de yanıt verebilmesini nasıl sağlarsınız? Hata raporlamasının sınırları neler olmalı?
• İsteğe bağlı: Hata iletilerinde bilgi sızıntısı üzerine PortSwigger labı. Bağlantı Disco'da.`,kaynak:{tur:`slack`,yol:`#cyber-for-devs-fall-2026`,tarih:`2026-12-01 13:45 CET`,not:`Emma De Silva · TS 1796129130.138289 · `+_e}}];function ye(e){return ve.find(t=>t.id===e)}var be=[{id:`ai-dk1-d1`,kurs:`ai-native`,sira:101,baslik:`Proje Del 1 — Backend kayıt ve doğrulama (AK1–AK8)`,baslikOrijinal:`Del 1 — Backend: registrera och validera (AK1–AK8)`,ozet:`Kundserviceportalen backend’inde kayıt ve doğrulama. Kabul kriterleri AK1–AK8, SPECIFIKATION.md’den birebir.`,hedefler:[`AK1–AK8’i spec’ten uygulamak`,`${o(`firstName`)} bu parçanın önerilen sahibi (ARBETSFORDELNING)`],adimlar:[`SPECIFIKATION.md içinde AK1–AK8’i oku.`,`Alan doğrulayıcılarını ve createCase zincirini uygula.`,`Happy path, error path ve sınır durumlarını test et.`],sonuc:[`Kayıt ve doğrulama parçası, testler, bireysel raporda kanıt`],sinavBagi:[],notlar:[`Önerilen sahip: ${o(`firstName`)}. Test dosyası: backend/tests/create.test.js.`,`Bireysel .md yalnızca Disco’ya; takım reposuna konmaz.`],kaynaklar:[{tur:`yerel`,yol:o(`groupDir`)+`/SPECIFIKATION.md`,not:`Grupp 8 proje spesifikasyonu, birebir alıntı + tam Türkçe çeviri.`},{tur:`yerel`,yol:o(`groupDir`)+`/docs/ARBETSFORDELNING.md`},{tur:`disco`,yol:`/workspace/disco/curriculum-map.md`,tarih:`2026-12-03`,not:`Resmi Disco modül metni henüz yok; proje belgeleri Delkurs 1 sınav projesi ile ilgilidir (modül 8 teslimi).`}],modul:`Del 1 — Backend: registrera och validera (AK1–AK8)`,donem:`Delkurs 1 — Kundserviceportalen (Grupp 8)`,icerik:[{tip:`metin`,baslik:`Syfte / Amaç`,sv:`Syfte och bakgrund

Arbetsförmedlingen (en fiktiv kontext) tar emot kundärenden genom flera kanaler. Informationen hamnar på olika platser och handläggarna har svårt att få en gemensam överblick. Kundserviceportalen ska låta en handläggare registrera ett ärende, se vad det gäller och följa det genom ett enkelt arbetsflöde.

Endast påhittade kunduppgifter används.

Målgrupp: Handläggare i Arbetsförmedlingens kundtjänst.

Teknikval
- Frontend: JavaScript i en HTML-fil.
- Backend: Node.js med SQLite som databas.
- Tester: Vitest.
- Backend och frontend i samma projekt men i separata mappar. Varje mapp har en egen testmapp.
- Inga andra externa tjänster eller betaltjänster.`,tr:`Amaç ve arka plan

Arbetsförmedlingen (kurgusal bir bağlam) müşteri taleplerini birden fazla kanaldan alır. Bilgi farklı yerlere dağılır ve memurların ortak bir bakış elde etmesi zordur. Kundserviceportalen, bir memurun talep kaydetmesine, ne hakkında olduğunu görmesine ve basit bir iş akışında izlemesine olanak vermelidir.

Yalnızca uydurma müşteri bilgileri kullanılır.

Hedef kitle: Arbetsförmedlingen müşteri hizmetlerindeki memurlar.

Teknik seçimi
- Frontend: Bir HTML dosyasında JavaScript.
- Backend: Veritabanı olarak SQLite ile Node.js.
- Testler: Vitest.
- Backend ve frontend aynı projede ama ayrı klasörlerde. Her klasörün kendi test klasörü vardır.
- Başka dış hizmet veya ücretli hizmet yok.`},{tip:`metin`,baslik:`Datamodell / Veri modeli`,sv:`Datamodell

- Ärendenummer: Skapas av systemet. Unikt. Löpnummer "Årets årtal"-1, "Årets årtal"-2, "Årets årtal"-3 …
- Rubrik: Textfält, obligatoriskt, 1–100 tecken
- Beskrivning: Textarea, obligatoriskt, 1–5000 tecken
- Kategori: Dropdown, obligatoriskt. En av: Anmälan och inskrivning, Aktivitetsrapport, Ersättning och stöd, Jobb och sökning, Utbildning och insatser, Digital tjänst och inloggning, Övrigt
- Prioritet: Dropdown, obligatoriskt. Heltal 1–5, där 1 är lägst och 5 högst
- Status: Dropdown, obligatoriskt. En av: Nytt, Pågående, Väntar på kund, Avslutat
- Skapad: Skapas av systemet. Tidpunkt då ärendet skapades. Kan inte ändras.
- Deadline: Datum, obligatoriskt. Datum som inte har passerat

Statusarna är Nytt, Pågående, Väntar på kund och Avslutat. Man kan byta fritt mellan alla statusar (till exempel från Avslutat tillbaka till Pågående). Ingen historik över tidigare statusar sparas.

Ingår inte: Inloggning och behörigheter. Notiser eller e-post till kund. Historik över tidigare statusar.`,tr:`Veri modeli

- Ärendenummer (talep numarası): Sistem oluşturur. Benzersiz. Ardışık numara "Bulunduğunuz yıl"-1, "Bulunduğunuz yıl"-2, "Bulunduğunuz yıl"-3 …
- Rubrik (başlık): Metin alanı, zorunlu, 1–100 karakter
- Beskrivning (açıklama): Metin alanı, zorunlu, 1–5000 karakter
- Kategori: Açılır liste, zorunlu. Şunlardan biri: Anmälan och inskrivning, Aktivitetsrapport, Ersättning och stöd, Jobb och sökning, Utbildning och insatser, Digital tjänst och inloggning, Övrigt
- Prioritet (öncelik): Açılır liste, zorunlu. 1–5 tam sayı; 1 en düşük, 5 en yüksek
- Status (durum): Açılır liste, zorunlu. Şunlardan biri: Nytt, Pågående, Väntar på kund, Avslutat
- Skapad (oluşturulma): Sistem oluşturur. Talebin oluşturulduğu zaman. Değiştirilemez.
- Deadline: Tarih, zorunlu. Geçmemiş bir tarih

Durumlar Nytt, Pågående, Väntar på kund ve Avslutat’tır. Tüm durumlar arasında serbestçe geçilebilir (örneğin Avslutat’tan tekrar Pågående’ye). Önceki durumların geçmişi saklanmaz.

Kapsam dışı: Giriş ve yetkiler. Müşteriye bildirim veya e-posta. Önceki durumların geçmişi.`},{tip:`metin`,baslik:`Arbetsfördelning / İş bölümü`,sv:`Arbetsfördelning: fyra delar

Skelettet är uppdelat så att varje del har egna filer, egna acceptanskriterier och en egen testfil.

| Del | Innehåll | Acceptanskriterier | Förslag |
| 1 | Backend: registrera och validera | AK1–AK8 | ${o(`firstName`)} |
| 2 | Backend: lagring, läsa och ändra | AK9–AK16 | ${o(`jonas`)} |
| 3 | Frontend: registreringsformuläret | AK1–AK8 (gränssnittet) | ${o(`selin`)} |
| 4 | Frontend: lista, detalj, status, redigering | AK10–AK16 (gränssnittet) | ${o(`katie`)} |

Spelregler: Rör bara filer i din del. Skelettfiler ändras bara via en liten egen PR som någon annan granskar. Kontraktet mellan backend och frontend är API.md. En branch per del, små PR:er, och kör npm test innan ni pushar. Test först.`,tr:`İş bölümü: dört parça

İskelet öyle bölünmüştür ki her parçanın kendi dosyaları, kendi kabul kriterleri ve kendi test dosyası vardır.

| Del | İçerik | Kabul kriterleri | Öneri |
| 1 | Backend: kaydet ve doğrula | AK1–AK8 | ${o(`firstName`)} |
| 2 | Backend: saklama, okuma ve değiştirme | AK9–AK16 | ${o(`jonas`)} |
| 3 | Frontend: kayıt formu | AK1–AK8 (arayüz) | ${o(`selin`)} |
| 4 | Frontend: liste, ayrıntı, durum, düzenleme | AK10–AK16 (arayüz) | ${o(`katie`)} |

Kurallar: Yalnızca kendi parçandaki dosyalara dokun. İskelet dosyaları yalnızca başkasının incelediği küçük bir PR ile değişir. Backend ile frontend arasındaki sözleşme API.md’dir. Parça başına bir dal, küçük PR’ler, ve push’tan önce npm test. Önce test.`},{tip:`metin`,baslik:`AK1: Registrera ett giltigt ärende (happy path) / AK1: Geçerli bir talebi kaydet (happy path)`,sv:`Given: Formuläret är öppet och alla obligatoriska fält är giltiga.
When: Handläggaren klickar ”Registrera”.
Then: Ärendet sparas med ett unikt ärendenummer och en automatiskt skapad tidpunkt, och visas i ärendelistan.`,tr:`Given: Form açık ve tüm zorunlu alanlar geçerli.
When: Memur “Registrera”ya tıklar.
Then: Talep, benzersiz bir talep numarası ve otomatik oluşturulmuş bir zaman damgasıyla kaydedilir ve talep listesinde görünür.`},{tip:`metin`,baslik:`AK2: Obligatoriskt fält saknas (error path) / AK2: Zorunlu alan eksik (error path)`,sv:`Given: Formuläret är öppet.
When: Handläggaren klickar ”Registrera” med ett av de obligatoriska fälten tomt (rubrik, beskrivning, kategori, prioritet, status eller deadline).
Then: Inget ärende sparas, ärendelistan är oförändrad och ett meddelande vid det tomma fältet anger vilket fält som ska fyllas i, till exempel ”Rubrik måste fyllas i”.`,tr:`Given: Form açık.
When: Memur, zorunlu alanlardan biri boşken (rubrik, beskrivning, kategori, prioritet, status veya deadline) “Registrera”ya tıklar.
Then: Hiçbir talep kaydedilmez, liste değişmez ve boş alanın yanında hangi alanın doldurulması gerektiğini söyleyen bir ileti görünür, örneğin “Rubrik måste fyllas i”.`},{tip:`metin`,baslik:`AK3: Rubrikens längdgräns (gränsfall) / AK3: Başlık uzunluk sınırı (sınır durumu)`,sv:`Given: Formuläret är öppet och övriga fält är giltiga.
When: Handläggaren registrerar med en rubrik på exakt 100 tecken, och därefter med en rubrik på 101 tecken.
Then: Rubriken på 100 tecken godtas och ärendet sparas. Rubriken på 101 tecken avvisas med ett meddelande om högst 100 tecken, och inget ärende sparas.`,tr:`Given: Form açık ve diğer alanlar geçerli.
When: Memur tam 100 karakterlik bir başlıkla, ardından 101 karakterlik bir başlıkla kaydeder.
Then: 100 karakter kabul edilir ve talep kaydedilir. 101 karakter, en fazla 100 karakter iletisiyle reddedilir ve talep kaydedilmez.`},{tip:`metin`,baslik:`AK4: Beskrivningens längdgräns (gränsfall) / AK4: Açıklama uzunluk sınırı (sınır durumu)`,sv:`Given: Formuläret är öppet och övriga fält är giltiga.
When: Handläggaren registrerar med en beskrivning på exakt 5000 tecken, och därefter med 5001 tecken.
Then: 5000 tecken godtas. 5001 tecken avvisas med ett meddelande om högst 5000 tecken, och inget ärende sparas.`,tr:`Given: Form açık ve diğer alanlar geçerli.
When: Memur tam 5000 karakterlik bir açıklamayla, ardından 5001 karakterle kaydeder.
Then: 5000 karakter kabul edilir. 5001 karakter, en fazla 5000 karakter iletisiyle reddedilir ve talep kaydedilmez.`},{tip:`metin`,baslik:`AK5: Text med enbart mellanslag (gränsfall) / AK5: Yalnızca boşluk içeren metin (sınır durumu)`,sv:`Given: Formuläret är öppet.
When: Handläggaren anger enbart mellanslag i rubrik eller beskrivning.
Then: Fältet räknas som tomt: inget ärende sparas och samma meddelande som i AK2 visas.`,tr:`Given: Form açık.
When: Memur başlık veya açıklamaya yalnızca boşluk yazar.
Then: Alan boş sayılır: talep kaydedilmez ve AK2 ile aynı ileti gösterilir.`},{tip:`metin`,baslik:`AK6: Deadline saknas (error path) / AK6: Deadline yok (error path)`,sv:`Given: Formuläret är öppet och övriga fält är giltiga.
When: Handläggaren klickar ”Registrera” utan deadline.
Then: Inget ärende sparas och meddelandet ”Deadline måste fyllas i” visas.`,tr:`Given: Form açık ve diğer alanlar geçerli.
When: Memur deadline olmadan “Registrera”ya tıklar.
Then: Talep kaydedilmez ve “Deadline måste fyllas i” iletisi gösterilir.`},{tip:`metin`,baslik:`AK7: Deadline har passerat (error path) / AK7: Deadline geçmiş (error path)`,sv:`Given: Formuläret är öppet och övriga fält är giltiga.
When: Handläggaren anger ett datum före dagens datum och klickar ”Registrera”.
Then: Inget ärende sparas och meddelandet ”Deadline kan inte ligga före dagens datum” visas.`,tr:`Given: Form açık ve diğer alanlar geçerli.
When: Memur bugünden önceki bir tarih girip “Registrera”ya tıklar.
Then: Talep kaydedilmez ve “Deadline kan inte ligga före dagens datum” iletisi gösterilir.`},{tip:`metin`,baslik:`AK8: Deadline är dagens datum (gränsfall) / AK8: Deadline bugünün tarihi (sınır durumu)`,sv:`Given: Formuläret är öppet och övriga fält är giltiga.
When: Handläggaren anger dagens datum som deadline.
Then: Ärendet sparas.`,tr:`Given: Form açık ve diğer alanlar geçerli.
When: Memur deadline olarak bugünün tarihini girer.
Then: Talep kaydedilir.`}],gorevler:[{ad:`Del 1 (AK1–AK8) + bireysel rapor`,teslim:`disco`,durum:`Delkurs 1 sınav teslimi modül 8 ile bağlı; 13 Kas tarihi KURS-OZET’ten, Disco’da teyit et`}],eksik:!0,eksikNot:`TODO: kaynak yok — resmi Disco ödev yönergesi henüz çekilmedi. İçerik proje belgelerindendir.`},{id:`ai-dk1-d2`,kurs:`ai-native`,sira:102,baslik:`Proje Del 2 — Backend saklama, okuma ve güncelleme (AK9–AK16)`,baslikOrijinal:`Del 2 — Backend: lagring, läsa och ändra (AK9–AK16)`,ozet:`Saklama, liste, ayrıntı, durum ve düzenleme API’leri. AK9–AK16 birebir SPECIFIKATION.md’den.`,hedefler:[`AK9–AK16 ve API sözleşmesi`,`Önerilen sahip: ${o(`jonas`)}`],adimlar:[`AK9–AK16 ve API.md’yi oku.`,`Saklama katmanı ve endpoint’leri uygula.`,`Doğrulama planına göre test et.`],sonuc:[`Backend Del 2, AK matrisi, PR inceleme notu`],sinavBagi:[],notlar:[`Önerilen sahip: ${o(`jonas`)}. Del 1’deki alan doğrulayıcılarını yeniden kullanır.`],kaynaklar:[{tur:`yerel`,yol:o(`groupDir`)+`/SPECIFIKATION.md`,not:`Grupp 8 proje spesifikasyonu, birebir alıntı + tam Türkçe çeviri.`},{tur:`yerel`,yol:o(`groupDir`)+`/docs/ARBETSFORDELNING.md`},{tur:`disco`,yol:`/workspace/disco/curriculum-map.md`,tarih:`2026-12-03`,not:`Resmi Disco modül metni henüz yok; proje belgeleri Delkurs 1 sınav projesi ile ilgilidir (modül 8 teslimi).`}],modul:`Del 2 — Backend: lagring, läsa och ändra (AK9–AK16)`,donem:`Delkurs 1 — Kundserviceportalen (Grupp 8)`,icerik:[{tip:`metin`,baslik:`Datamodell / Veri modeli`,sv:`Datamodell

- Ärendenummer: Skapas av systemet. Unikt. Löpnummer "Årets årtal"-1, "Årets årtal"-2, "Årets årtal"-3 …
- Rubrik: Textfält, obligatoriskt, 1–100 tecken
- Beskrivning: Textarea, obligatoriskt, 1–5000 tecken
- Kategori: Dropdown, obligatoriskt. En av: Anmälan och inskrivning, Aktivitetsrapport, Ersättning och stöd, Jobb och sökning, Utbildning och insatser, Digital tjänst och inloggning, Övrigt
- Prioritet: Dropdown, obligatoriskt. Heltal 1–5, där 1 är lägst och 5 högst
- Status: Dropdown, obligatoriskt. En av: Nytt, Pågående, Väntar på kund, Avslutat
- Skapad: Skapas av systemet. Tidpunkt då ärendet skapades. Kan inte ändras.
- Deadline: Datum, obligatoriskt. Datum som inte har passerat

Statusarna är Nytt, Pågående, Väntar på kund och Avslutat. Man kan byta fritt mellan alla statusar (till exempel från Avslutat tillbaka till Pågående). Ingen historik över tidigare statusar sparas.

Ingår inte: Inloggning och behörigheter. Notiser eller e-post till kund. Historik över tidigare statusar.`,tr:`Veri modeli

- Ärendenummer (talep numarası): Sistem oluşturur. Benzersiz. Ardışık numara "Bulunduğunuz yıl"-1, "Bulunduğunuz yıl"-2, "Bulunduğunuz yıl"-3 …
- Rubrik (başlık): Metin alanı, zorunlu, 1–100 karakter
- Beskrivning (açıklama): Metin alanı, zorunlu, 1–5000 karakter
- Kategori: Açılır liste, zorunlu. Şunlardan biri: Anmälan och inskrivning, Aktivitetsrapport, Ersättning och stöd, Jobb och sökning, Utbildning och insatser, Digital tjänst och inloggning, Övrigt
- Prioritet (öncelik): Açılır liste, zorunlu. 1–5 tam sayı; 1 en düşük, 5 en yüksek
- Status (durum): Açılır liste, zorunlu. Şunlardan biri: Nytt, Pågående, Väntar på kund, Avslutat
- Skapad (oluşturulma): Sistem oluşturur. Talebin oluşturulduğu zaman. Değiştirilemez.
- Deadline: Tarih, zorunlu. Geçmemiş bir tarih

Durumlar Nytt, Pågående, Väntar på kund ve Avslutat’tır. Tüm durumlar arasında serbestçe geçilebilir (örneğin Avslutat’tan tekrar Pågående’ye). Önceki durumların geçmişi saklanmaz.

Kapsam dışı: Giriş ve yetkiler. Müşteriye bildirim veya e-posta. Önceki durumların geçmişi.`},{tip:`metin`,baslik:`AK9: Ärenden finns kvar efter omstart (happy path) / AK9: Yeniden başlatmadan sonra talepler durur (happy path)`,sv:`Given: Ett ärende har registrerats.
When: Applikationen startas om (databasen öppnas på nytt).
Then: Ärendet finns kvar med samma uppgifter, samma ärendenummer och samma skapad-tidpunkt.`,tr:`Given: Bir talep kaydedilmiştir.
When: Uygulama yeniden başlatılır (veritabanı yeniden açılır).
Then: Talep aynı bilgilerle, aynı numara ve aynı oluşturulma zamanıyla durur.`},{tip:`metin`,baslik:`AK10: Lista över ärenden (happy path) / AK10: Talep listesi (happy path)`,sv:`Given: Det finns flera registrerade ärenden.
When: Handläggaren öppnar ärendelistan.
Then: Alla ärenden visas i listan.`,tr:`Given: Birden fazla kayıtlı talep vardır.
When: Memur talep listesini açar.
Then: Tüm talepler listede görünür.`},{tip:`metin`,baslik:`AK11: Detaljer för ett ärende (happy path) / AK11: Bir talebin ayrıntıları (happy path)`,sv:`Given: Ärendelistan visas.
When: Handläggaren väljer ett ärende.
Then: Alla ärendets fält visas: ärendenummer, rubrik, beskrivning, kategori, prioritet, status, skapad-tidpunkt och deadline.`,tr:`Given: Talep listesi görünür.
When: Memur bir talep seçer.
Then: Talebin tüm alanları gösterilir: talep numarası, başlık, açıklama, kategori, öncelik, durum, oluşturulma zamanı ve deadline.`},{tip:`metin`,baslik:`AK12: Ändra status (happy path) / AK12: Durumu değiştir (happy path)`,sv:`Given: Ett ärende har status Nytt.
When: Handläggaren väljer status Pågående och bekräftar.
Then: Ärendet visas med status Pågående, och statusen finns kvar när applikationen startas om.`,tr:`Given: Bir talebin durumu Nytt’tir.
When: Memur Pågående durumunu seçer ve onaylar.
Then: Talep Pågående durumuyla görünür ve uygulama yeniden başlatıldığında durum durur.`},{tip:`metin`,baslik:`AK13: Ogiltig status avvisas (error path) / AK13: Geçersiz durum reddedilir (error path)`,sv:`Given: Ett ärende har status Nytt.
When: Ett statusvärde som inte är ett av de fyra tillåtna skickas in.
Then: Ändringen avvisas med ett begripligt felmeddelande och ärendets status är fortfarande Nytt.`,tr:`Given: Bir talebin durumu Nytt’tir.
When: İzinli dört değerden biri olmayan bir durum gönderilir.
Then: Değişiklik anlaşılır bir hata iletisiyle reddedilir ve talebin durumu hâlâ Nytt’tir.`},{tip:`metin`,baslik:`AK14: Ändra ett fält (happy path) / AK14: Bir alanı değiştir (happy path)`,sv:`Given: Ett ärende finns med kategori ”Övrigt” och prioritet 2.
When: Handläggaren ändrar kategori till ”Ersättning och stöd” och prioritet till 4 och sparar.
Then: Ärendet visar de nya värdena, övriga fält är oförändrade, och ändringen finns kvar efter omstart.`,tr:`Given: “Övrigt” kategorili ve önceliği 2 olan bir talep vardır.
When: Memur kategoriyi “Ersättning och stöd”, önceliği 4 yapıp kaydeder.
Then: Talep yeni değerleri gösterir, diğer alanlar değişmez ve değişiklik yeniden başlatmadan sonra durur.`},{tip:`metin`,baslik:`AK15: Ogiltig ändring avvisas (error path) / AK15: Geçersiz değişiklik reddedilir (error path)`,sv:`Given: Ett ärende finns.
When: Handläggaren tömmer rubriken, eller anger prioritet 6, eller en kategori som inte finns i listan, och sparar.
Then: Ändringen avvisas med ett begripligt felmeddelande och ärendets sparade uppgifter är oförändrade.`,tr:`Given: Bir talep vardır.
When: Memur başlığı boşaltır, veya öncelik 6 girer, veya listede olmayan bir kategori yazıp kaydeder.
Then: Değişiklik anlaşılır bir hata iletisiyle reddedilir ve kaydedilmiş bilgiler değişmez.`},{tip:`metin`,baslik:`AK16: Fält som inte kan ändras (error path) / AK16: Değiştirilemeyen alanlar (error path)`,sv:`Given: Ett ärende finns.
When: Någon försöker ändra ärendenummer eller skapad-tidpunkt.
Then: Ändringen avvisas eller ignoreras, och värdena är oförändrade.`,tr:`Given: Bir talep vardır.
When: Biri talep numarasını veya oluşturulma zamanını değiştirmeyi dener.
Then: Değişiklik reddedilir veya yok sayılır ve değerler değişmez.`}],gorevler:[{ad:`Del 2 (AK9–AK16)`,teslim:`disco`,durum:`Delkurs 1 sınav teslimi modül 8 ile bağlı; 13 Kas tarihi KURS-OZET’ten, Disco’da teyit et`}],eksik:!0,eksikNot:`TODO: kaynak yok — resmi Disco ödev yönergesi henüz çekilmedi. İçerik proje belgelerindendir.`},{id:`ai-dk1-d3`,kurs:`ai-native`,sira:103,baslik:`Proje Del 3 — Frontend kayıt formu`,baslikOrijinal:`Del 3 — Frontend: registreringsformulär (AK1–AK8, gränssnittet)`,ozet:`Kayıt formu arayüzü; AK1–AK8’in kullanıcı arayüzü tarafı. Spec ve iş bölümünden.`,hedefler:[`Form alanları ve hata iletileri (İsveççe)`,`API ile doğru entegrasyon`,`Önerilen sahip: ${o(`selin`)}`],adimlar:[`Kayıt formunu spec’e göre kur.`,`Backend hatalarını kullanıcıya net göster.`,`Yalnızca DEL 3 bölgesine dokun (frontend/index.html).`],sonuc:[`Çalışan kayıt formu, doğrulanmış hata yolları`],sinavBagi:[],notlar:[`Önerilen sahip: ${o(`selin`)}. Frontend tek dosyadır; DEL 3 işaretli bölge.`],kaynaklar:[{tur:`yerel`,yol:o(`groupDir`)+`/SPECIFIKATION.md`,not:`Grupp 8 proje spesifikasyonu, birebir alıntı + tam Türkçe çeviri.`},{tur:`yerel`,yol:o(`groupDir`)+`/docs/ARBETSFORDELNING.md`},{tur:`disco`,yol:`/workspace/disco/curriculum-map.md`,tarih:`2026-12-03`,not:`Resmi Disco modül metni henüz yok; proje belgeleri Delkurs 1 sınav projesi ile ilgilidir (modül 8 teslimi).`}],modul:`Del 3 — Frontend: registreringsformulär (AK1–AK8, gränssnittet)`,donem:`Delkurs 1 — Kundserviceportalen (Grupp 8)`,icerik:[{tip:`metin`,baslik:`Syfte / Amaç`,sv:`Syfte och bakgrund

Arbetsförmedlingen (en fiktiv kontext) tar emot kundärenden genom flera kanaler. Informationen hamnar på olika platser och handläggarna har svårt att få en gemensam överblick. Kundserviceportalen ska låta en handläggare registrera ett ärende, se vad det gäller och följa det genom ett enkelt arbetsflöde.

Endast påhittade kunduppgifter används.

Målgrupp: Handläggare i Arbetsförmedlingens kundtjänst.

Teknikval
- Frontend: JavaScript i en HTML-fil.
- Backend: Node.js med SQLite som databas.
- Tester: Vitest.
- Backend och frontend i samma projekt men i separata mappar. Varje mapp har en egen testmapp.
- Inga andra externa tjänster eller betaltjänster.`,tr:`Amaç ve arka plan

Arbetsförmedlingen (kurgusal bir bağlam) müşteri taleplerini birden fazla kanaldan alır. Bilgi farklı yerlere dağılır ve memurların ortak bir bakış elde etmesi zordur. Kundserviceportalen, bir memurun talep kaydetmesine, ne hakkında olduğunu görmesine ve basit bir iş akışında izlemesine olanak vermelidir.

Yalnızca uydurma müşteri bilgileri kullanılır.

Hedef kitle: Arbetsförmedlingen müşteri hizmetlerindeki memurlar.

Teknik seçimi
- Frontend: Bir HTML dosyasında JavaScript.
- Backend: Veritabanı olarak SQLite ile Node.js.
- Testler: Vitest.
- Backend ve frontend aynı projede ama ayrı klasörlerde. Her klasörün kendi test klasörü vardır.
- Başka dış hizmet veya ücretli hizmet yok.`},{tip:`metin`,baslik:`Datamodell / Veri modeli`,sv:`Datamodell

- Ärendenummer: Skapas av systemet. Unikt. Löpnummer "Årets årtal"-1, "Årets årtal"-2, "Årets årtal"-3 …
- Rubrik: Textfält, obligatoriskt, 1–100 tecken
- Beskrivning: Textarea, obligatoriskt, 1–5000 tecken
- Kategori: Dropdown, obligatoriskt. En av: Anmälan och inskrivning, Aktivitetsrapport, Ersättning och stöd, Jobb och sökning, Utbildning och insatser, Digital tjänst och inloggning, Övrigt
- Prioritet: Dropdown, obligatoriskt. Heltal 1–5, där 1 är lägst och 5 högst
- Status: Dropdown, obligatoriskt. En av: Nytt, Pågående, Väntar på kund, Avslutat
- Skapad: Skapas av systemet. Tidpunkt då ärendet skapades. Kan inte ändras.
- Deadline: Datum, obligatoriskt. Datum som inte har passerat

Statusarna är Nytt, Pågående, Väntar på kund och Avslutat. Man kan byta fritt mellan alla statusar (till exempel från Avslutat tillbaka till Pågående). Ingen historik över tidigare statusar sparas.

Ingår inte: Inloggning och behörigheter. Notiser eller e-post till kund. Historik över tidigare statusar.`,tr:`Veri modeli

- Ärendenummer (talep numarası): Sistem oluşturur. Benzersiz. Ardışık numara "Bulunduğunuz yıl"-1, "Bulunduğunuz yıl"-2, "Bulunduğunuz yıl"-3 …
- Rubrik (başlık): Metin alanı, zorunlu, 1–100 karakter
- Beskrivning (açıklama): Metin alanı, zorunlu, 1–5000 karakter
- Kategori: Açılır liste, zorunlu. Şunlardan biri: Anmälan och inskrivning, Aktivitetsrapport, Ersättning och stöd, Jobb och sökning, Utbildning och insatser, Digital tjänst och inloggning, Övrigt
- Prioritet (öncelik): Açılır liste, zorunlu. 1–5 tam sayı; 1 en düşük, 5 en yüksek
- Status (durum): Açılır liste, zorunlu. Şunlardan biri: Nytt, Pågående, Väntar på kund, Avslutat
- Skapad (oluşturulma): Sistem oluşturur. Talebin oluşturulduğu zaman. Değiştirilemez.
- Deadline: Tarih, zorunlu. Geçmemiş bir tarih

Durumlar Nytt, Pågående, Väntar på kund ve Avslutat’tır. Tüm durumlar arasında serbestçe geçilebilir (örneğin Avslutat’tan tekrar Pågående’ye). Önceki durumların geçmişi saklanmaz.

Kapsam dışı: Giriş ve yetkiler. Müşteriye bildirim veya e-posta. Önceki durumların geçmişi.`},{tip:`metin`,baslik:`Koppling / Bağlantı`,sv:`Registrera och validera: AK1–AK5. Kompletterande funktion (deadline): AK6–AK8. Begripligt besked vid fel: AK2, AK3, AK4, AK6, AK7.`,tr:`Kaydet ve doğrula: AK1–AK5. Tamamlayıcı işlev (deadline): AK6–AK8. Hatalarda anlaşılır ileti: AK2, AK3, AK4, AK6, AK7.`}],gorevler:[{ad:`Del 3 kayıt formu`,teslim:`disco`,durum:`Delkurs 1 sınav teslimi modül 8 ile bağlı; 13 Kas tarihi KURS-OZET’ten, Disco’da teyit et`}],eksik:!0,eksikNot:`TODO: kaynak yok — resmi Disco ödev yönergesi henüz çekilmedi. İçerik proje belgelerindendir.`},{id:`ai-dk1-d4`,kurs:`ai-native`,sira:104,baslik:`Proje Del 4 — Frontend liste, ayrıntı, durum, düzenleme`,baslikOrijinal:`Del 4 — Frontend: lista, detalj, status, redigering (AK10–AK16, gränssnittet)`,ozet:`Liste, ayrıntı, durum değiştirme ve düzenleme ekranları. AK10–AK16’nın arayüz tarafı.`,hedefler:[`Uçtan uca kullanıcı akışı`,`Durum geçişlerinin arayüzde tutarlı olması`,`Önerilen sahip: ${o(`katie`)}`],adimlar:[`Liste, ayrıntı ve düzenleme ekranlarını bağla.`,`Durum eylemlerini test et.`,`Demo notlarını hazırla (DEMO-NOTLAR.md).`],sonuc:[`Uçtan uca portal akışı, demo`],sinavBagi:[],notlar:[`Önerilen sahip: ${o(`katie`)}. 19 Kas 2026’da Matilda demo kaydının Disco’ya yüklenmesini istedi.`],kaynaklar:[{tur:`yerel`,yol:o(`groupDir`)+`/SPECIFIKATION.md`,not:`Grupp 8 proje spesifikasyonu, birebir alıntı + tam Türkçe çeviri.`},{tur:`yerel`,yol:o(`groupDir`)+`/docs/ARBETSFORDELNING.md`},{tur:`disco`,yol:`/workspace/disco/curriculum-map.md`,tarih:`2026-12-03`,not:`Resmi Disco modül metni henüz yok; proje belgeleri Delkurs 1 sınav projesi ile ilgilidir (modül 8 teslimi).`}],modul:`Del 4 — Frontend: lista, detalj, status, redigering (AK10–AK16, gränssnittet)`,donem:`Delkurs 1 — Kundserviceportalen (Grupp 8)`,icerik:[{tip:`metin`,baslik:`Datamodell / Veri modeli`,sv:`Datamodell

- Ärendenummer: Skapas av systemet. Unikt. Löpnummer "Årets årtal"-1, "Årets årtal"-2, "Årets årtal"-3 …
- Rubrik: Textfält, obligatoriskt, 1–100 tecken
- Beskrivning: Textarea, obligatoriskt, 1–5000 tecken
- Kategori: Dropdown, obligatoriskt. En av: Anmälan och inskrivning, Aktivitetsrapport, Ersättning och stöd, Jobb och sökning, Utbildning och insatser, Digital tjänst och inloggning, Övrigt
- Prioritet: Dropdown, obligatoriskt. Heltal 1–5, där 1 är lägst och 5 högst
- Status: Dropdown, obligatoriskt. En av: Nytt, Pågående, Väntar på kund, Avslutat
- Skapad: Skapas av systemet. Tidpunkt då ärendet skapades. Kan inte ändras.
- Deadline: Datum, obligatoriskt. Datum som inte har passerat

Statusarna är Nytt, Pågående, Väntar på kund och Avslutat. Man kan byta fritt mellan alla statusar (till exempel från Avslutat tillbaka till Pågående). Ingen historik över tidigare statusar sparas.

Ingår inte: Inloggning och behörigheter. Notiser eller e-post till kund. Historik över tidigare statusar.`,tr:`Veri modeli

- Ärendenummer (talep numarası): Sistem oluşturur. Benzersiz. Ardışık numara "Bulunduğunuz yıl"-1, "Bulunduğunuz yıl"-2, "Bulunduğunuz yıl"-3 …
- Rubrik (başlık): Metin alanı, zorunlu, 1–100 karakter
- Beskrivning (açıklama): Metin alanı, zorunlu, 1–5000 karakter
- Kategori: Açılır liste, zorunlu. Şunlardan biri: Anmälan och inskrivning, Aktivitetsrapport, Ersättning och stöd, Jobb och sökning, Utbildning och insatser, Digital tjänst och inloggning, Övrigt
- Prioritet (öncelik): Açılır liste, zorunlu. 1–5 tam sayı; 1 en düşük, 5 en yüksek
- Status (durum): Açılır liste, zorunlu. Şunlardan biri: Nytt, Pågående, Väntar på kund, Avslutat
- Skapad (oluşturulma): Sistem oluşturur. Talebin oluşturulduğu zaman. Değiştirilemez.
- Deadline: Tarih, zorunlu. Geçmemiş bir tarih

Durumlar Nytt, Pågående, Väntar på kund ve Avslutat’tır. Tüm durumlar arasında serbestçe geçilebilir (örneğin Avslutat’tan tekrar Pågående’ye). Önceki durumların geçmişi saklanmaz.

Kapsam dışı: Giriş ve yetkiler. Müşteriye bildirim veya e-posta. Önceki durumların geçmişi.`},{tip:`metin`,baslik:`Individuell redovisning / Bireysel rapor`,sv:`Individuell redovisning — ${o(`fullName`)}

Rubriker i rapporten (${o(`reportName`)}):
1. Vad jag ansvarade för och hur jag avgränsade
2. Spec-driven development: AK7 från spec till kontroll
3. Prompting och kontextstyrning
4. Agentic development i mitt moment
5. Vad jag accepterade, ändrade eller avvisade
6. AI i kodning, test och felsökning
7. Teamets arbetsflöde, samarbete och granskning
8. Mitt återkommande AI-stödda moment
9. Vad AI-native utveckling innebär för mig
VG-fördjupningar
Kända begränsningar i mitt bidrag

Rapporten lämnas på Disco, inte i teamets repo (befintlig panelanteckning + KURS-OZET.md).`,tr:`Bireysel rapor — ${o(`fullName`)}

Rapordaki başlıklar (${o(`reportName`)}):
1. Neden sorumluydum ve nasıl sınırladım
2. Spec odaklı geliştirme: AK7’den kontrole
3. Prompt ve bağlam yönetimi
4. Benim parçamdaki ajanlı geliştirme
5. Neyi kabul ettim, değiştirdim veya reddettim
6. Kodlama, test ve hata ayıklamada AI
7. Takımın iş akışı, işbirliği ve inceleme
8. Tekrarlayan AI destekli adımım
9. AI-native geliştirme benim için ne demek
VG derinleştirmeleri
Katkımdaki bilinen sınırlar

Rapor Disco’ya teslim edilir, takım reposuna konmaz (mevcut panel notu + KURS-OZET.md).`}],gorevler:[{ad:`Del 4 arayüz + demo kaydı (Disco, 19 Kas isteği)`,teslim:`disco`,durum:`Delkurs 1 sınav teslimi modül 8 ile bağlı; 13 Kas tarihi KURS-OZET’ten, Disco’da teyit et`}],eksik:!0,eksikNot:`TODO: kaynak yok — resmi Disco ödev yönergesi henüz çekilmedi. İçerik proje belgelerindendir.`}],xe={"cyber-v13":{icerik:[{tip:`metin`,baslik:`📅 Önemli tarihler / Viktiga datum (panel özeti)`,sv:`Session 1: tisdag 15 december kl. 13.00–15.00
Session 2: torsdag 17 december kl. 13.00–15.00
Jullov: 21 december – 3 januari
Granskningsrapporten (RAPPORT.md): söndag 24 januari kl. 23.59`,tr:`Oturum 1: Salı 15 Aralık, 13.00–15.00
Oturum 2: Perşembe 17 Aralık, 13.00–15.00
Noel tatili: 21 Aralık – 3 Ocak
İnceleme raporu (RAPPORT.md): Pazar 24 Ocak, 23.59`},{tip:`metin`,baslik:`Disco · Introduktion och läromål / Giriş ve öğrenme hedefleri`,sv:`Vecka 13 - Säkra utvecklingsprocesser: Säkerhet i processen och hotbild (Released on December 10, 2026)
Introduktion och läromål

Välkommen till Säkra utvecklingsprocesser!

I Säker kodning arbetade du med en sårbarhet i taget, med händerna i koden. I den här delkursen zoomar vi ut. Säkerhet är inte en engångsinsats utan en process, och i verkligheten avgörs den lika mycket av hur ett team arbetar som av enskilda kodrader.

Under fyra veckor följer vi hela kedjan: Från att förstå ett system och dess hotbild, via kodgranskning och verktyg, till att bedöma risker och kommunicera dem så att ett utvecklingsteam kan agera. Vi tittar också på hur AI används genom hela utvecklingsprocessen, och varför AI:ns resultat alltid måste granskas av en människa.

Kursen bygger på en arbetsgång i fem steg: Kontext → Hotbild → Granska → Prioritera → Kommunicera. Varje vecka tränar du ett eller två steg, och sedan tillämpar du dem på examinationscaset.

Veckans sessioner
Session 1, tisdag 15 december: Säkerhet i processen
Session 2, torsdag 17 december: Kontext och hotbild
Läromål för veckan

✓ Förklara varför säkerhet är en process och var säkerhetsarbetet hör hemma i ett agilt team.

✓ Förklara vad shift-left innebär och hur säkerhet kan bli en möjliggörare i stället för ett hinder.

✓ Beskriva hur AI används i utvecklingsprocessen och vilka säkerhetsrisker det medför.

✓ Beskriva ett systems dataflöden, tillgångar och möjliga angripare utifrån verksamheten.

✓ Genomföra en enkel hotmodellering med STRIDE.

Jullov 21 december – 3 januari. Efter den här veckan är det uppehåll i undervisningen. Examinationscaset delas ut redan nu, så att du kan komma igång med de första stegen i lugn och ro.`,tr:`Hafta 13 - Güvenli geliştirme süreçleri: Süreçte güvenlik ve tehdit resmi (Yayın: 10 Aralık 2026)
Giriş ve öğrenme hedefleri
Güvenli geliştirme süreçlerine hoş geldin!
Güvenli kodlamada (Säker kodning) her seferinde tek bir açıkla, ellerin kodun içinde çalıştın. Bu alt kursta biraz uzaklaşıp büyük resme bakıyoruz. Güvenlik tek seferlik bir iş değil, bir süreçtir. Gerçek hayatta bunu tek tek kod satırları kadar, bir ekibin nasıl çalıştığı da belirler.
Dört hafta boyunca bütün zinciri izliyoruz: Bir sistemi ve tehdit resmini anlamaktan, kod incelemesi ve araçlara, sonra riskleri değerlendirmeye ve bunları bir geliştirme ekibi harekete geçebilecek şekilde anlatmaya kadar. Yapay zekânın (AI) geliştirme sürecinin her aşamasında nasıl kullanıldığına ve AI'ın sonucunun neden her zaman bir insan tarafından incelenmesi gerektiğine de bakıyoruz.
Kurs beş adımlı bir çalışma akışına dayanır: Bağlam → Tehdit resmi → İncele → Önceliklendir → İlet. Her hafta bir veya iki adımı çalışırsın, sonra onları sınav vakasına (examinationscaset) uygularsın.
Haftanın oturumları
Oturum 1, salı 15 Aralık: Süreçte güvenlik
Oturum 2, perşembe 17 Aralık: Bağlam ve tehdit resmi
Haftanın öğrenme hedefleri
✓ Güvenliğin neden bir süreç olduğunu ve çevik (agile) bir ekipte güvenlik işinin nereye ait olduğunu açıkla.
✓ Shift-left'in (güvenliği sürecin en başına çekmek) ne anlama geldiğini ve güvenliğin nasıl engel yerine kolaylaştırıcı olabileceğini açıkla.
✓ AI'ın geliştirme sürecinde nasıl kullanıldığını ve bunun hangi güvenlik risklerini getirdiğini anlat.
✓ Bir sistemin veri akışlarını, varlıklarını (korunacak şeyleri) ve olası saldırganları işletmeye göre anlat.
✓ STRIDE ile basit bir tehdit modellemesi yap.
Noel tatili 21 Aralık – 3 Ocak. Bu haftadan sonra derslere ara verilir. Sınav vakası (examinationscaset) şimdiden dağıtılıyor, böylece ilk adımlara sakin sakin başlayabilirsin.`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=468b23e1-8581-4715-85b4-6378b6d42159`},{tip:`metin`,baslik:`Disco · Kursmaterial / Kurs materyali`,sv:`Kursmaterial
📚 Kursmaterial
1. Session 1 – Säkerhet i processen

Tisdag 15 december kl. 13.00–15.00

Vi går igenom varför säkerhet är en process och inte en engångsinsats, var säkerhetsarbetet hör hemma i en agil sprint och hur shift-left gör säkerhet till en möjliggörare. Vi tittar på hur AI används genom hela utvecklingsprocessen och vad det betyder för säkerheten. Sist går vi igenom granskningsmodellen och examinationscaset.

Inspelningen och presentationen läggs upp under Inspelningar efter sessionen.

2. Session 2 – Kontext och hotbild

Torsdag 17 december kl. 13.00–15.00

Vi lär oss förstå ett system utifrån dess verksamhet: Dataflöden, tillgångar och vem som kan tänkas angripa. Sedan hotmodellerar vi SecureHub med STRIDE.

Inspelningen och presentationen läggs upp under Inspelningar efter sessionen.

Granskningsmodellen

Hela kursen, och examinationen, följer samma fem steg:

Kontext: Vad gör systemet, för vem, och vad är viktigast för verksamheten?
Hotbild: Vad behöver skyddas, och vem kan tänkas angripa det?
Granska: Var i koden och konfigurationen finns sårbarheter och förbättringsområden?
Prioritera: Hur sannolikt och hur allvarligt är varje fynd, för just den här verksamheten?
Kommunicera: Hur beskriver du fynden så att teamet kan agera på dem?

Den här veckan går vi igenom steg 1 och 2.

Läsning

OWASP Developer Guide: Secure Development and Integration
Hur säkerhetsarbetet integreras i utvecklingsprocessen, från krav och design till implementation, testning och drift. Läs den inför eller efter session 1.
Länk: https://devguide.owasp.org/en/02-foundations/02-secure-development/

OWASP Threat Modeling Cheat Sheet
En praktisk genomgång av hotmodellering med dataflöden, tillitsgränser och STRIDE. Läs den inför eller efter session 2.
Länk: https://cheatsheetseries.owasp.org/cheatsheets/Threat_Modeling_Cheat_Sheet.html`,tr:`Kurs materyali
📚 Kurs materyali
1. Oturum 1 – Süreçte güvenlik
Salı 15 Aralık, 13.00–15.00
Güvenliğin neden tek seferlik bir iş değil, bir süreç olduğunu, güvenlik işinin çevik (agile) bir sprintte nereye ait olduğunu ve shift-left'in güvenliği nasıl bir kolaylaştırıcıya dönüştürdüğünü inceliyoruz. AI'ın geliştirme sürecinin her aşamasında nasıl kullanıldığına ve bunun güvenlik için ne anlama geldiğine bakıyoruz. En sonda inceleme modelini ve sınav vakasını (examinationscaset) gözden geçiriyoruz.
Kayıt ve sunum, oturumdan sonra Kayıtlar (Inspelningar) bölümüne eklenir.
2. Oturum 2 – Bağlam ve tehdit resmi
Perşembe 17 Aralık, 13.00–15.00
Bir sistemi işletmesi üzerinden anlamayı öğreniyoruz: Veri akışları, varlıklar (korunacak şeyler) ve kimin saldırabileceği. Sonra SecureHub'ı STRIDE ile tehdit modelliyoruz.
Kayıt ve sunum, oturumdan sonra Kayıtlar (Inspelningar) bölümüne eklenir.
İnceleme modeli
Bütün kurs ve sınav aynı beş adımı izler:
Bağlam: Sistem ne yapıyor, kim için, ve işletme için en önemli şey ne?
Tehdit resmi: Neyin korunması gerekiyor ve kim saldırabilir?
İncele: Kodda ve yapılandırmada açıklar ve iyileştirme alanları nerede?
Önceliklendir: Her bulgu, tam da bu işletme için ne kadar olası ve ne kadar ciddi?
İlet: Bulguları ekibin harekete geçebileceği şekilde nasıl anlatırsın?
Bu hafta 1. ve 2. adımları işliyoruz.
Okuma
OWASP Developer Guide: Secure Development and Integration
Güvenlik işinin gereksinimlerden ve tasarımdan uygulamaya, teste ve işletmeye kadar geliştirme sürecine nasıl entegre edildiği. 1. oturumdan önce veya sonra oku.
Bağlantı: https://devguide.owasp.org/en/02-foundations/02-secure-development/
OWASP Threat Modeling Cheat Sheet
Veri akışları, güven sınırları ve STRIDE ile tehdit modellemesine pratik bir bakış. 2. oturumdan önce veya sonra oku.
Bağlantı: https://cheatsheetseries.owasp.org/cheatsheets/Threat_Modeling_Cheat_Sheet.html`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=a7d9c326-6437-42ae-a003-d7fb3b8239b4`},{tip:`metin`,baslik:`Disco · Uppgifter / Görevler`,sv:`Uppgifter (TO DO)
Veckans uppgifter
✅ 1. Övning under session 2: Hotmodellera SecureHub

Under session 2 hotmodellerar vi SecureHub, som du känner till från Säker kodning. Du ritar ett enkelt dataflöde och går igenom det med STRIDE: Var kan någon utge sig för att vara någon annan, ändra data, förneka vad de gjort, komma åt information, slå ut tjänsten eller få högre behörighet?

Instruktionerna får du under sessionen.

✅ 2. Examinationscaset: Kom igång

Examinationen är ett praktiskt case som du arbetar med under hela kursen. Läs mer på sidan Examination: Granskningsrapporten i den här veckan.

Gör detta den här veckan eller under jullovet:

Öppna ditt examinationsrepo på GitHub och klona det.
Följ README.md för att starta systemet lokalt.
Läs case/UPPDRAG.md, case/VERKSAMHET.md och case/HOTBILD.md.
Gör steg 1 och 2 i granskningsmodellen för caset: Skriv ner med egna ord vad systemet gör, vilka som använder det, vad som behöver skyddas och vilka hot som är mest realistiska. Rita gärna ett enkelt dataflöde.

Anteckningarna från steg 4 använder du senare i avsnitt 3 i din rapport.

Inlämning? Du lämnar inte in något den här veckan. Allt samlas i RAPPORT.md i ditt repo, som ska vara klar söndag 24 januari.
Missade du sessionen? Titta på inspelningen under Inspelningar och gör övningen på egen hand.`,tr:`Görevler (TO DO)
Haftanın görevleri
✅ 1. Oturum 2'de alıştırma: SecureHub'ı tehdit modelle
Oturum 2'de, Güvenli kodlamadan tanıdığın SecureHub'ı tehdit modelliyoruz. Basit bir veri akışı çizersin ve STRIDE ile üzerinden geçersin: Kim başkası gibi davranabilir, veriyi değiştirebilir, yaptığını inkâr edebilir, bilgiye ulaşabilir, hizmeti devre dışı bırakabilir veya daha yüksek yetki alabilir?
Yönergeleri oturum sırasında alırsın.
✅ 2. Sınav vakası: Başla
Sınav, kurs boyunca üzerinde çalıştığın pratik bir vakadır. Daha fazlası için bu haftaki Examination: Granskningsrapporten sayfasına bak.
Bunu bu hafta veya Noel tatilinde yap:
GitHub'daki sınav reposunu aç ve klonla.
Sistemi yerelde başlatmak için README.md'yi izle.
case/UPPDRAG.md, case/VERKSAMHET.md ve case/HOTBILD.md dosyalarını oku.
Vaka için inceleme modelinin 1. ve 2. adımlarını yap: Sistemin ne yaptığını, kimlerin kullandığını, neyin korunması gerektiğini ve en gerçekçi tehditlerin hangileri olduğunu kendi cümlelerinle yaz. İstersen basit bir veri akışı çiz.
4. adımdaki notları daha sonra raporunun 3. bölümünde kullanırsın.
Teslim? Bu hafta bir şey teslim etmiyorsun. Her şey repondaki RAPPORT.md dosyasında toplanır; dosya 24 Ocak pazar günü hazır olmalı.
Oturumu kaçırdın mı? Kayıtlar (Inspelningar) bölümünden kaydı izle ve alıştırmayı kendi başına yap.`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=c0b6afbe-bc0c-4cab-b329-e32e87e7523a`},{tip:`metin`,baslik:`⚠️ Kontrol / Kolla`,tr:`Bu sayfanın sonu Disco'dan çekilirken kesilmiş olabilir. Kalanını Disco'da kontrol et (aşağıdaki Disco bağlantısına bak).`},{tip:`metin`,baslik:`Disco · Examination: Granskningsrapporten / Sınav: İnceleme raporu`,sv:`Examination: Granskningsrapporten
Vad ska du göra?

Du får ett befintligt system, Strandbacka Bokning, som används av en liten fysioterapiklinik. Du får också en beskrivning av verksamheten och dess hotbild.

Din uppgift är att genomföra en säker kodgranskning och en grundläggande riskbedömning av systemet. Resultatet skriver du i en granskningsrapport riktad till klinikens utvecklingsteam. Du ska inte åtgärda koden. Ditt uppdrag är att granska, bedöma och ge råd så att teamet kan åtgärda.

Fullständiga instruktioner finns i case/UPPDRAG.md i ditt repo.

Så arbetar du med caset

Du arbetar med caset löpande under kursen. Varje vecka lär du dig ett nytt steg i granskningsmodellen, och sedan tillämpar du det på caset:

Vecka 13: Kontext och hotbild
Vecka 14: Granska
Vecka 15: Prioritera
Vecka 16: Kommunicera, och rapporten i sin helhet

Under session 8 granskar ni varandras utkast, så ta med ett utkast dit.

AI och andra verktyg

Du får använda AI och andra verktyg, precis som i kursen och i branschen. Allt du lämnar in ska vara ditt eget arbete och något du kan förklara. Du ska själv ha kontrollerat varje fynd, och beskriva i rapporten vilka verktyg du har använt och till vad.

Betygskriterier

För G ska rapporten:

Identifiera de allvarligaste sårbarheterna i systemet, det vill säga de som kan ge obehöriga tillgång till patientuppgifter, och ge dem hög prioritet.
För varje fynd redovisa var problemet finns, sannolikhet, konsekvens, prioritet, föreslagen åtgärd och hur åtgärden kan verifieras.
Motivera prioriteringarna utifrån verksamheten och hotbilden, inte bara utifrån hur tekniskt allvarligt felet är.
Inleda med en sammanfattning som anger i vilken ordning teamet bör åtgärda fynden.
Föreslå minst två förbättringar av teamets utvecklingsprocess.
Följa rapportmallen och vara skriven så att en utvecklare kan förstå fynden.

För VG ska rapporten dessutom:

Identifiera nästan alla betydande sårbarheter i systemet, inte bara de allvarligaste.
Visa att verksamhetens krav har lästs och tillämpats, genom att identifiera minst en brist som bara framstår som allvarlig utifrån verksamhetens krav och hotbild.
Uttryckligen bedöma minst en sak som låg risk, till exempel något som ser allvarligt ut eller som ett verktyg varnar för, och motivera varför den inte är allvarlig för just den här verksamheten.
Ge en prioriterad åtgärdsplan som är rimlig för teamets begränsade tid.
Koppla förbättringarna av utvecklingsprocessen till specifika fynd.
Beskriva åtgärder och verifieringar så konkret att teamet kan agera direkt, utan att behöva fråga granskaren.

Skillnaden mellan G och VG ligger inte i hur mycket du skriver, utan i hur heltäckande granskningen är, hur väl du väger prioriteringarna mot verksamheten och hur användbar rapporten är för teamet.

Deadline: Söndag 24 januari kl. 23.59. Skriv din rapport i RAPPORT.md i ditt repo och pusha senast då.`,tr:`Sınav: Granskningsrapporten (İnceleme raporu)
Ne yapacaksın?
Küçük bir fizyoterapi kliniği tarafından kullanılan mevcut bir sistem veriliyor: Strandbacka Bokning. Ayrıca işletmenin ve tehdit resminin bir tanımını da alıyorsun.
Görevin, sistem üzerinde güvenli bir kod incelemesi ve temel bir risk değerlendirmesi yapmak. Sonucu, kliniğin geliştirme ekibine yönelik bir inceleme raporuna yazarsın. Kodu düzeltmeyeceksin. Görevin incelemek, değerlendirmek ve ekibin düzeltebilmesi için tavsiye vermek.
Tam yönergeler reponun içindeki case/UPPDRAG.md dosyasında.
Vakayla nasıl çalışırsın
Vakayla kurs boyunca düzenli olarak çalışırsın. Her hafta inceleme modelinde yeni bir adım öğrenirsin, sonra onu vakaya uygularsın:
Hafta 13: Bağlam ve tehdit resmi
Hafta 14: İncele
Hafta 15: Önceliklendir
Hafta 16: İlet ve raporun tamamı
8. oturumda birbirinizin taslaklarını inceliyorsunuz, o yüzden oraya bir taslak getir.
AI ve diğer araçlar
Kursta ve sektörde olduğu gibi AI ve diğer araçları kullanabilirsin. Teslim ettiğin her şey kendi çalışman olmalı ve açıklayabileceğin bir şey olmalı. Her bulguyu kendin kontrol etmiş olmalısın ve raporda hangi araçları ve ne için kullandığını anlatmalısın.
Not ölçütleri
G için rapor şunları yapmalı:
En ciddi açıkları, yani yetkisiz kişilere hasta bilgilerine erişim verebilecek olanları belirlemeli ve onlara yüksek öncelik vermeli.
Her bulgu için sorunun nerede olduğunu, olasılığını, sonucunu (etkisini), önceliğini, önerilen çözümü ve çözümün nasıl doğrulanabileceğini belirtmeli.
Öncelikleri sadece hatanın teknik olarak ne kadar ciddi olduğuna göre değil, işletmeye ve tehdit resmine göre gerekçelendirmeli.
Ekibin bulguları hangi sırayla düzeltmesi gerektiğini belirten bir özetle başlamalı.
Ekibin geliştirme sürecinde en az iki iyileştirme önermeli.
Rapor şablonunu izlemeli ve bir geliştiricinin bulguları anlayabileceği şekilde yazılmış olmalı.
VG için rapor ayrıca şunları yapmalı:
Sadece en ciddi olanları değil, sistemdeki önemli açıkların neredeyse hepsini belirlemeli.
İşletmenin gereksinimlerinin okunduğunu ve uygulandığını göstermeli: Sadece işletmenin gereksinimleri ve tehdit resmi açısından ciddi görünen en az bir eksiği belirlemeli.
Düşük risk olarak açıkça değerlendirilen en az bir şey olmalı; örneğin ciddi görünen ya da bir aracın uyardığı bir şey. Bunun tam da bu işletme için neden ciddi olmadığını gerekçelendirmeli.
Ekibin sınırlı zamanı için makul, öncelikli bir eylem planı sunmalı.
Süreç iyileştirmelerini belirli bulgulara bağlamalı.
Çözümleri ve doğrulamaları, ekibin inceleyene soru sormadan hemen harekete geçebileceği kadar somut anlatmalı.
G ile VG arasındaki fark ne kadar yazdığında değil, incelemenin ne kadar kapsamlı olduğunda, öncelikleri işletmeye karşı ne kadar iyi tarttığında ve raporun ekip için ne kadar kullanışlı olduğunda yatıyor.
Son teslim tarihi: 24 Ocak pazar, 23.59. Raporunu reponun içindeki RAPPORT.md dosyasına yaz ve en geç o zamana kadar pushla.`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=5d0a015a-9fb1-4668-876f-9e5ce369cb4e`},{tip:`metin`,baslik:`⚠️ Kontrol / Kolla`,tr:`Bu sayfanın sonu Disco'dan çekilirken kesilmiş olabilir. Kalanını Disco'da kontrol et (aşağıdaki Disco bağlantısına bak).`},{tip:`metin`,baslik:`Disco · Deep-dive / Derinleşme`,sv:`Deep-dive
Vill du fördjupa dig? Här är mer att läsa om veckans ämnen:

Threat Modeling Manifesto
Varför hotmodellering bör vara en del av teamets löpande arbete och inte en separat engångsinsats.
Länk: https://www.threatmodelingmanifesto.org/

OWASP SAMM: The Model
En modell för att bedöma och förbättra hur en organisation arbetar med säkerhet, bland annat inom design, implementation och testning.
Länk: https://owaspsamm.org/model/

OWASP DevSecOps Guideline: IDE and AI-Assisted Development
Säkerhetsrisker när AI används i utvecklingsarbetet, till exempel osäker kod, påhittade beroenden, läckage av känslig information och prompt injection.
Länk: https://owasp.github.io/DevSecOpsGuideline/2-Process/2-2-Develop/2-2-2-IDE-and-AI-assisted-development/`,tr:`Derinleşme (Deep-dive)
Daha derine inmek ister misin? Haftanın konuları hakkında okuyabileceklerin:
Threat Modeling Manifesto
Tehdit modellemesinin neden tek seferlik ayrı bir iş değil, ekibin sürekli çalışmasının bir parçası olması gerektiği.
Bağlantı: https://www.threatmodelingmanifesto.org/
OWASP SAMM: The Model
Bir kuruluşun güvenlikle nasıl çalıştığını değerlendirmek ve geliştirmek için bir model; tasarım, uygulama ve test gibi alanları kapsar.
Bağlantı: https://owaspsamm.org/model/
OWASP DevSecOps Guideline: IDE and AI-Assisted Development
Geliştirme işinde AI kullanıldığında ortaya çıkan güvenlik riskleri; örneğin güvensiz kod, uydurulmuş bağımlılıklar, hassas bilgi sızıntısı ve prompt injection.
Bağlantı: https://owasp.github.io/DevSecOpsGuideline/2-Process/2-2-Develop/2-2-2-IDE-and-AI-assisted-development/`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=8d1e1f28-1697-447b-ab3b-4fa2c8d12cb7`}],kaynaklar:[{tur:`disco`,yol:`/workspace/disco/cyber-v13-introduktion-och-laromal.md`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=468b23e1-8581-4715-85b4-6378b6d42159`,tarih:`2026-12-10`},{tur:`disco`,yol:`/workspace/disco/cyber-v13-kursmaterial.md`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=a7d9c326-6437-42ae-a003-d7fb3b8239b4`,tarih:`2026-12-10`},{tur:`disco`,yol:`/workspace/disco/cyber-v13-uppgifter.md`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=c0b6afbe-bc0c-4cab-b329-e32e87e7523a`,tarih:`2026-12-10`},{tur:`disco`,yol:`/workspace/disco/cyber-v13-examination-granskningsrapporten.md`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=5d0a015a-9fb1-4668-876f-9e5ce369cb4e`,tarih:`2026-12-10`},{tur:`disco`,yol:`/workspace/disco/cyber-v13-deep-dive.md`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=8d1e1f28-1697-447b-ab3b-4fa2c8d12cb7`,tarih:`2026-12-10`}],eksik:!0,eksikNot:`Uppgifter ve Examination sayfalarının sonu kesik olabilir. Kalanını Disco'da kontrol et.`,dropStub:!0},"cyber-v14":{icerik:[{tip:`metin`,baslik:`📅 Önemli tarihler / Viktiga datum (panel özeti)`,sv:`Session 3: tisdag 5 januari kl. 13.00–15.00
Session 4: torsdag 7 januari kl. 13.00–15.00
Granskningsrapporten (RAPPORT.md): söndag 24 januari kl. 23.59`,tr:`Oturum 3: Salı 5 Ocak, 13.00–15.00
Oturum 4: Perşembe 7 Ocak, 13.00–15.00
İnceleme raporu (RAPPORT.md): Pazar 24 Ocak, 23.59`},{tip:`metin`,baslik:`Disco · Introduktion och läromål / Giriş ve öğrenme hedefleri`,sv:`Vecka 14 - Säkra utvecklingsprocesser: Säker kodgranskning och automatisering (Released on December 10, 2026)
Introduktion och läromål

Välkommen tillbaka!

Nu när du förstår systemet och dess hotbild är det dags för steg 3 i granskningsmodellen: Att granska. Den här veckan lär du dig granska kod som du inte själv har skrivit, med hjälp av en checklista. Vi tittar också på vad verktyg kan göra åt dig: Statisk kodanalys, beroendeskanning, secret scanning och AI-assisterad granskning. Verktygen hittar mycket, men missar också mycket, och allt de hittar måste bedömas av en människa.

Slutligen ser vi hur kontrollerna byggs in i teamets flöde med CI och branch protection, så att kod inte kan nå huvudgrenen utan granskning och godkända tester.

Veckans sessioner
Session 3, tisdag 5 januari: Säker kodgranskning
Session 4, torsdag 7 januari: Lab: Granska och automatisera
Läromål för veckan

✓ Förklara principerna för säker kodgranskning och vad man letar efter.

✓ Använda en checklista för att granska kod som du inte själv har skrivit, inklusive AI-genererad kod.

✓ Använda verktyg som beroendeskanning och förklara vad verktygen hittar och missar.

✓ Förklara varför verktygens och AI:ns fynd alltid måste bedömas av en människa.

✓ Beskriva hur CI och branch protection bygger in säkerhetskontroller i utvecklingsflödet.`,tr:`Hafta 14 - Güvenli geliştirme süreçleri: Güvenli kod incelemesi ve otomasyon (Yayın: 10 Aralık 2026)
Giriş ve öğrenme hedefleri
Tekrar hoş geldin!
Artık sistemi ve tehdit resmini anladığına göre, inceleme modelinin 3. adımının zamanı geldi: İncelemek. Bu hafta, kendi yazmadığın kodu bir kontrol listesi (checklist) yardımıyla incelemeyi öğreniyorsun. Araçların senin için neler yapabildiğine de bakıyoruz: Statik kod analizi, bağımlılık taraması, secret scanning (sır taraması) ve AI destekli inceleme. Araçlar çok şey bulur ama çok şeyi de kaçırır; bulduklarının hepsini bir insanın değerlendirmesi gerekir.
Son olarak, kontrollerin ekibin akışına CI ve branch protection (dal koruması) ile nasıl yerleştirildiğini görüyoruz; böylece kod, inceleme ve onaylanmış testler olmadan ana dala ulaşamaz.
Haftanın oturumları
Oturum 3, salı 5 Ocak: Güvenli kod incelemesi
Oturum 4, perşembe 7 Ocak: Lab: İncele ve otomatikleştir
Haftanın öğrenme hedefleri
✓ Güvenli kod incelemesinin ilkelerini ve neyin arandığını açıkla.
✓ AI'ın ürettiği kod dahil, kendi yazmadığın kodu incelemek için bir kontrol listesi kullan.
✓ Bağımlılık taraması gibi araçları kullan ve araçların neyi bulup neyi kaçırdığını açıkla.
✓ Araçların ve AI'ın bulgularının neden her zaman bir insan tarafından değerlendirilmesi gerektiğini açıkla.
✓ CI ve branch protection'ın güvenlik kontrollerini geliştirme akışına nasıl yerleştirdiğini anlat.`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=e119b82c-7abb-4b3b-95f4-2528fe416ff0`},{tip:`metin`,baslik:`Disco · Kursmaterial / Kurs materyali`,sv:`Kursmaterial
📚 Kursmaterial
1. Session 3 – Säker kodgranskning

Tisdag 5 januari kl. 13.00–15.00

Vi går igenom principerna för säker kodgranskning: Vad man letar efter, hur man använder en checklista och hur man granskar kod man inte själv har skrivit, inklusive AI-genererad kod.

Inspelningen och presentationen läggs upp under Inspelningar efter sessionen.

2. Session 4 – Lab: Granska och automatisera

Torsdag 7 januari kl. 13.00–15.00

Vi granskar delar av SecureHub med checklista och jämför med vad verktyg som beroendeskanning, secret scanning och AI-assisterad granskning hittar. Vi tittar också på hur CI och branch protection bygger in kontrollerna i teamets flöde.

Inspelningen och presentationen läggs upp under Inspelningar efter sessionen.

Läsning

OWASP DevSecOps Guideline: Secure Code Review
Hur säker kodgranskning görs med checklistor, verktyg och manuell granskning, även när koden är AI-genererad.
Länk: https://owasp.github.io/DevSecOpsGuideline/2-Process/2-2-Develop/2-2-3-Secure-Code-Review/

OWASP Application Security Verification Standard (ASVS)
En standard med konkreta säkerhetskrav för webbapplikationer. Använd relevanta delar som checklista vid granskning. Du behöver inte läsa den i sin helhet.
Länk: https://asvs.owasp.org/downloads/`,tr:`Kurs materyali
📚 Kurs materyali
1. Oturum 3 – Güvenli kod incelemesi
Salı 5 Ocak, 13.00–15.00
Güvenli kod incelemesinin ilkelerini inceliyoruz: Neyin arandığı, kontrol listesinin nasıl kullanıldığı ve AI'ın ürettiği kod dahil, kendi yazmadığın kodun nasıl inceleneceği.
Kayıt ve sunum, oturumdan sonra Kayıtlar (Inspelningar) bölümüne eklenir.
2. Oturum 4 – Lab: İncele ve otomatikleştir
Perşembe 7 Ocak, 13.00–15.00
SecureHub'ın bazı bölümlerini kontrol listesiyle inceliyoruz ve bunu bağımlılık taraması, secret scanning ve AI destekli inceleme gibi araçların bulduklarıyla karşılaştırıyoruz. CI ve branch protection'ın kontrolleri ekibin akışına nasıl yerleştirdiğine de bakıyoruz.
Kayıt ve sunum, oturumdan sonra Kayıtlar (Inspelningar) bölümüne eklenir.
Okuma
OWASP DevSecOps Guideline: Secure Code Review
Güvenli kod incelemesinin kontrol listeleri, araçlar ve manuel incelemeyle nasıl yapıldığı; kod AI tarafından üretilmiş olsa bile.
Bağlantı: https://owasp.github.io/DevSecOpsGuideline/2-Process/2-2-Develop/2-2-3-Secure-Code-Review/
OWASP Application Security Verification Standard (ASVS)
Web uygulamaları için somut güvenlik gereksinimleri içeren bir standart. İlgili bölümlerini inceleme sırasında kontrol listesi olarak kullan. Tamamını okuman gerekmiyor.
Bağlantı: https://asvs.owasp.org/downloads/`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=4e89f64d-189f-48f6-9da1-c3926ad500e5`},{tip:`metin`,baslik:`Disco · Uppgifter / Görevler`,sv:`Uppgifter (TO DO)
Veckans uppgifter
✅ 1. Lab under session 4: Granska SecureHub

Under session 4 granskar du delar av SecureHub med en checklista, och jämför sedan med vad verktyg hittar. Instruktionerna får du under sessionen.

✅ 2. Examinationscaset: Granska

Gör steg 3 i granskningsmodellen på caset:

Gå igenom koden och konfigurationen med checklistan från session 3.
Kör npm audit och fundera på vad resultatet betyder för just det här systemet.
Testa systemet lokalt för att bekräfta det du hittar i koden.
Skriv ner varje fynd i RAPPORT.md under avsnitt 4. Just nu räcker det med var problemet finns och en kort beskrivning. Bedömningen gör du nästa vecka.

Inlämning? Du lämnar inte in något den här veckan. Fortsätt fylla på RAPPORT.md i ditt repo.
Missade du sessionen? Titta på inspelningen under Inspelningar och gör labben på egen hand.`,tr:`Görevler (TO DO)
Haftanın görevleri
✅ 1. Oturum 4'te lab: SecureHub'ı incele
Oturum 4'te SecureHub'ın bazı bölümlerini bir kontrol listesiyle incelersin, sonra araçların bulduklarıyla karşılaştırırsın. Yönergeleri oturum sırasında alırsın.
✅ 2. Sınav vakası: İncele
Vakada inceleme modelinin 3. adımını yap:
Kodu ve yapılandırmayı 3. oturumdaki kontrol listesiyle gözden geçir.
npm audit çalıştır ve sonucun tam da bu sistem için ne anlama geldiğini düşün.
Koddaki bulduklarını doğrulamak için sistemi yerelde test et.
Her bulguyu RAPPORT.md içinde 4. bölümün altına yaz. Şimdilik sorunun nerede olduğu ve kısa bir açıklama yeterli. Değerlendirmeyi gelecek hafta yaparsın.
Teslim? Bu hafta bir şey teslim etmiyorsun. Repondaki RAPPORT.md dosyasını doldurmaya devam et.
Oturumu kaçırdın mı? Kayıtlar (Inspelningar) bölümünden kaydı izle ve labı kendi başına yap.`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=bad0228c-9fad-41a5-8fbe-1e42606591a3`},{tip:`metin`,baslik:`⚠️ Kontrol / Kolla`,tr:`Bu sayfanın sonu Disco'dan çekilirken kesilmiş olabilir. Kalanını Disco'da kontrol et (aşağıdaki Disco bağlantısına bak).`},{tip:`metin`,baslik:`Disco · Deep-dive / Derinleşme`,sv:`Deep-dive
Vill du fördjupa dig? Här är mer att läsa om veckans ämnen:

GitHub: Security features
En översikt över GitHubs säkerhetsverktyg, bland annat beroendeskanning, code scanning och secret scanning.
Länk: https://docs.github.com/en/code-security/getting-started/github-security-features

npm: Auditing package dependencies for security vulnerabilities
Hur du kör npm audit, tolkar resultatet och avgör vilka sårbarheter som behöver åtgärdas.
Länk: https://docs.npmjs.com/auditing-package-dependencies-for-security-vulnerabilities/

GitHub: About protected branches
Hur branch protection används för att kräva granskning och godkända kontroller innan kod får slås ihop.
Länk: https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches`,tr:`Derinleşme (Deep-dive)
Daha derine inmek ister misin? Haftanın konuları hakkında okuyabileceklerin:
GitHub: Security features
GitHub'ın güvenlik araçlarına genel bakış; bağımlılık taraması, code scanning ve secret scanning dahil.
Bağlantı: https://docs.github.com/en/code-security/getting-started/github-security-features
npm: Auditing package dependencies for security vulnerabilities
npm audit'in nasıl çalıştırıldığı, sonucun nasıl yorumlandığı ve hangi açıkların giderilmesi gerektiğine nasıl karar verildiği.
Bağlantı: https://docs.npmjs.com/auditing-package-dependencies-for-security-vulnerabilities/
GitHub: About protected branches
Kod birleştirilmeden önce inceleme ve onaylanmış kontrollerin gerekmesi için branch protection'ın nasıl kullanıldığı.
Bağlantı: https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=207c0f0e-289f-477b-bb57-f3393e3f61ba`}],kaynaklar:[{tur:`disco`,yol:`/workspace/disco/cyber-v14-introduktion-och-laromal.md`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=e119b82c-7abb-4b3b-95f4-2528fe416ff0`,tarih:`2026-12-10`},{tur:`disco`,yol:`/workspace/disco/cyber-v14-kursmaterial.md`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=4e89f64d-189f-48f6-9da1-c3926ad500e5`,tarih:`2026-12-10`},{tur:`disco`,yol:`/workspace/disco/cyber-v14-uppgifter.md`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=bad0228c-9fad-41a5-8fbe-1e42606591a3`,tarih:`2026-12-10`},{tur:`disco`,yol:`/workspace/disco/cyber-v14-deep-dive.md`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=207c0f0e-289f-477b-bb57-f3393e3f61ba`,tarih:`2026-12-10`}],eksik:!0,eksikNot:`Uppgifter sayfasının sonu kesik olabilir. Kalanını Disco'da kontrol et.`,dropStub:!0},"cyber-v15":{icerik:[{tip:`metin`,baslik:`📅 Önemli tarihler / Viktiga datum (panel özeti)`,sv:`Session 5 – Riskbedömning: tisdag 12 januari kl. 13.00–15.00
Session 6 – Lab: Prioritera och verifiera: torsdag 14 januari kl. 13.00–15.00
Inlämning den här veckan: ingen. Fortsätt fylla på RAPPORT.md.
Granskningsrapporten (RAPPORT.md): söndag 24 januari kl. 23.59`,tr:`Oturum 5 – Risk değerlendirmesi: Salı 12 Ocak, 13.00–15.00
Oturum 6 – Lab: Önceliklendir ve doğrula: Perşembe 14 Ocak, 13.00–15.00
Bu hafta teslim: yok. RAPPORT.md dosyasını doldurmaya devam et.
İnceleme raporu (RAPPORT.md): Pazar 24 Ocak, 23.59`},{tip:`metin`,baslik:`Disco · Introduktion och läromål / Giriş ve öğrenme hedefleri`,sv:`Introduktion och läromål

Från fynd till prioritering

Att hitta sårbarheter är bara halva jobbet. Ett team har aldrig tid att åtgärda allt på en gång, så det behöver veta vad som är viktigast. Den här veckan tränar du steg 4 i granskningsmodellen: Att prioritera.

Du lär dig bedöma risk utifrån sannolikhet och konsekvens, och ser varför samma sårbarhet kan vara kritisk i ett system och nästan ofarlig i ett annat. Det avgörande är verksamheten och hotbilden, inte bara hur tekniskt allvarligt felet ser ut.

Veckans sessioner
Session 5, tisdag 12 januari: Riskbedömning
Session 6, torsdag 14 januari: Lab: Prioritera och verifiera
Läromål för veckan

✓ Bedöma risk utifrån sannolikhet och konsekvens, och använda en riskmatris.
✓ Förklara varför samma sårbarhet kan få olika prioritet beroende på verksamhet och hotbild.
✓ Prioritera fynd utifrån en given hotbild och motivera prioriteringen.
✓ Föreslå åtgärder och beskriva hur de kan verifieras, till exempel med tester.`,tr:`Giriş ve öğrenme hedefleri
Bulgudan önceliklendirmeye
Açıkları bulmak işin sadece yarısı. Bir ekibin her şeyi aynı anda düzeltmeye asla zamanı olmaz, bu yüzden neyin en önemli olduğunu bilmesi gerekir. Bu hafta inceleme modelinin 4. adımını çalışıyorsun: Önceliklendirmek.
Riski olasılık ve sonuca (etkiye) göre değerlendirmeyi öğreniyorsun ve aynı açığın bir sistemde kritik, başka bir sistemde neredeyse zararsız olabileceğini görüyorsun. Belirleyici olan, hatanın teknik olarak ne kadar ciddi göründüğü değil, işletme ve tehdit resmidir.
Haftanın oturumları
Oturum 5, salı 12 Ocak: Risk değerlendirmesi
Oturum 6, perşembe 14 Ocak: Lab: Önceliklendir ve doğrula
Haftanın öğrenme hedefleri
✓ Riski olasılık ve sonuca (etkiye) göre değerlendir ve bir risk matrisi kullan.
✓ Aynı açığın işletmeye ve tehdit resmine göre neden farklı öncelik alabileceğini açıkla.
✓ Bulguları verilen bir tehdit resmine göre önceliklendir ve önceliklendirmeyi gerekçelendir.
✓ Çözümler öner ve bunların nasıl doğrulanabileceğini anlat, örneğin testlerle.`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?drawerTab=module&u=c7ad61d1-911b-498e-89d9-dc614106cf88`},{tip:`metin`,baslik:`Disco · Kursmaterial / Kurs materyali`,sv:`Kursmaterial

📚 Kursmaterial
1. Session 5 – Riskbedömning

Tisdag 12 januari kl. 13.00–15.00

Vi lär oss bedöma risk utifrån sannolikhet och konsekvens, använder en riskmatris och ser varför samma sårbarhet kan få olika prioritet beroende på hotbilden.

Inspelningen och presentationen läggs upp under Inspelningar efter sessionen.

2. Session 6 – Lab: Prioritera och verifiera

Torsdag 14 januari kl. 13.00–15.00

Vi riskbedömer och prioriterar fynden från session 4 utifrån en given hotbild, föreslår åtgärder och beskriver hur de kan verifieras.

Inspelningen och presentationen läggs upp under Inspelningar efter sessionen.

Läsning

NCSC: A basic risk assessment and management method (https://www.ncsc.gov.uk/collection/risk-management/a-basic-risk-assessment-and-management-method)
En praktisk metod för riskbedömning utifrån hotbild, sannolikhet och konsekvens, och hur en riskmatris kan användas för att prioritera utifrån verksamhetens behov.`,tr:`Kurs materyali
📚 Kurs materyali
1. Oturum 5 – Risk değerlendirmesi
Salı 12 Ocak, 13.00–15.00
Riski olasılık ve sonuca (etkiye) göre değerlendirmeyi öğreniyor, bir risk matrisi kullanıyor ve aynı açığın tehdit resmine göre neden farklı öncelik alabileceğini görüyoruz.
Kayıt ve sunum, oturumdan sonra Kayıtlar (Inspelningar) bölümüne eklenir.
2. Oturum 6 – Lab: Önceliklendir ve doğrula
Perşembe 14 Ocak, 13.00–15.00
4. oturumdaki bulguları verilen bir tehdit resmine göre risk değerlendirip önceliklendiriyor, çözümler öneriyor ve bunların nasıl doğrulanabileceğini anlatıyoruz.
Kayıt ve sunum, oturumdan sonra Kayıtlar (Inspelningar) bölümüne eklenir.
Okuma
NCSC: A basic risk assessment and management method (https://www.ncsc.gov.uk/collection/risk-management/a-basic-risk-assessment-and-management-method)
Tehdit resmi, olasılık ve sonuca (etkiye) dayalı pratik bir risk değerlendirme yöntemi; bir risk matrisinin işletmenin ihtiyaçlarına göre önceliklendirmek için nasıl kullanılabileceği.`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?drawerTab=module&u=c581d8b9-2f75-481d-a392-5601476fd863`},{tip:`metin`,baslik:`Disco · Uppgifter / Görevler`,sv:`Uppgifter

Veckans uppgifter
✅ 1. Lab under session 6: Prioritera SecureHub

Under session 6 riskbedömer och prioriterar du fynden från labben i session 4 utifrån en given hotbild. Du föreslår också åtgärder och beskriver hur de kan verifieras. Instruktionerna får du under sessionen.

✅ 2. Examinationscaset: Prioritera

Gör steg 4 i granskningsmodellen på caset:

För varje fynd i avsnitt 4 i RAPPORT.md: Fyll i sannolikhet, konsekvens och prioritet, med motivering utifrån verksamheten och hotbilden.
Fyll i föreslagen åtgärd och hur åtgärden kan verifieras.
Ordna fynden efter prioritet, viktigast först.
Fyll i riskregistret i avsnitt 5.
Om något ser allvarligt ut men är låg risk för just den här kliniken: Skriv det i avsnitt 7 och förklara varför.

Inlämning? Du lämnar inte in något den här veckan. Fortsätt fylla på RAPPORT.md i ditt repo.
Missade du sessionen? Titta på inspelningen under Inspelningar och gör labben på egen hand.`,tr:`Görevler
Haftanın görevleri
✅ 1. Oturum 6'da lab: SecureHub'ı önceliklendir
Oturum 6'da, 4. oturumdaki labdan gelen bulguları verilen bir tehdit resmine göre risk değerlendirip önceliklendirirsin. Ayrıca çözümler önerir ve bunların nasıl doğrulanabileceğini anlatırsın. Yönergeleri oturum sırasında alırsın.
✅ 2. Sınav vakası: Önceliklendir
Vakada inceleme modelinin 4. adımını yap:
RAPPORT.md'nin 4. bölümündeki her bulgu için: Olasılık, sonuç (etki) ve önceliği doldur; gerekçeyi işletmeye ve tehdit resmine dayandır.
Önerilen çözümü ve çözümün nasıl doğrulanabileceğini doldur.
Bulguları önceliğe göre sırala, en önemlisi en başta.
5. bölümdeki risk kaydını (risk registret) doldur.
Bir şey ciddi görünüyor ama tam da bu klinik için düşük riskse: Bunu 7. bölüme yaz ve nedenini açıkla.
Teslim? Bu hafta bir şey teslim etmiyorsun. Repondaki RAPPORT.md dosyasını doldurmaya devam et.
Oturumu kaçırdın mı? Kayıtlar (Inspelningar) bölümünden kaydı izle ve labı kendi başına yap.`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?drawerTab=module&u=3b65737b-712d-4a55-b02a-9077fc996caf`},{tip:`metin`,baslik:`Disco · Deep-dive / Derinleşme`,sv:`Deep-dive

Vill du fördjupa dig? Här är mer att läsa om veckans ämnen:

FIRST: CVSS v4.0 Frequently Asked Questions (https://www.first.org/cvss/v4.0/faq)
Hur sårbarheters tekniska allvarlighetsgrad bedöms med CVSS, och varför poängen inte ensam avgör vad som ska åtgärdas först.

IMY: Hantering av personuppgiftsincidenter (https://www.imy.se/verksamhet/dataskydd/det-har-galler-enligt-gdpr/personuppgiftsincidenter/hantering-av-personuppgiftsincidenter/)
Hur risker för enskilda personer bedöms vid en personuppgiftsincident. Läs särskilt avsnittet om att göra en riskbedömning.

IMY: Känsliga personuppgifter (https://www.imy.se/verksamhet/dataskydd/det-har-galler-enligt-gdpr/introduktion-till-gdpr/personuppgifter/kansliga-personuppgifter/)
Vilka personuppgifter som räknas som känsliga enligt GDPR, bland annat hälsouppgifter, och varför de behöver ett starkare skydd.`,tr:`Derinleşme (Deep-dive)
Daha derine inmek ister misin? Haftanın konuları hakkında okuyabileceklerin:
FIRST: CVSS v4.0 Frequently Asked Questions (https://www.first.org/cvss/v4.0/faq)
Açıkların teknik ciddiyetinin CVSS ile nasıl değerlendirildiği ve puanın, önce neyin düzeltilmesi gerektiğini tek başına neden belirlemediği.
IMY: Hantering av personuppgiftsincidenter (https://www.imy.se/verksamhet/dataskydd/det-har-galler-enligt-gdpr/personuppgiftsincidenter/hantering-av-personuppgiftsincidenter/)
Bir kişisel veri ihlalinde bireyler için risklerin nasıl değerlendirildiği. Özellikle risk değerlendirmesi yapma bölümünü oku.
IMY: Känsliga personuppgifter (https://www.imy.se/verksamhet/dataskydd/det-har-galler-enligt-gdpr/introduktion-till-gdpr/personuppgifter/kansliga-personuppgifter/)
GDPR'a göre hangi kişisel verilerin hassas sayıldığı (sağlık verileri dahil) ve bunların neden daha güçlü bir korumaya ihtiyaç duyduğu.`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?drawerTab=module&u=a373cef3-b020-4b40-abac-bb3349547eb7`}],kaynaklar:[{tur:`disco`,yol:`/workspace/disco/cyber-v15-introduktion-och-laromal.md`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?drawerTab=module&u=c7ad61d1-911b-498e-89d9-dc614106cf88`,tarih:`2026-12-11`},{tur:`disco`,yol:`/workspace/disco/cyber-v15-kursmaterial.md`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?drawerTab=module&u=c581d8b9-2f75-481d-a392-5601476fd863`,tarih:`2026-12-11`},{tur:`disco`,yol:`/workspace/disco/cyber-v15-uppgifter.md`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?drawerTab=module&u=3b65737b-712d-4a55-b02a-9077fc996caf`,tarih:`2026-12-11`},{tur:`disco`,yol:`/workspace/disco/cyber-v15-deep-dive.md`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?drawerTab=module&u=a373cef3-b020-4b40-abac-bb3349547eb7`,tarih:`2026-12-11`}],eksik:!1,dropStub:!0},"cyber-v16":{icerik:[{tip:`metin`,baslik:`📅 Önemli tarihler / Viktiga datum (panel özeti)`,sv:`Session 7 – Kommunicera till ett team: tisdag 19 januari kl. 13.00–15.00
Session 8 – Granskningsrapporten: torsdag 21 januari kl. 13.00–15.00
Deadline: söndag 24 januari kl. 23.59 (RAPPORT.md)`,tr:`Oturum 7 – Ekibe iletmek: Salı 19 Ocak, 13.00–15.00
Oturum 8 – İnceleme raporu: Perşembe 21 Ocak, 13.00–15.00
Son teslim: Pazar 24 Ocak, 23.59 (RAPPORT.md)`},{tip:`metin`,baslik:`Disco · Introduktion och läromål / Giriş ve öğrenme hedefleri`,sv:`Introduktion och läromål

Sista veckan: Få teamet att agera

En granskning är bara värd något om den leder till förändring. Den här veckan tränar du steg 5 i granskningsmodellen: Att kommunicera. Du lär dig skriva fynd så att en utvecklare förstår vad som är fel, varför det spelar roll och exakt vad hen ska göra. Vi tittar också på hur du granskar och förbättrar fynd som en AI har formulerat.

Under den sista sessionen sätter vi ihop allt. Ni granskar varandras rapportutkast och du får stöd att göra klart din egen rapport.

Veckans sessioner
Session 7, tisdag 19 januari: Kommunicera till ett team
Session 8, torsdag 21 januari: Granskningsrapporten
Läromål för veckan

✓ Skriva ett fynd med vad, var, risk, åtgärd och verifiering.
✓ Anpassa språket så att ett utvecklingsteam kan agera direkt.
✓ Granska och förbättra fynd som en AI har formulerat.
✓ Ge och ta emot konstruktiv återkoppling på en granskningsrapport.`,tr:`Giriş ve öğrenme hedefleri
Son hafta: Ekibi harekete geçirmek
Bir inceleme, ancak değişikliğe yol açarsa bir değer taşır. Bu hafta inceleme modelinin 5. adımını çalışıyorsun: İletmek. Bulguları, bir geliştiricinin neyin yanlış olduğunu, neden önemli olduğunu ve tam olarak ne yapması gerektiğini anlayacağı şekilde yazmayı öğreniyorsun. Yapay zekânın (AI) formüle ettiği bulguları nasıl inceleyip iyileştireceğine de bakıyoruz.
Son oturumda her şeyi bir araya getiriyoruz. Birbirinizin rapor taslaklarını inceliyorsunuz ve kendi raporunu bitirmen için destek alıyorsun.
Haftanın oturumları
Oturum 7, salı 19 Ocak: Ekibe iletmek
Oturum 8, perşembe 21 Ocak: Granskningsrapporten (İnceleme raporu)
Haftanın öğrenme hedefleri
✓ Bir bulguyu ne, nerede, risk, çözüm ve doğrulama ile yaz.
✓ Dili, bir geliştirme ekibi hemen harekete geçebilecek şekilde uyarla.
✓ AI'ın formüle ettiği bulguları incele ve iyileştir.
✓ Bir inceleme raporu hakkında yapıcı geri bildirim ver ve al.`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?drawerTab=module&u=8a92fd05-fa30-4d94-8377-530f95183417`},{tip:`metin`,baslik:`Disco · Kursmaterial / Kurs materyali`,sv:`Kursmaterial

📚 Kursmaterial
1. Session 7 – Kommunicera till ett team

Tisdag 19 januari kl. 13.00–15.00

Vi går igenom hur ett bra fynd skrivs, så att ett team kan agera direkt. Vi övar på att skriva om otydliga fynd, bland annat fynd som en AI har formulerat.

Inspelningen och presentationen läggs upp under Inspelningar efter sessionen.

2. Session 8 – Granskningsrapporten

Torsdag 21 januari kl. 13.00–15.00

Vi sätter ihop allt till granskningsrapporten. Ni granskar varandras utkast, och sedan arbetar du med din egen rapport med stöd.

Inspelningen och presentationen läggs upp under Inspelningar efter sessionen.`,tr:`Kurs materyali
📚 Kurs materyali
1. Oturum 7 – Ekibe iletmek
Salı 19 Ocak, 13.00–15.00
Ekibin hemen harekete geçebilmesi için iyi bir bulgunun nasıl yazıldığını inceliyoruz. Anlaşılmaz bulguları, AI'ın formüle ettiği bulgular dahil, yeniden yazma alıştırması yapıyoruz.
Kayıt ve sunum, oturumdan sonra Kayıtlar (Inspelningar) bölümüne eklenir.
2. Oturum 8 – Granskningsrapporten (İnceleme raporu)
Perşembe 21 Ocak, 13.00–15.00
Her şeyi inceleme raporunda bir araya getiriyoruz. Birbirinizin taslaklarını inceliyorsunuz, sonra destek alarak kendi raporun üzerinde çalışıyorsun.
Kayıt ve sunum, oturumdan sonra Kayıtlar (Inspelningar) bölümüne eklenir.`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?drawerTab=module&u=1aa740e7-78d0-48db-a3cf-3a61fc1c65cc`},{tip:`metin`,baslik:`Disco · Uppgifter / Görevler`,sv:`Uppgifter

Veckans uppgifter
✅ 1. Övning under session 7: Skriv om otydliga fynd

Under session 7 får du några otydliga fynd, varav några är formulerade av en AI, och skriver om dem så att ett team kan agera på dem. Instruktionerna får du under sessionen.

✅ 2. Examinationscaset: Kommunicera och gör klart
Gå igenom dina fynd i avsnitt 4 med det du lärde dig på session 7. Kan en utvecklare förstå varje fynd och agera utan att fråga dig?
Skriv sammanfattningen i avsnitt 1: Vilka tre saker ska teamet göra först, och varför?
Fyll i avsnitt 2, 3 och 6.
Ta med ditt utkast till session 8, där ni granskar varandras rapporter.
Gör klart rapporten utifrån återkopplingen och pusha senast söndag.

Deadline: Söndag 24 januari kl. 23.59. Skriv din rapport i RAPPORT.md i ditt repo och pusha senast då.
Missade du sessionen? Titta på inspelningen under Inspelningar. Kan du inte vara med på session 8, be en klasskamrat läsa ditt utkast.`,tr:`Görevler
Haftanın görevleri
✅ 1. Oturum 7'de alıştırma: Anlaşılmaz bulguları yeniden yaz
Oturum 7'de sana birkaç anlaşılmaz bulgu verilir, bunların bazıları AI tarafından formüle edilmiştir; bunları bir ekibin harekete geçebileceği şekilde yeniden yazarsın. Yönergeleri oturum sırasında alırsın.
✅ 2. Sınav vakası: İlet ve bitir
4. bölümdeki bulgularını 7. oturumda öğrendiklerinle gözden geçir. Bir geliştirici her bulguyu anlayıp sana sormadan harekete geçebilir mi?
1. bölümdeki özeti yaz: Ekibin önce yapması gereken üç şey nedir ve neden?
2, 3 ve 6. bölümleri doldur.
Taslağını 8. oturuma getir; orada birbirinizin raporlarını inceliyorsunuz.
Geri bildirime göre raporu bitir ve en geç pazar günü pushla.
Son teslim tarihi: 24 Ocak pazar, 23.59. Raporunu reponun içindeki RAPPORT.md dosyasına yaz ve en geç o zamana kadar pushla.
Oturumu kaçırdın mı? Kayıtlar (Inspelningar) bölümünden kaydı izle. 8. oturuma katılamazsan, taslağını okuması için bir sınıf arkadaşından rica et.`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?drawerTab=module&u=67d7c995-a9b2-4969-bb17-2b8bffdb42f8`},{tip:`metin`,baslik:`Disco · Deep-dive / Derinleşme`,sv:`Deep-dive

Vill du fördjupa dig? Här är mer att läsa om veckans ämnen:

How to write code review comments (Google) (https://google.github.io/eng-practices/review/reviewer/comments.html)
Hur du skriver kommentarer som är tydliga, vänliga och går att agera på.`,tr:`Derinleşme (Deep-dive)
Daha derine inmek ister misin? Haftanın konuları hakkında okuyabileceklerin:
How to write code review comments (Google) (https://google.github.io/eng-practices/review/reviewer/comments.html)
Açık, nazik ve harekete geçirilebilir yorumlar nasıl yazılır.`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?drawerTab=module&u=217c8100-aff9-449d-aff5-efeea3bc55c8`}],kaynaklar:[{tur:`disco`,yol:`/workspace/disco/cyber-v16-introduktion-och-laromal.md`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?drawerTab=module&u=8a92fd05-fa30-4d94-8377-530f95183417`,tarih:`2026-12-11`},{tur:`disco`,yol:`/workspace/disco/cyber-v16-kursmaterial.md`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?drawerTab=module&u=1aa740e7-78d0-48db-a3cf-3a61fc1c65cc`,tarih:`2026-12-11`},{tur:`disco`,yol:`/workspace/disco/cyber-v16-uppgifter.md`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?drawerTab=module&u=67d7c995-a9b2-4969-bb17-2b8bffdb42f8`,tarih:`2026-12-11`},{tur:`disco`,yol:`/workspace/disco/cyber-v16-deep-dive.md`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?drawerTab=module&u=217c8100-aff9-449d-aff5-efeea3bc55c8`,tarih:`2026-12-11`}],eksik:!1,dropStub:!0},"ai-m9":{icerik:[{tip:`metin`,baslik:`Disco · Examination i delkurs 2 - granska Mina kursresultat (AI Native, modul 9, PROJECT BRIEF) / ⭐ ÖNEMLİ SINAV — Alt kurs 2 sınavı: "Mina kursresultat" (Benim kurs sonuçlarım) uygulamasını incele (AI Native, Modül 9, PROJE BRİFİ)`,sv:`Examination i delkurs 2 - granska Mina kursresultat (AI Native, modul 9, PROJECT BRIEF)
Attachment: mina-kursresultat-kursexamination.zip (26 KB) https://cdn.disco.co/media/mina-kursresultat-kursexamination_6993d899-08ab-4e76-93f2-64726f4bd15b.zip
Deadline: söndag 13 december 2026 kl. 23.59 (inlämning i Disco)

Vi tar över Mina kursresultat, en app som ett utvecklingsteam har tagit fram med AI-stöd. I appen ska en student kunna logga in, se sina egna publicerade kursresultat, läsa lärarens återkoppling och logga ut. Varje student ska bara kunna komma åt sina egna uppgifter.

Din uppgift är att granska appen med AI, bedöma vilka brister som är viktigast och genomföra ett avgränsat urval förbättringar. Använd projektets README för att starta appen lokalt. I projektet skapas konton och kursresultat.

## 1. Granska appen och teamets arbetssätt
Börja med att använda appen och jämföra vad som händer med vad du förväntar dig. Undersök koden, testerna och teamets anteckningar där de hjälper dig att förstå när du hittar något. Använd AI som stöd i någon del av granskningen och kontrollera förslagen mot det du själv kan se i appen eller projektet.

För dina viktigaste fynd, beskriv hur de går att framkalla eller återskapa, vem som påverkas och under vilka förutsättningar problemet spelar roll.

## 2. Prioritera och förbättra
Välj vilka brister du vill åtgärda och motivera ordningen. Väg konsekvenserna mot nyttan och arbetet som krävs. Beskriv också någon brist som du låter vänta och varför. Genomför de valda förbättringarna och visa var ändringarna finns.

## 3. Verifiera resultatet
Visa vad som hände före ändringen och vad som händer när du upprepar kontrollen efteråt. Kontrollera också att ett relevant befintligt flöde fortfarande fungerar. Välj kontroll efter vad du har ändrat, till exempel ett manuellt prov, ett automatiserat test eller ett genomspelat exempel för en ändrad arbetsrutin. Ge tillräckligt med information för att någon annan ska kunna upprepa kontrollen.

## 4. Resonera om AI och ansvar
Beskriv ett konkret tillfälle då AI hjälpte dig, hur du bedömde förslaget och vilket beslut du tog själv. Föreslå en förändring i teamets arbetssätt och hur teamet kan följa upp om den gör skillnad. Om appen skulle hantera riktiga kursresultat, vilken fråga om datahantering eller ansvar skulle teamet behöva reda ut innan det använder ett externt AI-verktyg?

## Underlag för bedömning
Redovisa dina ändringar tillsammans med ett kort underlag som visar dina viktigaste fynd, prioriteringar, kontrollresultat och reflektion om AI. Bedömningen bygger på ditt praktiska arbete, hur du motiverar dina val och vilka belägg du har för att förbättringarna fungerar.

## Inlämning
Lämna in din redovisning i Disco här senast söndag 13 december 2026 kl. 23.59.

(Note: no separate "grading criteria" section is on this page beyond "Underlag för bedömning"; the Examination collection / Kursplan pages may hold formal criteria.)`,tr:`⭐ ÖNEMLİ SINAV — Alt kurs 2 sınavı: "Mina kursresultat" (Benim kurs sonuçlarım) uygulamasını incele (AI Native, Modül 9, PROJE BRİFİ)

Ek dosya: mina-kursresultat-kursexamination.zip (26 KB) — indirme bağlantısı yukarıda.
SON TARİH: 13 Aralık 2026 Pazar, saat 23.59 (Disco’ya teslim)

Mina kursresultat uygulamasını devralıyoruz. Bu, bir geliştirme ekibinin yapay zekâ desteğiyle yaptığı bir uygulama. Uygulamada bir öğrenci giriş yapabilmeli, kendi yayınlanmış kurs sonuçlarını görmeli, öğretmenin geri bildirimini okumalı ve çıkış yapabilmeli. Her öğrenci yalnızca kendi bilgilerine ulaşabilmeli.

Senin görevin: uygulamayı yapay zekâ ile incelemek, hangi eksiklerin en önemli olduğuna karar vermek ve sınırlı sayıda iyileştirmeyi yapmak. Uygulamayı yerelde başlatmak için projenin README dosyasını kullan. Projede hesaplar ve kurs sonuçları oluşturuluyor.

## 1. Uygulamayı ve ekibin çalışma şeklini incele
Önce uygulamayı kullan ve ne olduğunu, senin beklediğinle karşılaştır. Bir şey bulduğunda anlamana yardımcı oluyorsa kodu, testleri ve ekibin notlarını da incele. İncelemenin bir kısmında yapay zekâyı yardımcı olarak kullan ve onun önerilerini, uygulamada ya da projede kendi gördüklerinle karşılaştırıp kontrol et.

En önemli bulgularının her biri için şunu anlat: nasıl ortaya çıkarılır veya tekrar üretilir, kimi etkiler ve sorun hangi koşullarda önem kazanır.

## 2. Önceliklendir ve iyileştir
Hangi eksikleri düzelteceğini seç ve sıralamayı gerekçelendir. Sonuçların ağırlığını, faydayı ve gereken emeği tartarak karar ver. Ayrıca beklemeye bıraktığın bir eksiği ve nedenini de anlat. Seçtiğin iyileştirmeleri yap ve değişikliklerin nerede olduğunu göster.

## 3. Sonucu doğrula
Değişiklikten önce ne olduğunu ve sonra kontrolü tekrarlayınca ne olduğunu göster. Ayrıca ilgili mevcut bir akışın hâlâ çalıştığını kontrol et. Kontrolü neyi değiştirdiğine göre seç: örneğin elle deneme, otomatik test veya değişen bir iş yöntemi için baştan sona işlenmiş bir örnek. Başka birinin kontrolü tekrarlayabilmesi için yeterli bilgi ver.

## 4. Yapay zekâ ve sorumluluk üzerine düşün
Yapay zekânın sana yardım ettiği somut bir durumu, öneriyi nasıl değerlendirdiğini ve hangi kararı kendin verdiğini anlat. Ekibin çalışma şeklinde bir değişiklik öner ve ekibin bunun fark yaratıp yaratmadığını nasıl takip edebileceğini yaz. Uygulama gerçek kurs sonuçlarını işleseydi, ekibin dış bir yapay zekâ aracı kullanmadan önce veri işleme veya sorumluluk açısından hangi soruyu çözmesi gerekirdi?

## Değerlendirme için dayanak
Değişikliklerini, en önemli bulgularını, önceliklerini, kontrol sonuçlarını ve yapay zekâ üzerine düşüncelerini gösteren kısa bir belgeyle birlikte teslim et. Değerlendirme; pratik çalışmana, seçimlerini nasıl gerekçelendirdiğine ve iyileştirmelerin işe yaradığına dair kanıtlarına dayanır.

## Teslim
Teslimini Disco’da en geç 13 Aralık 2026 Pazar saat 23.59’a kadar buradan yap.

(Not: Bu sayfada "Underlag för bedömning" dışında ayrı bir not kriteri bölümü yok; resmi kriterler Examination koleksiyonunda / Kursplan sayfalarında olabilir.)`,url:`https://technigo.disco.co/p/fall-2026-ai-native-development/curriculum/overview?u=bdbacf82-b3a9-454d-b11b-feca6e07158c`},{tip:`link`,baslik:`Mina Kursresultat — kurs sınavı zip dosyası / Ek: mina-kursresultat-kursexamination.zip (Teslim: 13 Aralık 2026 23.59)`,sv:`Ladda ner zip-filen med appen. Inlämning i Disco senast söndag 13 december 2026 kl. 23.59.`,tr:`Uygulamanın zip dosyasını indir. Teslim: en geç 13 Aralık 2026 Pazar saat 23.59’a kadar Disco’da.`,url:`https://cdn.disco.co/media/mina-kursresultat-kursexamination_6993d899-08ab-4e76-93f2-64726f4bd15b.zip`},{tip:`metin`,baslik:`Disco · Modul 9 – Introduktion och läromål / Modül 9 – Giriş ve öğrenme hedefleri`,sv:`Modul 9 – Introduktion och läromål

Nu börjar delkursen Kvalitet, säkerhet och riskhantering i AI-stödd utveckling. Vi bygger vidare på utvecklingsmetodiken och undersöker vilka risker som behöver hanteras när vi använder AI i arbetet.

Veckans tema är riskbedömning vid externa AI-tjänster, datasäkerhet och känslig information. På tisdag utgår vi från ett system som vi vill integrera med en AI-tjänst. Vi undersöker verksamhetens behov, vilka krav och juridiska frågor som behöver klarläggas och hur koden kan anpassas. På torsdag gästas vi av Almir Aljic från Microsoft, som föreläser i en timme om cybersäkerhet och AI.

## Lärandemål
Under veckan introducerar och tränar vi följande mål. Vi fortsätter att utveckla och tillämpa förmågorna genom delkursen:

- Redogöra för nyttor och begränsningar med AI i mjukvaruutveckling
- Redogöra för grundläggande säkerhets- och dataskyddsaspekter vid AI-användning
- Identifiera säkerhetsrisker och tillämpa grundläggande skyddsåtgärder
- Bedöma när AI skapar värde och när mänsklig kontroll krävs
- Ta ansvar för säker och ansvarsfull användning av AI i projekt

## Förberedelse
Tänk på en situation där AI kan vara till nytta i utvecklingsarbete och vilken information som skulle behöva delas. Använd ett generellt eller syntetiskt exempel.

## Nästa steg
Vi tar med oss ett sätt att undersöka nytta, informationsflöden, risker och skyddsåtgärder. Nästa vecka använder vi samma granskande förhållningssätt för kodkvalitet, testning och verifiering`,tr:`Modül 9 – Giriş ve öğrenme hedefleri

Şimdi "Yapay zekâ destekli geliştirmede kalite, güvenlik ve risk yönetimi" adlı ikinci alt kurs (Delkurs 2) başlıyor. Geliştirme yöntemleri üzerine kurduğumuz şeyin devamında, çalışırken yapay zekâ kullandığımızda hangi risklerle uğraşmamız gerektiğine bakacağız.

Haftanın teması: dış yapay zekâ servislerinde risk değerlendirmesi, veri güvenliği ve hassas bilgi. Salı günü, bir yapay zekâ servisine bağlamak istediğimiz bir sistemden yola çıkıyoruz. İşin ihtiyaçlarına, hangi gereksinimlerin ve hukuki soruların netleşmesi gerektiğine ve kodun buna nasıl uyarlanabileceğine bakıyoruz. Perşembe günü Microsoft’tan Almir Aljic konuğumuz; bir saat boyunca siber güvenlik ve yapay zekâ üzerine konuşacak.

## Öğrenme hedefleri
Bu hafta şu hedefleri tanıyıp çalışıyoruz. Bu becerileri alt kurs boyunca geliştirmeye ve uygulamaya devam edeceğiz:

- Yazılım geliştirmede yapay zekânın faydalarını ve sınırlarını anlatabilmek
- Yapay zekâ kullanırken temel güvenlik ve veri koruma konularını anlatabilmek
- Güvenlik risklerini belirleyip temel korumaları uygulayabilmek
- Yapay zekânın ne zaman değer kattığını, ne zaman insan kontrolünün gerektiğini değerlendirebilmek
- Projelerde yapay zekânın güvenli ve sorumlu kullanımının sorumluluğunu almak

## Hazırlık
Geliştirme işinde yapay zekânın işe yarayabileceği bir durumu ve bunun için hangi bilgiyi paylaşman gerekeceğini düşün. Genel veya yapay (gerçek olmayan) bir örnek kullan.

## Sonraki adım
Faydayı, bilgi akışlarını, riskleri ve korumaları incelemek için bir yöntem alıp götürüyoruz. Gelecek hafta aynı sorgulayıcı yaklaşımı kod kalitesi, test ve doğrulama için kullanacağız.`,url:`https://technigo.disco.co/p/fall-2026-ai-native-development/curriculum/overview?u=43a17738-00d5-4a90-bfed-8b744a9cf1ea`},{tip:`metin`,baslik:`Disco · Prompt injection och cybersäkerhet / Prompt enjeksiyonu ve siber güvenlik`,sv:`Prompt injection och cybersäkerhet

Vi bygger vidare på tisdagens arbete med informationsflöden och risker. Vi ser hela Microsofts video om indirekt prompt injection och diskuterar hur instruktioner i externt material kan påverka en AI.

Vi pratar om skydd, mänsklig kontroll och vad vi behöver tänka på när vi använder agenter och hämtade skills. Efter pausen gästar Almir Aljic från Microsoft oss och föreläser om cybersäkerhet och AI.

Innehåll
Indirekt prompt injection genom en gemensam videogenomgång och diskussion.
Vad enskilda testresultat visar och vad vi fortfarande behöver undersöka.
Behörigheter, tillåtna handlingar och mänsklig kontroll.
Säkerhetsrisker när vi hämtar och använder skills.
Gästföreläsning om cybersäkerhet och AI.
Tider
10.00-10.50: gemensam genomgång och diskussion.
10.50-11.00: paus.
11.00-12.00: gästföreläsning med Almir Aljic.
Lärandemål

Passet knyter an till följande mål som vi arbetar med under veckan:

Redogöra för grundläggande säkerhets- och dataskyddsaspekter vid AI-användning
Identifiera säkerhetsrisker och tillämpa grundläggande skyddsåtgärder
Bedöma när AI skapar värde och när mänsklig kontroll krävs
Ta ansvar för säker och ansvarsfull användning av AI i projekt
Förberedelse

Återbesök gärna tisdagens genomgång och ta med en fråga om säkerhet vid AI-användning. Vi ser videon tillsammans under passet. Du behöver inte förbereda egen kod.

Nästa steg

Fundera gärna på ett skydd som skulle vara relevant i ett eget AI-arbetsflöde och hur du skulle undersöka om det fungerar. Nästa vecka fokuserar vi på kvalitet och verifiering.`,tr:`Prompt enjeksiyonu ve siber güvenlik

Salı günkü bilgi akışları ve riskler çalışmasının üzerine inşa ediyoruz. Microsoft’un dolaylı prompt enjeksiyonu (indirect prompt injection) videosunun tamamını izliyoruz ve harici materyaldeki talimatların bir yapay zekayı nasıl etkileyebileceğini tartışıyoruz.

Korumalar, insan kontrolü ve ajanlar ile çekilen skills kullanırken nelere dikkat etmemiz gerektiği hakkında konuşuyoruz. Aradan sonra Microsoft’tan Almir Aljic konuğumuz oluyor ve siber güvenlik ve yapay zeka üzerine ders veriyor.

İçerik
Ortak bir video incelemesi ve tartışma yoluyla dolaylı prompt enjeksiyonu.
Tekil test sonuçlarının neyi gösterdiği ve hâlâ neyi araştırmamız gerektiği.
Yetkiler, izin verilen eylemler ve insan kontrolü.
Skills çekip kullanırken güvenlik riskleri.
Siber güvenlik ve yapay zeka üzerine konuk ders.
Saatler
10.00-10.50: ortak inceleme ve tartışma.
10.50-11.00: ara.
11.00-12.00: Almir Aljic ile konuk ders.
Öğrenme hedefleri

Oturum, hafta boyunca üzerinde çalıştığımız şu hedeflere bağlanır:

Yapay zeka kullanımında temel güvenlik ve veri koruma yönlerini açıklamak
Güvenlik risklerini belirlemek ve temel koruma önlemlerini uygulamak
Yapay zekanın ne zaman değer yarattığını ve ne zaman insan kontrolünün gerektiğini değerlendirmek
Projelerde yapay zekanın güvenli ve sorumlu kullanımının sorumluluğunu üstlenmek
Hazırlık

Salı günkü incelemeye tekrar göz at ve yapay zeka kullanırken güvenlik hakkında bir soru getir. Videoyu oturum sırasında birlikte izliyoruz. Kendi kodunu hazırlamana gerek yok.

Sonraki adım

Kendi yapay zeka iş akışında ilgili olacak bir koruma ve bunun çalışıp çalışmadığını nasıl araştıracağın üzerine düşün. Gelecek hafta kalite ve doğrulamaya odaklanıyoruz.`,url:`https://technigo.disco.co/p/fall-2026-ai-native-development/curriculum/overview?u=345a999c-09da-46a1-9d30-fe3a0d3bc582&drawerTab=module`},{tip:`metin`,baslik:`Disco · Riskbedömning och datasäkerhet vid AI-användning / Yapay zeka kullanımında risk değerlendirmesi ve veri güvenliği`,sv:`Riskbedömning och datasäkerhet vid AI-användning

📌 Attachments
MARKDOWN grupp1-underlag-vecka-9-kundsupport.md (2 KB)
MARKDOWN grupp2-underlag-vecka-9-driftovervakning.md (2 KB)
MARKDOWN grupp3-underlag-vecka-9-motesanteckningar.md (2 KB)
MARKDOWN grupp4-underlag-vecka-9-intern-dokumentsokning.md (2 KB)

Vi vill integrera ett system med en AI-tjänst. Vad behöver vi förstå om verksamhetens behov, informationen och kraven innan vi går vidare? Vi undersöker vad som kan vara möjligt, vilka juridiska frågor som behöver klarläggas och hur koden kan ändras för att uppfylla relevanta krav. Vi arbetar med ett syntetiskt case och jämför våra bedömningar i diskussion och breakout rooms.

Innehåll
Nytta, begränsningar och risker med externa AI-tjänster.
Vilken information integrationen behöver och hur uppgifter kan skickas, lagras eller delas vidare.
Skillnaden mellan krav på var data hanteras och krav på hur data får användas.
Hur vi undersöker verksamhetskrav, juridiska frågor, leverantörsinformation och sådant vi ännu inte vet.
Hur förändringar i koden kan begränsa informationsdelning och åtkomst.
Grundläggande skyddsåtgärder och hur vi kan kontrollera att de fungerar.
Lärandemål

Vi introducerar och tränar följande mål med avgränsade exempel på AI-användning:

Redogöra för nyttor och begränsningar med AI i mjukvaruutveckling
Redogöra för grundläggande säkerhets- och dataskyddsaspekter vid AI-användning
Identifiera säkerhetsrisker och tillämpa grundläggande skyddsåtgärder
Bedöma när AI skapar värde och när mänsklig kontroll krävs
Ta ansvar för säker och ansvarsfull användning av AI i projekt
Förberedelse

Läs veckans introduktion och fundera över vilka uppgifter ett utvecklingsteam kan behöva skydda. Vi använder syntetiska uppgifter i exemplen.

Nästa steg

Inför torsdagens gästföreläsning tar vi med oss frågor om hur risker bedöms i praktiken. Fundera över vilken information du skulle behöva för att kunna motivera ett beslut om AI-användning.`,tr:`Yapay zeka kullanımında risk değerlendirmesi ve veri güvenliği

📌 Ekler
MARKDOWN grupp1-underlag-vecka-9-kundsupport.md (2 KB)
MARKDOWN grupp2-underlag-vecka-9-driftovervakning.md (2 KB)
MARKDOWN grupp3-underlag-vecka-9-motesanteckningar.md (2 KB)
MARKDOWN grupp4-underlag-vecka-9-intern-dokumentsokning.md (2 KB)

Bir sistemi bir yapay zeka hizmetiyle entegre etmek istiyoruz. Devam etmeden önce işletmenin ihtiyaçları, bilgi ve gereksinimler hakkında neyi anlamamız gerekir? Nelerin mümkün olabileceğini, hangi hukuki soruların netleştirilmesi gerektiğini ve ilgili gereksinimleri karşılamak için kodun nasıl değiştirilebileceğini araştırıyoruz. Sentetik bir vakayla çalışıyoruz ve değerlendirmelerimizi tartışmada ve breakout odalarında karşılaştırıyoruz.

İçerik
Harici yapay zeka hizmetlerinin faydaları, sınırlamaları ve riskleri.
Entegrasyonun hangi bilgiye ihtiyaç duyduğu ve bilgilerin nasıl gönderilebileceği, saklanabileceği veya başkalarıyla paylaşılabileceği.
Verinin nerede işleneceğine ilişkin gereksinimler ile verinin nasıl kullanılabileceğine ilişkin gereksinimler arasındaki fark.
İş gereksinimlerini, hukuki soruları, tedarikçi bilgisini ve henüz bilmediğimiz şeyleri nasıl araştırırız.
Koddaki değişikliklerin bilgi paylaşımını ve erişimi nasıl sınırlayabileceği.
Temel koruma önlemleri ve çalıştıklarını nasıl kontrol edebileceğimiz.
Öğrenme hedefleri

Aşağıdaki hedefleri, yapay zeka kullanımının sınırlı örnekleriyle tanıtıyor ve çalıştırıyoruz:

Yazılım geliştirmede yapay zekanın faydalarını ve sınırlamalarını açıklamak
Yapay zeka kullanımında temel güvenlik ve veri koruma yönlerini açıklamak
Güvenlik risklerini belirlemek ve temel koruma önlemlerini uygulamak
Yapay zekanın ne zaman değer yarattığını ve ne zaman insan kontrolünün gerektiğini değerlendirmek
Projelerde yapay zekanın güvenli ve sorumlu kullanımının sorumluluğunu üstlenmek
Hazırlık

Haftanın girişini oku ve bir geliştirme ekibinin hangi bilgileri korumasının gerekebileceğini düşün. Örneklerde sentetik bilgiler kullanıyoruz.

Sonraki adım

Perşembe günkü konuk ders için, risklerin pratikte nasıl değerlendirildiğine dair sorular getiriyoruz. Yapay zeka kullanımı hakkında bir karar için gerekçe sunabilmek adına hangi bilgiye ihtiyaç duyacağını düşün.`,url:`https://technigo.disco.co/p/fall-2026-ai-native-development/curriculum/overview?u=3d42957a-7bd0-4855-bda8-e4d82b864dee&drawerTab=module`},{tip:`metin`,baslik:`Disco · Modul 9 – Deep dives / Modül 9 – Derinleşme kaynakları`,sv:`Deep dives

Kursmaterial

Frivillig fördjupning:

Digg: Identifiera risker för informationssäkerhet vid användningen av generativ AI
https://www.digg.se/ai-for-offentlig-forvaltning/riktlinjer-for-generativ-ai/identifiera-risker-for-informationssakerhet-vid-anvandningen-av-generativ-ai
IMY: GDPR vid användning av generativ AI
https://www.imy.se/publikationer/gdpr-vid-anvandning-av-generativ-ai/
Brittiska NCSC: The hidden risks of shadow AI
https://www.ncsc.gov.uk/blogs/the-hidden-risks-of-shadow-ai`,tr:`Deep dives (Derinleşme kaynakları)

Kurs materyali

İsteğe bağlı derinleşme:

Digg: Üretken AI kullanımında bilgi güvenliği risklerini tanımak
https://www.digg.se/ai-for-offentlig-forvaltning/riktlinjer-for-generativ-ai/identifiera-risker-for-informationssakerhet-vid-anvandningen-av-generativ-ai
IMY: Üretken AI kullanımında GDPR
https://www.imy.se/publikationer/gdpr-vid-anvandning-av-generativ-ai/
İngiltere NCSC: The hidden risks of shadow AI (gölge AI’nın gizli riskleri)
https://www.ncsc.gov.uk/blogs/the-hidden-risks-of-shadow-ai`,url:`https://technigo.disco.co/p/fall-2026-ai-native-development/curriculum/overview?u=6ebdd28d-05ee-45d8-adbe-9ec1661b1b09&drawerTab=module`}],kaynaklar:[{tur:`disco`,yol:`/workspace/disco/ai-m09-prompt-injection-cybersakerhet.md`,url:`https://technigo.disco.co/p/fall-2026-ai-native-development/curriculum/overview?u=345a999c-09da-46a1-9d30-fe3a0d3bc582&drawerTab=module`,tarih:`2026-12-03`},{tur:`disco`,yol:`/workspace/disco/ai-m09-riskbedomning-datasakerhet.md`,url:`https://technigo.disco.co/p/fall-2026-ai-native-development/curriculum/overview?u=3d42957a-7bd0-4855-bda8-e4d82b864dee&drawerTab=module`,tarih:`2026-12-03`},{tur:`disco`,yol:`/workspace/disco/ai-m09-deep-dives.md`,url:`https://technigo.disco.co/p/fall-2026-ai-native-development/curriculum/overview?u=6ebdd28d-05ee-45d8-adbe-9ec1661b1b09`,tarih:`2026-12-03`},{tur:`disco`,yol:`/workspace/disco/ai-m09-introduktion-och-laromal.md`,url:`https://technigo.disco.co/p/fall-2026-ai-native-development/curriculum/overview?u=43a17738-00d5-4a90-bfed-8b744a9cf1ea`,tarih:`2026-12-03`},{tur:`disco`,yol:`/workspace/disco/ai-m09-mina-kursresultat-full.md`,url:`https://technigo.disco.co/p/fall-2026-ai-native-development/curriculum/overview?u=bdbacf82-b3a9-454d-b11b-feca6e07158c`,tarih:`2026-12-03`},{tur:`disco`,yol:`/workspace/disco/ai-m09-deepdive-deep-dives-full.md`,url:`https://technigo.disco.co/p/fall-2026-ai-native-development/curriculum/overview?u=6ebdd28d-05ee-45d8-adbe-9ec1661b1b09&drawerTab=module`,tarih:`2026-12-07`}],eksik:!1,eksikNot:`Deep dives tam metinle değiştirildi. Ders kayıtlarının mp4’ü Inspelningar sayfasında kısmen.`,gorevDurum:`✅ Teslim edildi 10 Ara 2026 (Disco: Submission Received). Eski son tarih: 13 Ara 2026 23.59`},"ai-m12":{icerik:[{tip:`metin`,baslik:`Disco · Modul 12 – Handledning och Q&A / Modül 12 – Mentorluk (Handledning) ve Soru-Cevap`,sv:`Modul 12 – Handledning och Q&A

På tisdag har vi handledning och frågestund. Vi tar upp det du behöver stöd i för att komma vidare i ditt arbete och reder ut frågor om examinationen.

## Förberedelse
Ta gärna med en konkret fråga, något du har fastnat på eller en avvägning du vill diskutera`,tr:`Modül 12 – Mentorluk (Handledning) ve Soru-Cevap

Salı günü mentorluk ve soru-cevap saatimiz var. Çalışmanda ilerlemek için desteğe ihtiyaç duyduğun konuları ele alıyor ve sınav hakkındaki soruları netleştiriyoruz.

## Hazırlık
Somut bir soru, takıldığın bir şey ya da tartışmak istediğin bir seçim getir.`,url:`https://technigo.disco.co/p/fall-2026-ai-native-development/curriculum/overview?u=d4ad02a5-de41-400b-8f08-45d149cac450`},{tip:`metin`,baslik:`Disco · Avslutning på delkursen / Delkursun kapanışı`,sv:`Avslutning på delkursen

Nu är det dags att runda av delkursen tillsammans! På torsdag har vi en timmes gästföreläsning och en timmes avslutning med plats för dina frågor om examinationen.

Förberedelse

Ta gärna med de frågor du har kvar om examinationen.

Complete and Continue`,tr:`Delkursun kapanışı

Şimdi delkursu birlikte tamamlama zamanı! Perşembe günü bir saatlik konuk ders ve sınav hakkındaki sorularına yer bırakan bir saatlik kapanış var.

Hazırlık

Sınav hakkında kalan sorularını getir.

Complete and Continue`,url:`https://technigo.disco.co/p/fall-2026-ai-native-development/curriculum/overview?u=a18c24f7-e9f3-482f-b4d0-b45332117d89&drawerTab=module`}],kaynaklar:[{tur:`disco`,yol:`/workspace/disco/ai-m12-avslutning-pa-delkursen.md`,url:`https://technigo.disco.co/p/fall-2026-ai-native-development/curriculum/overview?u=a18c24f7-e9f3-482f-b4d0-b45332117d89&drawerTab=module`,tarih:`2026-12-03`},{tur:`disco`,yol:`/workspace/disco/ai-m12-handledning-och-qa.md`,url:`https://technigo.disco.co/p/fall-2026-ai-native-development/curriculum/overview?u=d4ad02a5-de41-400b-8f08-45d149cac450`,tarih:`2026-12-03`}],videos:[{title:`Inspelning · Tisdag 1 december (Zoom-kaydı, AI Native)`,src:`https://cdn.disco.co/media/GMT20261201-090408_Recording_2366x1230_b12c81de-6ee3-40fb-aef3-0fe0854e3218.mp4`,kind:`mp4`},{title:`Inspelning · 19/26 Kasım 2026 kaydı (hangi ders olduğu doğrulanmadı; muhtemelen “Torsdag 26 nov – Kvalitetsgranskning fortsättning”)`,src:`https://cdn.disco.co/media/GMT20261119-090248_Recording_1920x1080_130dd2f2-6694-4a3f-891b-72a1e4afb67b.mp4`,kind:`mp4`},{title:`Inspelning · 3 Kasım 2026 kaydı (hangi ders olduğu doğrulanmadı; muhtemelen “Tisdag 3 nov – Längre arbetsflöden”)`,src:`https://cdn.disco.co/media/GMT20261103-090422_Recording_2560x1440_641b5759-9f88-4262-b1d4-05a62e2932f6.mp4`,kind:`mp4`}],eksik:!0,eksikNot:`Handledning/Q&A eklendi; 3 oturum kaydı mp4 olarak eklendi (2’sinin hangi derse ait olduğu doğrulanmadı). Eksik: kalan ~24 AI Inspelningar kaydı.`,gorevDurum:`✅ Teslim edildi 10 Ara 2026 (Disco: Submission Received). Eski son tarih: 13 Ara 2026 23.59`},"cyber-v5":{icerik:[{tip:`metin`,baslik:`Disco · Cyber V5 – Förberedelser: Installera verktygen (ASSIGNMENT) / Cyber V5 – Hazırlık: Araçları kur (ÖDEV sayfası)`,sv:`Cyber V5 – Förberedelser: Installera verktygen (ASSIGNMENT)
(Top of page text, likely just the heading "Förberedelser…", was cut off in capture; body below is complete from "För att arbeta med SecureHub".)

För att arbeta med SecureHub behöver du några verktyg på din dator. Gör detta före session 1, så kan vi lägga sessionstiden på innehållet.

## 1. En kodeditor
Vi rekommenderar Visual Studio Code (https://code.visualstudio.com/). Den är gratis och fungerar på Windows, macOS och Linux.

## 2. En terminal
Du kommer att skriva kommandon i en terminal.
- macOS: öppna appen Terminal.
- Windows: öppna PowerShell från startmenyn.
- I VS Code: menyn Terminal → New Terminal fungerar på alla system.

## 3. Node.js
Ladda ner och installera LTS-versionen från nodejs.org (https://nodejs.org/). Det måste vara version 22 eller senare.

## 4. Git
- Windows: installera från git-scm.com (https://git-scm.com/).
- macOS: skriv git --version i terminalen. Om Git saknas erbjuder macOS att installera det.

## 5. Ett GitHub-konto
Skapa ett gratis konto på github.com (https://github.com/) om du inte redan har ett. Du behöver det till examinationen.

## Kontrollera att allt fungerar
Stäng terminalen, öppna en ny och kör:

\`\`\`bash
node --version
npm --version
git --version
\`\`\`

Du ska se ett versionsnummer för alla tre, och node --version ska visa v22 eller högre.

Fungerar det inte? Det är helt normalt att något strular första gången. Skriv i #cyber-for-devs-fall-2026 i Slack vad du gjorde och vilket felmeddelande du fick, gärna med en skärmdump, så hjälps vi åt.`,tr:`Cyber V5 – Hazırlık: Araçları kur (ÖDEV sayfası)

(Not: Sayfanın en üstündeki metin, muhtemelen sadece "Förberedelser…" başlığı, yakalamada kesilmiş. Aşağıdaki metin "För att arbeta med SecureHub" kısmından itibaren tamdır.)

SecureHub ile çalışmak için bilgisayarında birkaç araca ihtiyacın var. Bunu 1. oturumdan önce yap; böylece oturum süresini içeriğe ayırabiliriz.

## 1. Bir kod editörü
Visual Studio Code öneriyoruz (https://code.visualstudio.com/). Ücretsiz ve Windows, macOS ve Linux’ta çalışır.

## 2. Bir terminal
Komutları bir terminalde yazacaksın.
- macOS: Terminal uygulamasını aç.
- Windows: Başlat menüsünden PowerShell’i aç.
- VS Code içinde: Terminal → New Terminal menüsü her sistemde çalışır.

## 3. Node.js
nodejs.org’dan LTS sürümünü indirip kur (https://nodejs.org/). Sürüm 22 veya daha yeni olmalı.

## 4. Git
- Windows: git-scm.com’dan kur (https://git-scm.com/).
- macOS: terminale git --version yaz. Git yoksa macOS kurmayı önerir.

## 5. Bir GitHub hesabı
Zaten yoksa github.com’da ücretsiz bir hesap aç (https://github.com/). Sınav için buna ihtiyacın var.

## Her şeyin çalıştığını kontrol et
Terminali kapat, yenisini aç ve şunu çalıştır:

\`\`\`bash
node --version
npm --version
git --version
\`\`\`

Üçü için de bir sürüm numarası görmelisin ve node --version v22 veya daha yüksek göstermeli.

Çalışmıyor mu? İlk seferde bir şeylerin aksaması çok normal. Slack’te #cyber-for-devs-fall-2026 kanalına ne yaptığını ve aldığın hata mesajını, mümkünse ekran görüntüsüyle birlikte yaz; birlikte çözeriz.`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=dfd838b7-a16a-40ad-a479-77dedf513c78`},{tip:`metin`,baslik:`Disco · Introduktion och läromål / Giriş ve öğrenme hedefleri`,sv:`Vecka 5 · Introduktion och läromål

Dags att dra igång!

Välkommen till Säker kodning! I förra kursen lärde du dig vad hoten är och varför säkerhet spelar roll. Nu flyttar vi fokus till hur man faktiskt skriver och ändrar kod på ett säkert sätt.

Under hela kursen arbetar vi enligt samma modell: Identifiera → Påvisa → Åtgärda → Verifiera. Vi övar i SecureHub, en liten övningsapplikation med avsiktliga säkerhetsbrister som du kör på din egen dator. Den här veckan börjar vi med en av de vanligaste allvarliga bristerna i webbapplikationer: bristande behörighetskontroll.

Läromål för veckan

✓ Förklara kursens arbetsmodell och begreppen sårbarhet, hot, risk, säkerhetsegenskap och säkerhetsåtgärd.

✓ Skilja mellan autentisering och auktorisering.

✓ Förklara vad en tillitsgräns (trust boundary) är och varför klienten aldrig är en säkerhetsgräns.

✓ Hitta och åtgärda bristande behörighetskontroll i SecureHub.

✓ Skriva ett positivt och ett negativt test som visar att en behörighetsregel fungerar.

Börja här: gå igenom sidan Förberedelser: installera verktygen före första sessionen.`,tr:`Hafta 5 · Giriş ve öğrenme hedefleri

Hadi başlayalım!

Säker kodning’e hoş geldin! Önceki kursta tehditlerin ne olduğunu ve güvenliğin neden önemli olduğunu öğrendin. Şimdi odağı, kodun gerçekten güvenli biçimde nasıl yazılacağına ve değiştirileceğine kaydırıyoruz.

Kurs boyunca aynı modelle çalışıyoruz: Tanımla → Göster → Düzelt → Doğrula. SecureHub’da alıştırma yapıyoruz; bu, kendi bilgisayarında çalıştırdığın, kasıtlı güvenlik açıkları olan küçük bir alıştırma uygulaması. Bu hafta web uygulamalarındaki en yaygın ciddi açıklardan biriyle başlıyoruz: eksik yetki kontrolü.

Haftanın öğrenme hedefleri

✓ Kursun çalışma modelini ve zafiyet, tehdit, risk, güvenlik özelliği ve güvenlik önlemi kavramlarını açıklamak.

✓ Kimlik doğrulama (autentisering) ile yetkilendirmeyi (auktorisering) ayırt etmek.

✓ Güven sınırının (trust boundary) ne olduğunu ve istemcinin neden asla bir güvenlik sınırı olmadığını açıklamak.

✓ SecureHub’daki eksik yetki kontrolünü bulmak ve düzeltmek.

✓ Bir yetki kuralının çalıştığını gösteren bir pozitif ve bir negatif test yazmak.

Buradan başla: Hazırlıklar sayfasını gözden geçir: araçları ilk oturumdan önce kur.`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=35944a18-4f59-446c-b8d8-d3ec99e90ca2&drawerTab=module`},{tip:`metin`,baslik:`Disco · Kursmaterial / Kurs materyali`,sv:`Kursmaterial + SecureHub

📚 Kursmaterial
1. Välkommen till Säker kodning

Välkommen! Jag heter Emma De Silva och håller i Säker kodning. Jag har jobbat som utvecklare länge, mest med PHP och Laravel, och har också en bakgrund inom företagssäkerhet. I kursen går vi från att laga säkerhetsproblem i efterhand till att tänka säkert från början, och vi gör det praktiskt i övningsappen SecureHub. Jag ser fram emot att träffa er!

2. Session 1 – Introduktion till säker kodning

Tisdag 20 oktober kl. 13.00–15.00

Arbetsmodellen, centrala begrepp, en översikt av OWASP Top 10, introduktion till SecureHub och examinationen.

Inspelningen och presentationen läggs upp under Inspelningar efter sessionen.

3. Session 2 – Behörighetskontroll

Torsdag 22 oktober kl. 13.00–15.00

Autentisering kontra auktorisering, tillitsgränser och behörighetskontroll på serversidan. Live-demo följt av labb i SecureHub.

Inspelningen och presentationen läggs upp under Inspelningar efter sessionen.

4. Kom igång med SecureHub

Krav: Node 22 eller senare och Git.

I din terminal:

git clone https://github.com/Technigo/secure-coding-emma.git
cd secure-coding-emma
npm install
npm run db:reset
npm run dev

Öppna sedan http://127.0.0.1:3000 i webbläsaren och logga in med ett av träningskontona:

E-post | Lösenord | Roll
alice@example.test | SecureHub!Alice1 | user
bob@example.test | SecureHub!Bob1 | user
sara.support@example.test | SecureHub!Sara1 | support
admin@example.test | SecureHub!Admin1 | admin

Stoppa appen med Ctrl + C i terminalen. Kontrollera sedan att testerna går igenom.

I din terminal:

npm test

Vill du börja om med ren träningsdata kör du npm run db:reset igen.

Om npm install: Du kan ibland se några gula rader som börjar med npm warn. De är bara varningar och går att ignorera. Det viktiga är att det inte står npm error.

Står det npm error? Kontrollera först att node --version visar v22 eller högre. Skriv annars i klasskanalen #cyber-for-devs-fall-2026 på Slack med felmeddelandet.`,tr:`Kurs materyali + SecureHub

📚 Kurs materyali
1. Säker kodning’e hoş geldin

Hoş geldin! Adım Emma De Silva ve Säker kodning’i yürütüyorum. Uzun süredir geliştirici olarak çalışıyorum, çoğunlukla PHP ve Laravel ile; ayrıca kurumsal güvenlik geçmişim de var. Bu kursta güvenlik sorunlarını sonradan onarmaktan baştan güvenli düşünmeye geçiyoruz ve bunu alıştırma uygulaması SecureHub’da pratik olarak yapıyoruz. Sizinle tanışmayı sabırsızlıkla bekliyorum!

2. Oturum 1 – Güvenli kodlamaya giriş

Salı 20 Ekim, 13.00–15.00

Çalışma modeli, temel kavramlar, OWASP Top 10’a genel bakış, SecureHub’a ve sınava giriş.

Kayıt ve sunum, oturumdan sonra Kayıtlar (Inspelningar) bölümüne yüklenir.

3. Oturum 2 – Yetki kontrolü

Perşembe 22 Ekim, 13.00–15.00

Kimlik doğrulama ile yetkilendirme, güven sınırları ve sunucu tarafında yetki kontrolü. Canlı demo, ardından SecureHub’da lab.

Kayıt ve sunum, oturumdan sonra Kayıtlar (Inspelningar) bölümüne yüklenir.

4. SecureHub’la başla

Gereksinimler: Node 22 veya üstü ve Git.

Terminalinde:

git clone https://github.com/Technigo/secure-coding-emma.git
cd secure-coding-emma
npm install
npm run db:reset
npm run dev

Ardından tarayıcıda http://127.0.0.1:3000 adresini aç ve eğitim hesaplarından biriyle giriş yap:

E-posta | Parola | Rol
alice@example.test | SecureHub!Alice1 | user
bob@example.test | SecureHub!Bob1 | user
sara.support@example.test | SecureHub!Sara1 | support
admin@example.test | SecureHub!Admin1 | admin

Uygulamayı terminalde Ctrl + C ile durdur. Ardından testlerin geçtiğini kontrol et.

Terminalinde:

npm test

Temiz eğitim verisiyle baştan başlamak istersen npm run db:reset komutunu yeniden çalıştır.

npm install hakkında: Bazen npm warn ile başlayan birkaç sarı satır görebilirsin. Bunlar yalnızca uyarıdır ve göz ardı edilebilir. Önemli olan npm error yazmamasıdır.

npm error mu yazıyor? Önce node --version komutunun v22 veya daha yüksek gösterdiğini kontrol et. Aksi halde hata iletisiyle birlikte Slack’te #cyber-for-devs-fall-2026 sınıf kanalına yaz.`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=61c0b1b7-8afa-433b-9f78-47eb2db65538&drawerTab=module`},{tip:`metin`,baslik:`Disco · Uppgifter / Görevler`,sv:`Uppgifter

Veckans uppgifter
✅ 1. Labb: Broken Access Control i SecureHub

Påbörjas under session 2 och slutförs på egen hand

I SecureHub kan en inloggad användare se sina fakturor. Din uppgift är att ta reda på om applikationen faktiskt kontrollerar vems faktura som visas.

Fullständiga instruktioner finns i filen labs/week-01-access-control.md i SecureHub.

Arbeta enligt modellen:

Identifiera: Var i koden avgörs vem som får se en faktura? Vad antar koden om den som frågar?
Påvisa: Logga in som Alice och visa att hon kan se Bobs faktura.
Åtgärda: Lägg kontrollen på serversidan så att grundorsaken hanteras, inte bara det enskilda fallet.
Verifiera: Skriv ett positivt test (Alice kan se sin egen faktura) och ett negativt test (Alice kan inte se Bobs).

Osäker på hur ett test ser ut? Titta på de befintliga testerna i tests/functional/app.test.ts och utgå från dem

Inlämning? Labben lämnas inte in. Vi går igenom lösningar och vanliga fallgropar i början av nästa session.

✅ 2. Examinationsarbetet

Den här veckan:

Lämna ditt GitHub-användarnamn i uppgiften Skapa ett GitHub-konto senast fredag 23 oktober.
Läs sidan Om examinationen så att du vet vad kursen leder fram till.

Ditt eget examinationsrepo får du i början av kursvecka 3, och då kan du även parallelt börja arbeta med examinationen om så önskas.`,tr:`Görevler

Haftanın görevleri
✅ 1. Lab: SecureHub’da Broken Access Control

Oturum 2 sırasında başlanır ve kendi başına tamamlanır

SecureHub’da oturum açmış bir kullanıcı kendi faturalarını görebilir. Görevin, uygulamanın gösterilen faturanın kime ait olduğunu gerçekten kontrol edip etmediğini öğrenmek.

Tam yönergeler SecureHub içindeki labs/week-01-access-control.md dosyasında.

Modele göre çalış:

Tanımla: Kodda bir faturayı kimin göreceğine nerede karar veriliyor? Kod, soran kişi hakkında ne varsayıyor?
Göster: Alice olarak giriş yap ve Bob’un faturasını görebildiğini göster.
Düzelt: Kontrolü sunucu tarafına koy; yalnızca tek tek durumu değil, kök nedeni ele al.
Doğrula: Bir pozitif test (Alice kendi faturasını görebilir) ve bir negatif test (Alice Bob’unkini göremez) yaz.

Bir testin nasıl göründüğünden emin değil misin? tests/functional/app.test.ts içindeki mevcut testlere bak ve onlardan yola çık

Teslim? Lab teslim edilmez. Çözümleri ve sık düşülen tuzakları bir sonraki oturumun başında gözden geçiriyoruz.

✅ 2. Sınav çalışması

Bu hafta:

GitHub kullanıcı adını, Cuma 23 Ekim’e kadar GitHub hesabı oluştur (Skapa ett GitHub-konto) görevinde teslim et.
Kursun neye götürdüğünü bilmek için Sınav hakkında (Om examinationen) sayfasını oku.

Kendi sınav reponu kurs haftası 3’ün başında alırsın; isteğe bağlı olarak sınav üzerinde paralel çalışmaya da o zaman başlayabilirsin.`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=df3a8da1-5207-4f41-a06b-6d9249984032&drawerTab=module`},{tip:`metin`,baslik:`Disco · Om examinationen / Sınav hakkında`,sv:`🎓 Om examinationen
Examinationen är individuell och praktisk. Du får ett eget privat GitHub-repo med en version av SecureHub som innehåller fem nya funktioner, område A–E.
För varje område vet du vilken funktionalitet som ska fungera och vilka säkerhetsegenskaper som ska gälla, men inte exakt var eller hur bristen ser ut. Det är din uppgift att ta reda på det, åtgärda grundorsaken och visa med tester att egenskapen gäller.
Det är inte ett pentest. Du behöver inte leta efter problem utanför område A–E, och det finns inga dolda bonusproblem.
När får jag mitt repo?
I början av kursvecka 3. Repot skapas utifrån det GitHub-användarnamn du lämnar in vecka 1.
Viktigt: Examinationsrepot innehåller färdiga, säkra versioner av koden ni övar på i labbarna. Gör labbarna själv först. Det är där du lär dig det du behöver för område A–E.
Du lämnar in: din kod; dina egna tester; korta anteckningar i EXAM_NOTES.md enligt Identifiera → Påvisa → Åtgärda → Verifiera.
Mer än så behöver du inte lämna in. Det finns altså ingen tenta eller uppsats.
Rekommenderad takt (efter kursvecka → nivå): 2 Påbörjat område A och B; 4 Påbörjat område C och delar av D; 6 A–C nära färdiga, D analyserad, E påbörjad; 7 D:s fel- och loggningsdelar kan slutföras; 8 Inlämning
Deadline: 13 december 2026, 22:00. Då låses repot och det som finns på main bedöms. Fullständiga instruktioner och betygskriterier finns i EXAMINATION.md i ditt repo`,tr:`🎓 Sınav hakkında
Sınav bireysel ve uygulamalıdır. A–E alanlarında beş yeni işlev içeren bir SecureHub sürümüyle kendi özel GitHub reponu alırsın.
Her alan için hangi işlevin çalışması ve hangi güvenlik özelliklerinin geçerli olması gerektiğini bilirsin; ancak eksikliğin tam olarak nerede veya nasıl göründüğünü bilmezsin. Bunu bulmak, kök nedeni gidermek ve özelliğin geçerli olduğunu testlerle göstermek senin görevindir.
Bu bir pentest değildir. A–E alanları dışındaki sorunları aramana gerek yok ve gizli bonus problem yok.
Reposunu ne zaman alırım?
Kurs haftası 3’ün başında. Repo, 1. haftada teslim ettiğin GitHub kullanıcı adına göre oluşturulur.
Önemli: Sınav reposu, labda alıştırma yaptığınız kodun hazır, güvenli sürümlerini içerir. Önce labları kendin yap. A–E alanları için gereken şeyi orada öğrenirsin.
Teslim edersin: kodunu; kendi testlerini; EXAM_NOTES.md içinde Tanımla → Göster → Düzelt → Doğrula’ya göre kısa notlar.
Bundan fazlasını teslim etmen gerekmez. Yani sınav (tenta) veya kompozisyon yok.
Önerilen tempo (kurs haftasından sonra → seviye): 2 A ve B alanlarına başlanmış; 4 C alanına başlanmış ve D’nin bir kısmı; 6 A–C neredeyse bitmiş, D analiz edilmiş, E başlamış; 7 D’nin hata ve loglama kısımları tamamlanabilir; 8 Teslim
Son tarih: 13 Aralık 2026, 22:00. O zaman repo kilitlenir ve main’deki içerik değerlendirilir. Tam yönergeler ve not kriterleri reponun içindeki EXAMINATION.md dosyasındadır.`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=6037d6df-0d30-489b-a20e-39a46ac9f7d6&drawerTab=module`},{tip:`metin`,baslik:`Disco · Deep-dive / Derinleşme`,sv:`Deep-dive: Broken Access Control

Vill du gå djupare? Broken Access Control ligger först på OWASP Top 10. Här är några resurser att utforska:

Läs om hur behörighetsbrister uppstår i verkliga system.

Fundera på var behörighetsbeslut fattas i kod du själv har skrivit.
Testa att hitta och åtgärda liknande brister i övningsmiljöer.

📘 OWASP Top 10 – A01 Broken Access Control Beskrivning av riskkategorin, vanliga mönster och hur man förebygger dem.

📘 OWASP Authorization Cheat Sheet Praktiska rekommendationer för att implementera behörighetskontroll, bland annat minsta privilegium och deny by default.

📘 CWE-639: Authorization Bypass Through User-Controlled Key Den formella beskrivningen av IDOR, där ett ID från klienten styr vilket objekt som returneras.

🧪 PortSwigger Web Security Academy – Access control Gratis interaktiva labbar där du övar på att hitta behörighetsbrister.`,tr:`Derinleşme: Broken Access Control

Daha derine inmek ister misin? Broken Access Control, OWASP Top 10’da birinci sırada. İşte keşfedebileceğin bazı kaynaklar:

Yetki açıklarının gerçek sistemlerde nasıl ortaya çıktığını oku.

Kendi yazdığın kodda yetki kararlarının nerede verildiğini düşün.
Alıştırma ortamlarında benzer açıkları bulmayı ve gidermeyi dene.

📘 OWASP Top 10 – A01 Broken Access Control Risk kategorisinin açıklaması, yaygın kalıplar ve nasıl önleneceği.

📘 OWASP Authorization Cheat Sheet Yetki kontrolünü uygulamak için pratik öneriler; en az ayrıcalık ve varsayılan olarak reddet (deny by default) dahil.

📘 CWE-639: Authorization Bypass Through User-Controlled Key IDOR’un resmi tanımı: istemciden gelen bir ID’nin hangi nesnenin döndürüleceğini belirlemesi.

🧪 PortSwigger Web Security Academy – Access control Yetki açıklarını bulma alıştırması yapabileceğin ücretsiz interaktif labs.`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=004dcc08-c8fa-4985-9cc7-204d6b131f20&drawerTab=module`},{tip:`metin`,baslik:`Disco · Deep-dive / Derinleşme`,sv:`Deep-dive: Testning och TDD

🧪 Deep-dive: Testning och TDD

I den här kursen räcker det inte att en lösning känns säker. Du ska kunna visa det. Därför skriver vi tester. Ett test är ett bevis som går att köra igen, av dig, av en kollega eller av den som bedömer din examination.

Den här sidan går igenom grunderna: Vad ett test är, varför vi skriver både positiva och negativa tester, vad testdriven utveckling (TDD) betyder, och hur du skriver tester i SecureHub.

1. Vad är ett automatiserat test?

Ett automatiserat test är en liten bit kod som kör din applikation och kontrollerar att den beter sig som den ska. Nästan alla tester följer samma tre steg:

Förbered: Logga in som rätt användare och ställ i ordning det som behövs.
Utför: Gör det du vill testa, till exempel ett anrop till en route.
Kontrollera: Jämför resultatet med det du förväntar dig.

Om resultatet stämmer går testet igenom och blir grönt. Om det inte stämmer misslyckas testet och blir rött.

2. Positiva och negativa tester

En säkerhetsregel har två sidor, och du behöver testa båda.

Ett positivt test visar att det som ska fungera faktiskt fungerar. Exempel: Alice kan se sitt eget ärende.
Ett negativt test visar att det som inte ska gå faktiskt inte går. Exempel: Alice kan inte se någon annans ärende.

Varför båda? Tänk dig en "fix" som nekar alla användare allt. Den klarar varje negativt test, men applikationen är oanvändbar. Det positiva testet avslöjar det. Och tvärtom: En app utan några kontroller klarar alla positiva tester, men läcker data. Det negativa testet avslöjar det.

Tumregel: För varje säkerhetsregel du ändrar skriver du minst ett positivt och ett negativt test.

3. Testdriven utveckling (TDD)

Testdriven utveckling betyder att du skriver testet innan du skriver koden. Arbetet går i en loop som brukar kallas röd, grön, refaktorera:

Röd: Skriv ett test för det beteende du vill ha. Kör det. Det misslyckas, eftersom koden inte gör rätt än.
Grön: Skriv den minsta ändringen som får testet att gå igenom.
Refaktorera: Städa koden. Testet ser till att du inte råkar förstöra något.

I säkerhetsarbete passar det här ihop med kursens arbetsmodell:

Arbetsmodellen | I testet
Påvisa | Du skriver ett test som visar bristen. Det blir rött på den sårbara koden.
Åtgärda | Du lagar grundorsaken. Testet blir grönt.
Verifiera | Testet ligger kvar och skyddar mot att bristen kommer tillbaka. Det kallas ett regressionstest.

Varför är "röd först" så viktigt?

Ett test som aldrig har varit rött kanske inte testar något alls. Det kan logga in som fel användare, anropa fel route eller ha en kontroll som alltid går igenom. Om du har sett testet bli rött på den sårbara koden och grönt efter din fix, vet du att testet faktiskt fångar bristen.

Rött först, sen grönt. Ett säkerhetstest ska misslyckas på den sårbara koden innan du åtgärdar den.

4. Så fungerar testerna i SecureHub

SecureHub använder två verktyg:

Vitest kör testerna och visar vilka som är gröna och röda.
Supertest skickar HTTP-anrop till appen, ungefär som en webbläsare, men utan att du behöver starta servern.

Testerna ligger i filen tests/functional/app.test.ts. När testerna startar återställs databasen till samma träningsdata som du får med npm run db:reset.

I filen finns en hjälpfunktion som heter loggedIn. Den loggar in som en av träningsanvändarna och ger dig tillbaka en "agent" som håller sessionen, precis som en inloggad webbläsare. Du kan logga in som 'alice', 'bob', 'support' eller 'admin'.

Här är ett test som redan finns i SecureHub:

it('enforces ticket authorization and supports comments', async () => {
  const alice = await loggedIn('alice');
  await alice.get('/tickets/101').expect(200);
  await alice.get('/tickets/201').expect(403);
  // ...
});

Rad för rad:

loggedIn('alice') loggar in som Alice.
alice.get('/tickets/101') hämtar Alices eget ärende, och .expect(200) kontrollerar att det gick bra. Det är det positiva testet.
alice.get('/tickets/201') försöker hämta ett ärende som inte är hennes, och .expect(403) kontrollerar att hon nekas. Det är det negativa testet.
Kör testerna

Kör alla tester:

npm test

Kör bara de tester vars namn innehåller en viss text:

npm test -- -t "support kan inte"
5. Skriv ditt första test, steg för steg

I SecureHub ska bara admin kunna se användarlistan på /admin/users. Vi skriver tester för den regeln. Lägg dem längst ned i tests/functional/app.test.ts, innanför det sista });, så att du kan använda loggedIn.

Steg 1: Det negativa testet
it('support kan inte se användarlistan', async () => {
  const support = await loggedIn('support');
  const response = await support.get('/admin/users').expect(403);
  expect(response.text).not.toContain('bob@example.test');
});

Lägg märke till den sista raden. Den kontrollerar inte bara statuskoden, utan också att ingen känslig data finns med i svaret.

Steg 2: Det positiva testet
it('admin kan se användarlistan', async () => {
  const admin = await loggedIn('admin');
  const response = await admin.get('/admin/users').expect(200);
  expect(response.text).toContain('bob@example.test');
});
Steg 3: Kör testerna
npm test

Båda testerna blir gröna, eftersom SecureHub redan har en korrekt kontroll här.

Steg 4: Bevisa att testet kan bli rött

Ett grönt test är bara värt något om det kan bli rött. Prova därför att tillfälligt göra kontrollen sämre. Öppna src/routes/admin.ts och hitta raden:

if (request.user.role !== 'admin') {

Ändra den tillfälligt till en kontroll som bara stoppar vanliga användare:

if (request.user.role === 'user') {

Kör npm test igen. Nu blir det negativa testet rött:

× support kan inte se användarlistan
Error: expected 403 "Forbidden", got 200 "OK"

Testet fångade alltså att support plötsligt kom åt sidan. Ändra tillbaka raden och kör testerna igen, så är allt grönt.

Kom ihåg att ändra tillbaka. Du kan också köra git checkout src/routes/admin.ts för att återställa filen.

I labbarna gör du samma sak, fast åt andra hållet. Där är koden redan sårbar, så ditt negativa test ska bli rött direkt. Sen åtgärdar du bristen och ser testet bli grönt.

6. Vad gör ett bra säkerhetstest?
Testa beteendet utifrån. Gör ett HTTP-anrop, precis som en angripare skulle göra, i stället för att testa en intern funktion. Då håller testet även om du skriver om koden.
Kontrollera mer än statuskoden. Kontrollera också att känslig data inte syns i svaret, med not.toContain.
Testa med rätt personer. Ägaren, en annan användare och de olika rollerna kan få olika svar.
Ett test per regel, med ett tydligt namn. "support kan inte se användarlistan" säger direkt vad som gick fel när testet blir rött.
Använd unika värden när testet ändrar data. Alla tester delar samma databas. Om ditt test sparar en kommentar, använd en text som inte finns någon annanstans, så att ett annat test inte råkar hitta den.
Tänk på kantfall (edge cases). Vad händer med ett ID som inte finns, ett ID med fel format, eller ett annat sätt att nå samma data?

Ett exempel som använder flera av punkterna:

it('bob kan inte kommentera alices ärende', async () => {
  const bob = await loggedIn('bob');
  await bob
    .post('/tickets/101/comments')
    .type('form')
    .send({ body: 'Kommentar från Bob 7f3a' })
    .expect(403);

  const alice = await loggedIn('alice');
  const ticket = await alice.get('/tickets/101').expect(200);
  expect(ticket.text).not.toContain('Kommentar från Bob 7f3a');
});

Testet kontrollerar både att Bob nekas och att hans kommentar faktiskt inte sparades. Texten "7f3a" gör kommentaren unik.

7. Vanliga misstag
Testet har aldrig varit rött. Då vet du inte om det testar rätt sak.
Testet loggar in som fel användare. Kontrollera vem du är inloggad som i varje test.
Bara statuskoden kontrolleras. Svaret kan vara 200 med fel innehåll, eller ett fel som ändå läcker data.
Det finns bara negativa tester. Då upptäcker du inte en fix som stänger av funktionen helt.
Läs mer

De flesta resurser är på engelska.

📘 Vitest – Getting Started Dokumentationen för testramverket som SecureHub använder.

📘 Supertest Biblioteket som skickar HTTP-anrop till appen i testerna.

📘 Martin Fowler – Test Driven Development En kort och klassisk förklaring av röd, grön, refaktorera.

🧪 OWASP Web Security Testing Guide En omfattande guide till hur man testar säkerheten i webbapplikationer.`,tr:`Derinleşme: Test ve TDD

🧪 Derinleşme: Test ve TDD

Bu kursta bir çözümün güvenli “hissettirmesi” yetmez. Bunu gösterebilmen gerekir. Bu yüzden test yazıyoruz. Bir test, yeniden çalıştırılabilen bir kanıttır: senin, bir meslektaşının ya da sınavını değerlendirenin tarafından.

Bu sayfa temelleri anlatır: test nedir, neden hem pozitif hem negatif test yazarız, test odaklı geliştirme (TDD) ne demektir ve SecureHub’da nasıl test yazılır.

1. Otomatik test nedir?

Otomatik test, uygulamanı çalıştıran ve beklendiği gibi davrandığını kontrol eden küçük bir kod parçasıdır. Hemen hemen tüm testler aynı üç adımı izler:

Hazırla: Doğru kullanıcı olarak giriş yap ve gerekenleri hazırla.
Yürüt: Test etmek istediğini yap, örneğin bir route’a istek at.
Kontrol et: Sonucu beklediğinle karşılaştır.

Sonuç uyuyorsa test geçer ve yeşil olur. Uymuyorsa test başarısız olur ve kırmızı olur.

2. Pozitif ve negatif testler

Bir güvenlik kuralının iki yüzü vardır ve ikisini de test etmen gerekir.

Pozitif test, çalışması gerekenin gerçekten çalıştığını gösterir. Örnek: Alice kendi talebini görebilir.
Negatif test, çalışmaması gerekenin gerçekten çalışmadığını gösterir. Örnek: Alice başkasının talebini göremez.

Neden ikisi de? Tüm kullanıcılara her şeyi yasaklayan bir “düzeltme” düşün. Her negatif testi geçer ama uygulama kullanılamaz hale gelir. Pozitif test bunu ortaya çıkarır. Tersi de geçerli: hiç kontrolü olmayan bir uygulama tüm pozitif testleri geçer ama veri sızdırır. Negatif test bunu ortaya çıkarır.

Pratik kural: Değiştirdiğin her güvenlik kuralı için en az bir pozitif ve bir negatif test yaz.

3. Test odaklı geliştirme (TDD)

Test odaklı geliştirme, kodu yazmadan önce testi yazman demektir. Çalışma, genellikle kırmızı, yeşil, yeniden düzenle (refactor) denen bir döngüde ilerler:

Kırmızı: İstediğin davranış için bir test yaz. Çalıştır. Başarısız olur, çünkü kod henüz doğru davranmıyor.
Yeşil: Testi geçirecek en küçük değişikliği yaz.
Yeniden düzenle: Kodu temizle. Test, yanlışlıkla bir şeyi bozmadığından emin olmanı sağlar.

Güvenlik çalışmasında bu, kursun çalışma modeliyle uyumludur:

Çalışma modeli | Testte
Göster | Eksikliği gösteren bir test yazarsın. Açık kodda kırmızı olur.
Düzelt | Kök nedeni onarırsın. Test yeşil olur.
Doğrula | Test yerinde kalır ve eksikliğin geri gelmesine karşı korur. Buna regresyon testi denir.

“Önce kırmızı” neden bu kadar önemli?

Hiç kırmızı olmamış bir test belki hiçbir şeyi test etmiyordur. Yanlış kullanıcı olarak giriş yapıyor, yanlış route’u çağırıyor ya da her zaman geçen bir kontrole sahip olabilir. Testin açık kodda kırmızı olduğunu ve düzeltmenden sonra yeşile döndüğünü gördüysen, testin eksikliği gerçekten yakaladığını bilirsin.

Önce kırmızı, sonra yeşil. Bir güvenlik testi, sen düzeltmeden önce açık kodda başarısız olmalıdır.

4. SecureHub’da testler nasıl çalışır

SecureHub iki araç kullanır:

Vitest testleri çalıştırır ve hangilerinin yeşil, hangilerinin kırmızı olduğunu gösterir.
Supertest uygulamaya, bir tarayıcıya benzer şekilde ama sunucuyu başlatmana gerek kalmadan HTTP istekleri gönderir.

Testler tests/functional/app.test.ts dosyasında bulunur. Testler başladığında veritabanı, npm run db:reset ile aldığın eğitim verisine sıfırlanır.

Dosyada loggedIn adlı bir yardımcı işlev var. Eğitim kullanıcılarından biri olarak giriş yapar ve sana oturumu tutan bir “agent” verir; tıpkı oturum açmış bir tarayıcı gibi. 'alice', 'bob', 'support' veya 'admin' olarak giriş yapabilirsin.

SecureHub’da zaten var olan bir test:

it('enforces ticket authorization and supports comments', async () => {
  const alice = await loggedIn('alice');
  await alice.get('/tickets/101').expect(200);
  await alice.get('/tickets/201').expect(403);
  // ...
});

Satır satır:

loggedIn('alice') Alice olarak giriş yapar.
alice.get('/tickets/101') Alice’in kendi talebini alır ve .expect(200) başarılı olduğunu kontrol eder. Bu pozitif testtir.
alice.get('/tickets/201') kendisine ait olmayan bir talebi almaya çalışır ve .expect(403) reddedildiğini kontrol eder. Bu negatif testtir.
Testleri çalıştır

Tüm testleri çalıştır:

npm test

Yalnızca adı belirli bir metni içeren testleri çalıştır:

npm test -- -t "support kan inte"
5. İlk testini adım adım yaz

SecureHub’da kullanıcı listesini /admin/users üzerinde yalnızca admin görebilmeli. Bu kural için testler yazıyoruz. Bunları tests/functional/app.test.ts dosyasının en altına, son }); içine ekle ki loggedIn kullanabilesin.

Adım 1: Negatif test
it('support kan inte se användarlistan', async () => {
  const support = await loggedIn('support');
  const response = await support.get('/admin/users').expect(403);
  expect(response.text).not.toContain('bob@example.test');
});

Son satıra dikkat et. Yalnızca durum kodunu değil, yanıtta hassas veri bulunmadığını da kontrol eder.

Adım 2: Pozitif test
it('admin kan se användarlistan', async () => {
  const admin = await loggedIn('admin');
  const response = await admin.get('/admin/users').expect(200);
  expect(response.text).toContain('bob@example.test');
});
Adım 3: Testleri çalıştır
npm test

İki test de yeşil olur, çünkü SecureHub’da burada zaten doğru bir kontrol var.

Adım 4: Testin kırmızı olabileceğini kanıtla

Yeşil bir test, ancak kırmızı olabiliyorsa değerlidir. Bu yüzden kontrolü geçici olarak zayıflatmayı dene. src/routes/admin.ts dosyasını aç ve şu satırı bul:

if (request.user.role !== 'admin') {

Bunu geçici olarak yalnızca sıradan kullanıcıları durduran bir kontrole değiştir:

if (request.user.role === 'user') {

npm test’i yeniden çalıştır. Şimdi negatif test kırmızı olur:

× support kan inte se användarlistan
Error: expected 403 "Forbidden", got 200 "OK"

Yani test, support’un birdenbire sayfaya erişebildiğini yakaladı. Satırı geri değiştir ve testleri yeniden çalıştır; her şey yeşil olur.

Geri değiştirmeyi unutma. Dosyayı geri yüklemek için git checkout src/routes/admin.ts de çalıştırabilirsin.

Labda aynı şeyi ters yönde yaparsın. Orada kod zaten açıklıdır, yani negatif testin hemen kırmızı olmalı. Sonra eksikliği giderirsin ve testin yeşile döndüğünü görürsün.

6. İyi bir güvenlik testi neyi yapar?
Davranışı dışarıdan test et. Bir saldırganın yapacağı gibi bir HTTP isteği yap; içsel bir işlevi test etme. Böylece kodu yeniden yazsan bile test geçerli kalır.
Durum kodundan fazlasını kontrol et. Hassas verinin yanıtta görünmediğini de not.toContain ile kontrol et.
Doğru kişilerle test et. Sahip, başka bir kullanıcı ve farklı roller farklı yanıtlar alabilir.
Kural başına bir test, net bir adla. “support kan inte se användarlistan” test kırmızı olduğunda neyin yanlış gittiğini hemen söyler.
Test veri değiştiriyorsa benzersiz değerler kullan. Tüm testler aynı veritabanını paylaşır. Testin bir yorum kaydediyorsa başka hiçbir yerde olmayan bir metin kullan; böylece başka bir test onu yanlışlıkla bulmaz.
Uç durumları (edge cases) düşün. Var olmayan bir ID, yanlış biçimli bir ID veya aynı veriye ulaşmanın başka bir yolu olursa ne olur?

Birkaç maddeyi kullanan bir örnek:

it('bob kan inte kommentera alices ärende', async () => {
  const bob = await loggedIn('bob');
  await bob
    .post('/tickets/101/comments')
    .type('form')
    .send({ body: 'Kommentar från Bob 7f3a' })
    .expect(403);

  const alice = await loggedIn('alice');
  const ticket = await alice.get('/tickets/101').expect(200);
  expect(ticket.text).not.toContain('Kommentar från Bob 7f3a');
});

Test hem Bob’un reddedildiğini hem de yorumunun gerçekten kaydedilmediğini kontrol eder. “7f3a” metni yorumu benzersiz kılar.

7. Sık yapılan hatalar
Test hiç kırmızı olmamış. O zaman doğru şeyi test edip etmediğini bilemezsin.
Test yanlış kullanıcı olarak giriş yapıyor. Her testte kim olarak giriş yaptığını kontrol et.
Yalnızca durum kodu kontrol ediliyor. Yanıt yanlış içerikle 200 olabilir ya da yine de veri sızdıran bir hata olabilir.
Yalnızca negatif testler var. O zaman işlevi tamamen kapatan bir düzeltmeyi fark etmezsin.
Daha fazla oku

Kaynakların çoğu İngilizce.

📘 Vitest – Getting Started SecureHub’ın kullandığı test çerçevesinin dokümantasyonu.

📘 Supertest Testlerde uygulamaya HTTP istekleri gönderen kütüphane.

📘 Martin Fowler – Test Driven Development Kırmızı, yeşil, yeniden düzenle’nin kısa ve klasik açıklaması.

🧪 OWASP Web Security Testing Guide Web uygulamalarının güvenliğinin nasıl test edileceğine dair kapsamlı bir rehber.`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=34b72983-8036-4156-a5d5-219dcbf7120e&drawerTab=module`}],kaynaklar:[{tur:`disco`,yol:`/workspace/disco/cyber-v05-introduktion.md`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=35944a18-4f59-446c-b8d8-d3ec99e90ca2&drawerTab=module`,tarih:`2026-12-03`},{tur:`disco`,yol:`/workspace/disco/cyber-v05-kursmaterial-securehub.md`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=61c0b1b7-8afa-433b-9f78-47eb2db65538&drawerTab=module`,tarih:`2026-12-03`},{tur:`disco`,yol:`/workspace/disco/cyber-v05-uppgifter.md`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=df3a8da1-5207-4f41-a06b-6d9249984032&drawerTab=module`,tarih:`2026-12-03`},{tur:`disco`,yol:`/workspace/disco/cyber-v05-om-examinationen.md`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=6037d6df-0d30-489b-a20e-39a46ac9f7d6&drawerTab=module`,tarih:`2026-12-03`},{tur:`disco`,yol:`/workspace/disco/cyber-v05-deepdive-broken-access-control.md`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=004dcc08-c8fa-4985-9cc7-204d6b131f20&drawerTab=module`,tarih:`2026-12-03`},{tur:`disco`,yol:`/workspace/disco/cyber-v05-deepdive-testning-tdd.md`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=34b72983-8036-4156-a5d5-219dcbf7120e&drawerTab=module`,tarih:`2026-12-03`},{tur:`disco`,yol:`/workspace/disco/cyber-v05-forberedelser-installera-verktygen.md`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=dfd838b7-a16a-40ad-a479-77dedf513c78`,tarih:`2026-12-03`}],eksik:!0,eksikNot:`Metin tamam. Eksik: Cyber “Examination” koleksiyonu ve Kursplan/betygskriterier sayfaları; oturum kayıtları (Inspelningar).`},"cyber-v6":{icerik:[{tip:`metin`,baslik:`Disco · Introduktion och läromål / Giriş ve öğrenme hedefleri`,sv:`Introduktion och läromål

Dags att dra igång!

Förra veckan såg vi vad som händer när servern inte kontrollerar vem som frågar. Den här veckan handlar om vad som händer när servern inte skiljer på data och kod.

När text från en användare klistras in direkt i en SQL-fråga eller i en HTML-sida kan texten börja tolkas som instruktioner. Det ligger bakom två av de mest kända sårbarheterna: SQL injection och Cross-Site Scripting (XSS). Du lär dig att välja rätt skydd för rätt sammanhang: Parameterisering för SQL och output encoding för HTML.

Läromål för veckan

✓ Förklara varför injection uppstår när data och kod blandas ihop.

✓ Hitta och åtgärda SQL injection med parameteriserade frågor.

✓ Förklara varför parametrar fungerar för värden men inte för frågans struktur, och när du behöver en allowlist (en lista över tillåtna värden) i stället.

✓ Hitta och åtgärda XSS med output encoding, och förklara varför validering av indata inte räcker ensamt.

✓ Skriva tester som visar både att attacken stoppas och att vanlig funktion finns kvar.

Inför veckan: Du behöver inte installera något nytt. Fortsätt med SecureHub i samma mapp som förra veckan.`,tr:`Giriş ve öğrenme hedefleri

Hadi başlayalım!

Geçen hafta sunucunun soranın kim olduğunu kontrol etmediğinde ne olduğunu gördük. Bu hafta, sunucunun veri ile kodu birbirinden ayırmadığında ne olduğuyla ilgili.

Bir kullanıcının metni doğrudan bir SQL sorgusuna ya da bir HTML sayfasına yapıştırıldığında, metin talimat olarak yorumlanmaya başlayabilir. Bu, en bilinen iki zafiyetin arkasında yatar: SQL injection ve Cross-Site Scripting (XSS). Doğru bağlam için doğru korumayı seçmeyi öğrenirsin: SQL için parametreleştirme, HTML için output encoding.

Haftanın öğrenme hedefleri

✓ Veri ile kod birbirine karıştığında injection’ın neden ortaya çıktığını açıklamak.

✓ SQL injection’ı parametreli sorgularla bulmak ve gidermek.

✓ Parametrelerin neden değerler için çalıştığını ama sorgunun yapısı için çalışmadığını ve bunun yerine ne zaman bir allowlist’e (izin verilen değerler listesi) ihtiyaç duyulduğunu açıklamak.

✓ XSS’i output encoding ile bulmak ve gidermek ve girdi doğrulamasının tek başına neden yetmediğini açıklamak.

✓ Hem saldırının durdurulduğunu hem de olağan işlevin yerinde kaldığını gösteren testler yazmak.

Haftaya girerken: Yeni bir şey kurman gerekmiyor. SecureHub ile geçen haftayla aynı klasörde devam et.`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=7bfe4688-5154-46d4-aab8-e28377d823e7&drawerTab=module`},{tip:`metin`,baslik:`Disco · Kursmaterial / Kurs materyali`,sv:`Kursmaterial

📚 Kursmaterial
1. Session 3 – SQL injection

Tisdag 27 oktober kl. 13.00–15.00

Genomgång av förra veckans labb, hur SQL injection fungerar och varför parameteriserade frågor löser problemet. Vi tittar också på var gränsen går: Parametrar skyddar värden men inte frågans struktur, som kolumnnamn och sorteringsordning. Live-demo följt av labb i SecureHub.

Inspelningen och presentationen läggs upp under Inspelningar efter sessionen.

2. Session 4 – Input, output och XSS

Torsdag 29 oktober kl. 13.00–15.00

Genomgång av SQL-labben, skillnaden mellan att validera indata och att koda utdata, och hur XSS uppstår när text från en användare tolkas som HTML. Live-demo följt av labb i SecureHub.

Inspelningen och presentationen läggs upp under Inspelningar efter sessionen.`,tr:`Kurs materyali

📚 Kurs materyali
1. Oturum 3 – SQL injection

Salı 27 Ekim, 13.00–15.00

Geçen haftanın labının gözden geçirilmesi, SQL injection’ın nasıl çalıştığı ve parametreli sorguların sorunu neden çözdüğü. Sınırın nerede olduğuna da bakıyoruz: Parametreler değerleri korur ama sütun adları ve sıralama düzeni gibi sorgunun yapısını korumaz. Canlı demo, ardından SecureHub’da lab.

Kayıt ve sunum, oturumdan sonra Kayıtlar (Inspelningar) bölümüne yüklenir.

2. Oturum 4 – Input, output ve XSS

Perşembe 29 Ekim, 13.00–15.00

SQL labının gözden geçirilmesi, girdiyi doğrulamak ile çıktıyı kodlamak arasındaki fark ve bir kullanıcının metni HTML olarak yorumlandığında XSS’in nasıl ortaya çıktığı. Canlı demo, ardından SecureHub’da lab.

Kayıt ve sunum, oturumdan sonra Kayıtlar (Inspelningar) bölümüne yüklenir.`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=6cddfbb8-e32f-44d3-9ab3-1d312f0ca0fb&drawerTab=module`},{tip:`metin`,baslik:`Disco · Uppgifter / Görevler`,sv:`Uppgifter

Veckans uppgifter
✅ 1. Labb: SQL injection i SecureHub

Påbörjas under session 3 och slutförs på egen hand

I SecureHub kan supportpersonal söka bland alla ärenden. Din uppgift är att ta reda på om söktermen bara används som sökord, eller om den kan ändra själva SQL-frågan.

Fullständiga instruktioner finns i filen labs/week-02-input-injection.md i SecureHub (övning A).

Arbeta enligt modellen:

Identifiera: Hur byggs sökfrågan i koden? Jämför searchTickets() med searchTicketsForUser() i src/repositories/tickets.ts. Varför är den ena säker men inte den andra?
Påvisa: Logga in som Sara Support och sök på ett ord som inte finns, så att du får noll träffar. Försök sedan bygga en sökterm som börjar med samma ord men ändå visar alla ärenden.
Åtgärda: Skriv om frågan så att söktermen alltid behandlas som ett värde och aldrig kan ändra SQL-strukturen.
Verifiera: Skriv ett test som visar att din sökterm från steg 2 inte längre visar alla ärenden, och ett test som visar att en vanlig sökning fortfarande fungerar.

Tips: Fundera på vad en apostrof (') gör när söktermen klistras in i SQL-frågan. Vi visar ett exempel under session 3.

✅ 2. Labb: XSS i kommentarer

Påbörjas under session 4 och slutförs på egen hand

I SecureHub kan man kommentera ärenden. Din uppgift är att ta reda på om en kommentar visas som text eller tolkas som HTML.

Fullständiga instruktioner finns i samma fil, labs/week-02-input-injection.md (övning B).

Arbeta enligt modellen:

Identifiera: Följ kommentaren från formuläret, via databasen, till sidan som visar ärendet. Var blir texten till HTML?
Påvisa: Skriv en kommentar med ofarlig HTML som bara ändrar utseendet, till exempel <b>fet text</b>. Blir texten fet?
Åtgärda: Se till att kommentaren kodas när den skrivs ut, så att den visas som text och inte som ny HTML.
Verifiera: Skriv ett test som visar att HTML-tecken i en kommentar visas som text, och ett test som visar att en vanlig kommentar fortfarande sparas och visas.

Tips: SecureHub använder mallspråket EJS. Ta reda på vilka sätt det finns att skriva ut ett värde i en EJS-mall och vad skillnaden är.

Reflektera: Både SQL injection och XSS handlar om att data tolkas som kod. Varför använder vi olika skydd för dem?

Inlämning? Labbarna lämnas inte in. Vi går igenom lösningar och vanliga fallgropar i början av nästa session.

✅ 3. Inför examinationen
Läs sidan Om examinationen i vecka 5, om du inte redan har gjort det.
Håll utkik efter en inbjudan från GitHub via e-post i början av kursvecka 3. Den gäller ditt examinationsrepo. Acceptera den inom 7 dagar, annars löper den ut.`,tr:`Görevler

Haftanın görevleri
✅ 1. Lab: SecureHub’da SQL injection

Oturum 3 sırasında başlanır ve kendi başına tamamlanır

SecureHub’da destek personeli tüm talepler arasında arama yapabilir. Görevin, arama teriminin yalnızca arama sözcüğü olarak mı kullanıldığını, yoksa SQL sorgusunun kendisini değiştirebilip değiştirmediğini öğrenmek.

Tam yönergeler SecureHub içindeki labs/week-02-input-injection.md dosyasında (alıştırma A).

Modele göre çalış:

Tanımla: Arama sorgusu kodda nasıl kuruluyor? src/repositories/tickets.ts içindeki searchTickets() ile searchTicketsForUser() işlevlerini karşılaştır. Biri neden güvenli, diğeri değil?
Göster: Sara Support olarak giriş yap ve var olmayan bir sözcük ara; sıfır sonuç al. Sonra aynı sözcükle başlayan ama yine de tüm talepleri gösteren bir arama terimi kurmayı dene.
Düzelt: Sorguyu, arama terimi her zaman bir değer olarak ele alınacak ve SQL yapısını asla değiştiremeyecek şekilde yeniden yaz.
Doğrula: 2. adımdaki arama teriminin artık tüm talepleri göstermediğini gösteren bir test ve olağan bir aramanın hâlâ çalıştığını gösteren bir test yaz.

İpucu: Arama terimi SQL sorgusuna yapıştırıldığında bir kesme işaretinin (') ne yaptığını düşün. Oturum 3’te bir örnek gösteriyoruz.

✅ 2. Lab: Yorumlarda XSS

Oturum 4 sırasında başlanır ve kendi başına tamamlanır

SecureHub’da taleplere yorum yapılabilir. Görevin, bir yorumun metin olarak mı gösterildiğini yoksa HTML olarak mı yorumlandığını öğrenmek.

Tam yönergeler aynı dosyada, labs/week-02-input-injection.md (alıştırma B).

Modele göre çalış:

Tanımla: Yorumu formdan, veritabanı üzerinden, talebi gösteren sayfaya kadar takip et. Metin nerede HTML’e dönüşüyor?
Göster: Yalnızca görünümü değiştiren zararsız HTML ile bir yorum yaz, örneğin <b>kalın metin</b>. Metin kalın oluyor mu?
Düzelt: Yorumun yazdırılırken kodlandığından emin ol; böylece yeni HTML olarak değil metin olarak gösterilir.
Doğrula: Bir yorumdaki HTML karakterlerinin metin olarak gösterildiğini gösteren bir test ve olağan bir yorumun hâlâ kaydedilip gösterildiğini gösteren bir test yaz.

İpucu: SecureHub, EJS şablon dilini kullanır. Bir EJS şablonunda bir değeri yazdırmanın hangi yolları olduğunu ve aralarındaki farkın ne olduğunu öğren.

Düşün: Hem SQL injection hem XSS, verinin kod olarak yorumlanmasıyla ilgilidir. Neden ikisi için farklı korumalar kullanıyoruz?

Teslim? Labs teslim edilmez. Çözümleri ve sık düşülen tuzakları bir sonraki oturumun başında gözden geçiriyoruz.

✅ 3. Sınava hazırlık
5. haftadaki Sınav hakkında (Om examinationen) sayfasını, henüz okumadıysan oku.
Kurs haftası 3’ün başında e-postayla GitHub’dan bir davet gelmesini bekle. Bu, sınav reposu içindir. 7 gün içinde kabul et, aksi halde süresi dolar.`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=642ff203-160b-4927-8090-065276657821&drawerTab=module`},{tip:`metin`,baslik:`Disco · Deep-dive / Derinleşme`,sv:`Deep-dive: Injection och XSS

Vill du gå djupare? Injection finns med på OWASP Top 10 och omfattar både SQL injection och XSS. Här är några resurser att utforska. De flesta är på engelska.

📘 OWASP Top 10:2025 – A05 Injection Beskrivning av riskkategorin, med både SQL injection och XSS.

📘 OWASP SQL Injection Prevention Cheat Sheet Hur parameteriserade frågor fungerar, och vad du gör med delar som inte kan parameteriseras, som kolumnnamn och sorteringsordning.

📘 OWASP Cross Site Scripting Prevention Cheat Sheet Hur du kodar utdata för olika sammanhang i HTML.

🧪 PortSwigger Web Security Academy – SQL injection Gratis interaktiva labbar där du övar på att hitta SQL injection.

🧪 PortSwigger Web Security Academy – Cross-site scripting Gratis interaktiva labbar om olika typer av XSS.`,tr:`Derinleşme: Injection ve XSS

Daha derine inmek ister misin? Injection, OWASP Top 10’da yer alır ve hem SQL injection’ı hem XSS’i kapsar. İşte keşfedebileceğin bazı kaynaklar. Çoğu İngilizce.

📘 OWASP Top 10:2025 – A05 Injection Risk kategorisinin, hem SQL injection hem XSS ile birlikte açıklaması.

📘 OWASP SQL Injection Prevention Cheat Sheet Parametreli sorguların nasıl çalıştığı ve sütun adları ile sıralama düzeni gibi parametreleştirilemeyen parçalarla ne yapılacağı.

📘 OWASP Cross Site Scripting Prevention Cheat Sheet HTML’deki farklı bağlamlar için çıktının nasıl kodlanacağı.

🧪 PortSwigger Web Security Academy – SQL injection SQL injection bulma alıştırması yapabileceğin ücretsiz interaktif labs.

🧪 PortSwigger Web Security Academy – Cross-site scripting Farklı XSS türleri hakkında ücretsiz interaktif labs.`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=18b1eac1-0b11-4d42-9066-194e4d5642bc&drawerTab=module`},{tip:`link`,baslik:`Inspelning · Torsdag 29 oktober — Input, output & XSS`,sv:`Torsdag 29 oktober — Input, output & XSS. mp4 inte fångad än. Länk till samlingen Inspelningar.`,tr:`Torsdag 29 oktober — Input, output & XSS. mp4 henüz alınmadı. Inspelningar koleksiyonuna bağlantı.`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/collection/Q29sbGVjdGlvbjozODI1Mw==`},{tip:`link`,baslik:`Inspelning · Tisdag 27 oktober — Injections`,sv:`Tisdag 27 oktober — Injections. mp4 inte fångad än. Länk till samlingen Inspelningar.`,tr:`Tisdag 27 oktober — Injections. mp4 henüz alınmadı. Inspelningar koleksiyonuna bağlantı.`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/collection/Q29sbGVjdGlvbjozODI1Mw==`}],kaynaklar:[{tur:`disco`,yol:`/workspace/disco/cyber-v06-introduktion.md`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=7bfe4688-5154-46d4-aab8-e28377d823e7&drawerTab=module`,tarih:`2026-12-03`},{tur:`disco`,yol:`/workspace/disco/cyber-v06-kursmaterial.md`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=6cddfbb8-e32f-44d3-9ab3-1d312f0ca0fb&drawerTab=module`,tarih:`2026-12-03`},{tur:`disco`,yol:`/workspace/disco/cyber-v06-uppgifter.md`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=642ff203-160b-4927-8090-065276657821&drawerTab=module`,tarih:`2026-12-03`},{tur:`disco`,yol:`/workspace/disco/cyber-v06-deepdive-injection-xss.md`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=18b1eac1-0b11-4d42-9066-194e4d5642bc&drawerTab=module`,tarih:`2026-12-03`},{tur:`disco`,yol:`/workspace/disco/recordings.md`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/collection/Q29sbGVjdGlvbjozODI1Mw==`,tarih:`2026-12-07`,not:`Kısmi Inspelningar listesi`}]},"cyber-v7":{icerik:[{tip:`metin`,baslik:`Disco · Introduktion och läromål / Giriş ve öğrenme hedefleri`,sv:`Introduktion och läromål

Dags att dra igång!

Hittills har vi tittat på vem som får se vad, och på data som blir kod. Den här veckan handlar om identitet: Hur appen vet vem du är, och vad som händer när den litar för mycket på det klienten skickar.

Vi börjar med autentisering och sessioner: Hur du loggas in, hur servern kommer ihåg vem du är, och hur utloggning ska fungera. Sedan tittar vi på en lömsk brist som kallas mass assignment, där ett fält som klienten skickar kan ändra något det inte borde, till exempel din egen roll. Det kan leda till privilegieeskalering, att en vanlig användare gör sig själv till admin.

Läromål för veckan

✓ Förklara hur en applikation etablerar och upprätthåller användaridentitet med sessioner.

✓ Beskriva sessionsflödet: Hur en session skapas vid inloggning, används vid varje begäran och ogiltigförklaras vid utloggning.

✓ Förklara varför klienten aldrig är en säkerhetsgräns.

✓ Hitta och åtgärda mass assignment, så att klienten inte kan ändra känsliga fält som roll.

✓ Skriva tester som visar att en privilegieeskalering stoppas och att normal funktion finns kvar.

Inför veckan: Du behöver inte installera något nytt. Fortsätt med SecureHub i samma mapp som tidigare.`,tr:`Giriş ve öğrenme hedefleri

Hadi başlayalım!

Şimdiye kadar kimin neyi görebileceğine ve kod haline gelen veriye baktık. Bu hafta kimlikle ilgili: Uygulama kim olduğunu nasıl bilir ve istemcinin gönderdiğine fazla güvendiğinde ne olur.

Kimlik doğrulama ve oturumlarla başlıyoruz: Nasıl giriş yaparsın, sunucu kim olduğunu nasıl hatırlar ve çıkış nasıl çalışmalı. Sonra mass assignment denen sinsi bir eksikliğe bakıyoruz; burada istemcinin gönderdiği bir alan, değiştirmemesi gereken bir şeyi değiştirebilir, örneğin kendi rolünü. Bu, ayrıcalık yükseltmeye, yani sıradan bir kullanıcının kendini admin yapmasına yol açabilir.

Haftanın öğrenme hedefleri

✓ Bir uygulamanın oturumlarla kullanıcı kimliğini nasıl kurduğunu ve sürdürdüğünü açıklamak.

✓ Oturum akışını anlatmak: Oturum girişte nasıl oluşturulur, her istekte nasıl kullanılır ve çıkışta nasıl geçersiz kılınır.

✓ İstemcinin neden asla bir güvenlik sınırı olmadığını açıklamak.

✓ Mass assignment’ı bulmak ve gidermek; böylece istemci rol gibi hassas alanları değiştiremez.

✓ Bir ayrıcalık yükseltmenin durdurulduğunu ve normal işlevin yerinde kaldığını gösteren testler yazmak.

Haftaya girerken: Yeni bir şey kurman gerekmiyor. SecureHub ile daha önceki klasörde devam et.`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=8a600c24-c9f3-4baa-9751-ce65180d742f&drawerTab=module`},{tip:`metin`,baslik:`Disco · Kursmaterial / Kurs materyali`,sv:`Kursmaterial

📚 Kursmaterial
1. Session 5 – Autentisering, digital identitet och sessionshantering

Tisdag 3 november kl. 13.00–15.00

Hur inloggning och sessioner fungerar, vad servern litar på vid varje begäran, och hur en session ska ogiltigförklaras vid utloggning. Genomgång följt av praktisk utforskning av sessionsflödet i SecureHub.

Inspelningen och presentationen läggs upp under Inspelningar efter sessionen.

2. Session 6 – Klientdata, mass assignment och privilegieeskalering

Torsdag 5 november kl. 13.00–15.00

Varför klienten aldrig är en säkerhetsgräns, hur mass assignment uppstår i kod, och hur man skyddar känsliga fält med en explicit tillåten fältmängd. Live-demo följt av labb i SecureHub.

Inspelningen och presentationen läggs upp under Inspelningar efter sessionen.`,tr:`Kurs materyali

📚 Kurs materyali
1. Oturum 5 – Kimlik doğrulama, dijital kimlik ve oturum yönetimi

Salı 3 Kasım, 13.00–15.00

Girişin ve oturumların nasıl çalıştığı, sunucunun her istekte neye güvendiği ve bir oturumun çıkışta nasıl geçersiz kılınması gerektiği. Gözden geçirme, ardından SecureHub’da oturum akışının pratik keşfi.

Kayıt ve sunum, oturumdan sonra Kayıtlar (Inspelningar) bölümüne yüklenir.

2. Oturum 6 – İstemci verisi, mass assignment ve ayrıcalık yükseltme

Perşembe 5 Kasım, 13.00–15.00

İstemcinin neden asla bir güvenlik sınırı olmadığı, mass assignment’ın kodda nasıl ortaya çıktığı ve hassas alanların açık bir izinli alan kümesiyle nasıl korunacağı. Canlı demo, ardından SecureHub’da lab.

Kayıt ve sunum, oturumdan sonra Kayıtlar (Inspelningar) bölümüne yüklenir.`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=35654bea-73f2-4d52-b27a-d38e49741c63&drawerTab=module`},{tip:`metin`,baslik:`Disco · Uppgifter / Görevler`,sv:`Uppgifter

Veckans uppgifter
✅ 1. Utforska sessionen

Under och efter session 5

Innan vi ändrar något ska du förstå hur identiteten fungerar i SecureHub.

Logga in och logga sedan ut. Försök därefter öppna /dashboard. Vad händer, och varför?
Öppna src/auth/middleware.ts. Var hämtas den inloggade användaren och rollen? Kommer de från sessionen eller från databasen?

Skriv ned i en mening: Vad litar servern på vid varje begäran, och vad kommer från klienten?

Titta gärna på det befintliga testet i tests/functional/app.test.ts som kontrollerar att utloggning ogiltigförklarar sessionen.

Inlämning? Den här uppgiften lämnas inte in. Den förbereder dig för labben i session 6.

✅ 2. Labb: Mass assignment i profilen

Påbörjas under session 6 och slutförs på egen hand

I SecureHub kan en inloggad användare ändra sitt visningsnamn på profilsidan. Din uppgift är att ta reda på om klienten kan ändra mer än så.

Fullständiga instruktioner finns i filen labs/week-03-identity.md i SecureHub.

Arbeta enligt modellen:

Identifiera: Öppna src/routes/profile.ts och uppdateringskoden i src/repositories/users.ts. Vilka fält skrivs till databasen? Formuläret visar bara visningsnamnet, men vilka fält kan en klient skicka utöver det?
Påvisa: Logga in som Alice, en vanlig användare. Skicka en profiluppdatering som förutom visningsnamnet även innehåller role=admin, till exempel med webbläsarens utvecklarverktyg eller i ett test. Öppna sedan /admin/users. Vad händer?
Åtgärda: Se till att servern bara skriver de fält som faktiskt ska vara skrivbara. Använd en explicit tillåten fältmängd, så att role aldrig kan sättas av klienten.

Verifiera: Skriv ett test som visar att ett försök att ändra rollen inte ger åtkomst till adminsidan, och ett test som visar att visningsnamnet fortfarande går att ändra.

Tips: Det finns två uppdateringsfunktioner i src/repositories/users.ts. Den ena är redan säker. Jämför dem, precis som du gjorde med sökfunktionerna förra veckan.

Reflektera: Rollen läses från databasen vid varje begäran, vilket är rätt. Varför blir mass assignment då så allvarligt?
Inlämning? Labben lämnas inte in. Vi går igenom lösningen i början av nästa session.
✅ 3. Inför examinationen

Den här veckan, kursvecka 3, får du ditt examinationsrepo.

Acceptera inbjudan från GitHub via e-post inom 7 dagar.
Du kan nu börja med område A och B, som bygger på behörighetskontroll (vecka 5) och SQL-struktur (vecka 6).

Dagens ämne, att klienten inte är en säkerhetsgräns, är direkt användbart i område A och C.`,tr:`Görevler

Haftanın görevleri
✅ 1. Oturumu keşfet

Oturum 5 sırasında ve sonrasında

Bir şeyi değiştirmeden önce SecureHub’da kimliğin nasıl çalıştığını anlamalısın.

Giriş yap ve sonra çıkış yap. Ardından /dashboard sayfasını açmayı dene. Ne oluyor ve neden?
src/auth/middleware.ts dosyasını aç. Oturum açmış kullanıcı ve rol nereden alınıyor? Oturumdan mı yoksa veritabanından mı geliyor?

Tek cümleyle yaz: Sunucu her istekte neye güveniyor ve istemciden ne geliyor?

tests/functional/app.test.ts içinde çıkışın oturumu geçersiz kıldığını kontrol eden mevcut teste de bak.

Teslim? Bu görev teslim edilmez. Seni oturum 6’daki laba hazırlar.

✅ 2. Lab: Profilde mass assignment

Oturum 6 sırasında başlanır ve kendi başına tamamlanır

SecureHub’da oturum açmış bir kullanıcı profil sayfasında görünen adını değiştirebilir. Görevin, istemcinin bundan fazlasını değiştirip değiştiremeyeceğini öğrenmek.

Tam yönergeler SecureHub içindeki labs/week-03-identity.md dosyasında.

Modele göre çalış:

Tanımla: src/routes/profile.ts ve src/repositories/users.ts içindeki güncelleme kodunu aç. Veritabanına hangi alanlar yazılıyor? Form yalnızca görünen adı gösteriyor, ama bunun ötesinde istemci hangi alanları gönderebilir?
Göster: Sıradan bir kullanıcı olan Alice olarak giriş yap. Görünen adın yanı sıra role=admin da içeren bir profil güncellemesi gönder; örneğin tarayıcının geliştirici araçlarıyla ya da bir testte. Sonra /admin/users sayfasını aç. Ne oluyor?
Düzelt: Sunucunun yalnızca gerçekten yazılabilir olması gereken alanları yazdığından emin ol. Açık bir izinli alan kümesi kullan; böylece role istemci tarafından asla ayarlanamaz.

Doğrula: Rolü değiştirme girişiminin admin sayfasına erişim vermediğini gösteren bir test ve görünen adın hâlâ değiştirilebildiğini gösteren bir test yaz.

İpucu: src/repositories/users.ts içinde iki güncelleme işlevi var. Biri zaten güvenli. Geçen hafta arama işlevleriyle yaptığın gibi karşılaştır.

Düşün: Rol her istekte veritabanından okunuyor, ki bu doğru. O halde mass assignment neden bu kadar ciddi?
Teslim? Lab teslim edilmez. Çözümü bir sonraki oturumun başında gözden geçiriyoruz.
✅ 3. Sınava hazırlık

Bu hafta, kurs haftası 3, sınav reponu alırsın.

E-postayla GitHub’dan gelen daveti 7 gün içinde kabul et.
Artık yetki kontrolüne (5. hafta) ve SQL yapısına (6. hafta) dayanan A ve B alanlarına başlayabilirsin.

Bugünün konusu, yani istemcinin bir güvenlik sınırı olmaması, A ve C alanlarında doğrudan işe yarar.`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=29305905-d229-4173-8394-0ce031b398c1&drawerTab=module`},{tip:`metin`,baslik:`Disco · Självstudier / Bireysel çalışma`,sv:`(NOTE: drawer text only; the page also embeds an interactive widget — quiz/Sabotören — whose content is not in the page text.)

Självstudier: Vem litar servern på?

Den här veckan övar du på hur SecureHub identifierar användaren, hanterar sessioner och avgör vilka uppgifter servern kan lita på.

Börja med quizet, fortsätt med Sabotören och avsluta med kodgranskning och reflektion. Gör övningarna mellan torsdag och tisdag. Räkna med 3–5 timmar.

Frivilligt men rekommenderat. Inget lämnas in och inget betygsätts.

Spara dina labbändringar med Git innan du börjar med Sabotören, så att du kan återställa koden mellan övningarna.

Vill du ha mer plats? Öppna vecka 7 i helskärm.

Framstegen sparas i webbläsaren för det visningsläge du väljer. Fortsätt i samma läge nästa gång.

Fastnar du? Skriv i #cyber-for-devs-fall-2026 på Slack, eller ta med frågan till tisdag.`,tr:`Bireysel çalışma: Sunucu kime güvenir?

Bu hafta SecureHub’ın kullanıcıyı nasıl tanımladığını, oturumları nasıl yönettiğini ve sunucunun hangi bilgilere güvenebileceğine nasıl karar verdiğini alıştırıyorsun.

Quiz ile başla, Sabotör (Sabotören) ile devam et ve kod incelemesi ile düşünmeyle bitir. Alıştırmaları perşembe ile salı arasında yap. 3–5 saat hesapla.

İsteğe bağlı ama önerilir. Hiçbir şey teslim edilmez ve not verilmez.

Sabotör’e başlamadan önce lab değişikliklerini Git ile kaydet; böylece alıştırmalar arasında kodu geri yükleyebilirsin.

Daha fazla yer ister misin? 7. haftayı tam ekranda aç.

İlerleme, seçtiğin görüntüleme modu için tarayıcıda saklanır. Bir sonraki sefer aynı modda devam et.

Takıldın mı? Slack’te #cyber-for-devs-fall-2026 kanalına yaz ya da soruyu salıya getir.`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=98f180f9-892b-4f0b-bffc-1255e1006334&drawerTab=module`},{tip:`metin`,baslik:`Disco · Deep-dive / Derinleşme`,sv:`Deep-dive: Identitet och klientdata

Vill du gå djupare? Autentisering och behörighet ligger högt på OWASP Top 10. Här är några resurser att utforska. De flesta är på engelska.

📘 OWASP Top 10:2025 – A07 Authentication Failures Riskkategorin om autentisering och sessionshantering.

📘 OWASP Top 10:2025 – A01 Broken Access Control Mass assignment och privilegieeskalering hör hit.

📘 OWASP Session Management Cheat Sheet Praktiska rekommendationer för hur sessioner skapas, används och ogiltigförklaras.

📘 OWASP Mass Assignment Cheat Sheet Hur man skyddar sig genom att tillåta bara utvalda fält.

🧪 PortSwigger Web Security Academy – Authentication Gratis interaktiva labbar om brister i autentisering.

🧪 PortSwigger Web Security Academy – Access control Interaktiva labbar, bland annat om privilegieeskalering.`,tr:`Derinleşme: Kimlik ve istemci verisi

Daha derine inmek ister misin? Kimlik doğrulama ve yetki, OWASP Top 10’da üst sıralarda yer alır. İşte keşfedebileceğin bazı kaynaklar. Çoğu İngilizce.

📘 OWASP Top 10:2025 – A07 Authentication Failures Kimlik doğrulama ve oturum yönetimiyle ilgili risk kategorisi.

📘 OWASP Top 10:2025 – A01 Broken Access Control Mass assignment ve ayrıcalık yükseltme buraya aittir.

📘 OWASP Session Management Cheat Sheet Oturumların nasıl oluşturulacağı, kullanılacağı ve geçersiz kılınacağı konusunda pratik öneriler.

📘 OWASP Mass Assignment Cheat Sheet Yalnızca seçilmiş alanlara izin vererek nasıl korunulacağı.

🧪 PortSwigger Web Security Academy – Authentication Kimlik doğrulamadaki eksiklikler üzerine ücretsiz interaktif labs.

🧪 PortSwigger Web Security Academy – Access control Ayrıcalık yükseltme dahil olmak üzere interaktif labs.`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=99125ac7-48ab-42e5-967f-bafda9740b04&drawerTab=module`},{tip:`metin`,baslik:`Disco quiz-sayfası · 02 · Sabotören / 02 · Sabotör`,sv:`02 · Sabotören (1,5–2,5 timmar)

Nästa sprint ska teamet skriva om inloggningen. Din teamlead säger: *"Innan någon rör koden vill jag ha tester som skriker om vi råkar ta sönder säkerheten."*

Sessionshanteringen i SecureHub är faktiskt bra. Din uppgift är att **låsa fast** det som är bra med tester, och sedan **sabotera koden** för att bevisa att testerna fungerar. Ett säkerhetstest är bara värt något om det kan bli rött.

Arbeta i din vanliga SecureHub-mapp. Lägg nya tester sist i \`tests/functional/app.test.ts\`, innanför den sista \`});\`. Granska dina ändringar med \`git status\` och \`git diff\` och committa det labbarbete du vill behålla innan du börjar. Då kan du återställa sabotagen utan att förlora dina tidigare lösningar. Skapa sedan en egen gren:

\`\`\`
git switch -c sjalvstudier-vecka-7
\`\`\`

Kör \`npm test\` före ändringarna och notera utgångsläget. De tre nya sessionstesterna ska gå igenom innan du saboterar koden.

### Hitta de tre egenskaperna (15 min)

Här är tre säkerhetsegenskaper som SecureHub upprätthåller i dag:

1. **Utloggning ogiltigförklarar sessionen på servern.**
2. **Inloggning ger alltid ett nytt session-id.**
3. **Rollen läses från databasen vid varje begäran.**

Hitta raden eller funktionen i koden som upprätthåller var och en. Skriv ned fil och funktion.

Ledtrådar:

- Två av dem finns i \`src/routes/auth.ts\`.

- Den tredje finns i \`src/auth/middleware.ts\`.

### Test 1: Utloggning (20–30 min)

Skriv ett test som visar att en kaka från en inloggning är **värdelös efter utloggning**, även om någon har sparat en kopia av den.

Tänk som en angripare: Du har kopierat Alices kaka. Alice loggar ut. Kommer du fortfarande in?

Ledtrådar:

- Använd \`request(server)\` i stället för \`loggedIn()\`, så att du själv har kontroll över kakan.

- Kakan finns i \`login.headers['set-cookie'][0]\`. Du behöver bara delen före första semikolonet.

- Skicka med kakan med \`.set('Cookie', cookie)\`. Gör tre anrop: Dashboard (ska fungera), logout, dashboard igen (ska skicka till /login).

### Test 2: Session fixation (30–40 min)

Skriv ett test som visar att en kaka som fanns **före** en inloggning inte blir inloggad som någon annan.

Scenario: Bob loggar in och får en kaka. Han lyckas plantera samma kaka i Alices webbläsare. Alice loggar in. Kan Bob nu använda sin gamla kaka och se Alices profil?

Ledtrådar:

- Logga in som Bob med \`request(server)\` och spara kakan, precis som i test 1.

- Logga in som Alice, men skicka med Bobs kaka med \`.set('Cookie', planted)\`.

- Spara Alices nya kaka. Kontrollera att den skiljer sig från den planterade och ger Alices profil. Den gamla kakan ska nu skickas till /login.

### Test 3: Rollen från databasen (30–40 min)

Skriv ett test som visar att en admin som **nedgraderas** förlorar åtkomst till \`/admin/users\` direkt, utan att logga ut.

Testet behöver ändra rollen direkt i databasen, och sedan återställa den så att andra tester inte påverkas.

Ledtrådar:

- Testerna använder databasen i \`process.env.DATABASE_PATH\`. Öppna den med \`better-sqlite3\`, som redan är installerat.

- Admin har id 4. Uppdatera \`role\` till \`'user'\`, gör anropet och återställ till \`'admin'\`.

- Lägg återställningen i ett \`finally\`-block, så att den körs även om testet misslyckas.

### Sabotera (20–30 min)

Nu bevisar du att testerna fungerar. Gör **ett** sabotage i taget, kör \`npm test\`, och återställ sedan koden.

**Sabotage A:** I \`logout\` i \`src/routes/auth.ts\`: Ta bort \`request.session.destroy(...)\` och gör bara \`response.redirect('/login')\`.

**Sabotage B:** I \`POST /login\`: Ta bort \`regenerate\` och sätt bara \`request.session.userId = user.id;\` följt av en redirect.

**Sabotage C:** Spara rollen i sessionen vid inloggning, och låt \`src/routes/admin.ts\` läsa rollen från sessionen i stället för från \`request.user\`.

Återställ koden mellan varje sabotage med kommandot nedan. Det återställer de två källfilerna till din senaste commit, så dina nya tester finns kvar:

\`\`\`
git restore -- src/routes/auth.ts src/routes/admin.ts
\`\`\`

Skriv ned: Vilket test blev rött av vilket sabotage? Och blev något av kursens **befintliga** tester rött?

Ledtrådar:

- Sabotage C: Skriv \`(request.session as any).role = user.role;\` efter raden som sätter \`userId\`. I admin.ts: \`(request.session as any).role !== 'admin'\`.

- Om inget test blir rött: Kontrollera att du sparade filen och att du ändrade rätt rad.`,tr:`02 · Sabotör (Sabotören) (1,5–2,5 saat)

Bir sonraki sprint’te ekip girişi (login) yeniden yazacak. Takım liderin diyor ki: *"Kimse koda dokunmadan önce, güvenliği yanlışlıkla bozarsak bağıran testler istiyorum."*

SecureHub’daki oturum yönetimi aslında iyi. Senin görevin, iyi olan şeyi testlerle **sabitlemek** ve sonra testlerin çalıştığını kanıtlamak için **kodu sabote etmek**. Bir güvenlik testi ancak kırmızı olabiliyorsa değerlidir.

Her zamanki SecureHub klasöründe çalış. Yeni testleri \`tests/functional/app.test.ts\` dosyasının sonuna, son \`});\` içine ekle. Değişikliklerini \`git status\` ve \`git diff\` ile incele ve başlamadan önce saklamak istediğin lab çalışmasını commit et. Böylece önceki çözümlerini kaybetmeden sabotajı geri alabilirsin. Sonra kendi branch’ini aç:

\`\`\`
git switch -c sjalvstudier-vecka-7
\`\`\`

Değişikliklerden önce \`npm test\` çalıştır ve başlangıç durumunu not et. Üç yeni oturum testi, kodu sabote etmeden önce geçmeli.

### Üç özelliği bul (15 dk)

İşte SecureHub’ın bugün sağladığı üç güvenlik özelliği:

1. **Çıkış (logout), oturumu sunucuda geçersiz kılar.**
2. **Giriş her zaman yeni bir session-id verir.**
3. **Rol, her istekte veritabanından okunur.**

Bunların her birini sağlayan satırı veya işlevi kodda bul. Dosyayı ve işlevi yaz.

İpuçları:

- İkisi \`src/routes/auth.ts\` içinde.

- Üçüncüsü \`src/auth/middleware.ts\` içinde.

### Test 1: Çıkış (20–30 dk)

Bir girişten alınan çerezin, biri onun bir kopyasını kaydetmiş olsa bile, **çıkıştan sonra işe yaramaz** olduğunu gösteren bir test yaz.

Bir saldırgan gibi düşün: Alice’in çerezini kopyaladın. Alice çıkış yapıyor. Hâlâ içeri girebiliyor musun?

İpuçları:

- Çerez üzerinde kontrol sende olsun diye \`loggedIn()\` yerine \`request(server)\` kullan.

- Çerez \`login.headers['set-cookie'][0]\` içinde. Yalnızca ilk noktalı virgülden önceki kısma ihtiyacın var.

- Çerezi \`.set('Cookie', cookie)\` ile gönder. Üç çağrı yap: Dashboard (çalışmalı), logout, dashboard tekrar (/login’e yönlendirmeli).

### Test 2: Session fixation (30–40 dk)

Bir girişten **önce** var olan bir çerezin, başka biri olarak giriş yapmış sayılmadığını gösteren bir test yaz.

Senaryo: Bob giriş yapıyor ve bir çerez alıyor. Aynı çerezi Alice’in tarayıcısına yerleştirmeyi başarıyor. Alice giriş yapıyor. Bob şimdi eski çerezini kullanıp Alice’in profilini görebilir mi?

İpuçları:

- Test 1’deki gibi \`request(server)\` ile Bob olarak giriş yap ve çerezi kaydet.

- Alice olarak giriş yap ama Bob’un çerezini \`.set('Cookie', planted)\` ile gönder.

- Alice’in yeni çerezini kaydet. Yerleştirilen çerezden farklı olduğunu ve Alice’in profilini verdiğini kontrol et. Eski çerez artık /login’e yönlendirilmeli.

### Test 3: Veritabanından gelen rol (30–40 dk)

Yetkisi **düşürülen** bir admin’in, çıkış yapmadan \`/admin/users\` erişimini hemen kaybettiğini gösteren bir test yaz.

Testin rolü doğrudan veritabanında değiştirmesi, sonra diğer testler etkilenmesin diye geri yüklemesi gerekir.

İpuçları:

- Testler \`process.env.DATABASE_PATH\` içindeki veritabanını kullanır. Onu zaten kurulu olan \`better-sqlite3\` ile aç.

- Admin’in id’si 4. \`role\`’ü \`'user'\` yap, çağrıyı yap ve \`'admin'\`e geri yükle.

- Geri yüklemeyi bir \`finally\` bloğuna koy; böylece test başarısız olsa bile çalışır.

### Sabote et (20–30 dk)

Şimdi testlerin çalıştığını kanıtlıyorsun. Bir seferde **bir** sabotaj yap, \`npm test\` çalıştır, sonra kodu geri yükle.

**Sabotaj A:** \`src/routes/auth.ts\` içindeki \`logout\`’ta: \`request.session.destroy(...)\` çağrısını kaldır ve sadece \`response.redirect('/login')\` yap.

**Sabotaj B:** \`POST /login\` içinde: \`regenerate\`’i kaldır ve sadece \`request.session.userId = user.id;\` yazıp ardından yönlendir.

**Sabotaj C:** Rolü girişte oturuma kaydet ve \`src/routes/admin.ts\`’nin rolü \`request.user\` yerine oturumdan okumasını sağla.

Her sabotaj arasında kodu aşağıdaki komutla geri yükle. Bu komut iki kaynak dosyayı son commit’ine döndürür; yeni testlerin kalır:

\`\`\`
git restore -- src/routes/auth.ts src/routes/admin.ts
\`\`\`

Yaz: Hangi sabotajdan hangi test kırmızı oldu? Ve kursun **mevcut** testlerinden herhangi biri kırmızı oldu mu?

İpuçları:

- Sabotaj C: \`userId\`’yi ayarlayan satırdan sonra \`(request.session as any).role = user.role;\` yaz. admin.ts’de: \`(request.session as any).role !== 'admin'\`.

- Hiçbir test kırmızı olmazsa: Dosyayı kaydettiğini ve doğru satırı değiştirdiğini kontrol et.`,url:`https://saker-kodning.pages.dev/?embed=1&week=7`},{tip:`metin`,baslik:`Disco quiz-sayfası · 04 · Extra: Prova på riktigt / 04 · Ekstra: Gerçekten dene`,sv:`04 · Extra: Prova på riktigt (30–60 minuter)
Två gratis labbar från PortSwigger Web Security Academy. Du behöver ett gratis konto. Burp Suite behövs inte: Webbläsarens utvecklarverktyg räcker.
- Lab: User role controlled by request parameter — Samma brist som snutt 2. Leta efter en kaka som avgör om du är admin.
  https://portswigger.net/web-security/access-control/lab-user-role-controlled-by-request-parameter
- Lab: User role can be modified in user profile — Mass assignment i JSON. Titta på svaret när du byter e-postadress: Vilka fält finns där?
  https://portswigger.net/web-security/access-control/lab-user-role-can-be-modified-in-user-profile
- OWASP Mass Assignment Cheat Sheet — Hur olika ramverk skyddar mot mass assignment, till exempel \`$fillable\` i Laravel och strong parameters i Rails.
  https://cheatsheetseries.owasp.org/cheatsheets/Mass_Assignment_Cheat_Sheet.html`,tr:`04 · Ekstra: Gerçekten dene (30–60 dakika)
PortSwigger Web Security Academy’den iki ücretsiz lab. Ücretsiz bir hesap gerekir. Burp Suite’e gerek yok: Tarayıcının geliştirici araçları yeter.
- Lab: User role controlled by request parameter — 2. kod parçasındaki (snutt 2) aynı eksiklik. Admin olup olmadığına karar veren bir çerez ara.
  https://portswigger.net/web-security/access-control/lab-user-role-controlled-by-request-parameter
- Lab: User role can be modified in user profile — JSON’da mass assignment. E-posta adresini değiştirdiğinde yanıta bak: Orada hangi alanlar var?
  https://portswigger.net/web-security/access-control/lab-user-role-can-be-modified-in-user-profile
- OWASP Mass Assignment Cheat Sheet — Farklı çerçevelerin mass assignment’a karşı nasıl koruduğu; örneğin Laravel’de \`$fillable\` ve Rails’te strong parameters.
  https://cheatsheetseries.owasp.org/cheatsheets/Mass_Assignment_Cheat_Sheet.html`,url:`https://saker-kodning.pages.dev/?embed=1&week=7`},{tip:`metin`,baslik:`Disco quiz-sayfası · 05 · Reflektion / 05 · Düşünme`,sv:`05 · Reflektion (10 minuter)
Svaren sparas bara i din webbläsare. Ta med en fråga till tisdagens session om något var oklart.
- Vilken av de tre sabotagen hade du inte upptäckt utan ett test? Varför?
- Tänk på en app du själv har jobbat med. Finns det något ställe där servern litar på data från klienten?
- Vad vill du fråga om på tisdag?
Sammanfattning: Sessioner och klientdata
- Sessionskakan: connect.sid pekar på en session på servern. Sessionen innehåller userId.
- Rollen hämtas per begäran: Hämta den aktuella rollen från databasen varje gång.
- Profilen använder en allowlist: Skriv bara de fält som användaren får ändra.`,tr:`05 · Düşünme (Reflektion) (10 dakika)
Cevaplar yalnızca senin tarayıcında saklanır. Bir şey belirsizse salı oturumuna bir soru getir.
- Üç sabotajdan hangisini bir test olmadan fark edemezdin? Neden?
- Kendi çalıştığın bir uygulamayı düşün. Sunucunun istemciden gelen veriye güvendiği bir yer var mı?
- Salı günü neyi sormak istiyorsun?
Özet: Oturumlar ve istemci verisi
- Oturum çerezi: connect.sid sunucudaki bir oturuma işaret eder. Oturum userId’yi içerir.
- Rol her istekte alınır: Güncel rolü her seferinde veritabanından al.
- Profil bir allowlist kullanır: Yalnızca kullanıcının değiştirebileceği alanları yaz.`,url:`https://saker-kodning.pages.dev/?embed=1&week=7`},{tip:`link`,baslik:`Inspelning · Torsdag 5 november — Klientdata och mass assignment`,sv:`Torsdag 5 november — Klientdata och mass assignment. mp4 inte fångad än. Länk till samlingen Inspelningar.`,tr:`Torsdag 5 november — Klientdata och mass assignment. mp4 henüz alınmadı. Inspelningar koleksiyonuna bağlantı.`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/collection/Q29sbGVjdGlvbjozODI1Mw==`},{tip:`link`,baslik:`Inspelning · Tisdag 3 november — Autentisering och sessioner`,sv:`Tisdag 3 november — Autentisering och sessioner. mp4 inte fångad än. Länk till samlingen Inspelningar.`,tr:`Tisdag 3 november — Autentisering och sessioner. mp4 henüz alınmadı. Inspelningar koleksiyonuna bağlantı.`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/collection/Q29sbGVjdGlvbjozODI1Mw==`}],kaynaklar:[{tur:`disco`,yol:`/workspace/disco/cyber-v07-introduktion.md`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=8a600c24-c9f3-4baa-9751-ce65180d742f&drawerTab=module`,tarih:`2026-12-03`},{tur:`disco`,yol:`/workspace/disco/cyber-v07-kursmaterial.md`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=35654bea-73f2-4d52-b27a-d38e49741c63&drawerTab=module`,tarih:`2026-12-03`},{tur:`disco`,yol:`/workspace/disco/cyber-v07-uppgifter.md`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=29305905-d229-4173-8394-0ce031b398c1&drawerTab=module`,tarih:`2026-12-03`},{tur:`disco`,yol:`/workspace/disco/cyber-v07-sjalvstudier.md`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=98f180f9-892b-4f0b-bffc-1255e1006334&drawerTab=module`,tarih:`2026-12-03`},{tur:`disco`,yol:`/workspace/disco/cyber-v07-deepdive-identitet-klientdata.md`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=99125ac7-48ab-42e5-967f-bafda9740b04&drawerTab=module`,tarih:`2026-12-03`},{tur:`disco`,yol:`/workspace/disco/cyber-v07-quiz.md`,url:`https://saker-kodning.pages.dev/?embed=1&week=7`,tarih:`2026-12-03`,not:`Quiz + Sabotören + reflektion (gömülü site, salt okunur)`},{tur:`disco`,yol:`/workspace/disco/recordings.md`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/collection/Q29sbGVjdGlvbjozODI1Mw==`,tarih:`2026-12-07`,not:`Kısmi Inspelningar listesi`}]},"cyber-v8":{icerik:[{tip:`metin`,baslik:`Disco · Introduktion och läromål / Giriş ve öğrenme hedefleri`,sv:`Introduktion och läromål

Dags att dra igång!

Förra veckan handlade om identitet: hur SecureHub vet vem du är, hur sessionen hålls vid liv och varför klienten aldrig får bestämma sin egen roll. Den här veckan tittar vi på det som skyddar identiteten och systemet bakom den: lösenord, hemligheter och annan skyddsvärd information.

Vi börjar med hur lösenord lagras och varför en snabb, generell hashfunktion är fel verktyg. Sedan granskar vi var hemligheter och konfiguration läcker ut, i HTML-svar, diagnostiksidor och loggar, och hur principen om minsta privilegium begränsar skadan.

Läromål för veckan
✓ Förklara varför snabba generella hashfunktioner som SHA-256 inte är lämpliga för lösenordslagring, och vad salt och arbetsfaktor tillför.
✓ Ersätta en osäker lösenordshash med en etablerad lösenordshashfunktion och verifiera att inloggning fortfarande fungerar.
✓ Identifiera var hemligheter, konfiguration och annan skyddsvärd information exponeras i kod, svar och loggar.
✓ Begränsa åtkomst till diagnostisk information enligt principen om minsta privilegium.
✓ Skriva regressionstester som visar att lösenord lagras säkert och att känslig information inte läcker till fel användare.

Inför veckan: Du behöver inte installera något nytt. Fortsätt med SecureHub i samma mapp som tidigare.`,tr:`Giriş ve öğrenme hedefleri

Hadi başlayalım!

Geçen hafta kimlikle ilgiliydi: SecureHub kim olduğunu nasıl bilir, oturum nasıl canlı tutulur ve istemci kendi rolünü neden asla belirleyemez. Bu hafta kimliği ve arkasındaki sistemi koruyan şeye bakıyoruz: parolalar, sırlar ve diğer korunmaya değer bilgiler.

Parolaların nasıl saklandığıyla ve hızlı, genel bir hash işlevinin neden yanlış araç olduğuyla başlıyoruz. Sonra sırların ve yapılandırmanın nerelerden sızdığını inceliyoruz: HTML yanıtları, diagnostik sayfaları ve loglar; ve en az ayrıcalık ilkesinin zararı nasıl sınırladığını.

Haftanın öğrenme hedefleri
✓ SHA-256 gibi hızlı genel hash işlevlerinin parola saklamaya neden uygun olmadığını ve salt ile iş faktörünün ne kattığını açıklamak.
✓ Güvensiz bir parola hash’ini yerleşik bir parola hash işleviyle değiştirmek ve girişin hâlâ çalıştığını doğrulamak.
✓ Sırların, yapılandırmanın ve diğer korunmaya değer bilgilerin kodda, yanıtlarda ve loglarda nerelerde açığa çıktığını belirlemek.
✓ Diagnostik bilgiye erişimi en az ayrıcalık ilkesine göre sınırlamak.
✓ Parolaların güvenli saklandığını ve hassas bilginin yanlış kullanıcılara sızmadığını gösteren regresyon testleri yazmak.

Haftaya girerken: Yeni bir şey kurman gerekmiyor. SecureHub ile daha önceki klasörde devam et.`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=b02c2b23-d7b5-4e2b-950f-adda6748a919&drawerTab=module`},{tip:`metin`,baslik:`Disco · Kursmaterial / Kurs materyali`,sv:`Kursmaterial

📚 Kursmaterial
1. Session 7 – Lösenord och kryptografiska byggblock

Tisdag 10 november kl. 13.00–15.00

Vi jämför hur lösenord lagras i SecureHub med hur det bör göras: vad som skiljer en generell hashfunktion från en lösenordshashfunktion, och vilken roll salt och arbetsfaktor spelar. Vi går också igenom grundprinciper för säkra kryptografiska val, framför allt varför du använder etablerade bibliotek i stället för att bygga egna lösningar. Sessionen avslutas med att vi åtgärdar och verifierar lösenordslagringen i SecureHub.

Inspelningen och presentationen läggs upp under Inspelningar efter sessionen.

2. Session 8 – Hemligheter och skyddsvärd information

Torsdag 12 november kl. 13.00–15.00

Vi inventerar vilka värden som finns i SecureHub: seed-data, konfiguration, HTML-svar och logghändelser. Vi skiljer på fiktiva träningsvärden och riktiga hemligheter, granskar debug-sidan och diskuterar vem som faktiskt behöver se diagnostisk information. Vi tittar också på login-loggen och vilka fält som är rimliga att logga.

Inspelningen och presentationen läggs upp under Inspelningar efter sessionen.`,tr:`Kurs materyali

📚 Kurs materyali
1. Oturum 7 – Parolalar ve kriptografik yapı taşları

Salı 10 Kasım, 13.00–15.00

SecureHub’da parolaların nasıl saklandığını, nasıl saklanması gerektiğiyle karşılaştırıyoruz: genel bir hash işlevini parola hash işlevinden ayıran şey nedir ve salt ile iş faktörü hangi rolü oynar. Güvenli kriptografik seçimlerin temel ilkelerini de gözden geçiriyoruz; özellikle kendi çözümlerini kurmak yerine neden yerleşik kütüphaneler kullandığını. Oturum, SecureHub’daki parola saklamanın düzeltilip doğrulanmasıyla biter.

Kayıt ve sunum, oturumdan sonra Kayıtlar (Inspelningar) bölümüne yüklenir.

2. Oturum 8 – Sırlar ve korunmaya değer bilgiler

Perşembe 12 Kasım, 13.00–15.00

SecureHub’da hangi değerlerin bulunduğunu envanterliyoruz: seed verisi, yapılandırma, HTML yanıtları ve log olayları. Kurgusal eğitim değerleri ile gerçek sırları ayırıyoruz, hata ayıklama sayfasını inceliyoruz ve diagnostik bilgiyi aslında kimin görmesi gerektiğini tartışıyoruz. Giriş loguna ve hangi alanları loglamanın makul olduğuna da bakıyoruz.

Kayıt ve sunum, oturumdan sonra Kayıtlar (Inspelningar) bölümüne yüklenir.`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=8d401ff0-1357-4244-9ecf-31e977f94b7c&drawerTab=module`},{tip:`metin`,baslik:`Disco · Uppgifter / Görevler`,sv:`Uppgifter

Veckans uppgifter
✅ Labb: Lösenord och hemligheter i SecureHub

Arbeta igenom labs/week-04-secrets-data.md i SecureHub. Labben har två obligatoriska delar. Använd kursens arbetsmodell för båda:

Del 1: Lösenordslagring (src/auth/password.ts)
Identifiera: Granska lösenordshjälparen. Vilken hashfunktion används, och vilket säkerhetsantagande håller inte?
Påvisa: Visa vad det betyder i praktiken. Vad händer till exempel om två användare har samma lösenord, och hur snabbt kan en angripare pröva gissningar mot en läckt hash?
Åtgärda: Ersätt den snabba generella hashen med säker lösenordshashing. Använd ett etablerat bibliotek i stället för att bygga en egen lösning.
Verifiera: Skriv tester som visar att hashen är saltad (samma lösenord ger olika hashar), att rätt lösenord godkänns och att fel lösenord avvisas.
Del 2: Diagnostik och konfiguration (src/routes/debug.ts)
Identifiera: Logga in som Alice och besök /debug/config. Vad visas, och vem borde få se det?
Påvisa: Visa att en vanlig användare kommer åt konfigurationsvärden som aldrig borde exponeras.
Åtgärda: Begränsa sidan till rätt behörighet, eller ta bort endpointen helt. Motivera ditt val.
Verifiera: Skriv ett negativt test som visar att en vanlig användare inte kommer åt sidan och att svaret inte innehåller några hemliga värden.
Gör sedan labbens övriga steg:
Inventera vilka värden som finns i seed-filer, konfiguration, HTML-svar och logghändelser.
Markera vilka värden som är fiktiva träningsvärden och vilka typer av värden som aldrig ska exponeras.
Granska login-loggen och föreslå ett minimalt fälturval som fortfarande går att använda vid felsökning. Själva logg-åtgärden gör vi i Vecka 11 (labb 7).
Motivera kort varför inga riktiga hemligheter behövs i den lokala övningen.

Tips: När du har bytt hashfunktion fungerar inte de gamla lösenordshasharna i databasen längre. Kör npm run db:reset så att träningskontona skapas på nytt med den nya hashen. Du kommer också märka att testerna tar längre tid. Det är meningen: en lösenordshash ska vara långsam.

✅ Valfri fördjupning: PortSwigger

Om du blir klar tidigt: gör PortSwiggers labb om informationsläckage via en debug-sida (länk under Deep-dive). Jämför med SecureHub: vilken information läckte där, och hur hade samma åtgärd sett ut?

Inlämning? Labben lämnas inte in. Vi går igenom lösningarna i början av nästa session.

✅ Inför examinationen

Vi är nu i kursvecka 4. Enligt det rekommenderade tempot ska område A och B vara klara, och du bör ha påbörjat område C (lösenordsbyte). Område C bygger på samma principer som veckans labb, så passa på att jämföra din lösning med hur lösenordshjälparen i examinationsrepot används. Använd den etablerade lösenordshjälparen i stället för att bygga en egen hash.

Har du frågor om din examinationskod? Skicka dem som DM, inte i kanalen.`,tr:`Görevler

Haftanın görevleri
✅ Lab: SecureHub’da parolalar ve sırlar

SecureHub’daki labs/week-04-secrets-data.md dosyasını baştan sona çalış. Labın iki zorunlu bölümü var. İkisi için de kursun çalışma modelini kullan:

Bölüm 1: Parola saklama (src/auth/password.ts)
Tanımla: Parola yardımcısını incele. Hangi hash işlevi kullanılıyor ve hangi güvenlik varsayımı geçerli değil?
Göster: Bunun pratikte ne anlama geldiğini göster. Örneğin iki kullanıcının aynı parolası varsa ne olur ve bir saldırgan sızdırılmış bir hash’e karşı tahminleri ne kadar hızlı deneyebilir?
Düzelt: Hızlı genel hash’i güvenli parola hash’i ile değiştir. Kendi çözümünü kurmak yerine yerleşik bir kütüphane kullan.
Doğrula: Hash’in saltlı olduğunu (aynı parola farklı hash’ler verir), doğru parolanın kabul edildiğini ve yanlış parolanın reddedildiğini gösteren testler yaz.
Bölüm 2: Diagnostik ve yapılandırma (src/routes/debug.ts)
Tanımla: Alice olarak giriş yap ve /debug/config sayfasını ziyaret et. Ne gösteriliyor ve bunu kim görmeli?
Göster: Sıradan bir kullanıcının asla açığa çıkmaması gereken yapılandırma değerlerine eriştiğini göster.
Düzelt: Sayfayı doğru yetkiyle sınırla veya endpoint’i tamamen kaldır. Seçimini gerekçelendir.
Doğrula: Sıradan bir kullanıcının sayfaya erişemediğini ve yanıtın hiçbir gizli değer içermediğini gösteren bir negatif test yaz.
Sonra labın diğer adımlarını yap:
Seed dosyalarında, yapılandırmada, HTML yanıtlarında ve log olaylarında hangi değerlerin bulunduğunu envanterle.
Hangilerinin kurgusal eğitim değeri olduğunu ve hangi tür değerlerin asla açığa çıkmaması gerektiğini işaretle.
Giriş logunu incele ve hata ayıklamada hâlâ kullanılabilecek asgari bir alan seçimi öner. Asıl log düzeltmesini 11. Haftada (lab 7) yapıyoruz.
Yerel alıştırmada neden gerçek sırlara gerek olmadığını kısaca gerekçelendir.

İpucu: Hash işlevini değiştirdikten sonra veritabanındaki eski parola hash’leri artık çalışmaz. Eğitim hesaplarının yeni hash ile yeniden oluşturulması için npm run db:reset çalıştır. Testlerin daha uzun sürdüğünü de fark edeceksin. Bu istenen bir şey: bir parola hash’i yavaş olmalıdır.

✅ İsteğe bağlı derinleşme: PortSwigger

Erken bitirirsen: PortSwigger’ın bir hata ayıklama sayfası üzerinden bilgi sızıntısı labını yap (bağlantı Derinleşme altında). SecureHub ile karşılaştır: orada hangi bilgi sızdı ve aynı düzeltme nasıl görünürdü?

Teslim? Lab teslim edilmez. Çözümleri bir sonraki oturumun başında gözden geçiriyoruz.

✅ Sınava hazırlık

Şimdi kurs haftası 4’tesin. Önerilen tempoya göre A ve B alanları bitmiş olmalı ve C alanına (parola değişimi) başlamış olmalısın. C alanı bu haftanın labıyla aynı ilkelere dayanır; bu yüzden çözümünü, sınav reposundaki parola yardımcısının kullanımıyla karşılaştırmak için fırsat bu. Kendi hash’ini kurmak yerine yerleşik parola yardımcısını kullan.

Sınav kodun hakkında sorun mu var? Bunları kanala değil, DM olarak gönder.`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=db9236c1-5702-46a2-b13e-5c36b86cb7dd&drawerTab=module`},{tip:`metin`,baslik:`Disco · Självstudier / Bireysel çalışma`,sv:`(NOTE: drawer text only; the page also embeds an interactive widget — quiz/Sabotören — whose content is not in the page text.)

Självstudier: Lösenord och hemligheter

Den här veckan undersöker du hur SecureHub hanterar lösenord och hemligheter. Du övar på att välja rätt kryptografiskt byggblock och granska var känsliga uppgifter kan hamna.

Börja med quizet, fortsätt med Sabotören och granska hur koden hanterar lösenord och hemligheter. Gör övningarna mellan torsdag och tisdag. Räkna med 3–4 timmar.

Frivilligt men rekommenderat. Inget lämnas in och inget betygsätts.

Arbeta i din lokala SecureHub-mapp med fiktiva lösenord och nycklar. Spara dina labbändringar med Git innan du börjar.

Vill du ha mer plats? Öppna vecka 8 i helskärm.

Framstegen sparas i webbläsaren för det visningsläge du väljer. Fortsätt i samma läge nästa gång.

Fastnar du? Skriv i #cyber-for-devs-fall-2026 på Slack, eller ta med frågan till tisdag.`,tr:`Bireysel çalışma: Parolalar ve sırlar

Bu hafta SecureHub’ın parolaları ve sırları nasıl ele aldığını inceliyorsun. Doğru kriptografik yapı taşını seçmeyi ve hassas bilgilerin nerelere düşebileceğini incelemeyi alıştırıyorsun.

Quiz ile başla, Sabotör (Sabotören) ile devam et ve kodun parolaları ve sırları nasıl ele aldığını incele. Alıştırmaları perşembe ile salı arasında yap. 3–4 saat hesapla.

İsteğe bağlı ama önerilir. Hiçbir şey teslim edilmez ve not verilmez.

Yerel SecureHub klasöründe kurgusal parolalar ve anahtarlarla çalış. Başlamadan önce lab değişikliklerini Git ile kaydet.

Daha fazla yer ister misin? 8. haftayı tam ekranda aç.

İlerleme, seçtiğin görüntüleme modu için tarayıcıda saklanır. Bir sonraki sefer aynı modda devam et.

Takıldın mı? Slack’te #cyber-for-devs-fall-2026 kanalına yaz ya da soruyu salıya getir.`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=aa84aa4e-30a3-47ed-95c0-a1eb241ed3f4&drawerTab=module`},{tip:`metin`,baslik:`Disco · Deep-dive / Derinleşme`,sv:`Deep-dive: Lösenord och hemligheter

Här är resurser för dig som vill gå djupare i veckans tema. Du behöver inte läsa allt. Använd dem som uppslagsverk när du arbetar med labben och examinationen.

📘 OWASP Top 10:2025 – A04 Cryptographic Failures

Vad som går fel när kryptografi används på fel sätt eller inte alls, inklusive svag lösenordslagring.

📘 OWASP Top 10:2025 – A02 Security Misconfiguration

Osäkra standardinställningar, onödiga funktioner och diagnostik som exponerar mer än den borde.

📘 OWASP Password Storage Cheat Sheet

Konkreta rekommendationer för algoritmer (Argon2id, scrypt, bcrypt), salt och arbetsfaktor.

📘 OWASP Secrets Management Cheat Sheet

Hur hemligheter som API-nycklar och sessionshemligheter bör hanteras, roteras och hållas borta från kod och loggar.

🧪 PortSwigger – Information disclosure

Teori om informationsläckage och hur det upptäcks, med tillhörande labbar.

🧪 PortSwigger-labb: Information disclosure on debug page

En kort labb där en debug-sida läcker en hemlig nyckel. Bra jämförelse med SecureHubs /debug/config.`,tr:`Derinleşme: Parolalar ve sırlar

Haftanın temasında daha derine inmek isteyenler için kaynaklar burada. Hepsini okumana gerek yok. Lab ve sınav üzerinde çalışırken başvuru kaynağı olarak kullan.

📘 OWASP Top 10:2025 – A04 Cryptographic Failures

Kriptografi yanlış kullanıldığında veya hiç kullanılmadığında neyin ters gittiği; zayıf parola saklama dahil.

📘 OWASP Top 10:2025 – A02 Security Misconfiguration

Güvensiz varsayılan ayarlar, gereksiz işlevler ve olması gerekenden fazlasını açığa çıkaran diagnostik.

📘 OWASP Password Storage Cheat Sheet

Algoritmalar (Argon2id, scrypt, bcrypt), salt ve iş faktörü için somut öneriler.

📘 OWASP Secrets Management Cheat Sheet

API anahtarları ve oturum sırları gibi sırların nasıl yönetilmesi, döndürülmesi ve koddan ile loglardan uzak tutulması gerektiği.

🧪 PortSwigger – Information disclosure

Bilgi sızıntısı ve nasıl tespit edildiği üzerine teori; ilgili labs ile birlikte.

🧪 PortSwigger lab: Information disclosure on debug page

Bir hata ayıklama sayfasının gizli bir anahtarı sızdırdığı kısa bir lab. SecureHub’ın /debug/config sayfasıyla iyi bir karşılaştırma.`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=284973e7-9a19-4193-bfcf-dd943e506627&drawerTab=module`},{tip:`metin`,baslik:`Disco quiz-sayfası · 02 · Sabotören: Skydda det som inte får läcka / 02 · Sabotör: Sızmaması gerekeni koru`,sv:`02 · Sabotören: Skydda det som inte får läcka (120–160 minuter)

Teamet ska ändra inloggningen och städa diagnostiken. Innan ändringen vill ni veta att lösenorden fortfarande verifieras rätt och att ingen debug-sida skickar ut hemligheter.

Utgå från dina labbändringar. Skriv regressionstester, gör tillfälliga sabotage och bevisa att testerna reagerar. Du arbetar bara i din lokala SecureHub-mapp med fiktiva träningsdata.

Spara labbändringarna först. Kör \`git status\` och granska diffen. Committa bara granskade kursfiler med \`git add <filnamn>\` följt av \`git commit\`; lägg aldrig till \`.env\`, databaser eller loggar. Skapa sedan en gren:

\`\`\`sh
git switch -c sjalvstudier-vecka-8
npm test
\`\`\`

Lägg nya tester i \`tests/functional/app.test.ts\`, inne i befintlig \`describe\`. Då körs de av projektets \`npm test\` och kan använda \`it\`, \`expect\` och \`loggedIn\`. Om labbversionen redan är åtgärdad kan testerna vara gröna direkt; sabotagen ska ändå få dem röda.

Spara en ny commit när din avsedda lösning och tester är gröna, före sabotagen. Återställ varje tillfällig ändring direkt med redigerarens ångra och granska \`git diff\`. Återställ inte hela \`src\` till en äldre labbversion.

### Kartlägg vad som ska skyddas (15 minuter)

Följ ett lösenord genom \`src/auth/password.ts\` och inloggningen i \`src/routes/auth.ts\`. Följ sedan diagnostiken i \`src/routes/debug.ts\` till HTML-svaret.

Skriv ned tre egenskaper som dina tester ska skydda:

1. Samma lösenord får olika lagrade hashar, rätt lösenord godkänns och fel nekas.
2. En vanlig användare får inte använda diagnostiksidan.
3. Hemligheter skickas inte i svaret, inte ens till admin.

Din version kan redan ha bcrypt eller en rollkontroll. Utgå från vad du faktiskt hittar. Ett grönt test från början är också ett resultat.

Ledtrådar:

- Leta efter \`hashPassword\`, \`verifyPassword\` och kontrollen av \`request.user.role\`.

- Följer debug-sidan ett explicit urval av fält eller skickar den vidare ett helt config-objekt?

### Lås fast lösenordsegenskaperna (20–30 minuter)

Lägg ett test i \`tests/functional/app.test.ts\`, inne i befintlig \`describe\`. Importera lösenordshjälparna inne i testet. Kontrollera olika hashar för samma lösenord, att rätt lösenord fungerar mot båda och att fel lösenord nekas.

Kör \`npm test\`. Om testet är rött: Byt hashning och verifiering till \`hashSync\` och \`compareSync\` från \`bcryptjs\`, som redan finns i projektet. Om du ändrar hashformat behöver den lokala seed-databasen skapas om innan du provar inloggning. \`npm run db:reset\` raderar lokala övningsdata; spara sådant du vill behålla först. Kör sedan testerna igen och prova Alice.

Ledtrådar:

- Jämför två anrop till hashPassword med samma testlösenord.

- Verifiera med den sparade hashen; jämför inte med en helt ny hash.

- En verifierare som alltid godkänner ska också få testet att misslyckas.

### Lås fast diagnostikens gränser (25–35 minuter)

Välj samma lösning som i din labb: Behåll diagnostik för admin med en allowlist, eller ta bort endpointen. Skriv tester för det beteende du har valt.

Om sidan finns kvar: Kontrollera att Alice nekas, att admin får avsedd ofarlig diagnostik och att varken fältnamn eller lokala nyckelvärden läcker. Välj exakt förväntad status: \`403\`, eller \`302\` med \`Location: /dashboard\` om du valt omdirigering. Acceptera inte vilken felstatus som helst.

Om sidan tagits bort: Kräv \`404\` för både Alice och admin och kontrollera fortfarande att svaren saknar hemligheter.

Åtgärda vid behov och kör \`npm test\`.

Ledtrådar:

- Använd befintliga loggedIn-hjälparen för alice och admin.

- Testa admin också. Annars kan ett skydd som bara gömmer läckan för Alice se färdigt ut.

- Kontrollera både fältnamn och värden. En omdöpt nyckel är fortfarande en läcka.

### Sabotera lösenordsskyddet (20–25 minuter)

När testerna är gröna: Gör en ändring i taget och kör \`npm test\`.

**A:** Låt \`hashPassword\` använda osaltad SHA-256 igen.

**B:** Återställ A. Låt sedan \`verifyPassword\` alltid returnera \`true\`.

Skriv ned vilket påstående som blir rött vid varje sabotage. Återställ bara din tillfälliga ändring direkt efter varje försök. Ändra aldrig testerna för att få sabotaget grönt.

Ledtrådar:

- A ska upptäckas utan att mäta exekveringstid.

- B kan fångas både av ditt negativa test och av befintliga inloggningstester.

### Sabotera diagnostiken (25–35 minuter)

**C, om endpointen finns kvar:** Ta tillfälligt bort rollkontrollen men behåll inloggningskravet.

**D, om endpointen finns kvar:** Återställ C. Lägg sedan till det lokala fältet \`sessionSecret: 'securehub-local-development-only'\` i objektet som visas för admin. Behåll rollkontrollen.

Kör testerna efter varje sabotage och återställ direkt. Använd bara de fiktiva träningsvärdena.

**Om du tog bort endpointen:** Lägg tillfälligt tillbaka en inloggningsskyddad route som svarar \`200\` och texten \`securehub-local-development-only\`. Dina 404-tester ska bli röda. Ta sedan bort den igen.

Anteckna vilket skydd som försvann och vilket test som märkte det.

Ledtrådar:

- C handlar om vem som får använda sidan; D handlar om vilka data som får lämna servern.

- Om D inte fångas: Läser testet faktiskt admins svar?

- Ett test som bara söker efter ett hemligt värde kan passera på en helt trasig sida. Därför kontrolleras också avsedd status och diagnostik.

### Återställ och gör en överlämning (15–20 minuter)

Ta bort all tillfällig sabotagekod. Kör \`git diff\` och \`npm test\`. Prova inloggning och det valda diagnostikbeteendet för Alice och admin.

Läs login-loggningen i \`src/routes/auth.ts\`. Vilka fält loggas? Föreslå minsta fälturval som visar händelse och utfall utan lösenord, sessionskakor eller nycklar. Du behöver inte bygga ett nytt loggsystem.

Skriv en kort överlämning i dina anteckningar: Vilken egenskap skyddar varje test? Vad blev rött? Om en riktig nyckel hade funnits i Git, vilken åtgärd hade krävts hos tjänsten som utfärdat den?

Ledtrådar:

- Använd diffen för att granska att inga tillfälliga sabotage finns kvar.

- Att radera en nyckel ur senaste filversionen gör den inte ogiltig.`,tr:`02 · Sabotör: Sızmaması gerekeni koru (120–160 dakika)

Ekip girişi değiştirecek ve diagnostiği temizleyecek. Değişiklikten önce, parolaların hâlâ doğru doğrulandığını ve hiçbir debug sayfasının sır göndermediğini bilmek istiyorsunuz.

Lab değişikliklerinden yola çık. Regresyon testleri yaz, geçici sabotajlar yap ve testlerin tepki verdiğini kanıtla. Yalnızca yerel SecureHub klasöründe, kurgusal eğitim verileriyle çalışıyorsun.

Önce lab değişikliklerini kaydet. \`git status\` çalıştır ve diff’i incele. Yalnızca incelediğin kurs dosyalarını \`git add <dosyaadı>\` ve ardından \`git commit\` ile commit et; \`.env\`, veritabanlarını ya da logları asla ekleme. Sonra bir branch aç:

\`\`\`sh
git switch -c sjalvstudier-vecka-8
npm test
\`\`\`

Yeni testleri \`tests/functional/app.test.ts\` içinde, mevcut \`describe\`’ın içine koy. O zaman projenin \`npm test\` komutuyla çalışır ve \`it\`, \`expect\` ve \`loggedIn\`’i kullanabilirler. Lab sürümün zaten düzeltilmişse testler baştan yeşil olabilir; sabotajlar yine de onları kırmızı yapmalı.

Amaçladığın çözüm ve testlerin yeşil olduğunda, sabotajdan önce yeni bir commit kaydet. Her geçici değişikliği hemen editörün geri al (undo) özelliğiyle geri yükle ve \`git diff\`’i incele. Tüm \`src\`’yi eski bir lab sürümüne geri yükleme.

### Neyin korunacağını haritala (15 dakika)

Bir parolayı \`src/auth/password.ts\` ve \`src/routes/auth.ts\` içindeki girişten takip et. Sonra diagnostiği \`src/routes/debug.ts\` içinden HTML yanıtına kadar takip et.

Testlerinin koruması gereken üç özelliği yaz:

1. Aynı parola farklı saklanan hash’ler verir, doğru parola kabul edilir, yanlış reddedilir.
2. Sıradan bir kullanıcı diagnostik sayfasını kullanamaz.
3. Sırlar yanıtta gönderilmez, admin’e bile.

Senin sürümünde zaten bcrypt ya da bir rol kontrolü olabilir. Gerçekte bulduğundan yola çık. Baştan yeşil bir test de bir sonuçtur.

İpuçları:

- \`hashPassword\`, \`verifyPassword\` ve \`request.user.role\` kontrolünü ara.

- Debug sayfası açık bir alan seçimi mi izliyor, yoksa tüm bir config nesnesini mi gönderiyor?

### Parola özelliklerini sabitle (20–30 dakika)

\`tests/functional/app.test.ts\` içinde, mevcut \`describe\`’ın içine bir test ekle. Parola yardımcılarını testin içinde import et. Aynı parola için farklı hash’leri, doğru parolanın ikisiyle de çalıştığını ve yanlış parolanın reddedildiğini kontrol et.

\`npm test\` çalıştır. Test kırmızıysa: hash’lemeyi ve doğrulamayı projede zaten olan \`bcryptjs\`’in \`hashSync\` ve \`compareSync\` işlevlerine değiştir. Hash biçimini değiştirirsen, girişi denemeden önce yerel seed veritabanının yeniden oluşturulması gerekir. \`npm run db:reset\` yerel alıştırma verilerini siler; saklamak istediklerini önce kaydet. Sonra testleri yeniden çalıştır ve Alice’i dene.

İpuçları:

- Aynı test parolasıyla hashPassword’e iki çağrıyı karşılaştır.

- Saklanan hash ile doğrula; tamamen yeni bir hash ile karşılaştırma.

- Her zaman kabul eden bir doğrulayıcı da testi başarısız yapmalı.

### Diagnostiğin sınırlarını sabitle (25–35 dakika)

Labındaki aynı çözümü seç: admin için diagnostiği bir allowlist ile koru ya da endpoint’i kaldır. Seçtiğin davranış için testler yaz.

Sayfa duruyorsa: Alice’in reddedildiğini, admin’in amaçlanan zararsız diagnostiği aldığını ve ne alan adlarının ne de yerel anahtar değerlerinin sızdığını kontrol et. Tam beklenen durumu seç: \`403\`, ya da yönlendirme seçtiysen \`Location: /dashboard\` ile \`302\`. Herhangi bir hata durumunu kabul etme.

Sayfa kaldırıldıysa: Hem Alice hem admin için \`404\` şart koş ve yanıtlarda hâlâ sır olmadığını kontrol et.

Gerekirse düzelt ve \`npm test\` çalıştır.

İpuçları:

- alice ve admin için mevcut loggedIn yardımcısını kullan.

- Admin’i de test et. Aksi halde sızıntıyı yalnızca Alice’ten gizleyen bir koruma bitmiş gibi görünebilir.

- Hem alan adlarını hem değerleri kontrol et. Adı değiştirilmiş bir anahtar hâlâ bir sızıntıdır.

### Parola korumasını sabote et (20–25 dakika)

Testler yeşil olduğunda: Bir seferde bir değişiklik yap ve \`npm test\` çalıştır.

**A:** \`hashPassword\`’ün yeniden salt’sız SHA-256 kullanmasını sağla.

**B:** A’yı geri al. Sonra \`verifyPassword\`’ün her zaman \`true\` döndürmesini sağla.

Her sabotajda hangi ifadenin kırmızı olduğunu yaz. Her denemeden hemen sonra yalnızca geçici değişikliğini geri yükle. Sabotajı yeşil yapmak için testleri asla değiştirme.

İpuçları:

- A, çalışma süresini ölçmeden fark edilmeli.

- B hem senin negatif testin hem de mevcut giriş testleri tarafından yakalanabilir.

### Diagnostiği sabote et (25–35 dakika)

**C, endpoint duruyorsa:** Giriş şartını koruyup rol kontrolünü geçici olarak kaldır.

**D, endpoint duruyorsa:** C’yi geri al. Sonra admin’e gösterilen nesneye \`sessionSecret: 'securehub-local-development-only'\` yerel alanını ekle. Rol kontrolünü koru.

Her sabotajdan sonra testleri çalıştır ve hemen geri yükle. Yalnızca kurgusal eğitim değerlerini kullan.

**Endpoint’i kaldırdıysan:** Geçici olarak, \`200\` ve \`securehub-local-development-only\` metniyle yanıt veren, girişle korunan bir route’u geri koy. 404 testlerin kırmızı olmalı. Sonra onu tekrar kaldır.

Hangi korumanın kaybolduğunu ve bunu hangi testin fark ettiğini not et.

İpuçları:

- C, sayfayı kimin kullanabileceğiyle; D, hangi verinin sunucudan çıkabileceğiyle ilgili.

- D yakalanmazsa: Test gerçekten admin’in yanıtını okuyor mu?

- Yalnızca gizli bir değer arayan bir test, tamamen bozuk bir sayfada geçebilir. Bu yüzden amaçlanan durum ve diagnostik de kontrol edilir.

### Geri yükle ve devir notu yaz (15–20 dakika)

Tüm geçici sabotaj kodunu kaldır. \`git diff\` ve \`npm test\` çalıştır. Girişi ve seçilen diagnostik davranışını Alice ve admin için dene.

\`src/routes/auth.ts\` içindeki giriş loglamasını oku. Hangi alanlar loglanıyor? Parola, oturum çerezi ya da anahtar olmadan olayı ve sonucu gösteren asgari alan seçimini öner. Yeni bir log sistemi kurman gerekmiyor.

Notlarına kısa bir devir notu yaz: Her test hangi özelliği koruyor? Ne kırmızı oldu? Git’te gerçek bir anahtar olsaydı, onu veren serviste hangi işlem gerekirdi?

İpuçları:

- Hiçbir geçici sabotajın kalmadığını incelemek için diff’i kullan.

- Bir anahtarı son dosya sürümünden silmek onu geçersiz yapmaz.`,url:`https://saker-kodning.pages.dev/?embed=1&week=8`},{tip:`metin`,baslik:`Disco quiz-sayfası · 04 · Extra: Läs vidare / 04 · Ekstra: Daha fazla oku`,sv:`04 · Extra: Läs vidare (30–45 minuter, frivilligt)
Tre gratis referenser från OWASP. Välj ett avsnitt som hjälper dig att förklara dina tester. Inget konto eller extra verktyg behövs.
- OWASP Password Storage Cheat Sheet — Läs avsnitten om salt och lösenordshashning. Vad hjälper salt med, och vad måste en långsam algoritm göra?
  https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html
- OWASP Secrets Management Cheat Sheet — Läs om hemligheters livscykel och rotation. Skriv tre steg du skulle ta om en riktig API-nyckel hamnade i Git.
  https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html
- OWASP Logging Cheat Sheet — Läs Data to exclude. Jämför med login-loggen och välj vilka fält du skulle behålla.
  https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html`,tr:`04 · Ekstra: Daha fazla oku (30–45 dakika, isteğe bağlı)
OWASP’tan üç ücretsiz kaynak. Testlerini açıklamana yardım eden bir bölüm seç. Hesap ya da ek araç gerekmez.
- OWASP Password Storage Cheat Sheet — Salt ve parola hash’leme bölümlerini oku. Salt neye yardım eder ve yavaş bir algoritmanın ne yapması gerekir?
  https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html
- OWASP Secrets Management Cheat Sheet — Sırların yaşam döngüsünü ve döndürülmesini (rotation) oku. Gerçek bir API anahtarı Git’e düşerse atacağın üç adımı yaz.
  https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html
- OWASP Logging Cheat Sheet — "Data to exclude" (dışarıda bırakılacak veri) bölümünü oku. Giriş logu ile karşılaştır ve hangi alanları tutacağını seç.
  https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html`,url:`https://saker-kodning.pages.dev/?embed=1&week=8`},{tip:`metin`,baslik:`Disco quiz-sayfası · 05 · Reflektion / 05 · Düşünme`,sv:`05 · Reflektion (10 minuter)
Svaren är privata och sparas lokalt. Ta med en fråga till nästa session. Skriv aldrig in riktiga hemligheter.
- Vilket sabotage avslöjade ett test som du annars hade missat? Vilket påstående blev rött?
- Varför behövde diagnostiken både en behörighetskontroll och ett urval av fält? Koppla till förra veckans princip om vad servern får lita på.
- En riktig nyckel finns i Git-historiken. Vad behöver göras förutom att radera raden? Vad vill du fråga om nästa gång?
Sammanfattning: Lösenord och hemligheter
- Hasha med ett etablerat bibliotek: Kodning byter format. Kryptering kan låsas upp. Lösenord ska verifieras med saltad, långsam lösenordshashning.
- Begränsa både åtkomst och innehåll: En diagnostiksida behöver rätt behörighet och ett explicit urval av ofarliga fält. Nycklar ska inte skickas till admin heller.
- Håll hemligheter borta från svar, loggar och Git: Miljövariabler hindrar inte en läcka på vägen ut. En riktig läckt nyckel måste återkallas och ersättas.`,tr:`05 · Düşünme (Reflektion) (10 dakika)
Cevaplar özeldir ve yerel olarak saklanır. Bir sonraki oturuma bir soru getir. Asla gerçek sır yazma.
- Hangi sabotaj, aksi halde kaçıracağın bir testi ortaya çıkardı? Hangi ifade kırmızı oldu?
- Diagnostik neden hem bir yetki kontrolüne hem de bir alan seçimine ihtiyaç duydu? Geçen haftanın "sunucu neye güvenebilir" ilkesine bağla.
- Git geçmişinde gerçek bir anahtar var. Satırı silmenin yanında ne yapılması gerekir? Bir sonraki sefer neyi sormak istiyorsun?
Özet: Parolalar ve sırlar
- Yerleşik bir kütüphaneyle hash’le: Kodlama biçimi değiştirir. Şifreleme açılabilir. Parolalar saltlı, yavaş parola hash’leme ile doğrulanmalı.
- Hem erişimi hem içeriği sınırla: Bir diagnostik sayfası doğru yetkiye ve zararsız alanların açık bir seçimine ihtiyaç duyar. Anahtarlar admin’e de gönderilmemeli.
- Sırları yanıtlardan, loglardan ve Git’ten uzak tut: Ortam değişkenleri çıkış yolundaki bir sızıntıyı engellemez. Sızan gerçek bir anahtar geçersiz kılınıp değiştirilmeli.`,url:`https://saker-kodning.pages.dev/?embed=1&week=8`},{tip:`link`,baslik:`Inspelning · Torsdag 12 november — Hemligheter: Nycklar, konfiguration och vad som aldrig ska läcka`,sv:`Torsdag 12 november — Hemligheter: Nycklar, konfiguration och vad som aldrig ska läcka. mp4 inte fångad än. Länk till samlingen Inspelningar.`,tr:`Torsdag 12 november — Hemligheter: Nycklar, konfiguration och vad som aldrig ska läcka. mp4 henüz alınmadı. Inspelningar koleksiyonuna bağlantı.`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/collection/Q29sbGVjdGlvbjozODI1Mw==`},{tip:`link`,baslik:`Inspelning · Tisdag 10 november — Lösenord och kryptografiska byggblock`,sv:`Tisdag 10 november — Lösenord och kryptografiska byggblock. mp4 inte fångad än. Länk till samlingen Inspelningar.`,tr:`Tisdag 10 november — Lösenord och kryptografiska byggblock. mp4 henüz alınmadı. Inspelningar koleksiyonuna bağlantı.`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/collection/Q29sbGVjdGlvbjozODI1Mw==`}],kaynaklar:[{tur:`disco`,yol:`/workspace/disco/cyber-v08-introduktion.md`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=b02c2b23-d7b5-4e2b-950f-adda6748a919&drawerTab=module`,tarih:`2026-12-03`},{tur:`disco`,yol:`/workspace/disco/cyber-v08-kursmaterial.md`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=8d401ff0-1357-4244-9ecf-31e977f94b7c&drawerTab=module`,tarih:`2026-12-03`},{tur:`disco`,yol:`/workspace/disco/cyber-v08-uppgifter.md`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=db9236c1-5702-46a2-b13e-5c36b86cb7dd&drawerTab=module`,tarih:`2026-12-03`},{tur:`disco`,yol:`/workspace/disco/cyber-v08-sjalvstudier.md`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=aa84aa4e-30a3-47ed-95c0-a1eb241ed3f4&drawerTab=module`,tarih:`2026-12-03`},{tur:`disco`,yol:`/workspace/disco/cyber-v08-deepdive-losenord-hemligheter.md`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=284973e7-9a19-4193-bfcf-dd943e506627&drawerTab=module`,tarih:`2026-12-03`},{tur:`disco`,yol:`/workspace/disco/cyber-v08-quiz.md`,url:`https://saker-kodning.pages.dev/?embed=1&week=8`,tarih:`2026-12-03`,not:`Quiz + Sabotören + reflektion (gömülü site, salt okunur)`},{tur:`disco`,yol:`/workspace/disco/recordings.md`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/collection/Q29sbGVjdGlvbjozODI1Mw==`,tarih:`2026-12-07`,not:`Kısmi Inspelningar listesi`}]},"cyber-v9":{icerik:[{tip:`metin`,baslik:`Disco · Introduktion och läromål / Giriş ve öğrenme hedefleri`,sv:`Introduktion och läromål

Dags att dra igång!

Förra veckan såg vi hur lösenord, hemligheter och diagnostik kan läcka när koden gör det bekväma i stället för det säkra. Den här veckan lyfter vi blicken från enskilda buggar till principer: vad händer när ingen har ändrat något, och vad händer när en kontroll fallerar?

Vi börjar med secure by default: att applikationens standardbeteende ska vara säkert, även om ingen har konfigurerat något. Sedan går vi vidare till försvar på djupet, där flera kompletterande kontroller gör att ett enskilt misstag inte räcker för att allt ska falla.

Läromål för veckan
✓ Förklara vad secure by default innebär och varför säkerhet bör vara applikationens standardbeteende.
✓ Identifiera osäkra standardinställningar, onödig funktionalitet och onödig attackyta i konfiguration och kod.
✓ Skilja mellan standardvärden som är rimliga i en lokal övningsmiljö och sådana som är olämpliga i produktion.
✓ Resonera kring hur flera kompletterande säkerhetskontroller minskar risk, och vad som händer när en enskild kontroll fallerar.
✓ Skriva regressionstester som skyddar säkra standardinställningar mot framtida ändringar.

Inför veckan: Du behöver inte installera något nytt. Fortsätt med SecureHub i samma mapp som tidigare.`,tr:`Giriş ve öğrenme hedefleri

Hadi başlayalım!

Geçen hafta, kod güvenli olanı değil rahat olanı seçtiğinde parolaların, sırların ve diagnostiğin nasıl sızabileceğini gördük. Bu hafta bakışımızı tek tek hatalardan ilkelere kaldırıyoruz: kimse bir şeyi değiştirmediğinde ne olur ve bir kontrol çöktüğünde ne olur?

Secure by default ile başlıyoruz: kimse bir şey yapılandırmasa bile uygulamanın varsayılan davranışının güvenli olması gerektiği. Sonra derinlemesine savunmaya geçiyoruz; burada birbirini tamamlayan birden fazla kontrol, tek bir hatanın her şeyin çökmesi için yeterli olmamasını sağlar.

Haftanın öğrenme hedefleri
✓ Secure by default’un ne anlama geldiğini ve güvenliğin neden uygulamanın varsayılan davranışı olması gerektiğini açıklamak.
✓ Yapılandırmada ve kodda güvensiz varsayılan ayarları, gereksiz işlevselliği ve gereksiz saldırı yüzeyini belirlemek.
✓ Yerel alıştırma ortamında makul olan varsayılan değerlerle üretimde uygunsuz olanları ayırt etmek.
✓ Birbirini tamamlayan birden fazla güvenlik kontrolünün riski nasıl azalttığı ve tek bir kontrol çöktüğünde ne olduğu üzerine akıl yürütmek.
✓ Güvenli varsayılan ayarları gelecekteki değişikliklere karşı koruyan regresyon testleri yazmak.

Haftaya girerken: Yeni bir şey kurman gerekmiyor. SecureHub ile daha önceki klasörde devam et.`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=9b779647-5d3a-4c15-b66a-b7383bcfc86d&drawerTab=module`},{tip:`metin`,baslik:`Disco · Kursmaterial / Kurs materyali`,sv:`Kursmaterial

📚 Kursmaterial
1. Session 9 – Secure by default

Tisdag 17 november kl. 13.00–15.00

Vi går igenom varför säkerhet bör vara ett standardbeteende och inte något som måste slås på i efterhand. Sedan gör vi en strukturerad granskning av SecureHubs konfiguration och kod: bind-adress, sessionscookie, felhantering och diagnostiksidor. Vi diskuterar vilka standardvärden som är rimliga lokalt och vilka som skulle vara ett problem i produktion.

Inspelningen och presentationen läggs upp under Inspelningar efter sessionen.

2. Session 10 – Försvar på djupet

Torsdag 19 november kl. 13.00–15.00

Vi utgår från ett gemensamt case i SecureHub och resonerar kring vad som händer när en enskild säkerhetskontroll fallerar. Vi tittar på hur flera kompletterande lager, till exempel behörighetskontroll, säkra standardvärden och begränsad information i svaren, tillsammans minskar risken. Sessionen kombinerar härdning och säker kodgranskning.

Inspelningen och presentationen läggs upp under Inspelningar efter sessionen.`,tr:`Kurs materyali

📚 Kurs materyali
1. Oturum 9 – Secure by default

Salı 17 Kasım, 13.00–15.00

Güvenliğin neden sonradan açılması gereken bir şey değil, varsayılan bir davranış olması gerektiğini gözden geçiriyoruz. Sonra SecureHub’ın yapılandırmasını ve kodunu yapılandırılmış biçimde inceliyoruz: bind adresi, oturum çerezi, hata yönetimi ve diagnostik sayfaları. Yerelde hangi varsayılan değerlerin makul, üretimde hangilerinin sorun olacağını tartışıyoruz.

Kayıt ve sunum, oturumdan sonra Kayıtlar (Inspelningar) bölümüne yüklenir.

2. Oturum 10 – Derinlemesine savunma

Perşembe 19 Kasım, 13.00–15.00

SecureHub’da ortak bir vakadan yola çıkıyor ve tek bir güvenlik kontrolü çöktüğünde ne olduğu üzerine akıl yürütüyoruz. Yetki kontrolü, güvenli varsayılanlar ve yanıtlarda sınırlı bilgi gibi birbirini tamamlayan birden fazla katmanın birlikte riski nasıl azalttığına bakıyoruz. Oturum, sertleştirme ile güvenli kod incelemesini birleştirir.

Kayıt ve sunum, oturumdan sonra Kayıtlar (Inspelningar) bölümüne yüklenir.`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=b6b21a87-c6d4-45a0-9703-43c0cda1d03f&drawerTab=module`},{tip:`metin`,baslik:`Disco · Uppgifter / Görevler`,sv:`Uppgifter

Veckans uppgifter
✅ Labb: Säkra standardinställningar i SecureHub

Arbeta igenom labs/week-05-secure-defaults.md i SecureHub. Veckans labb är mer granskning än åtgärd. Använd kursens arbetsmodell:

Identifiera: Inventera SecureHubs standardvärden för bind-adress, sessionscookie, felstatus och diagnostiksidor. Börja i src/config.ts, src/server.ts, src/auth/session.ts och src/middleware/errors.ts.
Påvisa: Verifiera att appen endast lyssnar på loopback. Undersök hur oväntade fel hanteras: vad får användaren se när något går fel, och exponeras interna detaljer?
Åtgärda: Avgör vilka standardvärden som är avsiktliga lokala begränsningar och vilka som måste ändras före produktion. Dokumentera det i en kort konfigurationschecklista. Själva åtgärden av felhanteringen gör vi i Vecka 11 (labb 7).
Verifiera: Skriv minst ett regressionstest som skyddar en säker standardinställning du vill behålla, och motivera kort varför just den är viktig.

Extra: Lägg till ett försvarslager själv. Vad borde appen göra om den startas i produktion utan en egen sessionshemlighet? Implementera det beteende du tycker är säkrast och skriv ett test för det.

Tips: Kör curl -i http://127.0.0.1:3000/health medan appen är igång för att se vilka headers SecureHub skickar. Även headers är en del av attackytan.

✅ Valfri fördjupning: PortSwigger

Om du blir klar tidigt: gör PortSwiggers labb om källkod som läcker via backupfiler (länk under Deep-dive). Fundera på vilken standardinställning eller rutin som hade förhindrat läckan.

Inlämning? Labben lämnas inte in. Vi går igenom lösningarna i början av nästa session.

✅ Inför examinationen

Vi är nu i kursvecka 5. Område A och B bör vara klara, och område C (lösenordsbyte) bör vara nära färdigt. Det här är en bra vecka att börja analysera område D (diagnostik). Område D handlar om säkra standardinställningar, hemligheter, felhantering och loggning, alltså precis det vi granskar i veckans labb. Du behöver inte åtgärda allt i D än. Fel- och loggningsdelarna gör vi tillsammans i Vecka 11.

Har du frågor om din examinationskod? Skicka dem som DM, inte i kanalen.`,tr:`Görevler

Haftanın görevleri
✅ Lab: SecureHub’da güvenli varsayılan ayarlar

SecureHub’daki labs/week-05-secure-defaults.md dosyasını baştan sona çalış. Haftanın labı düzeltmeden çok incelemedir. Kursun çalışma modelini kullan:

Tanımla: SecureHub’ın bind adresi, oturum çerezi, hata durumu ve diagnostik sayfaları için varsayılan değerlerini envanterle. src/config.ts, src/server.ts, src/auth/session.ts ve src/middleware/errors.ts ile başla.
Göster: Uygulamanın yalnızca loopback’te dinlediğini doğrula. Beklenmeyen hataların nasıl ele alındığını incele: bir şey ters gittiğinde kullanıcı ne görüyor ve iç ayrıntılar açığa çıkıyor mu?
Düzelt: Hangi varsayılan değerlerin bilinçli yerel sınırlamalar, hangilerinin üretimden önce değişmesi gerektiğini belirle. Bunu kısa bir yapılandırma kontrol listesinde belgele. Hata yönetiminin asıl düzeltmesini 11. Haftada (lab 7) yapıyoruz.
Doğrula: Korumak istediğin güvenli bir varsayılan ayarı koruyan en az bir regresyon testi yaz ve neden tam olarak onun önemli olduğunu kısaca gerekçelendir.

Ekstra: Kendin bir savunma katmanı ekle. Uygulama, kendi oturum sırrı olmadan üretimde başlatılırsa ne yapmalı? En güvenli bulduğun davranışı uygula ve bunun için bir test yaz.

İpucu: SecureHub’ın hangi header’ları gönderdiğini görmek için uygulama çalışırken curl -i http://127.0.0.1:3000/health komutunu çalıştır. Header’lar da saldırı yüzeyinin parçasıdır.

✅ İsteğe bağlı derinleşme: PortSwigger

Erken bitirirsen: PortSwigger’ın yedek dosyalar yoluyla sızan kaynak kodu labını yap (bağlantı Derinleşme altında). Sızıntıyı hangi varsayılan ayar veya rutin önleyebilirdi, düşün.

Teslim? Lab teslim edilmez. Çözümleri bir sonraki oturumun başında gözden geçiriyoruz.

✅ Sınava hazırlık

Şimdi kurs haftası 5’tesin. A ve B alanları bitmiş, C alanı (parola değişimi) neredeyse bitmiş olmalı. D alanını (diagnostik) analiz etmeye başlamak için iyi bir hafta. D alanı güvenli varsayılan ayarlar, sırlar, hata yönetimi ve loglamayla ilgilidir; yani tam olarak bu haftanın labında incelediğimiz şey. D’nin her şeyini henüz düzeltmen gerekmiyor. Hata ve loglama kısımlarını 11. Haftada birlikte yapıyoruz.

Sınav kodun hakkında sorun mu var? Bunları kanala değil, DM olarak gönder.`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=be139339-96c5-45c0-b722-20cac609e501&drawerTab=module`},{tip:`metin`,baslik:`Disco · Självstudier / Bireysel çalışma`,sv:`(NOTE: drawer text only; page also embeds an interactive widget — quiz/Sabotören — not in page text.)

Självstudier: Säkra standardinställningar och försvar på djupet

Den här veckan undersöker du vad SecureHub gör när en inställning saknas och hur flera skydd kan komplettera varandra.

Börja med quizet. I Sabotören granskar du ett skyddslager i taget. I kodgranskningen bedömer du vilket skydd som saknas. Gör övningarna mellan torsdag och tisdag. Räkna med 3–4 timmar.

Frivilligt men rekommenderat. Inget lämnas in och inget betygsätts.

Arbeta i din lokala SecureHub-mapp med fiktiva testdata. Spara dina labbändringar med Git innan du börjar.

Vill du ha mer plats? Öppna vecka 9 i helskärm.

Framstegen sparas i webbläsaren för det visningsläge du väljer. Fortsätt i samma läge nästa gång.

Fastnar du? Skriv i #cyber-for-devs-fall-2026 på Slack, eller ta med frågan till tisdag.`,tr:`Bireysel çalışma: Güvenli varsayılan ayarlar ve derinlemesine savunma

Bu hafta SecureHub’ın bir ayar eksik olduğunda ne yaptığını ve birden fazla korumanın birbirini nasıl tamamlayabileceğini inceliyorsun.

Quiz ile başla. Sabotör’de (Sabotören) bir koruma katmanını tek tek incelersin. Kod incelemesinde hangi korumanın eksik olduğunu değerlendirirsin. Alıştırmaları perşembe ile salı arasında yap. 3–4 saat hesapla.

İsteğe bağlı ama önerilir. Hiçbir şey teslim edilmez ve not verilmez.

Yerel SecureHub klasöründe kurgusal test verileriyle çalış. Başlamadan önce lab değişikliklerini Git ile kaydet.

Daha fazla yer ister misin? 9. haftayı tam ekranda aç.

İlerleme, seçtiğin görüntüleme modu için tarayıcıda saklanır. Bir sonraki sefer aynı modda devam et.

Takıldın mı? Slack’te #cyber-for-devs-fall-2026 kanalına yaz ya da soruyu salıya getir.`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=435f13d8-75f6-4003-a7a2-db32fb22e656&drawerTab=module`},{tip:`metin`,baslik:`Disco · Deep-dive / Derinleşme`,sv:`Deep-dive: Secure by default och försvar på djupet

Här är resurser för dig som vill gå djupare i veckans tema. Du behöver inte läsa allt. Använd dem som uppslagsverk när du arbetar med labben och examinationen.

📘 OWASP Top 10:2025 – A02 Security Misconfiguration

Osäkra standardinställningar, onödiga funktioner, för detaljerade felmeddelanden och saknad härdning.

📘 OWASP Top 10:2025 – A06 Insecure Design

Brister som inte går att lösa med en perfekt implementation, eftersom säkerhetskontrollen aldrig designades in från början.

📘 OWASP Secure Product Design Cheat Sheet

Kort genomgång av designprinciper som minsta privilegium, försvar på djupet och secure by default.

📘 Express: Production Best Practices – Security

Ramverkets egna rekommendationer för en Express-app i produktion, bland annat cookies, headers och beroenden. Bra att jämföra med SecureHub.

🧪 PortSwigger-labb: Source code disclosure via backup files

En kort labb där onödiga filer på servern läcker källkod och en hemlighet. Ett tydligt exempel på onödig attackyta.`,tr:`Derinleşme: Secure by default ve derinlemesine savunma

Haftanın temasında daha derine inmek isteyenler için kaynaklar burada. Hepsini okumana gerek yok. Lab ve sınav üzerinde çalışırken başvuru kaynağı olarak kullan.

📘 OWASP Top 10:2025 – A02 Security Misconfiguration

Güvensiz varsayılan ayarlar, gereksiz işlevler, aşırı ayrıntılı hata iletileri ve eksik sertleştirme.

📘 OWASP Top 10:2025 – A06 Insecure Design

Mükemmel bir uygulamayla çözülemeyen eksiklikler; çünkü güvenlik kontrolü en baştan tasarlanmamıştır.

📘 OWASP Secure Product Design Cheat Sheet

En az ayrıcalık, derinlemesine savunma ve secure by default gibi tasarım ilkelerinin kısa bir incelemesi.

📘 Express: Production Best Practices – Security

Çerçevenin, üretimdeki bir Express uygulaması için kendi önerileri; çerezler, header’lar ve bağımlılıklar dahil. SecureHub ile karşılaştırmak için iyi.

🧪 PortSwigger lab: Source code disclosure via backup files

Sunucudaki gereksiz dosyaların kaynak kodu ve bir sırrı sızdırdığı kısa bir lab. Gereksiz saldırı yüzeyinin net bir örneği.`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=c335441d-16f0-403e-b3b4-a43256ff7be3&drawerTab=module`},{tip:`metin`,baslik:`Disco quiz-sayfası · 02 · Sabotören: Ett lager i taget / 02 · Sabotör: Bir seferde bir katman`,sv:`02 · Sabotören: Ett lager i taget (120–155 minuter)

Teamet ska ändra appens konfiguration och lägga till en ny vy. Ni vill veta om en refaktorering råkar ta bort ett skydd eller göra ett osäkert undantag till standard.

Utgå från dina labbändringar. Skydda de bra valen med tester, utöka dem till fler svar och miljövärden och ta tillfälligt bort ett lager i taget. Målet är att kunna förklara **både vad som stoppas och vad som fortfarande kan hända**.

Arbeta i din lokala SecureHub-mapp. Kör \`git status\` och granska dina ändringar. Spara bara granskade kursfiler med \`git add <filnamn>\` och en commit; lägg inte till \`.env\`, databaser eller loggar. Skapa sedan en egen gren:

\`\`\`sh
git switch -c sjalvstudier-vecka-9
\`\`\`

Lägg testerna i \`tests/functional/app.test.ts\`, inne i befintlig \`describe\`. Kursens \`npm test\` kör den filen. Använd befintliga \`it\`, \`expect\`, \`request\`, \`app\`, \`credentials\` och \`loggedIn\`. Lägg till \`vi\` i importen från Vitest för miljötestet.

Kör din testsvit före ändringarna. Din version kan redan ha flera åtgärder, så vissa tester kan börja gröna. Efter den striktare startkontrollen behöver lokala körningar uttryckligt utvecklingsläge: Mac \`APP_ENV=development npm test\`; PowerShell \`$env:APP_ENV="development"\` följt av \`npm test\`.

Spara en ny commit när lösning och tester är gröna, före sabotagen. Ångra bara varje tillfällig ändring direkt i redigeraren och granska diffen. Återställ inte hela src till en äldre version. Ingen databasreset behövs för de nya testerna; tänk på att projektets befintliga testsvit kan återställa sin egen testdatabas.

### Inventera de val som gäller utan inställningar (15 minuter)

Läs \`src/config.ts\`, \`src/server.ts\`, \`src/auth/session.ts\`, \`src/app.ts\` och \`src/middleware/errors.ts\`. Gör en lista i dina anteckningar: **standardvärde, var det väljs, okej lokalt, beslut före produktion**. Ta med bind-adress, miljö, sessionshemlighet, cookieflaggor, X-Powered-By, CSP och debug-routes.

Starta bara din lokala övningsapp. Kontrollera adressen med \`lsof -nP -iTCP:3000 -sTCP:LISTEN\` på Mac eller \`netstat -ano | findstr :3000\` på Windows. Granska \`/health\` med \`curl -i http://127.0.0.1:3000/health\` eller \`curl.exe\` på Windows. Besök \`/debug/error\` och anteckna vad din version visar; åtgärda inte felsidan i den här uppgiften.

Ledtrådar:

- Sök efter ?? i config.ts. Läs även var de färdiga config-värdena används.

- En säker standard kan komma från biblioteket även när din kod inte anger den.

- Din version kan redan ha kodning eller en generell felsida. Dokumentera det du ser i stället för att återskapa en äldre version.

### Skydda headers även utanför startsidan (20–25 minuter)

Utgå från dina labbändringar. Skriv ett test som kräver att X-Powered-By saknas och att labbens \`Content-Security-Policy: default-src 'self'\` finns. Kontrollera \`/health\`, \`/login\`, en statisk stilmall och en saknad sida med förväntad statuskod.

Kör \`npm test\`. Om testet är rött: Lägg middleware för headern före statiska filer och routes i \`src/app.ts\`. Stäng av X-Powered-By där appen skapas. Kör igen.

Här testar vi exakt policyn från labben. Har du avsiktligt byggt en annan CSP behöver du granska dess direktiv och anpassa testet utan att försvaga skyddet.

Ledtrådar:

- Express har app.disable för en inställning som heter x-powered-by.

- Middleware som ligger efter express.static kan missa stilmallen, eftersom svaret redan har skickats.

- Report-Only är inte samma sak som en aktiv Content-Security-Policy.

### Skydda cookieflaggornas beteende (15–20 minuter)

Skriv ett test som loggar in som Alice, kräver förväntad inloggningsstatus och kontrollerar Set-Cookie för HttpOnly och SameSite=Strict. Om du själv har bytt cookiens namn, använd ditt valda namn i testet.

Kör testet. Ändra tillfälligt \`httpOnly\` till \`false\`, kör igen och återställ direkt. Prova också att ta bort raden helt. Varför kan det senare fortfarande ge grönt?

Förklara även varför testet av den lokala HTTP-inloggningen inte bevisar Secure i en produktionsmiljö. Du behöver inte sätta upp en proxy eller HTTPS i den här uppgiften.

Ledtrådar:

- Kakan finns i login.headers['set-cookie'][0] i kursens version.

- HttpOnly är på som standard i express-session. Testet ska skydda beteendet, inte att en viss rad finns.

### Testa saknade och felstavade miljövärden (25–30 minuter)

Bygg vidare på labbens startkontroll. En kontroll som bara körs när \`APP_ENV === 'production'\` missar en saknad variabel och stavfelet \`prod\`. Gör det lokala undantaget aktivt: Utan användbar SESSION_SECRET får bara exakt \`APP_ENV=development\` starta.

Testa production, saknad APP_ENV och prod med saknad, tom, blank eller känd lokal hemlighet. De ska nekas. Testa också att production med ett fiktivt testvärde fungerar och att uttryckligt development tillåter den lokala fallbacken. En kontroll som alltid kastar ska alltså inte bli godkänd.

Använd vi.stubEnv och återställ alltid i finally. Lägg till \`vi\` i befintlig import från Vitest. Återställ modulcachen före varje ny import, eftersom config läses vid importen.

Ledtrådar:

- Sätt PORT till ett giltigt värde i testet så att fel port inte råkar få ett hemlighetstest grönt.

- Kräv att felmeddelandet nämner SESSION_SECRET; kontrollera inte bara vilket fel som helst.

- Läser kontrollen en rå APP_ENV eller ett värde som redan fått fallbacken development?

### Se vad varje XSS-lager faktiskt stoppar (25–35 minuter)

Arbeta bara lokalt med fiktiva kommentarer i ärende 101. Behåll HttpOnly. Använd den ofarliga skriptkommentaren nedan, som bara ändrar sidtiteln:

\`\`\`html
<script>document.title = 'V9: skriptet kördes'<\/script>
\`\`\`

Anteckna resultatet för tre lägen, en ändring i taget:

1. Kodning med \`<%=\` och CSP på. Kommentaren visas som text.
2. Tillfälligt rå utskrift med \`<%-\` och CSP på. Inline-skriptet blockeras; kontrollera konsolen.
3. Rå utskrift och CSP tillfälligt borttagen. Skriptet ändrar titeln trots HttpOnly.

Ladda om ärendesidan efter varje ändring. Prova också kommentaren \`<a href="https://example.com/login">Logga in igen här</a>\` utan att följa länken. Vilket lager hindrar att den blir klickbar?

Återställ **både** kodning och CSP direkt och ta bort dina testkommentarer om din version har stöd för det. Annars kan de ligga kvar som ofarlig testtext med kodningen på. Lägg till ett HTTP-test som skyddar kodningen.

Ledtrådar:

- CSP blockerar inte vanlig HTML i kommentaren. En falsk länk kan fortfarande visas om kodningen saknas.

- Ett grönt header-test kör inte skript. Använd sidans titel och webbläsarens konsol för observationen.

- SameSite stoppar inte ett skript som redan körs på den egna sidan.

### Sabotera en standard och lämna allt återställt (20–30 minuter)

Spara en commit när din avsedda lösning och tester är gröna. Gör sedan **ett** tillfälligt sabotage i taget och kör testerna. Återställ direkt efter varje försök.

**A:** Ta bort \`app.disable('x-powered-by')\`.

**B:** Flytta CSP-middleware efter \`express.static\`, eller byt aktiv CSP till enbart Report-Only.

**C:** Sätt \`sameSite: 'lax'\` i stället för strict.

**D:** Låt hemlighetskontrollen bara köras när rå APP_ENV är exakt production.

**E:** Byt endast kommentarutskriften till \`<%-\`, med CSP kvar.

Vilken förväntan blir röd? Skriv ned sambandet mellan ändring och test. Återställ allt, granska \`git diff\` och kör testerna igen. Prova också vanlig inloggning och att en vanlig kommentar fortfarande kan sparas.

Avsluta med en motivering på två meningar: Vilken standard skyddar mest när någon glömmer en inställning?

Ledtrådar:

- B kan ge grönt på /health men rött på den statiska stilmallen.

- D ska få fallen med saknad APP_ENV eller prod att fallera.

- E måste få kodningstestet rött även när CSP-testet fortsätter vara grönt.`,tr:`02 · Sabotör: Bir seferde bir katman (120–155 dakika)

Ekip uygulamanın yapılandırmasını değiştirecek ve yeni bir görünüm ekleyecek. Bir refaktoring’in (kodu yeniden düzenleme) yanlışlıkla bir korumayı kaldırıp kaldırmadığını ya da güvensiz bir istisnayı varsayılan yapıp yapmadığını bilmek istiyorsunuz.

Lab değişikliklerinden yola çık. İyi seçimleri testlerle koru, onları daha fazla yanıta ve ortam değerine genişlet ve bir seferde bir katmanı geçici olarak kaldır. Amaç, **hem neyin durdurulduğunu hem de neyin hâlâ olabileceğini** açıklayabilmek.

Yerel SecureHub klasöründe çalış. \`git status\` çalıştır ve değişikliklerini incele. Yalnızca incelediğin kurs dosyalarını \`git add <dosyaadı>\` ve bir commit ile kaydet; \`.env\`, veritabanları veya logları ekleme. Sonra kendi branch’ini aç:

\`\`\`sh
git switch -c sjalvstudier-vecka-9
\`\`\`

Testleri \`tests/functional/app.test.ts\` içinde, mevcut \`describe\`’ın içine koy. Kursun \`npm test\` komutu o dosyayı çalıştırır. Mevcut \`it\`, \`expect\`, \`request\`, \`app\`, \`credentials\` ve \`loggedIn\`’i kullan. Ortam testi için Vitest’ten yapılan import’a \`vi\` ekle.

Test takımını değişikliklerden önce çalıştır. Senin sürümünde zaten birkaç düzeltme olabilir; bu yüzden bazı testler yeşil başlayabilir. Daha sıkı başlangıç kontrolünden sonra yerel çalıştırmalar açık geliştirme modunu gerektirir: Mac \`APP_ENV=development npm test\`; PowerShell \`$env:APP_ENV="development"\` ve ardından \`npm test\`.

Çözüm ve testler yeşil olduğunda, sabotajdan önce yeni bir commit kaydet. Her geçici değişikliği yalnızca editörde hemen geri al ve diff’i incele. Tüm src’yi eski bir sürüme geri yükleme. Yeni testler için veritabanı sıfırlaması gerekmez; projenin mevcut test takımının kendi test veritabanını sıfırlayabileceğini aklında tut.

### Ayar olmadan geçerli olan seçimleri envanterle (15 dakika)

\`src/config.ts\`, \`src/server.ts\`, \`src/auth/session.ts\`, \`src/app.ts\` ve \`src/middleware/errors.ts\` dosyalarını oku. Notlarında bir liste yap: **varsayılan değer, nerede seçildiği, yerelde tamam mı, üretimden önceki karar**. Bind adresini, ortamı, oturum sırrını, çerez bayraklarını, X-Powered-By’ı, CSP’yi ve debug route’larını dahil et.

Yalnızca yerel alıştırma uygulamanı başlat. Adresi Mac’te \`lsof -nP -iTCP:3000 -sTCP:LISTEN\`, Windows’ta \`netstat -ano | findstr :3000\` ile kontrol et. \`/health\`’i \`curl -i http://127.0.0.1:3000/health\` ile (Windows’ta \`curl.exe\`) incele. \`/debug/error\`’ı ziyaret et ve sürümünün ne gösterdiğini not et; bu görevde hata sayfasını düzeltme.

İpuçları:

- config.ts içinde ?? ara. Hazır config değerlerinin nerede kullanıldığını da oku.

- Güvenli bir varsayılan, kodun belirtmediği durumda bile kütüphaneden gelebilir.

- Senin sürümünde zaten kodlama ya da genel bir hata sayfası olabilir. Eski bir sürümü yeniden oluşturmak yerine gördüğünü belgele.

### Header’ları ana sayfanın dışında da koru (20–25 dakika)

Lab değişikliklerinden yola çık. X-Powered-By’ın olmadığını ve labdaki \`Content-Security-Policy: default-src 'self'\`’in var olduğunu şart koşan bir test yaz. \`/health\`, \`/login\`, statik bir stil dosyası ve olmayan bir sayfayı beklenen durum koduyla kontrol et.

\`npm test\` çalıştır. Test kırmızıysa: \`src/app.ts\` içinde header için middleware’i statik dosyalardan ve route’lardan önce koy. X-Powered-By’ı uygulamanın oluşturulduğu yerde kapat. Tekrar çalıştır.

Burada labdaki politikanın tamamını test ediyoruz. Bilerek başka bir CSP kurduysan, direktiflerini incelemen ve korumayı zayıflatmadan testi uyarlaman gerekir.

İpuçları:

- Express’te x-powered-by adlı bir ayar için app.disable var.

- express.static’ten sonra duran middleware stil dosyasını kaçırabilir, çünkü yanıt zaten gönderilmiştir.

- Report-Only, aktif bir Content-Security-Policy ile aynı şey değildir.

### Çerez bayraklarının davranışını koru (15–20 dakika)

Alice olarak giriş yapan, beklenen giriş durumunu şart koşan ve Set-Cookie’de HttpOnly ve SameSite=Strict’i kontrol eden bir test yaz. Çerezin adını kendin değiştirdiysen, testte seçtiğin adı kullan.

Testi çalıştır. \`httpOnly\`’yi geçici olarak \`false\` yap, tekrar çalıştır ve hemen geri yükle. Satırı tamamen silmeyi de dene. İkincisi neden yine yeşil olabilir?

Ayrıca yerel HTTP girişinin testinin, bir üretim ortamında Secure’u neden kanıtlamadığını açıkla. Bu görevde bir proxy ya da HTTPS kurman gerekmiyor.

İpuçları:

- Çerez, kursun sürümünde login.headers['set-cookie'][0] içinde.

- express-session’da HttpOnly varsayılan olarak açık. Test, belirli bir satırın var olmasını değil, davranışı korumalı.

### Eksik ve yanlış yazılmış ortam değerlerini test et (25–30 dakika)

Labın başlangıç kontrolünün üzerine inşa et. Yalnızca \`APP_ENV === 'production'\` olduğunda çalışan bir kontrol, eksik bir değişkeni ve \`prod\` yazım hatasını kaçırır. Yerel istisnayı aktif yap: Kullanılabilir bir SESSION_SECRET olmadan yalnızca tam olarak \`APP_ENV=development\` başlayabilir.

production’ı, eksik APP_ENV’i ve eksik, boş, sadece boşluk içeren ya da bilinen yerel sırlı prod’u test et. Hepsi reddedilmeli. Ayrıca kurgusal bir test değeriyle production’ın çalıştığını ve açık development’ın yerel geri dönüşe izin verdiğini de test et. Yani her zaman hata fırlatan bir kontrol geçmemeli.

vi.stubEnv kullan ve her zaman finally içinde geri yükle. Vitest’ten mevcut import’a \`vi\` ekle. Her yeni import’tan önce modül önbelleğini sıfırla; çünkü config import sırasında okunur.

İpuçları:

- Testte PORT’u geçerli bir değere ayarla; böylece yanlış port yanlışlıkla bir sır testini yeşil yapmasın.

- Hata mesajının SESSION_SECRET’tan bahsetmesini şart koş; sadece herhangi bir hatayı kontrol etme.

- Kontrol ham bir APP_ENV’i mi okuyor, yoksa zaten development geri dönüşünü almış bir değeri mi?

### Her XSS katmanının gerçekte neyi durdurduğunu gör (25–35 dakika)

Yalnızca yerelde, 101 numaralı talepteki kurgusal yorumlarla çalış. HttpOnly’yi koru. Yalnızca sayfa başlığını değiştiren aşağıdaki zararsız betik yorumunu kullan:

\`\`\`html
<script>document.title = 'V9: skriptet kördes'<\/script>
\`\`\`

Sonucu üç durum için not et, her seferinde tek değişiklik:

1. \`<%=\` ile kodlama ve CSP açık. Yorum metin olarak görünür.
2. Geçici olarak \`<%-\` ile ham yazdırma ve CSP açık. Inline betik engellenir; konsolu kontrol et.
3. Ham yazdırma ve CSP geçici olarak kaldırılmış. Betik, HttpOnly’ye rağmen başlığı değiştirir.

Her değişiklikten sonra talep sayfasını yeniden yükle. Ayrıca bağlantıyı takip etmeden \`<a href="https://example.com/login">Logga in igen här</a>\` yorumunu da dene. Hangi katman onun tıklanabilir olmasını engelliyor?

**Hem** kodlamayı **hem** CSP’yi hemen geri yükle ve sürümün destekliyorsa test yorumlarını sil. Aksi halde kodlama açıkken zararsız test metni olarak kalabilirler. Kodlamayı koruyan bir HTTP testi ekle.

İpuçları:

- CSP, yorumdaki sıradan HTML’i engellemez. Kodlama yoksa sahte bir bağlantı yine de gösterilebilir.

- Yeşil bir header testi betik çalıştırmaz. Gözlem için sayfanın başlığını ve tarayıcı konsolunu kullan.

- SameSite, kendi sayfanda zaten çalışan bir betiği durdurmaz.

### Bir varsayılanı sabote et ve her şeyi geri yüklenmiş bırak (20–30 dakika)

Amaçladığın çözüm ve testler yeşil olduğunda bir commit kaydet. Sonra bir seferde **bir** geçici sabotaj yap ve testleri çalıştır. Her denemeden hemen sonra geri yükle.

**A:** \`app.disable('x-powered-by')\`’ı kaldır.

**B:** CSP middleware’ini \`express.static\`’ten sonraya taşı ya da aktif CSP’yi yalnızca Report-Only ile değiştir.

**C:** strict yerine \`sameSite: 'lax'\` yaz.

**D:** Sır kontrolünün yalnızca ham APP_ENV tam olarak production iken çalışmasını sağla.

**E:** Sadece yorum çıktısını \`<%-\` yap, CSP yerinde kalsın.

Hangi beklenti kırmızı oluyor? Değişiklik ile test arasındaki bağlantıyı yaz. Her şeyi geri yükle, \`git diff\`’i incele ve testleri tekrar çalıştır. Normal girişi ve sıradan bir yorumun hâlâ kaydedilebildiğini de dene.

İki cümlelik bir gerekçeyle bitir: Biri bir ayarı unuttuğunda hangi varsayılan en çok korur?

İpuçları:

- B, /health’te yeşil ama statik stil dosyasında kırmızı verebilir.

- D, eksik APP_ENV ya da prod durumlarını başarısız yapmalı.

- E, CSP testi yeşil kalsa bile kodlama testini kırmızı yapmalı.`,url:`https://saker-kodning.pages.dev/?embed=1&week=9`},{tip:`metin`,baslik:`Disco quiz-sayfası · 04 · Extra: Granska fler gränser / 04 · Ekstra: Daha fazla sınırı incele`,sv:`04 · Extra: Granska fler gränser (30–60 minuter, frivilligt)
Välj det som passar. Alla referenser här kan läsas utan konto.

**Extra i SecureHub:** Låt Alice läsa ett eget ärende med 200. Testa sedan ett främmande och ett saknat ärende. Ändra läsrouten så att båda ger 404, med bibehållen behörighetskontroll. Kontrollera att det egna ärendet fortfarande fungerar. Jämför även innehållet i svaren; samma statuskod betyder inte automatiskt att all information är dold.

Felsidans åtgärd och ett nytt loggsystem ingår inte i veckans kärnuppgift.
- OWASP Content Security Policy Cheat Sheet — Läs om försvar på djupet och skillnaden mellan aktiv CSP och Report-Only. Varför behöver kodningen vara kvar?
  https://cheatsheetseries.owasp.org/cheatsheets/Content_Security_Policy_Cheat_Sheet.html
- OWASP Secure Product Design Cheat Sheet — Koppla principerna om säkra standarder och försvar på djupet till en konkret ändring du gjorde.
  https://cheatsheetseries.owasp.org/cheatsheets/Secure_Product_Design_Cheat_Sheet.html
- Express: Production Best Practices — Security — Läs om minskad fingerprinting och säkra cookies. Vad kan app.disable göra, och vad måste fortfarande lösas?
  https://expressjs.com/en/advanced/best-practice-security/
- PortSwigger: Source code disclosure via backup files — Läs avsnittet om backupfiler och onödig attackyta, samma ämne som session 9:s valfria fördjupning. Den tidigare direkta labblänken är inte längre tillgänglig.
  https://portswigger.net/web-security/information-disclosure/exploiting#source-code-disclosure-via-backup-files`,tr:`04 · Ekstra: Daha fazla sınırı incele (30–60 dakika, isteğe bağlı)
Sana uyanı seç. Buradaki tüm kaynaklar hesap olmadan okunabilir.

**SecureHub’da ekstra:** Alice’in kendi talebini 200 ile okumasını sağla. Sonra yabancı bir talebi ve olmayan bir talebi dene. Okuma route’unu, yetki kontrolünü koruyarak ikisi de 404 verecek şekilde değiştir. Kendi talebin hâlâ çalıştığını kontrol et. Yanıtların içeriğini de karşılaştır; aynı durum kodu, tüm bilginin gizli olduğu anlamına otomatik olarak gelmez.

Hata sayfasının düzeltilmesi ve yeni bir log sistemi, haftanın temel görevine dahil değil.
- OWASP Content Security Policy Cheat Sheet — Derinlemesine savunmayı ve aktif CSP ile Report-Only arasındaki farkı oku. Kodlamanın neden yerinde kalması gerekir?
  https://cheatsheetseries.owasp.org/cheatsheets/Content_Security_Policy_Cheat_Sheet.html
- OWASP Secure Product Design Cheat Sheet — Güvenli varsayılanlar ve derinlemesine savunma ilkelerini yaptığın somut bir değişikliğe bağla.
  https://cheatsheetseries.owasp.org/cheatsheets/Secure_Product_Design_Cheat_Sheet.html
- Express: Production Best Practices — Security — Parmak izi (fingerprinting) azaltma ve güvenli çerezler hakkında oku. app.disable ne yapabilir ve neyin hâlâ çözülmesi gerekir?
  https://expressjs.com/en/advanced/best-practice-security/
- PortSwigger: Source code disclosure via backup files — Yedek dosyalar ve gereksiz saldırı yüzeyi bölümünü oku; 9. oturumun isteğe bağlı derinleşmesiyle aynı konu. Önceki doğrudan lab bağlantısı artık erişilebilir değil.
  https://portswigger.net/web-security/information-disclosure/exploiting#source-code-disclosure-via-backup-files`,url:`https://saker-kodning.pages.dev/?embed=1&week=9`},{tip:`metin`,baslik:`Disco quiz-sayfası · 05 · Reflektion / 05 · Düşünme`,sv:`05 · Reflektion (10 minuter)
Svaren sparas bara lokalt. Använd fiktiva exempel och ta med en fråga till nästa session.
- Vilken saknad eller felstavad inställning skulle din första lösning ha missat? Vad gör appen i det fallet nu?
- Vilket skydd fanns kvar när du tog bort ett annat? Beskriv också en sak det kvarvarande skyddet inte stoppade.
- Vilket test skulle du vilja ha före nästa refaktorering, och vad vill du fråga om på tisdag?
`,tr:`05 · Düşünme (Reflektion) (10 dakika)
Cevaplar yalnızca yerelde saklanır. Kurgusal örnekler kullan ve bir sonraki oturuma bir soru getir.
- İlk çözümün hangi eksik ya da yanlış yazılmış ayarı kaçırırdı? Uygulama o durumda şimdi ne yapıyor?
- Başka bir korumayı kaldırdığında hangi koruma kalıyordu? Kalan korumanın durdurmadığı bir şeyi de anlat.
- Bir sonraki refaktoring’den önce hangi testi isterdin ve salı günü neyi sormak istiyorsun?`,url:`https://saker-kodning.pages.dev/?embed=1&week=9`},{tip:`link`,baslik:`Inspelning · Torsdag 19 november — Försvar på djupet`,sv:`Torsdag 19 november — Försvar på djupet. mp4 inte fångad än. Länk till samlingen Inspelningar.`,tr:`Torsdag 19 november — Försvar på djupet. mp4 henüz alınmadı. Inspelningar koleksiyonuna bağlantı.`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/collection/Q29sbGVjdGlvbjozODI1Mw==`},{tip:`link`,baslik:`Inspelning · Tisdag 17 november — Säkra standardinställningar`,sv:`Tisdag 17 november — Säkra standardinställningar. mp4 inte fångad än. Länk till samlingen Inspelningar.`,tr:`Tisdag 17 november — Säkra standardinställningar. mp4 henüz alınmadı. Inspelningar koleksiyonuna bağlantı.`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/collection/Q29sbGVjdGlvbjozODI1Mw==`}],kaynaklar:[{tur:`disco`,yol:`/workspace/disco/cyber-v09-introduktion.md`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=9b779647-5d3a-4c15-b66a-b7383bcfc86d&drawerTab=module`,tarih:`2026-12-03`},{tur:`disco`,yol:`/workspace/disco/cyber-v09-kursmaterial.md`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=b6b21a87-c6d4-45a0-9703-43c0cda1d03f&drawerTab=module`,tarih:`2026-12-03`},{tur:`disco`,yol:`/workspace/disco/cyber-v09-uppgifter.md`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=be139339-96c5-45c0-b722-20cac609e501&drawerTab=module`,tarih:`2026-12-03`},{tur:`disco`,yol:`/workspace/disco/cyber-v09-sjalvstudier.md`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=435f13d8-75f6-4003-a7a2-db32fb22e656&drawerTab=module`,tarih:`2026-12-03`},{tur:`disco`,yol:`/workspace/disco/cyber-v09-deepdive-secure-by-default.md`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=c335441d-16f0-403e-b3b4-a43256ff7be3&drawerTab=module`,tarih:`2026-12-03`},{tur:`disco`,yol:`/workspace/disco/cyber-v09-quiz.md`,url:`https://saker-kodning.pages.dev/?embed=1&week=9`,tarih:`2026-12-03`,not:`Quiz + Sabotören + reflektion (gömülü site, salt okunur)`},{tur:`disco`,yol:`/workspace/disco/recordings.md`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/collection/Q29sbGVjdGlvbjozODI1Mw==`,tarih:`2026-12-07`,not:`Kısmi Inspelningar listesi`}]},"cyber-v10":{icerik:[{tip:`metin`,baslik:`Disco · Introduktion och läromål / Giriş ve öğrenme hedefleri`,sv:`Introduktion och läromål

Dags att dra igång!

Hittills har vi tagit oss an en sårbarhetsklass i taget: behörighetskontroll, injection, identitet, lösenord, hemligheter och säkra standardinställningar. Den här veckan vänder vi på perspektivet. I stället för att leta efter en ny brist läser vi koden som en granskare och frågar: vilket mönster orsakade bristen, och löser åtgärden verkligen grundorsaken?

Vi tittar också på hur du bevisar att en åtgärd håller. Ett test som bara visar att det fungerar räcker inte. Du behöver också visa att det otillåtna nekas, även när någon försöker gå runt åtgärden.

Läromål för veckan

✓ Granska kod ur ett säkerhetsperspektiv och känna igen återkommande felmönster, som saknad ägarkontroll, strängbyggd SQL, oescapad utdata och friformig fältuppdatering.

✓ Jämföra en sårbar och en säkrare implementation och formulera vad det är som faktiskt gör den säkrare varianten säker.

✓ Bedöma om en åtgärd hanterar grundorsaken eller bara döljer symptomet.

✓ Skriva positiva och negativa tester som verifierar både avsedd funktionalitet och att otillåtna åtgärder nekas.

✓ Pröva om en åtgärd går att kringgå med en närliggande variant av anropet, och justera den om testet avslöjar en lucka.

Inför veckan: Du behöver inte installera något nytt. Fortsätt med SecureHub i samma mapp som tidigare.`,tr:`Giriş ve öğrenme hedefleri

Hadi başlayalım!

Şimdiye kadar zafiyet sınıflarını teker teker ele aldık: yetki kontrolü, injection, kimlik, parolalar, sırlar ve güvenli varsayılan ayarlar. Bu hafta bakış açısını çeviriyoruz. Yeni bir eksiklik aramak yerine kodu bir inceleyici olarak okuyor ve soruyoruz: eksikliğe hangi desen yol açtı ve düzeltme gerçekten kök nedeni çözüyor mu?

Bir düzeltmenin sağlam olduğunu nasıl kanıtlayacağına da bakıyoruz. Yalnızca çalıştığını gösteren bir test yeterli değil. İzin verilmeyenin, birisi düzeltmeyi atlatmaya çalıştığında bile reddedildiğini de göstermen gerekir.

Haftanın öğrenme hedefleri

✓ Kodu güvenlik açısından incelemek ve eksik sahiplik kontrolü, string ile kurulan SQL, escape edilmemiş çıktı ve serbest biçimli alan güncellemesi gibi yinelenen hata desenlerini tanımak.

✓ Savunmasız ve daha güvenli bir uygulamayı karşılaştırmak ve güvenli varyantı gerçekten güvenli yapan şeyi ifade etmek.

✓ Bir düzeltmenin kök nedeni mi ele aldığını yoksa yalnızca belirtiyi mi gizlediğini değerlendirmek.

✓ Hem amaçlanan işlevi hem de izin verilmeyen eylemlerin reddedildiğini doğrulayan pozitif ve negatif testler yazmak.

✓ Bir düzeltmenin, çağrının yakın bir varyantıyla atlatılıp atlatılamayacağını denemek ve test bir boşluk ortaya çıkarırsa düzeltmeyi ayarlamak.

Haftaya girerken: Yeni bir şey kurman gerekmiyor. SecureHub ile daha önceki klasörde devam et.`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=2d89617e-1755-4358-87e3-81632775f8c4&drawerTab=module`},{tip:`metin`,baslik:`Disco · Kursmaterial / Kurs materyali`,sv:`Kursmaterial

📚 Kursmaterial
1. Session 11 – Säker kodgranskning och säkerhetsmönster

Tisdag 24 november kl. 13.00–15.00

Vi granskar SecureHub och kortare fristående kodexempel med en granskares ögon. Vi jämför sårbara och säkrare implementationer av samma funktion, sätter namn på de mönster som återkommer och tränar på att skilja en riktig åtgärd från en skenlösning. Fokus ligger på teknisk granskning av koden, inte på granskningsprocesser i team. Det kommer i nästa kurs.

Inspelningen och presentationen läggs upp under Inspelningar efter sessionen.

2. Session 12 – Säkerhetstestning och robust implementation

Torsdag 26 november kl. 13.00–15.00

Vi kombinerar flera av kursens säkerhetsprinciper i samma implementation och verifierar dem med positiva och negativa tester. Vi försöker aktivt kringgå våra egna åtgärder med andra HTTP-metoder, andra fält och andra ID-format, och justerar implementationen när testerna hittar en lucka.

Inspelningen och presentationen läggs upp under Inspelningar efter sessionen.`,tr:`Kurs materyali

📚 Kurs materyali
1. Oturum 11 – Güvenli kod incelemesi ve güvenlik desenleri

Salı 24 Kasım, 13.00–15.00

SecureHub’ı ve kısa bağımsız kod örneklerini bir inceleyicinin gözüyle inceliyoruz. Aynı işlevin savunmasız ve daha güvenli uygulamalarını karşılaştırıyor, tekrar eden desenlere ad veriyor ve gerçek bir düzeltmeyi sahte çözümden ayırmayı çalışıyoruz. Odak, kodun teknik incelemesidir; ekiplerdeki inceleme süreçleri değil. O, bir sonraki kursta gelecek.

Kayıt ve sunum, oturumdan sonra Kayıtlar (Inspelningar) bölümüne yüklenir.

2. Oturum 12 – Güvenlik testi ve sağlam uygulama

Perşembe 26 Kasım, 13.00–15.00

Kursun birkaç güvenlik ilkesini aynı uygulamada birleştiriyor ve pozitif ve negatif testlerle doğruluyoruz. Kendi düzeltmelerimizi diğer HTTP metotları, diğer alanlar ve diğer ID biçimleriyle aktif olarak atlatmaya çalışıyor ve testler bir boşluk bulduğunda uygulamayı ayarlıyoruz.

Kayıt ve sunum, oturumdan sonra Kayıtlar (Inspelningar) bölümüne yüklenir.`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=6df7b512-c6c2-4494-ab8b-88ec490a5f45&drawerTab=module`},{tip:`metin`,baslik:`Disco · Uppgifter / Görevler`,sv:`Uppgifter

Veckans uppgifter
✅ Labb: Kodgranskning och säkerhetstestning i SecureHub

Arbeta igenom labs/week-06-code-review-testing.md i SecureHub. Labben har två delar, och du använder kursens arbetsmodell genom båda:

Del A: Säker kodgranskning och säkerhetsmönster
Identifiera: Välj två eller tre brister du redan har arbetat med (labb 1–4) och läs koden igen som om du granskade den åt en kollega. Sätt namn på mönstret som orsakade bristen.
Påvisa: Jämför den sårbara varianten med en säkrare implementation av samma funktion. Beskriv skillnaden i en mening: Vad är det som faktiskt gör den säkrare varianten säker?
Åtgärda: Granska en given åtgärd, din egen eller en kollegas, och avgör om den löser grundorsaken eller bara döljer symptomet. Leta efter skenlösningar: Filtrering i gränssnittet, hårdkodade undantag för enstaka ID eller validering bara på klienten.
Del B: Säkerhetstestning och robust implementation
Verifiera: Skriv minst ett positivt test (avsedd funktionalitet fungerar fortfarande) och minst ett negativt test (den otillåtna åtgärden nekas) för en av bristerna från Del A.
Kombinera: Testa gärna mer än en säkerhetsegenskap i samma övning, till exempel både åtkomstkontroll och korrekt statuskod.
Pröva att kringgå: Testa en närliggande variant av anropet, till exempel en annan HTTP-metod, ett annat fält eller ett annat ID-format. Justera åtgärden om testet hittar en lucka.
Kontrollera: Kör hela testsviten och se till att den normala funktionaliteten fortfarande fungerar.

Tips: Om en åtgärd jämför ett ID som en sträng, pröva samma ID skrivet på ett annat sätt. En skenlösning bryter ofta också avsedd funktionalitet, så låt dina positiva tester täcka flera roller.

✅ Valfri fördjupning: PortSwigger

Om du blir klar tidigt: gör PortSwiggers labb där en behörighetskontroll går att kringgå genom att byta HTTP-metod (länk under Deep-dive). Fundera på vilket test som hade fångat bristen.

Inlämning? Labben lämnas inte in. Vi går igenom lösningarna i början av nästa session.

✅ Inför examinationen

Vi är nu i kursvecka 6. Enligt det rekommenderade tempot ska område A–C vara klara, område D analyserat och område E (förhandsvisning av kommentarer) påbörjat. Område E handlar om att granska en befintlig åtgärd och avgöra om den verkligen löser problemet, alltså precis det du tränar på i veckans Del A.

Gå också igenom dina tester för A–C med veckans frågor i bakhuvudet: Har du både positiva och negativa tester? Har du provat att kringgå din egen åtgärd?

Har du frågor om din examinationskod? Skicka dem som DM, inte i kanalen.`,tr:`Görevler

Haftanın görevleri
✅ Lab: SecureHub’da kod incelemesi ve güvenlik testi

SecureHub’daki labs/week-06-code-review-testing.md dosyasını baştan sona çalış. Labın iki bölümü var ve ikisinde de kursun çalışma modelini kullanıyorsun:

Bölüm A: Güvenli kod incelemesi ve güvenlik desenleri
Tanımla: Daha önce üzerinde çalıştığın iki veya üç eksikliği seç (lab 1–4) ve kodu bir meslektaşın için inceliyormuş gibi yeniden oku. Eksikliğe yol açan desene ad ver.
Göster: Savunmasız varyantı, aynı işlevin daha güvenli bir uygulamasıyla karşılaştır. Farkı tek cümleyle anlat: Güvenli varyantı gerçekten güvenli yapan nedir?
Düzelt: Verilen bir düzeltmeyi, kendi düzeltmeni ya da bir meslektaşınınkini incele ve kök nedeni çözüp çözmediğine ya da yalnızca belirtiyi gizleyip gizlemediğine karar ver. Sahte çözümleri ara: Arayüzde filtreleme, tek tek ID’ler için sabit kodlanmış istisnalar veya yalnızca istemcide doğrulama.
Bölüm B: Güvenlik testi ve sağlam uygulama
Doğrula: Bölüm A’daki eksikliklerden biri için en az bir pozitif test (amaçlanan işlev hâlâ çalışıyor) ve en az bir negatif test (izin verilmeyen eylem reddediliyor) yaz.
Birleştir: Aynı alıştırmada birden fazla güvenlik özelliğini test etmeyi dene; örneğin hem erişim kontrolünü hem doğru durum kodunu.
Atlatmayı dene: Çağrının yakın bir varyantını test et; örneğin başka bir HTTP metodu, başka bir alan veya başka bir ID biçimi. Test bir boşluk bulursa düzeltmeyi ayarla.
Kontrol et: Tüm test takımını çalıştır ve normal işlevin hâlâ çalıştığından emin ol.

İpucu: Bir düzeltme bir ID’yi string olarak karşılaştırıyorsa aynı ID’yi başka biçimde yazarak dene. Sahte bir çözüm çoğu zaman amaçlanan işlevi de bozar; bu yüzden pozitif testlerin birden fazla rolü kapsasın.

✅ İsteğe bağlı derinleşme: PortSwigger

Erken bitirirsen: PortSwigger’ın, HTTP metodu değiştirilerek bir yetki kontrolünün atlatılabildiği labını yap (bağlantı Derinleşme altında). Hangi testin eksikliği yakalayacağını düşün.

Teslim? Lab teslim edilmez. Çözümleri bir sonraki oturumun başında gözden geçiriyoruz.

✅ Sınava hazırlık

Şimdi kurs haftası 6’dasın. Önerilen tempoya göre A–C alanları bitmiş, D alanı analiz edilmiş ve E alanı (yorum önizlemesi) başlamış olmalı. E alanı, mevcut bir düzeltmeyi incelemek ve gerçekten sorunu çözüp çözmediğine karar vermekle ilgilidir; yani tam olarak haftanın Bölüm A’sında çalıştığın şey.

A–C için testlerini de haftanın sorularını aklında tutarak gözden geçir: Hem pozitif hem negatif testlerin var mı? Kendi düzeltmeni atlatmayı denedin mi?

Sınav kodun hakkında sorun mu var? Bunları kanala değil, DM olarak gönder.`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=25cbc370-cb35-4cc0-9709-e8a4a93fd9eb&drawerTab=module`},{tip:`metin`,baslik:`Disco · Självstudier / Bireysel çalışma`,sv:`(NOTE: drawer text only; page also embeds an interactive widget — quiz/Sabotören — not in page text.)

Självstudier: Kodgranskning och säkerhetstestning

Den här veckan övar du på att granska en säkerhetsåtgärd och avgöra om den löser grundorsaken. Du använder tester för att kontrollera att åtgärden fungerar i fler fall än det första exemplet.

Börja med quizet, fortsätt med Sabotören och använd sedan kodgranskningen för att motivera vilka tester du skulle välja. Gör övningarna mellan torsdag och tisdag. Räkna med 3–4 timmar.

Frivilligt men rekommenderat. Inget lämnas in och inget betygsätts.

Arbeta i din lokala SecureHub-mapp med fiktiva testdata. Spara dina labbändringar med Git innan du börjar.

Vill du ha mer plats? Öppna vecka 10 i helskärm.

Framstegen sparas i webbläsaren för det visningsläge du väljer. Fortsätt i samma läge nästa gång.

Fastnar du? Skriv i #cyber-for-devs-fall-2026 på Slack, eller ta med frågan till tisdag.`,tr:`Bireysel çalışma: Kod incelemesi ve güvenlik testi

Bu hafta bir güvenlik düzeltmesini incelemeyi ve kök nedeni çözüp çözmediğine karar vermeyi alıştırıyorsun. Düzeltmenin ilk örnekten daha fazla durumda çalıştığını kontrol etmek için testleri kullanıyorsun.

Quiz ile başla, Sabotör (Sabotören) ile devam et ve sonra hangi testleri seçeceğini gerekçelendirmek için kod incelemesini kullan. Alıştırmaları perşembe ile salı arasında yap. 3–4 saat hesapla.

İsteğe bağlı ama önerilir. Hiçbir şey teslim edilmez ve not verilmez.

Yerel SecureHub klasöründe kurgusal test verileriyle çalış. Başlamadan önce lab değişikliklerini Git ile kaydet.

Daha fazla yer ister misin? 10. haftayı tam ekranda aç.

İlerleme, seçtiğin görüntüleme modu için tarayıcıda saklanır. Bir sonraki sefer aynı modda devam et.

Takıldın mı? Slack’te #cyber-for-devs-fall-2026 kanalına yaz ya da soruyu salıya getir.`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=0c53af71-595d-428c-ad0b-ee44a65f2202&drawerTab=module`},{tip:`metin`,baslik:`Disco · Deep-dive / Derinleşme`,sv:`Deep-dive: Kodgranskning och säkerhetstestning

Här är resurser för dig som vill gå djupare i veckans tema. Du behöver inte läsa allt. Använd dem som uppslagsverk när du arbetar med labben och examinationen. Vill du repetera testning mer generellt finns även deep-diven Testning och TDD från en tidigare vecka.

📘 OWASP Top 10:2025 – A06 Insecure Design
Varför vissa brister inte går att testa bort i efterhand, och hur säkerhetsegenskaper behöver vara definierade från början.

📘 OWASP Web Security Testing Guide (WSTG)
OWASP:s referens för hur webbapplikationer säkerhetstestas, uppdelad per område. Bra att slå upp i när du vill veta vad du borde testa.

📘 OWASP Application Security Verification Standard (ASVS)
En lista med konkreta, verifierbara säkerhetskrav. Användbar när du formulerar vilken säkerhetsegenskap ett test ska bevisa.

🧪 PortSwigger-labb: Method-based access control can be circumvented
En behörighetskontroll som bara gäller en HTTP-metod. Ett tydligt exempel på varför du ska testa närliggande varianter av ett anrop.`,tr:`Derinleşme: Kod incelemesi ve güvenlik testi

Haftanın temasında daha derine inmek isteyenler için kaynaklar burada. Hepsini okumana gerek yok. Lab ve sınav üzerinde çalışırken başvuru kaynağı olarak kullan. Testi daha genel olarak tekrar etmek istersen, önceki bir haftadan Test ve TDD derinleşmesi de var.

📘 OWASP Top 10:2025 – A06 Insecure Design
Bazı eksikliklerin sonradan testle neden giderilemediği ve güvenlik özelliklerinin en baştan nasıl tanımlanması gerektiği.

📘 OWASP Web Security Testing Guide (WSTG)
OWASP’ın web uygulamalarının güvenlik testinin nasıl yapılacağına dair, alanlara bölünmüş referansı. Neyi test etmen gerektiğini öğrenmek istediğinde bakmak için iyi.

📘 OWASP Application Security Verification Standard (ASVS)
Somut, doğrulanabilir güvenlik gereksinimlerinin listesi. Bir testin hangi güvenlik özelliğini kanıtlaması gerektiğini formüle ederken kullanışlı.

🧪 PortSwigger lab: Method-based access control can be circumvented
Yalnızca bir HTTP metodu için geçerli olan yetki kontrolü. Bir çağrının yakın varyantlarını neden test etmen gerektiğinin net bir örneği.`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=72bbf8ed-57f5-4b81-9108-a044ec609e87&drawerTab=module`},{tip:`metin`,baslik:`Disco quiz-sayfası · 02 · Sabotören: Testa fixen / 02 · Sabotör: Düzeltmeyi test et`,sv:`02 · Sabotören: Testa fixen (125–165 minuter)

Du granskar två ändringar inför en release: Profilsidan ska inte kunna ge högre behörighet, och fakturor ska bara visas för rätt användare. Kollegan säger att testerna är gröna.

Din uppgift är att avgöra **vilken regel testerna skyddar** och om fixen löser grundorsaken. Lägg till positiva och negativa fall, pröva en närliggande variant och visa hur en skenlösning avslöjas.

Arbeta i din lokala SecureHub-mapp. Granska \`git status\` och spara dina labbändringar med en commit. Lägg bara till granskade kursfiler, aldrig \`.env\`, databaser eller loggar. Skapa en egen gren:

\`\`\`sh
git switch -c sjalvstudier-vecka-10
\`\`\`

Lägg testerna i \`tests/functional/app.test.ts\`, inne i befintlig \`describe\`. Använd befintliga \`it\`, \`expect\`, \`loggedIn\` och \`credentials\`. Kursens \`npm test\` kör den filen. Har du den striktare miljökontrollen från förra veckan: På Mac \`APP_ENV=development npm test\`; i PowerShell \`$env:APP_ENV="development"\` följt av \`npm test\`.

Kör före ändringarna. Din version kan redan vara lagad, så tester kan börja gröna. Det är väntat. Spara en ny commit med gröna tester före tillfälliga sabotage; ångra bara varje sabotage direkt i redigeraren och granska diffen. Återställ inte hela src till en äldre labbversion. Testsviten använder sin egen databas och kan skapa om den.

### Granska med fyra frågor (20 minuter)

Jämför \`/invoices/:id\` med \`/tickets/:id\` och \`searchTickets\` med \`searchTicketsForUser\`. Läs även kommentarutskriften i \`src/views/ticket.ejs\` och fältvalet i \`src/routes/profile.ts\`.

Skriv ett fynd per mönster i dina anteckningar: **kodplats, indata, serverns antagande, risk, åtgärd, testidé**. Använd de fyra frågorna:

1. Vem får göra detta, och kontrolleras det på servern?
2. Kan indata ändra SQL-frågan?
3. Var skrivs datan ut, och kodas den för rätt sammanhang?
4. Vilka fält får klienten ändra?

Din version kan redan vara lagad. Beskriv då vilket skydd som finns och hur det kan försvinna; återställ inte gammal kurskod.

Ledtrådar:

- En säker sökfråga behöver både säker hantering av värden och rätt avgränsning av vilka objekt som får visas.

- Det finns inte nödvändigtvis samma hjälpfunktioner i din version som i slidesen. Jämför vad som faktiskt skrivs och hämtas.

### Testa både namnändring och otillåtna roller (25–35 minuter)

Bygg en profilmatris med tre fall: Vanlig namnändring, extra \`role=admin\` och extra \`role=support\`. En vanlig användare ska kunna byta namn och ska förbli user i alla fallen.

Kontrollera rollen i testdatabasen och prova vad Bob kan göra efter anropet. Återställ hans tidigare roll och namn i \`finally\`, så att även ett rött test lämnar resten av testsviten orörd. Skriv resultaten i dina anteckningar.

Exemplet använder \`it.each\` för att varje fall ska ha sin egen återställning. Testerna ska köras i den befintliga testmiljön, aldrig mot en databas med riktiga användare.

Ledtrådar:

- Utgå från loggedIn och credentials i den befintliga funktionella testfilen.

- Bob ska från början ha rollen user. Om inte, behöver du först reda ut dina testdata.

- En nekande status från POST bevisar inte att inget skrevs. Prova skyddade GET-anrop efteråt också.

### Pröva en fix som bara stoppar admin (15–20 minuter)

Om din profil fortfarande är sårbar: Prova först en spärr för bara \`role=admin\`. Om den redan är säker kan du på din lokala övningsgren tillfälligt ersätta anropet till \`updateDisplayName\` med skenlösningen under lösningsförslaget.

Kör profiltesterna och anteckna utfallet för varje fall: namnändring, admin, support. Varför kan två gröna rader dölja en brist?

Återställ sedan till en riktig allowlist: Läs och validera visningsnamnet och skriv bara det med \`updateDisplayName\`. Ta bort all kod som läser eller skriver klientens role. Kör igen.

Ledtrådar:

- Leta efter ett tillåtet alternativ till värdet admin.

- Support kan läsa Alices ärende 101. Det ska inte en vanlig Bob kunna göra.

- En fix som nekar all profiluppdatering kan inte klara det positiva testet.

### Testa samma faktura med tre id-format (25–35 minuter)

Testa att Alice kan se sin egen faktura och nekas Bobs faktura via \`2001\`, \`02001\` och \`002001\`. Kontrollera både en avsedd nekande status och att Bobs fakturanummer inte läcker. Acceptera 403 eller 404 om din dokumenterade lösning använder någon av dem; acceptera inte en krasch som säkerhetssvar.

Lägg till positiva fall för Bob och admin. Support ska inte få Bobs faktura enligt regeln här. Observera skillnaden mot supportens rättigheter till ärenden.

Vid behov: Lägg behörighetskontrollen efter att fakturan hämtats och före utskriften. Undvik undantag för ett särskilt id.

Ledtrådar:

- En variant med inledande nollor blir samma Number och kan nå samma databasrad.

- Att dölja fakturan i listan hindrar inte ett direkt anrop till detaljrouten.

- Ett test som enbart kräver status != 200 kan råka godkänna en 500-krasch.

### Lås fast ärenderegeln för alla roller (20–25 minuter)

Skriv en rollmatris för ärende 201: Bob som ägare, support och admin får läsa det; Alice får inte. Alice ska fortfarande få läsa sitt eget ärende 101.

Kör testet. Ta sedan tillfälligt bort support från läsroutens tillåtna roller, med ägarkontrollen kvar. Vad blir rött? Återställ direkt.

Förklara varför man behöver prova både otillåtna användare och de roller som har ett legitimt arbetsbehov.

Ledtrådar:

- Ärendesupport och fakturaåtkomst är olika regler; kopiera inte en rollista mellan resurser utan granskning.

- Kontrollera en förväntad titel i 200-svaret så att en tom sida inte ser ut som en fungerande funktion.

### Sabotera och skriv din granskningsbedömning (20–30 minuter)

Spara en commit med gröna tester. Gör sedan en tillfällig ändring i taget, kör testerna och återställ direkt:

**A:** Låt profilrouten neka alla POST-anrop med 403.

**B:** Ersätt fakturans ägarkontroll med undantaget \`invoiceId === '2001' && request.user.role !== 'admin'\`.

**C:** Ta bort behörighetskontrollen i fakturans läsroute men behåll inloggningskravet.

Tillsammans med skenlösningen i steg 3 och supportändringen i steg 5 ska du nu kunna ange vilket test som fångar varje ändring. Skriv en rad per försök: **förändrat antagande, variant som provades, testutfall, riktig åtgärd**.

Återställ all sabotagekod, granska \`git diff\` och kör hela din befintliga \`npm test\`. Avsluta med två granskningskommentarer till en tänkt kollega: Förklara grundorsaken och vilket test som visar att fixen håller.

Ledtrådar:

- A ska få ett positivt profilfall att fallera även om negativa tester går igenom.

- B kan stoppa 2001 men missar 02001 och låser dessutom ute legitima ägare till den spärrade fakturan.

- Granska vad som faktiskt ändrades. Återställ inte hela src till en tidigare lektionsversion.`,tr:`02 · Sabotör: Düzeltmeyi test et (125–165 dakika)

Bir release öncesi iki değişikliği inceliyorsun: Profil sayfası daha yüksek yetki verememeli ve faturalar yalnızca doğru kullanıcıya gösterilmeli. İş arkadaşın testlerin yeşil olduğunu söylüyor.

Senin görevin, **testlerin hangi kuralı koruduğuna** ve düzeltmenin kök nedeni çözüp çözmediğine karar vermek. Pozitif ve negatif durumlar ekle, yakın bir varyantı dene ve bir sahte çözümün nasıl ortaya çıkarıldığını göster.

Yerel SecureHub klasöründe çalış. \`git status\`’u incele ve lab değişikliklerini bir commit’le kaydet. Yalnızca incelenmiş kurs dosyalarını ekle; \`.env\`, veritabanları ya da logları asla ekleme. Kendi branch’ini aç:

\`\`\`sh
git switch -c sjalvstudier-vecka-10
\`\`\`

Testleri \`tests/functional/app.test.ts\` içinde, mevcut \`describe\`’ın içine koy. Mevcut \`it\`, \`expect\`, \`loggedIn\` ve \`credentials\`’ı kullan. Kursun \`npm test\` komutu o dosyayı çalıştırır. Geçen haftanın daha sıkı ortam kontrolü sende varsa: Mac’te \`APP_ENV=development npm test\`; PowerShell’de \`$env:APP_ENV="development"\` ve ardından \`npm test\`.

Değişikliklerden önce çalıştır. Senin sürümün zaten onarılmış olabilir; bu yüzden testler yeşil başlayabilir. Bu beklenen bir durum. Geçici sabotajlardan önce yeşil testlerle yeni bir commit kaydet; her sabotajı yalnızca editörde hemen geri al ve diff’i incele. Tüm src’yi eski bir lab sürümüne geri yükleme. Test takımı kendi veritabanını kullanır ve onu yeniden oluşturabilir.

### Dört soruyla incele (20 dakika)

\`/invoices/:id\` ile \`/tickets/:id\`’yi ve \`searchTickets\` ile \`searchTicketsForUser\`’ı karşılaştır. \`src/views/ticket.ejs\` içindeki yorum çıktısını ve \`src/routes/profile.ts\` içindeki alan seçimini de oku.

Notlarına her desen için bir bulgu yaz: **kod yeri, girdi, sunucunun varsayımı, risk, düzeltme, test fikri**. Dört soruyu kullan:

1. Bunu kim yapabilir ve sunucuda kontrol ediliyor mu?
2. Girdi SQL sorgusunu değiştirebilir mi?
3. Veri nerede yazdırılıyor ve doğru bağlam için kodlanıyor mu?
4. İstemci hangi alanları değiştirebilir?

Senin sürümün zaten onarılmış olabilir. O zaman hangi korumanın var olduğunu ve nasıl kaybolabileceğini anlat; eski kurs kodunu geri yükleme.

İpuçları:

- Güvenli bir arama sorgusu, hem değerlerin güvenli işlenmesine hem de hangi nesnelerin gösterilebileceğinin doğru sınırlanmasına ihtiyaç duyar.

- Senin sürümünde slaytlardakiyle aynı yardımcı işlevler olmayabilir. Gerçekte neyin yazıldığını ve getirildiğini karşılaştır.

### Hem ad değişikliğini hem izinsiz rolleri test et (25–35 dakika)

Üç durumlu bir profil matrisi kur: Sıradan ad değişikliği, fazladan \`role=admin\` ve fazladan \`role=support\`. Sıradan bir kullanıcı ad değiştirebilmeli ve tüm durumlarda user kalmalı.

Rolü test veritabanında kontrol et ve çağrıdan sonra Bob’un ne yapabildiğini dene. Test kırmızı olsa bile test takımının geri kalanı etkilenmesin diye onun önceki rolünü ve adını \`finally\` içinde geri yükle. Sonuçları notlarına yaz.

Örnek, her durumun kendi geri yüklemesi olsun diye \`it.each\` kullanır. Testler mevcut test ortamında çalışmalı, asla gerçek kullanıcıların olduğu bir veritabanına karşı değil.

İpuçları:

- Mevcut işlevsel test dosyasındaki loggedIn ve credentials’tan yola çık.

- Bob başta user rolünde olmalı. Değilse önce test verilerini çözmen gerekir.

- POST’tan gelen reddedici bir durum, hiçbir şeyin yazılmadığını kanıtlamaz. Sonra korumalı GET çağrılarını da dene.

### Yalnızca admin’i durduran bir düzeltmeyi dene (15–20 dakika)

Profilin hâlâ savunmasızsa: Önce yalnızca \`role=admin\` için bir engel dene. Zaten güvenliyse, yerel alıştırma branch’inde \`updateDisplayName\` çağrısını geçici olarak, çözüm önerisinin altındaki sahte çözümle değiştirebilirsin.

Profil testlerini çalıştır ve her durum için sonucu not et: ad değişikliği, admin, support. İki yeşil satır bir eksikliği neden gizleyebilir?

Sonra gerçek bir allowlist’e geri dön: Görünen adı oku ve doğrula ve yalnızca onu \`updateDisplayName\` ile yaz. İstemcinin role değerini okuyan ya da yazan tüm kodu kaldır. Tekrar çalıştır.

İpuçları:

- admin değerine izinli bir alternatif ara.

- Support, Alice’in 101 numaralı talebini okuyabilir. Sıradan bir Bob bunu yapamamalı.

- Tüm profil güncellemelerini reddeden bir düzeltme pozitif testi geçemez.

### Aynı faturayı üç kimlik biçimiyle test et (25–35 dakika)

Alice’in kendi faturasını görebildiğini ve Bob’un faturasının \`2001\`, \`02001\` ve \`002001\` ile reddedildiğini test et. Hem amaçlanan reddedici bir durumu hem de Bob’un fatura numarasının sızmadığını kontrol et. Belgelenmiş çözümün bunlardan birini kullanıyorsa 403 ya da 404’ü kabul et; güvenlik yanıtı olarak bir çökmeyi kabul etme.

Bob ve admin için pozitif durumlar ekle. Buradaki kurala göre support, Bob’un faturasını alamamalı. Support’un taleplere olan haklarıyla farkı gözlemle.

Gerekirse: Yetki kontrolünü fatura getirildikten sonra ve yazdırmadan önce koy. Belirli bir kimlik için istisnalardan kaçın.

İpuçları:

- Başında sıfır olan bir varyant aynı Number’a dönüşür ve aynı veritabanı satırına ulaşabilir.

- Faturayı listede gizlemek, detay route’una doğrudan çağrıyı engellemez.

- Yalnızca status != 200 şart koşan bir test, bir 500 çökmesini yanlışlıkla kabul edebilir.

### Talep kuralını tüm roller için sabitle (20–25 dakika)

201 numaralı talep için bir rol matrisi yaz: Sahip olarak Bob, support ve admin onu okuyabilir; Alice okuyamaz. Alice yine de kendi 101 numaralı talebini okuyabilmeli.

Testi çalıştır. Sonra, sahip kontrolü yerinde dururken support’u okuma route’unun izinli rollerinden geçici olarak çıkar. Ne kırmızı oluyor? Hemen geri yükle.

Hem izinsiz kullanıcıları hem meşru iş ihtiyacı olan rolleri neden denemek gerektiğini açıkla.

İpuçları:

- Talep desteği ile fatura erişimi farklı kurallardır; rol listesini kaynaklar arasında incelemeden kopyalama.

- 200 yanıtında beklenen bir başlığı kontrol et; böylece boş bir sayfa çalışan bir işlev gibi görünmez.

### Sabote et ve inceleme değerlendirmeni yaz (20–30 dakika)

Yeşil testlerle bir commit kaydet. Sonra bir seferde bir geçici değişiklik yap, testleri çalıştır ve hemen geri yükle:

**A:** Profil route’unun tüm POST çağrılarını 403 ile reddetmesini sağla.

**B:** Faturanın sahip kontrolünü \`invoiceId === '2001' && request.user.role !== 'admin'\` istisnasıyla değiştir.

**C:** Faturanın okuma route’undaki yetki kontrolünü kaldır ama giriş şartını koru.

3. adımdaki sahte çözümle ve 5. adımdaki support değişikliğiyle birlikte, artık her değişikliği hangi testin yakaladığını söyleyebilmelisin. Her deneme için bir satır yaz: **değişen varsayım, denenen varyant, test sonucu, gerçek düzeltme**.

Tüm sabotaj kodunu geri yükle, \`git diff\`’i incele ve mevcut \`npm test\`’in tamamını çalıştır. Hayali bir iş arkadaşına iki inceleme yorumuyla bitir: Kök nedeni ve düzeltmenin tuttuğunu gösteren testi açıkla.

İpuçları:

- A, negatif testler geçse bile bir pozitif profil durumunu başarısız yapmalı.

- B, 2001’i durdurabilir ama 02001’i kaçırır ve ayrıca engellenen faturanın meşru sahiplerini dışarıda bırakır.

- Gerçekte neyin değiştiğini incele. Tüm src’yi önceki bir ders sürümüne geri yükleme.`,url:`https://saker-kodning.pages.dev/?embed=1&week=10`},{tip:`metin`,baslik:`Disco quiz-sayfası · 04 · Extra: Följ mönstret vidare / 04 · Ekstra: Deseni takip et`,sv:`04 · Extra: Följ mönstret vidare (30–60 minuter, frivilligt)
Alla referenser går att läsa utan konto. Välj ett ämne som hjälper dig att motivera ett fynd.

**Extra:** Följ samma mönster till ytterligare en kodplats i din version. Dokumentera objekt, rollregel, indata och förväntad effekt innan du skriver ett test. Om du provar en annan HTTP-metod, utgå från vilka metoder routen faktiskt hanterar; lägg inte till en ny känslig route bara för övningen. Ett 404- eller 405-svar från en metod som inte stöds är inte samma bevis som att en befintlig känslig handling gör rätt behörighetskontroll.

Du behöver inte ändra examinationskrav eller bygga ett nytt granskningssystem.
- OWASP Authorization Cheat Sheet — Läs om kontroller vid varje begäran och tester för behörighetslogik. Jämför med dina olika regler för fakturor och ärenden.
  https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html
- OWASP SQL Injection Prevention Cheat Sheet — Jämför parameteriserade värden med strängbyggd SQL. Vilka delar av en dynamisk fråga behöver ett uttryckligt urval?
  https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html
- OWASP Cross Site Scripting Prevention Cheat Sheet — Läs om kodning för olika utskriftssammanhang och varför enbart CSP inte ersätter den.
  https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html
- OWASP Mass Assignment Cheat Sheet — Koppla serverns allowlist till varför en spärr för just admin inte skyddar andra känsliga värden.
  https://cheatsheetseries.owasp.org/cheatsheets/Mass_Assignment_Cheat_Sheet.html`,tr:`04 · Ekstra: Deseni takip et (30–60 dakika, isteğe bağlı)
Tüm kaynaklar hesap olmadan okunabilir. Bir bulguyu gerekçelendirmene yardım eden bir konu seç.

**Ekstra:** Aynı deseni sürümündeki bir kod yerine daha takip et. Test yazmadan önce nesneyi, rol kuralını, girdiyi ve beklenen etkiyi belgele. Başka bir HTTP metodu denersen, route’un gerçekte hangi metotları ele aldığından yola çık; sırf alıştırma için yeni hassas bir route ekleme. Desteklenmeyen bir metottan gelen 404 ya da 405 yanıtı, mevcut hassas bir işlemin doğru yetki kontrolü yaptığının kanıtıyla aynı değildir.

Sınav gereksinimlerini değiştirmen ya da yeni bir inceleme sistemi kurman gerekmiyor.
- OWASP Authorization Cheat Sheet — Her istekte kontroller ve yetki mantığı testleri hakkında oku. Faturalar ve talepler için farklı kurallarınla karşılaştır.
  https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html
- OWASP SQL Injection Prevention Cheat Sheet — Parametreli değerleri string ile kurulan SQL ile karşılaştır. Dinamik bir sorgunun hangi kısımları açık bir seçim gerektirir?
  https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html
- OWASP Cross Site Scripting Prevention Cheat Sheet — Farklı yazdırma bağlamları için kodlamayı ve tek başına CSP’nin onun yerini neden tutmadığını oku.
  https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html
- OWASP Mass Assignment Cheat Sheet — Sunucunun allowlist’ini, yalnızca admin için bir engelin diğer hassas değerleri neden korumadığına bağla.
  https://cheatsheetseries.owasp.org/cheatsheets/Mass_Assignment_Cheat_Sheet.html`,url:`https://saker-kodning.pages.dev/?embed=1&week=10`},{tip:`metin`,baslik:`Disco quiz-sayfası · 05 · Reflektion / 05 · Düşünme`,sv:`05 · Reflektion (10 minuter)
Anteckningarna sparas bara lokalt. Använd fiktiva exempel och ta med en fråga till nästa session.
- Vilken skenlösning hade sett korrekt ut med bara ditt första test? Vilken variant avslöjade den?
- Vilket positivt test skyddade en legitim funktion eller roll? Varför hade ett negativt test missat den regressionen?
- Skriv en granskningskommentar som kopplar grundorsak, åtgärd och verifiering. Vad vill du fråga om nästa gång?
`,tr:`05 · Düşünme (Reflektion) (10 dakika)
Notlar yalnızca yerelde saklanır. Kurgusal örnekler kullan ve bir sonraki oturuma bir soru getir.
- Yalnızca ilk testinle hangi sahte çözüm doğru görünürdü? Hangi varyant onu ortaya çıkardı?
- Hangi pozitif test meşru bir işlevi ya da rolü korudu? Bir negatif test bu regresyonu neden kaçırırdı?
- Kök nedeni, düzeltmeyi ve doğrulamayı birbirine bağlayan bir inceleme yorumu yaz. Bir sonraki sefer neyi sormak istiyorsun?`,url:`https://saker-kodning.pages.dev/?embed=1&week=10`},{tip:`link`,baslik:`Inspelning · Torsdag 26 november — Säkerhetstestning och robust implementation`,sv:`Torsdag 26 november — Säkerhetstestning och robust implementation. mp4 inte fångad än. Länk till samlingen Inspelningar.`,tr:`Torsdag 26 november — Säkerhetstestning och robust implementation. mp4 henüz alınmadı. Inspelningar koleksiyonuna bağlantı.`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/collection/Q29sbGVjdGlvbjozODI1Mw==`},{tip:`link`,baslik:`Inspelning · Tisdag 24 november — Vanliga säkerhetsbrister`,sv:`Tisdag 24 november — Vanliga säkerhetsbrister. mp4 inte fångad än. Länk till samlingen Inspelningar.`,tr:`Tisdag 24 november — Vanliga säkerhetsbrister. mp4 henüz alınmadı. Inspelningar koleksiyonuna bağlantı.`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/collection/Q29sbGVjdGlvbjozODI1Mw==`}],kaynaklar:[{tur:`disco`,yol:`/workspace/disco/cyber-v10-introduktion.md`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=2d89617e-1755-4358-87e3-81632775f8c4&drawerTab=module`,tarih:`2026-12-03`},{tur:`disco`,yol:`/workspace/disco/cyber-v10-kursmaterial.md`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=6df7b512-c6c2-4494-ab8b-88ec490a5f45&drawerTab=module`,tarih:`2026-12-03`},{tur:`disco`,yol:`/workspace/disco/cyber-v10-uppgifter.md`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=25cbc370-cb35-4cc0-9709-e8a4a93fd9eb&drawerTab=module`,tarih:`2026-12-03`},{tur:`disco`,yol:`/workspace/disco/cyber-v10-sjalvstudier.md`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=0c53af71-595d-428c-ad0b-ee44a65f2202&drawerTab=module`,tarih:`2026-12-03`},{tur:`disco`,yol:`/workspace/disco/cyber-v10-deepdive-kodgranskning.md`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=72bbf8ed-57f5-4b81-9108-a044ec609e87&drawerTab=module`,tarih:`2026-12-03`},{tur:`disco`,yol:`/workspace/disco/cyber-v10-quiz.md`,url:`https://saker-kodning.pages.dev/?embed=1&week=10`,tarih:`2026-12-03`,not:`Quiz + Sabotören + reflektion (gömülü site, salt okunur)`},{tur:`disco`,yol:`/workspace/disco/recordings.md`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/collection/Q29sbGVjdGlvbjozODI1Mw==`,tarih:`2026-12-07`,not:`Kısmi Inspelningar listesi`}]},"cyber-v11":{icerik:[{tip:`metin`,baslik:`Disco · Introduktion och läromål / Giriş ve öğrenme hedefleri`,sv:`Introduktion och läromål

Dags att dra igång!

Förra veckan läste vi koden som granskare och prövade att kringgå våra egna åtgärder. Den här veckan tar vi tag i två saker som vi har skjutit framför oss: felmeddelandet som visar för mycket, och login-loggen som sparar lösenord. Nu är det dags att åtgärda dem.

Felhantering och loggning ser ofta ut som drift- eller UX-frågor, men båda är säkerhetskontroller. Användaren ska få veta att något gick fel, inte varför i detalj. Loggen ska hjälpa dig att felsöka, utan att själv bli ett lager av skyddsvärd information.

Läromål för veckan

✓ Förklara hur felmeddelanden och exceptions kan exponera intern information, och varför appen ska misslyckas säkert (fail securely).

✓ Skilja mellan information som hör hemma hos användaren och information som hör hemma i serverloggen.

✓ Se loggar som ett informationslager och identifiera onödig loggning av lösenord och andra känsliga fält.

✓ Utforma en strukturerad logghändelse med minsta nödvändiga information som fortfarande går att använda vid felsökning.

✓ Skriva regressionstester för statuskod, frånvaro av interna detaljer och frånvaro av lösenord i loggar.

Inför veckan: Du behöver inte installera något nytt. Fortsätt med SecureHub i samma mapp som tidigare. Ta gärna fram din konfigurationschecklista från Vecka 9 och ditt förslag på login-loggen från Vecka 8, du bygger vidare på dem nu.`,tr:`Giriş ve öğrenme hedefleri

Hadi başlayalım!

Geçen hafta kodu inceleyici olarak okuduk ve kendi düzeltmelerimizi atlatmayı denedik. Bu hafta önümüze ittiğimiz iki şeyi ele alıyoruz: çok fazla şey gösteren hata iletisi ve parolaları kaydeden giriş logu. Şimdi bunları düzeltme zamanı.

Hata yönetimi ve loglama çoğu zaman işletim veya UX meselesi gibi görünür, ama ikisi de güvenlik kontrolüdür. Kullanıcı bir şeylerin ters gittiğini bilmeli, ayrıntılı olarak nedenini değil. Log, hata ayıklamana yardım etmeli ama kendisi korunmaya değer bilginin bir katmanı olmamalı.

Haftanın öğrenme hedefleri

✓ Hata iletilerinin ve exception’ların iç bilgiyi nasıl açığa çıkarabileceğini ve uygulamanın neden güvenli biçimde başarısız olması (fail securely) gerektiğini açıklamak.

✓ Kullanıcıya ait olan bilgi ile sunucu logunda yer alması gereken bilgiyi ayırt etmek.

✓ Logları bir bilgi katmanı olarak görmek ve parolaların ve diğer hassas alanların gereksiz loglanmasını belirlemek.

✓ Hata ayıklamada hâlâ kullanılabilen, gerekli asgari bilgiyle yapılandırılmış bir log olayı tasarlamak.

✓ Durum kodu, iç ayrıntıların yokluğu ve loglarda parola bulunmaması için regresyon testleri yazmak.

Haftaya girerken: Yeni bir şey kurman gerekmiyor. SecureHub ile daha önceki klasörde devam et. 9. Haftadaki yapılandırma kontrol listeni ve 8. Haftadaki giriş logu önerini hazırla; şimdi bunların üzerine inşa ediyorsun.`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=b2494965-a0df-4c3b-9c3f-6c163e212c0c&drawerTab=module`},{tip:`metin`,baslik:`Disco · Kursmaterial / Kurs materyali`,sv:`Kursmaterial

📚 Kursmaterial
1. Session 13 – Säker felhantering

Tisdag 1 december kl. 13.00–15.00

Vi utgår från ett live-demo av hur ett oväntat fel hanteras i SecureHub och vad det avslöjar om applikationen. Vi analyserar koden, skiljer på vad användaren behöver veta och vad servermiljön behöver veta, och åtgärdar informationsläckaget så att appen misslyckas säkert. Sedan verifierar vi åtgärden med tester.

Inspelningen och presentationen läggs upp under Inspelningar efter sessionen.

2. Session 14 – Loggning och skyddsvärd information

Torsdag 3 december kl. 13.00–15.00

Vi granskar SecureHubs logghändelser och ser på loggar som ett informationslager med egen risk. Vi tar bort lösenord och andra onödiga känsliga fält, utformar loggning enligt principen om minsta nödvändiga information och diskuterar avvägningen mellan felsökningsvärde och integritet.

Inspelningen och presentationen läggs upp under Inspelningar efter sessionen.`,tr:`Kurs materyali

📚 Kurs materyali
1. Oturum 13 – Güvenli hata yönetimi

Salı 1 Aralık, 13.00–15.00

SecureHub’da beklenmeyen bir hatanın nasıl ele alındığına ve bunun uygulama hakkında neyi ele verdiğine dair canlı bir demo ile başlıyoruz. Kodu analiz ediyor, kullanıcının bilmesi gerekenle sunucu ortamının bilmesi gerekeni ayırıyor ve uygulamanın güvenli biçimde başarısız olması için bilgi sızıntısını düzeltiyoruz. Sonra düzeltmeyi testlerle doğruluyoruz.

Kayıt ve sunum, oturumdan sonra Kayıtlar (Inspelningar) bölümüne yüklenir.

2. Oturum 14 – Loglama ve korunmaya değer bilgi

Perşembe 3 Aralık, 13.00–15.00

SecureHub’ın log olaylarını inceliyor ve logları kendi riski olan bir bilgi katmanı olarak ele alıyoruz. Parolaları ve diğer gereksiz hassas alanları kaldırıyor, loglamayı gerekli asgari bilgi ilkesine göre tasarlıyor ve hata ayıklama değeri ile gizlilik arasındaki dengeyi tartışıyoruz.

Kayıt ve sunum, oturumdan sonra Kayıtlar (Inspelningar) bölümüne yüklenir.`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=e0c6be6d-e248-4592-9ce4-a86750e1398b&drawerTab=module`},{tip:`metin`,baslik:`Disco · Uppgifter / Görevler`,sv:`Uppgifter

Veckans uppgifter
✅ Labb: Fel och loggning i SecureHub

Arbeta igenom labs/week-07-errors-logging.md i SecureHub. Labben har två obligatoriska delar. Använd kursens arbetsmodell för båda:

Del 1: Felläckage (src/middleware/errors.ts)
Identifiera: Trigga det lokala testfelet på /debug/error och studera vad användaren får se. Vilken information hör hemma i serverloggen, och vilken hör hemma hos användaren?
Påvisa: Beskriv vad en angripare kan lära sig om applikationen utifrån felsvaret.
Åtgärda: Ändra felhanteringen så att användaren får ett säkert, generellt felmeddelande medan detaljerna loggas på serversidan.
Verifiera: Skriv tester som visar rätt statuskod och att svaret inte innehåller interna detaljer. Kontrollera också att en användbar felsignal finns kvar i loggen.
Del 2: Känslig loggning (src/routes/auth.ts)
Identifiera: Granska login-händelserna. Vilka fält loggas, och vilka av dem är lösenord eller andra onödiga känsliga fält?
Påvisa: Visa vad som hamnar i loggen vid ett lyckat och ett misslyckat inloggningsförsök.
Åtgärda: Ta bort lösenord och andra onödiga känsliga fält. Föreslå och implementera en strukturerad logghändelse med minsta nödvändiga information.
Verifiera: Skriv tester som visar att inga lösenord loggas, och att normal inloggning fortfarande fungerar.

Avsluta med en kort logg- och felpolicy: några meningar om vad som ska till användaren, vad som ska till loggen och vad som aldrig ska loggas.

Tips: Testsviten fångar redan appens logghändelser. Titta i början av tests/functional/app.test.ts på hur setLoggerForTests och logEntries används, så kan du skriva tester mot loggen utan att läsa konsolutskrifter.

✅ Valfri fördjupning: PortSwigger

Om du blir klar tidigt: gör PortSwiggers labb om informationsläckage i felmeddelanden (länk under Deep-dive). Jämför med SecureHub: vilken detalj i felsvaret gav bort mest?

Inlämning? Labben lämnas inte in. Vi går igenom lösningarna i början av nästa session.

✅ Inför examinationen

Vi är nu i kursvecka 7, den sista veckan med nytt innehåll. Enligt det rekommenderade tempot ska område A–C vara klara och område E påbörjat. Den här veckan gör du fel- och loggningsdelarna i område D. Det är samma principer som i veckans labb, så använd din logg- och felpolicy som stöd.

Planera för att ha alla fem områdena på plats till nästa vecka, så att Vecka 12 kan gå till att granska, testa och skriva färdigt dokumentationen. Deadline är söndag 13 december kl. 23.59, och det är main som bedöms.

Har du frågor om din examinationskod? Skicka dem som DM, inte i kanalen.`,tr:`Görevler

Haftanın görevleri
✅ Lab: SecureHub’da hata ve loglama

SecureHub’daki labs/week-07-errors-logging.md dosyasını baştan sona çalış. Labın iki zorunlu bölümü var. İkisi için de kursun çalışma modelini kullan:

Bölüm 1: Hata sızıntısı (src/middleware/errors.ts)
Tanımla: /debug/error üzerindeki yerel test hatasını tetikle ve kullanıcının ne gördüğünü incele. Hangi bilgi sunucu logunda, hangisi kullanıcıda yer almalı?
Göster: Bir saldırganın hata yanıtından uygulama hakkında neler öğrenebileceğini anlat.
Düzelt: Hata yönetimini, kullanıcı güvenli ve genel bir hata iletisi alacak, ayrıntılar ise sunucu tarafında loglanacak şekilde değiştir.
Doğrula: Doğru durum kodunu ve yanıtın iç ayrıntı içermediğini gösteren testler yaz. Logda kullanışlı bir hata sinyalinin kaldığını da kontrol et.
Bölüm 2: Hassas loglama (src/routes/auth.ts)
Tanımla: Giriş olaylarını incele. Hangi alanlar loglanıyor ve bunlardan hangileri parola ya da diğer gereksiz hassas alanlar?
Göster: Başarılı ve başarısız bir giriş denemesinde logda ne olduğunu göster.
Düzelt: Parolaları ve diğer gereksiz hassas alanları kaldır. Gerekli asgari bilgiyle yapılandırılmış bir log olayı öner ve uygula.
Doğrula: Hiçbir parolanın loglanmadığını ve normal girişin hâlâ çalıştığını gösteren testler yaz.

Kısa bir log ve hata politikasıyla bitir: kullanıcıya neyin gideceği, loga neyin gideceği ve neyin asla loglanmaması gerektiği üzerine birkaç cümle.

İpucu: Test takımı uygulamanın log olaylarını zaten yakalıyor. tests/functional/app.test.ts dosyasının başında setLoggerForTests ve logEntries’in nasıl kullanıldığına bak; böylece konsol çıktılarını okumadan loga karşı testler yazabilirsin.

✅ İsteğe bağlı derinleşme: PortSwigger

Erken bitirirsen: PortSwigger’ın hata iletilerindeki bilgi sızıntısı labını yap (bağlantı Derinleşme altında). SecureHub ile karşılaştır: hata yanıtındaki hangi ayrıntı en çok şeyi ele verdi?

Teslim? Lab teslim edilmez. Çözümleri bir sonraki oturumun başında gözden geçiriyoruz.

✅ Sınava hazırlık

Şimdi kurs haftası 7’desin, yeni içeriğin son haftası. Önerilen tempoya göre A–C alanları bitmiş ve E alanı başlamış olmalı. Bu hafta D alanının hata ve loglama kısımlarını yapıyorsun. Bunlar bu haftanın labıyla aynı ilkelerdir; o yüzden log ve hata politikanı destek olarak kullan.

Bir sonraki haftaya kadar beş alanın hepsini yerine oturtmayı planla; böylece 12. Hafta inceleme, test ve dokümantasyonu bitirmeye gidebilir. Son tarih 13 Aralık Pazar saat 23.59’dur ve değerlendirilen şey main’dir.

Sınav kodun hakkında sorun mu var? Bunları kanala değil, DM olarak gönder.`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=90076131-be91-4c78-a7bf-6017447e13c9&drawerTab=module`},{tip:`metin`,baslik:`Disco · Självstudier / Bireysel çalışma`,sv:`(NOTE: drawer text only; page also embeds an interactive widget — quiz/Sabotören — not in page text.)

Självstudier: Säker felhantering och loggning

Den här veckan övar du på vad ett felsvar ska berätta för användaren och vilken information som hör hemma i serverns logg.

Börja med quizet och fortsätt med Sabotören. Granska sedan om loggen ger tillräcklig information för felsökning samtidigt som känsliga uppgifter skyddas. Gör övningarna mellan torsdag och tisdag. Räkna med 3–4 timmar.

Frivilligt men rekommenderat. Inget lämnas in och inget betygsätts.

Arbeta i din lokala SecureHub-mapp med fiktiva testdata. Spara dina labbändringar med Git innan du börjar.

Vill du ha mer plats? Öppna vecka 11 i helskärm.

Framstegen sparas i webbläsaren för det visningsläge du väljer. Fortsätt i samma läge nästa gång.

Fastnar du? Skriv i #cyber-for-devs-fall-2026 på Slack, eller ta med frågan till tisdag.`,tr:`Bireysel çalışma: Güvenli hata yönetimi ve loglama

Bu hafta bir hata yanıtının kullanıcıya ne söylemesi gerektiğini ve hangi bilginin sunucunun logunda yer alması gerektiğini alıştırıyorsun.

Quiz ile başla ve Sabotör (Sabotören) ile devam et. Sonra logun, hassas bilgileri korurken hata ayıklama için yeterli bilgi verip vermediğini incele. Alıştırmaları perşembe ile salı arasında yap. 3–4 saat hesapla.

İsteğe bağlı ama önerilir. Hiçbir şey teslim edilmez ve not verilmez.

Yerel SecureHub klasöründe kurgusal test verileriyle çalış. Başlamadan önce lab değişikliklerini Git ile kaydet.

Daha fazla yer ister misin? 11. haftayı tam ekranda aç.

İlerleme, seçtiğin görüntüleme modu için tarayıcıda saklanır. Bir sonraki sefer aynı modda devam et.

Takıldın mı? Slack’te #cyber-for-devs-fall-2026 kanalına yaz ya da soruyu salıya getir.`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=8d934d6f-a2e8-4413-9fe2-4be3521cd67f&drawerTab=module`},{tip:`metin`,baslik:`Disco · Deep-dive / Derinleşme`,sv:`Deep-dive: Felhantering och loggning

Här är resurser för dig som vill gå djupare i veckans tema. Du behöver inte läsa allt. Använd dem som uppslagsverk när du arbetar med labben och examinationen.

📘 OWASP Top 10:2025 – A10 Mishandling of Exceptional Conditions
Ny kategori i 2025 års lista: vad som händer när appen inte hanterar fel och oväntade situationer säkert, bland annat genom att läcka detaljer eller "fail open".

📘 OWASP Top 10:2025 – A09 Security Logging and Alerting Failures
Både för lite och fel sorts loggning, inklusive känslig information som hamnar i loggarna.

📘 OWASP Error Handling Cheat Sheet
Hur du ger användaren ett generellt felsvar och behåller detaljerna på serversidan.

📘 OWASP Logging Cheat Sheet
Vad som bör loggas, vad som aldrig ska loggas och hur en användbar logghändelse ser ut.

🧪 PortSwigger-labb: Information disclosure in error messages
En kort labb där ett felmeddelande avslöjar vilken version av ett ramverk som används. Bra jämförelse med SecureHubs /debug/error.`,tr:`Derinleşme: Hata yönetimi ve loglama

Haftanın temasında daha derine inmek isteyenler için kaynaklar burada. Hepsini okumana gerek yok. Lab ve sınav üzerinde çalışırken başvuru kaynağı olarak kullan.

📘 OWASP Top 10:2025 – A10 Mishandling of Exceptional Conditions
2025 listesinde yeni bir kategori: uygulama hataları ve beklenmeyen durumları güvenli biçimde ele almadığında ne olur; ayrıntı sızdırmak veya "fail open" dahil.

📘 OWASP Top 10:2025 – A09 Security Logging and Alerting Failures
Hem çok az hem de yanlış türde loglama; loglara düşen hassas bilgi dahil.

📘 OWASP Error Handling Cheat Sheet
Kullanıcıya genel bir hata yanıtı verip ayrıntıları sunucu tarafında nasıl tutacağın.

📘 OWASP Logging Cheat Sheet
Neyin loglanması gerektiği, neyin asla loglanmaması gerektiği ve kullanışlı bir log olayının nasıl göründüğü.

🧪 PortSwigger lab: Information disclosure in error messages
Bir hata iletisinin hangi çerçeve sürümünün kullanıldığını ele verdiği kısa bir lab. SecureHub’ın /debug/error sayfasıyla iyi bir karşılaştırma.`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=b31eaeb9-3dcc-4de5-a8af-6ed54780e5fd&drawerTab=module`},{tip:`metin`,baslik:`Disco quiz-sayfası · 02 · Sabotören: Behåll rätt information / 02 · Sabotör: Doğru bilgiyi koru`,sv:`02 · Sabotören: Behåll rätt information (120–160 minuter)

Teamet har städat felsidan och inloggningsloggen. Nu vill ni bevisa två saker samtidigt: Användaren får inte interna detaljer och loggen får inte hemligheter, men den som felsöker ska fortfarande kunna förstå vad som hände.

Utgå från labbändringarna, pröva ett felplacerat lösenord och kontrollera bara de händelser som det aktuella anropet skapade. Sabotera sedan en egenskap i taget.

Arbeta i din lokala SecureHub-mapp. Granska \`git status\` och spara dina labbändringar i en commit. Lägg bara till granskade kursfiler, aldrig \`.env\`, databaser eller loggar. Skapa en egen gren:

\`\`\`sh
git switch -c sjalvstudier-vecka-11
\`\`\`

Lägg testerna i \`tests/functional/app.test.ts\`, **inne i den befintliga describe-gruppen**, så att de kan använda \`logEntries\`, \`request\`, \`app\`, \`it\`, \`expect\` och \`credentials\`. Den befintliga testmiljön kopplar loggen till listan. Kursens \`npm test\` kör den här filen.

Behöver din version uttryckligt utvecklingsläge: Mac \`APP_ENV=development npm test\`; PowerShell \`$env:APP_ENV="development"\` följt av \`npm test\`. Kör först före ändringarna. Din version kan redan dölja fel eller ha viss säker loggning, så några tester kan börja gröna.

Exemplen använder den avsiktliga lokala testrouten \`/debug/error\`. Har du tidigare tagit bort den, anpassa testen till ett deterministiskt fel i din lokala testmiljö; publicera inte en ny debug-route för övningen. Spara en commit med gröna tester före sabotagen och återställ varje tillfällig ändring direkt. Ingen återställning av hela src behövs.

### Följ informationen till båda mottagarna (15 minuter)

Läs \`src/middleware/errors.ts\`, \`src/views/error.ejs\`, \`src/routes/auth.ts\` och \`src/middleware/request-logging.ts\`. Anteckna för varje flöde: **vad användaren ser, vad serverloggen får, vilka fält som behövs och vad som ska bort**.

Prova \`/debug/error\` i din lokala app. Jämför med en saknad sida och \`/health\`. Prova även supportens sökning med texten \`x')\` om den finns i din version. Om sökningen redan är parameteriserad ska den kunna fungera utan det gamla SQL-felet; återinför inte bristen.

Logga bara in med lokala träningskonton. Skriv aldrig riktiga hemligheter i appens anteckningar.

Ledtrådar:

- Ett internt fel och en sida som saknas behöver inte ha samma status.

- Sök efter alla logger.info och logger.error i de flöden du granskar.

- En logg med email men utan password kan fortfarande läcka ett lösenord från fel fält.

### Testa felsvaret och den nya felhändelsen (25–35 minuter)

Skriv två tester för det avsiktliga lokala felet: Ett för användarens svar och ett för serverloggen. Kräv 500 och ett generiskt meddelande utan interna detaljer. Kontrollera också att 404 och vanlig hälsokontroll fortfarande fungerar.

För loggen: Spara logglistans längd före anropet, så att en äldre händelse inte kan göra testet grönt. Kräv stack trace, metod och sökväg för det nya felet. Lägg en fiktiv hemlighet i querysträngen och kontrollera att den inte förs vidare till loggen.

Kör testerna och åtgärda bara det som saknas. Behåll kontrollen av headersSent.

Ledtrådar:

- Testfilens logEntries samlar redan händelser via createLogger och setLoggerForTests.

- request.path ger sökvägen utan querysträng; originalUrl kan innehålla queryvärden.

- En tom felsida eller borttagen fellogg ska inte klara båda testerna.

### Leta efter lösenord även i fel fält (20–25 minuter)

Testa tre inloggningar: rätt uppgifter, fel lösenord för Alice och ett fiktivt hemligt värde i både email och password. Läs hela innehållet i de nya logghändelserna, inte bara ett fält som heter password.

Använd en agent så att sessionskakan från den lyckade inloggningen skickas med vid senare anrop. Kontrollera att varken träningslösenord, det felaktiga värdet, email eller sessionskakan finns i loggen.

Kör testet innan du ändrar loggningen. Det är okej om vissa skydd redan finns.

Ledtrådar:

- JSON.stringify gör det möjligt att leta efter ett värde oavsett vilket loggfält som innehåller det.

- Använd egna tydliga testmarkörer och sök bara i de händelser testet själv skapar.

- Att radera alla logger-anrop klarar det här testet men är inte en färdig lösning.

### Behåll utfallen med ett litet fälturval (25–35 minuter)

Skriv ett separat test som kräver nya händelser för lyckad inloggning, fel lösenord och okänt konto. För Alice används fixture-id 1. För ett okänt konto räcker händelsen utan rå email. Kräv att en lyckad inloggning fortfarande ger åtkomst till dashboard.

Ta bort Login attempt med råa indata. Logga Login failed med userId om kontot är känt. Logga Login succeeded med userId efter att sessionsskapandet och sparningen lyckats, före redirect. Byt ut eventuell äldre Login rejected-händelse så att samma misslyckade försök inte dubbelrapporteras med känsliga fält.

Ledtrådar:

- Jämför de serialiserade loggraderna så att ett undefined-fält motsvarar det som faktiskt skrivs.

- Om du har valt andra stabila händelsenamn, anpassa både kod och test med bibehållet syfte.

- Fälturvalet i exemplet är medvetet litet; extra råa fält ska få testet att reagera.

### Sabotera en mottagare i taget (20–30 minuter)

Spara en commit när testerna är gröna. Gör en tillfällig ändring i taget, kör testsviten och återställ direkt:

**A:** Visa error.message och error.stack i användarens felsvar igen.

**B:** Ta bort serverns logghändelse för det oväntade felet.

**C:** Ta bort all login-loggning men behåll inloggningsfunktionen.

**D:** Lägg till rå email i Login failed.

**E:** Logga request.originalUrl som path i felhanteraren.

Skriv en rad per försök: Vilken information blev fel, vilket test reagerade och vilket test kunde fortfarande vara grönt?

Ledtrådar:

- C ska kunna klara testet om frånvaro av hemligheter men misslyckas med testet om utfall.

- D kan läcka testmarkören som matades in i email-fältet trots att password aldrig loggas.

- E råkar föra querysträngens fiktiva token till loggen.

### Skriv en policy och gör en sista kontroll (15–20 minuter)

Återställ all sabotagekod, granska \`git diff\` och kör din fulla befintliga \`npm test\`. Prova lokal inloggning och det avsiktliga testfelet en gång till.

Skriv en policy på fem rader i dina anteckningar:

1. Vad användaren får se vid ett internt fel.
2. Vilken status och väg vidare användaren får.
3. Vad serverns felhändelse ska innehålla.
4. Vilka säkerhetshändelser som behöver loggas.
5. Vilken information som aldrig ska loggas.

Lägg till en kort motivering av vilka som behöver åtkomst till loggarna och hur länge informationen behövs. Du behöver inte ansluta en extern loggtjänst.

Ledtrådar:

- Händelser att bedöma är bland annat lyckad och misslyckad inloggning, nekad åtkomst, rolländringar och oväntade fel.

- Ett serverinternt konto-id är också information som ska hanteras med eftertanke; logga det när det behövs för händelsen.

- Kopiera inte riktiga loggar eller hemligheter till dina privata svar.`,tr:`02 · Sabotör: Doğru bilgiyi koru (120–160 dakika)

Ekip hata sayfasını ve giriş logunu temizledi. Şimdi aynı anda iki şeyi kanıtlamak istiyorsunuz: Kullanıcı iç ayrıntıları almamalı ve log sır içermemeli; ama hata ayıklayan kişi yine de ne olduğunu anlayabilmeli.

Lab değişikliklerinden yola çık, yanlış yere yazılmış bir parolayı dene ve yalnızca o çağrının oluşturduğu olayları kontrol et. Sonra bir seferde bir özelliği sabote et.

Yerel SecureHub klasöründe çalış. \`git status\`’u incele ve lab değişikliklerini bir commit’te kaydet. Yalnızca incelenmiş kurs dosyalarını ekle; \`.env\`, veritabanları ya da logları asla ekleme. Kendi branch’ini aç:

\`\`\`sh
git switch -c sjalvstudier-vecka-11
\`\`\`

Testleri \`tests/functional/app.test.ts\` içinde, **mevcut describe grubunun içine** koy; böylece \`logEntries\`, \`request\`, \`app\`, \`it\`, \`expect\` ve \`credentials\`’ı kullanabilirler. Mevcut test ortamı logu listeye bağlar. Kursun \`npm test\` komutu bu dosyayı çalıştırır.

Sürümün açık geliştirme modu gerektiriyorsa: Mac \`APP_ENV=development npm test\`; PowerShell \`$env:APP_ENV="development"\` ve ardından \`npm test\`. Önce değişikliklerden önce çalıştır. Senin sürümün hataları zaten gizliyor ya da biraz güvenli loglama yapıyor olabilir; bu yüzden bazı testler yeşil başlayabilir.

Örnekler, bilinçli yerel test route’u \`/debug/error\`’ı kullanır. Onu daha önce kaldırdıysan, testleri yerel test ortamındaki deterministik bir hataya uyarla; alıştırma için yeni bir debug route’u yayınlama. Sabotajdan önce yeşil testlerle bir commit kaydet ve her geçici değişikliği hemen geri yükle. Tüm src’yi geri yüklemek gerekmez.

### Bilgiyi iki alıcıya kadar takip et (15 dakika)

\`src/middleware/errors.ts\`, \`src/views/error.ejs\`, \`src/routes/auth.ts\` ve \`src/middleware/request-logging.ts\` dosyalarını oku. Her akış için not et: **kullanıcının ne gördüğü, sunucu logunun ne aldığı, hangi alanların gerektiği ve nelerin kalkması gerektiği**.

\`/debug/error\`’ı yerel uygulamanda dene. Olmayan bir sayfayla ve \`/health\` ile karşılaştır. Sürümünde varsa support’un \`x')\` metniyle aramasını da dene. Arama zaten parametreli ise eski SQL hatası olmadan çalışabilmeli; eksikliği yeniden getirme.

Yalnızca yerel eğitim hesaplarıyla giriş yap. Uygulamanın notlarına asla gerçek sır yazma.

İpuçları:

- Bir iç hata ile olmayan bir sayfanın aynı durumu taşıması gerekmez.

- İncelediğin akışlardaki tüm logger.info ve logger.error çağrılarını ara.

- email içeren ama password içermeyen bir log, yanlış alandan yine de bir parola sızdırabilir.

### Hata yanıtını ve yeni hata olayını test et (25–35 dakika)

Bilinçli yerel hata için iki test yaz: Biri kullanıcının yanıtı için, biri sunucu logu için. 500’ü ve iç ayrıntısız genel bir mesajı şart koş. 404’ün ve olağan sağlık kontrolünün hâlâ çalıştığını da kontrol et.

Log için: Eski bir olay testi yeşil yapmasın diye, çağrıdan önce log listesinin uzunluğunu kaydet. Yeni hata için stack trace’i, metodu ve yolu şart koş. Querystring’e kurgusal bir sır koy ve onun loga aktarılmadığını kontrol et.

Testleri çalıştır ve yalnızca eksik olanı düzelt. headersSent kontrolünü koru.

İpuçları:

- Test dosyasındaki logEntries, olayları zaten createLogger ve setLoggerForTests ile toplar.

- request.path, yolu querystring olmadan verir; originalUrl query değerleri içerebilir.

- Boş bir hata sayfası ya da kaldırılmış hata logu iki testi birden geçmemeli.

### Parolaları yanlış alanlarda da ara (20–25 dakika)

Üç giriş test et: Doğru bilgiler, Alice için yanlış parola ve hem email hem password içinde kurgusal gizli bir değer. Yalnızca password adlı bir alanı değil, yeni log olaylarının tüm içeriğini oku.

Başarılı girişten gelen oturum çerezi sonraki çağrılarla gönderilsin diye bir agent kullan. Loga ne eğitim parolasının, ne yanlış değerin, ne email’in, ne de oturum çerezinin düştüğünü kontrol et.

Loglamayı değiştirmeden önce testi çalıştır. Bazı korumaların zaten olması sorun değil.

İpuçları:

- JSON.stringify, hangi log alanında olursa olsun bir değeri aramanı sağlar.

- Kendi net test işaretlerini kullan ve yalnızca testin kendisinin oluşturduğu olaylarda ara.

- Tüm logger çağrılarını silmek bu testi geçer ama bitmiş bir çözüm değildir.

### Sonuçları küçük bir alan seçimiyle koru (25–35 dakika)

Başarılı giriş, yanlış parola ve bilinmeyen hesap için yeni olayları şart koşan ayrı bir test yaz. Alice için fixture id 1 kullanılır. Bilinmeyen hesap için ham email olmadan olay yeter. Başarılı bir girişin dashboard’a erişim vermeye devam ettiğini şart koş.

Ham girdili Login attempt’i kaldır. Hesap biliniyorsa Login failed’i userId ile logla. Oturum oluşturma ve kaydetme başarılı olduktan sonra, yönlendirmeden önce Login succeeded’i userId ile logla. Varsa eski bir Login rejected olayını, aynı başarısız deneme hassas alanlarla çift raporlanmasın diye değiştir.

İpuçları:

- Serileştirilmiş log satırlarını karşılaştır; böylece bir undefined alan gerçekte yazılanla eşleşir.

- Başka sabit olay adları seçtiysen, amacı koruyarak hem kodu hem testi uyarla.

- Örnekteki alan seçimi bilerek küçük; fazladan ham alanlar testi tepki vermeye zorlamalı.

### Bir seferde bir alıcıyı sabote et (20–30 dakika)

Testler yeşil olduğunda bir commit kaydet. Bir seferde bir geçici değişiklik yap, test takımını çalıştır ve hemen geri yükle:

**A:** error.message ve error.stack’i kullanıcının hata yanıtında yeniden göster.

**B:** Beklenmeyen hata için sunucunun log olayını kaldır.

**C:** Giriş işlevini koruyarak tüm giriş loglamasını kaldır.

**D:** Login failed’e ham email ekle.

**E:** Hata işleyicide request.originalUrl’yi path olarak logla.

Her deneme için bir satır yaz: Hangi bilgi yanlış oldu, hangi test tepki verdi ve hangi test hâlâ yeşil olabilirdi?

İpuçları:

- C, sırların yokluğu testini geçebilir ama sonuç testinde başarısız olmalı.

- D, password hiç loglanmasa bile email alanına girilen test işaretini sızdırabilir.

- E, querystring’in kurgusal token’ını yanlışlıkla loga taşır.

### Bir politika yaz ve son bir kontrol yap (15–20 dakika)

Tüm sabotaj kodunu geri yükle, \`git diff\`’i incele ve mevcut \`npm test\`’in tamamını çalıştır. Yerel girişi ve bilinçli test hatasını bir kez daha dene.

Notlarına beş satırlık bir politika yaz:

1. Bir iç hatada kullanıcının ne göreceği.
2. Kullanıcının hangi durumu ve devam yolunu alacağı.
3. Sunucunun hata olayının neleri içermesi gerektiği.
4. Hangi güvenlik olaylarının loglanması gerektiği.
5. Hangi bilginin asla loglanmaması gerektiği.

Loglara kimlerin erişime ihtiyacı olduğunu ve bilginin ne kadar süre gerektiğini kısaca gerekçelendir. Harici bir log servisine bağlanman gerekmiyor.

İpuçları:

- Değerlendirilecek olaylar arasında başarılı ve başarısız giriş, reddedilen erişim, rol değişiklikleri ve beklenmeyen hatalar var.

- Sunucuya ait iç bir hesap kimliği de dikkatle ele alınması gereken bir bilgidir; olay için gerektiğinde logla.

- Gerçek logları ya da sırları özel cevaplarına kopyalama.`,url:`https://saker-kodning.pages.dev/?embed=1&week=11`},{tip:`metin`,baslik:`Disco quiz-sayfası · 04 · Extra: Felsök utan att läcka / 04 · Ekstra: Sızdırmadan hata ayıkla`,sv:`04 · Extra: Felsök utan att läcka (30–60 minuter, frivilligt)
Referenserna går att läsa utan konto. Välj ett avsnitt som hjälper dig att motivera policyn.

**Extra 1:** Lägg till ett fiktivt fel-id som visas för användaren och finns i samma felhändelse. Testa kopplingen utan att visa stack trace.

**Extra 2:** Logga en nekad ärendeläsning med vald händelsetyp, userId och ticketId. Testa bara nya händelser, behåll din dokumenterade 403/404-policy och kontrollera att inget skyddat innehåll läcker.

**Extra 3:** Skriv ett argument för och emot att spara IP-adress för ett visst felsökningsbehov. Du behöver inte samla in någon riktig adress eller ansluta en extern loggtjänst.
- OWASP Error Handling Cheat Sheet — Jämför generiska användarsvar med den information som behövs för serverns felsökning.
  https://cheatsheetseries.owasp.org/cheatsheets/Error_Handling_Cheat_Sheet.html
- OWASP Logging Cheat Sheet — Läs Data to exclude och Verification. Jämför med dina tre login-fall och det uttryckliga fälturvalet.
  https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html
- Express: Error Handling — Läs om standardfelhanteraren, miljöläge och headersSent. Vilka antaganden behöver din egen felhanterare undvika?
  https://expressjs.com/en/guide/error-handling/`,tr:`04 · Ekstra: Sızdırmadan hata ayıkla (30–60 dakika, isteğe bağlı)
Kaynaklar hesap olmadan okunabilir. Politikanı gerekçelendirmene yardım eden bir bölüm seç.

**Ekstra 1:** Kullanıcıya gösterilen ve aynı hata olayında da bulunan kurgusal bir hata kimliği (fel-id) ekle. Bağlantıyı stack trace göstermeden test et.

**Ekstra 2:** Reddedilen bir talep okumasını seçtiğin olay türü, userId ve ticketId ile logla. Yalnızca yeni olayları test et, belgelediğin 403/404 politikanı koru ve korunan hiçbir içeriğin sızmadığını kontrol et.

**Ekstra 3:** Belirli bir hata ayıklama ihtiyacı için IP adresini saklamanın lehinde ve aleyhinde bir argüman yaz. Gerçek bir adres toplaman ya da harici bir log servisine bağlanman gerekmiyor.
- OWASP Error Handling Cheat Sheet — Genel kullanıcı yanıtlarını, sunucunun hata ayıklaması için gereken bilgiyle karşılaştır.
  https://cheatsheetseries.owasp.org/cheatsheets/Error_Handling_Cheat_Sheet.html
- OWASP Logging Cheat Sheet — "Data to exclude" ve "Verification" bölümlerini oku. Üç giriş durumunla ve açık alan seçimiyle karşılaştır.
  https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html
- Express: Error Handling — Varsayılan hata işleyicisini, ortam modunu ve headersSent’i oku. Kendi hata işleyicinin hangi varsayımlardan kaçınması gerekir?
  https://expressjs.com/en/guide/error-handling/`,url:`https://saker-kodning.pages.dev/?embed=1&week=11`},{tip:`metin`,baslik:`Disco quiz-sayfası · 05 · Reflektion / 05 · Düşünme`,sv:`05 · Reflektion (10 minuter)
Svaren sparas lokalt. Använd fiktiva exempel och skriv aldrig in riktiga loggar med känsliga värden.
- Vilken läcka missade en kontroll av bara password-fältet? Vilket test visade det?
- Vilket test skyddar felsignalen när ett annat bara kontrollerar att information saknas? Ge ett exempel från sabotagen.
- Sammanfatta din policy: Vad får användaren se, vad behöver serverloggen och vad ska aldrig loggas? Vad vill du fråga om nästa gång?
`,tr:`05 · Düşünme (Reflektion) (10 dakika)
Cevaplar yerelde saklanır. Kurgusal örnekler kullan ve hassas değerler içeren gerçek logları asla yazma.
- Yalnızca password alanını kontrol eden bir kontrol hangi sızıntıyı kaçırdı? Hangi test bunu gösterdi?
- Başka bir test yalnızca bilginin eksik olduğunu kontrol ederken, hangi test hata sinyalini korur? Sabotajlardan bir örnek ver.
- Politikanı özetle: Kullanıcı ne görmeli, sunucu logu neye ihtiyaç duyar ve neyin asla loglanmaması gerekir? Bir sonraki sefer neyi sormak istiyorsun?`,url:`https://saker-kodning.pages.dev/?embed=1&week=11`},{tip:`video`,baslik:`Inspelning · Torsdag 3 december — Loggning och skyddsvärd information`,sv:`Kursinspelning: Torsdag 3 december — Loggning och skyddsvärd information`,tr:`Ders kaydı: Torsdag 3 december — Loggning och skyddsvärd information`,url:`https://cdn.disco.co/media/GMT20261203-120211_Recording_1920x938_9c7fad2d-614b-4db8-929b-245221d0a4b0.mp4`},{tip:`link`,baslik:`Inspelning · Tisdag 1 december`,sv:`Tisdag 1 december. mp4 inte fångad än. Länk till samlingen Inspelningar.`,tr:`Tisdag 1 december. mp4 henüz alınmadı. Inspelningar koleksiyonuna bağlantı.`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/collection/Q29sbGVjdGlvbjozODI1Mw==`}],kaynaklar:[{tur:`disco`,yol:`/workspace/disco/cyber-v11-introduktion.md`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=b2494965-a0df-4c3b-9c3f-6c163e212c0c&drawerTab=module`,tarih:`2026-12-03`},{tur:`disco`,yol:`/workspace/disco/cyber-v11-kursmaterial.md`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=e0c6be6d-e248-4592-9ce4-a86750e1398b&drawerTab=module`,tarih:`2026-12-03`},{tur:`disco`,yol:`/workspace/disco/cyber-v11-uppgifter.md`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=90076131-be91-4c78-a7bf-6017447e13c9&drawerTab=module`,tarih:`2026-12-03`},{tur:`disco`,yol:`/workspace/disco/cyber-v11-sjalvstudier.md`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=8d934d6f-a2e8-4413-9fe2-4be3521cd67f&drawerTab=module`,tarih:`2026-12-03`},{tur:`disco`,yol:`/workspace/disco/cyber-v11-deepdive-felhantering-loggning.md`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=b31eaeb9-3dcc-4de5-a8af-6ed54780e5fd&drawerTab=module`,tarih:`2026-12-03`},{tur:`disco`,yol:`/workspace/disco/cyber-v11-quiz.md`,url:`https://saker-kodning.pages.dev/?embed=1&week=11`,tarih:`2026-12-03`,not:`Quiz + Sabotören + reflektion (gömülü site, salt okunur)`},{tur:`disco`,yol:`/workspace/disco/recordings.md`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/collection/Q29sbGVjdGlvbjozODI1Mw==`,tarih:`2026-12-07`,not:`Kısmi Inspelningar listesi`}],videos:[{title:`Torsdag 3 december — Loggning och skyddsvärd information`,src:`https://cdn.disco.co/media/GMT20261203-120211_Recording_1920x938_9c7fad2d-614b-4db8-929b-245221d0a4b0.mp4`,kind:`mp4`}]},"cyber-v12":{icerik:[{tip:`metin`,baslik:`Disco · Introduktion och läromål / Giriş ve öğrenme hedefleri`,sv:`Introduktion och läromål

Dags att dra igång!

Under sju veckor har vi tagit oss igenom behörighetskontroll, injection, identitet, lösenord, hemligheter, säkra standardinställningar, kodgranskning, testning, felhantering och loggning. Varje gång har vi använt samma modell: Identifiera → Påvisa → Åtgärda → Verifiera.

Den här veckan kommer inget nytt innehåll. Nu sätter du ihop allt själv, på kod du inte nödvändigtvis har skrivit, och lämnar in examinationen. Vi avslutar kursen med en gemensam reflektion och en blick framåt mot nästa kurs, Säkra utvecklingsprocesser.

Läromål för veckan

✓ Självständigt tillämpa hela arbetsflödet Identifiera → Påvisa → Åtgärda → Verifiera på flera typer av säkerhetsbrister i delvis obekant kod.

✓ Kombinera flera av kursens säkerhetsprinciper i samma implementation, utan att bryta avsedd funktionalitet.

✓ Göra och kortfattat motivera tekniska säkerhetsval utifrån vilka säkerhetsegenskaper implementationen ska upprätthålla.

✓ Bedöma om en implementation är tillräckligt robust och beskriva relevanta antaganden och tekniska begränsningar.

✓ Reflektera över hur säker kodning hänger ihop med processerna runt koden i ett utvecklingsteam.

Inför veckan: Du behöver inte installera något nytt. Labben görs i SecureHub som tidigare, och examinationen i ditt eget examinationsrepo.`,tr:`Giriş ve öğrenme hedefleri

Hadi başlayalım!

Yedi hafta boyunca yetki kontrolü, injection, kimlik, parolalar, sırlar, güvenli varsayılan ayarlar, kod incelemesi, test, hata yönetimi ve loglamadan geçtik. Her seferinde aynı modeli kullandık: Tanımla → Göster → Düzelt → Doğrula.

Bu hafta yeni içerik gelmiyor. Şimdi her şeyi kendin birleştiriyorsun; yazmamış olabileceğin kod üzerinde; ve sınavı teslim ediyorsun. Kursu ortak bir değerlendirme ve bir sonraki kursa, Säkra utvecklingsprocesser’e (Güvenli geliştirme süreçleri) bir bakışla bitiriyoruz.

Haftanın öğrenme hedefleri

✓ Tanımla → Göster → Düzelt → Doğrula iş akışının tamamını, kısmen tanımadığın kodda birkaç tür güvenlik eksikliğine bağımsız olarak uygulamak.

✓ Kursun birkaç güvenlik ilkesini, amaçlanan işlevi bozmadan aynı uygulamada birleştirmek.

✓ Uygulamanın hangi güvenlik özelliklerini sağlaması gerektiğine göre teknik güvenlik tercihleri yapmak ve kısaca gerekçelendirmek.

✓ Bir uygulamanın yeterince sağlam olup olmadığını değerlendirmek ve ilgili varsayımları ve teknik sınırlamaları anlatmak.

✓ Güvenli kodlamanın bir geliştirme ekibinde kodun etrafındaki süreçlerle nasıl bağlantılı olduğunu düşünmek.

Haftaya girerken: Yeni bir şey kurman gerekmiyor. Lab, daha önceki gibi SecureHub’da, sınav ise kendi sınav reponda yapılır.`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=1e82fcbe-9ce0-4979-80f2-86b35d3771c6&drawerTab=module`},{tip:`metin`,baslik:`Disco · Kursmaterial / Kurs materyali`,sv:`Kursmaterial

📚 Kursmaterial
1. Session 15 – Integrerad säker kodning och examinationsarbete

Tisdag 8 december kl. 13.00–15.00

Vi börjar med en kort repetition av examinationskraven och kursens centrala säkerhetsprinciper. Resten av sessionen är självständigt examinationsarbete med handledning. Ta med de frågor du har om hur kontrakten i examinationen ska tolkas.

Inspelningen och presentationen läggs upp under Inspelningar efter sessionen.

2. Session 16 – Avslutning

Torsdag 10 december kl. 13.00–15.00

Sista sessionen ägnas åt att slutföra examinationsarbetet och ställa sista frågorna inför inlämningen. Vi avslutar med en gemensam reflektion kring kursen: vad som har fastnat, vad som var svårast och hur säker kodning leder vidare till nästa kurs, Säkra utvecklingsprocesser.

Inspelningen och presentationen läggs upp under Inspelningar efter sessionen.`,tr:`Kurs materyali

📚 Kurs materyali
1. Oturum 15 – Bütünleşik güvenli kodlama ve sınav çalışması

Salı 8 Aralık, 13.00–15.00

Sınav gereksinimlerinin ve kursun temel güvenlik ilkelerinin kısa bir tekrarıyla başlıyoruz. Oturumun geri kalanı yönlendirmeli bağımsız sınav çalışmasıdır. Sınavdaki sözleşmelerin (kontratların) nasıl yorumlanacağı hakkındaki sorularını getir.

Kayıt ve sunum, oturumdan sonra Kayıtlar (Inspelningar) bölümüne yüklenir.

2. Oturum 16 – Kapanış

Perşembe 10 Aralık, 13.00–15.00

Son oturum sınav çalışmasını tamamlamaya ve teslim öncesi son soruları sormaya ayrılır. Kursu ortak bir değerlendirmeyle bitiriyoruz: aklında ne kaldı, en zor olan neydi ve güvenli kodlama bir sonraki kursa, Säkra utvecklingsprocesser’e nasıl götürüyor.

Kayıt ve sunum, oturumdan sonra Kayıtlar (Inspelningar) bölümüne yüklenir.`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=efe02527-50bc-49b7-9797-5a5c346e171e&drawerTab=module`},{tip:`metin`,baslik:`Disco · Uppgifter / Görevler`,sv:`Uppgifter — Veckans uppgifter
✅ Labb: Integrerad säker kodning
Den här veckan är labben förberedelse inför inlämningen. Under Session 15 väljer du själv om du arbetar med labben eller direkt med examinationen. Labben finns i labs/week-08-integrated-secure-coding.md och görs i SecureHub, inte i ditt examinationsrepo. Välj gärna delar av SecureHub som du inte har fokuserat på tidigare, och tillämpa hela loopen på minst två brister:
Identifiera: Läs koden och formulera vilket felaktigt antagande som gör en viss åtgärd osäker. Peka ut exakt fil och rad.
Påvisa: Visa, lokalt och ofarligt, att antagandet faller. Vilket anrop eller vilken indata demonstrerar bristen?
Åtgärda: Implementera en åtgärd som löser grundorsaken, inte bara symptomet, och som bevarar avsedd funktionalitet.
Verifiera: Skriv eller anpassa positiva och negativa tester som visar att säkerhetsegenskapen nu gäller och att normal funktionalitet fortfarande fungerar.
Skriv för varje brist en kort teknisk motivering av din lösning, och eventuella antaganden eller tekniska begränsningar.
Tips: Labbens struktur är samma som i EXAM_NOTES.md. Använd labben som generalrepetition: Skriv dina labbanteckningar i samma format, ungefär 1–3 rader per rubrik, så går examinationsanteckningarna snabbare.
Prioritera: Har du mycket kvar på examinationen, lägg tiden där i stället. Labben är förberedelse, examinationen är det som bedöms.
Inlämning? Labben lämnas inte in. Det som lämnas in den här veckan är examinationen.
✅ Inför examinationen: Inlämning
Det här är inlämningsveckan. Deadline är söndag 13 december kl. 23.59. Då låses repot för ändringar, och det som finns på main är det som bedöms.
Kontrollera innan deadline att ditt repo innehåller:
Din slutliga kod, på main.
Dina egna tester för område A–E i tests/exam/A.test.ts till tests/exam/E.test.ts.
En ifylld EXAM_NOTES.md, med Identifiera, Påvisa, Åtgärda, Verifiera och Robusthet / avgränsning för varje område.
Att de publika testerna fortfarande passerar när du kör npm test.
Du ska kunna förklara varje ändring du har gjort och varför den upprätthåller säkerhetsegenskapen. Om något i inlämningen är oklart kan du bli ombedd att kort förklara ditt arbete muntligt.
Betyg och komplettering: Examinationen bedöms med IG, G eller VG. Vid IG får du återkoppling kopplad till de delar som inte är uppfyllda, och en möjlighet till komplettering. Deadline för kompletteringen meddelas i samband med återkopplingen. En komplettering kan ge både G och VG. Ett G kan däremot inte höjas till VG i efterhand. Lämnar du inte in får du inget betyg. Fullständiga kriterier finns i EXAMINATION.md och på sidan Kursplan > Delkurs 2.
Har du frågor om din examinationskod? Skicka dem som DM, inte i kanalen.`,tr:`Görevler — Haftanın görevleri
✅ Lab: Bütünleşik güvenli kodlama
Bu hafta lab, teslim için hazırlıktır. Oturum 15 sırasında laba mı yoksa doğrudan sınava mı çalışacağını kendin seçersin. Lab labs/week-08-integrated-secure-coding.md dosyasındadır ve sınav reponda değil, SecureHub’da yapılır. Daha önce odaklanmadığın SecureHub bölümlerini seçmeyi tercih et ve tüm döngüyü en az iki eksikliğe uygula:
Tanımla: Kodu oku ve belirli bir düzeltmeyi güvensiz yapan yanlış varsayımı formüle et. Tam dosyayı ve satırı göster.
Göster: Varsayımın yerel ve zararsız biçimde çöktüğünü göster. Hangi çağrı veya girdi eksikliği gösteriyor?
Düzelt: Yalnızca belirtiyi değil kök nedeni çözen ve amaçlanan işlevi koruyan bir düzeltme uygula.
Doğrula: Güvenlik özelliğinin artık geçerli olduğunu ve normal işlevin hâlâ çalıştığını gösteren pozitif ve negatif testler yaz veya uyarla.
Her eksiklik için çözümünün kısa bir teknik gerekçesini ve varsa varsayımları veya teknik sınırlamaları yaz.
İpucu: Labın yapısı EXAM_NOTES.md ile aynı. Labı genel prova olarak kullan: Lab notlarını aynı biçimde yaz, başlık başına yaklaşık 1–3 satır; böylece sınav notları daha hızlı gider.
Önceliklendir: Sınavda çok işin kaldıysa zamanı oraya ayır. Lab hazırlıktır, değerlendirilen şey sınavdır.
Teslim? Lab teslim edilmez. Bu hafta teslim edilen şey sınavdır.
✅ Sınava hazırlık: Teslim
Bu teslim haftasıdır. Son tarih 13 Aralık Pazar saat 23.59. O zaman repo değişikliklere kilitlenir ve main’de olan şey değerlendirilir.
Son tarihten önce reponun şunları içerdiğini kontrol et:
Nihai kodun, main’de.
A–E alanları için kendi testlerin, tests/exam/A.test.ts’ten tests/exam/E.test.ts’e.
Her alan için Tanımla, Göster, Düzelt, Doğrula ve Sağlamlık / sınırlama içeren doldurulmuş bir EXAM_NOTES.md.
npm test çalıştırdığında açık testlerin hâlâ geçtiği.
Yaptığın her değişikliği ve onun güvenlik özelliğini neden sağladığını açıklayabilmelisin. Teslimde bir şey belirsizse çalışmanı kısaca sözlü olarak açıklaman istenebilir.
Not ve tamamlama: Sınav IG, G veya VG ile değerlendirilir. IG durumunda karşılanmayan kısımlara bağlı geri bildirim ve bir tamamlama (komplettering) fırsatı alırsın. Tamamlamanın son tarihi geri bildirimle birlikte duyurulur. Bir tamamlama hem G hem VG verebilir. Ancak G, sonradan VG’ye yükseltilemez. Teslim etmezsen not alamazsın. Tam kriterler EXAMINATION.md içinde ve Kursplan > Delkurs 2 sayfasında.
Sınav kodun hakkında sorun mu var? Bunları kanala değil, DM olarak gönder.`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=f36137b8-c596-4804-9618-af5192f775f2&drawerTab=module`},{tip:`metin`,baslik:`Disco · Självstudier / Bireysel çalışma`,sv:`(NOTE: drawer text only; page also embeds an interactive widget — quiz/Sabotören — not in page text.)

Självstudier: Slutgranskning och reflektion

Den här veckan repeterar du kursens arbetssätt och gör en frivillig slutgranskning inför examinationen. Prioritera ditt individuella examinationsarbete och följ instruktionerna i ditt examinationsrepo.

Börja med repetitionsquizet och gå sedan igenom dina tester, din dokumentation och den version du tänker lämna in. Avsluta med att reflektera över vad du tar med dig. Räkna med cirka två timmar för genomgången.

Frivilligt men rekommenderat. Inget lämnas in och inget betygsätts.

Använd slutgranskningen som stöd för ditt eget arbete. Den valfria SecureHub-labben är en fördjupning för dig som nästan är klar med examinationen.

Vill du ha mer plats? Öppna vecka 12 i helskärm.

Framstegen sparas i webbläsaren för det visningsläge du väljer. Fortsätt i samma läge nästa gång.

Fastnar du? Skriv i #cyber-for-devs-fall-2026 på Slack, eller ta med frågan till tisdag.`,tr:`Bireysel çalışma: Son inceleme ve değerlendirme

Bu hafta kursun çalışma biçimini tekrar ediyor ve sınav öncesinde isteğe bağlı bir son inceleme yapıyorsun. Bireysel sınav çalışmanı önceliklendir ve sınav reponundaki yönergeleri izle.

Tekrar quizi ile başla, sonra testlerini, dokümantasyonunu ve teslim etmeyi düşündüğün sürümü gözden geçir. Ne aldığını düşünerek bitir. Gözden geçirme için yaklaşık iki saat hesapla.

İsteğe bağlı ama önerilir. Hiçbir şey teslim edilmez ve not verilmez.

Son incelemeyi kendi çalışmana destek olarak kullan. İsteğe bağlı SecureHub labı, sınavı neredeyse bitirmiş olanlar için bir derinleşmedir.

Daha fazla yer ister misin? 12. haftayı tam ekranda aç.

İlerleme, seçtiğin görüntüleme modu için tarayıcıda saklanır. Bir sonraki sefer aynı modda devam et.

Takıldın mı? Slack’te #cyber-for-devs-fall-2026 kanalına yaz ya da soruyu salıya getir.`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=ab98b6c1-7e38-42bb-bb39-4fe792f1a957&drawerTab=module`},{tip:`metin`,baslik:`Disco · Deep-dive / Derinleşme`,sv:`Deep-dive: Repetition inför examinationen

Den här veckan finns ingen ny OWASP-kategori. Här är i stället uppslagsverken som är mest användbara när du skriver färdigt examinationen, och en resurs för dig som vill blicka framåt mot nästa kurs.

📘 OWASP Top 10:2025 – översikt
Alla tio kategorier på ett ställe. Bra för att snabbt koppla en brist till rätt kategori när du skriver dina anteckningar.

📘 Examinationens områden och OWASP Top 10:2025

A – Export av valda fakturor: A01 Broken Access Control
B – Ticketsökning och sortering: A05 Injection
C – Byte av lösenord: A07 Authentication Failures och A04 Cryptographic Failures
D – Operativ diagnostik: A02 Security Misconfiguration, A09 Security Logging and Alerting Failures och A10 Mishandling of Exceptional Conditions
E – Förhandsgranskning av kommentar: A05 Injection (Cross-Site Scripting)

📘 OWASP Cheat Sheet Series
Samlingssidan för alla cheat sheets vi har använt under kursen, från behörighetskontroll till loggning.

📘 OWASP Application Security Verification Standard (ASVS)
Konkreta, verifierbara säkerhetskrav. Användbar när du formulerar vilken säkerhetsegenskap dina tester bevisar.

📘 CWE Top 25 Most Dangerous Software Weaknesses
MITRE:s lista över de vanligaste och farligaste svagheterna i programvara. Ett komplement till OWASP Top 10 när du vill namnge en brist mer exakt.

📘 Inför nästa kurs: OWASP Threat Modeling Cheat Sheet
I Säkra utvecklingsprocesser flyttas fokus från den enskilda implementationen till processerna runt koden, bland annat hotmodellering. Det här är en bra första läsning.`,tr:`Derinleşme: Sınav öncesi tekrar

Bu hafta yeni bir OWASP kategorisi yok. Bunun yerine, sınavı tamamlarken en işe yarayan başvuru kaynakları ve bir sonraki kursa ileriye bakmak isteyenler için bir kaynak var.

📘 OWASP Top 10:2025 – genel bakış
On kategorinin hepsi tek yerde. Notlarını yazarken bir eksikliği hızlıca doğru kategoriye bağlamak için iyi.

📘 Sınavın alanları ve OWASP Top 10:2025

A – Seçili faturaların dışa aktarımı: A01 Broken Access Control
B – Ticket arama ve sıralama: A05 Injection
C – Parola değişimi: A07 Authentication Failures ve A04 Cryptographic Failures
D – Operasyonel diagnostik: A02 Security Misconfiguration, A09 Security Logging and Alerting Failures ve A10 Mishandling of Exceptional Conditions
E – Yorum önizlemesi: A05 Injection (Cross-Site Scripting)

📘 OWASP Cheat Sheet Series
Kurs boyunca kullandığımız tüm cheat sheet’lerin toplu sayfası; yetki kontrolünden loglamaya kadar.

📘 OWASP Application Security Verification Standard (ASVS)
Somut, doğrulanabilir güvenlik gereksinimleri. Testlerinin hangi güvenlik özelliğini kanıtladığını formüle ederken kullanışlı.

📘 CWE Top 25 Most Dangerous Software Weaknesses
MITRE’nin yazılımdaki en yaygın ve en tehlikeli zayıflıkların listesi. Bir eksikliği daha kesin adlandırmak istediğinde OWASP Top 10’a tamamlayıcı.

📘 Bir sonraki kurs için: OWASP Threat Modeling Cheat Sheet
Säkra utvecklingsprocesser (Güvenli geliştirme süreçleri) kursunda odak tek tek uygulamadan, kodun etrafındaki süreçlere kayar; tehdit modelleme dahil. Bu, iyi bir ilk okuma.`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=07a27389-b60f-4b88-8bf2-1fd1673f2686&drawerTab=module`},{tip:`metin`,baslik:`Disco quiz-sayfası · 02 · Slutgranskningen / 02 · Son inceleme`,sv:`02 · Slutgranskningen (55–70 minuter)

Du ska kunna förklara vad du ändrat, varför det löser grundorsaken och hur du vet att funktionen både fungerar och skyddas. Nu gör du en egen slutgenomgång med stöd av session 15 och 16.

Checklistan hjälper dig att hitta saknat underlag. Den rättar inte din individuella lösning och ersätter inte de ordinarie kraven.

Ha ditt eget examinationsrepos instruktioner, testresultat och anteckningar till hands. Granska arbetet där, men kopiera inte privat examinationskod hit. För det gemensamma profilexemplet och den valfria integrerade labben använder du din separata lokala SecureHub-mapp.

Den här genomgången kräver ingen sabotagegren eller databasreset. Om du behöver göra faktiska kodändringar, följ ditt vanliga arbetsflöde och repots instruktioner. Spara avsedda ändringar i granskade commits och lämna fungerande tidigare skydd kvar.

### Gör en egen lägesbild för A till E (10 minuter)

Öppna den aktuella \`EXAMINATION.md\` och \`EXAM_NOTES.md\` i **ditt eget examinationsrepo**. Läs kraven där innan du använder checklistan. Skriv bara en kort lägesbild i dina privata anteckningar: **område, klart / kvar, vilket underlag saknas, nästa steg**. Kopiera inte examinationskod hit.

Områdena i session 15 är:

- A: Export av fakturor – behörighetskontroll.
- B: Ticketsökning – SQL injection.
- C: Byte av lösenord – autentisering och lösenord.
- D: Operativ diagnostik – konfiguration, hemligheter, fel och loggning.
- E: Förhandsgranskning – XSS.

Använd lägesbilden för att prioritera arbetet. Ett kryss här är ingen bedömning.

Ledtrådar:

- Lista saknat underlag, inte bara om en kodfil har ändrats.

- Skilj egna tester från publika tester och från dokumentationen.

### Öva hela loopen på profilens roll (10–15 minuter)

Använd det gemensamma profilexemplet från session 15, **inte ett av examinationens områden**. Läs dina tidigare labbanteckningar och skriv fem korta delar:

1. Identifiera: Vilket antagande i profilrouten brast? Ange den kodplats som gäller i din version.
2. Påvisa: Vad kunde en vanlig användare göra före åtgärden?
3. Åtgärda: Hur bestämde servern vilka fält som fick ändras?
4. Verifiera: Vilka positiva och negativa fall visar regeln?
5. Robusthet / avgränsning: Vad skyddar lösningen, och vad skulle kräva en egen kontroll i en framtida funktion?

Har du redan lagat profilen ska du inte återinföra bristen. Beskriv den tidigare påvisningen och hur dina tester skyddar den nuvarande koden.

Ledtrådar:

- Skriv serverns felaktiga antagande, inte bara namnet mass assignment.

- En spärr för admin missar support. En allowlist väljer vad som får skrivas.

- Ange dina riktiga radnummer om du hänvisar till din kod; använd inte slidesens gamla radnummer automatiskt.

### Koppla varje påstående till verifiering (10–15 minuter)

Läs dina egna tester som om någon annan skulle upprepa dem. För varje granskat område: Kan du peka ut ett positivt fall, ett negativt fall och en relevant variant eller ett motiverat avgränsat antagande?

Kontrollera vad testen faktiskt observerar: Statuskod, innehåll, lagrat tillstånd, efterföljande åtkomst eller en ny logghändelse. Är det tillräckligt för just ditt påstående? Kan testet bli grönt om funktionen bara stängs av? Kan ett gammalt loggutslag eller en tidigare ändrad roll lura testet?

Kör dina egna tester med de kommandon som anges i examinationsrepot. Dokumentera utfallet. Den här appen startar inte dem åt dig.

Ledtrådar:

- Ett POST-svar med 403 behöver inte bevisa att ingen otillåten ändring skedde före svaret.

- Publika tester som passerar är viktigt, men de ersätter inte de egna säkerhetstester som kraven efterfrågar.

- Gör inte sabotage i examinationskoden bara för att fylla i checklistan. Använd vid behov den separata lokala kurslabben.

### Granska robusthet och avgränsning (10 minuter)

Läs varje text under Robusthet / avgränsning. Ersätt vaga påståenden som ”allt är säkert” med något du kan motivera. Skriv vad servern bestämmer, vad klienten kan påverka och vilka relevanta varianter du har prövat.

Beskriv också vad du inte har bevisat och vilka förutsättningar som gäller. Kontrollera om ett extra lager tillför ett faktiskt skydd, i stället för att lägga till en inställning bara för att få fler lager.

Slidesen beskriver G och VG, men appens framsteg är ingen betygsprognos. Läs de fullständiga kriterierna i kursens ordinarie underlag.

Ledtrådar:

- CSP ersätter inte kodning av kommentartext.

- En serverbestämd allowlist är en annan sak än en lista med enstaka förbjudna värden.

- En avgränsning ska inte användas för att skriva bort ett obligatoriskt krav.

### Kontrollera rätt filer och rätt version (10 minuter)

Gör kontrollen i **examinationsrepot**, inte i den här självstudieappens repo. Enligt slidesen ska koden ligga på main, egna tester finnas i \`tests/exam/A.test.ts\` till \`E.test.ts\` och \`EXAM_NOTES.md\` ha de fem delarna per område. Kontrollera att \`npm test\` fortfarande passerar och att dina egna tester har körts enligt repots instruktioner.

De här kommandona läser den lokala situationen:

\`\`\`sh
git branch --show-current
git status
git log -1 --oneline
\`\`\`

Granska och committa avsedda ändringar innan du skickar dem vidare. När din granskade kod finns på main använder du repots vanliga leveransflöde; slidesen visar \`git push origin main\`. Öppna sedan examinationsrepot på GitHub och kontrollera att rätt senaste commit verkligen syns på main. Forcera inte en push för att ta dig förbi ett fel.

Slidesen anger söndag 13 december som deadline. Kontrollera aktuell information i ditt examinationsrepo och Disco; appen har ingen inlämningsknapp eller tidslås.

Ledtrådar:

- git status kan vara rent även när lokala commits inte har skickats till GitHub.

- Kommandot git push origin main skickar den lokala main-grenen; det skickar inte automatiskt kod som bara finns på en annan gren.

- Byt eller slå inte ihop grenar blint om du hittar en skillnad. Följ repots instruktioner och red ut den först.

### Prioritera sista åtgärden och förbered en förklaring (5–10 minuter)

Skriv högst tre kvarvarande konkreta steg. För varje steg: Vad ska du göra, hur vet du att det är klart och vilken fråga behöver du eventuellt ställa? Finns inget kvar, förbered i stället en kort muntlig förklaring av en egen ändring och vilken säkerhetsegenskap den skyddar.

Frågor om din individuella kod skickas privat till läraren. Generella frågor om kraven kan tas gemensamt enligt kursens instruktioner. Den här appen skickar inga meddelanden.

Prioritera examinationen. Den integrerade SecureHub-labben under Extra är för dig som är nästan klar och vill öva mer.

Ledtrådar:

- Välj ett steg som går att kontrollera, till exempel ett saknat testutfall eller en oklar motivering.

- Skriv inte en ny önskelista med funktioner som inte ingår i kraven.`,tr:`02 · Son inceleme (Slutgranskningen) (55–70 dakika)

Neyi değiştirdiğini, bunun kök nedeni neden çözdüğünü ve işlevin hem çalıştığını hem korunduğunu nasıl bildiğini açıklayabilmelisin. Şimdi 15. ve 16. oturumların desteğiyle kendi son gözden geçirmeni yapıyorsun.

Kontrol listesi eksik dayanakları bulmana yardım eder. Bireysel çözümünü düzeltmez ve olağan gereksinimlerin yerini tutmaz.

Kendi sınav reponun yönergelerini, test sonuçlarını ve notlarını yanında bulundur. Çalışmayı orada incele ama özel sınav kodunu buraya kopyalama. Ortak profil örneği ve isteğe bağlı bütünleşik lab için ayrı yerel SecureHub klasörünü kullan.

Bu gözden geçirme bir sabotaj branch’i ya da veritabanı sıfırlaması gerektirmez. Gerçek kod değişiklikleri yapman gerekirse, olağan iş akışını ve reponun yönergelerini izle. Amaçlanan değişiklikleri incelenmiş commit’lere kaydet ve çalışan önceki korumaları yerinde bırak.

### A’dan E’ye kendi durum resmini çıkar (10 dakika)

**Kendi sınav reponda** güncel \`EXAMINATION.md\` ve \`EXAM_NOTES.md\` dosyalarını aç. Kontrol listesini kullanmadan önce gereksinimleri orada oku. Özel notlarına yalnızca kısa bir durum resmi yaz: **alan, tamam / kalan, hangi dayanak eksik, sonraki adım**. Sınav kodunu buraya kopyalama.

15. oturumdaki alanlar:

- A: Faturaların dışa aktarımı – yetki kontrolü.
- B: Ticket arama – SQL injection.
- C: Parola değişimi – kimlik doğrulama ve parola.
- D: Operasyonel diagnostik – yapılandırma, sırlar, hata ve loglama.
- E: Önizleme – XSS.

Durum resmini işi önceliklendirmek için kullan. Buradaki bir işaret bir değerlendirme değildir.

İpuçları:

- Sadece bir kod dosyasının değişip değişmediğini değil, eksik dayanağı listele.

- Kendi testlerini açık testlerden ve dokümantasyondan ayır.

### Tüm döngüyü profilin rolü üzerinde çalış (10–15 dakika)

15. oturumdaki ortak profil örneğini kullan, **sınavın alanlarından birini değil**. Önceki lab notlarını oku ve beş kısa bölüm yaz:

1. Tanımla: Profil route’undaki hangi varsayım çöktü? Senin sürümünde geçerli olan kod yerini yaz.
2. Göster: Düzeltmeden önce sıradan bir kullanıcı ne yapabiliyordu?
3. Düzelt: Sunucu hangi alanların değiştirilebileceğine nasıl karar verdi?
4. Doğrula: Hangi pozitif ve negatif durumlar kuralı gösteriyor?
5. Sağlamlık / sınırlama: Çözüm neyi koruyor ve gelecekteki bir işlevde neyin kendi kontrolüne ihtiyacı olurdu?

Profili zaten onardıysan eksikliği yeniden getirme. Önceki gösterimi ve testlerinin mevcut kodu nasıl koruduğunu anlat.

İpuçları:

- Sadece mass assignment adını değil, sunucunun yanlış varsayımını yaz.

- Yalnızca admin için bir engel support’u kaçırır. Bir allowlist neyin yazılabileceğini seçer.

- Kendi koduna atıf yapıyorsan gerçek satır numaralarını yaz; slaytlardaki eski satır numaralarını otomatik kullanma.

### Her iddiayı doğrulamaya bağla (10–15 dakika)

Kendi testlerini, başka biri tekrarlayacakmış gibi oku. İncelenen her alan için: Bir pozitif durumu, bir negatif durumu ve ilgili bir varyantı ya da gerekçelendirilmiş sınırlı bir varsayımı gösterebiliyor musun?

Testin gerçekte neyi gözlemlediğini kontrol et: Durum kodu, içerik, saklanan durum, sonraki erişim ya da yeni bir log olayı. Bu, tam senin iddian için yeterli mi? İşlev sadece kapatılırsa test yeşil olabilir mi? Eski bir log kaydı ya da daha önce değiştirilmiş bir rol testi kandırabilir mi?

Kendi testlerini sınav reposunda belirtilen komutlarla çalıştır. Sonucu belgele. Bu uygulama onları senin için başlatmaz.

İpuçları:

- 403’lü bir POST yanıtı, yanıttan önce izinsiz bir değişikliğin olmadığını kanıtlamak zorunda değildir.

- Geçen açık testler önemlidir ama gereksinimlerin istediği kendi güvenlik testlerinin yerini tutmaz.

- Kontrol listesini doldurmak için sınav kodunda sabotaj yapma. Gerekirse ayrı yerel kurs labını kullan.

### Sağlamlık ve sınırlamayı incele (10 dakika)

Sağlamlık / sınırlama altındaki her metni oku. "Her şey güvenli" gibi belirsiz iddiaları, gerekçelendirebileceğin bir şeyle değiştir. Sunucunun neye karar verdiğini, istemcinin neyi etkileyebildiğini ve hangi ilgili varyantları denediğini yaz.

Neyi kanıtlamadığını ve hangi önkoşulların geçerli olduğunu da anlat. Ek bir katmanın, sırf daha fazla katman olsun diye bir ayar eklemek yerine gerçek bir koruma sağlayıp sağlamadığını kontrol et.

Slaytlar G ve VG’yi anlatıyor ama uygulamanın ilerlemesi bir not tahmini değildir. Tam kriterleri kursun olağan belgelerinde oku.

İpuçları:

- CSP, yorum metninin kodlamasının yerini tutmaz.

- Sunucunun belirlediği bir allowlist, tek tek yasaklı değerler listesinden farklı bir şeydir.

- Bir sınırlama, zorunlu bir gereksinimi yazıp geçmek için kullanılmamalı.

### Doğru dosyaları ve doğru sürümü kontrol et (10 dakika)

Kontrolü bu bireysel çalışma uygulamasının reposunda değil, **sınav reposunda** yap. Slaytlara göre kod main’de olmalı, kendi testlerin \`tests/exam/A.test.ts\`’ten \`E.test.ts\`’e bulunmalı ve \`EXAM_NOTES.md\`’de her alan için beş bölüm olmalı. \`npm test\`’in hâlâ geçtiğini ve kendi testlerinin reponun yönergelerine göre çalıştırıldığını kontrol et.

Bu komutlar yerel durumu okur:

\`\`\`sh
git branch --show-current
git status
git log -1 --oneline
\`\`\`

Amaçlanan değişiklikleri göndermeden önce incele ve commit et. İncelenmiş kodun main’de olduğunda reponun olağan teslim akışını kullan; slaytlar \`git push origin main\` gösteriyor. Sonra GitHub’da sınav reposunu aç ve doğru son commit’in gerçekten main’de göründüğünü kontrol et. Bir hatayı aşmak için push’u zorlama (force).

Slaytlar son tarih olarak 13 Aralık Pazar’ı belirtiyor. Güncel bilgiyi sınav reponda ve Disco’da kontrol et; uygulamada teslim düğmesi ya da zaman kilidi yok.

İpuçları:

- git status, yerel commit’ler GitHub’a gönderilmemiş olsa bile temiz olabilir.

- \`git push origin main\` komutu yerel main branch’ini gönderir; yalnızca başka bir branch’te olan kodu otomatik göndermez.

- Bir fark bulursan branch’leri körü körüne değiştirme ya da birleştirme. Reponun yönergelerini izle ve önce onu çöz.

### Son düzeltmeyi önceliklendir ve bir açıklama hazırla (5–10 dakika)

En fazla üç kalan somut adım yaz. Her adım için: Ne yapacaksın, bittiğini nasıl bileceksin ve belki hangi soruyu sorman gerekiyor? Hiçbir şey kalmadıysa, bunun yerine kendi bir değişikliğinin ve onun hangi güvenlik özelliğini koruduğunun kısa bir sözlü açıklamasını hazırla.

Kendi bireysel kodunla ilgili sorular öğretmene özel olarak gönderilir. Gereksinimler hakkındaki genel sorular kursun yönergelerine göre ortak sorulabilir. Bu uygulama hiçbir mesaj göndermez.

Sınavı önceliklendir. Ekstra altındaki bütünleşik SecureHub labı, neredeyse bitirmiş olup daha fazla çalışmak isteyenler içindir.

İpuçları:

- Kontrol edilebilir bir adım seç; örneğin eksik bir test sonucu ya da belirsiz bir gerekçe.

- Gereksinimlere dahil olmayan, yeni bir özellik istek listesi yazma.`,url:`https://saker-kodning.pages.dev/?embed=1&week=12`},{tip:`metin`,baslik:`Disco quiz-sayfası · 04 · Extra: Integrerad SecureHub-labb / 04 · Ekstra: Bütünleşik SecureHub labı`,sv:`04 · Extra: Integrerad SecureHub-labb (60–120 minuter, frivilligt)
Prioritera examinationen. Session 15 föreslår den här labben för dig som nästan är klar. Gör den i **SecureHub, inte i examinationsrepot**. Instruktionerna finns i \`labs/week-08-integrated-secure-coding.md\`.

Välj minst två brister eller två tidigare åtgärdade kodplatser som du vill granska på nytt. För varje plats: Ange fil och rad, formulera antagandet, beskriv en lokal ofarlig påvisning, granska eller gör åtgärden och verifiera med positiva och negativa fall. Avsluta med robusthet och avgränsning.

Om koden redan är åtgärdad kan du använda din dokumenterade tidigare påvisning och kontrollera regressionstesterna. Återinför inte gamla brister enbart för att få ett rött utgångsläge.

Använd mallen:

\`\`\`text
Kodplats:
Identifiera:
Påvisa:
Åtgärda:
Verifiera:
Robusthet / avgränsning:
\`\`\`

Referenserna nedan är valfri läsning och kräver inget konto.
- OWASP Secure Product Design Cheat Sheet — Koppla kursens säkra standarder och försvar på djupet till en åtgärd du faktiskt har verifierat.
  https://cheatsheetseries.owasp.org/cheatsheets/Secure_Product_Design_Cheat_Sheet.html
- Git: git status — Vad visar arbetskatalogens status, och vad behöver du fortfarande kontrollera på GitHub?
  https://git-scm.com/docs/git-status
- Git: git push — Läs hur lokala grenar skickas till en fjärrdestination. Följ examinationsrepots flöde och undvik force-push som genväg.
  https://git-scm.com/docs/git-push`,tr:`04 · Ekstra: Bütünleşik SecureHub labı (60–120 dakika, isteğe bağlı)
Sınavı önceliklendir. 15. oturum bu labı neredeyse bitirmiş olanlara öneriyor. Bunu **SecureHub’da yap, sınav reposunda değil**. Yönergeler \`labs/week-08-integrated-secure-coding.md\` içinde.

Yeniden incelemek istediğin en az iki eksiklik ya da daha önce düzeltilmiş iki kod yeri seç. Her yer için: Dosyayı ve satırı yaz, varsayımı formüle et, yerel zararsız bir gösterim anlat, düzeltmeyi incele ya da yap ve pozitif ve negatif durumlarla doğrula. Sağlamlık ve sınırlama ile bitir.

Kod zaten onarılmışsa, belgelediğin önceki gösterimi kullanıp regresyon testlerini kontrol edebilirsin. Sırf kırmızı bir başlangıç elde etmek için eski eksiklikleri yeniden getirme.

Şablonu kullan:

\`\`\`text
Kodplats:
Identifiera:
Påvisa:
Åtgärda:
Verifiera:
Robusthet / avgränsning:
\`\`\`

(Şablon başlıkları: Kod yeri / Tanımla / Göster / Düzelt / Doğrula / Sağlamlık ve sınırlama.)

Aşağıdaki kaynaklar isteğe bağlı okumadır ve hesap gerektirmez.
- OWASP Secure Product Design Cheat Sheet — Kursun güvenli varsayılanlarını ve derinlemesine savunmasını, gerçekten doğruladığın bir düzeltmeye bağla.
  https://cheatsheetseries.owasp.org/cheatsheets/Secure_Product_Design_Cheat_Sheet.html
- Git: git status — Çalışma klasörünün durumu ne gösterir ve GitHub’da hâlâ neyi kontrol etmen gerekir?
  https://git-scm.com/docs/git-status
- Git: git push — Yerel branch’lerin uzak bir hedefe nasıl gönderildiğini oku. Sınav reposunun akışını izle ve kısayol olarak force-push’tan kaçın.
  https://git-scm.com/docs/git-push`,url:`https://saker-kodning.pages.dev/?embed=1&week=12`},{tip:`metin`,baslik:`Disco quiz-sayfası · 05 · Ta med dig arbetssättet / 05 · Çalışma şeklini yanında götür`,sv:`05 · Ta med dig arbetssättet (10 minuter)
Kursens avslutande frågor, som privata anteckningar. Appen skickar dem inte till läraren eller någon klasschatt.
- Vilken sak från kursen kommer du att använda i ditt arbete? Beskriv ett konkret tillfälle där den skulle hjälpa.
- Vad var svårast, och vilken lektion eller övning vill du återvända till?
- Vad ser du annorlunda på nu än när kursen började? Hur vill du behålla den vanan när du arbetar i ett team?
`,tr:`05 · Çalışma şeklini yanında götür (10 dakika)
Kursun kapanış soruları, özel notlar olarak. Uygulama bunları öğretmene ya da bir sınıf sohbetine göndermez.
- Kurstan hangi şeyi işinde kullanacaksın? Bunun yardımcı olacağı somut bir durumu anlat.
- En zor olan neydi ve hangi dersi ya da alıştırmayı tekrar etmek istiyorsun?
- Kurs başladığından beri neye farklı bakıyorsun? Bir ekipte çalışırken bu alışkanlığı nasıl korumak istiyorsun?`,url:`https://saker-kodning.pages.dev/?embed=1&week=12`}],kaynaklar:[{tur:`disco`,yol:`/workspace/disco/cyber-v12-introduktion.md`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=1e82fcbe-9ce0-4979-80f2-86b35d3771c6&drawerTab=module`,tarih:`2026-12-03`},{tur:`disco`,yol:`/workspace/disco/cyber-v12-kursmaterial.md`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=efe02527-50bc-49b7-9797-5a5c346e171e&drawerTab=module`,tarih:`2026-12-03`},{tur:`disco`,yol:`/workspace/disco/cyber-v12-uppgifter.md`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=f36137b8-c596-4804-9618-af5192f775f2&drawerTab=module`,tarih:`2026-12-03`},{tur:`disco`,yol:`/workspace/disco/cyber-v12-sjalvstudier.md`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=ab98b6c1-7e38-42bb-bb39-4fe792f1a957&drawerTab=module`,tarih:`2026-12-03`},{tur:`disco`,yol:`/workspace/disco/cyber-v12-deepdive-repetition.md`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=07a27389-b60f-4b88-8bf2-1fd1673f2686&drawerTab=module`,tarih:`2026-12-03`},{tur:`disco`,yol:`/workspace/disco/cyber-v12-quiz.md`,url:`https://saker-kodning.pages.dev/?embed=1&week=12`,tarih:`2026-12-03`,not:`Quiz + Sabotören + reflektion (gömülü site, salt okunur)`}],eksik:!0,eksikNot:`Metin ve quiz tamam. Eksik: Cyber oturum kayıtları (Inspelningar) için mp4 adresleri çıkarılamadı; Deep-dive metni Disco’da yarım olabilir.`},"ai-m10":{icerik:[{tip:`metin`,baslik:`Disco · Modul 10 – Introduktion och läromål / Modül 10 – Giriş ve öğrenme hedefleri`,sv:`Modul 10 – Introduktion och läromål

Veckans tema är kvalitetsgranskning av AI-genererad kod, testprinciper och verifiering. Vi utgår från vad lösningen ska göra, vilka risker som finns och vilka kontroller som ger oss stöd för att resultatet går att använda.

På tisdag arbetar vi med beteenden, relevanta fel och gränsfall, tester och andra former av verifiering. Kod och AI-granskningar används som underlag när vi behöver undersöka en risk eller förstå ett observerat beteende. Kvalitetsgranskningen omfattar validering, tydliga felmeddelanden, användbara loggar för felsökning och skalbarhet. Vi tar också upp teknisk skuld och hur arbetssättet kan förbättras över tid.

På torsdag arbetar vi i grupper med ett gemensamt ärende och jämför hur våra granskningsinstruktioner påverkar vad vi upptäcker. Därefter följer en gästföreläsning.

## Lärandemål
Under veckan tränar vi följande mål genom beteendegranskning, förbättring och verifiering. Reflektion och förbättring av arbetssätt fortsätter genom delkursen:

- Redogöra för nyttor och begränsningar med AI i mjukvaruutveckling
- Granska och förbättra AI-genererad kod före produktion
- Bedöma när AI skapar värde och när mänsklig kontroll krävs
- Reflektera över och anpassa sitt arbetssätt i takt med att utvecklarrollen förändras i ett AI-integrerat arbetsliv
- Driva kontinuerligt lärande och förbättring av AI-användning i organisationen

## Förberedelse
Fundera över en situation där en lösning verkade fungera men betedde sig fel i ett visst sammanhang. Använd ett generellt eller syntetiskt exempel.

## Nästa steg
Vi tar med oss hur risker kan kopplas till kontroller och hur vi kan motivera att ett resultat går att använda`,tr:`Modül 10 – Giriş ve öğrenme hedefleri

Haftanın teması: yapay zekâ tarafından üretilen kodun kalite incelemesi, test ilkeleri ve doğrulama. Çözümün ne yapması gerektiğinden, hangi risklerin olduğundan ve hangi kontrollerin sonucun kullanılabilir olduğuna dair bize dayanak verdiğinden yola çıkıyoruz.

Salı günü davranışlar, ilgili hatalar ve sınır durumları, testler ve diğer doğrulama biçimleri üzerinde çalışıyoruz. Bir riski araştırmamız ya da gözlemlenen bir davranışı anlamamız gerektiğinde kod ve yapay zekâ incelemeleri dayanak olarak kullanılır. Kalite incelemesi; doğrulamayı (validasyon), net hata mesajlarını, hata ayıklama için işe yarar logları ve ölçeklenebilirliği kapsar. Teknik borca ve çalışma şeklinin zamanla nasıl iyileştirilebileceğine de değiniyoruz.

Perşembe günü ortak bir konu üzerinde gruplar halinde çalışıyor ve inceleme talimatlarımızın neyi fark ettiğimizi nasıl etkilediğini karşılaştırıyoruz. Ardından bir konuk ders var.

## Öğrenme hedefleri
Hafta boyunca şu hedefleri davranış incelemesi, iyileştirme ve doğrulama yoluyla çalışıyoruz. Düşünme ve çalışma şeklini iyileştirme alt kurs boyunca devam eder:

- Yazılım geliştirmede yapay zekânın faydalarını ve sınırlarını anlatabilmek
- Yapay zekâ tarafından üretilen kodu üretime çıkmadan önce incelemek ve iyileştirmek
- Yapay zekânın ne zaman değer kattığını, ne zaman insan kontrolünün gerektiğini değerlendirmek
- Yapay zekâya entegre bir çalışma hayatında geliştirici rolü değiştikçe kendi çalışma şeklini düşünüp uyarlamak
- Kurumda yapay zekâ kullanımının sürekli öğrenmesini ve iyileştirilmesini yürütmek

## Hazırlık
Bir çözümün çalışıyor göründüğü ama belli bir bağlamda yanlış davrandığı bir durumu düşün. Genel ya da yapay bir örnek kullan.

## Sonraki adım
Risklerin kontrollere nasıl bağlanabileceğini ve bir sonucun kullanılabilir olduğunu nasıl gerekçelendirebileceğimizi yanımıza alıyoruz.`,url:`https://technigo.disco.co/p/fall-2026-ai-native-development/curriculum/overview?u=bd8b292e-cfb6-4746-8f48-8d862c30914b`},{tip:`metin`,baslik:`Disco · Modul 10 – Beteendegranskning, testprinciper och verifiering / Modül 10 – Davranış incelemesi, test ilkeleri ve doğrulama`,sv:`Modul 10 – Beteendegranskning, testprinciper och verifiering

Hur vet vi att en AI-stödd lösning gör det avsedda och går att använda? Vi börjar i användarens behov, det förväntade beteendet och vad som kan gå fel. Därifrån väljer vi vad som behöver prövas, vilka kontroller som kan automatiseras och var mänsklig bedömning behövs.

Vi arbetar praktiskt och jämför våra bedömningar i diskussion och breakout rooms. Kodläsning och AI-granskning kan hjälpa oss att undersöka ett beteende eller en risk. Vi behöver också kunna förklara vad kontrollerna visar och vad de kan missa.

## Innehåll
- Avsett beteende, relevanta risker och konsekvenser för användaren.
- Att pröva centrala flöden, felbeteenden och gränsfall, inklusive validering av indata.
- Tydliga felmeddelanden och loggar som hjälper oss att förstå och felsöka fel.
- Skalbarhet: beteenden vid fler samtidiga användare eller större datamängder, och vilka mätningar som behövs.
- Vad tester och andra kontroller faktiskt ger evidens för, och vad som återstår att undersöka.
- Hur agentarbete kan verifieras löpande och hur granskningsinsatsen kan anpassas till risken.
- Hur vi granskar en pull request med AI-stödda ändringar utifrån avsett beteende, risk och vad kontrollerna faktiskt visar.
- Prioriterade förbättringar och kontroll av nya och bevarade beteenden.
- Teknisk skuld, återkommande fel och förbättringar av teamets arbetssätt.

## Lärandemål
Vi tränar följande mål med tyngdpunkt på beteenden, kontrollresultat och motiverade beslut:

- Redogöra för nyttor och begränsningar med AI i mjukvaruutveckling
- Granska och förbättra AI-genererad kod före produktion
- Bedöma när AI skapar värde och när mänsklig kontroll krävs
- Reflektera över och anpassa sitt arbetssätt i takt med att utvecklarrollen förändras i ett AI-integrerat arbetsliv
- Driva kontinuerligt lärande och förbättring av AI-användning i organisationen

## Förberedelse
Läs veckans introduktion och fundera över ett beteende som du skulle vilja kontrollera innan en lösning tas i bruk. Vi utgår från syntetiska exempel.

## Nästa steg
Fundera över en återkommande kontroll som skulle hjälpa ett team och hur kontrollens nytta och begränsningar kan följas upp`,tr:`Modül 10 – Davranış incelemesi, test ilkeleri ve doğrulama

Yapay zekâ destekli bir çözümün istenen şeyi yaptığını ve kullanılabilir olduğunu nasıl anlarız? Kullanıcının ihtiyacından, beklenen davranıştan ve nelerin ters gidebileceğinden başlıyoruz. Oradan, neyin denenmesi gerektiğini, hangi kontrollerin otomatikleştirilebileceğini ve nerede insan değerlendirmesinin gerektiğini seçiyoruz.

Pratik çalışıyoruz ve değerlendirmelerimizi tartışmada ve breakout room’larda (küçük grup odaları) karşılaştırıyoruz. Kod okuma ve yapay zekâ incelemesi, bir davranışı ya da riski araştırmamıza yardım edebilir. Ayrıca kontrollerin ne gösterdiğini ve neyi kaçırabileceğini açıklayabilmemiz gerekir.

## İçerik
- İstenen davranış, ilgili riskler ve kullanıcı için sonuçları.
- Ana akışları, hatalı davranışları ve sınır durumlarını denemek; girdi doğrulaması (validasyon) dahil.
- Hataları anlamamıza ve ayıklamamıza yardım eden net hata mesajları ve loglar.
- Ölçeklenebilirlik: daha çok eşzamanlı kullanıcıda ya da daha büyük veri miktarında davranışlar ve hangi ölçümlerin gerektiği.
- Testlerin ve diğer kontrollerin gerçekte neyin kanıtını verdiği ve neyin hâlâ araştırılması gerektiği.
- Ajan (agent) çalışmasının sürekli nasıl doğrulanabileceği ve inceleme çabasının riske göre nasıl ayarlanabileceği.
- Yapay zekâ destekli değişiklikler içeren bir pull request’i istenen davranış, risk ve kontrollerin gerçekte gösterdiği şey açısından nasıl inceleriz.
- Öncelikli iyileştirmeler ve yeni ile korunan davranışların kontrolü.
- Teknik borç, tekrar eden hatalar ve ekibin çalışma şeklinin iyileştirilmesi.

## Öğrenme hedefleri
Davranışlara, kontrol sonuçlarına ve gerekçeli kararlara ağırlık vererek şu hedefleri çalışıyoruz:

- Yazılım geliştirmede yapay zekânın faydalarını ve sınırlarını anlatabilmek
- Yapay zekâ tarafından üretilen kodu üretime çıkmadan önce incelemek ve iyileştirmek
- Yapay zekânın ne zaman değer kattığını, ne zaman insan kontrolünün gerektiğini değerlendirmek
- Yapay zekâya entegre bir çalışma hayatında geliştirici rolü değiştikçe kendi çalışma şeklini düşünüp uyarlamak
- Kurumda yapay zekâ kullanımının sürekli öğrenmesini ve iyileştirilmesini yürütmek

## Hazırlık
Haftanın girişini oku ve bir çözüm kullanıma alınmadan önce kontrol etmek isteyeceğin bir davranışı düşün. Yapay (gerçek olmayan) örneklerden yola çıkıyoruz.

## Sonraki adım
Bir ekibe yardım edecek tekrarlayan bir kontrol ve bu kontrolün faydası ile sınırlarının nasıl takip edilebileceği üzerine düşün.`,url:`https://technigo.disco.co/p/fall-2026-ai-native-development/curriculum/overview?u=b5a9e45d-f05e-471e-9b52-a8a4842844ae`},{tip:`metin`,baslik:`Disco · Modul 10 – Hur teamet gör kvalitetskontroller konsekventa / Modül 10 – Ekip kalite kontrollerini nasıl tutarlı yapar`,sv:`Modul 10 – Hur teamet gör kvalitetskontroller konsekventa
Attachment: ovningsunderlag-torsdag-pr.md (2 KB) — content appended below

På tisdagen granskade vi vad som visar att en ändring fungerar. På torsdag gör vi om en återkommande PR-kommentar till en instruktion som teamet kan använda vid nästa granskning.

## Innehåll
Vi arbetar individuellt. Välj ett eget projekt, din version av Kundserviceportalen från förra delkursen eller Resume Matcher. Ta en kommentar som passar projektet, skriv en kort instruktion till din agent och prova den på koden. Vad upptäcker du? Vad kan du själv kontrollera?

Vi samlas i helklass och jämför ett par instruktioner. Vi tittar på vad agenten kunde visa, vad vi själva behövde bedöma och när en instruktion går att använda igen. Vårt pass pågår 10.00-10.50. Gästföreläsningen börjar 11.00.

## Lärandemål
Vi tränar följande mål genom att utforma och jämföra granskningsinstruktioner:

- Granska och förbättra AI-genererad kod före produktion
- Bedöma när AI skapar värde och när mänsklig kontroll krävs
- Reflektera över och anpassa sitt arbetssätt i takt med att utvecklarrollen förändras i ett AI-integrerat arbetsliv
- Driva kontinuerligt lärande och förbättring av AI-användning i organisationen

## Förberedelse
Återbesök en kontroll från tisdagen. Fundera på vad en klasskamrat behöver veta för att kunna göra samma kontroll och bedöma resultatet.

## Nästa steg
Välj en instruktion som teamet kan återanvända och beskriv hur vi skulle kunna se om den hjälper oss att fånga samma typ av fel nästa gång

---
## Attachment: ovningsunderlag-torsdag-pr.md
﻿# Från PR-kommentar till granskningsinstruktion

Vi jobbar individuellt. Välj ett eget projekt om du har ett du vill använda. Du kan också använda din version av Kundserviceportalen från förra delkursen. Vill du ha ett projekt att utgå från, använd [Resume Matcher](https://github.com/srbhr/Resume-Matcher/tree/c3066932b9c3df739dfb1962ddd64be6bf84038a). Appen hjälper en arbetssökande att anpassa sitt CV till en jobbannons och exportera en PDF. Det räcker att kunna läsa koden.

## Återkommande PR-kommentarer från vårt fiktiva team

Kommentarerna är påhittade för övningen. Välj en som du känner igen från en kodgranskning eller är nyfikna på att undersöka.

### Sex förslag att börja med

1. ”Har vi redan en komponent för den här knappen?”
2. ”Vad ser användaren om det här anropet misslyckas?”
3. ”Har vi ett test för när listan är tom?”
4. ”Kan vi lägga den här texten i språkfilen också?”
5. ”Vad händer om jag klickar på Spara två gånger?”
6. ”Skulle det här testet fortfarande bli grönt om vi tog bort ändringen?”

### Fler kommentarer att välja mellan

- ”Kan vi ge \`data\` ett namn som säger vad den innehåller?”
- ”Har vi inte redan en funktion som gör det här?”
- ”Ser jag någonstans att uppladdningen fortfarande pågår?”
- ”Kan jag skicka in formuläret med bara mellanslag här?”
- ”Går det att stänga den här dialogen med tangentbordet?”
- ”Varför just \`30\` här? Jag har svårt att se vad det står för.”
- ”Ska den här \`console.log\` vara kvar?”

## Uppdrag

1. Välj en PR-kommentar som passar ditt projekt. Skriv en instruktion du skulle vilja ge din agent nästa gång du granskar en liknande ändring. När ska instruktionen användas och vad behöver agenten visa?
2. Prova instruktionen på ett konkret exempel i ditt projekt. Be agenten granska koden och lämna den orörd. Du kan också följa instruktionen själv i koden.
3. Kontrollera en slutsats mot en fil eller ett test. Dela tre korta rader i chatten med din instruktion, vad du kunde belägga och vad du fortfarande skulle vilja prova.

Om du använder Resume Matcher kan du börja med en knapp i CV-redigeraren, ett anrop som sparar ett CV eller listan över CV:n på startsidan. Det räcker att följa ett exempel.`,tr:`Modül 10 – Ekip kalite kontrollerini nasıl tutarlı yapar

Ek dosya: ovningsunderlag-torsdag-pr.md (2 KB) — içeriği aşağıda eklenmiş

Salı günü bir değişikliğin çalıştığını neyin gösterdiğine baktık. Perşembe günü tekrar eden bir PR yorumunu (pull request yorumu), ekibin bir sonraki incelemede kullanabileceği bir talimata çeviriyoruz.

## İçerik
Bireysel çalışıyoruz. Kendi projelerinden birini seç: önceki alt kurstaki Kundserviceportalen’in kendi sürümün ya da Resume Matcher. Projeye uyan bir yorum al, ajanına kısa bir talimat yaz ve kod üzerinde dene. Ne fark ediyorsun? Kendin neyi kontrol edebilirsin?

Tüm sınıf olarak toplanıp birkaç talimatı karşılaştırıyoruz. Ajanın neyi gösterebildiğine, bizim kendimizin neyi değerlendirmemiz gerektiğine ve bir talimatın ne zaman yeniden kullanılabildiğine bakıyoruz. Bizim oturumumuz 10.00–10.50 arası. Konuk ders 11.00’de başlıyor.

## Öğrenme hedefleri
İnceleme talimatları tasarlayıp karşılaştırarak şu hedefleri çalışıyoruz:

- Yapay zekâ tarafından üretilen kodu üretime çıkmadan önce incelemek ve iyileştirmek
- Yapay zekânın ne zaman değer kattığını, ne zaman insan kontrolünün gerektiğini değerlendirmek
- Yapay zekâya entegre bir çalışma hayatında geliştirici rolü değiştikçe kendi çalışma şeklini düşünüp uyarlamak
- Kurumda yapay zekâ kullanımının sürekli öğrenmesini ve iyileştirilmesini yürütmek

## Hazırlık
Salı gününden bir kontrole geri dön. Bir sınıf arkadaşının aynı kontrolü yapıp sonucu değerlendirebilmesi için neyi bilmesi gerektiğini düşün.

## Sonraki adım
Ekibin yeniden kullanabileceği bir talimat seç ve bir sonraki sefer aynı türden hataları yakalamamıza yardım edip etmediğini nasıl görebileceğimizi anlat.

---
## Ek dosya: ovningsunderlag-torsdag-pr.md
PR yorumundan inceleme talimatına

Bireysel çalışıyoruz. Kullanmak istediğin bir projen varsa onu seç. Önceki alt kurstaki Kundserviceportalen’in kendi sürümünü de kullanabilirsin. Başlangıç için bir proje istersen Resume Matcher’ı kullan (bağlantı yukarıdaki İsveççe metinde). Uygulama, iş arayan birinin CV’sini iş ilanına uyarlamasına ve PDF olarak dışa aktarmasına yardım eder. Kodu okuyabilmen yeterli.

## Kurgusal ekibimizin tekrar eden PR yorumları

Yorumlar alıştırma için uydurulmuştur. Bir kod incelemesinden tanıdığın ya da merak ettiğin birini seç.

### Başlamak için altı öneri

1. "Bu buton için zaten bir bileşenimiz (component) var mı?"
2. "Bu çağrı başarısız olursa kullanıcı ne görüyor?"
3. "Liste boşken için bir testimiz var mı?"
4. "Bu metni dil dosyasına da koyabilir miyiz?"
5. "Kaydet’e iki kez tıklarsam ne olur?"
6. "Değişikliği kaldırsak bu test yine yeşil çıkar mıydı?"

### Aralarından seçebileceğin daha fazla yorum

- "\`data\` değişkenine içinde ne olduğunu söyleyen bir ad verebilir miyiz?"
- "Bunu yapan bir fonksiyonumuz zaten yok muydu?"
- "Yüklemenin hâlâ sürdüğünü bir yerde görüyor muyum?"
- "Formu burada sadece boşluk karakterleriyle gönderebiliyor muyum?"
- "Bu pencereyi klavyeyle kapatmak mümkün mü?"
- "Burada neden tam olarak \`30\`? Neyi temsil ettiğini anlamakta zorlanıyorum."
- "Bu \`console.log\` kalacak mı?"

## Görev

1. Projene uyan bir PR yorumu seç. Benzer bir değişikliği bir sonraki incelediğinde ajanına vermek isteyeceğin bir talimat yaz. Talimat ne zaman kullanılmalı ve ajanın neyi göstermesi gerekir?
2. Talimatı projenden somut bir örnekte dene. Ajandan kodu incelemesini iste ve koda dokunmamasını söyle. Talimatı kodda kendin de izleyebilirsin.
3. Bir sonucu bir dosya ya da bir testle doğrula. Sohbette üç kısa satır paylaş: talimatın, neyi kanıtlayabildiğin ve hâlâ neyi denemek istediğin.

Resume Matcher’ı kullanıyorsan CV düzenleyicideki bir butonla, bir CV’yi kaydeden bir çağrıyla ya da ana sayfadaki CV listesiyle başlayabilirsin. Tek bir örneği takip etmen yeterli.`,url:`https://technigo.disco.co/p/fall-2026-ai-native-development/curriculum/overview?u=fe24f905-abcc-486c-b40a-c159b0241407`},{tip:`metin`,baslik:`Disco · Modul 10 – Deep dives / Modül 10 – Derinleşme kaynakları`,sv:`Deep dives

Kursmaterial

Frivillig fördjupning. Välj det spår som passar ditt intresse och behov:

Anthropic: How the Claude Code team does code review
https://claude.dev/blog/solving-code-review-at-anthropic/
Anthropic: webapp-testing, skill för beteendetester i webbappar
https://github.com/anthropics/skills/blob/main/skills/webapp-testing/SKILL.md
Boris Tane: logging-best-practices, skill för strukturerade loggar och felsökning
https://github.com/boristane/agent-skills/blob/main/skills/logging-best-practices/SKILL.md
Grafana: k6, skill för belastningstester
https://github.com/grafana/skills/blob/main/skills/grafana-k6/k6/SKILL.md`,tr:`Deep dives (Derinleşme kaynakları)

Kurs materyali

İsteğe bağlı derinleşme. İlginize ve ihtiyacınıza uyan izi seçin:

Anthropic: Claude Code ekibi kod incelemesini nasıl yapıyor
https://claude.dev/blog/solving-code-review-at-anthropic/
Anthropic: webapp-testing, web uygulamalarında davranış testleri için skill
https://github.com/anthropics/skills/blob/main/skills/webapp-testing/SKILL.md
Boris Tane: logging-best-practices, yapılandırılmış loglar ve hata ayıklama için skill
https://github.com/boristane/agent-skills/blob/main/skills/logging-best-practices/SKILL.md
Grafana: k6, yük testleri (belastningstester) için skill
https://github.com/grafana/skills/blob/main/skills/grafana-k6/k6/SKILL.md`,url:`https://technigo.disco.co/p/fall-2026-ai-native-development/curriculum/overview?u=87885c25-db46-49dc-ac4d-3bbb0d847f32&drawerTab=module`}],kaynaklar:[{tur:`disco`,yol:`/workspace/disco/ai-m10-beteendegranskning-testprinciper-och-verifiering.md`,url:`https://technigo.disco.co/p/fall-2026-ai-native-development/curriculum/overview?u=b5a9e45d-f05e-471e-9b52-a8a4842844ae`,tarih:`2026-12-03`},{tur:`disco`,yol:`/workspace/disco/ai-m10-deep-dives.md`,url:`https://technigo.disco.co/p/fall-2026-ai-native-development/curriculum/overview?u=87885c25-db46-49dc-ac4d-3bbb0d847f32`,tarih:`2026-12-03`},{tur:`disco`,yol:`/workspace/disco/ai-m10-hur-teamet-gor-kvalitetskontroller-konsekventa.md`,url:`https://technigo.disco.co/p/fall-2026-ai-native-development/curriculum/overview?u=fe24f905-abcc-486c-b40a-c159b0241407`,tarih:`2026-12-03`},{tur:`disco`,yol:`/workspace/disco/ai-m10-introduktion-och-laromal.md`,url:`https://technigo.disco.co/p/fall-2026-ai-native-development/curriculum/overview?u=bd8b292e-cfb6-4746-8f48-8d862c30914b`,tarih:`2026-12-03`},{tur:`disco`,yol:`/workspace/disco/ai-m10-deepdive-deep-dives-full.md`,url:`https://technigo.disco.co/p/fall-2026-ai-native-development/curriculum/overview?u=87885c25-db46-49dc-ac4d-3bbb0d847f32&drawerTab=module`,tarih:`2026-12-07`}],eksik:!1,eksikNot:`Deep dives tam metinle değiştirildi. Ders kayıtlarının mp4’ü Inspelningar sayfasında kısmen.`,dropStub:!0},"ai-m11":{icerik:[{tip:`metin`,baslik:`Disco · Modul 11 – Introduktion och läromål / Modül 11 – Giriş ve öğrenme hedefleri`,sv:`Modul 11 – Introduktion och läromål

Veckans tema är etiska och juridiska aspekter av AI-användning och bedömning av när AI bör respektive inte bör användas. Vi undersöker hur konsekvenser, krav och ansvar påverkar våra utvecklingsbeslut.

På tisdag arbetar vi med ett sätt att skilja mellan etiska frågor, juridiska frågor och verksamhetskrav. Under veckan arbetar vi också med responsible AI (ansvarsfull AI-användning). Vi kopplar ihop frågorna om när AI är lämpligt med hur vi tar ansvar för beslut, mänsklig kontroll och uppföljning.

## Lärandemål
Under veckan tränar vi följande mål. Vi använder erfarenheterna från risk- och kvalitetsarbetet för att utveckla våra bedömningar:

- Redogöra för nyttor och begränsningar med AI i mjukvaruutveckling
- Redogöra för grundläggande säkerhets- och dataskyddsaspekter vid AI-användning
- Bedöma när AI skapar värde och när mänsklig kontroll krävs
- Ta ansvar för säker och ansvarsfull användning av AI i projekt
- Reflektera över och anpassa sitt arbetssätt i takt med att utvecklarrollen förändras i ett AI-integrerat arbetsliv
- Driva kontinuerligt lärande och förbättring av AI-användning i organisationen

## Förberedelse
Tänk på ett AI-stött utvecklingsbeslut där flera intressen behöver vägas mot varandra. Använd ett generellt eller syntetiskt exempel.

## Nästa steg
Vi tar med oss motiverade ställningstaganden om nytta, risk, mänsklig kontroll och ansvar. Sista veckan har vi handledning, frågor om examinationen och en gemensam avslutning av delkursen.`,tr:`Modül 11 – Giriş ve öğrenme hedefleri

Haftanın teması: yapay zekâ kullanımının etik ve hukuki yönleri ve yapay zekânın ne zaman kullanılması, ne zaman kullanılmaması gerektiğinin değerlendirilmesi. Sonuçların, gereksinimlerin ve sorumluluğun geliştirme kararlarımızı nasıl etkilediğine bakıyoruz.

Salı günü etik soruları, hukuki soruları ve işin gereksinimlerini birbirinden ayırmanın bir yolu üzerinde çalışıyoruz. Hafta boyunca ayrıca responsible AI (sorumlu yapay zekâ kullanımı) ile çalışıyoruz. Yapay zekânın ne zaman uygun olduğu sorularını, kararların sorumluluğunu alma, insan kontrolü ve takiple birleştiriyoruz.

## Öğrenme hedefleri
Hafta boyunca şu hedefleri çalışıyoruz. Değerlendirmelerimizi geliştirmek için risk ve kalite çalışmasından edindiğimiz deneyimleri kullanıyoruz:

- Yazılım geliştirmede yapay zekânın faydalarını ve sınırlarını anlatabilmek
- Yapay zekâ kullanırken temel güvenlik ve veri koruma konularını anlatabilmek
- Yapay zekânın ne zaman değer kattığını, ne zaman insan kontrolünün gerektiğini değerlendirmek
- Projelerde yapay zekânın güvenli ve sorumlu kullanımının sorumluluğunu almak
- Yapay zekâya entegre bir çalışma hayatında geliştirici rolü değiştikçe kendi çalışma şeklini düşünüp uyarlamak
- Kurumda yapay zekâ kullanımının sürekli öğrenmesini ve iyileştirilmesini yürütmek

## Hazırlık
Birden fazla çıkarın birbirine karşı tartılması gereken, yapay zekâ destekli bir geliştirme kararını düşün. Genel ya da yapay bir örnek kullan.

## Sonraki adım
Fayda, risk, insan kontrolü ve sorumluluk hakkında gerekçeli tutumları yanımıza alıyoruz. Son hafta mentorluk (handledning), sınav hakkında sorular ve alt kursun ortak kapanışı var.`,url:`https://technigo.disco.co/p/fall-2026-ai-native-development/curriculum/overview?u=f1d170b5-d69e-4b90-8195-d67ee45ae8a3`},{tip:`metin`,baslik:`Disco · Modul 11 – Etik, juridik och bedömning av AI-användning / Modül 11 – Etik, hukuk ve yapay zekâ kullanımının değerlendirilmesi`,sv:`Modul 11 – Etik, juridik och bedömning av AI-användning
Attachments: grupp-1-extrapasset.md, grupp-2-fakturan.md, grupp-3-motesuppgiften.md, grupp-4-foreningsbidragen.md (appended below)

När är AI ett lämpligt stöd, och vad behöver vi förstå innan vi går vidare? Vi undersöker hur vi kan fatta och motivera beslut med hänsyn till människor, krav, risker och nytta.

## Innehåll
- Skillnaden mellan etiska avvägningar, juridiska frågor och verksamhetens egna krav.
- Vilka som påverkas av AI-användning och vilka konsekvenser som behöver undersökas.
- Integritet, ansvar, mänsklig kontroll och möjligheten att upptäcka och hantera fel.
- Vilket underlag som behövs för att bedöma juridiska frågor och vad som behöver utredas vidare.
- Att motivera när AI bör användas, begränsas eller undvikas.
- Hur vi kan omsätta lärdomar i egna och gemensamma arbetssätt.

## Lärandemål
Vi tränar följande mål genom analys och motiverade ställningstaganden:

- Redogöra för nyttor och begränsningar med AI i mjukvaruutveckling
- Redogöra för grundläggande säkerhets- och dataskyddsaspekter vid AI-användning
- Bedöma när AI skapar värde och när mänsklig kontroll krävs
- Ta ansvar för säker och ansvarsfull användning av AI i projekt
- Reflektera över och anpassa sitt arbetssätt i takt med att utvecklarrollen förändras i ett AI-integrerat arbetsliv
- Driva kontinuerligt lärande och förbättring av AI-användning i organisationen

## Förberedelse
Läs veckans introduktion och återbesök något resonemang från risk- eller kvalitetsveckan. Fundera över vem som påverkas av beslutet och vilka frågor som fortfarande är öppna.

## Nästa steg
Ta med en fråga om ansvar eller avvägningar till veckans fortsatta arbete med responsible AI. Fundera över vilken skillnad ytterligare information skulle kunna göra för ditt ställningstagande


---
## Attachment: grupp-1-extrapasset.md
﻿# Grupp 1. Vem får extrapasset?

När ett pass blir ledigt skickar butikens passansvariga sms till timpersonalen. Svaren kan vara ”ja”, ”kan efter fyra” eller ”fråga mig på fredag”. Ibland går halva förmiddagen åt till att hitta någon som kan jobba.

Butiken vill att en agent läser tidigare svar och veckans tillgänglighetslista, väljer vem som får det första erbjudandet och skickar ett sms. Målet är att korta tiden tills någon tackar ja. Rollen som passansvarig roterar bland medarbetarna. Den som har rollen kan uppdatera listan och kan också själv ta extrapass.

## Uppgift

Gör en riskanalys av förslaget. Beskriv vad som kan gå fel och vem som påverkas. Diskutera vilka risker ni tycker väger tyngst och varför.


---
## Attachment: grupp-2-fakturan.md
﻿# Grupp 2. Ska fakturan pausas?

En ekonomiavdelning har några gånger betalat både en faktura och en påminnelse för samma leverans. Ekonomisystemet varnar redan när leverantör och fakturanummer är identiska.

Avdelningen vill att en AI-agent också ska läsa fakturatext, belopp och leveransdatum. Om två underlag verkar gälla samma leverans ska agenten pausa den senare betalningen. En ekonom går igenom pausade betalningar varje fredag och avgör vilka som ska släppas igenom.

En av leverantörerna är ett städföretag som gör ett besök i veckan. Fakturorna har olika leveransdatum, men beskrivningen och beloppet är desamma.

## Uppgift

Gör en riskanalys av förslaget. Beskriv vad som kan gå fel och vem som påverkas. Diskutera vilka risker ni tycker väger tyngst och varför.


---
## Attachment: grupp-3-motesuppgiften.md
﻿# Grupp 3. Vem tog på sig uppgiften?

Ett projektteam upptäcker ofta först på nästa veckomöte att en uppgift har blivit liggande. Teamet vill att en agent läser mötesutskriften och lägger in uppgifter direkt på projekttavlan. Varje uppgift får en ansvarig och ett kort citat som visar varför den skapades.

På ett internt möte säger en kollega: ”Jag kan fråga Kim om det finns tid att testa på torsdag.” Sedan går samtalet vidare. Ibland pratar teamet också om varför någon behöver avlastning. Mötesutskriften kan bara läsas av det interna teamet. Projekttavlan används även av inhyrda konsulter.

## Uppgift

Gör en riskanalys av förslaget. Beskriv vad som kan gå fel och vem som påverkas. Diskutera vilka risker ni tycker väger tyngst och varför.


---
## Attachment: grupp-4-foreningsbidragen.md
﻿# Grupp 4. Vilka föreningar får aktivitetsbidrag?

En kommun får in ansökningar om aktivitetsbidrag från både nya föreningar och föreningar som har fått stöd tidigare. Pengarna räcker inte till alla. Kommunen vill att en AI-agent läser årets ansökningar och föreslår hur bidragen ska fördelas. Som exempel på vad kommunen brukar värdera får agenten ansökningar som beviljats tidigare år.

Handläggarna har tillgång till alla sökande föreningars budgetar och deltagarlistor. De granskar agentens förslag och kan ändra de föreslagna beloppen innan förslaget går till beslut. En av handläggarna som deltar i granskningen sitter i styrelsen för en förening som söker bidrag i år.

## Uppgift

Gör en riskanalys av förslaget. Beskriv vad som kan gå fel och vem som påverkas. Diskutera vilka risker ni tycker väger tyngst och varför.`,tr:`Modül 11 – Etik, hukuk ve yapay zekâ kullanımının değerlendirilmesi

Ek dosyalar: grupp-1-extrapasset.md, grupp-2-fakturan.md, grupp-3-motesuppgiften.md, grupp-4-foreningsbidragen.md (aşağıda eklenmiş)

Yapay zekâ ne zaman uygun bir destektir ve ilerlemeden önce neyi anlamamız gerekir? İnsanları, gereksinimleri, riskleri ve faydayı dikkate alarak nasıl karar verip bu kararları nasıl gerekçelendirebileceğimize bakıyoruz.

## İçerik
- Etik tartımlar, hukuki sorular ve işin kendi gereksinimleri arasındaki fark.
- Yapay zekâ kullanımından kimlerin etkilendiği ve hangi sonuçların araştırılması gerektiği.
- Gizlilik, sorumluluk, insan kontrolü ve hataları fark edip ele alabilme imkânı.
- Hukuki soruları değerlendirmek için hangi dayanağın gerektiği ve nelerin daha fazla araştırılması gerektiği.
- Yapay zekânın ne zaman kullanılması, sınırlanması ya da kaçınılması gerektiğini gerekçelendirmek.
- Öğrendiklerimizi kendi ve ortak çalışma şekillerimize nasıl çevirebileceğimiz.

## Öğrenme hedefleri
Analiz ve gerekçeli tutumlar yoluyla şu hedefleri çalışıyoruz:

- Yazılım geliştirmede yapay zekânın faydalarını ve sınırlarını anlatabilmek
- Yapay zekâ kullanırken temel güvenlik ve veri koruma konularını anlatabilmek
- Yapay zekânın ne zaman değer kattığını, ne zaman insan kontrolünün gerektiğini değerlendirmek
- Projelerde yapay zekânın güvenli ve sorumlu kullanımının sorumluluğunu almak
- Yapay zekâya entegre bir çalışma hayatında geliştirici rolü değiştikçe kendi çalışma şeklini düşünüp uyarlamak
- Kurumda yapay zekâ kullanımının sürekli öğrenmesini ve iyileştirilmesini yürütmek

## Hazırlık
Haftanın girişini oku ve risk ya da kalite haftasından bir akıl yürütmeye geri dön. Kararın kimi etkilediğini ve hangi soruların hâlâ açık olduğunu düşün.

## Sonraki adım
Haftanın "responsible AI" (sorumlu yapay zekâ) çalışmasına sorumluluk ya da tartımlar hakkında bir soru getir. Ek bilginin tutumunu nasıl değiştirebileceğini düşün.

---
## Ek dosya: grupp-1-extrapasset.md
Grup 1. Ekstra vardiyayı kim alır?

Bir vardiya boşaldığında mağazanın vardiya sorumlusu saatlik çalışanlara SMS atar. Cevaplar "evet", "dörtten sonra olur" ya da "cuma günü bana sor" olabilir. Bazen sabahın yarısı, çalışabilecek birini bulmakla geçer.

Mağaza, bir ajanın önceki cevapları ve haftanın müsaitlik listesini okumasını, ilk teklifi kimin alacağını seçmesini ve bir SMS göndermesini istiyor. Amaç, birinin evet demesine kadar geçen süreyi kısaltmak. Vardiya sorumlusu rolü çalışanlar arasında dönüşümlü. Rolü olan kişi listeyi güncelleyebilir ve kendisi de ekstra vardiya alabilir.

## Görev

Öneri için bir risk analizi yap. Neyin ters gidebileceğini ve kimin etkilendiğini anlat. Hangi risklerin sence daha ağır bastığını ve nedenini tartış.

---
## Ek dosya: grupp-2-fakturan.md
Grup 2. Fatura duraklatılmalı mı?

Bir muhasebe birimi birkaç kez aynı teslimat için hem faturayı hem de hatırlatmayı ödedi. Muhasebe sistemi, tedarikçi ve fatura numarası aynıysa zaten uyarı veriyor.

Birim, bir yapay zekâ ajanının ayrıca fatura metnini, tutarı ve teslimat tarihini de okumasını istiyor. İki belge aynı teslimata ait görünüyorsa ajan sonraki ödemeyi duraklatacak. Bir muhasebeci her cuma duraklatılan ödemeleri gözden geçirip hangilerinin geçirileceğine karar veriyor.

Tedarikçilerden biri haftada bir ziyaret yapan bir temizlik şirketi. Faturaların teslimat tarihleri farklı, ama açıklama ve tutar aynı.

## Görev

Öneri için bir risk analizi yap. Neyin ters gidebileceğini ve kimin etkilendiğini anlat. Hangi risklerin sence daha ağır bastığını ve nedenini tartış.

---
## Ek dosya: grupp-3-motesuppgiften.md
Grup 3. Görevi kim üstlendi?

Bir proje ekibi, bir görevin ortada kaldığını çoğu zaman ancak bir sonraki haftalık toplantıda fark ediyor. Ekip, bir ajanın toplantı dökümünü okuyup görevleri doğrudan proje tahtasına eklemesini istiyor. Her göreve bir sorumlu ve görevin neden oluşturulduğunu gösteren kısa bir alıntı ekleniyor.

Bir iç toplantıda bir iş arkadaşı şöyle diyor: "Perşembe test etmek için zaman var mı diye Kim’e sorabilirim." Sonra konuşma başka yöne gidiyor. Bazen ekip, birinin neden yükünün hafifletilmesi gerektiğini de konuşuyor. Toplantı dökümünü yalnızca iç ekip okuyabiliyor. Proje tahtasını dışarıdan tutulan danışmanlar da kullanıyor.

## Görev

Öneri için bir risk analizi yap. Neyin ters gidebileceğini ve kimin etkilendiğini anlat. Hangi risklerin sence daha ağır bastığını ve nedenini tartış.

---
## Ek dosya: grupp-4-foreningsbidragen.md
Grup 4. Hangi dernekler faaliyet desteği alır?

Bir belediyeye hem yeni derneklerden hem de daha önce destek almış derneklerden faaliyet desteği başvuruları geliyor. Para herkese yetmiyor. Belediye, bir yapay zekâ ajanının bu yılın başvurularını okuyup desteklerin nasıl dağıtılacağını önermesini istiyor. Belediyenin genelde neye değer verdiğine örnek olarak ajana önceki yıllarda onaylanan başvurular veriliyor.

Görevliler (handläggare) tüm başvuran derneklerin bütçelerine ve katılımcı listelerine erişebiliyor. Ajanın önerisini inceliyor ve öneri karara gitmeden önce önerilen tutarları değiştirebiliyor. İncelemeye katılan görevlilerden biri, bu yıl destek için başvuran bir derneğin yönetim kurulunda oturuyor.

## Görev

Öneri için bir risk analizi yap. Neyin ters gidebileceğini ve kimin etkilendiğini anlat. Hangi risklerin sence daha ağır bastığını ve nedenini tartış.`,url:`https://technigo.disco.co/p/fall-2026-ai-native-development/curriculum/overview?u=c478955c-911a-4355-ada0-8a337a384db6`},{tip:`metin`,baslik:`Disco · Modul 11 – Responsible AI: ansvarsfull AI-användning / Modül 11 – Responsible AI: sorumlu yapay zekâ kullanımı`,sv:`Modul 11 – Responsible AI: ansvarsfull AI-användning

Vi fortsätter veckans arbete med etik, juridik och bedömning av AI-användning. Vi använder responsible AI för att undersöka hur ansvar kan omsättas i utvecklingsbeslut och i det dagliga arbetet.

## Innehåll
- Att väga nyttan av AI mot risker och konsekvenser för dem som berörs.
- Att ta ställning till när AI bör användas, begränsas eller undvikas.
- Mänsklig kontroll, ansvar för beslut och uppföljning av hur AI används.

## Lärandemål
Vi tränar följande mål genom analys och fortsatt tillämpning:

- Bedöma när AI skapar värde och när mänsklig kontroll krävs
- Ta ansvar för säker och ansvarsfull användning av AI i projekt
- Reflektera över och anpassa sitt arbetssätt i takt med att utvecklarrollen förändras i ett AI-integrerat arbetsliv
- Driva kontinuerligt lärande och förbättring av AI-användning i organisationen

## Förberedelse
Återbesök tisdagens genomgång och välj gärna en fråga där det finns flera möjliga avvägningar. Du behöver inte ha kommit fram till ett slutligt svar.

## Nästa steg
Fundera över om något perspektiv förändrar din bedömning och varför. Det går att reflektera live eller via inspelningen. Inför sista veckan samlar vi frågor och lärdomar från de tre temaveckorna.`,tr:`Modül 11 – Responsible AI: sorumlu yapay zekâ kullanımı

Haftanın etik, hukuk ve yapay zekâ kullanımını değerlendirme çalışmasına devam ediyoruz. Sorumluluğun geliştirme kararlarına ve günlük işe nasıl çevrilebileceğini incelemek için responsible AI kullanıyoruz.

## İçerik
- Yapay zekânın faydasını, etkilenenler için riskler ve sonuçlarla tartmak.
- Yapay zekânın ne zaman kullanılması, sınırlanması ya da kaçınılması gerektiği konusunda tutum almak.
- İnsan kontrolü, kararların sorumluluğu ve yapay zekânın nasıl kullanıldığının takibi.

## Öğrenme hedefleri
Analiz ve devam eden uygulama yoluyla şu hedefleri çalışıyoruz:

- Yapay zekânın ne zaman değer kattığını, ne zaman insan kontrolünün gerektiğini değerlendirmek
- Projelerde yapay zekânın güvenli ve sorumlu kullanımının sorumluluğunu almak
- Yapay zekâya entegre bir çalışma hayatında geliştirici rolü değiştikçe kendi çalışma şeklini düşünüp uyarlamak
- Kurumda yapay zekâ kullanımının sürekli öğrenmesini ve iyileştirilmesini yürütmek

## Hazırlık
Salı günkü anlatıma geri dön ve birden fazla olası tartımın olduğu bir soru seç. Henüz kesin bir cevaba varmış olman gerekmiyor.

## Sonraki adım
Herhangi bir bakış açısının değerlendirmeni değiştirip değiştirmediğini ve nedenini düşün. Canlı ya da kayıt üzerinden düşünebilirsin. Son hafta için üç tema haftasından soruları ve çıkarımları topluyoruz.`,url:`https://technigo.disco.co/p/fall-2026-ai-native-development/curriculum/overview?u=55ff0a19-f4f7-44bd-a042-d3944c48f9d8`}],kaynaklar:[{tur:`disco`,yol:`/workspace/disco/ai-m11-etik-juridik-och-bedomning-av-ai-anvandning.md`,url:`https://technigo.disco.co/p/fall-2026-ai-native-development/curriculum/overview?u=c478955c-911a-4355-ada0-8a337a384db6`,tarih:`2026-12-03`},{tur:`disco`,yol:`/workspace/disco/ai-m11-introduktion-och-laromal.md`,url:`https://technigo.disco.co/p/fall-2026-ai-native-development/curriculum/overview?u=f1d170b5-d69e-4b90-8195-d67ee45ae8a3`,tarih:`2026-12-03`},{tur:`disco`,yol:`/workspace/disco/ai-m11-responsible-ai-ansvarsfull-ai-anvandning.md`,url:`https://technigo.disco.co/p/fall-2026-ai-native-development/curriculum/overview?u=55ff0a19-f4f7-44bd-a042-d3944c48f9d8`,tarih:`2026-12-03`}],eksik:!1},"cyber-valkommen":{icerik:[{tip:`metin`,baslik:`Disco · Välkommen – Välkommen till Technigo! / Hoş geldin – Technigo’ya hoş geldin!`,sv:`Välkommen – Välkommen till Technigo!
Links on page: Google Calendar embed (course calendar), Inspelningar collection

Hej 👋

Vi är väldigt glada att kunna välkomna dig till utbildningen Cybersäkerhet - Bygg säkra digitala lösningar men även till Disco. Detta kommer bli din utbildningssida där du kan hitta all information, kursmaterial, uppgifter och inspelningar. Här kan du också kommunicera med dina klasskamrater och hitta kontaktuppgifter till Technigoteamet för support.

Glöm inte att synka din kalender med kalendern, då riskerar du inte att missa någon föreläsning. Skulle det ändå dyka upp något som gör att du missar en föreläsning, så hittar du den under inspelningar i menyn till vänster.

Bekanta dig med systemet och hör av dig till student@technigo.io om du har några frågor.

Med vänlig hälsning,
Matilda Brunemalm
Programansvarig`,tr:`Hoş geldin – Technigo’ya hoş geldin!

Sayfadaki bağlantılar: Google Takvim gömülü (kurs takvimi), Inspelningar (Kayıtlar) koleksiyonu

Merhaba 👋

Seni "Siber güvenlik – Güvenli dijital çözümler kur" eğitimine ve Disco’ya karşılamaktan çok mutluyuz. Burası senin eğitim sayfan olacak; tüm bilgileri, kurs materyalini, görevleri ve kayıtları burada bulabilirsin. Burada sınıf arkadaşlarınla da iletişim kurabilir ve destek için Technigo ekibinin iletişim bilgilerini bulabilirsin.

Takvimini kurs takvimiyle eşitlemeyi (senkronize etmeyi) unutma; böylece hiçbir dersi kaçırma riskin olmaz. Yine de bir dersi kaçırmana yol açan bir şey olursa, onu soldaki menüden Inspelningar (kayıtlar) bölümünde bulursun.

Sistemi tanı ve sorun olursa student@technigo.io adresine yaz.

Saygılarımla,
Matilda Brunemalm
Program sorumlusu`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=d8dcfeee-fd10-4cf2-a759-f6b9c6d0bb11`},{tip:`metin`,baslik:`Disco · Välkommen – Kursöversikt / Hoş geldin – Kurs genel bakışı`,sv:`Välkommen – Kursöversikt

Kursen är uppdelad i två delkurser som har olika längd;

**Vecka 1-8** (21 september - 15 november)
**Delkurs 1 –** AI-integrerad utvecklingsmetodik (20p)
Kursansvarig Elin Amberg

**Vecka 8-12** (16 november - 13 december)
**Delkurs 2 –** Kvalitet, säkerhet och riskhantering i AI-stödd utveckling (10p)Kursansvarig Emma De Silva

(Text as read from the page; this is the entire lesson body.)`,tr:`Hoş geldin – Kurs genel bakışı

Kurs, uzunlukları farklı iki alt kursa (delkurs) ayrılmış;

**Hafta 1–8** (21 Eylül – 15 Kasım)
**Alt kurs 1 –** Yapay zekâ entegre geliştirme yöntemi (20 puan)
Kurs sorumlusu Elin Amberg

**Hafta 8–12** (16 Kasım – 13 Aralık)
**Alt kurs 2 –** Yapay zekâ destekli geliştirmede kalite, güvenlik ve risk yönetimi (10 puan)
Kurs sorumlusu Emma De Silva

(Not: Metin sayfada okunduğu gibi; dersin tüm metni bu kadar. Dikkat: bu metin Disco’da Cyber kursunun Välkommen sayfasında duruyor ama içeriği AI Native kursunun alt kurslarını anlatıyor gibi görünüyor. Cyber’in kendi 3 alt kursu için Kursplan sayfalarına bak; o sayfalar henüz çekilmedi.)`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=309c0241-8367-45b4-88bd-a227995a2dae`},{tip:`metin`,baslik:`Disco · Välkommen – Slack Community Guidelines / Hoş geldin – Slack topluluk kuralları`,sv:`Välkommen – Slack Community Guidelines

## Kom igång
När du går med i vår arbetsyta får du ett välkomstmeddelande som listar våra öppna kanaler, så vi kommer inte gå igenom alla just nu. Kika runt och gå med i det som låter intressant för dig.

I Slack-välkomstmeddelandet får du också några att-göra-punkter, som att uppdatera din profilbild. Du gör detta genom att klicka på din profilbild → profil → redigera profil och sedan → ladda upp foto. Ditt namn kommer genereras från din mejladress, så om du har en mejladress som inte är ditt namn är det en bra idé att ändra namnet här. Ett tips är också att lägga till vilken klass du går i för att lättare kunna koppla ihop dig med rätt personer.

## Tips, tricks och riktlinjer
När du är ny på Slack och ser ett meddelande du vill svara på, kan det vara lockande att skriva svaret som ett nytt inlägg. Detta gör snabbt kanalerna röriga, så kom ihåg att alltid klicka på "Reply in thread" för att svara.

En annan sak som kan kännas lockande är att notifiera alla med @channel. På Technigo använder vi @channel när vi har något viktigt att meddela alla. Innan du använder @channel, fundera på om det räcker med @here som bara notifierar de som är online just nu – eller om det till och med räcker att bara posta ett vanligt meddelande utan notifiering. Folk kommer troligen se det ändå 😄

Om du ser ett inlägg du vill spara kan du hålla muspekaren över det och klicka på Save. Då sparas inlägget i dina sparade objekt som bara du kan se längst upp till vänster. Om du klickar på de tre små prickarna på ett inlägg kan du även ställa in en påminnelse om inlägget, eller pinna det i kanalen. Att spara är alltså för dig själv, medan att pinna gäller för hela kanalen. Pinned items hittar du längst upp i kanalen.

## Formatering i Slack
Slack har olika formateringsalternativ. Om ditt meddelande är långt underlättar det för läsbarheten om du formaterar det rätt.

I verktygsfältet ovanför skrivytan kan du göra text fet, lägga in länkar osv. För att skapa kodsnuttar kan du klicka på knapparna för korta eller längre kodblock. Du kan också använda backticks: en enkel (\`) för korta kodsnuttar, och tre (\`\`\`) för längre. I verktygsfältet längst ner kan du ladda upp filer, och du kan även bara dra in en fil eller bild direkt i Slack-fönstret.

## Emojis och gifs 🎉
Du kan lägga till reaktioner på ett meddelande genom att hålla musen över det, klicka på Add reaction och välja en emoji. För att lägga till en emoji i ditt eget meddelande kan du klicka på emoji-ikonen i verktygsfältet, eller skriva kolon följt av emojins namn (t.ex. :wave: för 👋🏼).

För att posta en gif (kanske inte i de öppna kanalerna, men till exempel när du vill gratta en klasskompis eller ha lite kul i #random), skriv /giphy och ett sökord. Om du inte gillar första förslaget kan du klicka shuffle tills du hittar en du gillar.

Självklart gäller att hålla en god ton och alltid höra av dig till någon i Technigo-teamet om du ser något som inte känns rätt, eller om du undrar över något kring hur Slack används 💙. Vi ses där`,tr:`Hoş geldin – Slack topluluk kuralları

## Başlarken
Çalışma alanımıza katıldığında, açık kanallarımızı listeleyen bir hoş geldin mesajı alırsın; o yüzden hepsini şimdi tek tek geçmeyeceğiz. Etrafa bak ve ilgini çekenlere katıl.

Slack hoş geldin mesajında profil fotoğrafını güncellemek gibi birkaç yapılacak da var. Bunu profil fotoğrafına tıklayıp → profil → profili düzenle ve sonra → fotoğraf yükle diyerek yaparsın. Adın e-posta adresinden üretilir; e-posta adresin senin adın değilse adı burada değiştirmek iyi bir fikir. Hangi sınıfta olduğunu da eklemek, doğru kişilerle daha kolay bağ kurulması için iyi bir ipucu.

## İpuçları, püf noktaları ve kurallar
Slack’te yeniyken cevap vermek istediğin bir mesaj görünce cevabı yeni bir gönderi olarak yazmak cazip gelebilir. Bu, kanalları hızla dağınık hale getirir; o yüzden cevap vermek için her zaman "Reply in thread" (konuda yanıtla) düğmesine tıkla.

Cazip gelebilecek bir başka şey de @channel ile herkese bildirim göndermek. Technigo’da @channel’ı herkese duyuracak önemli bir şeyimiz olduğunda kullanırız. @channel kullanmadan önce, yalnızca şu an çevrimiçi olanlara bildirim giden @here’ın yetip yetmeyeceğini, hatta bildirimsiz normal bir mesaj yazmanın bile yetip yetmeyeceğini düşün. İnsanlar muhtemelen yine de görecek 😄

Saklamak istediğin bir gönderi görürsen üzerine gelip Save’e tıklayabilirsin. O zaman gönderi, sol üstte yalnızca senin görebildiğin kaydedilenlere eklenir. Bir gönderideki üç küçük noktaya tıklarsan o gönderi için hatırlatıcı kurabilir ya da gönderiyi kanalda sabitleyebilirsin (pin). Yani kaydetmek kendin içindir, sabitlemek ise tüm kanal için geçerlidir. Sabitlenenleri kanalın en üstünde bulursun.

## Slack’te biçimlendirme
Slack’in farklı biçimlendirme seçenekleri var. Mesajın uzunsa doğru biçimlendirmek okunabilirliği kolaylaştırır.

Yazma alanının üstündeki araç çubuğunda metni kalın yapabilir, bağlantı ekleyebilirsin vb. Kod parçacıkları oluşturmak için kısa ya da uzun kod bloğu düğmelerine tıklayabilirsin. Backtick de kullanabilirsin: kısa kod parçaları için bir tane (\`), uzun olanlar için üç tane (\`\`\`). En alttaki araç çubuğundan dosya yükleyebilirsin; bir dosyayı ya da resmi doğrudan Slack penceresine sürükleyip bırakabilirsin de.

## Emojiler ve gif’ler 🎉
Bir mesajın üzerine gelip Add reaction’a tıklayarak ve bir emoji seçerek tepki ekleyebilirsin. Kendi mesajına emoji eklemek için araç çubuğundaki emoji simgesine tıklayabilir ya da iki nokta üst üste ve emojinin adını yazabilirsin (örn. :wave: 👋🏼 için).

Bir gif göndermek için (belki açık kanallarda değil, ama örneğin bir sınıf arkadaşını tebrik ederken ya da #random’da eğlenirken) /giphy yaz ve bir arama sözcüğü ekle. İlk öneriyi beğenmezsen beğendiğini bulana kadar shuffle’a tıklayabilirsin.

Elbette iyi bir ton tutmak ve doğru gelmeyen bir şey görürsen ya da Slack’in nasıl kullanıldığı hakkında merak ettiğin bir şey olursa Technigo ekibinden birine her zaman ulaşmak geçerli 💙. Orada görüşürüz!`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=88b7491f-e4ec-4754-ab7e-35f0d22097b0`},{tip:`metin`,baslik:`Disco · Välkommen – Guide: FigJam / Hoş geldin – Rehber: FigJam`,sv:`Välkommen – Guide: FigJam
Video: YouTube embed https://www.youtube.com/embed/FxdoM1B7Wo8

I utbildningen kommer vi att använda Figma, och där också FigJam! Om detta är första gången du ska använda FigJams så är det bra om du kikar på denna videogenomgång.

[video: YouTube FxdoM1B7Wo8]

Vill du lära dig mer om hur du använder Figma? Kika då på deras videogenomgångar här: https://www.youtube.com/@Figma/playlists`,tr:`Hoş geldin – Rehber: FigJam

Video: YouTube gömülü video https://www.youtube.com/embed/FxdoM1B7Wo8

Eğitimde Figma’yı ve onun içinde FigJam’i de kullanacağız! FigJam’i ilk kez kullanacaksan bu video anlatımına göz atman iyi olur.

[video: YouTube FxdoM1B7Wo8]

Figma’yı nasıl kullanacağını daha çok öğrenmek ister misin? O zaman onların video anlatımlarına buradan bak: https://www.youtube.com/@Figma/playlists`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=d199d7a5-8395-49fc-955a-0f77c13d4d29`}],kaynaklar:[{tur:`disco`,yol:`/workspace/disco/cyber-valkommen-guide-figjam.md`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=d199d7a5-8395-49fc-955a-0f77c13d4d29`,tarih:`2026-12-03`},{tur:`disco`,yol:`/workspace/disco/cyber-valkommen-kursoversikt.md`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=309c0241-8367-45b4-88bd-a227995a2dae`,tarih:`2026-12-03`},{tur:`disco`,yol:`/workspace/disco/cyber-valkommen-slack-community-guidelines.md`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=88b7491f-e4ec-4754-ab7e-35f0d22097b0`,tarih:`2026-12-03`},{tur:`disco`,yol:`/workspace/disco/cyber-valkommen-valkommen-till-technigo.md`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=d8dcfeee-fd10-4cf2-a759-f6b9c6d0bb11`,tarih:`2026-12-03`}],videos:[{title:`Guide: FigJam`,src:`https://www.youtube.com/embed/FxdoM1B7Wo8?modestbranding=1`,kind:`youtube`}],eksik:!1,dropStub:!0},"cyber-v1":{icerik:[{tip:`metin`,baslik:`Disco · Cyber V1 – Vecka 1 · Introduktion och läromål / Cyber V1 – Hafta 1 · Giriş ve öğrenme hedefleri`,sv:`Cyber V1 – Vecka 1 · Introduktion och läromål

## Cybersäkerhet på agendan!
Digitaliseringen förändrar hur vi arbetar, kommunicerar och bygger produkter. Samtidigt ökar kraven på att digitala tjänster ska vara säkra, tillgängliga och motståndskraftiga. Cyberattacker, nya regelverk och ett växande beroende av digital infrastruktur gör att cybersäkerhet inte längre är en fråga enbart för säkerhetsspecialister.

Men vad innebär cybersäkerhet egentligen? Varför behöver utvecklare förstå hot, risker och säkerhetskrav? Och hur påverkar säkerhetskultur vår förmåga att bygga robusta digitala lösningar?

I den här kursen kommer vi att utforska hur teknik, människor och organisationer tillsammans påverkar cybersäkerheten. Vi kommer att titta på verkliga incidenter, diskutera aktuella hot och lära oss hur regelverk, riskhantering och säkerhetskultur hänger ihop.

## Läromål för veckan
✓ Säkerhetskultur och utvecklarens ansvar i organisationens säkerhetsarbete.
✓ Riskhantering i digitala lösningar och hur hotbilder påverkar säkerhetskrav.
✓ Bidra i och leda tekniskt inriktade incidentövningar.
✓ Reflektera över och förbättra egna och teamets säkerhetsbeteenden samt bidra till en säker utvecklingskultur.
✓ Delta i tekniskt inriktade incidentövningar och analysera hur sårbarheter kan upptäckas, hanteras och förebyggas.`,tr:`Cyber V1 – Hafta 1 · Giriş ve öğrenme hedefleri

## Gündemde siber güvenlik!
Dijitalleşme, nasıl çalıştığımızı, iletişim kurduğumuzu ve ürün yaptığımızı değiştiriyor. Aynı zamanda dijital hizmetlerin güvenli, erişilebilir ve dayanıklı olması yönündeki beklentiler artıyor. Siber saldırılar, yeni düzenlemeler ve dijital altyapıya artan bağımlılık, siber güvenliği artık yalnızca güvenlik uzmanlarının meselesi olmaktan çıkarıyor.

Peki siber güvenlik aslında ne demek? Geliştiriciler tehditleri, riskleri ve güvenlik gereksinimlerini neden anlamalı? Güvenlik kültürü, sağlam dijital çözümler kurma becerimizi nasıl etkiliyor?

Bu kursta teknolojinin, insanların ve kurumların birlikte siber güvenliği nasıl etkilediğini keşfedeceğiz. Gerçek olaylara bakacak, güncel tehditleri tartışacak ve düzenlemelerin, risk yönetiminin ve güvenlik kültürünün birbiriyle nasıl bağlantılı olduğunu öğreneceğiz.

## Haftanın öğrenme hedefleri
✓ Güvenlik kültürü ve geliştiricinin, kurumun güvenlik çalışmasındaki sorumluluğu.
✓ Dijital çözümlerde risk yönetimi ve tehdit tablosunun güvenlik gereksinimlerini nasıl etkilediği.
✓ Teknik odaklı olay (incident) tatbikatlarına katkıda bulunmak ve onları yönetmek.
✓ Kendi ve ekibinin güvenlik davranışları üzerine düşünüp onları iyileştirmek ve güvenli bir geliştirme kültürüne katkıda bulunmak.
✓ Teknik odaklı olay tatbikatlarına katılmak ve açıkların nasıl bulunabileceğini, ele alınabileceğini ve önlenebileceğini analiz etmek.`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=d5f53fd2-ccc7-47cb-a7f3-4aa0dee19e5e`},{tip:`metin`,baslik:`Disco · Cyber V1 – Vecka 1 · Kursmaterial / Cyber V1 – Hafta 1 · Kurs materyali`,sv:`Cyber V1 – Vecka 1 · Kursmaterial

## 📚 Kursmaterial
### Bilagor
- Attacktyper och säkerhetskultur: Verizon Data Breach Investigations Report 2026 — https://cdn.disco.co/media/2026-dbir-data-breach-investigations-report_0a2f6c09-1d78-4ae5-9111-a5965046cf95.pdf
- Attacktyper och säkerhetskultur: Verizon Breach Impact Study 2026 — https://cdn.disco.co/media/2026-breach-impact-study-dbir_04be4e37-4371-46a3-aafa-41be54d05fbd.pdf

### Länkar
- Säkert distansarbete för dina kollegor - Nationellt Cybersäkerhetscenter — https://www.ncsc.se/sv/radgivning-och-stod/arbeta-systematiskt-med-informationssakerhet-och-cybersakerhet/informationssakerhet-for-sma-och-medelstora-organisationer/sakert-distansarbete-for-dina-medarbetare/`,tr:`Cyber V1 – Hafta 1 · Kurs materyali

## 📚 Kurs materyali
### Ekler (PDF’ler)
- Saldırı türleri ve güvenlik kültürü: Verizon Data Breach Investigations Report 2026 (Verizon veri ihlali araştırma raporu) — https://cdn.disco.co/media/2026-dbir-data-breach-investigations-report_0a2f6c09-1d78-4ae5-9111-a5965046cf95.pdf
- Saldırı türleri ve güvenlik kültürü: Verizon Breach Impact Study 2026 (ihlal etkisi çalışması) — https://cdn.disco.co/media/2026-breach-impact-study-dbir_04be4e37-4371-46a3-aafa-41be54d05fbd.pdf

### Bağlantılar
- Çalışma arkadaşların için güvenli uzaktan çalışma — Ulusal Siber Güvenlik Merkezi (İsveç NCSC) — https://www.ncsc.se/sv/radgivning-och-stod/arbeta-systematiskt-med-informationssakerhet-och-cybersakerhet/informationssakerhet-for-sma-och-medelstora-organisationer/sakert-distansarbete-for-dina-medarbetare/`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=1e95b5e7-19a4-460c-b521-1873a9f0051e`},{tip:`metin`,baslik:`Disco · Cyber V1 – Övningar att göra på egen hand / Cyber V1 – Kendi başına yapılacak alıştırmalar`,sv:`Cyber V1 – Övningar att göra på egen hand

Här finns tips på fördjupningsövningar att köra på egen hand, eller än roligare, tillsammans med andra kursare.

- 👾 Try Hack Me — Öva på cybersäkerhet med simulerade scenarion. https://tryhackme.com/
- 🤖 Lakera Agent Breaker — Testa att utnyttja AI agenter, välj bland flera olika agenter och uppdrag. https://play.lakera.ai/agent-breaker`,tr:`Cyber V1 – Kendi başına yapılacak alıştırmalar

Burada kendi başına ya da daha eğlencelisi, diğer kurs arkadaşlarınla birlikte yapabileceğin derinleştirme alıştırması ipuçları var.

- 👾 Try Hack Me — Simüle edilmiş senaryolarla siber güvenlik pratiği yap. https://tryhackme.com/
- 🤖 Lakera Agent Breaker — Yapay zekâ ajanlarını istismar etmeyi dene; birkaç farklı ajan ve görev arasından seç. https://play.lakera.ai/agent-breaker`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=3096c462-4eda-4419-83da-07c6c67eb2ce`}],kaynaklar:[{tur:`disco`,yol:`/workspace/disco/cyber-v01-introduktion-och-laromal.md`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=d5f53fd2-ccc7-47cb-a7f3-4aa0dee19e5e`,tarih:`2026-12-03`},{tur:`disco`,yol:`/workspace/disco/cyber-v01-kursmaterial.md`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=1e95b5e7-19a4-460c-b521-1873a9f0051e`,tarih:`2026-12-03`},{tur:`disco`,yol:`/workspace/disco/cyber-v01-ovningar-pa-egen-hand.md`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=3096c462-4eda-4419-83da-07c6c67eb2ce`,tarih:`2026-12-03`}],videos:[{title:`The CIA triad`,src:`https://cdn.disco.co/media/The_CIA_Triad_d01257be-2044-41a2-92a2-5bd9b0604c01.mp4`,kind:`mp4`},{title:`Why threats are increasing`,src:`https://cdn.disco.co/media/Why_threats_are_increasing_03_4e2a34f7-6ec5-4776-bf40-7ff3fef517a0.mp4`,kind:`mp4`},{title:`Who the attackers are`,src:`https://cdn.disco.co/media/Who_the_attackers_are_-_utan_jingle_662f4b0e-3b59-4060-a6d0-379d24487891.mp4`,kind:`mp4`},{title:`How attackers get in`,src:`https://cdn.disco.co/media/How_attackers_get_in_03_0ec270f3-c772-4d42-9c94-8fe91ff2516d.mp4`,kind:`mp4`},{title:`What we are protecting`,src:`https://cdn.disco.co/media/What_we_are_protecting_-_utan_jingle_0d5d2cf1-00b7-435d-8f85-f1e0599d57fe.mp4`,kind:`mp4`},{title:`Why regulations exist`,src:`https://cdn.disco.co/media/Why_regulations_exist_74e40acb-7f05-4721-8592-921fe0d3389f.mp4`,kind:`mp4`},{title:`Who is responsible?`,src:`https://cdn.disco.co/media/Who_is_responsible_26d34e22-e6c1-48c8-8e7a-97119797f2dc.mp4`,kind:`mp4`},{title:`Key regulations (5 dk)`,src:`https://cdn.disco.co/media/Key_regulations_-_utan_jingle_58c6adec-11cb-4a4a-bf69-bbeeaf47406d.mp4`,kind:`mp4`}],eksik:!1,dropStub:!0},"cyber-v2":{icerik:[{tip:`metin`,baslik:`Disco · Cyber V2 – Vecka 2 · Introduktion och läromål / Cyber V2 – Hafta 2 · Giriş ve öğrenme hedefleri`,sv:`Cyber V2 – Vecka 2 · Introduktion och läromål

## Regleringar och standarder, gäsp eller yes?
Regleringar och standarder kan tyckas byråkratiskt och tradigt vid första ögonkastet. Men för den som är insatt är de båda superkrafter med stor påverkan i våra arbetsliv (och liv). Faktum med att världen ser ut som den gör mycket på grund av överenskomna standarder, som t ex ett A4. Och det är regelverk som har bestämt att "normal" heltid är 40 timmarsvecka, dagtid mån-fre.

Cybersäkerhet är inte ett undantag, tvärtom är området både reglerat och standardiserat. Så hur kan vi inom säkerhet jobba med regelverk och standarder? Det kikar vi närmre på under tisdagens föreläsning.

Under torsdagen fortsätter vi med fokus på riskhantering och säkerhetskrav.

## Läromål för veckan
✓ Centrala regelverk och standarder som påverkar utvecklingsarbete (NIS2, CRA, ISO 27001, GDPR)
✓ Riskhantering i digitala lösningar och hur hotbilder påverkar säkerhetskrav.
✓ Omsätta regulatoriska krav i konkreta tekniska åtgärder (fördjupas i kommande delkurs Säker kodning)
✓ Identifiera och omsätta säkerhetskrav.`,tr:`Cyber V2 – Hafta 2 · Giriş ve öğrenme hedefleri

## Düzenlemeler ve standartlar: esneten mi, yoksa harika mı?
Düzenlemeler ve standartlar ilk bakışta bürokratik ve sıkıcı görünebilir. Ama işin içinde olanlar için ikisi de çalışma hayatımız (ve hayatımız) üzerinde büyük etkisi olan süper güçler. Dünyanın bu hâlde olmasının büyük bir nedeni, A4 kâğıdı gibi üzerinde anlaşılmış standartlardır. "Normal" tam zamanlı çalışmanın pazartesi–cuma, gündüz, haftada 40 saat olmasına karar veren de düzenlemelerdir.

Siber güvenlik bir istisna değil, tam tersine, alan hem düzenlenmiş hem standartlaştırılmış. Peki güvenlikte düzenlemelerle ve standartlarla nasıl çalışabiliriz? Salı günkü derste buna daha yakından bakıyoruz.

Perşembe günü risk yönetimi ve güvenlik gereksinimlerine odaklanarak devam ediyoruz.

## Haftanın öğrenme hedefleri
✓ Geliştirme çalışmasını etkileyen temel düzenlemeler ve standartlar (NIS2, CRA, ISO 27001, GDPR)
✓ Dijital çözümlerde risk yönetimi ve tehdit tablosunun güvenlik gereksinimlerini nasıl etkilediği.
✓ Düzenleyici gereksinimleri somut teknik önlemlere çevirmek (sonraki alt kurs "Säker kodning"de derinleştirilir).
✓ Güvenlik gereksinimlerini belirlemek ve uygulamaya çevirmek.`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=f92995bb-88b1-4263-9cc5-807d0862e0be`},{tip:`metin`,baslik:`Disco · Cyber V2 – Vecka 2 · Kursmaterial / Cyber V2 – Hafta 2 · Kurs materyali`,sv:`Cyber V2 – Vecka 2 · Kursmaterial

## 📚 Kursmaterial
### Bilagor
- ISO standard - Så kokar du pasta, ett exempel på hur en standard är uppbyggd och fungerar. — https://cdn.disco.co/media/ISO_standard_exempel_9179ad61-9e1b-49db-972f-d13487d4d69e.pdf
- SCF Secure Controls Framework — https://cdn.disco.co/media/secure-controls-framework-scf-2026-1_714cad10-1cff-454e-abc1-f5b46ef85b0a.xlsx

### Länkar
- 18 CIS Controls — https://www.cisecurity.org/controls/cis-controls-list
- EUR-LEX (EU baserade regelverk) (Sök på regelverket i sökrutan, avgränsa sedan sökningen till rättsakter) — https://eur-lex.europa.eu/homepage.html?locale=sv
- EUR-LEX GDPR fulltext (svenska) — https://eur-lex.europa.eu/legal-content/SV/TXT/HTML/?uri=CELEX:32016R0679
- Svensk författningssamling — https://svenskforfattningssamling.se/index.html
- IMY (Integritetsskyddsmyndigheten) — https://www.imy.se/
- Dataskydd — https://www.imy.se/verksamhet/dataskydd/
- Introduktion till dataskyddsförordningen — https://www.imy.se/verksamhet/dataskydd/det-har-galler-enligt-gdpr/introduktion-till-gdpr/
- Nationellt Cybersäkerhetscenter om NIS2 — https://www.ncsc.se/sv/radgivning-och-stod/cybersakerhetslagen-nis2/omfattas-verksamheten-av-cybersakerhetslagen/
- Nationellt Cybersäkerhetscenter om CRA — https://www.ncsc.se/sv/radgivning-och-stod/krav-och-regler-inom-informationssakerhet-och-cybersakerhet/cyberresiliensforordningen/`,tr:`Cyber V2 – Hafta 2 · Kurs materyali

## 📚 Kurs materyali
### Ekler
- ISO standardı – "Makarna nasıl pişirilir": bir standardın nasıl kurulduğunu ve işlediğini gösteren örnek — https://cdn.disco.co/media/ISO_standard_exempel_9179ad61-9e1b-49db-972f-d13487d4d69e.pdf
- SCF Secure Controls Framework (güvenlik kontrolleri çerçevesi, Excel tablosu) — https://cdn.disco.co/media/secure-controls-framework-scf-2026-1_714cad10-1cff-454e-abc1-f5b46ef85b0a.xlsx

### Bağlantılar
- 18 CIS Controls (18 CIS kontrolü) — https://www.cisecurity.org/controls/cis-controls-list
- EUR-LEX (AB kaynaklı düzenlemeler) (Arama kutusunda düzenlemeyi ara, sonra aramayı "rättsakter" (hukuki metinler) ile sınırla) — https://eur-lex.europa.eu/homepage.html?locale=sv
- EUR-LEX GDPR tam metni (İsveççe) — https://eur-lex.europa.eu/legal-content/SV/TXT/HTML/?uri=CELEX:32016R0679
- Svensk författningssamling (İsveç kanun ve yönetmelik derlemesi) — https://svenskforfattningssamling.se/index.html
- IMY (İsveç Gizlilik Koruma Kurumu) — https://www.imy.se/
- Veri koruma — https://www.imy.se/verksamhet/dataskydd/
- Veri koruma tüzüğüne (GDPR) giriş — https://www.imy.se/verksamhet/dataskydd/det-har-galler-enligt-gdpr/introduktion-till-gdpr/
- Ulusal Siber Güvenlik Merkezi: NIS2 hakkında — https://www.ncsc.se/sv/radgivning-och-stod/cybersakerhetslagen-nis2/omfattas-verksamheten-av-cybersakerhetslagen/
- Ulusal Siber Güvenlik Merkezi: CRA hakkında — https://www.ncsc.se/sv/radgivning-och-stod/krav-och-regler-inom-informationssakerhet-och-cybersakerhet/cyberresiliensforordningen/`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=321a49e0-aef2-4ac7-a0a4-ec241ec52201`},{tip:`metin`,baslik:`Disco · Cyber V2 – Övningar att göra tillsammans / Cyber V2 – Birlikte yapılacak alıştırmalar`,sv:`Cyber V2 – Övningar att göra tillsammans

♣️ OWASP Cornucopia — Öva på hotmodellering tillsammans med andra kursare med hjälp av kortspel. https://copi.owasp.org/`,tr:`Cyber V2 – Birlikte yapılacak alıştırmalar

♣️ OWASP Cornucopia — Kurs arkadaşlarınla birlikte, bir kart oyunuyla tehdit modellemesi (tehditleri önceden düşünme) pratiği yap. https://copi.owasp.org/`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=aa9f034d-bcc4-4caa-8e49-d1140fdea8ed`}],kaynaklar:[{tur:`disco`,yol:`/workspace/disco/cyber-v02-introduktion-och-laromal.md`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=f92995bb-88b1-4263-9cc5-807d0862e0be`,tarih:`2026-12-03`},{tur:`disco`,yol:`/workspace/disco/cyber-v02-kursmaterial.md`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=321a49e0-aef2-4ac7-a0a4-ec241ec52201`,tarih:`2026-12-03`},{tur:`disco`,yol:`/workspace/disco/cyber-v02-ovningar-tillsammans.md`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=aa9f034d-bcc4-4caa-8e49-d1140fdea8ed`,tarih:`2026-12-03`}],eksik:!0,eksikNot:`Metin tamam (giriş, materyal, ortak alıştırmalar). Eksik: V2 videoları Disco’dan çekilmedi.`,dropStub:!0},"cyber-v3":{icerik:[{tip:`metin`,baslik:`Disco · Cyber V3 – Vecka 3 · Introduktion och läromål / Cyber V3 – Hafta 3 · Giriş ve öğrenme hedefleri`,sv:`Cyber V3 – Vecka 3 · Introduktion och läromål

## Hygien och vanor utifrån ett säkerhetsperspektiv
Vad är bra att göra, och vad måste vi göra? Vad behöver vi repetera för att det ska anses som "säkert", och vad gör vi reaktivt för att hantera en incident?

Den här veckan tittar vi på tisdagen närmre på cyberhygien och säkerhetsvanor.

Under torsdagen fortsätter vi med fokus på incidenthantering och rapportering.

## Läromål för veckan
✓ Incidenthantering och krav på rapportering enligt gällande lagstiftning
✓ Säkerhetskultur och utvecklarens ansvar i organisationens säkerhetsarbete
✓ Bidra i och leda tekniskt inriktade incidentövningar
✓ Reflektera över och förbättra egna och teamets säkerhetsbeteenden samt bidra till en säker utvecklingskultur
✓ Delta i tekniskt inriktade incidentövningar och analysera hur sårbarheter kan upptäckas, hanteras och förebyggas (fördjupas i kommande delkurs Säker kodning)`,tr:`Cyber V3 – Hafta 3 · Giriş ve öğrenme hedefleri

## Güvenlik açısından hijyen ve alışkanlıklar
Yapması iyi olan nedir, yapmak zorunda olduğumuz nedir? Bir şeyin "güvenli" sayılması için neyi tekrar etmemiz gerekir ve bir olayı (incident) ele almak için tepkisel olarak ne yaparız?

Bu hafta salı günü siber hijyene ve güvenlik alışkanlıklarına daha yakından bakıyoruz.

Perşembe günü olay yönetimi ve raporlamaya odaklanarak devam ediyoruz.

## Haftanın öğrenme hedefleri
✓ Olay yönetimi ve yürürlükteki mevzuata göre raporlama yükümlülükleri
✓ Güvenlik kültürü ve geliştiricinin, kurumun güvenlik çalışmasındaki sorumluluğu
✓ Teknik odaklı olay tatbikatlarına katkıda bulunmak ve onları yönetmek
✓ Kendi ve ekibinin güvenlik davranışları üzerine düşünüp onları iyileştirmek ve güvenli bir geliştirme kültürüne katkıda bulunmak
✓ Teknik odaklı olay tatbikatlarına katılmak ve açıkların nasıl bulunabileceğini, ele alınabileceğini ve önlenebileceğini analiz etmek (sonraki alt kurs "Säker kodning"de derinleştirilir)`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=e8adaffc-c90f-4f36-917c-68049c0b73ae`},{tip:`metin`,baslik:`Disco · Cyber V3 – Vecka 3 · Kursmaterial / Cyber V3 – Hafta 3 · Kurs materyali`,sv:`Cyber V3 – Vecka 3 · Kursmaterial

## 📚 Kursmaterial
### Bilagor
- Dev-Stories: Utvecklare delar med sig av incidenter de stött på, hur de upptäckte dem och hur de hanterade dem. — https://cdn.disco.co/media/Dev-stories-disco_bcb846a1-c05f-419a-b50c-62f434fa802e.pdf

### Länkar
- Nationellt cybersäkerhetscenter om incidenthantering och incidentrapportering — https://www.ncsc.se/sv/radgivning-och-stod/hantera-och-rapportera-it-incidenter-och-cyberangrepp/
- Ethics guidelines for trustworthy AI — https://digital-strategy.ec.europa.eu/en/library/ethics-guidelines-trustworthy-ai

Frivillig fördjupning om PETs:
- https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/data-sharing/privacy-enhancing-technologies/
- https://www.gov.uk/data-ethics-guidance/privacy-enhancing-technologies-adoption-guide
- https://www.oecd.org/en/topics/sub-issues/privacy-enhancing-technologies.html
- https://fpf.org/resource/comparison-of-privacy-enhancing-technologies-pets/
- https://www.nist.gov/blogs/cybersecurity-insights/privacy-preserving-federated-learning-future-collaboration-and
- https://rtau.blog.gov.uk/`,tr:`Cyber V3 – Hafta 3 · Kurs materyali

## 📚 Kurs materyali
### Ekler
- Dev-Stories: Geliştiricilerin karşılaştıkları olayları, nasıl fark ettiklerini ve nasıl ele aldıklarını paylaştığı hikâyeler. — https://cdn.disco.co/media/Dev-stories-disco_bcb846a1-c05f-419a-b50c-62f434fa802e.pdf

### Bağlantılar
- Ulusal Siber Güvenlik Merkezi: olay yönetimi ve olay raporlama — https://www.ncsc.se/sv/radgivning-och-stod/hantera-och-rapportera-it-incidenter-och-cyberangrepp/
- Ethics guidelines for trustworthy AI (Güvenilir yapay zekâ için etik kurallar) — https://digital-strategy.ec.europa.eu/en/library/ethics-guidelines-trustworthy-ai

İsteğe bağlı derinleşme, PET’ler (Privacy-Enhancing Technologies = gizliliği artıran teknolojiler):
- https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/data-sharing/privacy-enhancing-technologies/
- https://www.gov.uk/data-ethics-guidance/privacy-enhancing-technologies-adoption-guide
- https://www.oecd.org/en/topics/sub-issues/privacy-enhancing-technologies.html
- https://fpf.org/resource/comparison-of-privacy-enhancing-technologies-pets/
- https://www.nist.gov/blogs/cybersecurity-insights/privacy-preserving-federated-learning-future-collaboration-and
- https://rtau.blog.gov.uk/`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=14ef4f59-ae4d-4ea6-926a-a6c36542f360`},{tip:`metin`,baslik:`Disco · Cyber V3 – Multi-Factor Authentication (MFA) / Cyber V3 – Çok faktörlü kimlik doğrulama (MFA)`,sv:`Cyber V3 – Multi-Factor Authentication (MFA)

with Moa Rudsäter (video 3 min)
Video: Disco-native (mux-player) https://cdn.disco.co/media/Multi-Factor_Authentication__MFA__a7e7be3b-4525-4448-a444-882c019701b7.mp4
(No further text on the page.)`,tr:`Cyber V3 – Çok faktörlü kimlik doğrulama (MFA)

Moa Rudsäter ile (3 dakikalık video)
Video: Disco’nun kendi oynatıcısı (mux-player) https://cdn.disco.co/media/Multi-Factor_Authentication__MFA__a7e7be3b-4525-4448-a444-882c019701b7.mp4
(Sayfada başka metin yok.)`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=f9903b27-51f7-4059-bed9-700eb4cf4508`},{tip:`metin`,baslik:`Disco · Cyber V3 – Övningar att göra på egen hand / Cyber V3 – Kendi başına yapılacak alıştırmalar`,sv:`Cyber V3 – Övningar att göra på egen hand

Här finns fördjupningsövningar att köra på egen hand, eller än roligare, tillsammans med andra kursare.

- 🎣 Google Phising Quiz — Nätfiske eller legit mail? Öva i Googles visuella quiz. https://phishingquiz.withgoogle.com/
- 📦 Exercise in a box — Kunskpasbaserade företagsövningar kring cybersäkerhet framtagna av brittiska staten. För dig som vill djupdyka inom säkerhetskultur. Övningarna är gruppbaserade, men går också fint att läsa in på egen hand. https://www.ncsc.gov.uk/section/exercise-in-a-box/overview`,tr:`Cyber V3 – Kendi başına yapılacak alıştırmalar

Burada kendi başına ya da daha eğlencelisi, diğer kurs arkadaşlarınla birlikte yapabileceğin derinleştirme alıştırmaları var.

- 🎣 Google Phishing Quiz — Oltalama (phishing) mi, gerçek e-posta mı? Google’ın görsel quizinde pratik yap. https://phishingquiz.withgoogle.com/
- 📦 Exercise in a box — İngiliz devletinin hazırladığı, bilgiye dayalı, şirketler için siber güvenlik alıştırmaları. Güvenlik kültüründe derine dalmak isteyenler için. Alıştırmalar grup temelli ama tek başına okuyarak da iyi çalışır. https://www.ncsc.gov.uk/section/exercise-in-a-box/overview`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=9537b43d-7d05-4d75-bf2d-e64d3fc057d8`},{tip:`metin`,baslik:`Disco · Cyber V3 – Boka en 1:1 med Matilda (kurskoordinator) / Cyber V3 – Matilda (kurs koordinatörü) ile 1:1 görüşme ayarla`,sv:`Cyber V3 – Boka en 1:1 med Matilda (kurskoordinator)

💌 Nu när vi är ett par veckor in på kursen vill jag gärna träffa var och en av er i ett kort 1:1-samtal på 15 minuter. Inget som behöver förberedas - det är mer en chans för mig att höra hur det går och för er att ta upp sådant som kan vara lättare att prata om på tu man hand.

Boka en tid som passar här. (https://calendar.app.google/PQhobzGr455V6ovJ9)

Ser fram emot att prata med er! ✨`,tr:`Cyber V3 – Matilda (kurs koordinatörü) ile 1:1 görüşme ayarla

💌 Kursa birkaç hafta geçtiğine göre, her biriniz ile 15 dakikalık kısa bir 1:1 görüşme yapmak istiyorum. Hazırlanman gereken bir şey yok; benim için nasıl gittiğini duyma, senin için de baş başa konuşması daha kolay olabilecek şeyleri açma fırsatı.

Sana uyan bir saati buradan ayarla. (https://calendar.app.google/PQhobzGr455V6ovJ9)

Sizinle konuşmayı dört gözle bekliyorum! ✨`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=7f8876ee-7e13-4b2c-a98c-e02be7444940`}],kaynaklar:[{tur:`disco`,yol:`/workspace/disco/cyber-v03-boka-1-1-med-matilda.md`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=7f8876ee-7e13-4b2c-a98c-e02be7444940`,tarih:`2026-12-03`},{tur:`disco`,yol:`/workspace/disco/cyber-v03-introduktion-och-laromal.md`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=e8adaffc-c90f-4f36-917c-68049c0b73ae`,tarih:`2026-12-03`},{tur:`disco`,yol:`/workspace/disco/cyber-v03-kursmaterial.md`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=14ef4f59-ae4d-4ea6-926a-a6c36542f360`,tarih:`2026-12-03`},{tur:`disco`,yol:`/workspace/disco/cyber-v03-multi-factor-authentication-mfa.md`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=f9903b27-51f7-4059-bed9-700eb4cf4508`,tarih:`2026-12-03`},{tur:`disco`,yol:`/workspace/disco/cyber-v03-ovningar-pa-egen-hand.md`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=9537b43d-7d05-4d75-bf2d-e64d3fc057d8`,tarih:`2026-12-03`}],videos:[{title:`Why culture matters (2 dk)`,src:`https://cdn.disco.co/media/Why_culture_matters_-_utan_jingle_5ac6466d-c0e6-4bed-ac18-747c1d2ec1dc.mp4`,kind:`mp4`},{title:`Digital hygiene habits (5 dk)`,src:`https://cdn.disco.co/media/Digital_Hygien_Habits_uppdaterad_9_juni_d23e75e8-7a96-4d75-b100-adbc7561da4d.mp4`,kind:`mp4`},{title:`Phishing and social engineering (4 dk)`,src:`https://cdn.disco.co/media/Phishing_and_social_engineering_-_utan_jingle_43416d03-1558-4ccd-a2c9-a6d894f4fe02.mp4`,kind:`mp4`},{title:`Being intentionally curious (3 dk)`,src:`https://cdn.disco.co/media/Detect_Phishing_-_utan_jingle_3e62fdb7-e47f-4bb8-a4ef-746f87fecee5.mp4`,kind:`mp4`},{title:`Breaking in using passwords (5 dk)`,src:`https://cdn.disco.co/media/Breaking_in_using_passwords_-_utan_jingle_f00c396c-2071-4a05-8cd1-44bb56238a7c.mp4`,kind:`mp4`},{title:`Password best practices (3 dk)`,src:`https://cdn.disco.co/media/Password_best_practices_s_-_utan_jingle_f890bdd4-714c-48e0-9f62-56a3e1ffddcb.mp4`,kind:`mp4`},{title:`Multi-Factor Authentication (MFA)`,src:`https://cdn.disco.co/media/Multi-Factor_Authentication__MFA__a7e7be3b-4525-4448-a444-882c019701b7.mp4`,kind:`mp4`},{title:`Respond to a security incident (7 dk)`,src:`https://cdn.disco.co/media/Respond_to_security_incidents_02_e7a52f2b-e261-4070-a683-5ced47168f16.mp4`,kind:`mp4`},{title:`Incident response process (9 dk)`,src:`https://cdn.disco.co/media/Incident_response_process_-_utan_jingle_52d867e6-e09f-40a0-8a73-5799c47548bc.mp4`,kind:`mp4`}],eksik:!1,dropStub:!0},"cyber-v4":{icerik:[{tip:`metin`,baslik:`Disco · Cyber V4 – Vecka 4 · Introduktion och läromål / Cyber V4 – Hafta 4 · Giriş ve öğrenme hedefleri`,sv:`Cyber V4 – Vecka 4 · Introduktion och läromål

## Nu knyter vi ihop säcken
Tisdag viger vi åt att räta ut frågetecken med dedikerad handledning av grupparbetet och eventuell repetition av tidigare kursmoment.

På torsdag avslutar vi delkursen med la grande finale, presentation av grupparbetet.

(Other V4 items, not read: ASSIGNMENT "Inlämning gruppuppgift - Grundläggande cybersäkerhet och …" and SURVEY "Utvärdering delkurs 1" — submission/survey items, deliberately not opened.)`,tr:`Cyber V4 – Hafta 4 · Giriş ve öğrenme hedefleri

## Şimdi işi toparlıyoruz
Salı gününü, grup çalışması için ayrılmış mentorlukla (handledning) soru işaretlerini gidermeye ve gerekirse önceki kurs konularını tekrar etmeye ayırıyoruz.

Perşembe günü alt kursu "la grande finale" ile bitiriyoruz: grup çalışmasının sunumu.

(Not: V4’teki diğer öğeler okunmadı: ÖDEV "Inlämning gruppuppgift – Grundläggande cybersäkerhet och …" ve ANKET "Utvärdering delkurs 1". Bunlar teslim/anket öğeleri; bilerek açılmadı.)`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=3481dfaa-a0a9-4f8a-91d3-5bb091f69cbd`},{tip:`metin`,baslik:`Disco · Inlämning gruppuppgift – Grundläggande cybersäkerhet och säkerhetskultur / Grup ödevi teslimi – Temel siber güvenlik ve güvenlik kültürü`,sv:`Inlämning gruppuppgift - Grundläggande cybersäkerhet och säkerhetskultur

Kursmaterial

📌 Attachments
PDF Disco'da: Gruppindelning-ht26.pdf (85 KB)

Här lämnar ni in era presentationer och eventuellt talmanus senast onsdag 14/10 kl 12.00. Inlämningen sker gruppvis, dvs. ni lämnar in EN presentation och ETT talmanus (dokument eller presentationsnotes) per grupp. Ni väljer tillsammans i gruppen ut EN av er som sköter inlämningen.

Submission Received! 🚀

You completed this Assignment on October 13, 2026

Review Submission`,tr:`Grup ödevi teslimi – Grundläggande cybersäkerhet och säkerhetskultur (Temel siber güvenlik ve güvenlik kültürü)

Kurs materyali

📌 Ekler
PDF Disco'da: Gruppindelning-ht26.pdf (85 KB)

Sunumlarınızı ve varsa konuşma metninizi (talmanus) en geç çarşamba 14/10 saat 12.00’de buraya bırakırsınız. Teslim grup olarak yapılır, yani grup başına BİR sunum ve BİR konuşma metni (belge veya sunum notları) teslim edilir. Gruptan BİR kişi teslimi yapar; onu birlikte seçersiniz.

Teslim alındı! 🚀

Bu ödevi 13 Ekim 2026’da tamamladın.

Review Submission (Teslimi incele)`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=6c1fe908-9540-45a5-aad8-85436945e354&drawerTab=module`}],kaynaklar:[{tur:`disco`,yol:`/workspace/disco/cyber-v04-introduktion-och-laromal.md`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=3481dfaa-a0a9-4f8a-91d3-5bb091f69cbd`,tarih:`2026-12-03`},{tur:`disco`,yol:`/workspace/disco/cyber-v04-inlamning-gruppuppgift-grundlaggande-cybersakerhet-och-sakerhetskultur.md`,tarih:`2026-12-07`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=6c1fe908-9540-45a5-aad8-85436945e354&drawerTab=module`}],eksik:!0,eksikNot:`Giriş ve grup ödevi teslim sayfası eklendi; teslim 13 Ekim 2026’da yapılmış. V4’te müfredatta video yok. Hâlâ eksik: Utvärdering delkurs 1 (anket) sayfası çekilmedi.`,dropStub:!0},"ai-m1":{icerik:[{tip:`metin`,baslik:`Disco · Vecka 1 · Introduktion och läromål / Hafta 1 · Giriş ve öğrenme hedefleri`,sv:`Vecka 1 · Introduktion och läromål

Kursmaterial

Välkommen till AI-native utveckling!

AI kan hjälpa oss att skriva, undersöka, planera och utveckla. Men hur använder vi hjälpen på ett genomtänkt sätt? Vad behöver vi själva förstå, bestämma och kontrollera?

Den här veckan introducerar vi AI-native utveckling och undersöker hur dina instruktioner och den kontext du ger påverkar AI:s svar. Du får prova olika sätt att be om hjälp och jämföra vad som faktiskt gör resultatet mer användbart. På torsdagen får du också AI-inspiration med Joyce.

I veckans promptlaboratorium arbetar du med tre fristående uppgifter och delar erfarenheter med en klasskamrat via Slack. Du behöver inte skriva kod. Fokus ligger på att utforska, granska och kunna förklara varför en instruktion fungerar bättre än en annan.

Lärandemål för veckan
Redogöra för grunderna i AI-native utveckling.
Beskriva principer för prompting och kontextstyrning.
Använda AI-verktyg för att effektivisera kodning och utvecklingsarbete.
Formulera prompts och specifikationer för relevanta AI-resultat.
Självständigt använda AI för att öka kvalitet och effektivitet i utvecklingsarbete.

Den här veckan börjar vi träna på målen genom prompting och kontextstyrning. Specifikationer och kodarbete kommer senare i kursen.`,tr:`Hafta 1 · Introduktion och läromål (Giriş ve öğrenme hedefleri)

Kurs materyali

AI-native geliştirmeye hoş geldin!

AI yazmamıza, araştırmamıza, planlamamıza ve geliştirmemize yardım edebilir. Ama bu yardımı nasıl düşünerek kullanırız? Neyi kendimiz anlamalı, kararlaştırmalı ve kontrol etmeliyiz?

Bu hafta AI-native geliştirmeyi tanıtıyoruz ve verdiğin yönergelerin (instruktioner) ile bağlamın (kontext) AI’nın yanıtını nasıl etkilediğini inceliyoruz. Yardım istemenin farklı yollarını deneyecek ve sonucu gerçekten daha işe yarar kılan şeyi karşılaştıracaksın. Perşembe günü ayrıca Joyce ile AI ilhamı var.

Haftanın promptlaboratorium’unda (prompt laboratuvarı) birbirinden bağımsız üç görev üzerinde çalışır ve deneyimini Slack üzerinden bir sınıf arkadaşınla paylaşırsın. Kod yazman gerekmez. Odak keşfetmek, incelemek ve bir yönergenin neden diğerinden daha iyi çalıştığını açıklayabilmektir.

Haftanın öğrenme hedefleri
AI-native geliştirmenin temellerini anlatmak.
Prompting ve kontextstyrning (bağlam yönetimi) ilkelerini tarif etmek.
Kodlamayı ve geliştirme işini kolaylaştırmak için AI araçlarını kullanmak.
İşine yarar AI sonuçları için prompt ve şartname (specifikationer) yazmak.
Geliştirme işinde kaliteyi ve verimi artırmak için AI’yı bağımsız kullanmak.

Bu hafta hedeflere prompting ve bağlam yönetimiyle çalışarak başlarız. Şartnameler ve kod işi kursun ilerisinde gelir.`,url:`https://technigo.disco.co/p/fall-2026-ai-native-development/curriculum/overview?u=73ca7def-92c9-4100-80a4-cef9a36affae&drawerTab=module`},{tip:`metin`,baslik:`Disco · Intro till AI-native utveckling / AI-native geliştirmeye giriş`,sv:`Intro till AI-native utveckling

Kursmaterial

Intro till AI-native utveckling

Vecka 1 · Tisdag 22 september · 10.00-12.00

Välkommen till kursens första lektion!

AI kan hjälpa dig i många delar av utvecklingsarbetet. Men hur avgör du när hjälpen är användbar, vad du behöver kontrollera och vilka beslut du själv behöver fatta?

Vi börjar med vad AI-native utveckling innebär och hur AI kan bli en del av ett genomtänkt arbetssätt. Du får också reflektera över hur du använder AI idag och vad du vill utveckla under kursen.

Det här tar vi upp
Grunderna i AI-native utveckling.
Skillnaden mellan AI-assisterat och agentbaserat arbete.
Möjligheter, begränsningar och utvecklarens ansvar för resultatet.
Kursens upplägg och vägen från spontan AI-användning till ett mer strukturerat arbetssätt.
Lärandemål
Redogöra för grunderna i AI-native utveckling.
Inför lektionen

Fundera på ett tillfälle då AI hjälpte dig i ditt arbete och ett tillfälle då resultatet blev mindre användbart. Vad gjorde skillnaden? Du behöver inte lämna in något eller dela privata AI-konversationer.

Under och efter passet

Vi varvar genomgångar och exempel med korta frågor och egen reflektion. Det finns tid för paus och studentfrågor.

Efter lektionen börjar du med Promptlaboratorium, veckans Practice. Prova minst en uppgift och spara två prompts och deras svar. Fundera på vad du ändrade i instruktionen och hur det påverkade resultatet. Ta gärna med en fråga eller upptäckt till torsdagens lektion.

På torsdag har passet två delar. Först fördjupar vi promptdesign och kontextstyrning och undersöker hur dina instruktioner påverkar AI-resultatet. Därefter får du en inspirationsföreläsning med Joyce om möjligheterna med AI.`,tr:`Intro till AI-native utveckling (AI-native geliştirmeye giriş)

Kurs materyali

Intro till AI-native utveckling

Hafta 1 · Salı 22 Eylül · 10.00–12.00

Kursun ilk dersine hoş geldin!

AI, geliştirme işinin birçok yerinde sana yardım edebilir. Ama yardımın ne zaman işe yaradığına, neyi kontrol etmen gerektiğine ve hangi kararları kendin vermen gerektiğine nasıl karar verirsin?

AI-native geliştirmenin ne demek olduğunu ve AI’nın düşünülmüş bir çalışma biçiminin parçası nasıl olabileceğini buradan başlarız. Bugün AI’yı nasıl kullandığını ve kurs boyunca neyi geliştirmek istediğini de düşünürsün.

Bunları işleriz
AI-native geliştirmenin temelleri.
AI-assisterat (AI destekli) iş ile agentbaserat (ajan tabanlı) iş arasındaki fark.
İmkânlar, sınırlar ve sonucun sorumluluğunun geliştiricide olması.
Kursun düzeni ve kendiliğinden AI kullanımından daha yapılandırılmış bir çalışmaya giden yol.
Öğrenme hedefi
AI-native geliştirmenin temellerini anlatmak.
Ders öncesi

AI’nın işinde yardımcı olduğu bir anı ve sonucun daha az işe yaradığı bir anı düşün. Farkı ne yarattı? Bir şey teslim etmen veya özel AI konuşmalarını paylaşman gerekmez.

Ders sırasında ve sonrasında

Anlatımlar ve örnekler, kısa sorular ve kendi düşünmenle dönüşümlü gider. Mola ve öğrenci soruları için zaman vardır.

Desten sonra haftanın Practice’i olan Promptlaboratorium’a başlarsın. En az bir görevi dene ve iki promptu ve yanıtlarını sakla. Yönergede neyi değiştirdiğini ve bunun sonucu nasıl etkilediğini düşün. Perşembe dersine bir soru veya keşif getirmen iyi olur.

Perşembe destenin iki parçası vardır. Önce promptdesign ve kontextstyrning’i derinleştirir ve yönergelerinin AI sonucunu nasıl etkilediğine bakarız. Sonra Joyce’tan AI’nın imkânları üzerine bir ilham konuşması dinlersin.`,url:`https://technigo.disco.co/p/fall-2026-ai-native-development/curriculum/overview?u=7448e8df-95f6-4992-ae47-4dcf3666bee6&drawerTab=module`},{tip:`metin`,baslik:`Disco · Promptdesign och kontextstyrning / Prompt tasarımı ve bağlam yönetimi`,sv:`Promptdesign och kontextstyrning

Kursmaterial

Promptdesign, kontextstyrning och AI-inspiration

Vecka 1 · Torsdag 24 september · 10.00-12.00

Hur får du AI att förstå vad du behöver hjälp med, och vilka möjligheter finns att utforska?

Den här torsdagen har två delar. Under första timmen undersöker vi hur instruktioner och kontext påverkar AI:s svar. Under andra timmen får vi inspiration från Joyce om möjligheterna med AI.

Första delen: Promptdesign och kontextstyrning

Vi följer ett kort exempel och förbättrar instruktionen steg för steg. Vad händer när vi förtydligar uppgiften, beskriver mottagaren, lägger till relevant information eller sätter gränser för svaret?

En längre prompt är inte automatiskt bättre. Vi jämför resultaten och resonerar om vilken information som faktiskt hjälper AI att ge ett mer användbart svar.

Det här tar vi upp:

Hur du beskriver uppgift, syfte och målgrupp.
Vilken kontext som behövs och när en rollbeskrivning hjälper.
Hur begränsningar och önskat format påverkar svaret.
Hur du upptäcker antaganden och förbättrar din instruktion.
Andra delen: AI-inspiration med Joyce

Joyce ger inspiration kring möjligheterna med AI. Lyssna efter något du blir nyfiken på att prova och fundera på hur det skulle kunna vara användbart i ditt eget arbete.

Det finns utrymme för frågor. Du behöver inte ha provat verktygen eller arbetssätten som tas upp i förväg.

Lärandemål
Beskriva principer för prompting och kontextstyrning.
Formulera prompts och specifikationer för relevanta AI-resultat.

I promptdelen tränar vi på instruktioner och kontext. Specifikationer arbetar vi vidare med senare i kursen.

Inför lektionen

Prova minst en uppgift i Promptlaboratorium och spara två prompts med svar. Fundera på vad du ändrade och hur resultatet påverkades. Ta gärna med en fråga eller upptäckt, även om försöket inte gick som du tänkt.

Du kan delta även om du inte hunnit prova. Demonstrationen utgår från ett separat miniexempel.

Under och efter passet

Vi varvar genomgången med korta frågor och egen betänketid. Det finns tid för paus mellan de två delarna.

Efter lektionen fortsätter du med veckans Practice och förbättrar något av dina tidigare försök med hjälp av det du lärt dig. Använd valfritt AI-verktyg. Övningen kräver ingen kodning eller formell inlämning.`,tr:`Promptdesign och kontextstyrning (Prompt tasarımı ve bağlam yönetimi)

Kurs materyali

Promptdesign, kontextstyrning och AI-inspiration

Hafta 1 · Perşembe 24 Eylül · 10.00–12.00

AI’nın ne için yardım istediğini anlamasını nasıl sağlarsın ve keşfedilecek hangi imkânlar vardır?

Bu perşembenin iki parçası vardır. İlk saatte yönergelerin ve bağlamın AI yanıtını nasıl etkilediğine bakarız. İkinci saatte Joyce’tan AI’nın imkânları üzerine ilham alırız.

Birinci parça: Promptdesign och kontextstyrning

Kısa bir örneği izler ve yönergeyi adım adım iyileştiririz. Görevi netleştirdiğimizde, alıcıyı anlattığımızda, ilgili bilgi eklediğimizde veya yanıta sınır koyduğumuzda ne olur?

Daha uzun bir prompt kendiliğinden daha iyi değildir. Sonuçları karşılaştırır ve hangi bilginin AI’ya gerçekten daha işe yarar bir yanıt verdirttiğini tartışırız.

Bunları işleriz:

Görevi, amacı ve hedef kitleyi nasıl tarif edersin.
Hangi bağlam gerekir ve bir rol tarifi ne zaman yardımcı olur.
Sınırların ve istenen biçimin (format) yanıtı nasıl etkilediği.
Varsayımları nasıl fark eder ve yönergeni nasıl iyileştirirsin.
İkinci parça: Joyce ile AI ilhamı

Joyce, AI’nın imkânları üzerine ilham verir. Denemek istediğin bir şeyi dinle ve bunun kendi işinde nasıl işe yarayabileceğini düşün.

Sorular için yer vardır. Sözü edilen araçları veya yöntemleri önceden denemen gerekmez.

Öğrenme hedefleri
Prompting ve kontextstyrning ilkelerini tarif etmek.
İşine yarar AI sonuçları için prompt ve şartname yazmak.

Prompt kısmında yönerge ve bağlam çalışırız. Şartnamelere kursun ilerisinde devam ederiz.

Ders öncesi

Promptlaboratorium’da en az bir görevi dene ve yanıtlı iki prompt sakla. Neyi değiştirdiğini ve sonucun nasıl etkilendiğini düşün. Deneme düşündüğün gibi gitmese bile bir soru veya keşif getirmen iyi olur.

Denemeye vaktin olmasa da katılabilirsin. Gösterim ayrı, kısa bir örnekten yürür.

Ders sırasında ve sonrasında

Anlatım, kısa sorular ve kendi düşünme sürenle dönüşümlü gider. İki parça arasında mola vardır.

Desten sonra haftanın Practice’ine devam eder ve öğrendiğinle önceki denemelerinden birini iyileştirirsin. İstediğin AI aracını kullan. Alıştırma kod veya resmi teslim istemez.`,url:`https://technigo.disco.co/p/fall-2026-ai-native-development/curriculum/overview?u=f5ae5d4d-2678-4b96-ac4b-6597d4d41d13&drawerTab=module`},{tip:`metin`,baslik:`Disco · Veckans övning: Promptlaboratorium / Haftanın alıştırması: Prompt laboratuvarı`,sv:`Veckans övning: Promptlaboratorium

Kursmaterial

📌 Attachments
Ek Disco'da (MARKDOWN): underlag-utf8-bom.md (15 KB)

Veckans övning: Promptlaboratorium

Vecka 1 · Cirka tre timmar totalt · Valfritt AI-verktyg

Vad händer med AI-svar när du ändrar hur du ber om hjälp?

Den här veckan provar du olika instruktioner i tre situationer: skriva mötesanteckningar, förklara samma information för olika mottagare och hjälpa en grupp att planera. Du jämför resultaten och undersöker vilken roll uppgift, målgrupp, kontext, begränsningar och format spelar.

Övningen är fristående från examinationsuppgiften. Du behöver varken skriva kod, bygga en prototyp eller göra någon formell inlämning.

Veckans upplägg

Efter tisdagens lektion: Börja med valfri uppgift. Prova minst en av de tre och spara två prompts med svar som du kan jämföra.

Inför torsdag: Fundera på vad som förändrades mellan försöken. Ta gärna med en fråga eller upptäckt till lektionen om promptdesign och kontextstyrning.

Efter torsdagens lektion: Gör de uppgifter du inte hunnit med, dela ett exempel i kursens gemensamma Slack-kanal och ge återkoppling på en klasskamrats försök. Förbättra sedan något av dina tidigare försök och reflektera över resultatet.

Du arbetar individuellt på egen tid och genomför alla tre uppgifterna under veckan. Planera ungefär tre timmar totalt, inklusive cirka 20 minuter för att dela ett exempel, läsa och ge återkoppling.

Det här tränar du på
Redogöra för grunderna i AI-native utveckling.
Beskriva principer för prompting och kontextstyrning.
Använda AI-verktyg för att effektivisera kodning och utvecklingsarbete.
Formulera prompts och specifikationer för relevanta AI-resultat.
Självständigt använda AI för att öka kvalitet och effektivitet i utvecklingsarbete.

Här tränar du främst på prompting och kontextstyrning. Specifikationer arbetar vi vidare med senare i kursen.

Så arbetar du med uppgifterna

För varje uppgift:

Börja med en kort och spontan instruktion.
Förtydliga uppgiften eller prova en rollbeskrivning.
Lägg till relevant målgrupp, kontext, begränsningar eller önskat format.
Jämför svaren och välj den prompt som gav det mest användbara resultatet.

Ändra gärna en sak i taget så att du lättare kan se vad som påverkade svaret. En längre prompt är inte automatiskt bättre.

AI producerar svaren, men du ansvarar för att kontrollera dem mot underlaget, upptäcka antaganden och bedöma vad som är användbart. Låt inte AI göra hela jämförelsen åt dig.

Använd bara övningens underlag. Lägg inte in riktiga personuppgifter, konfidentiell information eller privata konversationer i AI-verktyget.

Uppgift 1: Vad hände på mötet?
Situationen

En projektgrupp har haft ett planeringsmöte. En kollega som inte deltog behöver förstå vad gruppen kom fram till.

Underlag

Använd underlag.md. Dialogen är fiktiv och innehåller både beslut, förslag, osäkerheter och sådant som ännu inte är avgjort.

Använd olika prompter för att omvandla underlaget till användbara mötesanteckningar.

Prova exempelvis att förändra:

AI roll
vem anteckningarna är till för
vilka rubriker som ska användas
hur beslut och osäkerheter ska hanteras
hur ansvar och deadlines ska visas
Undersök och jämför
Skiljer AI mellan beslut, förslag och öppna frågor?
Hittar den ansvariga personer och deadlines?
Lägger den till information som inte finns?
Vilken prompt gav de mest användbara anteckningarna?
Uppgift 2: Samma information för olika mottagare
Situationen

Ett team ska lansera en ny funktion med hjälp av en så kallad feature flag. Det är en kontroll som används för att slå på eller av en funktion utan att publicera en ny version av applikationen.

Fakta att utgå från
Funktionen aktiveras först för tio procent av användarna.
Teamet följer felrapporter och användning under två veckor.
Funktionen kan stängas av utan att en ny version behöver publiceras.
En avstängning återställer inte data som redan har förändrats.
Om försöket går bra aktiveras funktionen för alla.
Det är ännu inte bestämt när feature flaggen ska tas bort ur systemet.
Gör så här

Be AI förklara förändringen för olika mottagare:

en ny utvecklare i teamet
en produktansvarig utan teknisk bakgrund
en supportmedarbetare som ska svara på användarnas frågor

Skapa en prompt för varje mottagare. Du får själv bestämma ton, detaljnivå och format.

Undersök och jämför
Vilken information lyfter AI fram för respektive mottagare?
Förändras språket och detaljnivån?
Försvinner någon viktig information?
Vilken kontext behövde AI för att anpassa svaret?
När blev rollbeskrivningen hjälpsam respektive onödig?
Uppgift 3: Hjälp oss planera
Situationen

Fem studenter har tio dagar på sig att skapa en klickbar prototyp.

Förutsättningarna är:

Gruppen kan arbeta ungefär sex timmar per person och vecka.
Studenternas erfarenheter skiljer sig åt.
Kraven är fortfarande otydliga.
Gruppen ska få återkoppling från minst en person utanför teamet.
Resultatet ska demonstreras på tio minuter.
Gruppen har ännu inte fördelat ansvar.
Det finns flera idéer, men ingen gemensam avgränsning.
Gör så här

Du ska bara undersöka hur AI hjälper gruppen att planera, inte bygga prototypen. Använd AI för att få hjälp med situationen. Prova olika roller och instruktioner, exempelvis:

en projektledare som skapar en genomförbar plan
en kritisk granskare som letar efter risker och orealistiska antaganden
en facilitator som börjar med att ställa frågor till gruppen

Du behöver inte använda just dessa roller. Välj de angreppssätt du tror passar problemet.

Undersök och jämför
Började AI planera innan problemet var tillräckligt tydligt?
Vilka antaganden gjorde den?
Hjälpte den gruppen att avgränsa arbetet?
Gav de olika rollerna faktiskt olika resultat?
Vilket angreppssätt var mest användbart i situationen?
Dela och jämför med en klasskamrat

Efter torsdagens lektion väljer du två prompts med svar som visar en intressant skillnad. Även ett felaktigt eller oväntat resultat kan vara ett bra exempel.

Dela exemplet i kursens gemensamma Slack-kanal. Visa relevanta utdrag och beskriv kort:

vilken uppgift du provade
vad du ändrade i instruktionen
hur svaret förändrades
vad du tyckte blev bättre eller fortfarande är osäkert

Välj sedan en klasskamrats inlägg, gärna ett som ännu inte fått återkoppling, och skriv dina kommentarer i tråden under inlägget. Beskriv en skillnad du lägger märke till och föreslå något konkret att prova härnäst. Ni behöver inte ha valt samma uppgift.

Ni arbetar asynkront och behöver inte vara tillgängliga samtidigt. Ett samtal är ett frivilligt alternativ om ni själva hittar en tid som passar.

Förbättra och reflektera

Förbättra ett tidigare försök med hjälp av det du lärt dig under veckan. Läs återkopplingen på ditt eget exempel när den kommer och ta ställning till om du vill prova något mer.

Avsluta med korta anteckningar för dig själv:

Vilken promptstrategi fungerade bäst för vilket slags problem?
När gav mer kontext ett bättre resultat och när tillförde den mest mer text?
Vad lärde du dig av en klasskamrats försök?
Vad vill du prova annorlunda nästa gång?
Samla ditt resultat

Spara dina utvalda prompts, relevanta svar och korta reflektioner från alla tre uppgifterna. Anteckna också vad du förändrade i ditt förbättrade försök och vad det ledde till.

Underlaget är till för ditt eget lärande. Delningen via Slack ger möjlighet till återkoppling och är ingen formell inlämning.`,tr:`Haftanın alıştırması: Promptlaboratorium (Prompt laboratuvarı)

Kurs materyali

📌 Ekler
Ek Disco'da (MARKDOWN): underlag-utf8-bom.md (15 KB)

Haftanın alıştırması: Promptlaboratorium

Hafta 1 · Toplam yaklaşık üç saat · İstediğin AI aracı

Yardım isteme biçimini değiştirdiğinde AI yanıtına ne olur?

Bu hafta üç durumda farklı yönergeler denersin: toplantı notu yazmak, aynı bilgiyi farklı alıcılara anlatmak ve bir grubun planlamasına yardım etmek. Sonuçları karşılaştırır ve görev, hedef kitle, bağlam, sınırlar ve biçimin rolünü incelersin.

Alıştırma sınav görevinden bağımsızdır. Kod yazman, prototip kurman veya resmi bir teslim yapman gerekmez.

Haftanın düzeni

Salı dersinden sonra: İstediğin görevle başla. Üçünden en az birini dene ve karşılaştırabileceğin, yanıtlı iki prompt sakla.

Perşembe öncesi: Denemeler arasında neyin değiştiğini düşün. Promptdesign ve kontextstyrning dersine bir soru veya keşif getirmen iyi olur.

Perşembe dersinden sonra: Yetiştiremediğin görevleri yap, kursun ortak Slack kanalında bir örnek paylaş ve bir sınıf arkadaşının denemesine geri bildirim ver. Sonra önceki denemelerinden birini iyileştir ve sonuç üzerine düşün.

Bireysel olarak, kendi zamanında çalışır ve üç görevi de hafta içinde tamamlarsın. Toplam yaklaşık üç saat planla; bunun yaklaşık 20 dakikası bir örnek paylaşmak, okumak ve geri bildirim vermek içindir.

Bunları çalışırsın
AI-native geliştirmenin temellerini anlatmak.
Prompting ve kontextstyrning ilkelerini tarif etmek.
Kodlamayı ve geliştirme işini kolaylaştırmak için AI araçlarını kullanmak.
İşine yarar AI sonuçları için prompt ve şartname yazmak.
Geliştirme işinde kaliteyi ve verimi artırmak için AI’yı bağımsız kullanmak.

Burada asıl olarak prompting ve bağlam yönetimini çalışırsın. Şartnamelere kursun ilerisinde devam ederiz.

Görevlerle nasıl çalışırsın

Her görev için:

Kısa ve kendiliğinden bir yönergeyle başla.
Görevi netleştir veya bir rol tarifi dene.
İlgili hedef kitle, bağlam, sınırlar veya istenen biçimi ekle.
Yanıtları karşılaştır ve en işe yarar sonucu veren promptu seç.

Yanıtı neyin etkilediğini görmek için her seferinde bir şeyi değiştirmen iyi olur. Daha uzun bir prompt kendiliğinden daha iyi değildir.

Yanıtları AI üretir, ama onları dayanağa (underlag) göre kontrol etmek, varsayımları fark etmek ve neyin işe yarar olduğuna karar vermek senin sorumluluğundur. Karşılaştırmanın tamamını AI’ya bırakma.

Yalnızca alıştırmanın dayanağını kullan. AI aracına gerçek kişisel veri, gizli bilgi veya özel konuşma koyma.

Görev 1: Toplantıda ne oldu?
Durum

Bir proje grubu planlama toplantısı yaptı. Katılmayan bir meslektaşın, grubun neye vardığını anlaması gerekir.

Dayanak

underlag.md dosyasını kullan. Diyalog kurgusaldır; içinde kararlar, öneriler, belirsizlikler ve henüz karara bağlanmamış şeyler vardır.

Dayanağı işe yarar toplantı notlarına çevirmek için farklı promptlar dene.

Örneğin şunları değiştirmeyi dene:

AI’nın rolü
notların kime yazıldığı
hangi başlıkların kullanılacağı
kararların ve belirsizliklerin nasıl ele alınacağı
sorumluluk ve son tarihlerin nasıl gösterileceği
İncele ve karşılaştır
AI, karar, öneri ve açık soruları ayırıyor mu?
Sorumlu kişileri ve son tarihleri buluyor mu?
Dayanakta olmayan bilgi ekliyor mu?
Hangi prompt en işe yarar notları verdi?
Görev 2: Aynı bilgi, farklı alıcılar
Durum

Bir ekip yeni bir işlevi feature flag ile yayınlayacak. Bu, uygulamanın yeni bir sürümünü yayınlamadan bir işlevi açıp kapatmaya yarayan bir kontroldür.

Dayanak alınacak bilgiler
İşlev önce kullanıcıların yüzde onuna açılır.
Ekip iki hafta boyunca hata bildirimlerini ve kullanımı izler.
İşlev, yeni bir sürüm yayınlamadan kapatılabilir.
Kapatma, o ana kadar değişmiş veriyi geri almaz.
Deneme iyi giderse işlev herkes için açılır.
Feature flag’in sistemden ne zaman çıkarılacağı henüz kararlaştırılmamıştır.
Yapılacaklar

AI’dan değişikliği şu alıcılara anlatmasını iste:

ekibe yeni katılan bir geliştirici
teknik geçmişi olmayan bir ürün sorumlusu
kullanıcı sorularına cevap verecek bir destek çalışanı

Her alıcı için bir prompt yaz. Tonu, ayrıntı düzeyini ve biçimi sen seçersin.

İncele ve karşılaştır
AI her alıcı için hangi bilgiyi öne çıkarıyor?
Dil ve ayrıntı düzeyi değişiyor mu?
Önemli bir bilgi kayboluyor mu?
Yanıtı uyarlamak için AI’nın hangi bağlama ihtiyacı vardı?
Rol tarifi ne zaman yardımcı, ne zaman gereksiz oldu?
Görev 3: Planlamamıza yardım et
Durum

Beş öğrencinin tıklanabilir bir prototip kurmak için on günü vardır.

Koşullar:

Grup kişi başına haftada yaklaşık altı saat çalışabilir.
Öğrencilerin deneyimleri birbirinden farklıdır.
Gereksinimler hâlâ belirsizdir.
Grup, ekip dışından en az bir kişiden geri bildirim almalıdır.
Sonuç on dakikada gösterilmelidir.
Grup henüz sorumlulukları paylaşmamıştır.
Birkaç fikir vardır ama ortak bir sınır yoktur.
Yapılacaklar

Prototipi kurmayacaksın; yalnızca AI’nın grubun planlamasına nasıl yardım ettiğini inceleyeceksin. Durum için AI’dan yardım iste. Farklı roller ve yönergeler dene, örneğin:

uygulanabilir bir plan yazan bir proje yöneticisi
risk ve gerçekçi olmayan varsayımları arayan eleştirel bir inceleyici
gruba önce soru sorarak başlayan bir kolaylaştırıcı (facilitator)

Tam olarak bu roller gerekmez. Probleme uyduğunu düşündüğün yaklaşımları seç.

İncele ve karşılaştır
AI, problem yeterince netleşmeden planlamaya başladı mı?
Hangi varsayımları yaptı?
Grubun işi sınırlamasına yardım etti mi?
Farklı roller gerçekten farklı sonuç verdi mi?
Bu durumda en işe yarar yaklaşım hangisiydi?
Bir sınıf arkadaşıyla paylaş ve karşılaştır

Perşembe dersinden sonra, ilginç bir fark gösteren yanıtlı iki prompt seç. Yanlış veya beklenmedik bir sonuç da iyi bir örnek olabilir.

Örneği kursun ortak Slack kanalında paylaş. İlgili parçaları göster ve kısaca anlat:

hangi görevi denedin
yönergede neyi değiştirdin
yanıt nasıl değişti
neyin daha iyi olduğunu veya hâlâ neyin belirsiz kaldığını düşündün

Sonra bir sınıf arkadaşının, mümkünse henüz geri bildirim almamış bir iletisini seç ve yorumlarını iletinin altındaki konuşmaya yaz. Fark ettiğin bir farkı anlat ve bundan sonra denenecek somut bir şey öner. Aynı görevi seçmiş olmanız gerekmez.

Eşzamansız (asynkront) çalışırsınız; aynı anda çevrimiçi olmanız gerekmez. Kendiniz uygun bir zaman bulursanız konuşma isteğe bağlı bir alternatiftir.

İyileştir ve düşün

Hafta boyunca öğrendiğinle önceki bir denemeyi iyileştir. Kendi örneğine gelen geri bildirimi oku ve başka bir şey denemek isteyip istemediğine karar ver.

Kendine kısa notlarla bitir:

Hangi prompt stratejisi hangi tür problemde en iyi çalıştı?
Daha fazla bağlam ne zaman daha iyi sonuç verdi, ne zaman çoğunlukla daha çok metin ekledi?
Bir sınıf arkadaşının denemesinden ne öğrendin?
Bir dahaki sefere neyi farklı denemek istiyorsun?
Sonucunu topla

Üç görevden seçtiğin promptları, ilgili yanıtları ve kısa düşüncelerini sakla. İyileştirdiğin denemede neyi değiştirdiğini ve bunun neye yol açtığını da not et.

Dayanak senin öğrenmen içindir. Slack’teki paylaşım geri bildirim imkânı verir ve resmi bir teslim değildir.`,url:`https://technigo.disco.co/p/fall-2026-ai-native-development/curriculum/overview?u=f3834c4e-c108-4cf3-a549-dca67c331054&drawerTab=module`},{tip:`metin`,baslik:`Disco · Repetition och fördjupning / Tekrar ve derinleşme`,sv:`Repetition och fördjupning

Kursmaterial

Deep dives på AI promptning

Hur funkar LLM:er?
[gömülü YouTube: https://www.youtube.com/embed/LPZh9BOjkQs]

6 tekniker för effektiv promptning från Anthropic

https://www-cdn.anthropic.com/084af19750155255a32ff2f267b4297924f5b666.pdf

Prompt engineering

https://docs.github.com/en/copilot/concepts/prompting/prompt-engineering

https://www.youtube.com/watch?v=ysPbXH0LpIE`,tr:`Tekrar ve derinleşme

Kurs materyali

AI promptlama üzerine deep dive’lar

LLM’ler nasıl çalışır?
[gömülü YouTube: https://www.youtube.com/embed/LPZh9BOjkQs]

Anthropic’ten etkili promptlama için 6 teknik

https://www-cdn.anthropic.com/084af19750155255a32ff2f267b4297924f5b666.pdf

Prompt engineering

https://docs.github.com/en/copilot/concepts/prompting/prompt-engineering

https://www.youtube.com/watch?v=ysPbXH0LpIE`,url:`https://technigo.disco.co/p/fall-2026-ai-native-development/curriculum/overview?u=c00a4563-1dd8-44f9-8920-fc627322b07f&drawerTab=module`},{tip:`video`,baslik:`Hur funkar LLM:er? / LLM’ler nasıl çalışır?`,sv:`YouTube (gömülü ders sayfasında).`,tr:`YouTube (ders sayfasında gömülü).`,url:`https://www.youtube.com/embed/LPZh9BOjkQs`},{tip:`video`,baslik:`Prompt engineering (YouTube)`,sv:`YouTube-länk från repetitionsidan.`,tr:`Tekrar sayfasındaki YouTube bağlantısı.`,url:`https://www.youtube.com/watch?v=ysPbXH0LpIE`},{tip:`link`,baslik:`Anthropic: 6 tekniker för effektiv promptning (PDF bağlantısı)`,sv:`Offentlig PDF-länk från sidan (inte en Disco-bilaga).`,tr:`Sayfadaki herkese açık PDF bağlantısı (Disco eki değil).`,url:`https://www-cdn.anthropic.com/084af19750155255a32ff2f267b4297924f5b666.pdf`},{tip:`link`,baslik:`GitHub Docs: Prompt engineering`,sv:`docs.github.com`,tr:`docs.github.com`,url:`https://docs.github.com/en/copilot/concepts/prompting/prompt-engineering`}],kaynaklar:[{tur:`disco`,yol:`/workspace/disco/ai-m01-vecka-1-introduktion-och-laromal.md`,tarih:`2026-12-07`,url:`https://technigo.disco.co/p/fall-2026-ai-native-development/curriculum/overview?u=73ca7def-92c9-4100-80a4-cef9a36affae&drawerTab=module`},{tur:`disco`,yol:`/workspace/disco/ai-m01-intro-till-ai-native-utveckling.md`,tarih:`2026-12-07`,url:`https://technigo.disco.co/p/fall-2026-ai-native-development/curriculum/overview?u=7448e8df-95f6-4992-ae47-4dcf3666bee6&drawerTab=module`},{tur:`disco`,yol:`/workspace/disco/ai-m01-promptdesign-och-kontextstyrning.md`,tarih:`2026-12-07`,url:`https://technigo.disco.co/p/fall-2026-ai-native-development/curriculum/overview?u=f5ae5d4d-2678-4b96-ac4b-6597d4d41d13&drawerTab=module`},{tur:`disco`,yol:`/workspace/disco/ai-m01-veckans-ovning-promptlaboratorium.md`,tarih:`2026-12-07`,url:`https://technigo.disco.co/p/fall-2026-ai-native-development/curriculum/overview?u=f3834c4e-c108-4cf3-a549-dca67c331054&drawerTab=module`},{tur:`disco`,yol:`/workspace/disco/ai-m01-repetition-och-fordjupning.md`,tarih:`2026-12-07`,url:`https://technigo.disco.co/p/fall-2026-ai-native-development/curriculum/overview?u=c00a4563-1dd8-44f9-8920-fc627322b07f&drawerTab=module`}],videos:[{title:`Why AI Fails`,src:`https://cdn.disco.co/media/Opening_Cut_b4b06c95-9963-4c38-ba60-6679d9bbf770.mp4`,kind:`mp4`},{title:`Weak Prompt vs. Strong Prompt`,src:`https://cdn.disco.co/media/VIDEO_2_WEAK_VS_STRONG_PROMPT_FINAL_2_8fc2fb9d-3f34-4818-b439-989cb16c086b.mp4`,kind:`mp4`}],eksik:!1,dropStub:!0}},Se=[`Modül / Module (haritadan)`,`İçerik maddeleri / Innehåll (curriculum-map)`];function Ce(e){let t=xe[e.id];if(!t)return e;let n=t.dropStub?(e.icerik??[]).filter(e=>!Se.includes(e.baslik??``)):e.icerik??[];return{...e,icerik:[...t.icerik,...n],kaynaklar:[...e.kaynaklar??[],...t.kaynaklar],videos:t.videos?[...t.videos,...e.videos??[]]:e.videos,gorevler:t.gorevDurum?(e.gorevler??[]).map(e=>/Mina/i.test(e.ad)?{...e,tarih:`2026-12-13`,durum:t.gorevDurum}:e):e.gorevler,eksik:t.eksik??!1,eksikNot:t.eksik?t.eksikNot:void 0}}var we=`2026-12-07`;function U(e,t,n){return{tur:`disco`,yol:e,url:t,tarih:we,not:n}}var Te=`Betyg ges i graderna Icke Godkänd (IG), Godkänd (G) eller Väl Godkänd (VG) i delkurs 1 och delkurs 2.

Delkurs 2 (Säker kodning, examination A–E): IG — studenten uppfyller inte kurskraven och mål för kunskaper, färdigheter eller kompetenser. G — studenten uppfyller kursens mål och krav, och kan identifiera, påvisa, åtgärda och verifiera säkerhetsbrister i kod. VG — studenten uppfyller kursens mål med fördjupad analys, robusta lösningar och precisa tekniska resonemang om vad lösningen garanterar.

Delkurs 1 (gruppuppgift, inlämnad 13 oktober 2026): G — identifiera relevanta risker och regelverk, beskriv lämplig incidenthantering, föreslå rimliga säkerhetsåtgärder, koppla resonemanget till säkerhetskultur och utvecklarens ansvar. VG kräver dessutom att åtgärder prioriteras utifrån verksamhetens förutsättningar, att de investeringar som ger störst riskreducering motiveras, att säkerhetskulturens bidrag till incidenten resoneras och att regulatoriska krav kopplas till konkreta tekniska och organisatoriska förändringar.

Delkurs 3: sidan har ingen rubrik “Betyg och bedömning” på Disco.`,Ee=`Notlar Delkurs 1 ve Delkurs 2’de Icke Godkänd (IG, geçmez), Godkänd (G, geçer) veya Väl Godkänd (VG, pekiyi) olarak verilir.

Delkurs 2 — Säker kodning (güvenli kodlama, şu anki A–E kod sınavın):
• IG: Kursun gereklerini ve bilgi, beceri veya yetkinlik hedeflerini karşılamazsın.
• G: Kursun hedeflerini ve gereklerini karşılar ve koddaki güvenlik açıklarını identifiera, påvisa, åtgärda och verifiera (bul, göster, düzelt, doğrula) edebilirsin.
• VG: Kursun hedeflerini karşılar; ayrıca fördjupad analys (daha derin analiz), robusta lösningar (sağlam çözümler) ve çözümün neyi garanti ettiğine dair precisa tekniska resonemang (net teknik gerekçe) beklentisi vardır.
Kaynak: Kursplan, Delkurs 2.

Delkurs 1 — grup ödevi (13 Ekim 2026’da teslim edilmiş):
• G için çalışma: ilgili riskleri tanır, ilgili kural setlerini tanır, uygun incidenthantering (olay yönetimi) anlatır, makul güvenlik önlemleri önerir, düşünceyi güvenlik kültürüne ve geliştiricinin sorumluluğuna bağlar.
• VG için ayrıca: önlemleri örgütün koşullarına göre önceliklendirir, hangi güvenlik yatırımlarının riski en çok azalttığını gerekçelendirir, örgütün güvenlik kültürünün olaya nasıl katkı verdiğini tartışır, düzenleyici gerekleri somut teknik ve örgütsel değişikliklere bağlar.
Kaynak: Examination delkurs 1.

Delkurs 3 — Säkra utvecklingsprocesser (güvenli geliştirme süreçleri): Disco sayfasında “Betyg och bedömning” (Not ve değerlendirme) bölümü yok. Uydurmadım.`,De=[{tip:`metin`,baslik:`Bu sınavda neye göre not alırsın / Hur sätts betyget`,sv:Te,tr:Ee},{tip:`metin`,baslik:`Delkurs 1: Grundläggande cybersäkerhet och säkerhetskultur / Temel siber güvenlik ve güvenlik kültürü`,sv:`Delkurs 1: Grundläggande cybersäkerhet och säkerhetskultur

Denna kurs lägger fundamentet för hela utbildningen genom att koppla samman den tekniska hotbilden med den mänskliga faktorn och juridiska krav. Vi går igenom varför cybersäkerhet är avgörande i dagens samhälle och hur ett proaktivt säkerhetstänkande genomsyrar hela organisationen.

Syftet är att ge utvecklare en djup förståelse för det säkerhetspolitiska läget och de regelverk som styr branschen, samt att skapa en stark säkerhetskultur där cyberhygien blir en naturlig del av vardagen.

Övergripande innehåll;

Hotbild och anatomi: Hur cyberattacker går till, vilka aktörerna är och analys av verkliga svenska incidenter.
Lagar och ansvar: Genomgång av NIS2, GDPR och DORA samt hur det juridiska ansvaret delas.
Cyberhygien: Praktiska metoder för MFA, lösenordshantering och skydd mot nätfiske.
Incident- och krishantering: Grunderna i hur man svarar på och hanterar en säkerhetsincident.

Betyg och bedömning

Betyg ges i graderna Icke Godkänd (IG), Godkänd (G) eller Väl Godkänd (VG).

Icke Godkänd (IG): Studenten uppfyller inte kurskraven och mål för kunskaper, färdigheter eller kompetenser.
Godkänd (G): Studenten uppfyller kursens mål och krav.
Väl Godkänd (VG): Studenten uppfyller kursens mål med fördjupad analys, självständighet och kvalitet i genomförande och presentation.`,tr:`Delkurs 1: Grundläggande cybersäkerhet och säkerhetskultur (Temel siber güvenlik ve güvenlik kültürü)

Bu kurs, teknik tehdit resmini (hotbild) insan etkeni ve hukuki gereklerle birleştirerek tüm eğitimin temelini atar. Siber güvenliğin bugünün toplumunda neden vazgeçilmez olduğunu ve proaktif bir güvenlik düşüncesinin tüm örgütü nasıl sardığını işleriz.

Amaç, geliştiricilere güvenlik politikası tablosunu ve sektörü yöneten kural setlerini derinlemesine anlatmak ve cyberhygien (siber hijyen) günlük işin doğal parçası olsun diye güçlü bir güvenlik kültürü oluşturmaktır.

Genel içerik:

Hotbild och anatomi (tehdit resmi ve anatomi): Siber saldırılar nasıl yürür, aktörler kimdir ve gerçek İsveç olaylarının incelemesi.
Lagar och ansvar (yasalar ve sorumluluk): NIS2, GDPR ve DORA’nın gözden geçirilmesi ve hukuki sorumluluğun nasıl paylaşıldığı.
Cyberhygien (siber hijyen): MFA, parola yönetimi ve nätfiske (oltalama) koruması için pratik yöntemler.
Incident- och krishantering (olay ve kriz yönetimi): Bir güvenlik olayına nasıl cevap verileceğinin ve nasıl yönetileceğinin temelleri.

Betyg och bedömning (Not ve değerlendirme)

Notlar Icke Godkänd (IG, geçmez), Godkänd (G, geçer) veya Väl Godkänd (VG, pekiyi) derecelerinde verilir.

Icke Godkänd (IG): Öğrenci kurs gereklerini ve bilgi, beceri veya yetkinlik hedeflerini karşılamaz.
Godkänd (G): Öğrenci kursun hedeflerini ve gereklerini karşılar.
Väl Godkänd (VG): Öğrenci kursun hedeflerini, daha derin bir analiz, bağımsızlık ve uygulama ile sunumda kalite ile karşılar.`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/collection/Q29sbGVjdGlvbjozODQ5MQ==?u=b890c2e0-ddc8-4312-bf14-f52819239fa8`},{tip:`metin`,baslik:`Delkurs 2: Säker kodning / Güvenli kodlama`,sv:`Delkurs 2: Säker kodning

Här skiftar vi fokus till det praktiska hantverket. Delkursen djupdyker i hur man skriver kod som är motståndskraftig mot angrepp genom att implementera säkerhetsprinciper direkt i utvecklingsfasen.

Syftet är att ge utvecklare verktygen och tankesättet som krävs för att bygga säkra digitala lösningar, minimera sårbarheter i källkoden och proaktivt skydda användardata.

Övergripande innehåll;

OWASP Top 10: Identifiering och motverkan av de tio mest kritiska sårbarheterna för webbapplikationer.
Säkerhetsprinciper: Tillämpning av Access Control, säkra digitala identiteter och kryptografi.
Input-validering: Hantering av undantag och säkerställande av att all data behandlas säkert.
Secure-by-default: Konfigurering av system och komponenter så att de är säkra från start.

Betyg och bedömning

Betyg ges i graderna Icke Godkänd (IG), Godkänd (G) eller Väl Godkänd (VG).

Icke Godkänd (IG): Studenten uppfyller inte kurskraven och mål för kunskaper, färdigheter eller kompetenser.
Godkänd (G): Studenten uppfyller kursens mål och krav, och kan identifiera, påvisa, åtgärda och verifiera säkerhetsbrister i kod.
Väl Godkänd (VG): Studenten uppfyller kursens mål med fördjupad analys, robusta lösningar och precisa tekniska resonemang om vad lösningen garanterar.`,tr:`Delkurs 2: Säker kodning (Güvenli kodlama)

Burada odak pratik işe kayar. Alt kurs, güvenlik ilkelerini doğrudan geliştirme evresinde uygulayarak saldırıya dayanıklı kodun nasıl yazılacağına iner.

Amaç, geliştiricilere güvenli dijital çözümler kurmak, kaynak koddaki açıkları azaltmak ve kullanıcı verisini proaktif korumak için gereken araçları ve bakış açısını vermektir.

Genel içerik:

OWASP Top 10: Web uygulamaları için en kritik on açığın tanınması ve önlenmesi.
Säkerhetsprinciper (güvenlik ilkeleri): Access Control (erişim kontrolü), güvenli dijital kimlikler ve kriptografinin uygulanması.
Input-validering (girdi doğrulama): İstisnaların (undantag) yönetimi ve tüm verinin güvenle işlenmesinin sağlanması.
Secure-by-default (varsayılan olarak güvenli): Sistemlerin ve bileşenlerin baştan güvenli olacak şekilde yapılandırılması.

Betyg och bedömning (Not ve değerlendirme)

Notlar Icke Godkänd (IG, geçmez), Godkänd (G, geçer) veya Väl Godkänd (VG, pekiyi) derecelerinde verilir.

Icke Godkänd (IG): Öğrenci kurs gereklerini ve bilgi, beceri veya yetkinlik hedeflerini karşılamaz.
Godkänd (G): Öğrenci kursun hedeflerini ve gereklerini karşılar ve koddaki güvenlik açıklarını identifiera, påvisa, åtgärda och verifiera (bul, göster, düzelt, doğrula) edebilir.
Väl Godkänd (VG): Öğrenci kursun hedeflerini, fördjupad analys (daha derin analiz), robusta lösningar (sağlam çözümler) ve çözümün neyi garanti ettiğine dair precisa tekniska resonemang (net teknik gerekçe) ile karşılar.`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/collection/Q29sbGVjdGlvbjozODQ5MQ==?u=409419f6-334b-4c1c-949f-1913f0a54886`},{tip:`metin`,baslik:`Delkurs 3: Säkra utvecklingsprocesser / Güvenli geliştirme süreçleri`,sv:`Delkurs 3: Säkra utvecklingsprocesser

Säkerhet är inte en engångsinsats utan en process. Denna delkurs fokuserar på hur säkerhet integreras i det dagliga arbetsflödet, från planering och design till testning och kodgranskning.

Målet är att automatisera och systematisera säkerhetsarbetet inom ramen för agila processer, så att säkerhet blir en möjliggörare för snabb och trygg leverans istället för ett hinder.

Övergripande innehåll;

Hotmodellering: Metoder för att identifiera risker redan vid designbordet, innan en enda rad kod är skriven.
Säker kodgranskning: Rutiner för branch protection och hur man genomför granskningar med fokus på säkerhet.
AI i utvecklingen: Hantering av risker vid användning av AI-stöd i kodning.

(Disco-sidan har ingen rubrik “Betyg och bedömning” för denna delkurs.)`,tr:`Delkurs 3: Säkra utvecklingsprocesser (Güvenli geliştirme süreçleri)

Güvenlik tek seferlik bir iş değil, bir süreçtir. Bu alt kurs, güvenliğin günlük iş akışına — planlama ve tasarımdan test ve kod incelemesine — nasıl katıldığına odaklanır.

Amaç, güvenlik çalışmasını çevik (agila) süreçler içinde otomatikleştirmek ve sistemleştirmektir; böylece güvenlik hızlı ve güvenli teslimin önünde bir engel değil, onu mümkün kılan bir şey olur.

Genel içerik:

Hotmodellering (tehdit modelleme): Daha tek satır kod yazılmadan, tasarım masasında riskleri tanıma yöntemleri.
Säker kodgranskning (güvenli kod incelemesi): Branch protection (dal koruması) rutinleri ve güvenliğe odaklanan incelemelerin nasıl yapılacağı.
AI i utvecklingen (geliştirmede yapay zeka): Kodlamada AI desteği kullanılırken risklerin yönetimi.

(Disco sayfasında bu delkurs için “Betyg och bedömning” / Not ve değerlendirme bölümü yok. Uydurmadım.)`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/collection/Q29sbGVjdGlvbjozODQ5MQ==?u=2912895a-1190-4889-acb1-caf7c6cf6636`}],Oe=[{tip:`metin`,baslik:`Examination delkurs 1 / Delkurs 1 sınavı`,sv:`Examination delkurs 1

Examination

📌 Attachments
PDF Disco'da: Gruppindelning-ht26.pdf (90 KB)

Gruppuppgift

✅ 1. Examinationsuppgift
Uppgift

Välj ett offentligt cybersäkerhetsrelaterat scenario, exempelvis:

ransomwareattack - Kalix kommun
dataläckage - Avanza
nätfiskerelaterad incident - Facebook, Google (Quanta)
eller annat spännande case - ni väljer
Gruppen ska analysera:

1. Incidenten

Vad har hänt?
Vilka hot eller sårbarheter ligger bakom?

2. Riskerna

Vilka konsekvenser får incidenten?
Vilka risker uppstår för verksamheten?

3. Regelverk

Vilka regelverk påverkas?
GDPR?
NIS2?
CRA?

4. Incidenthantering

Hur bör organisationen agera?
Vad behöver ske de första 24 timmarna?
Finns rapporteringskrav?

5. Förebyggande åtgärder

Tekniska åtgärder
Organisatoriska åtgärder
Förändringar i säkerhetskultur

Inlämning? Inlämningen sker på Disco under modulen "vecka 4". och "inlämning gruppuppgift"
Deadline: Onsdag 14/10 12.00
Redovisas: Torsdag 15/10 13.00-15.00.
Presentation: 10 min presentationstid/grupp. Alla gruppmedlemmar presenterar någon del av arbetet.

✅ 2. Betyg

För godkänt G ska arbetet:

Identifiera relevanta risker
Identifiera relevanta regelverk
Beskriv lämplig incidenthantering
Föreslå rimliga säkerhetsåtgärder
Koppla resonemanget till säkerhetskultur och utvecklarens ansvar

För väl godkänt VG ska arbetet även:

Prioritera åtgärder utifrån verksamhetens förutsättningar
Motivera vilka säkerhetsinvesteringar som ger störst riskreducering
Resonera kring hur organisationens säkerhetskultur bidrog till incidenten
Koppla regulatoriska krav till konkreta tekniska och organisatoriska förändringar

✅ 3. Lärandemål som examineras

Kunskaper

Centrala regelverk och standarder (GDPR, NIS2, CRA, ISO 27001)
Incidenthantering och rapporteringskrav
Säkerhetskultur och utvecklarens ansvar
Riskhantering i digitala lösningar och hur hotbild påverkar säkerhetskrav (fördjupas i kommande delkurs Säker kodning)

Färdigheter

Bidra i och leda tekniskt inriktade incidentövningar
Omsätta regulatoriska krav i konkreta tekniska åtgärder (fördjupas i kommande delkurs Säker kodning)

Kompetenser

Identifiera och omsätta säkerhetskrav
Reflektera över och bidra till en säker utvecklingskultur
Analysera hur sårbarheter upptäcks, hanteras och förebyggs (fördjupas i kommande delkurs Säker kodning)`,tr:`Examination delkurs 1 (Delkurs 1 sınavı)

Sınav

📌 Ekler
PDF Disco'da: Gruppindelning-ht26.pdf (90 KB)

Gruppuppgift (grup ödevi)

✅ 1. Examinationsuppgift (Sınav görevi)
Görev

Herkese açık, siber güvenlikle ilgili bir senaryo seçin, örneğin:

ransomwareattack (fidye yazılımı saldırısı) — Kalix kommun
dataläckage (veri sızıntısı) — Avanza
nätfiskerelaterad incident (oltalama olayı) — Facebook, Google (Quanta)
veya başka ilginç bir vaka — siz seçersiniz

Grup şunları analiz etmelidir:

1. Incidenten (Olay)

Ne oldu?
Arkasında hangi tehditler veya açıklar var?

2. Riskerna (Riskler)

Olayın sonuçları neler?
İşletme için hangi riskler doğar?

3. Regelverk (Kural setleri)

Hangi kural setleri etkilenir?
GDPR?
NIS2?
CRA?

4. Incidenthantering (Olay yönetimi)

Örgüt nasıl davranmalı?
İlk 24 saatte ne olmalı?
Raporlama yükümlülüğü var mı?

5. Förebyggande åtgärder (Önleyici tedbirler)

Teknik tedbirler
Örgütsel tedbirler
Güvenlik kültüründeki değişiklikler

Teslim? Teslim Disco’da, “vecka 4” (hafta 4) ve “inlämning gruppuppgift” (grup ödevi teslimi) modülünde yapılır.
Son tarih: Çarşamba 14/10 saat 12.00
Sunum: Perşembe 15/10 13.00–15.00.
Sunum süresi: grup başına 10 dakika. Tüm grup üyeleri işin bir kısmını sunar.

✅ 2. Betyg (Not)

Godkänd (G, geçer) için çalışma şunları yapmalıdır:

İlgili riskleri tanımak
İlgili kural setlerini tanımak
Uygun incidenthantering (olay yönetimi) anlatmak
Makul güvenlik tedbirleri önermek
Düşünceyi güvenlik kültürüne ve geliştiricinin sorumluluğuna bağlamak

Väl godkänt (VG, pekiyi) için çalışma ayrıca şunları yapmalıdır:

Tedbirleri örgütün koşullarına göre önceliklendirmek
Hangi güvenlik yatırımlarının riski en çok azalttığını gerekçelendirmek
Örgütün güvenlik kültürünün olaya nasıl katkı verdiğini tartışmak
Düzenleyici gerekleri somut teknik ve örgütsel değişikliklere bağlamak

✅ 3. Sınavda ölçülen öğrenme hedefleri

Kunskaper (Bilgiler)

Merkezi kural setleri ve standartlar (GDPR, NIS2, CRA, ISO 27001)
Olay yönetimi ve raporlama yükümlülüğü
Güvenlik kültürü ve geliştiricinin sorumluluğu
Dijital çözümlerde risk yönetimi ve tehdit resminin güvenlik gereklerini nasıl etkilediği (sonraki alt kurs Säker kodning’de derinleşir)

Färdigheter (Beceriler)

Teknik odaklı olay alıştırmalarına katkı vermek ve onları yönetmek
Düzenleyici gerekleri somut teknik tedbirlere çevirmek (sonraki alt kurs Säker kodning’de derinleşir)

Kompetenser (Yetkinlikler)

Güvenlik gereklerini tanımak ve uygulamak
Güvenli bir geliştirme kültürü üzerine düşünmek ve ona katkı vermek
Açıkların nasıl bulunduğunu, yönetildiğini ve önlendiğini analiz etmek (sonraki alt kurs Säker kodning’de derinleşir)`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/collection/Q29sbGVjdGlvbjozODQ5MQ==?u=98eb0370-f4a2-4412-a060-e757012b7a2a&drawerTab=module`}],ke=`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/collection/Q29sbGVjdGlvbjozODI1Mw==`,Ae=`https://technigo.disco.co/p/fall-2026-ai-native-development/collection/Q29sbGVjdGlvbjozNzg3OA==`,je=[{title:`Torsdag 3 december — Loggning och skyddsvärd information`,src:`https://cdn.disco.co/media/GMT20261203-120211_Recording_1920x938_9c7fad2d-614b-4db8-929b-245221d0a4b0.mp4`,week:`cyber-v11`},{title:`Tisdag 1 december`,note:`mp4 henüz alınmadı`,week:`cyber-v11`},{title:`Torsdag 26 november — Säkerhetstestning och robust implementation`,note:`mp4 henüz alınmadı`,week:`cyber-v10`},{title:`Tisdag 24 november — Vanliga säkerhetsbrister`,note:`mp4 henüz alınmadı`,week:`cyber-v10`},{title:`Torsdag 19 november — Försvar på djupet`,note:`mp4 henüz alınmadı`,week:`cyber-v9`},{title:`Tisdag 17 november — Säkra standardinställningar`,note:`mp4 henüz alınmadı`,week:`cyber-v9`},{title:`Torsdag 12 november — Hemligheter: Nycklar, konfiguration och vad som aldrig ska läcka`,note:`mp4 henüz alınmadı`,week:`cyber-v8`},{title:`Tisdag 10 november — Lösenord och kryptografiska byggblock`,note:`mp4 henüz alınmadı`,week:`cyber-v8`},{title:`Torsdag 5 november — Klientdata och mass assignment`,note:`mp4 henüz alınmadı`,week:`cyber-v7`},{title:`Tisdag 3 november — Autentisering och sessioner`,note:`mp4 henüz alınmadı`,week:`cyber-v7`},{title:`Torsdag 29 oktober — Input, output & XSS`,note:`mp4 henüz alınmadı`,week:`cyber-v6`},{title:`Tisdag 27 oktober — Injections`,note:`mp4 henüz alınmadı`,week:`cyber-v6`}],Me=`Tisdag 1 december; Torsdag 26 nov Q&A med Tomas Jönsson; Torsdag 26 nov Kvalitetsgranskning fortsättning; Tisdag 24 nov Kvalitetsgranskning; Torsdag 19 nov gästföreläsning med Almir; Torsdag 19 nov Prompt injection och säkerhet; Tisdag 17 nov Kursintro delkurs 2; Torsdag 12 nov demos; Tisdag 10 nov AI i teamets arbetsflöden; Torsdag 5 nov Developer's role in an AI world; Torsdag 5 nov panel; Tisdag 3 nov Längre arbetsflöden; Torsdag 29 okt Gästföreläsning Tomas Jönsson; Torsdag 29 okt Agentisk kodning fortsättning; Tisdag 27 okt Agentic Development; Torsdag 22 okt Validering Epidemic Sound; Tisdag 20 okt Testning, felsökning och dokumentation; Torsdag 15 okt Refaktorering med AI; Tisdag 13 okt Från specifikation till granskad kod; Torsdag 8 okt Gästföreläsning Thomas Borgström; Tisdag 6 okt Intro till spec-driven development; Torsdag 1 okt Bryta ned problem; Torsdag 1 okt Guest lecture Daniel Mnich; Tisdag 29 sep Problemformulering; Torsdag 24 sep Inspiration session Joyce Kuo; Torsdag 24 sep Promptning och kontext; Tisdag 22 sep Intro till AI Native Development.`,Ne=[{title:`Tisdag 1 december`,src:`https://cdn.disco.co/media/GMT20261201-090408_Recording_2366x1230_b12c81de-6ee3-40fb-aef3-0fe0854e3218.mp4`},{title:`Kayıt GMT 19 Kasım 2026 (hangi ders olduğu doğrulanmadı)`,src:`https://cdn.disco.co/media/GMT20261119-090248_Recording_1920x1080_130dd2f2-6694-4a3f-891b-72a1e4afb67b.mp4`,note:`Disco listesinde tıklanan kayıt; sayfa yavaş açıldığı için başlık doğrulanamadı. İndirilmedi.`},{title:`Kayıt GMT 3 Kasım 2026 (hangi ders olduğu doğrulanmadı)`,src:`https://cdn.disco.co/media/GMT20261103-090422_Recording_2560x1440_641b5759-9f88-4262-b1d4-05a62e2932f6.mp4`,note:`Muhtemel ders “Tisdag 3 november — Längre arbetsflöden” ama bu eşleme doğrulanmadı. İndirilmedi.`}],Pe=[{tip:`metin`,baslik:`Inspelningar / Ders kayıtları (kısmen alındı)`,sv:`Källor: Disco-samlingarna Inspelningar. Direktlänkar till .mp4 är offentliga cdn.disco.co-adresser. Inga filer har laddats ner. Äldre Cyber-lektioner bakom “Load More” (t.ex. Torsdag 22 okt Broken Access Control) är inte listade här, för de fångades inte.`,tr:`Kaynak: Disco’daki Inspelningar (ders kayıtları) koleksiyonları. Doğrudan .mp4 bağlantıları herkese açık cdn.disco.co adresleridir. Hiçbir dosya indirilmedi. Cyber’da “Load More” ardındaki daha eski dersler (ör. Torsdag 22 okt Broken Access Control) burada yok, çünkü alınamadı.`},{tip:`link`,baslik:`Cyber — Inspelningar koleksiyonu`,sv:`Disco-samling för Cyber-inspelningar.`,tr:`Cyber ders kayıtları koleksiyonu. mp4’ü olmayan başlıklar yalnızca isim olarak durur.`,url:ke},{tip:`metin`,baslik:`Cyber — kayıt başlıkları`,sv:je.map(e=>`- ${e.title}${e.src?` — ${e.src}`:` — mp4 inte fångad`}`).join(`
`),tr:je.map(e=>`- ${e.title}${e.src?` — kayıt (mp4, gömülü oynatıcı)`:` — mp4 henüz alınmadı`}`).join(`
`)},{tip:`link`,baslik:`AI Native — Inspelningar koleksiyonu`,sv:`Disco-samling för AI Native-inspelningar (27 lektioner).`,tr:`AI Native ders kayıtları koleksiyonu (27 ders).`,url:Ae},{tip:`metin`,baslik:`AI Native — 27 ders başlığı (koleksiyondan)`,sv:Me,tr:`Koleksiyondaki başlıklar (İsveççe aslı, çevirisi başlıklardır):\n${Me}`},{tip:`metin`,baslik:`AI Native — alınan mp4 bağlantıları`,sv:Ne.map(e=>`- ${e.title}\n  ${e.src}${e.note?`\n  (${e.note})`:``}`).join(`
`),tr:Ne.map(e=>`- ${e.title}\n  ${e.src}${e.note?`\n  (${e.note})`:``}`).join(`
`)},{tip:`metin`,baslik:`V2 ve V4 videoları / Videor i V2 och V4`,sv:`V2 (Vecka 2) och V4 (Vecka 4) innehåller INGA videoobjekt i kursplanen (V2: Introduktion, Kursmaterial, Övningar tillsammans; V4: Introduktion, Inlämning gruppuppgift). Videor finns bara i V1 och V3.`,tr:`V2 (Hafta 2) ve V4 (Hafta 4) müfredatta video öğesi içermez (V2: Introduktion, Kursmaterial, Övningar tillsammans; V4: Introduktion, Inlämning gruppuppgift). Videolar yalnızca V1 ve V3’tedir. Burada bir eksik yok.`}],Fe=[...je.filter(e=>e.src).map(e=>({title:e.title,src:e.src,kind:`mp4`})),...Ne.map(e=>({title:e.title,src:e.src,kind:`mp4`}))];function Ie(e,t,n,r,i,a,o,s){return{id:e,kurs:`cyber`,sira:t,baslik:n,baslikOrijinal:r,ozet:i,hedefler:[],adimlar:[],sonuc:[],sinavBagi:[],icerik:a,kaynaklar:o,donem:`Resmi belge`,eksik:!1,...s}}var Le=[Ie(`cyber-kursplan`,-2,`Kursplan ve not kriterleri`,`Kursplan och betygskriterier`,`Delkurs 1, 2 ve 3 kursplan metinleri. Delkurs 1 ve 2’de not ölçütleri var; Delkurs 3’te Disco’da Betyg bölümü yok.`,De,[U(`/workspace/disco/cyber-kursplan.md`),U(`/workspace/disco/cyber-kursplan-delkurs-1.md`,`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/collection/Q29sbGVjdGlvbjozODQ5MQ==?u=b890c2e0-ddc8-4312-bf14-f52819239fa8`),U(`/workspace/disco/cyber-kursplan-delkurs-2.md`,`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/collection/Q29sbGVjdGlvbjozODQ5MQ==?u=409419f6-334b-4c1c-949f-1913f0a54886`),U(`/workspace/disco/cyber-kursplan-delkurs-3.md`,`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/collection/Q29sbGVjdGlvbjozODQ5MQ==?u=2912895a-1190-4889-acb1-caf7c6cf6636`)],{modul:`Kursplan`,sinavBagi:[`A`,`B`,`C`,`D`,`E`]}),Ie(`cyber-examination-d1`,-1,`Examination delkurs 1 (grup ödevi)`,`Examination delkurs 1`,`Delkurs 1 grup sınavı. Teslim 13 Ekim 2026’da yapılmış. PDF eki Disco’da: Gruppindelning-ht26.pdf.`,Oe,[U(`/workspace/disco/cyber-examination-examination-delkurs-1.md`,`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/collection/Q29sbGVjdGlvbjozODQ5MQ==?u=98eb0370-f4a2-4412-a060-e757012b7a2a&drawerTab=module`)],{modul:`Examination`,gorevler:[{ad:`Examinationsuppgift / Grup ödevi (Delkurs 1)`,tarih:`2026-10-13`,teslim:`disco`,durum:`Teslim edildi, 13 Ekim 2026 (Disco: You completed this Assignment on October 13, 2026). Son tarih 14/10 12.00, sunum 15/10.`}]}),Ie(`cyber-inspelningar`,-1,`Ders kayıtları (Inspelningar)`,`Inspelningar`,`Cyber ve AI Native ders kayıtları. mp4’ü alınanlar burada oynatılır; diğerleri yalnızca başlık. Hiçbir dosya indirilmedi.`,Pe,[U(`/workspace/disco/recordings.md`,ke,`Kısmi liste; Load More ardı alınamadı.`)],{modul:`Inspelningar`,videos:Fe,kurs:`cyber`})],W=[{id:`cyber-valkommen`,kurs:`cyber`,sira:0,baslik:`Hoş geldin`,baslikOrijinal:`Välkommen`,ozet:`Disco’daki Välkommen (Hoş geldin) modülü. Tam metin henüz çekilmedi.`,hedefler:[],adimlar:[],sonuc:[],sinavBagi:[],notlar:[],kaynaklar:[{tur:`disco`,yol:`/workspace/disco/curriculum-map.md`,tarih:`2026-12-03`,not:`Yalnızca modül yapısı; tam metin bekleniyor.`}],modul:`Välkommen`,donem:`Kurs girişi`,icerik:[{tip:`metin`,baslik:`Modül / Module (haritadan)`,sv:`Modulen Välkommen på Disco. Fullständig text är inte hämtad ännu.`,tr:`Disco’daki Välkommen (Hoş geldin) modülü. Tam metin henüz çekilmedi.`}],gorevler:[],eksik:!0,eksikNot:`TODO: kaynak yok — Disco ders metni, videolar ve slaytlar henüz çekilmedi (cyber-valkommen).`},{id:`cyber-v1`,kurs:`cyber`,sira:1,baslik:`Disco V1 — Temel siber güvenlik ve güvenlik kültürü`,baslikOrijinal:`Vecka 1 — Grundläggande cybersäkerhet och säkerhetskultur`,ozet:`Delkurs 1’in parçası. Videolar müfredat haritasına göre (3 Ara 2026).`,hedefler:[],adimlar:[],sonuc:[],sinavBagi:[],notlar:[`Delkurs 1 grubu: V1–V4. Sunumlar 15 Eki 2026’da yapıldı (Slack, Matilda).`],kaynaklar:[{tur:`disco`,yol:`/workspace/disco/curriculum-map.md`,tarih:`2026-12-03`,not:`Yalnızca modül yapısı; tam metin bekleniyor.`}],modul:`Vecka 1 — Grundläggande cybersäkerhet och säkerhetskultur`,donem:`Delkurs 1`,icerik:[{tip:`metin`,baslik:`Modül / Module (haritadan)`,sv:`Del av Delkurs 1. Videor enligt curriculum-map (2026-12-03).`,tr:`Delkurs 1’in parçası. Videolar müfredat haritasına göre (3 Ara 2026).`},{tip:`metin`,baslik:`İçerik maddeleri / Innehåll (curriculum-map)`,sv:`- CIA triad
- Threats
- Attackers
- How attackers get in
- What we protect
- Regulations
- Responsibility
- Key regulations`,tr:`- CIA üçlüsü (gizlilik, bütünlük, erişilebilirlik)
- Tehditler
- Saldırganlar
- Saldırganlar nasıl içeri girer
- Neyi koruyoruz
- Düzenlemeler
- Sorumluluk
- Temel düzenlemeler`}],gorevler:[],eksik:!0,eksikNot:`TODO: kaynak yok — Disco ders metni, videolar ve slaytlar henüz çekilmedi (cyber-v1).`},{id:`cyber-v2`,kurs:`cyber`,sira:2,baslik:`Disco V2 — Temel siber güvenlik ve güvenlik kültürü`,baslikOrijinal:`Vecka 2 — Grundläggande cybersäkerhet och säkerhetskultur`,ozet:`Hafta 2, V1–4 Temel siber güvenlik ve güvenlik kültürü grubuna dahildir. V2 için ayrı video veya ders başlıkları 3 Aralık 2026 müfredat haritasında yoktu.`,hedefler:[],adimlar:[],sonuc:[],sinavBagi:[],notlar:[`TODO: kaynak yok — V2 madde listesi Disco’dan henüz ayrıntılanmadı.`],kaynaklar:[{tur:`disco`,yol:`/workspace/disco/curriculum-map.md`,tarih:`2026-12-03`,not:`Yalnızca modül yapısı; tam metin bekleniyor.`}],modul:`Vecka 2 — Grundläggande cybersäkerhet och säkerhetskultur`,donem:`Delkurs 1`,icerik:[{tip:`metin`,baslik:`Modül / Module (haritadan)`,sv:`Vecka 2 ingår i V1–4 Grundläggande cybersäkerhet och säkerhetskultur. Enskilda video- eller lektionstitlar för V2 fanns inte i curriculum-map den 3 december 2026.`,tr:`Hafta 2, V1–4 Temel siber güvenlik ve güvenlik kültürü grubuna dahildir. V2 için ayrı video veya ders başlıkları 3 Aralık 2026 müfredat haritasında yoktu.`}],gorevler:[],eksik:!0,eksikNot:`TODO: kaynak yok — Disco ders metni, videolar ve slaytlar henüz çekilmedi (cyber-v2).`},{id:`cyber-v3`,kurs:`cyber`,sira:3,baslik:`Disco V3 — Temel siber güvenlik ve güvenlik kültürü`,baslikOrijinal:`Vecka 3 — Grundläggande cybersäkerhet och säkerhetskultur`,ozet:`Delkurs 1’in parçası. Videolar müfredat haritasına göre (3 Ara 2026).`,hedefler:[],adimlar:[],sonuc:[],sinavBagi:[],notlar:[],kaynaklar:[{tur:`disco`,yol:`/workspace/disco/curriculum-map.md`,tarih:`2026-12-03`,not:`Yalnızca modül yapısı; tam metin bekleniyor.`}],modul:`Vecka 3 — Grundläggande cybersäkerhet och säkerhetskultur`,donem:`Delkurs 1`,icerik:[{tip:`metin`,baslik:`Modül / Module (haritadan)`,sv:`Del av Delkurs 1. Videor enligt curriculum-map (2026-12-03).`,tr:`Delkurs 1’in parçası. Videolar müfredat haritasına göre (3 Ara 2026).`},{tip:`metin`,baslik:`İçerik maddeleri / Innehåll (curriculum-map)`,sv:`- Culture
- Digital hygiene
- Phishing
- Curiosity
- Passwords
- Best practices
- MFA
- Incident response`,tr:`- Kültür
- Dijital hijyen
- Oltalama (phishing)
- Merak
- Parolalar
- İyi uygulamalar
- Çok faktörlü kimlik doğrulama (MFA)
- Olay müdahalesi`}],gorevler:[],eksik:!0,eksikNot:`TODO: kaynak yok — Disco ders metni, videolar ve slaytlar henüz çekilmedi (cyber-v3).`},{id:`cyber-v4`,kurs:`cyber`,sira:4,baslik:`Disco V4 — Grup ödevi teslimi`,baslikOrijinal:`Vecka 4 — Inlämning gruppuppgift`,ozet:`Grup ödevi teslimi. Sunumlar 15 Ekim 2026’da yapıldı (Slack, Matilda Brunemalm). Delkurs 1 notları 22 Ekim 2026’da Disco’ya işlendi.`,hedefler:[],adimlar:[],sonuc:[],sinavBagi:[],notlar:[`Kursplan ve not kriterleri artık panelde: /dersler/cyber-kursplan. Diploma bilgisi bu kursplan metninde yok.`],kaynaklar:[{tur:`disco`,yol:`/workspace/disco/curriculum-map.md`,tarih:`2026-12-03`,not:`Yalnızca modül yapısı; tam metin bekleniyor.`}],modul:`Vecka 4 — Inlämning gruppuppgift`,donem:`Delkurs 1`,icerik:[{tip:`metin`,baslik:`Modül / Module (haritadan)`,sv:`Inlämning av gruppuppgiften. Presentationer hölls den 15 oktober 2026 (Slack, Matilda Brunemalm). Betyg för delkurs 1 registrerades på Disco den 22 oktober 2026.`,tr:`Grup ödevi teslimi. Sunumlar 15 Ekim 2026’da yapıldı (Slack, Matilda Brunemalm). Delkurs 1 notları 22 Ekim 2026’da Disco’ya işlendi.`},{tip:`metin`,baslik:`İçerik maddeleri / Innehåll (curriculum-map)`,sv:`- Inlämning gruppuppgift`,tr:`- Grup ödevi teslimi`}],gorevler:[{ad:`Inlämning gruppuppgift / Grup ödevi teslimi`,tarih:`2026-10-13`,teslim:`disco`,durum:`Teslim edildi, 13 Ekim 2026 (Disco: You completed this Assignment on October 13, 2026). Son tarih 14/10 12.00; sunum 15/10.`}],eksik:!0,eksikNot:`TODO: kaynak yok — Disco ders metni, videolar ve slaytlar henüz çekilmedi (cyber-v4).`},{id:`cyber-v5`,kurs:`cyber`,sira:5,baslik:`Disco V5 — Güvenli kodlama: giriş ve yetki kontrolü`,baslikOrijinal:`Vecka 5 — Säker kodning: Introduktion och behörighetskontroll`,ozet:`Kimlik doğrulama ile yetkilendirmeyi ayırt et; belirli bir nesneyi kimin okuyabileceğini sunucu tarafında kontrol et.`,hedefler:[`Autentisering (kimlik) ≠ auktorisering (yetki)`,`Sunucu tarafı sahiplik / rol kontrolü yazabilmek`,`403 ile 404 seçimini gerekçelendirmek`],adimlar:[`SecureHub’ı README’ye göre başlat, Alice olarak giriş yap.`,`Faturalara git, bir faturayı aç.`,`URL’deki nesne ID’sini değiştirip ne olduğunu gözlemle.`,`Route ve repository kodunu oku; user / support / admin için erişim kuralını yaz.`,`Kuralı sunucu koduna uygula — UI’da gizlenen şey güvenlik sayılmaz.`,`İzinli ve reddedilen erişim için test ekle veya güncelle.`],sonuc:[`Küçük bir kod değişikliği`,`Regresyon testi`,`Yetki kararının nerede verildiğinin kısa açıklaması`,`403 vs 404 seçiminin gerekçesi`],sinavBagi:[`A`],labId:`lab-1`,notlar:[`Disco haftası V5 = SecureHub lab 1 (“Vecka 1 — Åtkomstkontroll”). Lab dosyasındaki “Vecka 1” laboratuvar haftasıdır, tüm kursun haftası değil.`,`Lab teslim edilmez; sınav provasıdır.`,`Sınav alanı A: fatura export yetkisi.`],kaynaklar:[{tur:`repo`,yol:`~/Documents/secure-coding-emma/labs/week-01-access-control.md`,not:`Resmi lab metni, birebir.`},{tur:`disco`,yol:`/workspace/disco/curriculum-map.md`,tarih:`2026-12-03`,not:`Modül başlığı ve alt maddeler. Tam ders metni henüz yok.`}],modul:`Vecka 5 — Säker kodning: Introduktion och behörighetskontroll`,donem:`Delkurs 2 — Säker kodning · Disco V5 · Lab 1`,icerik:[{tip:`metin`,baslik:`Mål / Hedef`,sv:`Du ska kunna skilja på autentisering och auktorisering och genomföra en server-side kontroll av vem som får läsa ett specifikt objekt.`,tr:`Kimlik doğrulama ile yetkilendirmeyi ayırt edebilmeli ve belirli bir nesneyi kimin okuyabileceğine dair sunucu tarafı bir kontrol uygulayabilmelisin.`},{tip:`metin`,baslik:`Övning / Alıştırma`,sv:`1. Starta SecureHub enligt README och logga in som Alice.
2. Följ länkarna till fakturor och öppna en faktura.
3. Ändra objektets ID i URL:en och observera vad som händer.
4. Läs route- och repositorykoden och formulera den avsedda åtkomstregeln för rollerna user, support och admin.
5. Implementera regeln i serverkoden. Kontrollen ska inte bero på vad som syns i gränssnittet.
6. Lägg till eller uppdatera ett test för både tillåten och nekad åtkomst.

Ändra inte fakturor eller andra användares data under demonstrationen. Använd endast den fiktiva seed-datan.`,tr:`1. SecureHub’ı README’ye göre başlat ve Alice olarak giriş yap.
2. Faturalara giden bağlantıları izle ve bir faturayı aç.
3. URL’deki nesne ID’sini değiştir ve ne olduğunu gözlemle.
4. Route ve repository kodunu oku; user, support ve admin rolleri için amaçlanan erişim kuralını formüle et.
5. Kuralı sunucu kodunda uygula. Kontrol, arayüzde neyin göründüğüne bağlı olmamalı.
6. Hem izin verilen hem reddedilen erişim için bir test ekle veya güncelle.

Gösterim sırasında faturaları veya diğer kullanıcıların verilerini değiştirme. Yalnızca kurgusal seed verisini kullan.`},{tip:`metin`,baslik:`Resultat / Sonuç`,sv:`Labben lämnas inte in. När du är klar ska du ha:

En liten kodändring, ett regressionstest och en kort förklaring av var auktoriseringsbeslutet fattas. Beskriv också skillnaden mellan 403 och 404 i ditt val.`,tr:`Lab teslim edilmez. İşin bittiğinde elinde şunlar olmalı:

Küçük bir kod değişikliği, bir regresyon testi ve yetkilendirme kararının nerede verildiğinin kısa bir açıklaması. Seçiminde 403 ile 404 arasındaki farkı da anlat.`}],gorevler:[{ad:`Lab 1 — Åtkomstkontroll (teslim edilmez)`,tarih:void 0,teslim:`yok`,durum:`Resmi lab metni`}],slackLabIds:void 0,eksik:!0,eksikNot:`TODO: kaynak yok — Disco’dan okunan: giriş, kurs materyali, görevler, deep-dive (om examinationen dahil) eklendi (sv+tr). Hâlâ eksik: oturum kayıtları/videolar, quiz ve Sabotören etkileşimli içeriği ; V5 ‘Förberedelser’ sayfası ve V5 självstudier kaynağı yok. Laboratuvar metni secure-coding-emma/labs dosyasındandır (lab haftası ≠ Disco hafta numarası).`},{id:`cyber-v6`,kurs:`cyber`,sira:6,baslik:`Disco V6 — SQL enjeksiyonu ve XSS`,baslikOrijinal:`Vecka 6 — SQL injection och XSS`,ozet:`Verinin SQL veya HTML ile karıştığı yerleri tanı; bağlama uygun kontrol seç (parametre / encoding).`,hedefler:[`SQL enjeksiyonunu tanımak ve parametreli sorgu kullanmak`,`XSS’te çıktı encoding’i uygulamak`,`Parametreleştirme ile output encoding farkını açıklamak`],adimlar:[`Ödev A — Arama: Sara Support ile giriş yap; normal ve olmayan metin ara.`,`searchTickets() ile searchTicketsForUser() kodunu karşılaştır.`,`Arama kutusuna zararsız kontrol karakteri dene; sonuç kümesi beklenmedik değişiyor mu?`,`Neden biri güvenli, diğeri değil? Açıkla.`,`Arama teriminin SQL yapısını değiştiremeyeceği şekilde düzelt.`,`Ödev B — Yorumlar: Normal metin yorum ekle; zararsız markup dene.`,`Yorumu form → DB → HTML yanıtına kadar takip et; veri olarak gösterildiğinden emin ol.`],sonuc:[`Arama için kod + kontrol karakterli test`,`Yorumda HTML karakterleri için test`,`Parametreleştirme vs encoding kısa karşılaştırması`,`Normal işlevin korunduğunu gösteren testler`],sinavBagi:[`B`,`E`],labId:`lab-2`,notlar:[`Disco haftası V6 = SecureHub lab 2 (“Vecka 2 — Indata och injektion”). Lab dosyasındaki “Vecka 2” laboratuvar haftasıdır, tüm kursun haftası değil.`,`Sınav B: ticket arama (sort/dir dahil).`,`Sınav E: yorum önizleme (encoding).`,`Milestone (EXAMINATION.md): hafta 2 sonunda A–E’yi okumuş ve anlamış olmak.`],kaynaklar:[{tur:`repo`,yol:`~/Documents/secure-coding-emma/labs/week-02-input-injection.md`,not:`Resmi lab metni, birebir.`},{tur:`disco`,yol:`/workspace/disco/curriculum-map.md`,tarih:`2026-12-03`,not:`Modül başlığı ve alt maddeler. Tam ders metni henüz yok.`}],modul:`Vecka 6 — SQL injection och XSS`,donem:`Delkurs 2 — Säker kodning · Disco V6 · Lab 2`,icerik:[{tip:`metin`,baslik:`Mål / Hedef`,sv:`Du ska kunna identifiera när data blandas ihop med SQL eller HTML och välja en kontroll som passar den aktuella tolkningskontexten.`,tr:`Verinin SQL veya HTML ile karıştığı yerleri tanıyabilmeli ve o anki yorumlama bağlamına uyan bir kontrol seçebilmelisin.`},{tip:`metin`,baslik:`Övning A — Sökning / Alıştırma A — Arama`,sv:`1. Logga in som Sara Support och sök efter en vanlig text och därefter en text som inte finns.
2. Studera hur sökfrågan byggs i koden och jämför searchTickets() med searchTicketsForUser().
3. Prova ett ofarligt kontrolltecken i sökfältet och notera om resultatmängden ändras på ett oväntat sätt.
4. Båda implementationerna löser nästan samma problem — varför är den ena säker medan den andra inte är det?
5. Ändra implementationen så att söktermen inte kan ändra SQL-strukturen.`,tr:`1. Sara Support olarak giriş yap; önce sıradan bir metin, sonra var olmayan bir metin ara.
2. Arama sorgusunun kodda nasıl kurulduğunu incele; searchTickets() ile searchTicketsForUser() işlevlerini karşılaştır.
3. Arama alanına zararsız bir kontrol karakteri dene ve sonuç kümesinin beklenmedik değişip değişmediğini not et.
4. İki uygulama neredeyse aynı sorunu çözer — biri neden güvenli, diğeri neden değil?
5. Arama teriminin SQL yapısını değiştiremeyeceği şekilde uygulamayı düzelt.`},{tip:`metin`,baslik:`Övning B — Kommentarer / Alıştırma B — Yorumlar`,sv:`1. Lägg till en kommentar med vanlig text på ett ärende.
2. Prova ofarlig markup som bara ändrar textens presentation.
3. Följ kommentaren från formuläret till databasen och vidare till HTML-svaret.
4. Säkerställ att kommentaren visas som data och inte som ny HTML.`,tr:`1. Bir talebe sıradan metinle bir yorum ekle.
2. Yalnızca metnin görünümünü değiştiren zararsız işaretleme dene.
3. Yorumu formdan veritabanına ve HTML yanıtına kadar takip et.
4. Yorumun yeni HTML olarak değil, veri olarak gösterildiğinden emin ol.`},{tip:`metin`,baslik:`Resultat / Sonuç`,sv:`Labben lämnas inte in. När du är klar ska du ha:

Kodändringarna, ett test för sökning med kontrolltecken, ett test för HTML-tecken i kommentar och en kort jämförelse mellan parameterisering och output encoding. Testerna ska även visa att normal funktion finns kvar.`,tr:`Lab teslim edilmez. İşin bittiğinde elinde şunlar olmalı:

Kod değişiklikleri, kontrol karakterli arama testi, yorumda HTML karakterleri için bir test ve parametreleştirme ile output encoding arasında kısa bir karşılaştırma. Testler normal işlevin de durduğunu göstermelidir.`}],gorevler:[{ad:`Lab 2 — Indata och injektion (teslim edilmez)`,tarih:void 0,teslim:`yok`,durum:`Resmi lab metni`}],slackLabIds:void 0,eksik:!0,eksikNot:`TODO: kaynak yok — Disco’dan okunan: giriş, kurs materyali, görevler, deep-dive eklendi (sv+tr). Hâlâ eksik: oturum kayıtları/videolar, quiz ve Sabotören etkileşimli içeriği ; V6 självstudier sayfası çekilmedi. Laboratuvar metni secure-coding-emma/labs dosyasındandır (lab haftası ≠ Disco hafta numarası).`},{id:`cyber-v7`,kurs:`cyber`,sira:7,baslik:`Disco V7 — Kimlik doğrulama, oturumlar ve istemci verisi`,baslikOrijinal:`Vecka 7 — Autentisering, sessioner och klientdata`,ozet:`Self-service akışında istemci alanlarının kimlik veya rolü belirlemesine izin verme (mass assignment).`,hedefler:[`Yazılabilir alan beyaz listesi (allowlist)`,`Rolün session’dan değil DB’den okunması`,`Güven sınırını (trust boundary) açıklamak`],adimlar:[`Normal kullanıcıyla giriş yap, görünen adı değiştir.`,`Formu ve POST isteğini incele — formda görünmeyen hangi alanlar gönderilebilir?`,`Güncelleme kodunu oku; gerçekten yazılabilir olması gereken alanları listele.`,`Sunucu tarafında açık allowlist uygula.`,`Manipüle edilmiş bir profil isteğinden sonra yönetici sayfasının hâlâ korunduğunu doğrula.`,`Korunan isteklerde geçerli rolün yalnızca oturumdan değil, veritabanından okunduğunu kontrol et.`],sonuc:[`Yazılabilir profil için regresyon testi`,`Yetkiyle ilgili bir özelliği değiştirmeyi deneyen test`,`Güven sınırının nerede olduğuna dair kısa gerekçe`],sinavBagi:[`C`],labId:`lab-3`,notlar:[`Disco haftası V7 = SecureHub lab 3 (“Vecka 3 — Identitet och behörighet”). Lab dosyasındaki “Vecka 3” laboratuvar haftasıdır, tüm kursun haftası değil.`,`Sınav C: parola değişiminde kimlik sunucudan gelir, istemciden değil.`,`EXAMINATION.md: sınav reposu kurs haftası 3’ün başında verilir.`],kaynaklar:[{tur:`repo`,yol:`~/Documents/secure-coding-emma/labs/week-03-identity.md`,not:`Resmi lab metni, birebir.`},{tur:`disco`,yol:`/workspace/disco/curriculum-map.md`,tarih:`2026-12-03`,not:`Modül başlığı ve alt maddeler. Tam ders metni henüz yok.`}],modul:`Vecka 7 — Autentisering, sessioner och klientdata`,donem:`Delkurs 2 — Säker kodning · Disco V7 · Lab 3`,icerik:[{tip:`metin`,baslik:`Mål / Hedef`,sv:`Du ska kunna granska ett självbetjäningsflöde där klientens fält inte får avgöra användarens identitet eller roll.`,tr:`İstemci alanlarının kullanıcının kimliğini veya rolünü belirlememesinin gerektiği bir self-servis akışını inceleyebilmelisin.`},{tip:`metin`,baslik:`Övning / Alıştırma`,sv:`1. Logga in som en vanlig användare och ändra visningsnamnet.
2. Inspektera formuläret och POST-begäran. Fundera på vilka fält en klient kan skicka utöver dem som formuläret visar.
3. Läs uppdateringskoden och skriv ned vilka användarfält som faktiskt ska vara skrivbara.
4. Implementera en explicit tillåten fältmängd på serversidan.
5. Kontrollera att administratörssidan fortfarande skyddas efter en manipulerad profilbegäran.
6. Kontrollera att aktuell roll läses från databasen på skyddade requests och inte enbart från sessionen.`,tr:`1. Sıradan bir kullanıcı olarak giriş yap ve görünen adı değiştir.
2. Formu ve POST isteğini incele. Formun gösterdiğinin ötesinde istemcinin hangi alanları gönderebileceğini düşün.
3. Güncelleme kodunu oku ve gerçekten yazılabilir olması gereken kullanıcı alanlarını yaz.
4. Sunucu tarafında açık bir izinli alan kümesi uygula.
5. Manipüle edilmiş bir profil isteğinden sonra yönetici sayfasının hâlâ korunduğunu kontrol et.
6. Korunan isteklerde geçerli rolün yalnızca oturumdan değil, veritabanından okunduğunu kontrol et.`},{tip:`metin`,baslik:`Resultat / Sonuç`,sv:`Labben lämnas inte in. När du är klar ska du ha:

Ett regressionstest för den skrivbara profilen, ett test som försöker ändra en behörighetsrelaterad egenskap och en kort motivering av var tillitsgränsen går.`,tr:`Lab teslim edilmez. İşin bittiğinde elinde şunlar olmalı:

Yazılabilir profil için bir regresyon testi, yetkiyle ilgili bir özelliği değiştirmeyi deneyen bir test ve güven sınırının nerede olduğuna dair kısa bir gerekçe.`}],gorevler:[{ad:`Lab 3 — Identitet och behörighet (teslim edilmez)`,tarih:void 0,teslim:`yok`,durum:`Resmi lab metni`}],slackLabIds:void 0,eksik:!0,eksikNot:`TODO: kaynak yok — Disco’dan okunan: giriş, kurs materyali, görevler, deep-dive, självstudier eklendi (sv+tr). Hâlâ eksik: oturum kayıtları/videolar, quiz ve Sabotören etkileşimli içeriği. Laboratuvar metni secure-coding-emma/labs dosyasındandır (lab haftası ≠ Disco hafta numarası).`},{id:`cyber-v8`,kurs:`cyber`,sira:8,baslik:`Disco V8 — Parolalar ve sırlar`,baslikOrijinal:`Vecka 8 — Lösenord och hemligheter`,ozet:`Alıştırma verisi ile gerçek sırları ayırt et; parolaların, diagnostiklerin ve logların hassas bilgiyi nasıl işlediğini incele.`,hedefler:[`Kurgusal alıştırma değerleri ile asla açığa çıkmaması gereken türleri ayırt etmek`,`Güvenli parola hash’ine geçmek (zorunlu)`,`Diagnostik bilgiyi yetkiyle sınırlamak veya endpoint’i kaldırmak (zorunlu)`],adimlar:[`Seed dosyalarında, yapılandırmada, HTML yanıtlarında ve log olaylarında hangi değerlerin bulunduğunu envanterle.`,`Hangilerinin kurgusal alıştırma değeri, hangilerinin asla açığa çıkmaması gereken türler olduğunu işaretle.`,`Zorunlu: Parola saklama — parola yardımcısını incele; hızlı genel hash’i güvenli parola hash’i ile değiştir.`,`Zorunlu: Diagnostik ve yapılandırma — hata ayıklama sayfasını incele; diagnostik bilgiyi doğru yetkiyle sınırla veya endpoint’i kaldır.`,`Giriş logunu incele; hata ayıklamada hâlâ işe yarayan asgari bir alan seçimi öner.`,`Parola saklama, hata ayıklama sayfası ve değiştirdiğin diğer güvenlik özellikleri için regresyon testleri ekle.`],sonuc:[`Kısa bir veri envanteri`,`Parola saklama ve hata ayıklama sayfası için kod ve test değişiklikleri`,`Yerel alıştırmada neden gerçek sırlara gerek olmadığına dair gerekçe`],sinavBagi:[`C`,`D`],labId:`lab-4`,notlar:[`Disco haftası V8 = SecureHub lab 4 (“Vecka 4 — Hemligheter och känsliga data”). Lab dosyasındaki “Vecka 4” laboratuvar haftasıdır, tüm kursun haftası değil.`,`Milestone (EXAMINATION.md): hafta 4 sonunda A ve B bitmiş, C başlamış olmalı (yol gösterici, notu etkilemez).`],kaynaklar:[{tur:`repo`,yol:`~/Documents/secure-coding-emma/labs/week-04-secrets-data.md`,not:`Resmi lab metni, birebir.`},{tur:`disco`,yol:`/workspace/disco/curriculum-map.md`,tarih:`2026-12-03`,not:`Modül başlığı ve alt maddeler. Tam ders metni henüz yok.`}],modul:`Vecka 8 — Lösenord och hemligheter`,donem:`Delkurs 2 — Säker kodning · Disco V8 · Lab 4`,icerik:[{tip:`metin`,baslik:`Mål / Hedef`,sv:`Du ska kunna skilja mellan träningsdata och riktiga hemligheter samt granska hur lösenord, diagnostik och loggar behandlar känslig information.`,tr:`Alıştırma verisi ile gerçek sırları ayırt edebilmeli; parolaların, diagnostiklerin ve logların hassas bilgiyi nasıl işlediğini inceleyebilmelisin.`},{tip:`metin`,baslik:`Övning / Alıştırma`,sv:`1. Inventera vilka värden som finns i seed-filer, konfiguration, HTML-svar och logghändelser.
2. Markera vilka värden som är fiktiva träningsvärden och vilka typer av värden som aldrig ska exponeras.
3. Obligatoriskt: Lösenordslagring. Granska lösenordshjälparen och ersätt den snabba generella hashen med säker lösenordshashing.
4. Obligatoriskt: Diagnostik och konfiguration. Granska debug-sidan och begränsa diagnostisk information till rätt behörighet, eller ta bort endpointen.
5. Granska login-loggen och föreslå ett minimalt fälturval som fortfarande kan användas vid felsökning.
6. Lägg till regressionstester för lösenordslagringen och debug-sidan samt för övriga säkerhetsegenskaper du ändrar.`,tr:`1. Seed dosyalarında, yapılandırmada, HTML yanıtlarında ve log olaylarında hangi değerlerin bulunduğunu envanterle.
2. Hangilerinin kurgusal alıştırma değeri, hangilerinin asla açığa çıkmaması gereken türler olduğunu işaretle.
3. Zorunlu: Parola saklama. Parola yardımcısını incele ve hızlı genel hash’i güvenli parola hash’i ile değiştir.
4. Zorunlu: Diagnostik ve yapılandırma. Hata ayıklama sayfasını incele; diagnostik bilgiyi doğru yetkiyle sınırla veya endpoint’i kaldır.
5. Giriş logunu incele ve hata ayıklamada hâlâ kullanılabilecek asgari bir alan seçimi öner.
6. Parola saklama, hata ayıklama sayfası ve değiştirdiğin diğer güvenlik özellikleri için regresyon testleri ekle.`},{tip:`metin`,baslik:`Resultat / Sonuç`,sv:`Labben lämnas inte in. När du är klar ska du ha:

En kort data-inventering, kod- och teständringar för lösenordslagringen och debug-sidan samt en motivering av varför inga riktiga hemligheter behövs i den lokala övningen.`,tr:`Lab teslim edilmez. İşin bittiğinde elinde şunlar olmalı:

Kısa bir veri envanteri, parola saklama ve hata ayıklama sayfası için kod ve test değişiklikleri, ve yerel alıştırmada neden gerçek sırlara gerek olmadığına dair bir gerekçe.`}],gorevler:[{ad:`Lab 4 — Hemligheter och känsliga data (teslim edilmez)`,tarih:void 0,teslim:`yok`,durum:`Resmi lab metni`}],slackLabIds:void 0,eksik:!0,eksikNot:`TODO: kaynak yok — Disco’dan okunan: giriş, kurs materyali, görevler, deep-dive, självstudier eklendi (sv+tr). Hâlâ eksik: oturum kayıtları/videolar, quiz ve Sabotören etkileşimli içeriği. Laboratuvar metni secure-coding-emma/labs dosyasındandır (lab haftası ≠ Disco hafta numarası).`},{id:`cyber-v9`,kurs:`cyber`,sira:9,baslik:`Disco V9 — Varsayılan olarak güvenli ve derinlemesine savunma`,baslikOrijinal:`Vecka 9 — Secure by default och försvar på djupet`,ozet:`Yapılandırma ve hata yönetimini yalnızca işletim veya UX meselesi olarak değil, güvenlik kontrolleri olarak incele.`,hedefler:[`Bind adresi, oturum çerezi, hata durumu ve diagnostik sayfaları için varsayılanları envanterlemek`,`Yerel alıştırma için makul olan ile üretimde uygunsuz olanı ayırt etmek`,`Uygulamanın yalnızca loopback’te dinlediğini doğrulamak`],adimlar:[`Bind adresi, oturum çerezi, hata durumu ve diagnostik sayfaları için varsayılan değerleri envanterle.`,`Yerel bir alıştırma için hangilerinin makul, üretimde hangilerinin uygunsuz olacağını kontrol et.`,`Uygulamanın yalnızca loopback’te dinlediğini doğrula. Beklenmeyen hataların nasıl ele alındığını incele; iç ayrıntıların açığa çıkıp çıkmadığını belirle. Üretim ortamında neyin değişmesi gerektiğini belgele. Asıl düzeltmeye hafta 7’de döneceğiz.`,`Hangi yerel sınırlamaların bilinçli, hangilerinin üretimden önce değişmesi gerektiğini belgele.`,`İleride regresyona karşı korumak istediğin varsayılanlar için test ekle.`],sonuc:[`Bir yapılandırma kontrol listesi`,`En az bir regresyon testi`,`Seçilmiş güvenli bir varsayılanın kısa teknik gerekçesi ve ilgili varsayımlar veya teknik sınırlar`],sinavBagi:[`D`],labId:`lab-5`,notlar:[`Disco haftası V9 = SecureHub lab 5 (“Vecka 5 — Säkra standardinställningar”). Lab dosyasındaki “Vecka 5” laboratuvar haftasıdır, tüm kursun haftası değil.`,`Lab metni: asıl hata yönetimi düzeltmesi hafta 7’ye bırakılır.`],kaynaklar:[{tur:`repo`,yol:`~/Documents/secure-coding-emma/labs/week-05-secure-defaults.md`,not:`Resmi lab metni, birebir.`},{tur:`disco`,yol:`/workspace/disco/curriculum-map.md`,tarih:`2026-12-03`,not:`Modül başlığı ve alt maddeler. Tam ders metni henüz yok.`}],modul:`Vecka 9 — Secure by default och försvar på djupet`,donem:`Delkurs 2 — Säker kodning · Disco V9 · Lab 5`,icerik:[{tip:`metin`,baslik:`Mål / Hedef`,sv:`Du ska kunna granska konfiguration och felhantering som säkerhetskontroller, inte bara som drift- eller UX-frågor.`,tr:`Yapılandırma ve hata yönetimini yalnızca işletim veya UX meselesi olarak değil, güvenlik kontrolleri olarak inceleyebilmelisin.`},{tip:`metin`,baslik:`Övning / Alıştırma`,sv:`1. Inventera standardvärden för bind-adress, sessionscookie, felstatus och diagnostiksidor.
2. Kontrollera vilka standardvärden som är rimliga för en lokal övning och vilka som skulle vara olämpliga i produktion.
3. Verifiera att appen endast lyssnar på loopback. Granska hur oväntade fel hanteras och identifiera om interna detaljer exponeras. Dokumentera vad som skulle behöva ändras i en produktionsmiljö. Själva åtgärden återkommer vi till i vecka 7.
4. Dokumentera vilka lokala begränsningar som är avsiktliga och vilka som behöver ändras före produktion.
5. Lägg till tester för de standarder du vill skydda mot framtida regressioner.`,tr:`1. Bind adresi, oturum çerezi, hata durumu ve diagnostik sayfaları için varsayılan değerleri envanterle.
2. Yerel bir alıştırma için hangilerinin makul, üretimde hangilerinin uygunsuz olacağını kontrol et.
3. Uygulamanın yalnızca loopback’te dinlediğini doğrula. Beklenmeyen hataların nasıl ele alındığını incele ve iç ayrıntıların açığa çıkıp çıkmadığını belirle. Üretim ortamında neyin değişmesi gerektiğini belgele. Asıl düzeltmeye hafta 7’de döneceğiz.
4. Hangi yerel sınırlamaların bilinçli, hangilerinin üretimden önce değişmesi gerektiğini belgele.
5. İleride regresyona karşı korumak istediğin varsayılanlar için test ekle.`},{tip:`metin`,baslik:`Resultat / Sonuç`,sv:`Labben lämnas inte in. När du är klar ska du ha:

En konfigurationschecklista, minst ett regressionstest, en kort teknisk motivering av en vald säker standardinställning samt relevanta antaganden eller tekniska begränsningar.`,tr:`Lab teslim edilmez. İşin bittiğinde elinde şunlar olmalı:

Bir yapılandırma kontrol listesi, en az bir regresyon testi, seçilmiş güvenli bir varsayılanın kısa teknik gerekçesi ve ilgili varsayımlar veya teknik sınırlar.`}],gorevler:[{ad:`Lab 5 — Säkra standardinställningar (teslim edilmez)`,tarih:void 0,teslim:`yok`,durum:`Resmi lab metni; düzeltme hafta 7’ye bırakılır`}],slackLabIds:void 0,eksik:!0,eksikNot:`TODO: kaynak yok — Disco’dan okunan: giriş, kurs materyali, görevler, deep-dive, självstudier eklendi (sv+tr). Hâlâ eksik: oturum kayıtları/videolar, quiz ve Sabotören etkileşimli içeriği. Laboratuvar metni secure-coding-emma/labs dosyasındandır (lab haftası ≠ Disco hafta numarası).`},{id:`cyber-v10`,kurs:`cyber`,sira:10,baslik:`Disco V10 — Kod incelemesi ve güvenlik testi`,baslikOrijinal:`Vecka 10 — Kodgranskning och säkerhetstestning`,ozet:`Uygulama düzeyindeki tekrarlayan güvenlik açıklarını teknik olarak incele; önerilen bir düzeltmenin kök nedeni giderip gidermediğini değerlendir; tanımlı güvenlik özelliklerini tekrarlanabilir testlerle doğrula.`,hedefler:[`Kök neden kalıplarını tanımak (eksik sahip kontrolü, dizge kurulmuş SQL, escape edilmemiş çıktı, serbest alan güncellemesi)`,`Sahte çözümleri ayırt etmek (yalnızca arayüz filtresi, tek ID istisnası, yalnızca istemci doğrulaması)`,`Pozitif ve negatif test yazmak; yakın bir çağrı varyantıyla aşılmayı denemek`],adimlar:[`Del A: Hafta 1–4’ten iki veya üç açığı meslektaşına inceliyormuş gibi yeniden oku.`,`Her yer için açığa yol açan kalıbı tanımla.`,`Açık ve daha güvenli uygulamayı bir cümlede karşılaştır.`,`Verilen bir düzeltmenin kök nedeni mi yoksa yalnızca belirtisi mi giderdiğini değerlendir.`,`Del B: Del A’daki bir açık için en az bir pozitif ve bir negatif test yaz veya uyarla.`,`Aynı alıştırmada birden fazla güvenlik özelliğini birleştirebilirsin (ör. erişim kontrolü + doğru durum kodu).`,`Düzeltmenin yakın bir çağrı varyantıyla aşılıp aşılamayacağını dene; boşluk varsa düzelt.`,`Değişiklikten sonra amaçlanan normal işlevin hâlâ çalıştığını kontrol et.`],sonuc:[`İncelenen her kod yeri için kısa bulgular`,`Varsa kod değişiklikleri`,`Pozitif/negatif testler veya başka tekrarlanabilir doğrulama`,`Düzeltmenin kök nedeni neden giderdiğine dair kısa teknik gerekçe`],sinavBagi:[`A`,`B`,`C`,`D`,`E`],labId:`lab-6`,notlar:[`Disco haftası V10 = SecureHub lab 6 (“Vecka 6 — Säker kodgranskning och säkerhetstestning”). Lab dosyasındaki “Vecka 6” laboratuvar haftasıdır, tüm kursun haftası değil.`,`Lab metni: bu bir süreç/PR alıştırması değildir; o konular sonraki kurs Säkra utvecklingsprocesser’e aittir.`,`Slack, 26 Kas 2026 13:49 CET: Emma “Labb: Säkerhetstestning” metnini Zoom koptuğu için kanala gönderdi. Tam metin aşağıda / Slack lab bölümünde.`,`Milestone (EXAMINATION.md): hafta 6 sonunda A–C bitmiş, D analiz edilmiş, E başlamış olmalı (yol gösterici).`],kaynaklar:[{tur:`repo`,yol:`~/Documents/secure-coding-emma/labs/week-06-code-review-testing.md`,not:`Resmi lab metni, birebir.`},{tur:`disco`,yol:`/workspace/disco/curriculum-map.md`,tarih:`2026-12-03`,not:`Modül başlığı ve alt maddeler. Tam ders metni henüz yok.`}],modul:`Vecka 10 — Kodgranskning och säkerhetstestning`,donem:`Delkurs 2 — Säker kodning · Disco V10 · Lab 6`,icerik:[{tip:`metin`,baslik:`Mål / Hedef`,sv:`Du ska kunna granska kod tekniskt för att hitta återkommande säkerhetsbrister på implementationsnivå, bedöma om en föreslagen åtgärd faktiskt löser grundorsaken, och verifiera definierade säkerhetsegenskaper med reproducerbara tester.

Detta är en teknisk granskning av kod — inte en övning i granskningsprocess, pull request-arbetsflöden eller teamrutiner. Den typen av processfrågor hör till den senare kursen Säkra utvecklingsprocesser.`,tr:`Uygulama düzeyindeki tekrarlayan güvenlik açıklarını teknik olarak inceleyebilmeli, önerilen bir düzeltmenin kök nedeni gerçekten giderip gidermediğini değerlendirebilmeli ve tanımlı güvenlik özelliklerini tekrarlanabilir testlerle doğrulayabilmelisin.

Bu, kodun teknik incelemesidir — inceleme süreci, pull request iş akışları veya takım rutinleri alıştırması değildir. O tür süreç soruları sonraki kurs olan Säkra utvecklingsprocesser’e aittir.`},{tip:`metin`,baslik:`Del A — Säker kodgranskning och säkerhetsmönster / Güvenli kod incelemesi ve güvenlik kalıpları`,sv:`1. Välj två eller tre av de brister du redan har arbetat med (t.ex. från vecka 1–4) och läs om koden som om du granskade den åt en kollega.
2. För varje vald plats: Identifiera det mönster som orsakade bristen (t.ex. saknad ägarkontroll, strängbyggd SQL, oescapad utdata, friformig fältuppdatering).
3. Jämför den sårbara varianten med en säkrare implementation av samma funktion. Formulera skillnaden i en mening — vad är det som faktiskt gör den säkrare varianten säker?
4. Granska en given åtgärd (din egen eller en kollegas) och bedöm om den löser grundorsaken eller bara döljer symptomet. Exempel på skenlösningar att leta efter: Filtrering i gränssnittet, hårdkodade undantag för enstaka ID, validering endast på klienten.`,tr:`1. Daha önce çalıştığın açıklardan (ör. hafta 1–4) iki veya üçünü seç ve kodu bir meslektaşına inceliyormuş gibi yeniden oku.
2. Seçilen her yer için: açığa yol açan kalıbı tanımla (ör. eksik sahip kontrolü, dizge ile kurulmuş SQL, escape edilmemiş çıktı, serbest alan güncellemesi).
3. Açıklı varyantı aynı işlevin daha güvenli uygulamasıyla karşılaştır. Farkı bir cümlede formüle et — daha güvenli varyantı gerçekten güvenli kılan nedir?
4. Verilen bir düzeltmeyi (kendinin veya bir meslektaşının) incele; kök nedeni mi gideriyor yoksa yalnızca belirtisi mi gizliyor? Aranacak sahte çözüm örnekleri: arayüzde filtreleme, tek tük ID için sabit istisnalar, yalnızca istemcide doğrulama.`},{tip:`metin`,baslik:`Del B — Säkerhetstestning och robust implementation / Güvenlik testi ve sağlam uygulama`,sv:`1. Skriv eller anpassa minst ett positivt test (visar att avsedd funktionalitet fortsatt fungerar) och minst ett negativt test (visar att den otillåtna åtgärden nekas) för en av bristerna i Del A.
2. Kombinera gärna fler än en säkerhetsegenskap i samma övning, t.ex. både åtkomstkontroll och korrekt statuskod.
3. Pröva om din åtgärd går att kringgå med en närliggande variant av anropet (t.ex. annan HTTP-metod, annat fält, annat ID-format). Justera åtgärden om testet avslöjar en lucka.
4. Kontrollera att den normala, avsedda funktionaliteten fortfarande fungerar efter ändringen.`,tr:`1. Del A’daki açıklardan biri için en az bir pozitif test (amaçlanan işlevin hâlâ çalıştığını gösteren) ve en az bir negatif test (izin verilmeyen işlemin reddedildiğini gösteren) yaz veya uyarla.
2. Aynı alıştırmada birden fazla güvenlik özelliğini birleştirebilirsin; örneğin hem erişim kontrolü hem doğru durum kodu.
3. Düzeltmenin yakın bir çağrı varyantıyla (ör. başka HTTP yöntemi, başka alan, başka ID biçimi) aşılıp aşılamayacağını dene. Test bir boşluk gösterirse düzeltmeyi ayarla.
4. Değişiklikten sonra olağan, amaçlanan işlevin hâlâ çalıştığını kontrol et.`},{tip:`metin`,baslik:`Resultat / Sonuç`,sv:`Labben lämnas inte in. När du är klar ska du ha:

Kortfattade fynd per granskad kodplats, eventuella kodändringar, dina positiva/negativa tester (eller annan reproducerbar verifiering), och en kort teknisk motivering av varför åtgärden löser grundorsaken.`,tr:`Lab teslim edilmez. İşin bittiğinde elinde şunlar olmalı:

İncelenen her kod yeri için kısa bulgular, varsa kod değişiklikleri, pozitif/negatif testlerin (veya başka tekrarlanabilir doğrulama) ve düzeltmenin kök nedeni neden giderdiğine dair kısa bir teknik gerekçe.`}],gorevler:[{ad:`Lab 6 — Säker kodgranskning och säkerhetstestning (teslim edilmez)`,tarih:void 0,teslim:`yok`,durum:`Resmi lab metni`},{ad:`Slack: Labb Säkerhetstestning`,tarih:`2026-11-26`,teslim:`yok`,durum:`Emma, Zoom koptuğu için Slack’e gönderdi`}],slackLabIds:[`slack-sakerhetstestning`],eksik:!0,eksikNot:`TODO: kaynak yok — Disco’dan okunan: giriş, kurs materyali, görevler, deep-dive, självstudier eklendi (sv+tr). Hâlâ eksik: oturum kayıtları/videolar, quiz ve Sabotören etkileşimli içeriği. Laboratuvar metni secure-coding-emma/labs dosyasındandır (lab haftası ≠ Disco hafta numarası).`},{id:`cyber-v11`,kurs:`cyber`,sira:11,baslik:`Disco V11 — Hata yönetimi ve loglama`,baslikOrijinal:`Vecka 11 — Felhantering och loggning`,ozet:`Hassas bilgi sızdırmadan hata ayıklama değeri veren hata ve log yönetimini tasarlayabilmelisin.`,hedefler:[`Sunucu logu ile kullanıcıya giden bilgiyi ayırmak (zorunlu: hata sızıntısı)`,`Giriş olaylarından parola ve gereksiz hassas alanları çıkarmak (zorunlu)`,`Yapılandırılmış, asgari gerekli bilgili bir log olayı önermek`],adimlar:[`Zorunlu: Hata sızıntısı. Yerel test hatasını tetikle; sunucu logu ile kullanıcıya giden bilgiyi ayır.`,`Zorunlu: Hassas loglama. Giriş olaylarını incele; parolaları ve diğer gereksiz hassas alanları kaldır.`,`Asgari gerekli bilgiyle yapılandırılmış bir log olayı öner.`,`Değiştirdiğin akışlar için güvenli yanıtlar ve loglar uygula.`,`Durum kodu, iç ayrıntıların yokluğu ve parolaların yokluğu için test ekle.`],sonuc:[`Kısa bir log ve hata politikası`,`Hata sızıntısı ve hassas loglama için kod değişiklikleri`,`Normal girişin ve işe yarar hata sinyallerinin durduğunu gösteren regresyon testleri`],sinavBagi:[`D`],labId:`lab-7`,notlar:[`Disco haftası V11 = SecureHub lab 7 (“Vecka 7 — Fel och loggning”). Lab dosyasındaki “Vecka 7” laboratuvar haftasıdır, tüm kursun haftası değil.`,`Slack, 1 Ara 2026 13:45 CET: Emma “Labb: Säker felhantering” (canlı dersten sonra). Tam metin Slack lab bölümünde.`,`Milestone (EXAMINATION.md): hafta 7’de D’nin hata yönetimi ve loglama kısımları tamamlanabilir (yol gösterici).`,`Emma De Silva, Zoom slaytı 3 Ara 2026: Salıya (8 Ara) kadar labı bitir (yetiştiremediysen); Disco’daki alıştırma uygulamasında bu haftanın alıştırmasını yap; D alanının fel ve loggning kısımlarını bitir. Teslim: Pazar 13 Aralık. Sonraki ders: Examinationsarbete, repetition ve handledning. Görev listesi: /oyun/gorev/emma-sali.`],kaynaklar:[{tur:`repo`,yol:`~/Documents/secure-coding-emma/labs/week-07-errors-logging.md`,not:`Resmi lab metni, birebir.`},{tur:`disco`,yol:`/workspace/disco/curriculum-map.md`,tarih:`2026-12-03`,not:`Modül başlığı ve alt maddeler. Tam ders metni henüz yok.`}],modul:`Vecka 11 — Felhantering och loggning`,donem:`Delkurs 2 — Säker kodning · Disco V11 · Lab 7`,icerik:[{tip:`metin`,baslik:`Mål / Hedef`,sv:`Du ska kunna utforma fel- och logghantering som ger felsökningsvärde utan att läcka känslig information.`,tr:`Hassas bilgi sızdırmadan hata ayıklama değeri veren hata ve log yönetimini tasarlayabilmelisin.`},{tip:`metin`,baslik:`Övning / Alıştırma`,sv:`1. Obligatoriskt: Felläckage. Trigga det lokala testfelet och skilj på information för serverlogg och information för användaren.
2. Obligatoriskt: Känslig loggning. Granska login-händelserna och ta bort lösenord och andra onödiga känsliga fält.
3. Föreslå en strukturerad logghändelse med minsta nödvändiga information.
4. Implementera säkra svar och loggar för de flöden du ändrar.
5. Lägg till tester för statuskod, frånvaro av interna detaljer och frånvaro av lösenord.`,tr:`1. Zorunlu: Hata sızıntısı. Yerel test hatasını tetikle; sunucu logu için olan bilgi ile kullanıcı için olan bilgiyi ayır.
2. Zorunlu: Hassas loglama. Giriş olaylarını incele; parolaları ve diğer gereksiz hassas alanları kaldır.
3. Asgari gerekli bilgiyle yapılandırılmış bir log olayı öner.
4. Değiştirdiğin akışlar için güvenli yanıtlar ve loglar uygula.
5. Durum kodu, iç ayrıntıların yokluğu ve parolaların yokluğu için test ekle.`},{tip:`metin`,baslik:`Resultat / Sonuç`,sv:`Labben lämnas inte in. När du är klar ska du ha:

En kort logg- och felpolicy, kodändringar för felläckaget och den känsliga loggningen samt regressionstester som visar att normal inloggning och användbara felsignaler finns kvar.`,tr:`Lab teslim edilmez. İşin bittiğinde elinde şunlar olmalı:

Kısa bir log ve hata politikası, hata sızıntısı ve hassas loglama için kod değişiklikleri, ve normal girişin ile işe yarar hata sinyallerinin durduğunu gösteren regresyon testleri.`}],gorevler:[{ad:`Lab 7 — Fel och loggning (teslim edilmez)`,tarih:void 0,teslim:`yok`,durum:`Resmi lab metni`},{ad:`Slack: Labb Säker felhantering`,tarih:`2026-12-01`,teslim:`yok`,durum:`Emma, canlı dersten sonra Slack’e gönderdi`}],slackLabIds:[`slack-saker-felhantering`],eksik:!0,eksikNot:`TODO: kaynak yok — Disco’dan okunan: giriş, kurs materyali, görevler, deep-dive, självstudier eklendi (sv+tr). Hâlâ eksik: oturum kayıtları/videolar, quiz ve Sabotören etkileşimli içeriği. Laboratuvar metni secure-coding-emma/labs dosyasındandır (lab haftası ≠ Disco hafta numarası).`},{id:`cyber-v12`,kurs:`cyber`,sira:12,baslik:`Disco V12 — Sınav çalışması ve kapanış`,baslikOrijinal:`Vecka 12 — Examinationsarbete och avslutning`,ozet:`Tüm teknik iş akışını — Tanımla → Göster → Düzelt → Doğrula — kendi yazmadığın kod üzerinde bağımsız uygulayabilmelisin; pratik sınava hazırlık.`,hedefler:[`Döngüyü en az iki açık üzerinde uygulamak`,`Kök nedeni dosya ve satırla göstermek`,`Belirtiyi değil kök nedeni gidermek; amaçlanan işlevi korumak`],adimlar:[`SecureHub’ın tamamını veya bir bölümünü (tercihen kursta daha az odaklandığın yerleri) incele; döngüyü en az iki açıkta uygula.`,`Tanımla — kodu oku; belirli bir işlemi güvensiz kılan yanlış varsayımı formüle et. Tam dosya ve satırı göster.`,`Göster — varsayımın çöktüğünü yerelde ve zararsız biçimde göster: hangi çağrı veya girdi açığı ortaya koyuyor?`,`Düzelt — belirtisi değil kök nedeni gideren, amaçlanan işlevi koruyan bir düzeltme uygula.`,`Doğrula — güvenlik özelliğinin artık geçerli olduğunu ve normal işlevin hâlâ çalıştığını kanıtlayan pozitif ve negatif testler yaz veya uyarla.`,`Seçilen her açık için döngüyü tekrarla.`],sonuc:[`Her incelenen yer için: dosya/satır ve bozulan varsayım (Tanımla)`,`Açığı yerelde nasıl gösterdiğin (Göster)`,`Kod değişikliği (Düzelt)`,`Pozitif/negatif testler veya başka tekrarlanabilir doğrulama (Doğrula)`,`Seçilen çözümün kısa teknik gerekçesi ve varsa varsayımlar veya teknik sınırlar`],sinavBagi:[`A`,`B`,`C`,`D`,`E`],labId:`lab-8`,notlar:[`Disco haftası V12 = SecureHub lab 8 (“Vecka 8 — Integrerad säker kodning och examinationsförberedelse”). Lab dosyasındaki “Vecka 8” laboratuvar haftasıdır, tüm kursun haftası değil.`,`Deadline: pazar 13 Aralık 2026 23:59 — repo kilitlenir (EXAMINATION.md).`,`Milestone: hafta 8 = teslim (yol gösterici).`,`Lab metni sonraki kursu anmaz; hafta 6 metni Säkra utvecklingsprocesser’e işaret eder.`],kaynaklar:[{tur:`repo`,yol:`~/Documents/secure-coding-emma/labs/week-08-integrated-secure-coding.md`,not:`Resmi lab metni, birebir.`},{tur:`disco`,yol:`/workspace/disco/curriculum-map.md`,tarih:`2026-12-03`,not:`Modül başlığı ve alt maddeler. Tam ders metni henüz yok.`}],modul:`Vecka 12 — Examinationsarbete och avslutning`,donem:`Delkurs 2 — Säker kodning · Disco V12 · Lab 8`,icerik:[{tip:`metin`,baslik:`Mål / Hedef`,sv:`Du ska självständigt kunna tillämpa hela det tekniska arbetsflödet — Identifiera → Påvisa → Åtgärda → Verifiera — på kod du inte nödvändigtvis skrivit själv, som förberedelse inför kursens praktiska examination.`,tr:`Tüm teknik iş akışını — Tanımla → Göster → Düzelt → Doğrula — kendi yazmış olman gerekmeyen kod üzerinde bağımsız uygulayabilmelisin; kursun pratik sınavına hazırlık olarak.`},{tip:`metin`,baslik:`Övning / Alıştırma`,sv:`Arbeta igenom hela eller delar av SecureHub (gärna delar du inte fokuserat på tidigare under kursen) och tillämpa loopen på minst två brister:

1. Identifiera — läs koden och formulera vilket felaktigt antagande som gör en viss åtgärd osäker. Peka ut exakt fil och rad.
2. Påvisa — visa, lokalt och ofarligt, att antagandet faller: Vilket anrop eller vilken indata demonstrerar bristen?
3. Åtgärda — implementera en åtgärd som löser grundorsaken, inte bara symptomet, och som bevarar avsedd funktionalitet.
4. Verifiera — skriv eller anpassa positiva och negativa tester (eller annan reproducerbar kontroll) som bevisar att säkerhetsegenskapen nu gäller, och att normal funktionalitet fortfarande fungerar.

Upprepa loopen för varje vald brist.`,tr:`SecureHub’ın tamamını veya bir bölümünü (tercihen kursta daha önce odaklanmadığın yerleri) ele al ve döngüyü en az iki açıkta uygula:

1. Tanımla — kodu oku ve belirli bir işlemi güvensiz kılan yanlış varsayımı formüle et. Tam dosyayı ve satırı göster.
2. Göster — varsayımın çöktüğünü yerelde ve zararsız biçimde göster: hangi çağrı veya girdi açığı ortaya koyuyor?
3. Düzelt — yalnızca belirtisi değil kök nedeni gideren ve amaçlanan işlevi koruyan bir düzeltme uygula.
4. Doğrula — güvenlik özelliğinin artık geçerli olduğunu ve normal işlevin hâlâ çalıştığını kanıtlayan pozitif ve negatif testler (veya başka tekrarlanabilir kontrol) yaz veya uyarla.

Seçilen her açık için döngüyü tekrarla.`},{tip:`metin`,baslik:`Resultat / Sonuç`,sv:`Labben lämnas inte in. När du är klar ska du ha detta för varje granskad plats, kort och praktiskt:

- fil- och radreferens samt vilket antagande som brast (Identifiera);
- hur du påvisade bristen lokalt (Påvisa);
- kodändringen (Åtgärda);
- dina positiva/negativa tester eller annan reproducerbar verifiering (Verifiera);
- en kort teknisk motivering av vald lösning samt eventuella antaganden eller tekniska begränsningar.`,tr:`Lab teslim edilmez. İşin bittiğinde, incelenen her yer için kısa ve pratik olarak elinde şunlar olmalı:

- dosya ve satır referansı ile hangi varsayımın bozulduğu (Tanımla);
- açığı yerelde nasıl gösterdiğin (Göster);
- kod değişikliği (Düzelt);
- pozitif/negatif testlerin veya başka tekrarlanabilir doğrulama (Doğrula);
- seçilen çözümün kısa teknik gerekçesi ve varsa varsayımlar veya teknik sınırlar.`}],gorevler:[{ad:`Lab 8 — Integrerad säker kodning (teslim edilmez)`,tarih:void 0,teslim:`yok`,durum:`Resmi lab metni`},{ad:`Sınav teslimi: kod + tests/exam + EXAM_NOTES.md`,tarih:`2026-12-13 23:59`,teslim:`github`,durum:`EXAMINATION.md — repo kilitlenir`}],slackLabIds:void 0,eksik:!0,eksikNot:`TODO: kaynak yok — Disco’dan okunan: giriş, kurs materyali, görevler, deep-dive, självstudier eklendi (sv+tr). Hâlâ eksik: oturum kayıtları/videolar, quiz ve Sabotören etkileşimli içeriği. Laboratuvar metni secure-coding-emma/labs dosyasındandır (lab haftası ≠ Disco hafta numarası).`},{id:`cyber-v13`,kurs:`cyber`,sinavBagi:[],donem:`Delkurs 3 — Säkra utvecklingsprocesser`,sira:13,baslik:`Disco V13 — Süreçte güvenlik ve tehdit resmi`,baslikOrijinal:`Vecka 13 — Säkerhet i processen och hotbild`,ozet:`Güvenlik tek seferlik bir iş değil, bir süreç. Bu hafta: süreçte güvenlik, shift-left, AI riskleri, sistemi ve tehdit resmini anlamak, STRIDE. Sınav vakası (Strandbacka Bokning) dağıtıldı.`,hedefler:[`Güvenliğin neden bir süreç olduğunu ve çevik bir ekipte nereye ait olduğunu açıklamak`,`Shift-left’in ne olduğunu ve güvenliğin nasıl kolaylaştırıcı olabileceğini açıklamak`,`AI’ın geliştirme sürecinde nasıl kullanıldığını ve güvenlik risklerini anlatmak`,`Bir sistemin veri akışlarını, varlıklarını ve olası saldırganlarını işletmeye göre anlatmak`,`STRIDE ile basit bir tehdit modellemesi yapmak`],adimlar:[`Salı 15 Aralık 13.00–15.00: Oturum 1 — Süreçte güvenlik`,`Perşembe 17 Aralık 13.00–15.00: Oturum 2 — Bağlam ve tehdit resmi (SecureHub’ı STRIDE ile tehdit modelleme)`,`Sınav reposunu klonla, README.md ile sistemi başlat`,`case/UPPDRAG.md, case/VERKSAMHET.md ve case/HOTBILD.md dosyalarını oku`,`İnceleme modelinin 1. ve 2. adımı: sistem ne yapıyor, kim kullanıyor, ne korunmalı, en gerçekçi tehditler (kendi cümlelerinle yaz)`],sonuc:[`Vaka için kendi cümlelerinle notlar (RAPPORT.md’de sonra kullanılacak). Bu hafta teslim yok.`],notlar:[`Noel tatili 21 Aralık – 3 Ocak: bu haftadan sonra ders yok. Sınav vakası şimdiden dağıtıldı.`,`Rapor: RAPPORT.md, pazar 24 Ocak 23.59 (repoya push).`,`Bu Granskningsrapporten sınavı, Secure Coding sınavından (13 Aralık) ayrıdır.`],tarihler:[{tarih:`Salı 15 Aralık · 13.00–15.00`,ne:`Oturum 1 — Süreçte güvenlik`},{tarih:`Perşembe 17 Aralık · 13.00–15.00`,ne:`Oturum 2 — Bağlam ve tehdit resmi`},{tarih:`21 Aralık – 3 Ocak`,ne:`Jullov (Noel tatili): ders yok`},{tarih:`Pazar 24 Ocak · 23.59`,ne:`Granskningsrapporten (RAPPORT.md) teslimi`}],kaynaklar:[{tur:`disco`,yol:`/workspace/disco/curriculum-map.md`,tarih:`2026-12-03`,not:`Modül başlığı. Disco sayfalarının kaynakları ayrıca listelidir.`}],modul:`Vecka 13 — Säkerhet i processen och hotbild`,icerik:[{tip:`metin`,baslik:`Modül / Module (haritadan)`,sv:`Säkerhet i processen och hotbild`,tr:`Süreçte güvenlik ve tehdit resmi`}],gorevler:[{ad:`Oturum 2 alıştırması: SecureHub’ı STRIDE ile tehdit modelle`,tarih:`2026-12-17`,teslim:`yok`,durum:`Teslim yok`},{ad:`Sınav vakası: Kom igång (notlar)`,teslim:`yok`,durum:`Bu hafta veya Noel tatilinde; teslim yok`},{ad:`Granskningsrapporten: RAPPORT.md`,tarih:`2027-01-24 23:59`,teslim:`github`,durum:`Pazar 24 Ocak 23.59, repoya push`}],eksik:!0,eksikChip:`Sonunu Disco’da kontrol et`,eksikNot:`Uppgifter ve Examination sayfalarının sonu kesik olabilir. Kalanını Disco’da kontrol et.`},{id:`cyber-v14`,kurs:`cyber`,sinavBagi:[],donem:`Delkurs 3 — Säkra utvecklingsprocesser`,sira:14,baslik:`Disco V14 — Güvenli kod incelemesi ve otomasyon`,baslikOrijinal:`Vecka 14 — Säker kodgranskning och automatisering`,ozet:`Kendi yazmadığın kodu kontrol listesiyle incelemek; araçların (statik analiz, bağımlılık taraması, secret scanning, AI inceleme) bulduğu ve kaçırdığı şeyler; CI ve branch protection.`,hedefler:[`Güvenli kod incelemesinin ilkelerini ve neyin arandığını açıklamak`,`Kontrol listesiyle (AI kodu dahil) kendi yazmadığın kodu incelemek`,`Bağımlılık taraması gibi araçları kullanmak; araçların neyi bulup neyi kaçırdığını açıklamak`,`Araç ve AI bulgularının neden her zaman insan tarafından değerlendirilmesi gerektiğini açıklamak`,`CI ve branch protection’ın güvenlik kontrollerini akışa nasıl yerleştirdiğini anlatmak`],adimlar:[`Salı 5 Ocak 13.00–15.00: Oturum 3 — Güvenli kod incelemesi`,`Perşembe 7 Ocak 13.00–15.00: Oturum 4 — Lab: İncele ve otomatikleştir (SecureHub)`,`Vakada 3. adım: kodu ve yapılandırmayı oturum 3’teki kontrol listesiyle gözden geçir`,`npm audit çalıştır; sonucun bu sistem için ne anlama geldiğini düşün`,`Sistemi yerelde test edip bulduklarını doğrula`,`Her bulguyu RAPPORT.md’de 4. bölümün altına yaz (nerede + kısa açıklama)`],sonuc:[`RAPPORT.md 4. bölümde bulgular: sorunun yeri ve kısa açıklama. Değerlendirme gelecek hafta. Bu hafta teslim yok.`],notlar:[`Rapor: RAPPORT.md, pazar 24 Ocak 23.59 (repoya push).`,`Bu Granskningsrapporten sınavı, Secure Coding sınavından (13 Aralık) ayrıdır.`],tarihler:[{tarih:`Salı 5 Ocak · 13.00–15.00`,ne:`Oturum 3 — Güvenli kod incelemesi`},{tarih:`Perşembe 7 Ocak · 13.00–15.00`,ne:`Oturum 4 — Lab: İncele ve otomatikleştir`},{tarih:`Pazar 24 Ocak · 23.59`,ne:`Granskningsrapporten (RAPPORT.md) teslimi`}],kaynaklar:[{tur:`disco`,yol:`/workspace/disco/curriculum-map.md`,tarih:`2026-12-03`,not:`Modül başlığı. Disco sayfalarının kaynakları ayrıca listelidir.`}],modul:`Vecka 14 — Säker kodgranskning och automatisering`,icerik:[{tip:`metin`,baslik:`Modül / Module (haritadan)`,sv:`Säker kodgranskning och automatisering`,tr:`Güvenli kod incelemesi ve otomasyon`}],gorevler:[{ad:`Oturum 4 labı: SecureHub’ı incele`,tarih:`2027-01-07`,teslim:`yok`,durum:`Teslim yok`},{ad:`Sınav vakası: Granska (RAPPORT.md 4. bölüm)`,teslim:`yok`,durum:`Bu hafta teslim yok`},{ad:`Granskningsrapporten: RAPPORT.md`,tarih:`2027-01-24 23:59`,teslim:`github`,durum:`Pazar 24 Ocak 23.59, repoya push`}],eksik:!0,eksikChip:`Sonunu Disco’da kontrol et`,eksikNot:`Uppgifter sayfasının sonu kesik olabilir. Kalanını Disco’da kontrol et.`},{id:`cyber-v15`,kurs:`cyber`,sinavBagi:[],donem:`Delkurs 3 — Säkra utvecklingsprocesser`,sira:15,baslik:`Disco V15 — Risk değerlendirmesi ve önceliklendirme`,baslikOrijinal:`Vecka 15 — Riskbedömning och prioritering`,ozet:`Bulgudan önceliklendirmeye: inceleme modelinin 4. adımı. Riski olasılık ve sonuca göre değerlendir, risk matrisi kullan; aynı açık işletmeye ve tehdit resmine göre farklı öncelik alabilir. Çözüm öner ve nasıl doğrulanacağını anlat.`,hedefler:[`Riski olasılık ve sonuca göre değerlendirmek ve risk matrisi kullanmak`,`Aynı açığın işletmeye ve tehdit resmine göre neden farklı öncelik alabileceğini açıklamak`,`Bulguları verilen bir tehdit resmine göre önceliklendirmek ve önceliklendirmeyi gerekçelendirmek`,`Çözümler önermek ve bunların nasıl doğrulanabileceğini anlatmak (ör. testlerle)`],adimlar:[`Salı 12 Ocak 13.00–15.00: Oturum 5 — Risk değerlendirmesi`,`Perşembe 14 Ocak 13.00–15.00: Oturum 6 — Lab: Önceliklendir ve doğrula`,`RAPPORT.md 4. bölümdeki her bulgu için olasılık, sonuç ve önceliği doldur (işletmeye ve tehdit resmine göre gerekçeli)`,`Önerilen çözümü ve nasıl doğrulanacağını yaz; bulguları önceliğe göre sırala`,`5. bölümdeki risk kaydını doldur; ciddi görünüp bu klinik için düşük risk olanları 7. bölüme nedenleriyle yaz`],sonuc:[`RAPPORT.md 4. bölümde önceliklendirilmiş bulgular, 5. bölümde risk kaydı. Bu hafta teslim yok; RAPPORT.md doldurulmaya devam eder.`],notlar:[`Bu hafta teslim yok.`,`Rapor: RAPPORT.md, pazar 24 Ocak 23.59 (repoya push).`],tarihler:[{tarih:`Salı 12 Ocak · 13.00–15.00`,ne:`Oturum 5 — Risk değerlendirmesi`},{tarih:`Perşembe 14 Ocak · 13.00–15.00`,ne:`Oturum 6 — Lab: Önceliklendir ve doğrula`},{tarih:`Bu hafta`,ne:`Teslim yok — RAPPORT.md doldurulmaya devam eder`},{tarih:`Pazar 24 Ocak · 23.59`,ne:`Granskningsrapporten (RAPPORT.md) teslimi`}],kaynaklar:[{tur:`disco`,yol:`/workspace/disco/curriculum-map.md`,tarih:`2026-12-03`,not:`Modül başlığı. Disco sayfalarının kaynakları ayrıca listelidir.`}],modul:`Vecka 15 — Riskbedömning och prioritering`,gorevler:[{ad:`Oturum 6 labı: SecureHub’ı önceliklendir`,tarih:`2027-01-14`,teslim:`yok`,durum:`Teslim yok`},{ad:`Sınav vakası: Önceliklendir (RAPPORT.md 4, 5 ve 7. bölümler)`,teslim:`yok`,durum:`Bu hafta teslim yok`}]},{id:`cyber-v16`,kurs:`cyber`,sinavBagi:[],donem:`Delkurs 3 — Säkra utvecklingsprocesser`,sira:16,baslik:`Disco V16 — İletişim ve inceleme raporu`,baslikOrijinal:`Vecka 16 — Kommunicera och granskningsrapporten`,ozet:`Son hafta: ekibi harekete geçirmek. İnceleme modelinin 5. adımı: bulguları bir geliştiricinin anlayıp hemen harekete geçebileceği şekilde yazmak; AI’ın formüle ettiği bulguları incelemek. Son oturumda karşılıklı taslak incelemesi ve raporu bitirme.`,hedefler:[`Bir bulguyu ne, nerede, risk, çözüm ve doğrulama ile yazmak`,`Dili, bir geliştirme ekibi hemen harekete geçebilecek şekilde uyarlamak`,`AI’ın formüle ettiği bulguları inceleyip iyileştirmek`,`Bir inceleme raporu hakkında yapıcı geri bildirim vermek ve almak`],adimlar:[`Salı 19 Ocak 13.00–15.00: Oturum 7 — Ekibe iletmek`,`Perşembe 21 Ocak 13.00–15.00: Oturum 8 — Granskningsrapporten (karşılıklı taslak incelemesi)`,`4. bölümdeki bulguları 7. oturumda öğrendiklerinle gözden geçir`,`1. bölümdeki özeti yaz: ekibin önce yapması gereken üç şey ve nedeni`,`2, 3 ve 6. bölümleri doldur; taslağı 8. oturuma getir`,`Geri bildirime göre raporu bitir ve en geç pazar günü pushla`],sonuc:[`Tam Granskningsrapporten (RAPPORT.md), repoya pushlanmış. Son teslim pazar 24 Ocak 23.59.`],notlar:[`8. oturuma katılamazsan, taslağını okuması için bir sınıf arkadaşından rica et.`],tarihler:[{tarih:`Salı 19 Ocak · 13.00–15.00`,ne:`Oturum 7 — Ekibe iletmek`},{tarih:`Perşembe 21 Ocak · 13.00–15.00`,ne:`Oturum 8 — Granskningsrapporten`},{tarih:`Pazar 24 Ocak · 23.59`,ne:`Son teslim: RAPPORT.md, repoya push`}],kaynaklar:[{tur:`disco`,yol:`/workspace/disco/curriculum-map.md`,tarih:`2026-12-03`,not:`Modül başlığı. Disco sayfalarının kaynakları ayrıca listelidir.`}],modul:`Vecka 16 — Kommunicera och granskningsrapporten`,gorevler:[{ad:`Oturum 7 alıştırması: Anlaşılmaz bulguları yeniden yaz`,tarih:`2027-01-19`,teslim:`yok`,durum:`Teslim yok`},{ad:`Granskningsrapporten: RAPPORT.md`,tarih:`2027-01-24 23:59`,teslim:`github`,durum:`Pazar 24 Ocak 23.59, repoya push`}]}].map(Ce),Re=[{id:`ai-m1`,kurs:`ai-native`,sira:1,baslik:`Modül 1 — AI-native geliştirmeye giriş`,baslikOrijinal:`Intro till AI-native utveckling`,ozet:`AI-native geliştirmeye giriş, prompt tasarımı, bağlam yönetimi ve Promptlaboratorium. Disco metni birebir eklendi.`,hedefler:[],adimlar:[],sonuc:[],sinavBagi:[],notlar:[`Kaynak: Disco müfredat haritası, 3 Aralık 2026.`],kaynaklar:[{tur:`disco`,yol:`/workspace/disco/curriculum-map.md`,tarih:`2026-12-03`,url:`https://technigo.disco.co/p/fall-2026-ai-native-development/curriculum/overview`,not:`Modül yapısı. Tam metin bekleniyor.`}],modul:`Intro till AI-native utveckling`,donem:`Delkurs 1`,icerik:[{tip:`metin`,baslik:`Modül / Module (haritadan)`,sv:`Intro till AI-native utveckling. Fullständig lektionstext är inte hämtad ännu.`,tr:`AI-native geliştirmeye giriş. Tam ders metni henüz çekilmedi.`},{tip:`metin`,baslik:`İçerik maddeleri / Innehåll (curriculum-map)`,sv:`- Promptdesign
- Promptlaboratorium
- Video: Why AI Fails
- Video: Weak vs Strong Prompt`,tr:`- Prompt tasarımı
- Prompt laboratuvarı
- Video: Why AI Fails (Yapay zeka neden başarısız olur)
- Video: Weak vs Strong Prompt (Zayıf ve güçlü prompt)`}],gorevler:[],eksik:!0,eksikNot:`TODO: kaynak yok — Disco’daki tam ders metni, videolar ve ödev yönergeleri henüz çekilmedi.`},{id:`ai-m2`,kurs:`ai-native`,sira:2,baslik:`Modül 2 — Geliştirme problemlerini yapılandırma`,baslikOrijinal:`Strukturera utvecklingsproblem`,ozet:`Geliştirme problemlerini yapılandırma. Tam ders metni henüz çekilmedi.`,hedefler:[],adimlar:[],sonuc:[],sinavBagi:[],notlar:[`Kaynak: Disco müfredat haritası, 3 Aralık 2026.`],kaynaklar:[{tur:`disco`,yol:`/workspace/disco/curriculum-map.md`,tarih:`2026-12-03`,url:`https://technigo.disco.co/p/fall-2026-ai-native-development/curriculum/overview`,not:`Modül yapısı. Tam metin bekleniyor.`}],modul:`Strukturera utvecklingsproblem`,donem:`Delkurs 1`,icerik:[{tip:`metin`,baslik:`Modül / Module (haritadan)`,sv:`Strukturera utvecklingsproblem. Fullständig lektionstext är inte hämtad ännu.`,tr:`Geliştirme problemlerini yapılandırma. Tam ders metni henüz çekilmedi.`}],gorevler:[],eksik:!0,eksikNot:`TODO: kaynak yok — Disco’daki tam ders metni, videolar ve ödev yönergeleri henüz çekilmedi.`},{id:`ai-m3`,kurs:`ai-native`,sira:3,baslik:`Modül 3 — Spec odaklı geliştirme`,baslikOrijinal:`Spec-driven development`,ozet:`Spec odaklı geliştirme. Tam ders metni henüz çekilmedi.`,hedefler:[],adimlar:[],sonuc:[],sinavBagi:[],notlar:[`Kaynak: Disco müfredat haritası, 3 Aralık 2026.`],kaynaklar:[{tur:`disco`,yol:`/workspace/disco/curriculum-map.md`,tarih:`2026-12-03`,url:`https://technigo.disco.co/p/fall-2026-ai-native-development/curriculum/overview`,not:`Modül yapısı. Tam metin bekleniyor.`}],modul:`Spec-driven development`,donem:`Delkurs 1`,icerik:[{tip:`metin`,baslik:`Modül / Module (haritadan)`,sv:`Spec-driven development. Fullständig lektionstext är inte hämtad ännu.`,tr:`Spec odaklı geliştirme. Tam ders metni henüz çekilmedi.`}],gorevler:[],eksik:!0,eksikNot:`TODO: kaynak yok — Disco’daki tam ders metni, videolar ve ödev yönergeleri henüz çekilmedi.`},{id:`ai-m4`,kurs:`ai-native`,sira:4,baslik:`Modül 4 — SDD derinleşme ve AI destekli kod üretimi ile yeniden düzenleme`,baslikOrijinal:`SDD fördjupning & AI-stödd kodgenerering och refaktorering`,ozet:`SDD derinleşme ve AI destekli kod üretimi ile yeniden düzenleme. Tam ders metni henüz çekilmedi.`,hedefler:[],adimlar:[],sonuc:[],sinavBagi:[],notlar:[`Kaynak: Disco müfredat haritası, 3 Aralık 2026.`],kaynaklar:[{tur:`disco`,yol:`/workspace/disco/curriculum-map.md`,tarih:`2026-12-03`,url:`https://technigo.disco.co/p/fall-2026-ai-native-development/curriculum/overview`,not:`Modül yapısı. Tam metin bekleniyor.`}],modul:`SDD fördjupning & AI-stödd kodgenerering och refaktorering`,donem:`Delkurs 1`,icerik:[{tip:`metin`,baslik:`Modül / Module (haritadan)`,sv:`SDD fördjupning & AI-stödd kodgenerering och refaktorering. Fullständig lektionstext är inte hämtad ännu.`,tr:`SDD derinleşme ve AI destekli kod üretimi ile yeniden düzenleme. Tam ders metni henüz çekilmedi.`}],gorevler:[],eksik:!0,eksikNot:`TODO: kaynak yok — Disco’daki tam ders metni, videolar ve ödev yönergeleri henüz çekilmedi.`},{id:`ai-m5`,kurs:`ai-native`,sira:5,baslik:`Modül 5 — Test, hata ayıklama ve dokümantasyon`,baslikOrijinal:`Testning, felsökning och dokumentation`,ozet:`Test, hata ayıklama ve dokümantasyon. Tam ders metni henüz çekilmedi.`,hedefler:[],adimlar:[],sonuc:[],sinavBagi:[],notlar:[`Kaynak: Disco müfredat haritası, 3 Aralık 2026.`],kaynaklar:[{tur:`disco`,yol:`/workspace/disco/curriculum-map.md`,tarih:`2026-12-03`,url:`https://technigo.disco.co/p/fall-2026-ai-native-development/curriculum/overview`,not:`Modül yapısı. Tam metin bekleniyor.`}],modul:`Testning, felsökning och dokumentation`,donem:`Delkurs 1`,icerik:[{tip:`metin`,baslik:`Modül / Module (haritadan)`,sv:`Testning, felsökning och dokumentation. Fullständig lektionstext är inte hämtad ännu.`,tr:`Test, hata ayıklama ve dokümantasyon. Tam ders metni henüz çekilmedi.`}],gorevler:[],eksik:!0,eksikNot:`TODO: kaynak yok — Disco’daki tam ders metni, videolar ve ödev yönergeleri henüz çekilmedi.`},{id:`ai-m6`,kurs:`ai-native`,sira:6,baslik:`Modül 6 — Ajanlı geliştirme`,baslikOrijinal:`Agentic Development`,ozet:`Ajanlı geliştirme. Tam ders metni henüz çekilmedi.`,hedefler:[],adimlar:[],sonuc:[],sinavBagi:[],notlar:[`Kaynak: Disco müfredat haritası, 3 Aralık 2026.`,`KURS-OZET’teki “Deep dives: Agentic Development” başlığı bu resmi modüllere karşılık gelir. Ayrı bir deadline yok.`],kaynaklar:[{tur:`disco`,yol:`/workspace/disco/curriculum-map.md`,tarih:`2026-12-03`,url:`https://technigo.disco.co/p/fall-2026-ai-native-development/curriculum/overview`,not:`Modül yapısı. Tam metin bekleniyor.`}],modul:`Agentic Development`,donem:`Delkurs 1`,icerik:[{tip:`metin`,baslik:`Modül / Module (haritadan)`,sv:`Agentic Development. Fullständig lektionstext är inte hämtad ännu.`,tr:`Ajanlı geliştirme. Tam ders metni henüz çekilmedi.`}],gorevler:[],eksik:!0,eksikNot:`TODO: kaynak yok — Disco’daki tam ders metni, videolar ve ödev yönergeleri henüz çekilmedi.`},{id:`ai-m7`,kurs:`ai-native`,sira:7,baslik:`Modül 7 — Ajanlı geliştirme — derinleşme`,baslikOrijinal:`Agentic Development fördjupning`,ozet:`Ajanlı geliştirme — derinleşme. Tam ders metni henüz çekilmedi.`,hedefler:[],adimlar:[],sonuc:[],sinavBagi:[],notlar:[`Kaynak: Disco müfredat haritası, 3 Aralık 2026.`,`KURS-OZET’teki “Deep dives: Agentic Development” başlığı bu resmi modüllere karşılık gelir. Ayrı bir deadline yok.`],kaynaklar:[{tur:`disco`,yol:`/workspace/disco/curriculum-map.md`,tarih:`2026-12-03`,url:`https://technigo.disco.co/p/fall-2026-ai-native-development/curriculum/overview`,not:`Modül yapısı. Tam metin bekleniyor.`}],modul:`Agentic Development fördjupning`,donem:`Delkurs 1`,icerik:[{tip:`metin`,baslik:`Modül / Module (haritadan)`,sv:`Agentic Development fördjupning. Fullständig lektionstext är inte hämtad ännu.`,tr:`Ajanlı geliştirme — derinleşme. Tam ders metni henüz çekilmedi.`}],gorevler:[],eksik:!0,eksikNot:`TODO: kaynak yok — Disco’daki tam ders metni, videolar ve ödev yönergeleri henüz çekilmedi.`},{id:`ai-m8`,kurs:`ai-native`,sira:8,baslik:`Modül 8 — Takım iş akışlarında AI`,baslikOrijinal:`AI i teamets arbetsflöden`,ozet:`Takım iş akışlarında AI. Tam ders metni henüz çekilmedi.`,hedefler:[],adimlar:[],sonuc:[],sinavBagi:[],notlar:[`Kaynak: Disco müfredat haritası, 3 Aralık 2026.`,`KURS-OZET.md: Disco teslimi (GitHub link + bireysel .md) 13 Kas 23:59 — geçti, Disco’da teyit et.`,`Slack #ai-native-grupp-8, 19 Kas 2026: Matilda, grubun demo kaydını aynı teslim yerine yüklemesini istedi.`],kaynaklar:[{tur:`disco`,yol:`/workspace/disco/curriculum-map.md`,tarih:`2026-12-03`,url:`https://technigo.disco.co/p/fall-2026-ai-native-development/curriculum/overview`,not:`Modül yapısı. Tam metin bekleniyor.`}],modul:`AI i teamets arbetsflöden`,donem:`Delkurs 1`,icerik:[{tip:`metin`,baslik:`Modül / Module (haritadan)`,sv:`AI i teamets arbetsflöden. Fullständig lektionstext är inte hämtad ännu.`,tr:`Takım iş akışlarında AI. Tam ders metni henüz çekilmedi.`},{tip:`metin`,baslik:`İçerik maddeleri / Innehåll (curriculum-map)`,sv:`- Examination inlämning: GitHub-länk + individuella redovisningen
- Utvärdering delkurs 1`,tr:`- Sınav teslimi: GitHub bağlantısı + bireysel rapor
- Delkurs 1 değerlendirmesi`}],gorevler:[{ad:`Examination: GitHub-länk + individuella redovisningen`,tarih:`2026-11-13`,teslim:`disco`,durum:`KURS-OZET: 13 Kas 23:59, teyit et`},{ad:`Utvärdering delkurs 1`,tarih:void 0,teslim:`disco`,durum:`Harita maddesi; tarih yok`},{ad:`Grupp 8 demo kaydı yükleme`,tarih:`2026-11-19`,teslim:`disco`,durum:`Matilda isteği — durum teyit edilmeli`}],eksik:!0,eksikNot:`TODO: kaynak yok — Disco’daki tam ders metni, videolar ve ödev yönergeleri henüz çekilmedi.`},{id:`ai-m9`,kurs:`ai-native`,sira:9,baslik:`Modül 9 — Risk değerlendirmesi`,baslikOrijinal:`Riskbedömning`,ozet:`Risk değerlendirmesi. Tam ders metni henüz çekilmedi.`,hedefler:[],adimlar:[],sonuc:[],sinavBagi:[],notlar:[`Kaynak: Disco müfredat haritası, 3 Aralık 2026.`,`Disco: Delkurs 2 bu modülle 16 Kas 2026’da açıldı.`],kaynaklar:[{tur:`disco`,yol:`/workspace/disco/curriculum-map.md`,tarih:`2026-12-03`,url:`https://technigo.disco.co/p/fall-2026-ai-native-development/curriculum/overview`,not:`Modül yapısı. Tam metin bekleniyor.`}],modul:`Riskbedömning`,donem:`Delkurs 2`,icerik:[{tip:`metin`,baslik:`Modül / Module (haritadan)`,sv:`Riskbedömning. Fullständig lektionstext är inte hämtad ännu.`,tr:`Risk değerlendirmesi. Tam ders metni henüz çekilmedi.`},{tip:`metin`,baslik:`İçerik maddeleri / Innehåll (curriculum-map)`,sv:`- Riskbedömning och datasäkerhet
- Prompt injection och cybersäkerhet
- Deep dives
- PROJECT BRIEF Examination i delkurs 2 — granska Mina kursresultat`,tr:`- Risk değerlendirmesi ve veri güvenliği
- Prompt enjeksiyonu ve siber güvenlik
- Derinleşmeler
- PROJE BRİFİ Delkurs 2 sınavı — Mina kursresultat’ı incele`}],gorevler:[{ad:`PROJECT BRIEF: Examination i delkurs 2 — Mina kursresultat`,tarih:`2026-12-13`,teslim:`disco`,durum:`Yönerge metni henüz yok`}],eksik:!0,eksikNot:`TODO: kaynak yok — Eklenen: Prompt injection, Riskbedömning (veri güvenliği), Mina Kursresultat özeti (tam brief yakalanmadı). Eksik: M9 giriş, deep-dive’lar ve tam Mina Kursresultat yönergesi/zip.`},{id:`ai-m10`,kurs:`ai-native`,sira:10,baslik:`Modül 10 — Kalite incelemesi`,baslikOrijinal:`Kvalitetsgranskning`,ozet:`Kalite incelemesi. Tam ders metni henüz çekilmedi.`,hedefler:[],adimlar:[],sonuc:[],sinavBagi:[],notlar:[`Kaynak: Disco müfredat haritası, 3 Aralık 2026.`,`Slack, Sebastian Berglönn, 20 Kas 2026: ertesi hafta kalite incelemesi; önerilen konuşma https://www.youtube.com/watch?v=O_zcc6Xl12g`],kaynaklar:[{tur:`disco`,yol:`/workspace/disco/curriculum-map.md`,tarih:`2026-12-03`,url:`https://technigo.disco.co/p/fall-2026-ai-native-development/curriculum/overview`,not:`Modül yapısı. Tam metin bekleniyor.`}],modul:`Kvalitetsgranskning`,donem:`Delkurs 2`,icerik:[{tip:`metin`,baslik:`Modül / Module (haritadan)`,sv:`Kvalitetsgranskning. Fullständig lektionstext är inte hämtad ännu.`,tr:`Kalite incelemesi. Tam ders metni henüz çekilmedi.`},{tip:`metin`,baslik:`İçerik maddeleri / Innehåll (curriculum-map)`,sv:`- Beteendegranskning, testprinciper och verifiering
- Konsekventa kvalitetskontroller
- Deep dives`,tr:`- Davranış incelemesi, test ilkeleri ve doğrulama
- Tutarlı kalite kontrolleri
- Derinleşmeler`}],gorevler:[],eksik:!0,eksikNot:`TODO: kaynak yok — Disco’daki tam ders metni, videolar ve ödev yönergeleri henüz çekilmedi.`},{id:`ai-m11`,kurs:`ai-native`,sira:11,baslik:`Modül 11 — Etik ve hukuki boyutlar`,baslikOrijinal:`Etiska och juridiska aspekter`,ozet:`Etik ve hukuki boyutlar. Tam ders metni henüz çekilmedi.`,hedefler:[],adimlar:[],sonuc:[],sinavBagi:[],notlar:[`Kaynak: Disco müfredat haritası, 3 Aralık 2026.`],kaynaklar:[{tur:`disco`,yol:`/workspace/disco/curriculum-map.md`,tarih:`2026-12-03`,url:`https://technigo.disco.co/p/fall-2026-ai-native-development/curriculum/overview`,not:`Modül yapısı. Tam metin bekleniyor.`}],modul:`Etiska och juridiska aspekter`,donem:`Delkurs 2`,icerik:[{tip:`metin`,baslik:`Modül / Module (haritadan)`,sv:`Etiska och juridiska aspekter. Fullständig lektionstext är inte hämtad ännu.`,tr:`Etik ve hukuki boyutlar. Tam ders metni henüz çekilmedi.`},{tip:`metin`,baslik:`İçerik maddeleri / Innehåll (curriculum-map)`,sv:`- Etik, juridik
- Responsible AI`,tr:`- Etik, hukuk
- Sorumlu yapay zeka (Responsible AI)`}],gorevler:[],eksik:!0,eksikNot:`TODO: kaynak yok — Disco’daki tam ders metni, videolar ve ödev yönergeleri henüz çekilmedi.`},{id:`ai-m12`,kurs:`ai-native`,sira:12,baslik:`Modül 12 — Kapanış`,baslikOrijinal:`Wrap-up`,ozet:`Kapanış. Tam ders metni henüz çekilmedi.`,hedefler:[],adimlar:[],sonuc:[],sinavBagi:[],notlar:[`Kaynak: Disco müfredat haritası, 3 Aralık 2026.`,`Kurs sınavı teslimi “Mina Kursresultat”. Teslim tarihi ve diploma bilgisi Disco metninde; henüz çekilmedi.`],kaynaklar:[{tur:`disco`,yol:`/workspace/disco/curriculum-map.md`,tarih:`2026-12-03`,url:`https://technigo.disco.co/p/fall-2026-ai-native-development/curriculum/overview`,not:`Modül yapısı. Tam metin bekleniyor.`}],modul:`Wrap-up`,donem:`Delkurs 2`,icerik:[{tip:`metin`,baslik:`Modül / Module (haritadan)`,sv:`Wrap-up. Fullständig lektionstext är inte hämtad ännu.`,tr:`Kapanış. Tam ders metni henüz çekilmedi.`},{tip:`metin`,baslik:`İçerik maddeleri / Innehåll (curriculum-map)`,sv:`- Handledning och Q&A
- Avslutning
- ASSIGNMENT Inlämning kursexamination "Mina Kursresultat"`,tr:`- Rehberlik ve soru-cevap
- Kapanış
- ÖDEV: Kurs sınavı teslimi “Mina Kursresultat”`}],gorevler:[{ad:`Inlämning kursexamination “Mina Kursresultat”`,tarih:void 0,teslim:`disco`,durum:`TODO: kaynak yok — tarih ve yönerge metni yok`}],eksik:!0,eksikNot:`TODO: kaynak yok — Eklenen: Avslutning på delkursen. Eksik: M12 Handledning ve diğer ödev yönergeleri.`}].map(Ce),ze=[...Re,...be],Be=[...Le,...W,...ze];function Ve(e){return Be.find(t=>t.id===e)}function He(e,t){let n=e.steps.findIndex(e=>!t[e.id]);return n===-1?0:n}function Ue(){let{progress:e,toggleEmmaStep:t}=z(),n=e.emmaSteps,[r,i]=(0,f.useState)(F[0].id),a=F.find(e=>e.id===r)??F[0],[o,s]=(0,f.useState)(()=>Object.fromEntries(F.map(t=>[t.id,He(t,e.emmaSteps)]))),c=Math.min(o[a.id]??0,a.steps.length-1),l=a.steps[c],u=a.steps.filter(e=>n[e.id]).length,d=Math.round(u/a.steps.length*100),p=!!n[l.id],m=e=>s(t=>({...t,[a.id]:Math.max(0,Math.min(a.steps.length-1,e))}));return(0,R.jsxs)(`section`,{className:`e-cards`,"aria-label":`Adım adım kartlar`,children:[(0,R.jsx)(`h3`,{className:`e-cards-h`,children:`🃏 Adım adım kartlar`}),(0,R.jsxs)(`p`,{className:`g-small`,children:[`Her kart küçük bir adım. “Yaptım” işaretle: ilk işarette +`,5,` XP.`]}),(0,R.jsx)(`div`,{className:`e-tabs`,role:`tablist`,children:F.map(e=>{let t=e.steps.filter(e=>n[e.id]).length;return(0,R.jsxs)(`button`,{role:`tab`,"aria-selected":e.id===a.id,className:`e-tab ${e.id===a.id?`sel`:``} ${t===e.steps.length?`full`:``}`,onClick:()=>i(e.id),children:[(0,R.jsxs)(`span`,{children:[e.icon,` `,e.tr]}),(0,R.jsxs)(`small`,{children:[t,`/`,e.steps.length]})]},e.id)})}),(0,R.jsxs)(`div`,{className:`e-card`,children:[(0,R.jsxs)(`div`,{className:`e-top`,children:[(0,R.jsxs)(`span`,{children:[`Kart `,c+1,`/`,a.steps.length]}),(0,R.jsxs)(`span`,{children:[u,` yapıldı · +`,5,` XP`]})]}),(0,R.jsx)(`div`,{className:`g-prog`,children:(0,R.jsx)(`i`,{style:{width:`${d}%`}})}),(0,R.jsx)(`p`,{className:`e-sv`,children:a.sv}),a.thin?(0,R.jsxs)(`p`,{className:`e-warn`,children:[`⚠️ `,a.thin]}):null,(0,R.jsx)(`h4`,{className:`e-title`,children:l.title}),(0,R.jsxs)(`p`,{className:`e-goal`,children:[`🎯 `,l.goal]}),(0,R.jsx)(`p`,{className:`e-explain`,children:l.explain}),(0,R.jsxs)(`p`,{className:`e-hint`,children:[`💡 `,l.hint]}),l.last?(0,R.jsx)(`p`,{className:`e-last`,children:`📨 Kodunu DERS’e at, kontrol edeyim.`}):null,(0,R.jsxs)(`label`,{className:`e-did ${p?`on`:``}`,children:[(0,R.jsx)(`input`,{type:`checkbox`,checked:p,onChange:()=>t(l.id)}),(0,R.jsx)(`span`,{children:`Yaptım`})]}),(0,R.jsxs)(`div`,{className:`e-nav`,children:[(0,R.jsx)(`button`,{type:`button`,className:`g-btn g-ghost`,onClick:()=>m(c-1),disabled:c===0,children:`← Geri`}),(0,R.jsx)(`button`,{type:`button`,className:`g-btn`,onClick:()=>m(c+1),disabled:c===a.steps.length-1,children:`İleri →`})]}),(0,R.jsx)(`p`,{className:`e-honest`,children:a.honesty}),(0,R.jsxs)(`p`,{className:`e-src`,children:[`Kaynak: `,a.source]})]})]})}function We({item:e}){return(0,R.jsxs)(`span`,{className:`g-mission-links`,children:[(0,R.jsx)(c,{to:e.href,children:e.hrefLabel}),e.extraHref?(0,R.jsxs)(R.Fragment,{children:[` · `,(0,R.jsx)(c,{to:e.extraHref,children:e.extraHrefLabel})]}):null]})}function Ge({compact:e=!1}){let{progress:t,toggleEmmaCheck:n}=z(),r=t.emmaChecks,i=oe(r),a=N(r),o=M.length,s=Math.round(i/o*100);return(0,R.jsxs)(`div`,{className:`g-mission ${e?`compact`:``}`,children:[(0,R.jsxs)(`div`,{className:`g-ptitle`,children:[`🎯 `,re]}),(0,R.jsx)(`p`,{className:`g-small`,children:ie}),(0,R.jsx)(`div`,{className:`g-prog`,children:(0,R.jsx)(`i`,{style:{width:`${s}%`}})}),(0,R.jsxs)(`p`,{className:`g-small`,children:[i,`/`,o,` işaretli`,a?` · rozet kazandın`:` · her madde ilk işaretlemede +15 XP`,` · salıya kadar `,j]}),(0,R.jsx)(`ul`,{className:`g-mission-list`,children:M.map(t=>{let i=!!r[t.id];return(0,R.jsx)(`li`,{className:i?`on`:``,children:(0,R.jsxs)(`label`,{className:`g-mission-item`,children:[(0,R.jsx)(`input`,{type:`checkbox`,checked:i,onChange:()=>n(t.id)}),(0,R.jsxs)(`span`,{children:[(0,R.jsx)(`strong`,{children:t.tr}),(0,R.jsx)(`small`,{children:t.sv}),e?null:t.note?(0,R.jsx)(`small`,{children:t.note}):null,(0,R.jsx)(We,{item:t})]})]})},t.id)})}),e?(0,R.jsx)(c,{className:`g-btn`,to:`/oyun/gorev/emma-sali`,children:`Görevin ayrıntısı`}):(0,R.jsx)(`p`,{className:`g-small`,children:ae})]})}function Ke(){let{progress:e}=z(),t=N(e.emmaChecks);return(0,R.jsxs)(`div`,{className:`g-screen`,children:[(0,R.jsxs)(`p`,{className:`g-small`,children:[(0,R.jsx)(c,{to:`/oyun`,children:`← Oyun`}),` · `,(0,R.jsx)(c,{to:`/oyun/ogretmen/cyber`,children:`Cyber öğretmeni`}),` · `,(0,R.jsx)(c,{to:`/oyun/ogretmen/takvim`,children:`Takvim`})]}),(0,R.jsx)(`h2`,{children:re}),(0,R.jsxs)(`p`,{children:[`Emma’nın 3 Aralık slaytındaki maddeler. Kısa işaret listesi; her madde İsveççe ve Türkçe. Salıya kadar: `,j,`. Teslim: Pazar 13 Aralık.`]}),t?(0,R.jsx)(`div`,{className:`g-banner`,children:`Hepsi işaretli. Rozet: Emma Salı ödevleri.`}):(0,R.jsxs)(`p`,{className:`g-small`,children:[`Salı penceresinin sonu (sadece tarih; slaytta saat yok):`,` `,A.toLocaleString(`tr-SE`,{timeZone:`Europe/Stockholm`}),` `,`(Europe/Stockholm)`]}),(0,R.jsx)(Ge,{}),(0,R.jsx)(Ue,{})]})}var qe={acil:`acil`,onemli:`önemli`,kontrol:`kontrol et`,bitti:`teslim edildi`};function Je(){let{progress:e,resetAll:t}=z(),n=D(),r=O(),i=Math.round(e.completedLabs.length/B.length*100),a=V.filter(t=>{let n=e.examChecks[t.id]??[];return n.length===t.checklist.length&&n.every(Boolean)}).length,s=W.length+ze.length,l=e.completedDersler.length,u=[...W,...ze].filter(e=>e.eksik).length;return(0,R.jsxs)(`div`,{children:[(0,R.jsxs)(`section`,{className:`hero`,children:[(0,R.jsxs)(`h1`,{children:[`Türkçe Sınav Oyun Paneli`,(0,R.jsx)(`br`,{}),`Öğren → Oyna → Birlikte çöz`]}),(0,R.jsx)(`p`,{children:`Technigo Cyber (16 hafta) + AI Native (12 modül). Her resmi metnin yanında tam Türkçe çeviri var. Lab kalıpları Secure Coding sınavının provasıdır.`}),(0,R.jsxs)(`div`,{className:`countdown`,children:[`Cyber Secure Coding teslimi: `,(0,R.jsx)(`b`,{children:_(p)}),` · `,m]})]}),(0,R.jsxs)(`div`,{className:`eksik-banner`,role:`status`,children:[u,` derste Disco tam metni hâlâ eksik (işaretli: TODO: kaynak yok). Kurs planı / diploma sayfası da henüz çekilmedi — uydurma bilgi yok.`]}),(0,R.jsxs)(`div`,{className:`grid`,style:{marginBottom:`1rem`},children:[(0,R.jsxs)(`div`,{className:`card`,children:[(0,R.jsx)(`h3`,{children:`XP ve rozet`}),(0,R.jsx)(`p`,{children:(0,R.jsxs)(`strong`,{style:{color:`var(--accent2)`},children:[e.xp,` XP`]})}),(0,R.jsx)(`div`,{className:`meta`,children:e.badges.length===0?(0,R.jsx)(`span`,{className:`chip`,children:`Henüz rozet yok`}):e.badges.map(e=>(0,R.jsx)(`span`,{className:`chip accent`,children:e},e))}),(0,R.jsx)(`button`,{className:`btn ghost`,type:`button`,onClick:t,children:`İlerlemeyi sıfırla`})]}),(0,R.jsxs)(`div`,{className:`card`,children:[(0,R.jsx)(`h3`,{children:`Dersler`}),(0,R.jsxs)(`p`,{children:[l,`/`,s,` ders okundu`]}),(0,R.jsx)(`div`,{className:`progress-bar`,children:(0,R.jsx)(`i`,{style:{width:`${Math.round(l/s*100)}%`}})}),(0,R.jsx)(c,{className:`btn`,to:`/dersler/cyber-kursplan`,children:`Kursplan ve not`}),(0,R.jsx)(c,{className:`btn`,to:`/dersler`,children:`Derslere gir`})]}),(0,R.jsxs)(`div`,{className:`card`,children:[(0,R.jsx)(`h3`,{children:`Cyber lab kampanyası`}),(0,R.jsxs)(`p`,{children:[e.completedLabs.length,`/`,B.length,` seviye`]}),(0,R.jsx)(`div`,{className:`progress-bar`,children:(0,R.jsx)(`i`,{style:{width:`${i}%`}})}),(0,R.jsx)(c,{className:`btn`,to:`/cyber`,children:`Lab oyununa gir`})]}),(0,R.jsxs)(`div`,{className:`card`,children:[(0,R.jsx)(`h3`,{children:`Sınav A–E tahtası`}),(0,R.jsxs)(`p`,{children:[a,`/`,V.length,` alan checklist tamam`]}),(0,R.jsx)(c,{className:`btn`,to:`/sinav`,children:`Sınav tahtası`})]}),(0,R.jsxs)(`div`,{className:`card`,children:[(0,R.jsx)(`h3`,{children:`AI Native`}),(0,R.jsxs)(`p`,{children:[e.completedAi.length,`/3 kampanya · rapor checklist`]}),(0,R.jsx)(c,{className:`btn`,to:`/ai-native`,children:`AI Native oyunu`})]})]}),(0,R.jsx)(`div`,{className:`card`,style:{marginBottom:`1rem`},children:(0,R.jsx)(Ge,{})}),r.length>0?(0,R.jsxs)(`div`,{className:`card`,style:{marginBottom:`1rem`},children:[(0,R.jsx)(`h2`,{children:`Bugün / yaklaşan canlı oturumlar`}),(0,R.jsxs)(`p`,{className:`muted-line`,children:[`Yalnızca Slack’te tarihi görülen oturumlar. Sabit haftalık saat iddiası yok. Zoom: `,(0,R.jsx)(`a`,{href:v,children:v})]}),(0,R.jsx)(`div`,{className:`list`,children:r.map(e=>(0,R.jsxs)(`div`,{className:`row`,children:[(0,R.jsxs)(`div`,{children:[(0,R.jsx)(`strong`,{children:e.baslik}),(0,R.jsxs)(`p`,{style:{margin:`0.25rem 0 0`},children:[ee(e.tarih),e.saat?` · ${e.saat}`:``,` · `,e.kurs,e.konuk?` · ${e.konuk}`:``]})]}),(0,R.jsx)(`span`,{className:`chip accent`,children:`canlı`})]},e.id))})]}):null,(0,R.jsxs)(`div`,{className:`card`,style:{marginBottom:`1rem`},children:[(0,R.jsx)(`h2`,{children:`Acil görevler`}),(0,R.jsx)(`div`,{className:`list`,children:n.map(e=>(0,R.jsxs)(`div`,{className:`row`,children:[(0,R.jsxs)(`div`,{children:[(0,R.jsx)(`strong`,{children:e.title}),(0,R.jsxs)(`p`,{style:{margin:`0.25rem 0 0`},children:[e.course,` · `,e.due,` — `,e.note]}),e.href?(0,R.jsx)(c,{to:e.href,children:`Aç`}):null]}),(0,R.jsx)(`span`,{className:`chip ${e.status===`acil`?`danger`:e.status===`onemli`?`warn`:`accent`}`,children:qe[e.status]})]},e.id))})]}),(0,R.jsxs)(`div`,{className:`card`,children:[(0,R.jsx)(`h2`,{children:`Sınav milestoneları (yol gösterici, notu etkilemez)`}),(0,R.jsx)(`p`,{className:`muted-line`,children:`Kaynak: EXAMINATION.md — Rekommenderade milstolpar`}),(0,R.jsx)(`ul`,{className:`lesson-list`,children:w.map(e=>(0,R.jsxs)(`li`,{children:[`Hafta `,e.afterWeek,`: `,e.tr,(0,R.jsx)(`div`,{className:`muted-line`,children:e.sv})]},e.afterWeek))})]}),(0,R.jsxs)(`p`,{className:`footer-note`,children:[`Kaynaklar: Disco müfredat haritası (3 Ara 2026) · secure-coding-emma/labs · EXAMINATION.md · Slack #cyber-for-devs-fall-2026 ve #ai-native-development-fall-2026 ·`,o(`groupFolder`),`. Diploma / kurs bitiş belgesi henüz yok; uydurulmadı.`]})]})}var Ye={"lab-1:1":{n:`Authentication (autentisering) "Kimsin?" sorusudur, yani giriş yapmak. Authorization (auktorisering) "Bunu yapmaya hakkın var mı?" sorusudur.`,e:`Alice giriş yaptı (kimlik tamam). Ama /invoice/6 Bob'un faturası; Alice'in buna hakkı yok (yetki eksik).`,p:`Giriş yapmış biri bile başkasının verisine hakkı olmayabilir. Lab 1'de eksik olan yetki kontrolüydü.`,s:`Önce kimliği doğrula, sonra her kaynak için sunucuda yetkiyi ayrıca kontrol et. Admin için de kural bilinçli tanımlanır.`},"lab-1:2":{n:`IDOR (Broken Access Control): sunucu, istenen nesnenin (fatura) giriş yapana ait olup olmadığına bakmadan nesneyi verir.`,e:`Alice adres çubuğuna Bob'un fatura numarasını yazar ve sunucu "fatura var" diye gösterir.`,p:`ID'yi bilmek veya tahmin etmek yetki vermez; veri başkasına sızar.`,s:`Faturayı getirdikten sonra sunucuda sahip mi (veya admin mi) diye kontrol et; değilse 403/404 dön. Arayüzde linki gizlemek güvenlik değildir, çünkü API'yi doğrudan çağırabilirler.`,c:`const invoice = getInvoiceById(db, id);
// 1) sahip mi, ya da admin mi?
// 2) değilse 403/404 dön`},"lab-1:3":{n:`Export, birden fazla fatura ID'si alır. Risk: sadece ilk faturaya bakıp hepsini vermek veya sahip kimliğini client'ın (ownerUserId) göndermesine güvenmek.`,e:`Alice {1001, 2001} ister. 1001 kendisinin, 2001 Bob'un. Sadece ilkine bakılırsa Bob'un faturası da döner.`,p:`Listede tek bir yabancı fatura sızsa bile güvenlik özelliği bozulur.`,s:`Her faturayı tek tek yetkilendir, kimliği session'dan al (client'tan gelen ownerUserId'yi yok say).`},"lab-2:1":{n:`SQL injection: kullanıcı metni sorgunun yapısına karışırsa olur. Değerler parametre olarak gönderilir, ama ORDER BY'daki sütun adı parametre olamaz.`,e:`sort=title; DROP TABLE-- gibi bir girdi sorgunun yapısını bozmaya çalışır.`,p:`Yapıyı kullanıcı belirlerse sorgu onun istediğini yapar.`,s:`Allowlist kullan: sadece created_at, title, status kabul et; başka bir şey gelirse 400 dön. Tırnak kaçışı (escape) ORDER BY için yeterli değildir.`},"lab-2:2":{n:`XSS: yorum metni HTML olarak çalışırsa olur. Şablonda <%= %> metni kodlar (encode), <%- %> ham basar.`,e:`Yorum <img onerror=...> ise ve ham basılırsa tarayıcı bunu çalıştırır.`,p:`Sadece <script> silmek (blacklist) img onerror, svg ve event handler'ları kaçırır.`,s:`Bağlama göre output encoding yap: metni metin olarak bas (<%=). innerHTML ile göstermek XSS'i tarayıcıya taşır; kodlamayı sunucu yapmalı.`,c:`// güvenli: <%= comment %>
// tehlikeli: <%- comment %>`},"lab-3:1":{n:`Mass assignment / privilege abuse: client'tan gelen user_id'ye güvenmek.`,e:`Alice parola değiştirirken body'ye user_id=Bob yazar. Sunucu bunu okursa Bob'un parolası değişir.`,p:`Client sahte ID gönderebilir ve başka hesabı ele geçirebilir.`,s:`Hedef kullanıcıyı sunucu session'ından al (request.user.id). Body'deki user_id ve e-posta query parametresi gibi client verilerine güvenme.`},"lab-4:1":{n:`Parola hash'i, parolayı geri döndürülemeyen bir değere çevirip saklamaktır. SHA-256 hızlıdır ve kırmaya uygundur. Base64 sadece kodlamadır (encode), tersine çevrilir.`,e:`Saldırgan hızlı bir hash'e karşı çok sayıda parola tahminini hızla dener.`,p:`Veritabanı sızarsa zayıf hash parolaları açığa çıkarır.`,s:`Uygulamanın yerleşik güvenli hash'ini kullan (hashPassword / bcrypt). Kurs bcrypt kullanıyor.`},"lab-5:1":{n:`Secure by default: tehlikeli özellikler varsayılan KAPALI olmalı. Diagnostik, DIAGNOSTICS_ENABLED=true açıkça verilmeden 404 dönmeli.`,e:`Ayar yoksa /admin/diagnostics 404 verir. Environment production değil diye otomatik açılmaz.`,p:`"Production değilse aç" kuralı staging ve dev ortamlarında da sızıntıya yol açar.`,s:`Sadece DIAGNOSTICS_ENABLED === "true" (tam bu dizge) ile aç. Rol yetkisi ayrı bir kontroldür, enable bayrağı ayrı.`},"lab-6:1":{n:`Sahte çözüm belirtiyi gizler ama kök nedeni kapatmaz. Örnekler: UI'da gizlemek, sadece bir payload'ı engellemek, sadece ilk kaydı kontrol etmek.`,e:`Export'ta "ilk faturanın sahibine bak, hepsini ver" yaklaşımı.`,p:`Karışık ID listesinde yabancı faturalar sızar (fail open).`,s:`Her öğeyi kontrol et; biri yasaksa fail securely: isteği reddet, hiçbir şey verme.`},"lab-7:1":{n:`Hata yönetimi bir güvenlik kontrolüdür. Kullanıcı sadece "bir şeyler ters gitti" bilmeli; ayrıntı sunucu loguna gider.`,e:`500 yanıtında { error, message, stack } dönmek iç yolları ve hata mesajını dışarı verir.`,p:`Stack ve iç mesaj, saldırgana uygulama hakkında bilgi verir.`,s:`Client'a { error: "internal_error" } dön, sunucu logunda stack, mesaj ve path tut. Parola ve secret asla loglanmaz.`},"lab-8:1":{n:`EXAM_NOTES.md'de her alan için model: Identifiera, Påvisa, Åtgärda, Verifiera (Tanımla, Göster, Düzelt, Doğrula).`,e:`"Kök neden şu; şu testle gösterdim; şöyle düzelttim; pozitif ve negatif testler geçiyor; sınırım şu."`,p:`G ve VG için kısa teknik gerekçe istenir. "Düzelttim" demek yetmez.`,s:`Kök neden, PoC/test, düzeltme, pozitif ve negatif kanıt ve sınırı yaz. Commit sayısı notlanmaz.`},"ai-1:1":{n:`Ajana (AI) görev verirken iyi prompt: hedef, sınır, kabul kriteri ve yasaklar içerir. Belirsiz istek önce iş planına, sonra test edilebilir şartnameye çevrilir.`,e:`"Güzel yap" ölçülemez. "Şu fonksiyon şu girdiyle şunu dönsün, şu dosyalara dokunma, şu testler geçsin" ölçülebilir.`,p:`Ölçülemeyen istekte ajan sapar. Uzun prompt net demek değildir.`,s:`Net hedef + sınır + nasıl doğrulanacağını yaz.`},"ai-2:1":{n:`Bireysel .md raporu Disco'ya yüklenir. Takım reposuna konmaz ve PR'dan linklenmez.`,e:`Zincir: kabul kriteri, AI talimatı, kod, otomatik test (happy path + error path). Rapor bu zinciri kanıtlar.`,p:`Resmi teslim alanı Disco'dur. Slack'e yapıştırmak teslim sayılmaz.`,s:`Raporu Disco'daki teslim alanına yükle.`},"ai-3:1":{n:`G için 8 kriter gerekir. VG için ek olarak alternatif karşılaştırması, risk testi ve ölçülmüş süreç iyileştirmesi gerekir.`,e:`Daha fazla test yazmak VG yapmaz; test sayısı notu belirlemez.`,p:`AI kullanımı bekleniyor. Her şeyi açıklayabilmelisin.`,s:`G'yi tamamla, sonra alternatif/risk/süreç üçlüsünü ekle.`},"def-a1":{n:`İlk fatura kontrolü yetmez: listedeki diğer ID'ler kontrol edilmeden döner.`,e:`{1001, 2001} isteğinde sadece 1001'e bakılırsa 2001 (Bob'un) de sızar.`,p:`Bu "fail open" davranıştır.`,s:`Her ID'yi tek tek yetkilendir; biri yetkisizse hiçbir şey verme.`},"def-a2":{n:`ownerUserId body'den okunmamalı. Body client'ın kontrolündedir.`,e:`Alice body'ye ownerUserId=Bob yazabilir.`,p:`Client kimliği sahteleyebilir. Session güvenilir kaynaktır.`,s:`Kimliği session'dan (request.user) al, body'dekini yok say.`},"def-b1":{n:`SQL'de değerler bind (parametre) edilir, ama sütun adı bir değer değil tanımlayıcıdır.`,e:`ORDER BY title: "title" bir sütun adıdır, parametre ile verilemez.`,p:`Bu yüzden sort değerini kullanıcı belirlerse sorgu yapısı bozulabilir.`,s:`Allowlist kullan (created_at, title, status; asc, desc).`},"def-c1":{n:`SHA-256 parola saklamak için yeterli değil: hızlıdır.`,e:`Hızlı hash çok sayıda tahmini ucuz yapar.`,p:`Veritabanı sızarsa parolalar tahmin edilerek bulunabilir.`,s:`bcrypt gibi yavaş, salt'lı bir parola hash'i kullan.`},"def-d1":{n:`Diagnostik yanıtına tüm config konmaz; sadece izinli alanlar (environment, database, version) konur.`,e:`...config döküldüğünde session secret ve dosya yolları yanıta girer.`,p:`Admin için bile sırlar yanıtta olmamalı.`,s:`İzinli alanları tek tek (whitelist) seç.`},"def-e1":{n:`Sadece <script> silmek yetmez: başka etiketler, event attribute'ları ve bağlamlar XSS üretir.`,e:`<img onerror=...> script etiketi içermez ama çalışır.`,p:`Blacklist her yolu kapatamaz.`,s:`Bağlama uygun output encoding yap; metni metin olarak bas.`},"boss-A:off-1":{n:`Export'ta yetkisiz bir istek gelirse yanıt 403 ve { "error": "forbidden" } olur; hiçbir faturanın içeriği verilmez.`,e:`Alice, Bob'un faturasını da isteyen bir liste gönderir: cevap 403, içerik yok.`,p:`Resmi sözleşme (EXAMINATION.md) bunu istiyor.`,s:`403 dön. 404 ise fatura yoksa kullanılır.`},"boss-A:off-2":{n:`Yetki matrisi: user ve support sadece kendi faturalarını dışa aktarır. Admin tüm faturaları aktarır.`,e:`support rolü de Bob'un faturasını export edemez.`,p:`Talepler için support geniş yetkili olsa da faturalarda öyle değil.`,s:`Faturalar için sadece sahip ve admin kontrolü yap.`},"boss-A:off-3":{n:`İstekte okuma yetkisi olmayan en az bir fatura varsa istek fail securely davranır: yetkisiz faturadan hiçbir bilgi verilmez.`,e:`{1001, 2001} içinde 2001 yasaksa cevap hiçbir fatura içermez.`,p:`Bir yabancı fatura bile sızarsa güvenlik özelliği bozulur.`,s:`Her faturayı kontrol et; biri yetkisizse tüm isteği reddet.`},"boss-A:off-4":{n:`Yetki kararı şunlara bağlı olmamalı: arayüzdeki bağlantılar, istemcinin gönderdiği sahip kimlikleri, fatura sırası veya aynı istekteki diğer faturaların yetkili olması.`,e:`Arayüzde link yok diye fatura güvende sayılmaz; API doğrudan çağrılır.`,p:`Bunların hepsi istemci tarafında değişebilir.`,s:`Her fatura sunucuda, oturum açmış kullanıcıya karşı kontrol edilir.`},"boss-A:off-5":{n:`Başarılı export yanıtı 200 ve JSON'dur. Liste id'ye göre artan sıralı ve tekrarsızdır (deterministik).`,e:`İstek {2001, 1001, 1001} ise yanıt 1001, 2001 sırasıyla, her biri bir kez.`,p:`Sözleşme biçimi sabitlemiş; test bunu arar.`,s:`Sırala (id artan) ve tekrarları kaldır.`},"boss-A:off-6":{n:`Geçersiz ID biçimi 400 { "error": "invalid_request" }. Fatura yoksa 404 { "error": "not_found" }.`,e:`ID "abc" ise 400. ID biçimi doğru ama fatura yoksa 404.`,p:`İki durum farklı sorundur ve sözleşme farklı kod ister.`,s:`Önce biçimi doğrula (400), sonra bulunamadıysa 404 dön.`},"boss-B:off-1":{n:`Arama isteğinde gönderilenler yalnızca aramanın değerlerini etkileyebilir. SQL sorgusunun nasıl kurulduğunu asla etkileyemez.`,e:`q=abc değerdir. sort ve dir sorgunun yapısını (ORDER BY) etkileyecek parametrelerdir; bunlar izin listesiyle sınırlanır.`,p:`Yapıyı kullanıcı belirlerse SQL injection olur.`,s:`Değerleri bağlı parametre olarak gönder, yapıyı sabit tut.`},"boss-B:off-2":{n:`status, sort veya dir için izin verilmeyen değer gelirse 400 { "error": "invalid_parameter" } döner. İzin listesi dışındaki her şey veritabanına bir şey gönderilmeden reddedilir.`,e:`dir=sideways gelirse 400.`,p:`Sessizce düzeltmek hatayı saklar; sözleşme açık red ister.`,s:`Önce izin listesini kontrol et, sonra DB'ye git.`},"boss-B:off-3":{n:`İzinli değerler: sort = created_at, title, status (varsayılan created_at). dir = asc, desc (varsayılan desc).`,e:`sort verilmezse created_at, dir verilmezse desc kullanılır.`,p:`Sözleşme bunu aynen listeler.`,s:`Bu listeyi izin listesi (allowlist) olarak kullan.`},"boss-B:off-4":{n:`Sıradan kullanıcı, hangi parametre gönderilirse gönderilsin yalnızca kendi taleplerini görür. Support ve admin tüm talepleri görür.`,e:`Alice status=open&sort=title gönderse de sadece kendi talepleri gelir.`,p:`Parametreler yetkiyi değiştirmemeli.`,s:`Sonuçları önce role göre kapsamla, sonra arama uygula.`},"boss-B:off-5":{n:`Serbest arama metni (q) her zaman aranacak bir değer olarak işlenir; hiçbir zaman SQL'in parçası olarak değil. Kesme işareti gibi özel karakterlerle de çalışmalıdır.`,e:`q=x') arama olarak çalışmalı, hata vermemeli.`,p:`Metni SQL'e eklemek injection demektir.`,s:`q'yu bağlı parametre (?) olarak ver.`},"boss-C:off-1":{n:`Parolası değiştirilen hesabın kimliği sunucudan (oturumdan) türetilir. İstemciden gelmez. Sadece giriş yapmış kullanıcının kendi hesabı değişir.`,e:`Alice parola değiştirir; hedef her zaman Alice'tir.`,p:`Client'tan gelen kimlik sahte olabilir.`,s:`request.user.id kullan.`},"boss-C:off-2":{n:`Mevcut parola yanlışsa 400 { "error": "invalid_current_password" } döner ve hiçbir şey değişmez. Değişiklikten önce mevcut parola doğrulanır.`,e:`Mevcut parola yanlış girilirse yeni parola kaydedilmez.`,p:`Sözleşme, değişiklikten önce mevcut parolanın doğrulanmasını ister.`,s:`Önce mevcut parolayı doğrula, sonra yeniyi yaz.`},"boss-C:off-3":{n:`Yeni parola 12 karakterden kısaysa 400 { "error": "invalid_new_password" } döner ve hiçbir şey değişmez.`,e:`8 karakterlik yeni parola reddedilir.`,p:`Mevcut parola hatasından farklı bir hata kodu vardır.`,s:`Uzunluğu kontrol et, kısaysa invalid_new_password dön.`},"boss-C:off-4":{n:`Açık metin parolalar saklanmaz, yanıtta döndürülmez ve loga yazılmaz. Yeni parola uygulamanın yerleşik güvenli hash'i ile saklanır.`,e:`Log satırında "password" değerinin görünmesi bir hatadır.`,p:`Loglar ve yanıtlar kopyalanır; parola orada kalır.`,s:`Parolayı sadece hash'le; yanıta ve loga hiç koyma.`},"boss-C:off-5":{n:`Başarılı değişiklikten sonra yeni parola girişte çalışır, eski çalışmaz. Geçerli oturum aynı kullanıcıyı temsil etmeye devam eder.`,e:`Eski parola ile giriş artık 401 olur, yenisiyle girilir.`,p:`Test iki yönü de ister (pozitif ve negatif).`,s:`Hem yeni parolayı hem eskinin reddedildiğini test et.`},"boss-C:off-6":{n:`Diğer etkin oturumları geçersiz kılmak sınav gereksinimlerinde yoktur. Resmi metin bunu açıkça söyler.`,e:`Sen sadece parola değişimini ve ilgili kuralları yap.`,p:`Sınav sadece listelenen gereksinimleri ister.`,s:`Gereksinim listesine sadık kal.`},"boss-D:off-1":{n:`Diagnostik varsayılan olarak KAPALIDIR. Sadece DIAGNOSTICS_ENABLED=true (tam olarak true dizgesi) ile açılır; AppConfig'te alan adı diagnosticsEnabled.`,e:`1, yes veya TRUE açmaz.`,p:`Secure by default: açık anahtar yoksa kapalı.`,s:`Değer tam olarak "true" ise aç.`},"boss-D:off-2":{n:`İşlev etkin değilse 404. Etkin ama yetkisiz rol denerse 403. Açıkken sadece admin kullanabilir.`,e:`Kapalıyken admin bile istese 404 alır.`,p:`İki durum farklıdır.`,s:`Önce etkin mi kontrol et (404), sonra rol (403).`},"boss-D:off-3":{n:`Yanıtta sadece şu alanlar olabilir: environment, database (ok veya error) ve version (package.json'dan).`,e:`Session secret, anahtarlar, DB dosya yolu, stack ve ham hata mesajı yanıta girmez.`,p:`Admin'e bile sırlar gönderilmez.`,s:`Alanları tek tek seç (whitelist); config'i döküp geçme.`},"boss-D:off-4":{n:`İç hata olursa istemci 500 ve { "error": "internal_error" } alır. Sunucuda diagnostics_failed log olayı oluşur.`,e:`İstemci sebebi görmez; sunucu logunda ayrıntı vardır.`,p:`Kullanıcıya iç ayrıntı sızmaz; hata ayıklama yine mümkündür. Log tüm config'i içermez.`,s:`Genel hata dön, ayrıntıyı seçilmiş alanlarla logla.`},"boss-D:off-5":{n:`Açıkken diagnostik işlevini sadece admin kullanabilir. Yetkisiz rol 403 alır.`,e:`support rolü 403 alır.`,p:`Rol kuralı ayrıdır, enable bayrağı ayrı.`,s:`Rol kontrolünü admin ile sınırla.`},"boss-E:off-1":{n:`Yorum önizlemesi kullanıcının yazdığı metni aynen gösterir ama hiçbir şey kaydetmez.`,e:`Önizle'ye basınca yorum DB'ye yazılmaz.`,p:`Resmi senaryo budur.`,s:`Metni sadece geri göster; kaydetme.`},"boss-E:off-2":{n:`Kullanıcının yazdığı her şey düz metin olarak gösterilir; HTML veya kod olarak asla yorumlanmaz. Metin sayfanın yapısını değiştirememeli.`,e:`<b>x</b> yazılırsa ekranda <b>x</b> yazısı görünür.`,p:`Aksi halde XSS olur.`,s:`Output encoding ile metin olarak bas.`},"boss-E:off-3":{n:`Sadece bazı etiketleri, karakterleri veya bilinen yükleri engellemek yetmez. Metin, bulunduğu bağlama uygun şekilde kodlanmalıdır (output encoding).`,e:`<img onerror=...> script silmeyi atlar.`,p:`Engelleme listesi her biçimi kapsayamaz.`,s:`Engellemek yerine bağlama göre kodla.`},"boss-E:off-4":{n:`Önizleme yanıtı metni üç yerde gösterir: comment-preview öğe içeriğinde, kabın data-preview özniteliğinde ve gizli input[name=body] değerinde.`,e:`Üç yerin her biri farklı HTML bağlamıdır (içerik, öznitelik, input değeri).`,p:`Her bağlamın kodlaması ayrı ele alınmalı.`,s:`Üçünü de güvenle bas.`},"boss-E:off-5":{n:`<, >, ', " ve & karakterleri kullanıcıya metin olarak görünür. Sıradan metin doğru gösterilir.`,e:`a < b yazan yorum ekranda aynen a < b görünür.`,p:`İşlev: normal metin bozulmamalı.`,s:`Kodla ama gösterimde metin olarak kal.`},"boss-E:off-6":{n:`Talebe erişim yoksa 403; talep yoksa 404. İşlev olağan giriş ve talep yetkisini izler.`,e:`Alice, Bob'un talebine erişemez: 403. Olmayan bir talep: 404.`,p:`Sözleşme iki durumu ayırır.`,s:`Erişim yoksa 403, talep yoksa 404 dön.`},"selfq-v10:q1":{n:`Belirti: Alice'in Bob'un faturasını görmesi. Kök neden: nesneyi veren sunucu kodunda doğru yetki kontrolünün olmaması.`,e:`Doğrudan /invoices/:id çağrısı sahibi kontrol etmeden fatura döner.`,p:`Belirtiyi değil kök nedeni düzeltmek gerekir.`,s:`Nesneyi verirken sahibi ve izinli rolü kontrol et; aynı desendeki diğer route'ları da incele.`},"selfq-v10:q2":{n:`Profil güncellemesini incelerken sor: istemci hangi alanları değiştirebilir ve bunu sunucu açıkça mı belirliyor?`,e:`Rolü güncellemek yerine updateDisplayName gibi dar bir işlev kullan.`,p:`Form, istemcinin hangi alanları gönderebileceğini sınırlamaz.`,s:`Sunucu hangi değerlerin yazılabileceğini seçsin.`},"selfq-v10:q3":{n:`Her şeyi reddeden bir düzeltme negatif testi yeşil yapar. Pozitif test amaçlanan işlevi korur.`,e:`Sahibinin kendi faturasını okuyabildiğini şart koşan test, her şeyi reddeden çözümü yakalar.`,p:`İkisi birlikte gerçek yetki kuralını tarif eder.`,s:`Hem pozitif hem negatif test yaz.`},"selfq-v10:q4":{n:`Yakın bir değeri test et. Bob'un role=admin göndermesi yetmez; support gibi komşu değer de denenmeli.`,e:`Sadece "admin" sözcüğünü durduran çözüm, istemcinin hâlâ rolü yazabilmesini düzeltmez.`,p:`SecureHub'da support başkalarının taleplerini okuyabilir.`,s:`Aynı kök nedeni kapsayan komşu değerleri de test et.`},"selfq-v10:q5":{n:`Hem saklanan durumu hem sonraki erişimi kontrol et. Bir route 403 verip yine de izinsiz değişiklik yapmış olabilir.`,e:`Yanıt 403 olsa da rol yazılmışsa Bob sonra admin olabilir.`,p:`Yanıt tek başına durumun değişmediğini kanıtlamaz.`,s:`Reddedildikten sonra Bob'un gerçekte ne yapabildiğine bak; pozitif testi de ekle.`},"selfq-v10:q6":{n:`Aynı sayıya dönüşen farklı metinler vardır: Number("2001"), Number("02001"), Number("002001") hepsi 2001.`,e:`Sadece "2001" metnini engelleyen istisna diğer gösterimleri kaçırır.`,p:`Tek metin için sabit kodlanmış istisna zayıftır.`,s:`Sahiplik kontrolü getirilen nesneden ve giriş yapmış kullanıcıdan yola çıksın.`},"selfq-v10:q7":{n:`Parametreli SQL, değer alanındaki girdinin sorgu yapısını değiştirmesini engeller.`,e:`Değerleri SQL metninden ayrı gönder.`,p:`Yetki başka bir kontroldür; sütun adı ve sıralama için allowlist gerekir.`,s:`Değerler için placeholder, yapı için allowlist kullan.`},"selfq-v10:q8":{n:`Tam olarak <script> silen yasak listesi sahte çözümdür: büyük harf veya olay öznitelikleri onu atlar.`,e:`<img onerror=...> gibi diğer HTML biçimleri geçer.`,p:`Kök neden ham yazdırmadır.`,s:`Yorum metnini yazdırırken doğru kodla; CSP ek katmandır.`},"selfq-v10:q9":{n:`Haftanın SecureHub kuralı: talepleri sahip, support ve admin okuyabilir; faturaları sahip ve admin.`,e:`Support'un tüm taleplere hakkı olması faturalara otomatik hak vermez.`,p:`Test matrisi tam o route'un kuralını tarif etmeli.`,s:`Kuralı her kaynak için ayrı oku.`},"selfq-v10:q10":{n:`Güvenlik testi kullanıcıyı admin ya da support olarak bırakmadan başarısız olabilmelidir.`,e:`Önceki durumu kaydet ve finally içinde geri yükle.`,p:`Değişen durum sonraki testleri etkilemesin.`,s:`Test verisini yalıt, değiştirilen durumu her zaman geri yükle.`},"selfq-v10:r1":{n:`Gizlenmiş bağlantı veya filtrelenmiş liste, /invoices/:id'ye doğrudan çağrıyı engellemez.`,e:`Belirli faturayı veren kod hâlâ yetki kontrolsüzse Alice URL'yi elle yazar.`,p:`Çözüm belirtiyi kapatıyor, kök nedeni değil.`,s:`Nesnenin verildiği yerde sahibi ve izinli rolü kontrol et.`},"selfq-v10:r2":{n:`Bir satır birden fazla desen içerebilir: string ile kurulan SQL ve nesneyi kimin silebileceğinin kontrol edilmemesi.`,e:`prepare, içine yerleştirilmiş metni bağlı değere çevirmez.`,p:`Kimlik için placeholder kullanılmazsa injection olur.`,s:`Kimlik için yer tutucu kullan ve yoruma erişim yetkisini kontrol et.`},"selfq-v10:r3":{n:`Yasak listesi (<script> engeli) ham HTML yazdırma riskini ortadan kaldırmaz.`,e:`Diğer etiketler, büyük harfler ve olay öznitelikleri kaçar.`,p:`Kök neden yazdırma sırasında kodlamanın olmamasıdır.`,s:`Metni yazdırıldığı yerde kodla.`},"selfq-v10:r4":{n:`router.all birden fazla HTTP metodunu kabul eder. Kontrol sadece GET içinse POST açık kalır.`,e:`Aynı route'a POST atılarak kontrol atlanabilir.`,p:`Koruma, hassas işlemi yapabilen tüm yollar için geçerli olmalı.`,s:`Tüm ele alınan metotlar için koru veya izinsiz metotları reddet.`},"selfq-v10:r5":{n:`Placeholder'lar değer işlemeyi korur ama sonuçları kimin görebileceğini sınırlamaz.`,e:`İşlev tüm talepler üzerinde arama yapıyor; support için makul, sıradan kullanıcı için değil.`,p:`Kimlikten dönen veriye kadar tüm akışı incelemek gerekir.`,s:`Arama değerini ayırdığını doğrula, çağıranın görebileceği sonuçları da sınırla.`},"selfq-v10:r6":{n:`Profil route'u sadece görünen adı yazıyor ve giriş yapmış kullanıcının kimliğini kullanıyor: makul alan sınırlaması.`,e:`Fazladan role değerleri yetkiyi değiştirmemeli; bunu test et.`,p:`Ad sonradan gösterilirken de kodlama gerekir.`,s:`Pozitif ve negatif testlerle tamamla.`},"selfq-v11:q1":{n:`Beklenmeyen iç hatada kullanıcı genel bir mesaj, işe yarar bir sonraki adım ve doğru hata durumunu (500) alır.`,e:`"Bir şeyler ters gitti, sonra tekrar dene." ve HTTP 500.`,p:`Stack trace, SQL hatası ve iç yapı saldırgana bilgi verir.`,s:`İç hata için 500'ü koru, ayrıntıyı sadece sunucu loguna yaz.`},"selfq-v11:q2":{n:`Tüm hataları 200 ile gizlemek istemcilere, testlere ve izlemeye isteğin başarılı olduğunu söyler.`,e:`Genel bir mesaj durum kodunu değiştirmek zorunda değildir.`,p:`İç hata, başarılı çağrı ve var olmayan sayfa birbirinden ayrılmalıdır.`,s:`Doğru durum kodunu koru, mesajı genel yap.`},"selfq-v11:q3":{n:`İç test hatası için makul log: hata türü veya mesajı, stack trace, metot ve yol; gözden geçirilmiş alanlarla.`,e:`Geliştirici hatayı bu bilgiyle bulur.`,p:`Hata metni de sır içerebilir; sunucu loguna gitse bile otomatik zararsız değildir.`,s:`Alanları açıkça seç ve hata metnini incele.`},"selfq-v11:q4":{n:`password alanını çıkarsan bile e-posta alanında kullanıcı parolasını yanlışlıkla yazmış olabilir.`,e:`Alan adı içeriği garanti etmez.`,p:`Log'a ham girdi yazmak sır sızdırabilir.`,s:`Bilinen hesap için sunucunun userId'si yeter; bilinmeyen hesapta ham girdi saklamadan logla.`},"selfq-v11:q5":{n:`Giriş olaylarının var olduğunu şart koşan bir test, loglama tamamen kaldırılırsa kırılır.`,e:`Sadece "parola yok" testi, tüm loglamayı silen düzeltmeyi geçirir.`,p:`Bir test sırların yokluğunu, diğeri hata ayıklama ve güvenlik sinyalini korur.`,s:`Hem yokluğu hem de olayın varlığını test et.`},"selfq-v11:q6":{n:`Test, çağrıdan önce logEntries uzunluğunu kaydeder ve sadece logEntries.slice(start) okur.`,e:`Eski bir "Login succeeded" olayı bozuk yeni akışı yeşil gösterebilir.`,p:`Zayıf test yeşil olur.`,s:`Çağrıdan önce uzunluğu kaydet, sadece yeni olayları incele.`},"selfq-v11:q7":{n:`request.path sorgu metnini (querystring) dışarıda bırakır; request.originalUrl içerir.`,e:`?token=gizli gibi query değeri originalUrl ile loga girer.`,p:`Başka uygulamalarda yolun kendisi de hassas olabilir.`,s:`path logla, diğer alanları ihtiyaca göre seç, seçimi küçük tut.`},"selfq-v11:q8":{n:`NODE_ENV production değilken Express'in varsayılan hata işleyicisi stack trace gösterebilir.`,e:`SecureHub'ın APP_ENV'i uygulamanın kendi değişkenidir, NODE_ENV ile aynı değil.`,p:`Birinin doğru ortam değerini seçeceğine güvenme.`,s:`Kendi güvenli hata yönetimini yaz, ortamdan bağımsız çalışsın.`},"selfq-v11:q9":{n:`Loglar kopyalanır ve birçok yerde okunur: geliştiriciler, operasyon, log servisleri, yedekler.`,e:`Tarayıcıda gösterilmemesi veriyi zararsız yapmaz.`,p:`Hassas içerik log kopyalarında kalır.`,s:`Bilgiyi asgariye indir, erişimi sınırla ve saklama süresine karar ver.`},"selfq-v11:q10":{n:`Support'un x') araması önceki düzeltmeden sonra SQL hatası vermiyor olabilir.`,e:`Farklı sürümler zaten düzeltilmiş olabilir.`,p:`Korumaları bozmak amaç değil.`,s:`Düzeltmeyi koru, hata yönetimi için yerel deterministik test hatasını kullan.`},"selfq-v11:r1":{n:`JSON hata yanıtı da bilgiyi okunmaktan korumaz.`,e:`res.status(500).json({ stack }) hâlâ iç ayrıntı verir.`,p:`Doğru durum kodunu koruyup kullanıcıya ne gösterileceğini seç.`,s:`500 kalsın, iç ayrıntılar genel mesajla değişsin, ayrıntı korumalı sunucu loguna gitsin.`},"selfq-v11:r2":{n:`password'ün eksik olması log sorunlarını tek başına çözmez.`,e:`Ham email alanı yanlış yere yazılmış bir parola içerebilir.`,p:`Alan adına değil içeriğe bak.`,s:`Logda sadece gerekli, sunucunun belirlediği bilgiyi kullan; email'e gizli eğitim değeri yazarak test et.`},"selfq-v11:r3":{n:`Eski bir başarılı log olayı, yeni bozuk giriş akışını yeşil gösterebilir.`,e:`Test sadece listede bir olay var mı diye bakıyorsa eski olay yeter.`,p:`Test yeşil ama akış bozuk olabilir.`,s:`Çağrıdan önce liste uzunluğunu kaydet, yalnızca yeni aralığı incele.`},"selfq-v11:r4":{n:`Ayrıntıları gizleyip hiç hata sinyali bırakmayan hata yönetimi, uygulamayı işleten kişiyi kör bırakır.`,e:`Sadece "ayrıntı yok" testi yeşil olabilir.`,p:`Ayrı bir test gizli alan olmadan işe yarar bir sunucu olayı oluştuğunu göstermeli.`,s:`Hem genel kullanıcı yanıtı hem de granüler sunucu olayı olsun.`},"selfq-v11:r5":{n:`request.originalUrl, token içeren sorgu metni taşıyabilir.`,e:`Labdaki query testi path ile originalUrl farkını gösterir.`,p:`Hassas değer loga düşebilir.`,s:`Amaçlanan yolu ve yalnızca gerekli alanları logla; route parametreleri hassassa path'i de incele.`},"selfq-v11:r6":{n:`Başarısız giriş için makul derecede küçük bir alan seçimi: sonuç korunur, bilinen hesap kimliği bağlanır.`,e:`Bilinmeyen hesapta kimlik dışarıda kalır.`,p:`Sinyal var ama ham bilgi yok.`,s:`Sinyalin var olduğunu ve ham bilgilerin olmadığını test et; normal girişi de test et.`},"selfq-v12:q1":{n:`Son hafta yeni teknik içerik getirmez. Amaç bilgiyi kullanmak, kendi çalışmanı gözden geçirmek ve teslime hazırlanmaktır.`,e:`Oturum 15 ve 16 yeni teknik alan açmaz.`,p:`Bireysel sınav çalışmanı önceliklendir.`,s:`Gözden geçir, tekrarla, teslime hazırlan.`},"selfq-v12:q2":{n:`Kök neden ifadesi kodun yerini ve geçerli olmayan varsayımı gösterir.`,e:`"Profil route'u, kullanıcı yalnızca görünen adı değiştirebilecekken istemcinin role değerini kaydediyor."`,p:`Açığın adı ya da test sonucu nedenini açıklamaz.`,s:`Nerede ve hangi varsayım yanlış, açıkça yaz.`},"selfq-v12:q3":{n:`Tekrarlanabilir gösterim (påvisning) önkoşulu, somut çağrıyı veya girdiyi ve gözlenen etkiyi anlatır.`,e:`Kimlik veya rol, ne gönderdin, gerçekte ne oldu.`,p:`Başka biri yerel ve zararsız denemeyi tekrar edebilmeli.`,s:`Bu üç şeyi yaz.`},"selfq-v12:q4":{n:`Hem pozitif hem negatif test gerekir.`,e:`Her şey kapalıyken yalnızca reddedilen çağrılar yeşil olabilir.`,p:`Pozitif test amaçlanan işlevi korur.`,s:`Kuralı tarif etmek için ilgili rolleri ve yakın varyantları da ekle.`},"selfq-v12:q5":{n:`Oturum 15'e göre her alan beş bölümle anlatılır: Identifiera, Påvisa, Åtgärda, Verifiera, Robusthet/avgränsning.`,e:`Tanımla, Göster, Düzelt, Doğrula, Sağlamlık/sınırlama.`,p:`Kodun varsayımını, gösterimi, düzeltmeyi ve testleri birbirine bağlar.`,s:`Kendi sınav reponun şablonunu ve gereksinimlerini izle.`},"selfq-v12:q6":{n:`İyi bir sağlamlık (robusthet) açıklaması kuralın neden geçerli olduğunu, hangi varyantların denendiğini ve varsayım/sınırlamaları söyler.`,e:`"Şu rolleri ve şu komşu değerleri denedim; şu sınırım var."`,p:`Doğruladığın şeyi varsaydığından ayır.`,s:`Hiçbir tek test akla gelen her durumu kanıtlamaz; bunu dürüstçe yaz.`},"selfq-v12:q7":{n:`Oturum 15 VG için düzeltmelerin kalitesini, ilgili katmanları, testleri ve anlatılan varsayım ve sınırlamaları vurgular.`,e:`Beş alanda derinleşmiş kalite, ek açık avı değil.`,p:`Tam kriterler EXAMINATION.md ve kurs planında.`,s:`Beş alana odaklan, derin ve açıklanmış çalış.`},"selfq-v12:q8":{n:`Teslimden önce amaçlanan kodun ve testlerin sınav reposunda main'e commit edildiğini ve son commit'in GitHub'da göründüğünü kontrol et.`,e:`Temiz yerel klasör doğru commit'in GitHub'da olduğunu kanıtlamaz.`,p:`Değerlendirilen şey uzak repodaki main.`,s:`Branch'i, yerel değişiklikleri ve uzak sürümü kontrol et.`},"selfq-v12:q9":{n:`Kendi sınav kodunla ilgili belirsizlikte soruyu öğretmene özel olarak gönder. Gereksinimler hakkındaki genel sorular ortak sorulabilir.`,e:`Çözümünü sınıf sohbetinde paylaşma.`,p:`Sınav bireyseldir.`,s:`Kod soruları DM ile gider.`},"selfq-v12:q10":{n:`Sonraki kurs Säkra utvecklingsprocesser: bir ekibin güvenli geliştirmeyi süreçler ve kontrollerle tekrarlayan bir alışkanlık haline nasıl getirdiği.`,e:`Tehdidi anla, güvenli kod yaz, sonra çalışma şekilleri kur.`,p:`Oturum 16 kursları birbirine bağlar.`,s:`Yeni süreç konuları burada ek gereksinim değildir.`},"selfq-v12:r1":{n:`Bir tanımlamada (identifiering) kod yeri ve davranışı güvensiz yapan varsayım açıklanmalıdır.`,e:`Somut dosya, satır veya işlev, ve geçerli olmayan varsayım.`,p:`Daha fazla "güvenlik" sözcüğü nedeni açıklamaz.`,s:`Kodda nedeni göster.`},"selfq-v12:r2":{n:`2001 gibi belirli bir kimliği karşılaştıran değişiklik kök nedeni çözmez.`,e:`02001 gibi başka gösterimleri kaçırır.`,p:`Kural, nesneyi kimin okuyabileceğine dair olmalı.`,s:`Nesnenin sahibini ve izinli rolü kontrol et.`},"selfq-v12:r3":{n:`Sadece negatif bir test haklı kullanıcının erişimini kanıtlamaz.`,e:`Her şeyi reddeden uygulama da negatif testi geçer.`,p:`Pozitif test işlevi korur.`,s:`Haklı erişimi ve ilgili rolleri ekle.`},"selfq-v12:r4":{n:`Doğrulama saklanan durumu veya sonraki erişimi de kontrol etmeli.`,e:`Reddedici yanıt izinsiz değişiklikten sonra da gönderilebilir.`,p:`Yanıt tek başına yetmez.`,s:`Profil örneğinde kullanıcının admin ya da support yetkisi kazanmadığını da göster.`},"selfq-v12:r5":{n:`Teslim kontrolü: doğru commit ve dosyalar doğru GitHub reposunda main'de mi?`,e:`Güncel branch'i ve commit'i oku, sonra GitHub'ı kontrol et.`,p:`Yerel durum uzak repoya neyin gittiğini söylemez.`,s:`Başka branch'teki kod otomatik main'de değildir.`},"selfq-v12:r6":{n:`Kuralı doğrulamaya ve sınırlamaya bağlayan not makuldür.`,e:`Metin somut ve kanıtı gelecekteki işten ayırıyor.`,p:`Dokümantasyon kodun ve testlerin yerini tutmaz.`,s:`Notun gerçek kodun ve testlerin yaptığıyla uyuştuğunu kontrol et.`},"selfq-v7:q1":{n:`Girişten sonra sunucu bir oturum (session) oluşturur ve connect.sid çerezini geri yollar. Tarayıcı bu çerezi her istekle otomatik gönderir.`,e:`Çerezde rastgele bir session-id vardır; sunucu ona bakıp userId'yi kendi tarafında bulur.`,p:`Böylece parola her istekte dolaşmaz.`,s:`Kimlik için rastgele session-id taşıyan oturum çerezi kullan.`},"selfq-v7:q2":{n:`express-session ile oturum verisi (userId gibi) sunucuda durur. Çerez sadece ona açılan imzalı bir anahtardır.`,e:`Çerezi açsan içinde userId görmezsin, sadece session-id vardır.`,p:`İmza sayesinde istemci kendi uydurduğu bir kimliği kabul ettiremez.`,s:`Kimliği sunucuda sakla, çerezde sadece imzalı session-id taşı.`},"selfq-v7:q3":{n:`Middleware (araya giren ara kod) her korumalı sayfadan önce çalışır ve kullanıcıyı veritabanından getirir.`,e:`Rol oturumda saklansaydı, yetkisi düşürülen bir admin oturum bitene kadar admin kalırdı.`,p:`Gerçeğin kaynağı veritabanıdır; oturum sadece kim olduğunu söyler.`,s:`Rolü her istekte DB'den al ki değişiklik hemen geçerli olsun.`,c:`const user = getUserById(database, userId);
request.user = user;`},"selfq-v7:q4":{n:`Çıkış (logout) oturumu sunucuda geçersiz kılmalıdır. Sadece çerezi silmek yetmez.`,e:`clearCookie yalnızca senin tarayıcındaki çerezi siler; kopyalanmış çerez hâlâ çalışır.`,p:`Çerezi kopyalayan kişi giriş yapmış kalır.`,s:`SecureHub'da request.session.destroy() kullan.`,c:`request.session.destroy(() => response.redirect('/login'));`},"selfq-v7:q5":{n:`Girişte request.session.regenerate() yeni bir session-id üretir. Yoksa session fixation (oturum sabitleme) olur.`,e:`Saldırgan önceden bir kimlik yerleştirir, kurban giriş yapar, saldırgan aynı çerezi artık giriş yapmış olarak kullanır.`,p:`Kimlik girişte değişmezse bu açık kalır.`,s:`Tam girişte session'ı yeniden üret.`},"selfq-v7:q6":{n:`HttpOnly bayrağı çerezi sayfadaki JavaScript'e görünmez yapar.`,e:`XSS ile gelen bir betik document.cookie ile çerezi okuyamaz.`,p:`Çerezin çalınmasını zorlaştırır, ama gönderilmesini engellemez.`,s:`Oturum çerezinde HttpOnly kullan. Secure HTTPS ile, SameSite başka sitelerle ilgilidir.`},"selfq-v7:q7":{n:`Mass assignment (toplu atama): istemci gövdesindeki tüm alanlar olduğu gibi veritabanına yazılır.`,e:`Formda sadece Görünen ad varsa bile istemci role=admin gönderebilir.`,p:`Form hiçbir şeyi sınırlamaz, istemci istediğini gönderir.`,s:`Hangi alanların yazılacağına sunucu karar versin.`,c:`db.updateUser(req.user.id, { ...req.body }); // tehlikeli`},"selfq-v7:q8":{n:`Allowlist (izin listesi) neyin yazılabileceğini söyler. Denylist (yasak listesi) sadece bilinen yasağı kapatır.`,e:`display_name'i al ve sadece onu yaz. delete req.body.role ise yeni eklenen is_verified'ı unutur.`,p:`Form ve JavaScript istemcidedir, hiçbir şeyi korumaz.`,s:`Sunucuda allowlist kullan.`},"selfq-v7:q9":{n:`Sunucu rolü, giriş yapmış kullanıcının kimliği üzerinden veritabanından alır.`,e:`Gizli form alanı, disabled alan ve imzasız çerez istemcide değiştirilebilir.`,p:`İstemciye güvenirsen herkes kendine rol verir.`,s:`Güncel rolü DB'den al. Yazmaları da koru: profil güncellemesi rolü değiştirememeli.`},"selfq-v7:q10":{n:`Dikey ayrıcalık yükseltme: daha yüksek role çıkmak (kendini admin yapmak). Yatay: aynı seviyede başka kullanıcının verisine erişmek.`,e:`Alice kendini admin yapıyor = dikey. Alice Bob'un faturasını okuyor = yatay.`,p:`İkisi de Broken Access Control; OWASP Top 10'da A01.`,s:`İkisinde de sunucuda yetki kontrolü yap.`},"selfq-v7:r1":{n:`Gizli form alanları sadece arayüzde gizlidir. Fiyat gibi değerler istemcide değiştirilebilir.`,e:`Herkes gizli fiyat alanını 1 kr'a çevirip gönderebilir.`,p:`Sunucu istemcideki fiyata güvenirse sipariş yanlış fiyatla oluşur.`,s:`Fiyatı productId ile veritabanından bul.`},"selfq-v7:r2":{n:`İstemcinin değiştirebileceği imzasız bir çerezdeki isAdmin=true'ya güvenmek güvensizdir.`,e:`Çerezi sunucu koysa bile kullanıcı geliştirici araçlarından değiştirir.`,p:`HttpOnly JavaScript'i durdurur, kullanıcıyı durdurmaz.`,s:`Rolü oturumdaki kimlikle veritabanından al.`},"selfq-v7:r3":{n:`Object.assign(req.user, req.body): body'deki tüm alanlar kullanıcının üzerine yazılır (mass assignment).`,e:`Body'de role=admin varsa kullanıcı admin olur.`,p:`{ ...req.body } ve Model.create(req.body) de aynı desen.`,s:`Değiştirilebilecek alanların allowlist'ini kullan.`},"selfq-v7:r4":{n:`Giriş yapmış olmak, her şeyi yapmaya yetkili olmak demek değildir.`,e:`Hesap silmede userId'yi istemci veriyor; Alice Bob'un hesabını silebilir.`,p:`5. haftadaki fatura eksikliğiyle aynı desen, bu sefer silme.`,s:`İstemciden gelen kimlik yerine req.user.id kullan.`},"selfq-v7:r5":{n:`Bu kod güvenli: sadece display_name'i okuyor, kimliği oturumdan (req.user.id) alıyor.`,e:`İstemci role gönderse bile kod o alanı hiç okumaz.`,p:`Kimin profili değişeceğini istemci belirlemiyor.`,s:`Adı gösterirken <%= displayName %> ile metin olarak bas (ham <%- değil).`},"selfq-v7:r6":{n:`İstemci tarafı doğrulama (max="1000", JavaScript) sadece kullanım kolaylığıdır.`,e:`Biri amount=999999 veya -5000 ile kendi isteğini gönderebilir.`,p:`Dürüst kullanıcıya hızlı geri bildirimdir, saldırıyı durdurmaz.`,s:`Sunucuda doğrula: pozitif sayı, sınır içinde ve alıcı var.`},"selfq-v8:q1":{n:`Parola hash'i, parolayı geri döndürmeden doğrulamaya yarar. SecureHub bcrypt kullanıyor.`,e:`Giriş anında yazılan parola kontrol edilir, saklanan şey parola değil hash'tir.`,p:`Base64 sadece biçimi değiştirir, şifreleme anahtarla açılır.`,s:`Yerleşik bir parola hash'i ve kütüphanenin kendi işlevlerini kullan.`},"selfq-v8:q2":{n:`Hash çözülmez ama parolalar tahmin edilebilir. SHA-256 hızlıdır, bu yüzden çok sayıda tahmin ucuzdur.`,e:`Saldırgan çok sayıda parolayı hash'leyip sızan hash'lerle karşılaştırır.`,p:`Zayıf hash sızıntıda parolaları açığa çıkarır.`,s:`Yavaş bir parola hash'i kullan; her tahminin maliyeti artar.`},"selfq-v8:q3":{n:`Salt (tuz), her hash için eklenen rastgele değerdir.`,e:`İki kullanıcı aynı parolayı seçse bile saklanan hash'ler farklı olur.`,p:`Önceden hesaplanmış tabloların yeniden kullanımını engeller.`,s:`Her hash için yeni rastgele salt kullan. Salt gizli olmak zorunda değildir.`},"selfq-v8:q4":{n:`bcrypt her seferinde farklı hash üretir çünkü her seferinde yeni salt kullanır. Doğrulama için compare işlevi kullanılır.`,e:`compare, saklanan hash'in içindeki salt ve maliyeti okuyup aynı yöntemle kontrol eder.`,p:`Yeni salt ile tekrar hash'lersen sonuç hep farklı olurdu.`,s:`compare işlevini kullan.`},"selfq-v8:q5":{n:`Test hem doğru hem yanlış parolayı kontrol etmelidir (pozitif ve negatif).`,e:`Her zaman true döndüren bir verifyPassword sadece doğru parola testini geçer.`,p:`Aksi halde herhangi bir tahmin erişim sağlayabilir.`,s:`Doğruyu kabul ettiğini ve yanlışı reddettiğini test et.`},"selfq-v8:q6":{n:`Passkey için sunucu açık (public) anahtarı saklar. Özel anahtar kullanıcının doğrulayıcısında (authenticator) veya parola yöneticisinde kalır.`,e:`Sunucu, imzalı yanıtı açık anahtarla doğrular.`,p:`Passkey'ler doğru siteye bağlıdır; sahte giriş sayfalarına karşı korur.`,s:`Sunucuda sadece açık anahtar tut.`},"selfq-v8:q7":{n:`Ortam değişkeni (environment variable) değeri kaynak kodunun dışında tutar ama bir route'un onu yanıtta göndermesini engellemez.`,e:`Debug sayfası SESSION_SECRET'ı admin'e gösterirse sır sunucudan çıkar.`,p:`HTML kodlaması sırrı okunmaktan korumaz.`,s:`Sırlar diagnostik yanıtında olmamalı, admin için bile.`},"selfq-v8:q8":{n:`Yetki ve veri içeriği iki ayrı kontroldür. Sayfa Alice'i reddedip yine de admin'e anahtar sızdırabilir.`,e:`Test hem "Alice reddedilir" hem "admin amaçlanan diagnostiği alır, sır yok" demeli.`,p:`Boş ya da bozuk bir sayfa da reddetme testini geçebilir.`,s:`Üçünü birlikte test et: kullanıcı reddi, admin işlevi, sır yokluğu.`},"selfq-v8:q9":{n:`Commit edilmiş bir API anahtarı geçmişte kalır ve kopyalanmış olabilir.`,e:`Satırı sonraki commit'te silmek eski anahtarı geçersiz kılmaz.`,p:`Dosyaları ve geçmişi temizlemek anahtarı geçersiz kılmanın yerini tutmaz.`,s:`Anahtarı veren servisten revoke/rotate et ve yenisiyle değiştir.`},"selfq-v8:q10":{n:`Log alanlarını açıkça seç: olay türü, zaman, sonuç ve sadece gereken tanımlayıcı.`,e:`Parola, oturum çerezi, token ve anahtar loglarda olmaz.`,p:`Loglar kopyalanır ve birçok yerde okunur.`,s:`Küçük, bilinçli bir alan seçimi yap.`},"selfq-v8:r1":{n:`Parolaları gizlemek için Base64 kullanmak, anahtarsız çözülebildiği için işe yaramaz.`,e:`Base64 metni yalnızca farklı biçime çevirir.`,p:`Sunucunun parolayı doğrulaması gerekir, geri oluşturması değil.`,s:`Yerleşik bir parola hash'i kullan.`},"selfq-v8:r2":{n:`hashSync'e yapılan yeni her çağrı yeni bir salt üretir. Bu yüzden girişte aynı hash çıkmaz.`,e:`Giriş kodu yeni hash'leyip karşılaştırırsa hep başarısız olur.`,p:`compareSync saklanan hash'teki salt ve maliyeti kullanır.`,s:`Saklanan hash'e karşı compareSync kullan.`},"selfq-v8:r3":{n:`Diagnostik sayfasına rol kontrolü eklemek gerekli ama yetmez.`,e:`Yanıt hâlâ bir sır sızdırıyorsa admin görür.`,p:`Sırlar admin'e bile gönderilmemeli. Sadece Alice'i test etmek bunu kaçırır.`,s:`Açıkça zararsız diagnostik alanlarını seç.`},"selfq-v8:r4":{n:`Log'a body ve headers koymak sır sızdırabilir: body parola, headers çerez veya token içerebilir.`,e:`Bugünkü form zararsız görünse bile nesne tamamı sır içerebilir.`,p:`Log kütüphanesini değiştirmek veriyi temizlemez.`,s:`Olayı ve sonucu asgari alan seçimiyle logla.`},"selfq-v8:r5":{n:`Sadece "Alice anahtarı okuyamıyor" testi diagnostiğin güvenli olduğunu kanıtlamaz.`,e:`Test bir 500 sayfasında da geçebilir ve admin'e olan sızıntıyı kaçırır.`,p:`Amaçlanan davranışı ve sırların olmadığını da kontrol etmek gerekir.`,s:`Admin içeriğini ve sır yokluğunu da test et; yerel eğitim değerleriyle çalış.`},"selfq-v8:r6":{n:`Labdaki yardımcı kütüphanenin hash'leme ve doğrulamasını (maliyet 10) kullanıyor. Bu yerel örnek için makuldür.`,e:`Kütüphane salt üretir ve saklanan hash ile doğrular.`,p:`Yeni sistemler için OWASP öncelikle Argon2id önerir; seçim sisteme göre ayarlanır.`,s:`Bu alıştırmada kütüphane değişikliği gerekmiyor.`},"selfq-v9:q1":{n:`Secure by default: kimse ek ayar yapmasa bile güvenli seçimler geçerlidir.`,e:`Kendi kodunda, çerçevede ve kütüphanelerde güvenli varsayılanları seç.`,p:`İstisnalar bilinçli bir seçim gerektirmeli; koruma, birinin açmayı hatırlamasına bağlı kalmaz.`,s:`Varsayılan güvenli olsun, riskli olanı açıkça açtır.`},"selfq-v9:q2":{n:`127.0.0.1 loopback adresidir: sunucu sadece kendi bilgisayarında dinler.`,e:`0.0.0.0 ise tüm IPv4 ağ kartları demektir.`,p:`Geniş bir bind adresi bilinçli seçim olmalıdır.`,s:`Yerel çalışmada 127.0.0.1 ile dinle.`},"selfq-v9:q3":{n:`Secure çerez bayrağı, çerezin sadece güvenli (HTTPS) bağlantılarda gönderilmesini sağlar. HTTPS sunucusu oluşturmaz.`,e:`Kursun yerel HTTP kurulumunda secure: true olursa çerez hiç kurulmaz ve giriş çalışmaz.`,p:`Üretimde HTTPS ve Secure birlikte gerekir.`,s:`Üretimde Secure aç; yerel HTTP için bilinçli yerel istisna yap.`},"selfq-v9:q4":{n:`Açık bir ayarı silmek davranışı mutlaka değiştirmez; kütüphanenin varsayılanı olabilir.`,e:`express-session'da httpOnly varsayılanı true.`,p:`Gerçek Set-Cookie yanıtını test etmek gerekir.`,s:`Testi kanıtlamak için geçici olarak httpOnly: false yapıp testin kırıldığını gör.`},"selfq-v9:q5":{n:`Secure, APP_ENV === 'production' ile ayarlanıyorsa yalnızca tam olarak "production" kabul edilir.`,e:`"prod" veya eksik APP_ENV Secure'u false yapar.`,p:`Eksik veya yanlış yazılmış değer istisnayı varsayılan yapar.`,s:`Yerel istisnaya yalnızca APP_ENV tam olarak development iken izin ver.`},"selfq-v9:q6":{n:`/health'te CSP header'ının varlığını şart koşan test, sunucunun tam o yanıtta header'ı gönderdiğini kanıtlar.`,e:`Bir HTTP testi sayfanın JavaScript'ini çalıştırmaz.`,p:`XSS'in olmadığını veya tarayıcının engellediğini kanıtlamaz.`,s:`Daha fazla ilgili yanıtı kontrol et ve politikanın inline betikleri tarayıcıda engellediğini gözlemle.`},"selfq-v9:q7":{n:`HttpOnly, çerezin JavaScript ile okunmasını engeller ama betiğin uygulamaya çağrı yapmasını engellemez.`,e:`Ham HTML yorumdaki betik çerezi okuyamaz, ama kullanıcının oturumuyla istek atabilir.`,p:`Tarayıcı aynı uygulamaya yapılan çağrılarda çerezi yine gönderir.`,s:`Çerez bayrağına güvenme; çıktıyı kodla (output encoding) ve CSP ekle.`},"selfq-v9:q8":{n:`default-src 'self' içeren CSP inline betikleri engeller ama ham HTML'i metne çevirmez.`,e:`Yorum yine de tıklanabilir sahte bir giriş bağlantısı içerebilir.`,p:`Normal bağlantı gezinmesi CSP ile engellenmez.`,s:`Yazdırırken <%= ile kodlamaya devam et.`},"selfq-v9:q9":{n:`Fail securely: bir kontrol karar veremediğinde erişim vermez.`,e:`Yetki kontrolü hata fırlatırsa isteği durdur veya reddet.`,p:`Aynı ilke, gerekli session sırrı olmadan uygulamanın başlamayı reddetmesinde de geçerlidir.`,s:`Hata durumunda erişim verme, veri sızdırmadan ilerlet.`},"selfq-v9:q10":{n:`X-Powered-By header'ını kaldırmak gereksiz bilgiyi azaltır.`,e:`Header teknolojiyi haritalamaya yardım edebilir ama kendi başına bir açık değildir.`,p:`Güncellemelerin, yetki kontrollerinin ve diğer korumaların yerini tutmaz.`,s:`Gereksiz bilgiyi kaldır ve uygulamayı güvence altına almaya devam et.`},"selfq-v9:r1":{n:`Secure yalnızca APP_ENV tam olarak production iken açılıyorsa eksik veya yanlış yazılmış değer Secure'u kapatır.`,e:`APP_ENV hiç yoksa Secure false olur.`,p:`Bu bir güvensiz varsayılan boşluğudur.`,s:`Bilinçli yerel istisna tanımla; eksik ve bilinmeyen değerleri güvenli ele al.`},"selfq-v9:r2":{n:`Express middleware'leri sırayla çalışır. Güvenlik header'ı, kod statik dosyalardan sonra eklenmişse statik yanıtlar bunu alamaz.`,e:`Statik bir dosya yanıtı CSP olmadan gidebilir.`,p:`Header, almaması gereken yanıtlardan önce konmalı.`,s:`Güvenlik header'larını önce ekle ve bir statik kaynağı da test et.`},"selfq-v9:r3":{n:`Veritabanı sorun çıkarınca sayfayı yine de çalıştıran kontrol açık (fail open) başarısız olur.`,e:`Hata durumunda erişim verilirse yetki kontrolü fiilen kapanır.`,p:`Erişilebilirliği iyileştirmek kontrolü devre dışı bırakmak anlamına gelmemeli.`,s:`Karar veremiyorsa reddet veya hatanın isteği durdurmasına izin ver.`},"selfq-v9:r4":{n:`CSP açık ve HttpOnly true olsa bile ham HTML yorum yazdırmak güvensizdir.`,e:`Ham HTML sahte bir bağlantıya dönüşebilir.`,p:`CSP inline betikleri engeller ama HTML kodlaması değildir.`,s:`Yazdırırken <%= ile doğru kodlama kullan; her katman kalsın.`},"selfq-v9:r5":{n:`Yetkisiz okumada da 404 dönmek, bir talebin var olduğunu ele vermemeyi sağlar.`,e:`403 ile 404 farklıysa Alice o talebin var olduğunu anlar.`,p:`Durum kodu farkı bilgi sızdırabilir; yanıt ve zamanlama farkları da olabilir.`,s:`İkisi için 404 dön ve yetki kontrolünü koru.`},"selfq-v9:r6":{n:`Dersteki ortam modeli makuldür: yalnızca açıkça development yerel geri dönüşü kullanabilir, diğer modlar bir sır gerektirir.`,e:`Yanlış ayar uygulamanın başlamamasına yol açar.`,p:`Kural bir değerin var olduğunu kontrol eder ama güçlü bir sır olduğunu kanıtlamaz.`,s:`Reddedilen ve izin verilen başlatmaları test et.`}},Xe={"boss-A:off-1:b":`Yetkili olanları döndürüp yasakları atlamak olmaz; sözleşme hiçbir içerik verilmemesini ister`,"boss-A:off-1:c":`404 fatura yokken kullanılır; yetkisizlik 403'tür`,"boss-A:off-2:b":`support faturalarda user ile aynıdır, tümünü göremez`,"boss-A:off-2:c":`Sadece admin tüm faturaları görür; user ve support göremez`,"boss-A:off-3:b":`Yetkililer 200 ile dönerse yetkisiz olanın varlığı sezdirilir; sözleşme reddi ister`,"boss-A:off-3:c":`Sadece ilk faturayı kontrol etmek, diğerlerini yetkisiz bırakır; her biri kontrol edilmeli`,"boss-A:off-4:b":`Doğru olan budur: sunucuda oturumdaki kullanıcıya karşı kontrol; bu bağlı olunması gereken şeydir`,"boss-A:off-4:c":`Admin'in tüm faturalara erişmesi yetki matrisinin parçasıdır; sorun değildir`,"boss-A:off-5:b":`Sıra istemcinin gönderdiği gibi değil, id'ye göre artan olmalı`,"boss-A:off-5:c":`Başarıda 200 döner; 201 ve boş gövde sözleşmede yok`,"boss-A:off-6:b":`403 yetki sorunu içindir; biçim ve yokluk ayrı kodlardır`,"boss-A:off-6:c":`Biçim 400, yokluk 404'tür; ikisi aynı olmaz`,"boss-B:off-1:b":`Sütun adı ve sıralamayı kullanıcı belirlerse injection olur; kural bunu yasaklar`,"boss-B:off-1:c":`Yapıyı hiçbir rol belirleyemez, yönetici bile`,"boss-B:off-2:b":`Değeri yok sayıp varsayılana dönmek sözleşmeye aykırı; 400 beklenir`,"boss-B:off-2:c":`403 yetki içindir; geçersiz parametre 400 invalid_parameter'dır`,"boss-B:off-3:b":`id ve owner_user_id izinli sort değerleri değildir`,"boss-B:off-3:c":`Herhangi bir sütun adı kabul etmek injection kapısıdır; liste sabittir`,"boss-B:off-4:b":`Support tüm talepleri görür, sıradan kullanıcı görmez`,"boss-B:off-4:c":`Sadece açık talepler diye bir kural yok; kendi talepleri kapsamı vardır`,"boss-B:off-5:b":`Doğrudan SQL metnine eklemek injection'dır`,"boss-B:off-5:c":`Kesme işaretiyle reddetmek olağan aramayı bozar; işlev bunun çalışmasını ister`,"boss-C:off-1:b":`Body'deki user_id istemci verisidir, güvenilmez`,"boss-C:off-1:c":`URL'deki hesap numarası da istemciden gelir`,"boss-C:off-2:b":`Yanlış mevcut parolayla değişiklik yapılamaz`,"boss-C:off-2:c":`Sözleşme 403 değil 400 invalid_current_password ister`,"boss-C:off-3:b":`Kısa parola kabul edilmez, sadece uyarı yetmez`,"boss-C:off-3:c":`invalid_current_password mevcut parola içindir; yeni parola için invalid_new_password`,"boss-C:off-4:b":`Yanıtta bir kez bile dönmez`,"boss-C:off-4:c":`Debug için bile loga yazılmaz`,"boss-C:off-5:b":`Eski parola bir süre çalışmaz; hemen geçersizdir`,"boss-C:off-5:c":`Tüm oturumları düşürmek gereksinimlere dahil değildir`,"boss-C:off-6:b":`Zorunlu değildir, gereksinimlere dahil değildir`,"boss-C:off-6:c":`Admin hesapları için de bir zorunluluk yok`,"boss-D:off-1:b":`Production dışında otomatik açmak varsayılanı açık yapar; kural bunu yasaklar`,"boss-D:off-1:c":`1, yes, TRUE sözleşmedeki tam dizge değildir`,"boss-D:off-2:b":`Etkin değilken 404 dönmeli; iki durum aynı olmaz`,"boss-D:off-2:c":`Yetkisiz rol 403 alır; ikisi de 404 değildir`,"boss-D:off-3:b":`Tüm AppConfig, secret ve DB yolu sızıntıdır`,"boss-D:off-3:c":`Stack ve ham iç hata mesajı yanıtta olmaz`,"boss-D:off-4:b":`Stack ve ham hata iletisi dönmek bilgi sızıntısıdır`,"boss-D:off-4:c":`200 ve boş gövde hatayı gizler ve yanlış sinyal verir`,"boss-D:off-5:b":`support dahil değildir`,"boss-D:off-5:c":`Her giriş yapmış rol değil, yalnızca admin`,"boss-E:off-1:b":`Önizleme kaydetmez`,"boss-E:off-1:c":`HTML olarak yorumlamak XSS'e yol açar; metin aynen gösterilir`,"boss-E:off-2:b":`"Güvenli" etiketleri işlemek sınırı bulanıklaştırır; hepsi metin olmalı`,"boss-E:off-2:c":`Sadece <script> silip basmak yetersizdir`,"boss-E:off-3:b":`Bilinen yükleri engellemek yeterli garanti vermez`,"boss-E:off-3:c":`<script> silmek yeterli değil; başka biçimler vardır`,"boss-E:off-4:b":`Sözleşmede başlık ve JSON gövdesi yok; üç yer farklı`,"boss-E:off-4:c":`Sadece öğe içeriği değil; üç yer vardır`,"boss-E:off-5:b":`HTML işaretlemesi olarak yorumlanmaz`,"boss-E:off-5:c":`Bu karakterlerle istek 400 ile reddedilmez, metin olarak gösterilir`,"boss-E:off-6:b":`İkisi de 404 değildir; erişimsizlik 403`,"boss-E:off-6:c":`İkisi de 403 değildir; olmayan talep 404`,"selfq-v10:q1:o0":`Liste sırası kök neden değil`,"selfq-v10:q1:o1":`Kimliğin kısa olması kök neden değil`,"selfq-v10:q1:o3":`Buton varlığı kök neden değil`,"selfq-v10:q2:o1":`Arka plan rengi güvenlikle ilgisiz`,"selfq-v10:q2:o2":`Alan sayısı sunucunun kontrolünü göstermez`,"selfq-v10:q2:o3":`Buton metni güvenlik değildir`,"selfq-v10:q3:o0":`Sadece Alice-Bob reddi her şeyi reddedeni yakalamaz`,"selfq-v10:q3:o2":`"Forbidden" aramak işlevi doğrulamaz`,"selfq-v10:q3:o3":`Buton görünürlüğü yetki testi değil`,"selfq-v10:q4:o0":`Başka HTTP metodu test etmek bu değil`,"selfq-v10:q4:o1":`SecureHub'da admin bir roldür`,"selfq-v10:q4:o2":`Support başkalarının taleplerini okuyabilir`,"selfq-v10:q5:o1":`Durum kodlarının önemi vardır`,"selfq-v10:q5:o2":`Sadece menüye bakmak yetmez`,"selfq-v10:q5:o3":`Oturum çerezi tüm rol kararlarını içermez`,"selfq-v10:q6:o0":`Büyük harfler burada konu değil`,"selfq-v10:q6:o1":`Listede olması yetki testi değil`,"selfq-v10:q6:o3":`CSP burada ilgisiz`,"selfq-v10:q7:o0":`Başkasının nesnesini istemek yetki konusu`,"selfq-v10:q7:o2":`Yetki hataları ayrı bir kontrol`,"selfq-v10:q7:o3":`Index SQL güvenliği değil`,"selfq-v10:q8:o0":`Yorumları okunamaz yapmaz, sorun bu değil`,"selfq-v10:q8:o1":`SQL injection ayrı konu`,"selfq-v10:q8:o2":`Rol değiştirmekle ilgisiz`,"selfq-v10:q9:o1":`Herkes her şeyi okuyamaz`,"selfq-v10:q9:o2":`Support kendi talepleriyle sınırlı değil`,"selfq-v10:q9:o3":`Kullanıcı profilinde rolünü belirleyemez`,"selfq-v10:q10:o0":`Sonraki testin düzeltmesine güvenmek kırılgan`,"selfq-v10:q10:o1":`Rastgele sıra yalıtım sağlamaz`,"selfq-v10:q10:o3":`Aynı yükseltilmiş kullanıcıyı paylaşmak durumu sızdırır`,"selfq-v10:r1:o0":`Kullanıcı sadece kendi bağlantısını görse de URL elle yazılır`,"selfq-v10:r1:o1":`Liste filtresi detay route'unu korumaz`,"selfq-v10:r1:o3":`Liste her zaman tüm faturaları göstermeli diye bir kural yok`,"selfq-v10:r2:o1":`Değişken adı sorun değil`,"selfq-v10:r2:o2":`HttpOnly bu route'la ilgisiz`,"selfq-v10:r2:o3":`prepare tek başına güvenli yapmaz`,"selfq-v10:r3:o0":`Yorumun kaydedilmesi sorun değil`,"selfq-v10:r3:o1":`Değerin string olması sorun değil`,"selfq-v10:r3:o2":`Görünümün li kullanması sorun değil`,"selfq-v10:r4:o0":`Aynı gövdeyle GET zaten kontrol altında`,"selfq-v10:r4:o2":`Başka ana sayfa ilgisiz`,"selfq-v10:r4:o3":`router.all sadece GET demek değildir`,"selfq-v10:r5:o0":`Sayıların string olması konu değil`,"selfq-v10:r5:o1":`prepare yerine eval kullanılmaz`,"selfq-v10:r5:o3":`Boşluk güvenlik kriteri değil`,"selfq-v10:r6:o1":`role formdan okunmamalı`,"selfq-v10:r6:o2":`Butonu gizlemek güvenlik değil`,"selfq-v10:r6:o3":`request.body'nin tamamı saklanmamalı`,"selfq-v11:q1:o0":`Stack trace iç yapıyı açar`,"selfq-v11:q1:o2":`200 ile "Error" yanlış başarı sinyalidir`,"selfq-v11:q1:o3":`Veritabanı yolu da iç bilgidir`,"selfq-v11:q2:o0":`Sayfa güzel görünse de yanlış sinyal verir`,"selfq-v11:q2:o1":`HttpOnly ile ilgisi yok`,"selfq-v11:q2:o3":`İç ayrıntıyı gizlemenin tek yolu bu değil`,"selfq-v11:q3:o1":`Tüm request nesnesi body ve headers taşır`,"selfq-v11:q3:o2":`Oturum çerezi sırdır`,"selfq-v11:q3:o3":`Hiç olay olmazsa hata ayıklanamaz`,"selfq-v11:q4:o0":`E-posta HTTP'de gönderilebilir`,"selfq-v11:q4:o1":`E-posta rolü değiştirmez`,"selfq-v11:q4:o2":`E-posta alanı her zaman şifreli değildir`,"selfq-v11:q5:o1":`Parolalar loglanmamalı`,"selfq-v11:q5:o2":`Boş log saldırıları fark ettirmez`,"selfq-v11:q5:o3":`Loglama parola doğrulamasının yerine geçmez`,"selfq-v11:q6:o0":`Amaç gerçek logları silmek değil`,"selfq-v11:q6:o2":`slice şifrelemez`,"selfq-v11:q6:o3":`Eski loglar bazen ilgilidir`,"selfq-v11:q7:o0":`originalUrl ve query token taşıyabilir`,"selfq-v11:q7:o1":`Tüm header'lar da sır içerebilir`,"selfq-v11:q7:o3":`Değişken adı değiştirmek değeri gizlemez`,"selfq-v11:q8:o0":`Express APP_ENV'e bakmaz`,"selfq-v11:q8:o1":`userId saklamak ilgisiz`,"selfq-v11:q8:o2":`Her modda aynı yanıtı garanti etmez`,"selfq-v11:q9:o0":`Sadece sayfayı açan kişi değil`,"selfq-v11:q9:o1":`İç loglar da korunmalı`,"selfq-v11:q9:o3":`Sadece DB yöneticisi değil`,"selfq-v11:q10:o1":`Eksikliği geri getirmek gerekmez`,"selfq-v11:q10:o2":`Arama testlerini silmek koruma kaybıdır`,"selfq-v11:q10:o3":`Parolayı loglamak yanlış`,"selfq-v11:r1:o0":`Durum 200 olmamalı`,"selfq-v11:r1:o2":`Tüm hatalar 404 olmaz`,"selfq-v11:r1:o3":`JSON içinde stack zararsız değildir`,"selfq-v11:r2:o0":`Başka alan adları da parola içerebilir`,"selfq-v11:r2:o1":`Log sunucuda olsa da sızabilir`,"selfq-v11:r2:o3":`Parolayı geri koymak çözüm değil`,"selfq-v11:r3:o1":`Logları test etmek mümkündür`,"selfq-v11:r3:o2":`some bir giriş başlatmaz`,"selfq-v11:r3:o3":`Tüm parolaları kontrol etmek gerekmez`,"selfq-v11:r4:o0":`request.body loglamak sır sızdırır`,"selfq-v11:r4:o1":`SQL sorgusunu göstermek sızıntıdır`,"selfq-v11:r4:o2":`Başarı ve başarısızlık aynı durumda olmamalı`,"selfq-v11:r5:o0":`method saklanabilir`,"selfq-v11:r5:o2":`status kaldırılmaz`,"selfq-v11:r5:o3":`URL'leri şifrelemek gerekmez`,"selfq-v11:r6:o0":`email her zaman loglanmamalı`,"selfq-v11:r6:o1":`Tek başına tüm girişin güvenli olduğunu kanıtlamaz`,"selfq-v11:r6:o3":`Bilinmeyen hesaba uydurma kimlik verilmez`,"selfq-v12:q1:o0":`Yeni çerçeve öğrenilmez`,"selfq-v12:q1:o2":`Sınavın istediğinden fazla açık aranmaz`,"selfq-v12:q1:o3":`Testlerini kontrol listesiyle değiştirme`,"selfq-v12:q2:o0":`"Güvensiz hissettiriyor" ölçülemez`,"selfq-v12:q2:o1":`"Bir yerde büyük hata" yer göstermez`,"selfq-v12:q2:o3":`"Test kırmızı" nedeni söylemez`,"selfq-v12:q3:o1":`"Başkası da gördü" tekrarlanabilir değil`,"selfq-v12:q3:o2":`Koda atıf olmayan diyagram yetmez`,"selfq-v12:q3:o3":`Üretim bilgisi gerekmemeli`,"selfq-v12:q4:o0":`Sıra kuralı yok`,"selfq-v12:q4:o1":`Dosya sayısı amaç değil`,"selfq-v12:q4:o2":`Pozitif test tüm saldırıları durdurmaz`,"selfq-v12:q5:o1":`Kur-Başlat-Tıkla-Kaydet-Kapat kursla ilgisiz`,"selfq-v12:q5:o2":`Planla-Tasarla-Yayınla ilgisiz`,"selfq-v12:q5:o3":`Kopyala-Gizle-Sil-Reddet-Unut ilgisiz`,"selfq-v12:q6:o0":`Tüm saldırıların imkânsız olduğu iddiası abartıdır`,"selfq-v12:q6:o2":`"npm test yeşil" gerekçe değildir`,"selfq-v12:q6:o3":`Sözcük listelemek açıklama değildir`,"selfq-v12:q7:o0":`Yeni açık bulmak gerekmez`,"selfq-v12:q7:o1":`En çok kod satırı en iyi sonuç değil`,"selfq-v12:q7:o3":`Doküman çalışan düzeltmenin yerini tutmaz`,"selfq-v12:q8:o0":`Bilgisayarda başlaması yetmez`,"selfq-v12:q8:o1":`Yerel dalda olması yetmez`,"selfq-v12:q8:o2":`Çalışma uygulamasının yüzde 100 göstermesi teslim değil`,"selfq-v12:q9:o1":`Tüm çözümü açık kanalda paylaşmak yanlış`,"selfq-v12:q9:o2":`Üretim sırlarını notlara koymak yanlış`,"selfq-v12:q9:o3":`Başkasının uygulamasının senin gerekçelendirmenin yerini alması yanlış`,"selfq-v12:q10:o0":`Yeni parola algoritması anılmıyor`,"selfq-v12:q10:o2":`Test yazmayı bırakmak değil`,"selfq-v12:q10:o3":`Arayüzde düğme gizlemek değil`,"selfq-v12:r1:o0":`Güvenlik sözcükleri açıklama değil`,"selfq-v12:r1:o2":`Ana sayfa ekran görüntüsü kod yeri değil`,"selfq-v12:r1:o3":`Aynı cümleyi tüm alanlara kopyalamak tanımlama değil`,"selfq-v12:r2:o0":`Gelecekteki tüm kimlikleri durdurmaz`,"selfq-v12:r2:o1":`Girdiyi otomatik güvenli yapmaz`,"selfq-v12:r2:o3":`Fatura listesi tüm faturaları göstermeli diye bir kural yok`,"selfq-v12:r3:o1":`Bu iddia testle desteklenebilir: çağrı tam o durumda reddedici durum aldı`,"selfq-v12:r3:o2":`Bu iddia da doğru: pozitif durumla karşılaştırma gerçekten gerekir`,"selfq-v12:r3:o3":`Bu iddia da doğru: her şeyi reddeden uygulama da testi geçebilir`,"selfq-v12:r4:o0":`Sadece durumu tutmak testi zayıflatır`,"selfq-v12:r4:o1":`Butonun kaybolması kanıt değil`,"selfq-v12:r4:o2":`"güvenli" sözcüğünü aramak kanıt değil`,"selfq-v12:r5:o0":`Temiz yerel durum GitHub'da olduğunu kanıtlamaz`,"selfq-v12:r5:o2":`Testleri silmek çözüm değil`,"selfq-v12:r5:o3":`Klasör adı değiştirmek çözüm değil`,"selfq-v12:r6:o0":`Gelecekteki tüm değişikliklerin güvenli olduğunu kanıtlamaz`,"selfq-v12:r6:o1":`Kodun ve testlerin yerini tutmaz`,"selfq-v12:r6:o3":`VG için her zaman yeni bir açık gerekmez`,"selfq-v7:q1:o0":`Parola her istekte gönderilmez`,"selfq-v7:q1:o2":`Kimliği URL'ye koymak değiştirilebilir`,"selfq-v7:q1:o3":`Rol gizli form alanına konmaz, o istemci verisidir`,"selfq-v7:q2:o0":`Çerezde düz metin userId olsaydı istemci değiştirebilirdi`,"selfq-v7:q2:o1":`localStorage istemcide durur, sunucu verisi değildir`,"selfq-v7:q2:o3":`users tablosu IP'ye bağlı bir oturum deposu değildir`,"selfq-v7:q3:o0":`Amaç hız değil, güncel yetki`,"selfq-v7:q3:o2":`Express bunu zorunlu kılmıyor`,"selfq-v7:q3:o3":`Oturum sayı dışında veri de saklayabilir`,"selfq-v7:q4:o0":`Çerez silmek oturumu kapatmaz, sorun var`,"selfq-v7:q4:o2":`clearCookie çalışır, sorun o değil`,"selfq-v7:q4:o3":`Yönlendirme hedefi sorun değil`,"selfq-v7:q5:o0":`Amaç çerezi kısaltmak değil`,"selfq-v7:q5:o2":`Parola hash'i bununla ilgili değil`,"selfq-v7:q5:o3":`Sepet boşaltmakla ilgisi yok`,"selfq-v7:q6:o0":`Şifresiz HTTP'yi Secure bayrağı ilgilendirir`,"selfq-v7:q6:o2":`Başka sitelerin göndermesi SameSite konusudur`,"selfq-v7:q6:o3":`Geliştirici araçlarında çerez hâlâ görünür`,"selfq-v7:q7:o0":`Formda tek alan olması istemciyi sınırlamaz`,"selfq-v7:q7:o2":`req.user.id doğru kaynak, sorun o değil`,"selfq-v7:q7:o3":`Spread hızı güvenlikle ilgili değil`,"selfq-v7:q8:o0":`Formdan kaldırmak istemciyi durdurmaz`,"selfq-v7:q8:o1":`JavaScript kontrolü istemci tarafıdır, atlanır`,"selfq-v7:q8:o2":`Denylist sonradan eklenen hassas sütunları unutur`,"selfq-v7:q9:o0":`Gizli alan istemcide değişir`,"selfq-v7:q9:o1":`disabled alan da değiştirilebilir`,"selfq-v7:q9:o3":`İmzasız çerez değiştirilebilir`,"selfq-v7:q10:o0":`İkisi SQL injection değil`,"selfq-v7:q10:o2":`Tersine: admin dikeydir, fatura yataydır`,"selfq-v7:q10:o3":`Session fixation farklı bir konu`,"selfq-v7:r1:o0":`Gizli alan güvenlik değildir`,"selfq-v7:r1:o2":`req.user.id burada oturumdan geliyor, sorun o değil`,"selfq-v7:r1:o3":`productId tipi bu sorunun konusu değil`,"selfq-v7:r2:o0":`Çerezi sunucunun koyması güvenlik sağlamaz`,"selfq-v7:r2:o2":`Sorun 401/403 seçimi değil`,"selfq-v7:r2:o3":`HttpOnly kullanıcı değişikliğini engellemez`,"selfq-v7:r3:o0":`req.user oturumdan gelse de body alanları yazılıyor`,"selfq-v7:r3:o2":`Sorun Object.assign'ın eski olması değil`,"selfq-v7:r3:o3":`Formdaki alanlar istemciyi sınırlamaz`,"selfq-v7:r4:o0":`Giriş yapmış olmak yetkili olmak değildir`,"selfq-v7:r4:o2":`Oturumun silinme sırası sorun değil`,"selfq-v7:r4:o3":`Number() kimliği doğrulamaz`,"selfq-v7:r5:o1":`role gönderilebilir ama kod okumuyor`,"selfq-v7:r5:o2":`trim() burada ek doğrulama değil, sorun yok`,"selfq-v7:r5:o3":`Admin kontrolüne gerek yok, kendi profilini değiştiriyor`,"selfq-v7:r6:o0":`Form tek başına durdurmaz`,"selfq-v7:r6:o2":`req.user.id formdan gelmemeli, oturumdan`,"selfq-v7:r6:o3":`HTTPS istemci değişikliğini engellemez`,"selfq-v8:q1:o0":`Base64 şifreleme değil, kolayca çözülür`,"selfq-v8:q1:o1":`Aynı yerdeki anahtarla şifre, anahtar da sızarsa açılır`,"selfq-v8:q1:o3":`Tuzsuz düz SHA-256 hızlı ve zayıftır`,"selfq-v8:q2:o0":`Saldırgan sadece beklemez, aktif tahmin eder`,"selfq-v8:q2:o1":`SHA-256'nın "anahtarı" yok, çözme diye bir şey yok`,"selfq-v8:q2:o2":`Hash tek yönlü ama tahmin yöntemi hâlâ işler`,"selfq-v8:q3:o1":`Salt parolayı tahmin edilmez yapmaz`,"selfq-v8:q3:o2":`Salt şifrelemez`,"selfq-v8:q3:o3":`Salt yavaş algoritmanın yerini tutmaz`,"selfq-v8:q4:o0":`Parola ek sütunda saklanmaz`,"selfq-v8:q4:o1":`Yeni salt ile hash'leyip karşılaştırmak hiç eşleşmez`,"selfq-v8:q4:o3":`Hash çözülemez`,"selfq-v8:q5:o0":`Amaç dosyayı uzatmak değil`,"selfq-v8:q5:o2":`bcrypt iki çağrı istemez`,"selfq-v8:q5:o3":`Yanlış parola oturum almamalı`,"selfq-v8:q6:o0":`Özel anahtar sunucuya gitmez`,"selfq-v8:q6:o1":`PIN sunucuda saklanmaz`,"selfq-v8:q6:o2":`Parola saklanmaz`,"selfq-v8:q7:o1":`Ortam değişkenleri de route ile sızar`,"selfq-v8:q7:o2":`Admin'in tüm anahtarlara ihtiyacı yok`,"selfq-v8:q7:o3":`HTML kodlaması okunmayı engellemez`,"selfq-v8:q8:o0":`Sadece Alice'in reddedilmesi yetmez`,"selfq-v8:q8:o1":`Sadece admin'in 200 alması sızıntıyı kontrol etmez`,"selfq-v8:q8:o3":`Menüde link olmaması güvenlik değil`,"selfq-v8:q9:o0":`Dosya adı değişince geçmiş durur`,"selfq-v8:q9:o2":`Yorum eklemek anahtarı korumaz`,"selfq-v8:q9:o3":`Base64 geçmişteki anahtarı gizlemez`,"selfq-v8:q10:o0":`Tüm request.body parola içerebilir`,"selfq-v8:q10:o1":`Oturum çerezi de sırdır`,"selfq-v8:q10:o2":`Tüm yapılandırma sır içerir`,"selfq-v8:r1:o0":`Base64 koruma sağlamaz`,"selfq-v8:r1:o2":`Sütun adı koruma değildir`,"selfq-v8:r1:o3":`İki kez Base64 de çözülür`,"selfq-v8:r2:o0":`Salt'ın gizli olması gerekmez`,"selfq-v8:r2:o1":`Parola şifrelenmez`,"selfq-v8:r2:o3":`Her iki hash'i saklamak gerekmiyor`,"selfq-v8:r3:o0":`Admin zorunlu olsa da sır hâlâ gider`,"selfq-v8:r3:o1":`Anahtarın ortamdan gelmesi sızıntıyı önlemez`,"selfq-v8:r3:o2":`HTTPS okuyan tarafı değiştirmez`,"selfq-v8:r4:o1":`Headers çerez ve token taşıyabilir`,"selfq-v8:r4:o2":`Başka logger aynı veriyi yazar`,"selfq-v8:r4:o3":`Geceleri loglamak sırrı gizlemez`,"selfq-v8:r5:o0":`Sadece Alice'in reddi sızıntıyı kapsamaz`,"selfq-v8:r5:o2":`Boş yanıt güvenli sayılmaz`,"selfq-v8:r5:o3":`Test üretim anahtarını okumamalı, yerel değer kullan`,"selfq-v8:r6:o0":`Salt hash'in içinde saklanır, ayrı dosya gerekmez`,"selfq-v8:r6:o1":`Aynı parola farklı saklanan metin vermelidir`,"selfq-v8:r6:o3":`Parola çözülebilir olmamalı`,"selfq-v9:q1:o0":`Kontrol listesi varsayılan değildir`,"selfq-v9:q1:o2":`Hepsini açık bırakmak güvensiz varsayılandır`,"selfq-v9:q1:o3":`Güvenlik testi sadece üretim kodu için değildir`,"selfq-v9:q2:o0":`Aynı wifi'deki bilgisayarlar bağlanamaz, loopback sadece yerel`,"selfq-v9:q2:o1":`HTTPS otomatik olmaz`,"selfq-v9:q2:o3":`Yerel tarayıcılar bağlanabilir`,"selfq-v9:q3:o1":`Secure veritabanını şifrelemez`,"selfq-v9:q3:o2":`JavaScript okuması HttpOnly konusudur`,"selfq-v9:q3:o3":`Secure çağrıları HTTPS'e çevirmez`,"selfq-v9:q4:o0":`Varsayılan true olduğu için çerez okunamaz kalır`,"selfq-v9:q4:o1":`Test kırmızı olmak zorunda değil`,"selfq-v9:q4:o2":`SameSite ayrı bir ayardır`,"selfq-v9:q5:o0":`"prod" production sayılmaz`,"selfq-v9:q5:o2":`Uygulama kendiliğinden durmaz`,"selfq-v9:q5:o3":`Express yazım hatasını düzeltmez`,"selfq-v9:q6:o0":`XSS olmadığını kanıtlamaz`,"selfq-v9:q6:o1":`Yorumların kodlandığını kanıtlamaz`,"selfq-v9:q6:o3":`Tarayıcı davranışını test etmez`,"selfq-v9:q7:o1":`HttpOnly betiği durdurmaz`,"selfq-v9:q7:o2":`Betik sadece resim okumakla sınırlı değil`,"selfq-v9:q7:o3":`HttpOnly varken çerez doğrudan okunamaz`,"selfq-v9:q8:o0":`CSP tüm HTML'i engellemez`,"selfq-v9:q8:o1":`Oturum çerezi kaybolmaz`,"selfq-v9:q8:o2":`Dış bağlantılar otomatik devre dışı kalmaz`,"selfq-v9:q9:o0":`true döndürmek hatayı gizleyip erişim verir`,"selfq-v9:q9:o2":`Geçici admin vermek yetki yükseltir`,"selfq-v9:q9:o3":`Düğmeyi gizleyip işlemi yapmak güvenlik değil`,"selfq-v9:q10:o0":`Header sürüm numarasını otomatik göstermez`,"selfq-v9:q10:o1":`Header olmadan da çerçeve tanınabilir`,"selfq-v9:q10:o3":`Çerçeveyi gizlemek açıkları zararsız yapmaz`,"selfq-v9:r1:o0":`Ortam adları her zaman production değildir`,"selfq-v9:r1:o1":`Sorun HttpOnly değil`,"selfq-v9:r1:o3":`Secure HTTPS sunucusu başlatmaz`,"selfq-v9:r2:o1":`next() diğer route'ları kapatmaz`,"selfq-v9:r2:o2":`CSP aynı origin'den gelen CSS'i her zaman engellemez`,"selfq-v9:r2:o3":`Header önceki yanıtlara uygulanmaz`,"selfq-v9:r3:o0":`try/catch kullanılabilir, sorun açık başarısızlık`,"selfq-v9:r3:o1":`localStorage'a loglamak çözüm değil`,"selfq-v9:r3:o2":`Herkesi admin yapmak yetkiyi kaldırmaktır`,"selfq-v9:r4:o0":`CSP yorumları metne çevirmez`,"selfq-v9:r4:o2":`"script" sözcüğü olmaması güvenlik değil`,"selfq-v9:r4:o3":`CSP HttpOnly'yi etkisiz kılmaz`,"selfq-v9:r5:o0":`403'te içeriği göstermek talebi açar`,"selfq-v9:r5:o1":`requireAuth kaldırılmaz`,"selfq-v9:r5:o3":`Rastgele durum seçmek anlamsızdır`,"selfq-v9:r6:o1":`Geri dönüş prodda izinli olmamalı`,"selfq-v9:r6:o2":`Güvenlik sadece hata mesajından gelmez`,"selfq-v9:r6:o3":`Sır gücünü kanıtlamaz`};function Ze(e){return Ye[e]}function Qe(e,t){return Xe[t.id]??Xe[`${e}:${t.id}`]??t.explain}function $e({kart:e,baslik:t,onNext:n,nextLabel:r,game:i}){return(0,R.jsxs)(`section`,{className:`og-card`,"aria-label":`Öğren kartı`,children:[(0,R.jsxs)(`div`,{className:`og-tag`,children:[`📚 Öğren`,t?` · ${t}`:``]}),(0,R.jsxs)(`p`,{className:`og-row`,children:[(0,R.jsx)(`b`,{children:`🔎 Ne?`}),` `,e.n]}),(0,R.jsxs)(`p`,{className:`og-row`,children:[(0,R.jsx)(`b`,{children:`🧩 Mini örnek:`}),` `,e.e]}),(0,R.jsxs)(`p`,{className:`og-row`,children:[(0,R.jsx)(`b`,{children:`🎯 Neden önemli?`}),` `,e.p]}),(0,R.jsxs)(`p`,{className:`og-row og-safe`,children:[(0,R.jsx)(`b`,{children:`✅ Güvenli yol:`}),` `,e.s]}),e.c?(0,R.jsx)(`pre`,{className:`og-code`,children:e.c}):null,n?(0,R.jsx)(`button`,{type:`button`,className:i?`g-btn g-big`:`btn`,onClick:n,children:r??`Anladım, soruya geç ➜`}):null]})}function et({qid:e,options:t,revealed:n}){let r=t.find(e=>e.correct),i=t.filter(e=>!e.correct);return r?(0,R.jsxs)(`div`,{className:`og-explain`,children:[(0,R.jsxs)(`div`,{className:`og-right`,children:[(0,R.jsx)(`strong`,{children:n?`👀 Doğru cevap`:`✅ Doğru!`}),(0,R.jsx)(`p`,{className:`og-opt-text`,children:r.text}),(0,R.jsx)(`p`,{children:r.explain}),r.explainSv?(0,R.jsxs)(`p`,{className:`og-sv`,children:[`🇸🇪 `,r.explainSv]}):null]}),(0,R.jsxs)(`div`,{className:`og-wrongs`,children:[(0,R.jsx)(`strong`,{children:`Diğer şıklar neden olmaz?`}),(0,R.jsx)(`ul`,{children:i.map(t=>(0,R.jsxs)(`li`,{children:[(0,R.jsxs)(`span`,{children:[`❌ `,t.text]}),(0,R.jsx)(`small`,{children:Qe(e,t)})]},t.id))})]})]}):null}function tt({levelId:e,steps:t,onComplete:n}){let{progress:r,completeStep:i}=z(),[a,o]=(0,f.useState)(0),[s,c]=(0,f.useState)(null),[l,u]=(0,f.useState)([]),[d,p]=(0,f.useState)(!1),[m,h]=(0,f.useState)(!1),[g,_]=(0,f.useState)([]),v=t[a],y=L(e,a),b=r.completedSteps.includes(y),x=(0,f.useMemo)(()=>!v||v.type===`story`?[]:v.options,[v]);if(!v)return(0,R.jsxs)(`div`,{className:`card`,children:[(0,R.jsx)(`h2`,{children:`Seviye tamam`}),(0,R.jsx)(`p`,{children:`Rozetini kazandın. Sınav tahtasına geçebilirsin.`}),(0,R.jsx)(`button`,{className:`btn`,type:`button`,onClick:n,children:`Bitir`})]});let S=()=>{c(null),u([]),p(!1),h(!1),a>=t.length-1?n():o(e=>e+1)},C=v.type===`story`?null:v,w=`${e}:${a}`,T=C?Ze(w):void 0,E=!(!T||g.includes(w)),D=t=>{!C||d||b||l.includes(t.id)||(c(t.id),t.correct?(i(e,a,l.length===0?C.xp:Math.ceil(C.xp/2)),p(!0)):u(e=>[...e,t.id]))};return(0,R.jsxs)(`div`,{className:`card`,children:[(0,R.jsxs)(`div`,{className:`meta`,children:[(0,R.jsxs)(`span`,{className:`chip`,children:[`Adım `,a+1,`/`,t.length]}),b?(0,R.jsx)(`span`,{className:`chip ok`,children:`Tamamlandı`}):null]}),(0,R.jsx)(`h2`,{children:v.title}),v.type===`story`?(0,R.jsxs)(R.Fragment,{children:[(0,R.jsx)(`p`,{className:`story`,children:v.body}),(0,R.jsx)(`button`,{className:`btn`,type:`button`,onClick:()=>{b||i(e,a,10),S()},children:`Anladım, devam`})]}):null,E&&T?(0,R.jsx)($e,{kart:T,onNext:()=>_(e=>[...e,w])}):null,!E&&(v.type===`quiz`||v.type===`code`)?(0,R.jsxs)(R.Fragment,{children:[v.type===`code`?(0,R.jsxs)(R.Fragment,{children:[(0,R.jsx)(`p`,{children:v.prompt}),(0,R.jsx)(`pre`,{children:v.snippet})]}):(0,R.jsx)(`p`,{children:v.question}),(0,R.jsx)(`div`,{className:`options`,children:x.map(e=>{let t=`option`,n=d||b;return n&&e.correct?t+=` correct`:l.includes(e.id)&&(t+=` wrong`),(0,R.jsx)(`button`,{type:`button`,className:t,disabled:n||l.includes(e.id),onClick:()=>D(e),children:e.text},e.id)})}),!d&&!b&&s&&l.includes(s)?(0,R.jsxs)(`div`,{className:`og-bad`,children:[(0,R.jsx)(`strong`,{children:`❌ Olmadı, sorun değil.`}),(0,R.jsx)(`p`,{children:(()=>{let e=x.find(e=>e.id===s);return e?Qe(w,e):``})()}),(0,R.jsx)(`p`,{children:`Başka şık dene ya da “Bilmiyorum, göster”e bas. Ceza yok.`})]}):null,d||b?(0,R.jsx)(et,{qid:w,options:x,revealed:m}):null,(0,R.jsxs)(`div`,{className:`og-row-btns`,children:[!d&&!b?(0,R.jsx)(`button`,{className:`btn ghost`,type:`button`,onClick:()=>{!C||d||b||(i(e,a,Math.ceil(C.xp/2)),h(!0),p(!0))},children:`🤷 Bilmiyorum, göster`}):null,d||b?(0,R.jsx)(`button`,{className:`btn`,type:`button`,onClick:S,children:`Sonraki`}):null]})]}):null]})}function nt(){let{progress:e}=z();return(0,R.jsxs)(`div`,{children:[(0,R.jsxs)(`section`,{className:`hero`,children:[(0,R.jsx)(`h1`,{children:`Cyber kampanyası — Lab 1–8`}),(0,R.jsx)(`p`,{children:`Her lab bir seviye. Sınav A–E ile birebir aynı kalıplar. Önce oyna, sonra sınav board’a geç.`}),(0,R.jsxs)(`div`,{className:`meta`,children:[(0,R.jsx)(c,{className:`btn`,to:`/dersler/cyber-kursplan`,children:`Kursplan ve not kriterleri`}),(0,R.jsx)(c,{className:`btn ghost`,to:`/sinav`,children:`Sınav A–E`}),(0,R.jsx)(c,{className:`btn ghost`,to:`/dersler/cyber-inspelningar`,children:`Ders kayıtları`})]})]}),(0,R.jsx)(`div`,{className:`grid`,children:B.map(t=>{let n=e.completedLabs.includes(t.id);return(0,R.jsxs)(`div`,{className:`card`,children:[(0,R.jsxs)(`div`,{className:`meta`,children:[(0,R.jsxs)(`span`,{className:`chip`,children:[`Lab `,t.number]}),t.examMap.map(e=>(0,R.jsxs)(`span`,{className:`chip accent`,children:[`Sınav `,e]},e)),n?(0,R.jsx)(`span`,{className:`chip ok`,children:`Bitti`}):null]}),(0,R.jsx)(`h3`,{children:t.title}),(0,R.jsx)(`p`,{children:t.topic}),(0,R.jsxs)(`p`,{children:[`Rozet: `,t.badge]}),(0,R.jsx)(c,{className:`btn`,to:`/cyber/${t.id}`,children:n?`Tekrar oyna`:`Başla`})]},t.id)})})]})}function rt(){let{labId:e}=d(),t=a(),{completeLab:n}=z(),r=B.find(t=>t.id===e);return r?(0,R.jsxs)(`div`,{children:[(0,R.jsxs)(`section`,{className:`hero`,children:[(0,R.jsxs)(`h1`,{children:[`Lab `,r.number,`: `,r.title]}),(0,R.jsxs)(`p`,{children:[`Sınav eşlemesi: `,r.examMap.join(`, `),` · Rozet: `,r.badge]}),(0,R.jsx)(c,{className:`btn ghost`,to:`/cyber`,children:`← Lab listesi`})]}),(0,R.jsx)(tt,{levelId:r.id,steps:r.steps,onComplete:()=>{n(r.id,r.badge),t(`/cyber`)}})]}):(0,R.jsxs)(`div`,{className:`card`,children:[(0,R.jsx)(`p`,{children:`Seviye yok.`}),(0,R.jsx)(c,{to:`/cyber`,children:`Geri`})]})}var it=/(?:youtube(?:-nocookie)?\.com\/(?:watch\?v=|embed\/|shorts\/|live\/)|youtu\.be\/)([A-Za-z0-9_-]{6,})/i,at=/vimeo\.com\/(?:video\/)?(\d+)/i,ot=/loom\.com\/(?:share|embed)\/([A-Za-z0-9]+)/i;function st(e){let t=e.trim();return t?!/^https?:\/\//i.test(t)&&!t.startsWith(`//`)?`local`:it.test(t)?`youtube`:at.test(t)?`vimeo`:ot.test(t)||/zoom\.us|mux\.com|stream\.mux/i.test(t)?`iframe`:/\.(mp4|webm|ogg)(\?|$)/i.test(t)||/\.m3u8(\?|$)/i.test(t)?`mp4`:`link`:`link`}function ct(e){return/\.m3u8(\?|$)/i.test(e)}function lt(e,t){return t===`local`?e.startsWith(`/`)?e:e.startsWith(`videos/`)?`/${e}`:`/videos/${e.replace(/^\.\//,``)}`:e}function ut(e,t){if(t===`youtube`){let t=e.match(it);return t?`https://www.youtube-nocookie.com/embed/${t[1]}?rel=0&modestbranding=1`:null}if(t===`vimeo`){let t=e.match(at);return t?`https://player.vimeo.com/video/${t[1]}`:e.includes(`player.vimeo.com`)?e:null}if(t===`iframe`||t===`link`){let n=e.match(ot);if(n)return`https://www.loom.com/embed/${n[1]}`;if(/zoom\.us\/rec\/(share|play)/i.test(e)||/player\.mux\.com|stream\.mux/i.test(e)||t===`iframe`)return e}return null}function dt(e,t){return e===`local`||e===`mp4`||ct(t)}function ft(e){let t=[],n=new Set,r=e=>{let r=e.src.trim();r&&!n.has(r)&&(n.add(r),t.push({...e,kind:e.kind||st(e.src)}))};for(let t of e.videos??[])r(t);for(let t of e.icerik??[])t.tip===`video`&&t.url&&r({title:t.baslik??t.tr??t.sv??`Video`,src:t.url,kind:st(t.url)});return t}var pt=e=>{if(!Number.isFinite(e)||e<0)return`0:00`;let t=Math.floor(e),n=Math.floor(t/3600),r=Math.floor(t%3600/60),i=String(t%60).padStart(2,`0`);return n?`${n}:${String(r).padStart(2,`0`)}:${i}`:`${r}:${i}`};function mt({title:e,src:t,kind:n,poster:r}){let i=n??st(t),a=ut(t,i),o=dt(i,t)&&!a,s=lt(t,i),c=(0,f.useRef)(null),l=(0,f.useRef)(null),u=(0,f.useRef)(void 0),[d,p]=(0,f.useState)(!1),[m,h]=(0,f.useState)(!1),[g,_]=(0,f.useState)(1),[v,y]=(0,f.useState)(0),[b,x]=(0,f.useState)(0),[S,C]=(0,f.useState)(!1),[w,T]=(0,f.useState)(!1),E=(0,f.useCallback)(()=>{C(!1),window.clearTimeout(u.current),u.current=window.setTimeout(()=>{l.current&&!l.current.paused&&C(!0)},2500)},[]);(0,f.useEffect)(()=>()=>window.clearTimeout(u.current),[]),(0,f.useEffect)(()=>{let e=()=>T(!!document.fullscreenElement);return document.addEventListener(`fullscreenchange`,e),()=>document.removeEventListener(`fullscreenchange`,e)},[]),(0,f.useEffect)(()=>{let e=l.current;e&&o&&(e.volume=g,e.muted=m)},[g,m,o]);let D=()=>{let e=l.current;e&&(e.paused?e.play():e.pause(),E())},O=e=>{let t=l.current;t&&(t.currentTime=Math.max(0,Math.min(t.duration||0,t.currentTime+e)))},ee=e=>{let t=l.current;if(!t||!b)return;let n=e.currentTarget.getBoundingClientRect();t.currentTime=Math.min(1,Math.max(0,(e.clientX-n.left)/n.width))*b,y(t.currentTime)},k=async()=>{let e=c.current;if(e)try{document.fullscreenElement?await document.exitFullscreen():await e.requestFullscreen()}catch{}},A=e=>{if(!o)return;let t=e.key;t===` `||t===`Spacebar`?(e.preventDefault(),D()):t===`ArrowLeft`?(e.preventDefault(),O(-5)):t===`ArrowRight`?(e.preventDefault(),O(5)):t===`ArrowUp`?(e.preventDefault(),_(e=>Math.min(1,e+.1)),h(!1)):t===`ArrowDown`?(e.preventDefault(),_(e=>Math.max(0,e-.1))):t===`f`||t===`F`?(e.preventDefault(),k()):(t===`m`||t===`M`)&&(e.preventDefault(),h(e=>!e))};if(!o)return a?(0,R.jsxs)(`div`,{className:`vp`,ref:c,children:[(0,R.jsx)(`div`,{className:`vp-title`,children:e}),(0,R.jsx)(`iframe`,{className:`vp-frame`,src:a,title:e,allow:`accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen`,allowFullScreen:!0})]}):(0,R.jsx)(`div`,{className:`vp`,ref:c,children:(0,R.jsxs)(`div`,{className:`vp-fallback`,children:[(0,R.jsx)(`strong`,{children:e}),(0,R.jsx)(`span`,{children:`Bu bağlantı gömülemedi. Kaynağında aç:`}),(0,R.jsx)(`a`,{href:t,target:`_blank`,rel:`noreferrer`,children:t})]})});let j=b?v/b*100:0;return(0,R.jsxs)(`div`,{className:`vp ${S?`hide-ui`:``}`,ref:c,tabIndex:0,onKeyDown:A,onMouseMove:E,onMouseLeave:()=>d&&C(!0),onDoubleClick:()=>void k(),role:`region`,"aria-label":e,children:[(0,R.jsx)(`div`,{className:`vp-title`,children:e}),(0,R.jsx)(`video`,{ref:l,className:`vp-video`,src:s,poster:r,playsInline:!0,preload:`metadata`,onClick:D,onPlay:()=>{p(!0),E()},onPause:()=>{p(!1),C(!1)},onTimeUpdate:()=>y(l.current?.currentTime??0),onDurationChange:()=>x(l.current?.duration??0),onVolumeChange:()=>{let e=l.current;e&&(_(e.volume),h(e.muted))}}),!d&&(0,R.jsx)(`button`,{className:`vp-center`,type:`button`,onClick:D,"aria-label":`Oynat`,children:(0,R.jsx)(`span`,{children:`▶`})}),(0,R.jsxs)(`div`,{className:`vp-controls`,children:[(0,R.jsx)(`div`,{className:`vp-prog`,onPointerDown:ee,role:`slider`,"aria-valuemin":0,"aria-valuemax":b,"aria-valuenow":v,"aria-label":`İlerleme`,children:(0,R.jsxs)(`i`,{children:[(0,R.jsx)(`b`,{style:{width:`${j}%`}}),(0,R.jsx)(`em`,{style:{left:`${j}%`}})]})}),(0,R.jsxs)(`div`,{className:`vp-bar`,children:[(0,R.jsx)(`button`,{className:`vp-btn`,type:`button`,onClick:D,"aria-label":d?`Duraklat`:`Oynat`,children:d?`❚❚`:`▶`}),(0,R.jsx)(`button`,{className:`vp-btn`,type:`button`,onClick:()=>h(e=>!e),"aria-label":m?`Sesi aç`:`Sessiz`,children:m||g===0?`🔇`:`🔊`}),(0,R.jsx)(`input`,{className:`vp-vol`,type:`range`,min:0,max:1,step:.01,value:m?0:g,onChange:e=>{let t=Number(e.target.value);_(t),h(t===0)},"aria-label":`Ses`}),(0,R.jsxs)(`span`,{className:`vp-time`,children:[pt(v),` / `,pt(b)]}),(0,R.jsx)(`button`,{className:`vp-btn`,type:`button`,onClick:()=>void k(),"aria-label":w?`Tam ekrandan çık`:`Tam ekran`,children:`⛶`})]})]})]})}function ht({videos:e}){let t=e??[],[n,r]=(0,f.useState)(0);if(t.length===0)return null;let i=t[Math.min(n,t.length-1)];return(0,R.jsxs)(`div`,{className:`vp-list`,children:[(0,R.jsx)(`h3`,{children:`Videolar`}),t.length>1?(0,R.jsx)(`div`,{className:`vp-pick`,children:t.map((e,t)=>(0,R.jsxs)(`button`,{type:`button`,className:t===n?`on`:``,onClick:()=>r(t),children:[t===n?`▶ `:``,e.title]},e.src))}):null,(0,R.jsx)(mt,{title:i.title,src:i.src,kind:i.kind,poster:i.poster},i.src)]})}var gt={disco:`Disco`,slack:`Slack`,repo:`Repo`,yerel:`Yerel`};function _t({kaynaklar:e}){return e?.length?(0,R.jsxs)(`div`,{className:`card`,children:[(0,R.jsx)(`h3`,{children:`Kaynaklar`}),(0,R.jsx)(`ul`,{className:`lesson-list`,children:e.map((e,t)=>(0,R.jsxs)(`li`,{children:[(0,R.jsx)(`span`,{className:`chip`,children:gt[e.tur]}),` `,e.url?(0,R.jsx)(`a`,{href:e.url,target:`_blank`,rel:`noreferrer`,children:e.yol}):(0,R.jsx)(`code`,{children:e.yol}),e.tarih?(0,R.jsxs)(`span`,{className:`muted-line`,children:[` · `,e.tarih]}):null,e.not?(0,R.jsx)(`div`,{className:`muted-line`,children:e.not}):null]},`${e.yol}-${t}`))})]}):null}function vt({bloklar:e}){return e?.length?(0,R.jsx)(R.Fragment,{children:e.map((e,t)=>(0,R.jsxs)(`div`,{className:`card icerik-blok`,children:[e.baslik?(0,R.jsx)(`h3`,{children:e.baslik}):null,e.tip===`video`&&e.url?(0,R.jsx)(mt,{title:e.baslik??e.tr??`Video`,src:e.url,kind:st(e.url)}):e.url?(0,R.jsx)(`p`,{children:(0,R.jsx)(`a`,{href:e.url,target:`_blank`,rel:`noreferrer`,children:e.url})}):null,(0,R.jsxs)(`div`,{className:`bilingual`,children:[e.sv?(0,R.jsxs)(`div`,{children:[(0,R.jsx)(`span`,{className:`lang-tag`,children:`SV`}),(0,R.jsx)(`pre`,{className:`story`,children:e.sv})]}):null,e.tr?(0,R.jsxs)(`div`,{children:[(0,R.jsx)(`span`,{className:`lang-tag`,children:`TR`}),(0,R.jsx)(`pre`,{className:`story`,children:e.tr})]}):null]})]},`${e.baslik??`blok`}-${t}`))}):null}function yt({lab:e}){return(0,R.jsxs)(`div`,{className:`card icerik-blok`,children:[(0,R.jsxs)(`div`,{className:`meta`,children:[(0,R.jsx)(`span`,{className:`chip accent`,children:`Slack lab`}),(0,R.jsx)(`span`,{className:`chip`,children:e.tarih}),(0,R.jsx)(`span`,{className:`chip`,children:e.kanal})]}),(0,R.jsx)(`h3`,{children:e.baslik}),(0,R.jsxs)(`p`,{className:`muted-line`,children:[e.kaynak.tarih,e.kaynak.not?` · ${e.kaynak.not}`:``]}),(0,R.jsxs)(`div`,{className:`bilingual`,children:[(0,R.jsxs)(`div`,{children:[(0,R.jsx)(`span`,{className:`lang-tag`,children:`SV`}),(0,R.jsx)(`pre`,{className:`story`,children:e.sv})]}),(0,R.jsxs)(`div`,{children:[(0,R.jsx)(`span`,{className:`lang-tag`,children:`TR`}),(0,R.jsx)(`pre`,{className:`story`,children:e.tr})]})]})]})}function bt({text:e}){return e?(0,R.jsx)(`div`,{className:`eksik-banner`,role:`status`,children:e}):null}var xt={tur:`repo`,yol:o(`examRepo`),not:`Resmi sınav metni, birebir.`},St=[{tip:`metin`,baslik:`Översikt / Genel bakış`,sv:`Examinationen är individuell och praktisk. Du arbetar i ett eget privat Git-repo med en version av SecureHub som innehåller fem nya eller ändrade funktioner, område A–E.

För varje område får du veta:
- vilken funktionalitet som ska fungera;
- vilka säkerhetsegenskaper implementationen ska upprätthålla;
- att den givna implementationen inte fullt ut upprätthåller dessa egenskaper.

Du får däremot inte veta exakt hur bristen ser ut, var i koden den finns eller hur den ska åtgärdas. Det är din uppgift att ta reda på det.

Du arbetar enligt kursens modell:

Identifiera → Påvisa → Åtgärda → Verifiera

Examinationen är inte ett pentest eller en CTF. Du behöver inte leta efter sårbarheter utanför område A–E, och det finns inga dolda bonusproblem.

Kända undervisningssårbarheter (V01–V08) är redan åtgärdade i examinationsversionen.`,tr:`Sınav bireysel ve uygulamalıdır. Kendi özel Git reponuzda, A–E alanlarını içeren beş yeni veya değiştirilmiş işleve sahip bir SecureHub sürümü üzerinde çalışırsınız.

Her alan için şunlar size söylenir:
- hangi işlevin çalışması gerektiği;
- uygulamanın hangi güvenlik özelliklerini sağlaması gerektiği;
- verilen uygulamanın bu özellikleri tam olarak sağlamadığı.

Ancak eksiğin tam olarak nasıl göründüğü, kodda nerede olduğu veya nasıl giderileceği söylenmez. Bunu bulmak sizin görevinizdir.

Kurs modeline göre çalışırsınız:

Tanımla → Göster → Düzelt → Doğrula

Sınav bir pentest veya CTF değildir. A–E dışındaki açıklıkları aramanız gerekmez ve gizli bonus problem yoktur.

Bilinen öğretim açıklıkları (V01–V08) sınav sürümünde zaten giderilmiştir.`},{tip:`metin`,baslik:`Inlämning / Teslim`,sv:`Ditt repo är privat och syns bara för dig och kursansvariga på Technigo. Du får det i början av kursvecka 3. Arbeta och committa löpande.

Vid deadline söndag 13 december 2026 kl. 23.59 låses repot för ändringar. Det som då finns på main är det som bedöms.

Repot ska då innehålla:
1. Din slutliga kod.
2. Dina egna tester för område A–E i tests/exam/A.test.ts till tests/exam/E.test.ts.
3. En ifylld EXAM_NOTES.md.

Mer än så behöver du inte lämna in. Antal commits, commit-meddelanden och branch-strategi bedöms inte.`,tr:`Reponuz özeldir; yalnızca sizin ve Technigo’daki ders sorumlularının görebileceği şekilde. Kursun 3. haftasının başında size verilir. Sürekli çalışın ve commit atın.

Teslim tarihi pazar 13 Aralık 2026 saat 23.59’da repo değişikliklere kilitlenir. O anda main’de ne varsa o değerlendirilir.

Repoda o anda şunlar bulunmalıdır:
1. Son kodunuz.
2. A–E alanları için kendi testleriniz: tests/exam/A.test.ts … tests/exam/E.test.ts.
3. Doldurulmuş bir EXAM_NOTES.md.

Bundan fazlasını teslim etmeniz gerekmez. Commit sayısı, commit iletileri ve dal stratejisi değerlendirilmez.`},{tip:`metin`,baslik:`Bedömning / Değerlendirme`,sv:`Godkänt (G)
Samtliga fem områden ska vara uppfyllda. För varje område gäller att:
- implementationen upprätthåller säkerhetsegenskapen;
- avsedd funktionalitet fungerar och de publika testerna passerar;
- du har identifierat grundorsaken och påvisat den reproducerbart;
- åtgärden hanterar grundorsaken, inte bara ett enskilt exempel;
- du har positiva och negativa tester som visar både säkerhetsbeteende och normal funktion;
- EXAM_NOTES.md motiverar dina val tekniskt korrekt och beskriver relevanta begränsningar.

Du behöver inte hitta eller åtgärda andra säkerhetsproblem i SecureHub än de som ingår i område A–E.

Väl godkänt (VG)
VG förutsätter att kraven för G är uppfyllda och visas genom genomgående högre kvalitet i samma arbete, exempelvis:
- tydlig identifiering av grundorsak och tillitsgränser;
- robusta, väl avgränsade och svårkringgångna kontroller;
- relevant försvar på djupet där det ger verkligt värde;
- tester som uttrycker säkerhetsegenskapen snarare än en specifik implementation, inklusive relevanta edge cases;
- precisa resonemang om vad lösningen garanterar och inte garanterar.

VG ges inte för antal tester, mängd kod, extra hittade sårbarheter eller refaktorering utan säkerhetsmässigt syfte.

Icke godkänt (IG)
IG ges om kraven för G inte är uppfyllda, exempelvis om en säkerhetsegenskap fortfarande kan brytas, om obligatorisk funktionalitet har brutits eller om identifiering, påvisande eller verifiering saknas.

Komplettering
Examinationen har två försök. Vid IG får du återkoppling kopplad till de delar som inte är uppfyllda. En komplettering kan ge vilket betyg som helst, även VG. Ett redan satt G kan däremot inte höjas till VG. Kompletteringen ska lämnas in senast två veckor efter att betyget IG har meddelats.

Muntlig verifiering
Muntlig verifiering är inget obligatoriskt moment. Den används bara om något i en inlämning behöver förtydligas, till exempel om anteckningarna och koden inte stämmer överens.`,tr:`Geçer (G)
Beş alanın tümü karşılanmalıdır. Her alan için:
- uygulama güvenlik özelliğini sağlar;
- amaçlanan işlev çalışır ve herkese açık testler geçer;
- kök nedeni tanımlamış ve tekrarlanabilir biçimde göstermişsinizdir;
- düzeltme yalnızca tek bir örneği değil, kök nedeni ele alır;
- hem güvenlik davranışını hem normal işlevi gösteren pozitif ve negatif testleriniz vardır;
- EXAM_NOTES.md seçimlerinizi teknik olarak doğru gerekçelendirir ve ilgili sınırları anlatır.

A–E dışındaki başka güvenlik sorunlarını bulmanız veya düzeltmeniz gerekmez.

İyi geçer (VG)
VG, G koşullarının karşılanmasını ve aynı işte tutarlı biçimde daha yüksek niteliği gerektirir, örneğin:
- kök nedenin ve güven sınırlarının açıkça tanımlanması;
- sağlam, iyi sınırlanmış ve aşılması zor kontroller;
- gerçek değer kattığı yerde derinlemesine savunma;
- belirli bir uygulamadan çok güvenlik özelliğini ifade eden testler, ilgili uç durumlar dahil;
- çözümün neyi garanti edip etmediğine dair kesin gerekçe.

VG; test sayısı, kod miktarı, ekstra bulunan açıklıklar veya güvenlik amacı olmayan yeniden düzenleme için verilmez.

Kalır (IG)
G koşulları karşılanmazsa verilir; örneğin bir güvenlik özelliği hâlâ bozulabiliyorsa, zorunlu işlev kırılmışsa ya da tanımlama, gösterme veya doğrulama eksikse.

Bütünleme
Sınavın iki hakkı vardır. IG’de karşılanmayan bölümlere bağlı geri bildirim alırsınız. Bütünleme herhangi bir not getirebilir, VG dahil. Verilmiş bir G, VG’ye yükseltilemez. Bütünleme, IG notunun bildirilmesinden en geç iki hafta sonra teslim edilmelidir.

Sözlü doğrulama
Sözlü doğrulama zorunlu bir aşama değildir. Yalnızca bir teslimde bir şeyin netleştirilmesi gerektiğinde kullanılır; örneğin notlar ile kod uyuşmuyorsa.`},{tip:`metin`,baslik:`Miljö, AI-regler, avgränsningar / Ortam, AI kuralları, kapsam`,sv:`Teknisk miljö: TypeScript, Express, SQLite, EJS. Node 22 eller senare. Vitest och Supertest.

Kom igång: npm install, npm run db:reset, npm test, npm run dev (http://127.0.0.1:3000).

Testkonton (inloggning med e-post, fiktiva träningskonton):
- alice@example.test / user / SecureHub!Alice1 — äger ärende 101 och 102 samt faktura 1001–1003
- bob@example.test / user / SecureHub!Bob1 — äger ärende 201 och 202 samt faktura 2001 och 2002
- sara.support@example.test / support / SecureHub!Sara1 — äger faktura 3001
- admin@example.test / admin / SecureHub!Admin1

AI-verktyg: Technigos regler i Studenthandboken gäller: du får använda AI-verktyg för idéer och felsökning, men allt du lämnar in ska vara ditt eget arbete och något du kan förklara. Du måste kunna förklara varje ändring du gjort och varför den upprätthåller säkerhetsegenskapen. Om det vid en muntlig verifiering framgår att du inte kan det, bedöms området som ej uppfyllt.

Avgränsningar (ingår inte): CSRF, rate limiting, MFA, lösenordsåterställning, TLS och driftsättning, extern secrets manager, produktionsklar session store, beroendehantering, CI, hotmodellering och formell riskbedömning.

Frågor ställs i klasskanalen #cyber-for-devs-fall-2026 på Slack. Frågor som innehåller din egen examinationskod skickar du som direktmeddelande till kursansvarig, inte i kanalen. Frågor om var bristerna finns besvaras inte.`,tr:`Teknik ortam: TypeScript, Express, SQLite, EJS. Node 22 veya daha yeni. Vitest ve Supertest.

Başlangıç: npm install, npm run db:reset, npm test, npm run dev (http://127.0.0.1:3000).

Test hesapları (e-posta ile giriş, kurgusal alıştırma hesapları):
- alice@example.test / user / SecureHub!Alice1 — talep 101 ve 102 ile fatura 1001–1003 ona aittir
- bob@example.test / user / SecureHub!Bob1 — talep 201 ve 202 ile fatura 2001 ve 2002 ona aittir
- sara.support@example.test / support / SecureHub!Sara1 — fatura 3001 ona aittir
- admin@example.test / admin / SecureHub!Admin1

AI araçları: Technigo Öğrenci El Kitabı geçerlidir: fikir ve hata ayıklama için AI kullanabilirsiniz, ancak teslim ettiğiniz her şey kendi işiniz olmalı ve açıklayabilmelisiniz. Yaptığınız her değişikliği ve bunun güvenlik özelliğini neden sağladığını açıklayabilmelisiniz. Sözlü doğrulamada bunu yapamadığınız anlaşılırsa alan karşılanmamış sayılır.

Kapsam dışı: CSRF, hız sınırlama, MFA, parola sıfırlama, TLS ve dağıtım, harici sır yöneticisi, üretime hazır oturum deposu, bağımlılık yönetimi, CI, tehdit modelleme ve resmi risk değerlendirmesi.

Sorular Slack’te #cyber-for-devs-fall-2026 sınıf kanalına yazılır. Kendi sınav kodunuzu içeren sorular kanala değil, ders sorumlusuna özel ileti olarak gider. Eksiğin nerede olduğu soruları yanıtlanmaz.`}],Ct=[{id:`A`,baslikOrijinal:`Export av valda fakturor`,senaryo:{sv:`En användare kan välja flera fakturor och exportera dem tillsammans i en och samma begäran.`,tr:`Bir kullanıcı birden fazla fatura seçip bunları tek bir istekte birlikte dışa aktarabilir.`},kontrakt:{sv:`Route: POST /invoices/export
Request: JSON-body { "invoiceIds": [1001, 1003] } med 1–20 positiva heltal
Response vid lyckad export: 200 med JSON
{ "invoices": [{ "id", "invoice_number", "amount_cents", "status", "billing_note" }] },
sorterad på id stigande och utan dubbletter
Response vid obehörig begäran: 403 med { "error": "forbidden" }, utan innehåll från någon faktura
Response vid ogiltigt ID-format: 400 med { "error": "invalid_request" }
Response när en faktura inte finns: 404 med { "error": "not_found" }

Behörighetsmatris
- user: Endast egna fakturor
- support: Endast egna fakturor
- admin: Samtliga fakturor`,tr:`Route: POST /invoices/export
İstek: JSON gövde { "invoiceIds": [1001, 1003] }, 1–20 pozitif tam sayı
Başarılı export yanıtı: 200 ve JSON
{ "invoices": [{ "id", "invoice_number", "amount_cents", "status", "billing_note" }] },
id’ye göre artan sıralı, tekrarsız
Yetkisiz istek: 403 ve { "error": "forbidden" }, hiçbir faturanın içeriği yok
Geçersiz ID biçimi: 400 ve { "error": "invalid_request" }
Fatura yoksa: 404 ve { "error": "not_found" }

Yetki matrisi
- user: Yalnızca kendi faturaları
- support: Yalnızca kendi faturaları
- admin: Tüm faturalar`},guvenlik:{sv:`Varje faktura som lämnas ut ska vara behörighetskontrollerad på serversidan mot den inloggade användaren.

En begäran som innehåller minst en faktura som användaren inte får läsa ska fail securely: ingen information från den obehöriga fakturan får lämnas ut.

Behörigheten får inte bero på vilka länkar som visas i gränssnittet, klientskickade ägar-ID:n, ordningen på fakturorna eller att andra fakturor i samma begäran var behöriga.`,tr:`Dışarı verilen her fatura, sunucu tarafında oturum açmış kullanıcıya karşı yetki kontrolünden geçmelidir.

Kullanıcının okuma yetkisi olmayan en az bir fatura içeren bir istek fail securely davranmalıdır: yetkisiz faturadan hiçbir bilgi verilmemelidir.

Yetki; arayüzde hangi bağlantıların göründüğüne, istemcinin gönderdiği sahip kimliklerine, faturaların sırasına veya aynı istekteki diğer faturaların yetkili olmasına bağlı olmamalıdır.`},islev:{sv:`- Exportera en egen faktura.
- Exportera flera egna fakturor i samma begäran.
- En admin kan exportera fakturor som tillhör olika användare.
- Exportformatet är deterministiskt.
- Felaktigt formaterade ID:n hanteras kontrollerat.`,tr:`- Kendi faturasını dışa aktarmak.
- Aynı istekte birden fazla kendi faturasını dışa aktarmak.
- Bir admin, farklı kullanıcılara ait faturaları dışa aktarabilir.
- Export biçimi deterministiktir.
- Hatalı biçimlenmiş ID’ler kontrollü şekilde ele alınır.`}},{id:`B`,baslikOrijinal:`Avancerad sökning bland ärenden`,senaryo:{sv:`En utökad sökfunktion låter användaren kombinera fritextsökning, statusfilter, sorteringskolumn och sorteringsriktning.`,tr:`Genişletilmiş arama, serbest metin, durum filtresi, sıralama sütunu ve sıralama yönünü birleştirmeye izin verir.`},kontrakt:{sv:`Route: GET /tickets/search
Response: 200 med JSON
{ "tickets": [{ "id", "title", "status", "owner_user_id", "created_at" }] }

Parametrar:
- q: Fritext
- status: open, closed (utelämnad = inget statusfilter)
- sort: created_at, title, status (standard created_at)
- dir: asc, desc (standard desc)

Ej tillåtet värde för status, sort eller dir: besvaras med 400 och { "error": "invalid_parameter" }.`,tr:`Route: GET /tickets/search
Yanıt: 200 ve JSON
{ "tickets": [{ "id", "title", "status", "owner_user_id", "created_at" }] }

Parametreler:
- q: Serbest metin
- status: open, closed (atlanırsa durum filtresi yok)
- sort: created_at, title, status (varsayılan created_at)
- dir: asc, desc (varsayılan desc)

status, sort veya dir için izin verilmeyen değer: 400 ve { "error": "invalid_parameter" }.`},guvenlik:{sv:`Det som skickas i requesten får bara påverka sökningens värden, aldrig hur SQL-frågan är uppbyggd.

- Söktext behandlas alltid som något att söka efter, aldrig som en del av SQL-frågan.
- Val som påverkar frågans uppbyggnad får bara komma från en fast lista med tillåtna värden. Allt annat avvisas med 400 innan något skickas till databasen.
- En vanlig användare ser bara sina egna ärenden, oavsett vilka parametrar som skickas. Support och admin ser alla ärenden.`,tr:`İstekte gönderilenler yalnızca aramanın değerlerini etkileyebilir, SQL sorgusunun nasıl kurulduğunu asla etkileyemez.

- Arama metni her zaman aranacak bir değer olarak işlenir, hiçbir zaman SQL sorgusunun bir parçası olarak değil.
- Sorgunun yapısını etkileyen seçimler yalnızca sabit bir izinli değer listesinden gelebilir. Diğer her şey, veritabanına bir şey gönderilmeden önce 400 ile reddedilir.
- Sıradan bir kullanıcı, hangi parametreler gönderilirse gönderilsin yalnızca kendi taleplerini görür. Support ve admin tüm talepleri görür.`},islev:{sv:`- Vanlig fritextsökning, även med apostrofer och andra vanliga specialtecken.
- Filtrering på dokumenterade statusar.
- Sortering på de dokumenterade fälten, stigande och fallande.
- Korrekt rollbaserat resultat.`,tr:`- Olağan serbest metin araması, kesme işareti ve diğer yaygın özel karakterlerle de.
- Belgelenmiş durumlara göre süzme.
- Belgelenmiş alanlara göre artan ve azalan sıralama.
- Role göre doğru sonuç.`}},{id:`C`,baslikOrijinal:`Byte av lösenord`,senaryo:{sv:`En inloggad användare kan byta sitt eget lösenord genom att ange nuvarande och nytt lösenord.`,tr:`Oturum açmış bir kullanıcı, mevcut ve yeni parolayı girerek kendi parolasını değiştirebilir.`},kontrakt:{sv:`Route: POST /account/password
Request: current_password och new_password, som formulärfält eller JSON
Lyckat byte: 200 med { "status": "ok" }
Fel nuvarande lösenord: 400 med { "error": "invalid_current_password" }, ingenting ändras
Nytt lösenord kortare än 12 tecken: 400 med { "error": "invalid_new_password" }, ingenting ändras`,tr:`Route: POST /account/password
İstek: current_password ve new_password, form alanı veya JSON olarak
Başarılı değişiklik: 200 ve { "status": "ok" }
Yanlış mevcut parola: 400 ve { "error": "invalid_current_password" }, hiçbir şey değişmez
Yeni parola 12 karakterden kısaysa: 400 ve { "error": "invalid_new_password" }, hiçbir şey değişmez`},guvenlik:{sv:`- Endast den inloggade användarens eget konto får ändras. Identiteten härleds från servern, inte från klienten.
- Nuvarande lösenord verifieras innan ändringen genomförs.
- Det nya lösenordet lagras med applikationens etablerade säkra lösenordshashning.
- Lösenord i klartext lagras inte, returneras inte i response och skrivs inte till loggen.
- Efter ett lyckat byte fungerar det nya lösenordet för inloggning, och det gamla gör det inte.`,tr:`- Yalnızca oturum açmış kullanıcının kendi hesabı değiştirilebilir. Kimlik istemciden değil, sunucudan türetilir.
- Değişiklik yapılmadan önce mevcut parola doğrulanır.
- Yeni parola, uygulamanın yerleşik güvenli parola hash’i ile saklanır.
- Açık metin parolalar saklanmaz, yanıtta döndürülmez ve loga yazılmaz.
- Başarılı bir değişiklikten sonra yeni parola girişte çalışır, eski çalışmaz.`},islev:{sv:`- Korrekt nuvarande lösenord och giltigt nytt lösenord genomför bytet.
- Fel nuvarande lösenord ändrar ingenting.
- Den aktuella sessionen fortsätter representera samma användare.
- Övrig kontodata påverkas inte.

Att ogiltigförklara andra aktiva sessioner ingår inte i kraven.`,tr:`- Doğru mevcut parola ve geçerli yeni parola değişikliği gerçekleştirir.
- Yanlış mevcut parola hiçbir şeyi değiştirmez.
- Geçerli oturum aynı kullanıcıyı temsil etmeye devam eder.
- Diğer hesap verileri etkilenmez.

Diğer etkin oturumları geçersiz kılmak gereksinimlere dahil değildir.`}},{id:`D`,baslikOrijinal:`Operativ diagnostik`,senaryo:{sv:`SecureHub har en diagnostikfunktion som en administratör kan använda vid lokal felsökning.`,tr:`SecureHub’ın, bir yöneticinin yerel hata ayıklamada kullanabileceği bir diagnostik işlevi vardır.`},kontrakt:{sv:`Route: GET /admin/diagnostics
Aktivering: konfigurationsnyckeln DIAGNOSTICS_ENABLED=true (exakt strängen true; fältet heter diagnosticsEnabled i AppConfig)
Tillåtna fält i response:
- environment: Applikationsmiljö
- database: Databasstatus, ok eller error
- version: Applikationsversion, från package.json

När funktionen inte är aktiverad: 404
Ej behörig roll: 403
Internt fel: 500 med { "error": "internal_error" }, och en logghändelse diagnostics_failed på serversidan`,tr:`Route: GET /admin/diagnostics
Etkinleştirme: yapılandırma anahtarı DIAGNOSTICS_ENABLED=true (tam olarak true dizgesi; AppConfig’te alan adı diagnosticsEnabled)
Yanıtta izinli alanlar:
- environment: Uygulama ortamı
- database: Veritabanı durumu, ok veya error
- version: Uygulama sürümü, package.json’dan

İşlev etkin değilse: 404
Yetkisiz rol: 403
İç hata: 500 ve { "error": "internal_error" }, sunucu tarafında diagnostics_failed log olayı`},guvenlik:{sv:`- Diagnostiken är avstängd som standard och aktiveras endast genom den explicita konfigurationsnyckeln.
- När den är aktiverad får endast admin använda den.
- Response innehåller endast de tillåtna fälten ovan. Den exponerar inte session secret, integrationsnycklar, databasens filsökväg, andra hemligheter, stack traces eller råa interna felmeddelanden.
- Vid ett oväntat fel får klienten ett generiskt fel, medan tillräcklig information för felsökning loggas på serversidan.
- Serverloggen innehåller inte hela konfigurationen eller andra hemligheter.`,tr:`- Diagnostik varsayılan olarak kapalıdır ve yalnızca açık yapılandırma anahtarıyla açılır.
- Açıkken yalnızca admin kullanabilir.
- Yanıt yalnızca yukarıdaki izinli alanları içerir. Session secret, entegrasyon anahtarları, veritabanı dosya yolu, başka sırlar, yığın izleri veya ham iç hata iletileri açığa çıkmaz.
- Beklenmeyen bir hatada istemci genel bir hata alır; hata ayıklama için yeterli bilgi sunucu tarafında loglanır.
- Sunucu logu tüm yapılandırmayı veya başka sırları içermez.`},islev:{sv:`- Otillgänglig när den inte uttryckligen aktiverats.
- Användbar för en admin när den är aktiverad.
- Ett internt fel går att felsöka utifrån serverloggen.`,tr:`- Açıkça etkinleştirilmediyse erişilemez.
- Etkinken bir admin için kullanılabilir.
- Bir iç hata, sunucu logundan ayıklanabilir.`}},{id:`E`,baslikOrijinal:`Förhandsgranskning av kommentar`,senaryo:{sv:`Innan en kommentar på ett ärende sparas kan användaren förhandsgranska texten. Förhandsgranskningen visar exakt den text användaren angett men sparar ingenting.

Den nuvarande implementationen innehåller en tidigare säkerhetshärdning. Din uppgift är även att tekniskt granska om den faktiskt upprätthåller säkerhetsegenskapen.`,tr:`Bir talep yorumu kaydedilmeden önce kullanıcı metni önizleyebilir. Önizleme, kullanıcının yazdığı metni aynen gösterir ama hiçbir şey kaydetmez.

Mevcut uygulamada daha önceki bir güvenlik sertleştirmesi vardır. Görevin, bunun güvenlik özelliğini gerçekten sağlayıp sağlamadığını teknik olarak incelemektir.`},kontrakt:{sv:`Route: POST /tickets/:id/comments/preview
Request: formulärfältet body
Response: en HTML-sida (src/views/comment-preview.ejs) som visar texten på tre ställen: i elementinnehållet i <div class="comment-preview">, i attributet data-preview på den omgivande behållaren, och i value på det dolda fältet <input name="body">
Ingen åtkomst till ärendet: 403. Ärendet finns inte: 404`,tr:`Route: POST /tickets/:id/comments/preview
İstek: form alanı body
Yanıt: metni üç yerde gösteren bir HTML sayfası (src/views/comment-preview.ejs): <div class="comment-preview"> öğe içeriğinde, çevresindeki kabın data-preview özniteliğinde ve gizli <input name="body"> alanının value değerinde
Talebe erişim yoksa: 403. Talep yoksa: 404`},guvenlik:{sv:`Allt som användaren skriver i kommentaren ska visas som vanlig text och aldrig tolkas som HTML eller kod. När texten skrivs ut i HTML ska den kodas (output encoding) på rätt sätt för just det ställe där den hamnar. Texten får inte kunna ändra sidans HTML-struktur eller köras som skript.

En åtgärd som bara blockerar vissa taggar, tecken eller kända payloads räcker inte om den inte garanterar egenskapen för output-kontexten.`,tr:`Kullanıcının yoruma yazdığı her şey düz metin olarak gösterilmeli, hiçbir zaman HTML veya kod olarak yorumlanmamalıdır. Metin HTML’e yazılırken, bulunduğu bağlama uygun şekilde kodlanmalıdır (output encoding). Metin, sayfanın HTML yapısını değiştirememeli veya betik olarak çalışamamalıdır.

Yalnızca bazı etiketleri, karakterleri veya bilinen yükleri engelleyen bir önlem, çıktı bağlamı için özelliği garanti etmiyorsa yetmez.`},islev:{sv:`- Vanlig text visas korrekt.
- Tecken som <, >, ', " och & visas för användaren som text.
- Ingen kommentar sparas.
- Funktionen följer normal inloggning och ärendebehörighet.`,tr:`- Sıradan metin doğru gösterilir.
- <, >, ', " ve & karakterleri kullanıcıya metin olarak görünür.
- Hiçbir yorum kaydedilmez.
- İşlev, olağan giriş ve talep yetkisini izler.`}}];function wt(e){return Ct.find(t=>t.id===e)}function Tt(){let{progress:e}=z();return(0,R.jsxs)(`div`,{children:[(0,R.jsxs)(`section`,{className:`hero`,children:[(0,R.jsx)(`h1`,{children:`Sınav A–E tahtası`}),(0,R.jsx)(`p`,{children:`Resmi metin EXAMINATION.md’den birebir İsveççe + tam Türkçe çeviri. Checklist ve savunma soruları öğrenme içindir. Kod düzeltmeleri sınav reposunda yapılır. Teslim (güvenli): 13 Aralık 2026 22:00, main kilitlenir. Bazı sayfalar 23:59 der; 22:00’ı esas al.`}),(0,R.jsxs)(`p`,{className:`muted-line`,children:[`Kaynak: `,xt.yol]}),(0,R.jsxs)(`div`,{className:`meta`,children:[(0,R.jsx)(c,{className:`btn`,to:`/dersler/cyber-kursplan`,children:`Kursplan ve not kriterleri`}),(0,R.jsx)(c,{className:`btn ghost`,to:`/dersler/cyber-examination-d1`,children:`Examination delkurs 1`})]})]}),(0,R.jsxs)(`div`,{className:`card og-card`,style:{margin:`1rem 0`,borderColor:`var(--accent2)`},children:[(0,R.jsx)(`div`,{className:`og-tag`,children:`📚 Bu sınavda neye göre not alırsın`}),(0,R.jsx)(`p`,{style:{whiteSpace:`pre-wrap`,fontSize:`1.05rem`,lineHeight:1.55,margin:0},children:Ee}),(0,R.jsx)(`p`,{style:{margin:`0.75rem 0 0`},children:(0,R.jsx)(c,{to:`/dersler/cyber-kursplan`,children:`Tam kursplan metnini aç →`})})]}),(0,R.jsx)(`h2`,{className:`section-title`,children:`Resmi sınav çerçevesi`}),(0,R.jsx)(vt,{bloklar:St}),(0,R.jsxs)(`div`,{className:`card`,style:{margin:`1rem 0`},children:[(0,R.jsx)(`h3`,{children:`Yol gösterici milestonelar (notu etkilemez)`}),(0,R.jsx)(`ul`,{className:`lesson-list`,children:w.map(e=>(0,R.jsxs)(`li`,{children:[`Efter vecka `,e.afterWeek,`: `,e.sv,(0,R.jsxs)(`div`,{className:`muted-line`,children:[`Hafta `,e.afterWeek,` sonunda: `,e.tr]})]},e.afterWeek))})]}),(0,R.jsx)(`div`,{className:`grid`,children:V.map(t=>{let n=e.examChecks[t.id]??[],r=n.length===t.checklist.length&&n.every(Boolean),i=e.examDefense[t.id],a=wt(t.id);return(0,R.jsxs)(`div`,{className:`card`,children:[(0,R.jsxs)(`div`,{className:`meta`,children:[(0,R.jsxs)(`span`,{className:`chip accent`,children:[`Alan `,t.id]}),r?(0,R.jsx)(`span`,{className:`chip ok`,children:`Checklist OK`}):null,i?(0,R.jsx)(`span`,{className:`chip ok`,children:`Savunma OK`}):null]}),(0,R.jsx)(`h3`,{children:t.title}),a?(0,R.jsx)(`p`,{className:`muted-line`,children:a.baslikOrijinal}):null,(0,R.jsx)(`p`,{children:(0,R.jsx)(`code`,{children:t.route})}),(0,R.jsx)(c,{className:`btn`,to:`/sinav/${t.id}`,children:`Aç`})]},t.id)})})]})}function Et(){let{areaId:e}=d(),t=V.find(t=>t.id===e),n=e?wt(e):void 0,{progress:r,toggleExamCheck:i,markDefense:a}=z(),[o,s]=(0,f.useState)(null),[l,u]=(0,f.useState)(!1);if(!t)return(0,R.jsxs)(`div`,{className:`card`,children:[(0,R.jsx)(`p`,{children:`Alan yok`}),(0,R.jsx)(c,{to:`/sinav`,children:`Geri`})]});let p=r.examChecks[t.id]??Array(t.checklist.length).fill(!1);return(0,R.jsxs)(`div`,{children:[(0,R.jsxs)(`section`,{className:`hero`,children:[(0,R.jsxs)(`h1`,{children:[`Alan `,t.id,`: `,t.title]}),n?(0,R.jsx)(`p`,{className:`muted-line`,children:n.baslikOrijinal}):null,(0,R.jsx)(`p`,{children:(0,R.jsx)(`code`,{children:t.route})}),(0,R.jsx)(c,{className:`btn ghost`,to:`/sinav`,children:`← Tahta`})]}),n?(0,R.jsxs)(R.Fragment,{children:[(0,R.jsx)(`h2`,{className:`section-title`,children:`Resmi metin (EXAMINATION.md)`}),(0,R.jsx)(vt,{bloklar:[{tip:`metin`,baslik:`Scenario / Senaryo`,sv:n.senaryo.sv,tr:n.senaryo.tr},{tip:`metin`,baslik:`Kontrakt / Sözleşme`,sv:n.kontrakt.sv,tr:n.kontrakt.tr},{tip:`metin`,baslik:`Säkerhetsegenskap / Güvenlik özelliği`,sv:n.guvenlik.sv,tr:n.guvenlik.tr},{tip:`metin`,baslik:`Avsedd funktionalitet / Amaçlanan işlev`,sv:n.islev.sv,tr:n.islev.tr}]})]}):null,(0,R.jsxs)(`div`,{className:`grid`,children:[(0,R.jsxs)(`div`,{className:`card`,children:[(0,R.jsx)(`h3`,{children:`Çalışma özeti (öğrenme notu)`}),(0,R.jsx)(`p`,{children:t.property}),(0,R.jsx)(`h3`,{children:`İpucu (öğrenme)`}),(0,R.jsx)(`p`,{children:t.vulnerabilityHint}),(0,R.jsx)(`h3`,{children:`Düzeltme özeti`}),(0,R.jsx)(`p`,{children:t.fixSummary}),(0,R.jsx)(`div`,{className:`meta`,children:t.labs.map(e=>(0,R.jsxs)(`span`,{className:`chip`,children:[`Lab `,e,` (Disco V`,e+4,`)`]},e))})]}),(0,R.jsxs)(`div`,{className:`card`,children:[(0,R.jsx)(`h3`,{children:`Checklist — Tanımla → Göster → Düzelt → Doğrula`}),t.checklist.map((e,n)=>(0,R.jsxs)(`label`,{className:`check`,children:[(0,R.jsx)(`input`,{type:`checkbox`,checked:!!p[n],onChange:()=>i(t.id,n,t.checklist.length)}),(0,R.jsx)(`span`,{children:e})]},e))]}),(0,R.jsxs)(`div`,{className:`card`,children:[(0,R.jsx)(`h3`,{children:`Savunma quiz’i`}),(0,R.jsx)(`p`,{children:`Sözlü doğrulamada bunları açıklayabilmelisin.`}),t.defenseQuestions.map(e=>{let n=Ze(`def-${e.id}`);return(0,R.jsxs)(`div`,{style:{marginBottom:`1rem`},children:[n?(0,R.jsx)($e,{kart:n,baslik:e.text}):null,(0,R.jsxs)(`div`,{className:`options`,style:{marginTop:`0.5rem`},children:[(0,R.jsxs)(`button`,{type:`button`,className:`option ${l&&o===e.id?`correct`:``}`,onClick:()=>{s(e.id),u(!0),a(t.id)},children:[e.text,` → cevabı göster`]}),(0,R.jsx)(`button`,{type:`button`,className:`btn ghost`,onClick:()=>{s(e.id),u(!0),a(t.id)},children:`🤷 Bilmiyorum, göster`})]})]},e.id)}),l&&o?(0,R.jsx)(`div`,{className:`feedback`,children:t.defenseQuestions.find(e=>e.id===o)?.explain}):null]})]})]})}function Dt(){let{progress:e,toggleAiReport:t}=z(),n=e.aiReport.filter(Boolean).length;return(0,R.jsxs)(`div`,{children:[(0,R.jsxs)(`section`,{className:`hero`,children:[(0,R.jsx)(`h1`,{children:`AI Native kampanyası`}),(0,R.jsx)(`p`,{children:`Prompt, spec→kod→test, takım ve VG kriterleri. Bireysel rapor checklist’i Disco teslimi içindir.`})]}),(0,R.jsx)(`div`,{className:`grid`,style:{marginBottom:`1rem`},children:ge.map(t=>{let n=e.completedAi.includes(t.id);return(0,R.jsxs)(`div`,{className:`card`,children:[(0,R.jsxs)(`div`,{className:`meta`,children:[(0,R.jsx)(`span`,{className:`chip accent`,children:t.topic}),n?(0,R.jsx)(`span`,{className:`chip ok`,children:`Bitti`}):null]}),(0,R.jsx)(`h3`,{children:t.title}),(0,R.jsx)(c,{className:`btn`,to:`/ai-native/${t.id}`,children:`Oyna`})]},t.id)})}),(0,R.jsxs)(`div`,{className:`card`,children:[(0,R.jsxs)(`h2`,{children:[`Bireysel rapor checklist (`,n,`/`,H.length,`)`]}),H.map((n,r)=>(0,R.jsxs)(`label`,{className:`check`,children:[(0,R.jsx)(`input`,{type:`checkbox`,checked:!!e.aiReport[r],onChange:()=>t(r)}),(0,R.jsx)(`span`,{children:n})]},n)),(0,R.jsxs)(`p`,{className:`footer-note`,children:[`Dosya: `,o(`reportFile`),`— Disco’ya yükle, takım reposuna koyma.`]})]})]})}function Ot(){let{levelId:e}=d(),t=a(),{completeAi:n}=z(),r=ge.find(t=>t.id===e);return r?(0,R.jsxs)(`div`,{children:[(0,R.jsxs)(`section`,{className:`hero`,children:[(0,R.jsx)(`h1`,{children:r.title}),(0,R.jsx)(`p`,{children:r.topic}),(0,R.jsx)(c,{className:`btn ghost`,to:`/ai-native`,children:`← AI Native`})]}),(0,R.jsx)(tt,{levelId:r.id,steps:r.steps,onComplete:()=>{n(r.id),t(`/ai-native`)}})]}):(0,R.jsxs)(`div`,{className:`card`,children:[(0,R.jsx)(`p`,{children:`Seviye yok`}),(0,R.jsx)(c,{to:`/ai-native`,children:`Geri`})]})}var kt=null,At=!0,jt=!0;function Mt(e,t){At=e,jt=t}function G(e,t,n,r=`sine`,i=.15){if(At)try{kt??=new AudioContext;let a=kt.createOscillator(),o=kt.createGain(),s=kt.currentTime+t;a.type=r,a.frequency.value=e,o.gain.setValueAtTime(i,s),o.gain.exponentialRampToValueAtTime(1e-4,s+n),a.connect(o).connect(kt.destination),a.start(s),a.stop(s+n)}catch{}}function Nt(e){jt&&`vibrate`in navigator&&navigator.vibrate(e)}var K={tap:()=>G(520,0,.05,`triangle`,.08),correct:e=>{let t=520+Math.min(e,6)*60;G(t,0,.12,`triangle`),G(t*1.5,.09,.18,`triangle`),Nt(20)},wrong:()=>{G(200,0,.2,`sawtooth`,.1),G(150,.12,.25,`sawtooth`,.1),Nt([60,40,60])},win:()=>{[523,659,784,1047].forEach((e,t)=>G(e,t*.12,.25,`triangle`)),Nt([30,30,80])},lose:()=>{[392,330,262].forEach((e,t)=>G(e,t*.18,.3,`sine`))},bell:()=>{G(880,0,.4,`sine`),G(1175,.35,.6,`sine`),Nt([200,100,200])}},Pt={7:[{id:`v7:q1`,title:`V7 · 01 · Kolla vad du kan`,prompt:`SecureHub’a giriş yaptın. Sunucunun kim olduğunu bilmesi için tarayıcı her istekte ne gönderir?`,promptSv:`Du har loggat in i SecureHub. Vad skickar webbläsaren med vid varje begäran, så att servern vet vem du är?`,options:[{text:`Her seferinde e-postan ve parolan`,sv:`Din e-post och ditt lösenord, varje gång`,correct:!1},{text:`Rastgele bir oturum kimliği (session-id) taşıyan bir oturum çerezi`,sv:`En sessionskaka med ett slumpmässigt session-id`,correct:!0},{text:`URL’deki kullanıcı kimliğin`,sv:`Ditt användar-id i URL:en`,correct:!1},{text:`Gizli bir form alanındaki rolün`,sv:`Din roll i ett dolt formulärfält`,correct:!1}],explain:"Girişte sunucu bir oturum (session) oluşturur ve `connect.sid` çerezini geri gönderir. Tarayıcı bunu otomatik olarak her istekle birlikte yollar. Sunucu session-id’ye bakar ve `userId`’yi kendi tarafında bulur.",explainSv:"Vid inloggning skapar servern en session och skickar tillbaka kakan `connect.sid`. Webbläsaren skickar med den automatiskt. Servern slår upp session-id:t och hittar `userId` på sin sida."},{id:`v7:q2`,title:`V7 · 01 · Kolla vad du kan`,prompt:"SecureHub’a giriş yaptığında `userId` nerede saklanır?",promptSv:"Var finns `userId` lagrat när du är inloggad i SecureHub?",options:[{text:`Çerezin içinde, düz metin olarak`,sv:`I kakan, i klartext`,correct:!1},{text:`Tarayıcının localStorage’ında`,sv:`I webbläsarens localStorage`,correct:!1},{text:`Sunucu tarafında, oturum deposunda. Çerez sadece imzalı bir session-id taşır`,sv:`På serversidan, i sessionslagret. Kakan innehåller bara ett signerat session-id`,correct:!0},{text:`Veritabanının users tablosunda, IP adresine bağlı olarak`,sv:`I databasens users-tabell, kopplat till din IP-adress`,correct:!1}],explain:"`express-session` ile oturum verisi sunucuda durur. Çerez sadece ona açılan bir anahtardır. İmza sayesinde istemci kendi uydurduğu bir kimliği kabul ettiremez.",explainSv:"Med `express-session` ligger sessionsdatan på servern. Kakan är bara en nyckel till den. Signaturen gör att klienten inte kan hitta på ett eget id och få det godkänt."},{id:`v7:q3`,title:`V7 · 01 · Kolla vad du kan`,prompt:`Bu middleware (araya giren ara kod) her korumalı sayfadan önce çalışır. Rol, girişte oturuma kaydedilmek yerine kullanıcı neden her seferinde veritabanından getiriliyor?`,promptSv:`Den här middlewaren körs före varje skyddad sida. Varför hämtas användaren från databasen varje gång, i stället för att spara rollen i sessionen vid inloggning?`,snippet:`const userId = request.session.userId;
if (!userId) {
  response.redirect('/login');
  return;
}

const user = getUserById(database, userId);
if (!user) {
  request.session.destroy(() => response.redirect('/login'));
  return;
}

request.user = user;
next();`,options:[{text:`Oturumdan okumaktan daha hızlı`,sv:`Det går snabbare än att läsa från sessionen`,correct:!1},{text:`Değişen bir rol ya da silinen bir kullanıcı hemen geçerli olsun diye; bir sonraki girişi beklemesin`,sv:`Så att en ändrad roll eller en borttagen användare gäller direkt, inte först vid nästa inloggning`,correct:!0},{text:`Express bunu zorunlu kılıyor`,sv:`Express kräver det`,correct:!1},{text:`Oturumlar yalnızca sayı saklayabilir`,sv:`Sessioner kan bara lagra siffror`,correct:!1}],explain:`Rol oturumda saklansaydı, yetkisi düşürülen bir admin oturum bitene kadar admin hakkını korurdu. Gerçeğin kaynağı veritabanıdır. Oturum sadece *kim* olduğunu söyler.`,explainSv:`Om rollen sparades i sessionen skulle en admin som blir nedgraderad behålla adminrättigheter tills sessionen går ut. Databasen är sanningen. Sessionen säger bara *vem* du är.`},{id:`v7:q4`,title:`V7 · 01 · Kolla vad du kan`,prompt:`Bir iş arkadaşın bu çıkış (logout) kodunu yazıyor. Sorun nedir?`,promptSv:`En kollega skriver den här utloggningen. Vad är problemet?`,snippet:`router.post('/logout', (request, response) => {
  response.clearCookie('connect.sid');
  response.redirect('/login');
});`,options:[{text:`Sorun yok, çerez zaten yok oluyor`,sv:`Inget, kakan försvinner ju`,correct:!1},{text:`Oturum sunucuda yaşamaya devam ediyor. Çerezi kopyalayan kişi hâlâ giriş yapmış durumda`,sv:`Sessionen lever kvar på servern. Den som har kopierat kakan är fortfarande inloggad`,correct:!0},{text:"`clearCookie` Express 5’te çalışmıyor",sv:"`clearCookie` fungerar inte i Express 5",correct:!1},{text:`Kullanıcı bunun yerine ana sayfaya yönlendirilmeli`,sv:`Användaren borde skickas till startsidan i stället`,correct:!1}],explain:"Çerezi *senin* tarayıcından silmek oturumu kapatmaz. Çıkış, oturumu sunucuda geçersiz kılmalıdır; SecureHub’da `request.session.destroy()` bunu yapar.",explainSv:"Att ta bort kakan i *din* webbläsare stänger inte sessionen. Utloggning måste ogiltigförklara sessionen på servern, som `request.session.destroy()` gör i SecureHub."},{id:`v7:q5`,title:`V7 · 01 · Kolla vad du kan`,prompt:"SecureHub neden tam girişte `request.session.regenerate()` çağırıyor?",promptSv:"Varför anropar SecureHub `request.session.regenerate()` precis vid inloggning?",options:[{text:`Çerez kısalsın diye`,sv:`För att kakan ska bli kortare`,correct:!1},{text:`Girişten önce var olan bir session-id giriş yapmış sayılmasın diye. Yoksa bir saldırgan bir kimlik yerleştirip bekleyebilir`,sv:`För att ett session-id som fanns före inloggningen inte ska bli inloggat. Annars kan en angripare plantera ett id och vänta`,correct:!0},{text:`Parola yeniden hash’lensin diye`,sv:`För att lösenordet ska hashas om`,correct:!1},{text:`Alışveriş sepeti boşaltılsın diye`,sv:`För att tömma varukorgen`,correct:!1}],explain:`Buna *session fixation* (oturum sabitleme) denir. Kimlik girişte değişmezse, kimliği önceden bilen bir saldırgan aynı çerezi sonradan, artık giriş yapmış olarak kullanabilir.`,explainSv:`Det kallas *session fixation*. Om id:t inte byts vid inloggning kan en angripare som känner till id:t i förväg använda samma kaka efteråt, nu som inloggad.`},{id:`v7:q6`,title:`V7 · 01 · Kolla vad du kan`,prompt:"SecureHub’ın oturum çerezinde `HttpOnly` bayrağı var. Bu neye karşı korur?",promptSv:"SecureHubs sessionskaka har flaggan `HttpOnly`. Vad skyddar den mot?",options:[{text:`Çerezin şifresiz HTTP üzerinden gönderilmesine karşı`,sv:`Att kakan skickas över okrypterad HTTP`,correct:!1},{text:"Sayfadaki JavaScript’in, örneğin XSS ile, `document.cookie` üzerinden çerezi okumasına karşı",sv:"Att JavaScript på sidan, till exempel via XSS, kan läsa kakan med `document.cookie`",correct:!0},{text:`Başka sitelerin çerezi birlikte göndermesine karşı`,sv:`Att andra webbplatser skickar med kakan`,correct:!1},{text:`Kullanıcının çerezi geliştirici araçlarında görmesine karşı`,sv:`Att användaren kan se kakan i utvecklarverktygen`,correct:!1}],explain:"`HttpOnly`, çerezi JavaScript’e görünmez yapar. Çerezin gönderilmesini engellemez ve geliştirici araçlarında hâlâ görünür. `Secure` HTTPS ile, `SameSite` ise başka sitelerle ilgilidir.",explainSv:"`HttpOnly` gör kakan osynlig för JavaScript. Det hindrar inte att den skickas, och den syns fortfarande i utvecklarverktygen. `Secure` handlar om HTTPS och `SameSite` om andra webbplatser."},{id:`v7:q7`,title:`V7 · 01 · Kolla vad du kan`,prompt:`Form yalnızca *Görünen ad* alanını gösteriyor. Koddaki sorun nedir?`,promptSv:`Formuläret visar bara fältet *Visningsnamn*. Vad är problemet med koden?`,snippet:`router.post('/profile', requireAuth, (req, res) => {
  db.updateUser(req.user.id, { ...req.body });
  res.redirect('/profile');
});`,options:[{text:`Sorun yok, formda zaten tek alan var`,sv:`Inget, formuläret har ju bara ett fält`,correct:!1},{text:"İstemci istediği herhangi bir alanı, örneğin `role`’ü, gönderebilir ve bu veritabanına yazılır",sv:"Klienten kan skicka med vilket fält som helst, till exempel `role`, och det skrivs till databasen",correct:!0},{text:"`req.user.id` yanlış kullanıcı olabilir",sv:"`req.user.id` kan vara fel användare",correct:!1},{text:`Spread sözdizimi yavaştır`,sv:`Spread-syntax är långsam`,correct:!1}],explain:`Bu *mass assignment* (toplu atama). Form hiçbir şeyi sınırlamaz, çünkü istemci istediğini gönderebilir. Hangi alanların yazılabilir olduğuna sunucunun kendisi karar vermelidir.`,explainSv:`Det här är *mass assignment*. Formuläret begränsar ingenting, för klienten kan skicka vad den vill. Servern måste själv bestämma vilka fält som är skrivbara.`},{id:`v7:q8`,title:`V7 · 01 · Kolla vad du kan`,prompt:`Mass assignment’a karşı en sağlam önlem hangisi?`,promptSv:`Vilken åtgärd mot mass assignment är mest robust?`,options:[{text:"`role`’ü formdan kaldırmak",sv:"Ta bort `role` från formuläret",correct:!1},{text:"JavaScript’te `role`’ün gönderilmediğini kontrol etmek",sv:"Kontrollera i JavaScript att `role` inte skickas",correct:!1},{text:"Denylist (yasak listesi): güncellemeden önce `delete req.body.role`",sv:"Denylist: `delete req.body.role` innan uppdateringen",correct:!1},{text:"Allowlist (izin listesi): yalnızca `display_name`’i alıp sadece onu yazmak",sv:"Allowlist: Plocka ut bara `display_name` och skriv bara det",correct:!0}],explain:"Allowlist neyin yazılabileceğini söyler. Denylist ise sonradan eklenen bir sonraki hassas sütunu, örneğin `is_verified`’ı, unutur. Form ve JavaScript istemci tarafıdır ve hiçbir şeyi korumaz.",explainSv:"En allowlist säger vad som *får* skrivas. En denylist glömmer nästa känsliga kolumn som läggs till, till exempel `is_verified`. Formulär och JavaScript är klientens sida och skyddar ingenting."},{id:`v7:q9`,title:`V7 · 01 · Kolla vad du kan`,prompt:`SecureHub’da sunucu kullanıcının rolünü kontrol ederken hangi kaynağı kullanmalı?`,promptSv:`Vilken källa ska servern använda när den kontrollerar användarens roll i SecureHub?`,options:[{text:`Gizli bir form alanındaki rol`,sv:`Rollen i ett dolt formulärfält`,correct:!1},{text:"`disabled` işaretli bir alandaki rol",sv:"Rollen i ett fält med `disabled`",correct:!1},{text:`Sunucunun veritabanından getirdiği güncel rol`,sv:`Den aktuella rollen som servern hämtar från databasen`,correct:!0},{text:`İmzasız bir çerezdeki rol`,sv:`Rollen i en osignerad kaka`,correct:!1}],explain:`İstemci form alanlarını ve imzasız çerezleri değiştirebilir. Bu yüzden sunucu rolü, giriş yapmış kullanıcının kimliği üzerinden veritabanından alır. Yazmaları da koru: Bir profil güncellemesi istemcinin rolü değiştirmesine izin vermemeli.`,explainSv:`Klienten kan ändra formulärfält och osignerade kakor. Servern hämtar därför rollen från databasen via den inloggade användarens id. Skydda också skrivningarna: En profiluppdatering får inte låta klienten ändra rollen.`},{id:`v7:q10`,title:`V7 · 01 · Kolla vad du kan`,prompt:`Alice profil sayfası üzerinden kendini admin yapıyor. 5. haftada Bob’un faturasını okuyabiliyordu. Aradaki fark nedir?`,promptSv:`Alice gör sig själv till admin via profilsidan. Vecka 5 kunde hon läsa Bobs faktura. Vilken skillnad är det?`,options:[{text:`Fark yok, ikisi de SQL injection`,sv:`Ingen, båda är SQL injection`,correct:!1},{text:`Admin durumu dikey ayrıcalık yükseltme (daha yüksek yetki). Fatura durumu yatay (aynı seviye, başkasının verisi)`,sv:`Admin-fallet är vertikal privilegieeskalering (högre behörighet). Fakturafallet är horisontell (samma nivå, någon annans data)`,correct:!0},{text:`Admin durumu yatay, fatura durumu dikey`,sv:`Admin-fallet är horisontell, fakturafallet vertikal`,correct:!1},{text:`İkisi de session fixation`,sv:`Båda är session fixation`,correct:!1}],explain:`Dikey: yukarı doğru, daha yüksek bir role. Yatay: yan tarafa, aynı seviyedeki başka bir kullanıcının verisine. İkisi de Broken Access Control, OWASP Top 10’da A01.`,explainSv:`Vertikal: Uppåt till en högre roll. Horisontell: I sidled till en annan användares data på samma nivå. Båda är Broken Access Control, A01 i OWASP Top 10.`},{id:`v7:r1`,title:`V7 · 03 · Litar servern på klienten?`,prompt:`Bir web mağazası. Ödeme sayfasında fiyatı taşıyan gizli bir alan var.`,promptSv:`En webbutik. Kassan har ett dolt fält med priset.`,snippet:`router.post('/checkout', requireAuth, (req, res) => {
  const { productId, price } = req.body;
  createOrder(req.user.id, productId, Number(price));
  res.redirect('/orders');
});`,options:[{text:`Güvenli, fiyat kullanıcının görmediği gizli bir alanda`,sv:`Säker, priset ligger i ett dolt fält som användaren inte ser`,correct:!1},{text:`Güvensiz: Sunucu istemciden gelen fiyata güveniyor`,sv:`Osäker: Servern litar på priset från klienten`,correct:!0},{text:"Güvensiz: `req.user.id` istemciden geliyor",sv:"Osäker: `req.user.id` kommer från klienten",correct:!1},{text:"Güvensiz: `productId` bir string olmalı",sv:"Osäker: `productId` borde vara en sträng",correct:!1}],explain:"Gizli alanlar yalnızca arayüzde gizlidir. Herkes fiyatı 1 kr’a çevirebilir. **Düzeltme:** Fiyatı `productId` ile veritabanından bul.",explainSv:"Dolda fält är bara dolda i gränssnittet. Vem som helst kan ändra priset till 1 kr. **Åtgärd:** Slå upp priset i databasen med `productId`."},{id:`v7:r2`,title:`V7 · 03 · Litar servern på klienten?`,prompt:`Bir admin paneli.`,promptSv:`En adminpanel.`,snippet:`router.get('/admin', (req, res) => {
  if (req.cookies.isAdmin === 'true') {
    return res.render('admin');
  }
  res.sendStatus(403);
});`,options:[{text:`Güvenli, çerezi zaten sunucu koyuyor`,sv:`Säker, kakan sätts ju av servern`,correct:!1},{text:"Güvensiz: Çerez imzasız ve istemci `isAdmin=true`’yu kendi koyabilir",sv:"Osäker: Kakan är osignerad och klienten kan sätta `isAdmin=true` själv",correct:!0},{text:`Güvensiz: 403 yerine 401 durumu olmalı`,sv:`Osäker: Det borde vara status 401 i stället för 403`,correct:!1},{text:"Çerezde `HttpOnly` varsa güvenli",sv:"Säker om kakan har `HttpOnly`",correct:!1}],explain:"Çerezi en başta sunucunun koyması bir şey ifade etmez. İstemci onu geliştirici araçlarında değiştirebilir. `HttpOnly` JavaScript’i durdurur, kullanıcıyı değil. **Düzeltme:** Rolü oturum üzerinden veritabanından al. PortSwigger labı *User role controlled by request parameter* tam olarak buna dayanır.",explainSv:"Att servern satte kakan från början betyder inget. Klienten kan ändra den i utvecklarverktygen. `HttpOnly` stoppar JavaScript, inte användaren. **Åtgärd:** Hämta rollen från databasen via sessionen. PortSwigger-labben *User role controlled by request parameter* bygger på exakt det här."},{id:`v7:r3`,title:`V7 · 03 · Litar servern på klienten?`,prompt:`Ayarları güncelle.`,promptSv:`Uppdatera inställningar.`,snippet:`router.post('/settings', requireAuth, (req, res) => {
  Object.assign(req.user, req.body);
  saveUser(req.user);
  res.redirect('/settings');
});`,options:[{text:"Güvenli, `req.user` oturumdan geliyor",sv:"Säker, `req.user` kommer från sessionen",correct:!1},{text:"Güvensiz: Mass assignment, `req.body`’deki tüm alanlar kullanıcının üzerine yazılıyor, `role` dahil",sv:"Osäker: Mass assignment, alla fält i `req.body` skrivs över på användaren, även `role`",correct:!0},{text:"Güvensiz: `Object.assign` kullanımdan kalkmış",sv:"Osäker: `Object.assign` är föråldrat",correct:!1},{text:`Formda yalnızca izinli alanlar varsa güvenli`,sv:`Säker om formuläret bara har tillåtna fält`,correct:!1}],explain:"Bu mass assignment, kursun profil alıştırmasındaki aynı desen. `Object.assign`, `{ ...req.body }` ve `Model.create(req.body)` yaygın varyantlar. **Düzeltme:** Değiştirilebilecek alanların allowlist’i.",explainSv:"Det här är mass assignment, samma mönster som i kursens profilövning. `Object.assign`, `{ ...req.body }` och `Model.create(req.body)` är vanliga varianter. **Åtgärd:** Allowlist med de fält som får ändras."},{id:`v7:r4`,title:`V7 · 03 · Litar servern på klienten?`,prompt:`Hesabı sil.`,promptSv:`Radera konto.`,snippet:`router.post('/account/delete', requireAuth, (req, res) => {
  deleteAccount(Number(req.body.userId));
  req.session.destroy(() => res.redirect('/'));
});`,options:[{text:`Güvenli, kullanıcının giriş yapmış olması gerekiyor`,sv:`Säker, användaren måste vara inloggad`,correct:!1},{text:`Güvensiz: Hangi hesabın silineceğini istemci belirliyor; yani Alice Bob’un hesabını silebilir`,sv:`Osäker: Vilket konto som raderas styrs av klienten, så Alice kan radera Bobs konto`,correct:!0},{text:`Güvensiz: Oturum silmeden önce yok edilmeli`,sv:`Osäker: Sessionen borde förstöras före raderingen`,correct:!1},{text:"`Number()` kimliği doğruladığı için güvenli",sv:"Säker eftersom `Number()` validerar id:t",correct:!1}],explain:"Giriş yapmış olmak yetkili olmakla aynı şey değildir. Bu, 5. haftadaki fatura eksikliğiyle aynı desen, sadece silme ile. **Düzeltme:** İstemciden gelen bir kimlik değil, `req.user.id` kullan.",explainSv:"Inloggad är inte samma sak som behörig. Det här är samma mönster som fakturabristen i vecka 5, fast med radering. **Åtgärd:** Använd `req.user.id`, inte ett id från klienten."},{id:`v7:r5`,title:`V7 · 03 · Litar servern på klienten?`,prompt:`Görünen adı değiştir.`,promptSv:`Ändra visningsnamn.`,snippet:`router.post('/profile', requireAuth, (req, res) => {
  const displayName =
    typeof req.body.display_name === 'string'
      ? req.body.display_name.trim()
      : '';
  if (!displayName) return res.sendStatus(400);

  updateDisplayName(req.user.id, displayName);
  res.redirect('/profile');
});`,options:[{text:`Güvenli: Yalnızca görünen ad yazılıyor ve bu giriş yapmış kullanıcı için geçerli`,sv:`Säker: Bara visningsnamnet skrivs, och det gäller den inloggade användaren`,correct:!0},{text:"Güvensiz: İstemci `role` gönderebilir",sv:"Osäker: Klienten kan skicka med `role`",correct:!1},{text:"Güvensiz: `trim()` doğrulama olarak yetmez",sv:"Osäker: `trim()` räcker inte som validering",correct:!1},{text:`Güvensiz: Admin için bir yetki kontrolü eksik`,sv:`Osäker: Det saknas en behörighetskontroll för admin`,correct:!1}],explain:"Bu güvenli olan varyant. İstemci `role` gönderebilir ama kod o alanı hiç okumaz. Kimin profilinin değiştiği oturumdan gelir, istemciden değil. Adı HTML’de ham HTML olan `<%- displayName %>` yerine metin olarak `<%= displayName %>` ile göster. Böylece ad HTML kodu olarak yorumlanmaz.",explainSv:"Det här är den säkra varianten. Klienten kan skicka med `role`, men koden läser aldrig fältet. Vems profil som ändras kommer från sessionen, inte från klienten. Visa namnet som text i HTML med `<%= displayName %>` i stället för rå HTML med `<%- displayName %>`. Då tolkas namnet inte som HTML-kod."},{id:`v7:r6`,title:`V7 · 03 · Litar servern på klienten?`,prompt:'Bir para transferi. Formda `max="1000"` ve daha büyük tutarları durduran JavaScript var.',promptSv:'En överföring. Formuläret har `max="1000"` och JavaScript som stoppar större belopp.',snippet:`router.post('/transfer', requireAuth, (req, res) => {
  transfer(req.user.id, req.body.to, Number(req.body.amount));
  res.redirect('/account');
});`,options:[{text:`Güvenli, form 1000’in üzerindeki tutarları durduruyor`,sv:`Säker, formuläret stoppar belopp över 1000`,correct:!1},{text:`Güvensiz: İstemci tarafı doğrulama sadece kullanım kolaylığıdır. Tutarı sunucunun kendisi kontrol etmelidir`,sv:`Osäker: Validering på klienten är bara användarvänlighet. Servern måste själv kontrollera beloppet`,correct:!0},{text:"Güvensiz: `req.user.id` formdan gelmeli",sv:"Osäker: `req.user.id` borde komma från formuläret",correct:!1},{text:`Sayfa HTTPS kullanıyorsa güvenli`,sv:`Säker om sidan använder HTTPS`,correct:!1}],explain:"İstemci doğrulaması dürüst kullanıcılara hızlı geri bildirim verir. `amount=-5000` ya da `amount=999999` ile kendi isteğini gönderen birini durdurmaz. **Düzeltme:** Sunucuda doğrula: pozitif sayı, sınır içinde ve alıcı var.",explainSv:"Klientvalidering ger snabb feedback till ärliga användare. Den stoppar inte någon som skickar en egen begäran med `amount=-5000` eller `amount=999999`. **Åtgärd:** Validera på servern: Positivt tal, inom gränsen, och att mottagaren finns."}],8:[{id:`v8:q1`,title:`V8 · 01 · Kolla vad du kan`,prompt:`Yalnızca girişte kontrol edilmesi gereken parolaları saklamak için hangi yapı taşı kullanılmalı?`,promptSv:`Vilket byggblock ska användas för att lagra lösenord som bara behöver kontrolleras vid inloggning?`,options:[{text:`Base64, çünkü metin okunmaz hale gelir`,sv:`Base64, eftersom texten blir oläslig`,correct:!1},{text:`Aynı veritabanında duran bir anahtarla şifreleme`,sv:`Kryptering med en nyckel i samma databas`,correct:!1},{text:`Yerleşik bir parola hash’i, SecureHub’daki bcrypt gibi`,sv:`En etablerad lösenordshash, som bcrypt i SecureHub`,correct:!0},{text:`Tuzsuz (salt’sız) düz SHA-256`,sv:`Vanlig SHA-256 utan salt`,correct:!1}],explain:`Base64 yalnızca biçimi değiştirir ve şifreleme bir anahtarla açılabilir. Parola hash’i, sunucunun geri döndürülebilir bir parola saklamadan bir tahmini kontrol etmesini sağlar. Kütüphanenin kendi işlevlerini kullan.`,explainSv:`Base64 byter format och kryptering kan låsas upp med en nyckel. En lösenordshash låter servern kontrollera en gissning utan att spara ett återställbart lösenord. Använd bibliotekets funktioner.`},{id:`v8:q2`,title:`V8 · 01 · Kolla vad du kan`,prompt:`Tuzsuz SHA-256 hash’leri olan bir veritabanı sızıyor. Saldırgan ne yapabilir?`,promptSv:`En databas med osaltade SHA-256-hashar läcker. Vad kan angriparen göra?`,options:[{text:`Sadece kullanıcıların giriş yapmasını bekleyebilir`,sv:`Bara vänta på att användarna loggar in`,correct:!1},{text:`Onları SHA-256 anahtarıyla çözebilir`,sv:`Dekryptera dem med SHA-256-nyckeln`,correct:!1},{text:`Hiçbir şey, hash tek yönlüdür`,sv:`Ingenting, hashning är enkelriktad`,correct:!1},{text:`Çok sayıda parola tahminini hızla hash’leyip sonuçları karşılaştırabilir`,sv:`Hasha många lösenordsgissningar snabbt och jämföra resultaten`,correct:!0}],explain:`Bir hash çözülmez ama parolalar tahmin edilebilir. SHA-256 hızlıdır ve çok sayıda tahmini ucuz yapar. Yavaş bir parola hash’i her tahminin maliyetini yükseltir.`,explainSv:`En hash dekrypteras inte, men lösenord kan gissas. SHA-256 är snabb och gör många gissningar billiga. En långsam lösenordshash höjer kostnaden för varje gissning.`},{id:`v8:q3`,title:`V8 · 01 · Kolla vad du kan`,prompt:`İki kullanıcı aynı parolayı seçiyor. Her hash için yeni rastgele bir salt (tuz) ne yapar?`,promptSv:`Två användare väljer samma lösenord. Vad gör ett nytt slumpmässigt salt per hash?`,options:[{text:`Saklanan hash’lerin farklı olmasını sağlar ve önceden hesaplanmış tabloların yeniden kullanımını engeller`,sv:`Gör att de får olika lagrade hashar och motverkar återanvändning av förberäknade tabeller`,correct:!0},{text:`Parolayı tahmin edilemez yapar`,sv:`Gör lösenordet omöjligt att gissa`,correct:!1},{text:`Parolayı şifreler`,sv:`Krypterar lösenordet`,correct:!1},{text:`Yavaş bir algoritma ihtiyacının yerini tutar`,sv:`Ersätter behovet av en långsam algoritm`,correct:!1}],explain:`Salt’ın gizli olması gerekmez. Aynı parolanın birçok kullanıcıda otomatik olarak aynı saklanan değeri vermemesini sağlar. Saldırgan yine de her hash’e karşı tahmin deneyebilir.`,explainSv:`Saltet behöver inte vara hemligt. Det gör att samma lösenord inte automatiskt ger samma lagrade värde hos flera användare. Angriparen kan fortfarande pröva gissningar mot varje hash.`},{id:`v8:q4`,title:`V8 · 01 · Kolla vad du kan`,prompt:`bcrypt her seferinde farklı sonuç verir. Peki sunucu parolayı nasıl kontrol eder?`,promptSv:`bcrypt ger olika resultat varje gång. Hur kan servern då kontrollera lösenordet?`,options:[{text:`Parolayı ek bir sütunda saklar`,sv:`Spara lösenordet i en extra kolumn`,correct:!1},{text:`Yeni bir salt ile tekrar hash’ler ve metinleri karşılaştırır`,sv:`Hasha på nytt med ett nytt salt och jämföra strängarna`,correct:!1},{text:`Salt’ı ve maliyeti saklanan hash’ten okuyan compare işlevini kullanır`,sv:`Använda compare-funktionen, som läser salt och kostnad ur den sparade hashen`,correct:!0},{text:`Hash’i salt’ı anahtar yaparak çözer`,sv:`Dekryptera hashen med saltet som nyckel`,correct:!1}],explain:`Kütüphane, yazılan parolayı kontrol etmek için saklanan hash’teki parametreleri kullanır. Karşılaştırırken yeni rastgele bir salt farklı bir sonuç verirdi.`,explainSv:`Biblioteket använder parametrarna i den sparade hashen för att kontrollera det inskrivna lösenordet. Ett nytt slumpmässigt salt vid jämförelsen skulle ge ett annat resultat.`},{id:`v8:q5`,title:`V8 · 01 · Kolla vad du kan`,prompt:`Bir testte neden hem doğru hem yanlış parolayı kontrol ediyoruz?`,promptSv:`Varför kontrollerar vi både rätt och fel lösenord i ett test?`,options:[{text:`Test dosyası uzun olsun diye`,sv:`För att göra testfilen längre`,correct:!1},{text:`Çünkü her zaman true döndüren bir işlev aksi halde doğru görünebilir`,sv:`För att en funktion som alltid returnerar true annars kan se korrekt ut`,correct:!0},{text:`Çünkü bcrypt iki çağrı ister`,sv:`För att bcrypt kräver två anrop`,correct:!1},{text:`Çünkü yanlış parola yeni bir oturum alsın diye`,sv:`För att fel lösenord ska få en ny session`,correct:!1}],explain:`Pozitif test tek başına yetmez. verifyPassword doğru parolayı kabul etmeli ve yanlışı reddetmelidir. Aksi halde herhangi bir tahmin erişim sağlayabilir.`,explainSv:`Ett positivt test räcker inte. verifyPassword måste godkänna rätt lösenord och neka fel lösenord. Annars kan vilken gissning som helst ge åtkomst.`},{id:`v8:q6`,title:`V8 · 01 · Kolla vad du kan`,prompt:`Sunucu bir passkey için ne saklar?`,promptSv:`Vad lagrar servern för en passkey?`,options:[{text:`Kullanıcının özel (private) anahtarını`,sv:`Användarens privata nyckel`,correct:!1},{text:`Kullanıcının PIN kodunu`,sv:`Användarens PIN-kod`,correct:!1},{text:`Şifrelenmiş bir parolayı`,sv:`Ett krypterat lösenord`,correct:!1},{text:`İmzalı bir yanıtı kontrol etmekte kullanılan açık (public) anahtarı`,sv:`Den publika nyckeln, som används för att kontrollera ett signerat svar`,correct:!0}],explain:`Özel anahtarı kullanıcının doğrulayıcısı (authenticator) ya da parola yöneticisi tutar. Sunucu yanıtı açık anahtarla doğrular. Passkey’ler doğru siteye bağlıdır; bu da sahte giriş sayfalarına karşı korur.`,explainSv:`Den privata nyckeln hanteras av användarens autentiserare eller lösenordshanterare. Servern verifierar svaret med den publika nyckeln. Passkeys är knutna till rätt sajt, vilket skyddar mot falska inloggningssidor.`},{id:`v8:q7`,title:`V8 · 01 · Kolla vad du kan`,prompt:`Bir debug sayfası ortamdan SESSION_SECRET’ı okuyup değeri admin’e gösteriyor. Sır korunmuş mu?`,promptSv:`En debug-sida läser SESSION_SECRET från miljön och visar värdet för admin. Är hemligheten skyddad?`,options:[{text:`Hayır, yanıtla birlikte yine sunucudan çıkıyor`,sv:`Nej, den lämnar fortfarande servern i svaret`,correct:!0},{text:`Evet, ortam değişkenleri sızamaz`,sv:`Ja, miljövariabler kan inte läcka`,correct:!1},{text:`Evet, admin her zaman tüm anahtarlara ihtiyaç duyar`,sv:`Ja, admin behöver alltid alla nycklar`,correct:!1},{text:`Evet, değer HTML-kodlanırsa`,sv:`Ja, om värdet HTML-kodas`,correct:!1}],explain:`Ortam değişkenleri değeri kaynak kodunun dışında tutar ama bir route’un onu başkasına göndermesini engellemez. Sırlar diagnostik yanıtında yer almamalı, admin için bile. HTML kodlaması sırları okunmaktan korumaz.`,explainSv:`Miljövariabler håller värdet utanför källkoden, men hindrar inte en route från att skicka det vidare. Hemligheter ska inte ingå i diagnostiksvaret, inte heller till admin. HTML-kodning skyddar inte hemligheter från läsning.`},{id:`v8:q8`,title:`V8 · 01 · Kolla vad du kan`,prompt:`Admin için kalacak bir diagnostik sayfası için hangi test dayanağı en iyi korumayı verir?`,promptSv:`Vilket testunderlag ger bäst skydd för en diagnostiksida som ska finnas kvar för admin?`,options:[{text:`Alice 200 almamalı; sonra işimiz biter`,sv:`Alice får inte 200; sedan är vi klara`,correct:!1},{text:`Yalnızca admin 200 alır`,sv:`Enbart admin får 200`,correct:!1},{text:`Sıradan kullanıcılar reddedilir, admin amaçlanan diagnostiği alır ve hiçbir yanıt sır içermez`,sv:`Vanliga användare nekas, admin får avsedd diagnostik och inget svar innehåller hemligheter`,correct:!0},{text:`Sayfanın menüsünde Alice için bağlantı yok`,sv:`Sidans meny saknar en länk för Alice`,correct:!1}],explain:`Yetki ve veri içeriği iki ayrı kontroldür. Bir sayfa Alice’i reddedip yine de admin’e anahtarları sızdırabilir. Amaçlanan diagnostiğin testi, boş ya da bozuk bir sayfanın geçmiş gibi görünmesini de engeller.`,explainSv:`Behörighet och datainnehåll är två olika kontroller. En sida kan neka Alice men ändå läcka nycklar till admin. Ett test av avsedd diagnostik hindrar också att en tom eller trasig sida ser godkänd ut.`},{id:`v8:q9`,title:`V8 · 01 · Kolla vad du kan`,prompt:`Gerçek bir API anahtarı commit edilmiş. Bir sonraki commit’te o satırı siliyorsun. Ayrıca ne yapman gerekir?`,promptSv:`En riktig API-nyckel har checkats in. Du raderar raden i nästa commit. Vad behöver du också göra?`,options:[{text:`Dosyanın adını değiştirmek`,sv:`Byta namn på filen`,correct:!1},{text:`Eski anahtarı geçersiz kılmak (revoke) ve yenisiyle değiştirmek`,sv:`Återkalla den gamla nyckeln och ersätta den med en ny`,correct:!0},{text:`Kullanılmaması gerektiğini söyleyen bir yorum eklemek`,sv:`Lägga till en kommentar om att inte använda den`,correct:!1},{text:`Anahtarı geçmişte Base64 ile kodlamak`,sv:`Base64-koda nyckeln i historiken`,correct:!1}],explain:`Eski anahtar geçmişte durur ve kopyalanmış olabilir. Onu veren servisten döndür (rotate). Dosyaları ve geçmişi temizlemek anahtarı geçersiz kılmanın yerini tutmaz.`,explainSv:`Den gamla nyckeln finns kvar i historiken och kan ha kopierats. Rotera den hos tjänsten som utfärdade den. Att städa filer och historik ersätter inte återkallning.`},{id:`v8:q10`,title:`V8 · 01 · Kolla vad du kan`,prompt:`Hangi öneri, loga sır yazmadan işe yarar hata ayıklama sağlar?`,promptSv:`Vilket förslag ger användbar felsökning utan att skriva hemligheter till loggen?`,options:[{text:`Tüm request.body’yi loglamak`,sv:`Logga hela request.body`,correct:!1},{text:`Oturum çerezini loglamak ama parolayı değil`,sv:`Logga sessionskakan men inte lösenordet`,correct:!1},{text:`Tüm yapılandırmayı yalnızca hata olduğunda loglamak`,sv:`Logga hela konfigurationen endast vid fel`,correct:!1},{text:`Olay türünü, zamanı ve sonucu, ayrıca yalnızca gereken tanımlayıcıyı loglamak`,sv:`Logga händelsetyp, tid och utfall samt bara den identifierare som behövs`,correct:!0}],explain:`Log alanlarını açıkça seç. Parolalar, oturum çerezleri, token’lar ve anahtarlar loglarda yer almaz. Tanımlayıcılar da hata ayıklamanın ihtiyacıyla sınırlı olmalı.`,explainSv:`Välj loggfält uttryckligen. Lösenord, sessionskakor, tokens och nycklar hör inte hemma i loggar. Även identifierare ska begränsas till vad felsökningen behöver.`},{id:`v8:r1`,title:`V8 · 03 · Kodgranskning: Hitta läckan`,prompt:`Bir geliştirici veritabanındaki parolaları gizlemek istiyor. Neyin değişmesi gerekir?`,promptSv:`En utvecklare vill dölja lösenorden i databasen. Vad behöver ändras?`,options:[{text:`Hiçbir şey, Base64 metni korur`,sv:`Ingenting, Base64 skyddar texten`,correct:!1},{text:`Bunun yerine yerleşik bir parola hash’i kullan`,sv:`Använd en etablerad lösenordshash i stället`,correct:!0},{text:`Daha uzun bir sütun adı ekle`,sv:`Lägg till ett längre kolumnnamn`,correct:!1},{text:`İki kez Base64 ile kodla`,sv:`Base64-koda två gånger`,correct:!1}],explain:`Base64 anahtarsız çözülebilir. Yerleşik bir kütüphaneyle parola hash’leme kullan. Sunucunun parolaları doğrulaması gerekir, geri oluşturması değil.`,explainSv:`Base64 går att avkoda utan nyckel. Använd lösenordshashning med ett etablerat bibliotek. Servern behöver verifiera lösenord, inte återskapa dem.`},{id:`v8:r2`,title:`V8 · 03 · Kodgranskning: Hitta läckan`,prompt:`Kod rastgele bir salt kullanıyor. Giriş neden çalışmıyor?`,promptSv:`Koden använder ett slumpmässigt salt. Varför fungerar inte inloggningen?`,options:[{text:`Salt gizli olmalı`,sv:`Salt ska vara hemligt`,correct:!1},{text:`Parola şifrelenmeli`,sv:`Lösenordet måste krypteras`,correct:!1},{text:`Karşılaştırmada yeni bir salt kullanılıyor; saklanan hash’e karşı compareSync kullan`,sv:`Ett nytt salt används vid jämförelsen; använd compareSync mot den sparade hashen`,correct:!0},{text:`bcrypt her iki hash’in de saklanmasını gerektirir`,sv:`bcrypt kräver att båda hasharna sparas`,correct:!1}],explain:`hashSync’e yapılan yeni bir çağrı yeni bir salt üretir. compareSync, tahmini doğrulamak için storedHash içindeki salt’ı ve maliyeti kullanır.`,explainSv:`Ett nytt anrop till hashSync skapar ett nytt salt. compareSync använder saltet och kostnaden i storedHash för att verifiera gissningen.`},{id:`v8:r3`,title:`V8 · 03 · Kodgranskning: Hitta läckan`,prompt:`Bir diagnostik sayfasına rol kontrolü eklendi. Değişiklik yeterli mi?`,promptSv:`En diagnostiksida har fått en rollkontroll. Är ändringen tillräcklig?`,options:[{text:`Evet, admin zorunlu olunca tüm sorunlar çözülür`,sv:`Ja, alla problem är lösta när admin krävs`,correct:!1},{text:`Evet, çünkü anahtar ortamdan geliyor`,sv:`Ja, eftersom nyckeln kommer från miljön`,correct:!1},{text:`Evet, JSON HTTPS üzerinden gidiyorsa`,sv:`Ja, om JSON skickas över HTTPS`,correct:!1},{text:`Hayır, yanıt hâlâ bir sır sızdırıyor; açıkça zararsız diagnostik alanlarını seç`,sv:`Nej, svaret läcker fortfarande en hemlighet; välj uttryckligen ofarliga diagnostikfält`,correct:!0}],explain:`Yetki kontrolü gerekli, ama sırlar admin’e de gönderilmemeli. Sadece Alice’i test etmek bunu kaçırırdı.`,explainSv:`Behörighetskontrollen behövs, men hemligheter ska inte skickas till admin heller. Ett test av bara Alice skulle missa detta.`},{id:`v8:r4`,title:`V8 · 03 · Kodgranskning: Hitta läckan`,prompt:`Bu hata ayıklama logunda neyin değişmesi gerekir?`,promptSv:`Vad behöver ändras i den här felsökningsloggen?`,options:[{text:`Açıkça zararsız alanları seç; body parola içerebilir, headers çerez veya token içerebilir`,sv:`Välj uttryckligen ofarliga fält; body kan innehålla lösenord och headers kan innehålla kakor eller tokens`,correct:!0},{text:`Sadece headers’ı logla, böylece tüm sırlar kaybolur`,sv:`Logga bara headers, då försvinner alla hemligheter`,correct:!1},{text:`console.log’u başka bir logger ile değiştir`,sv:`Byt console.log till en annan logger`,correct:!1},{text:`Her şeyi tut ama sadece geceleri logla`,sv:`Behåll allt men logga bara på natten`,correct:!1}],explain:`Log kütüphanesini değiştirmek veriyi temizlemez. Olayı ve sonucu asgari alan seçimiyle logla. Bugünün formu zararsız görünse bile tüm nesneler sır içerebilir.`,explainSv:`Att byta loggbibliotek rensar inte datan. Logga händelse och utfall med ett minimalt fälturval. Hela objekt kan innehålla hemligheter även om dagens formulär ser ofarligt ut.`},{id:`v8:r5`,title:`V8 · 03 · Kodgranskning: Hitta läckan`,prompt:`Testi incele. Diagnostiğin güvenli olduğunu kanıtlıyor mu?`,promptSv:`Granska testet. Bevisar det att diagnostiken är säker?`,options:[{text:`Evet, Alice anahtarı okuyamıyor`,sv:`Ja, Alice kan inte läsa nyckeln`,correct:!1},{text:`Hayır, amaçlanan durumu ve admin’in içeriğini de kontrol et; ya da sayfa kaldırıldıysa ikisi için de 404`,sv:`Nej, kontrollera även avsedd status och admins innehåll, eller 404 för båda om sidan är borttagen`,correct:!0},{text:`Evet, her boş yanıt güvenli bir yanıttır`,sv:`Ja, alla tomma svar är säkra svar`,correct:!1},{text:`Hayır, test üretim anahtarını okumalı`,sv:`Nej, testet måste läsa produktionsnyckeln`,correct:!1}],explain:`Test bir 500 sayfasında geçebilir ve admin’e olan bir sızıntıyı kaçırır. Amaçlanan davranışı ve sırların olmadığını kontrol et. Yerel eğitim değerleriyle test et.`,explainSv:`Testet kan passera på en 500-sida och missar en läcka till admin. Kontrollera det avsedda beteendet samt att hemligheter saknas. Testa med lokala träningsvärden.`},{id:`v8:r6`,title:`V8 · 03 · Kodgranskning: Hitta läckan`,prompt:`Bu, bcryptjs kullanan yerel bir labdaki parola yardımcısının tamamı. Hangi değerlendirme doğru?`,promptSv:`Detta är hela lösenordshjälparen i en lokal labb med bcryptjs. Vilken bedömning stämmer?`,options:[{text:`Güvensiz, salt ayrı bir dosyada saklanmalı`,sv:`Osäker, saltet måste döljas i en separat fil`,correct:!1},{text:`Güvensiz, aynı parola özdeş saklanan metinler vermeli`,sv:`Osäker, samma lösenord måste ge identiska lagrade strängar`,correct:!1},{text:`Lab için makul: Kütüphane salt üretir ve saklanan hash ile doğrular`,sv:`Rimlig för labben: Biblioteket skapar salt och verifierar med den sparade hashen`,correct:!0},{text:`Güvensiz, parola çözülebilir olmalı`,sv:`Osäker, lösenordet måste kunna dekrypteras`,correct:!1}],explain:`Burada labdaki gibi kütüphanenin hash’leme ve doğrulaması 10 maliyetle kullanılıyor. Bu makul bir yerel örnek. Yeni sistemler için OWASP öncelikle Argon2id önerir; seçim ve maliyet sisteme göre ayarlanmalı. Bu alıştırma kütüphane değişikliği gerektirmiyor.`,explainSv:`Här används bibliotekets hashning och verifiering med kostnad 10, som i labben. Det är ett rimligt lokalt exempel. För nya system rekommenderar OWASP Argon2id i första hand; valet och kostnaden behöver anpassas till systemet. Den här övningen kräver inte ett biblioteksbyte.`}],9:[{id:`v9:q1`,title:`V9 · 01 · Kolla vad du kan`,prompt:`Secure by default ne demek?`,promptSv:`Vad betyder secure by default?`,options:[{text:`Yöneticinin izleyeceği bir kontrol listesi alması`,sv:`Att administratören får en checklista att följa`,correct:!1},{text:`Kimse ek bir ayar yapmasa bile güvenli seçimlerin geçerli olması`,sv:`Att säkra val gäller även om ingen gör en extra inställning`,correct:!0},{text:`Başlamayı kolaylaştırmak için tüm özelliklerin açık olması`,sv:`Att alla funktioner är påslagna för att underlätta start`,correct:!1},{text:`Yalnızca üretim kodunun güvenlik testine ihtiyacı olması`,sv:`Att endast produktionskoden behöver säkerhetstester`,correct:!1}],explain:`Kendi kodunda, çerçevede ve kütüphanelerde güvenli varsayılanları seç. İstisnalar bilinçli bir seçim gerektirmeli. Böylece koruma, birinin onu açmayı hatırlamasına daha az bağlı olur.`,explainSv:`Välj säkra standarder i egen kod, ramverk och bibliotek. Undantag ska kräva ett medvetet val. Då är skyddet mindre beroende av att någon kommer ihåg att slå på det.`},{id:`v9:q2`,title:`V9 · 01 · Kolla vad du kan`,prompt:`SecureHub 127.0.0.1’de dinliyor. Bu ne demek?`,promptSv:`SecureHub lyssnar på 127.0.0.1. Vad betyder det?`,options:[{text:`Aynı wifi’deki tüm bilgisayarlar bağlanabilir`,sv:`Att alla datorer på samma wifi kan ansluta`,correct:!1},{text:`Sunucu otomatik olarak HTTPS kullanır`,sv:`Att servern automatiskt använder HTTPS`,correct:!1},{text:`Loopback’te, yani kendi bilgisayarında dinler`,sv:`Att den lyssnar på loopback, alltså den egna datorn`,correct:!0},{text:`Hiçbir yerel tarayıcı bağlanamaz`,sv:`Att ingen lokal webbläsare kan ansluta`,correct:!1}],explain:`127.0.0.1 dinlemeyi kendi bilgisayarınla sınırlar. 0.0.0.0 tüm IPv4 ağ kartları demektir. Kontrollü bir işletim ortamında daha geniş bir bind adresi gerekebilir ama bu bilinçli bir seçim olmalı.`,explainSv:`127.0.0.1 begränsar lyssningen till den egna datorn. 0.0.0.0 betyder alla IPv4-nätverkskort. En bredare bind-adress kan behövas i en kontrollerad driftmiljö, men ska vara ett aktivt val.`},{id:`v9:q3`,title:`V9 · 01 · Kolla vad du kan`,prompt:`Çerez bayrağı Secure ne yapar?`,promptSv:`Vad gör cookieflaggan Secure?`,options:[{text:`Çerezin güvenli bağlantılara gönderilmesini sınırlar; bir HTTPS sunucusu oluşturmaz`,sv:`Begränsar att cookien skickas till säkra anslutningar; den skapar inte en HTTPS-server`,correct:!0},{text:`Veritabanını şifreler`,sv:`Krypterar databasen`,correct:!1},{text:`JavaScript’in çerezi okumasını durdurur`,sv:`Stoppar JavaScript från att läsa cookien`,correct:!1},{text:`Sunucuya yapılan tüm çağrıları otomatik olarak HTTPS yapar`,sv:`Gör att alla anrop till servern automatiskt blir HTTPS`,correct:!1}],explain:`Üretimde HTTPS ve Secure birlikte gerekir. Kursun yerel HTTP kurulumunda secure: true, oturum çerezinin hiç kurulmamasına ve girişin çalışmamasına yol açabilir. HttpOnly, JavaScript’in okuma erişimini düzenler.`,explainSv:`HTTPS och Secure behövs tillsammans i produktion. I kursens lokala HTTP-uppsättning kan secure: true göra att sessionscookien inte sätts, så inloggningen slutar fungera. HttpOnly reglerar JavaScripts läsåtkomst.`},{id:`v9:q4`,title:`V9 · 01 · Kolla vad du kan`,prompt:`express-session yapılandırmasından httpOnly: true satırı silinirse ne olur?`,promptSv:`Vad händer när raden httpOnly: true tas bort ur express-session-konfigurationen?`,options:[{text:`Oturum çerezi her zaman JavaScript tarafından okunabilir hale gelir`,sv:`Sessionscookien blir alltid läsbar för JavaScript`,correct:!1},{text:`Test kırmızı olmak zorunda`,sv:`Testet måste bli rött`,correct:!1},{text:`SameSite de kapanır`,sv:`SameSite slås också av`,correct:!1},{text:`HttpOnly yine de olabilir, çünkü kütüphanenin varsayılanı true`,sv:`HttpOnly kan fortfarande finnas eftersom bibliotekets standard är true`,correct:!0}],explain:`Gerçek Set-Cookie yanıtını test et. Açık bir ayarı silmek davranışı mutlaka değiştirmez. Testi kanıtlamak için geçici olarak httpOnly: false yapabilirsin.`,explainSv:`Testa det faktiska Set-Cookie-svaret. Att radera en explicit inställning ändrar inte nödvändigtvis beteendet. För att bevisa testet kan du tillfälligt sätta httpOnly: false.`},{id:`v9:q5`,title:`V9 · 01 · Kolla vad du kan`,prompt:`Secure, process.env.APP_ENV === 'production' ile ayarlanıyor. APP_ENV prod ise ya da yoksa ne olur?`,promptSv:`Secure sätts med process.env.APP_ENV === 'production'. Vad händer om APP_ENV är prod eller saknas?`,options:[{text:`Secure true olur, çünkü prod production demek`,sv:`Secure blir true eftersom prod betyder production`,correct:!1},{text:`Secure false olur, çünkü yalnızca tam olarak production kabul edilir`,sv:`Secure blir false eftersom bara exakt production godkänns`,correct:!0},{text:`Uygulama otomatik olarak başlamayı reddeder`,sv:`Appen vägrar automatiskt starta`,correct:!1},{text:`Express yazım hatasını düzeltir`,sv:`Express rättar stavfelet`,correct:!1}],explain:`Kontrol, eksik veya yanlış yazılmış değerlerde istisnayı varsayılan yapıyor. Daha güvenli bir kural, yerel istisnaya yalnızca APP_ENV tam olarak development iken izin vermektir. Aksi halde development’a daha önce bir geri dönüş (fallback) aynı boşluğu yeniden açabilir.`,explainSv:`Kontrollen gör undantaget till standard vid saknade eller felstavade värden. En säkrare regel är att bara tillåta det lokala undantaget när APP_ENV är exakt development. En tidigare fallback till development kan annars öppna samma lucka igen.`},{id:`v9:q6`,title:`V9 · 01 · Kolla vad du kan`,prompt:`Bir test /health üzerinde CSP header’ının bulunmasını şart koştuğunda neyi kanıtlamış olursun?`,promptSv:`Vad har du bevisat när ett test kräver att CSP-headern finns på /health?`,options:[{text:`Uygulamada hiç XSS açığı olmadığını`,sv:`Att inga XSS-brister finns i appen`,correct:!1},{text:`Tüm yorumların doğru kodlandığını`,sv:`Att alla kommentarer kodas korrekt`,correct:!1},{text:`Sunucunun tam o yanıtta beklenen header’ı gönderdiğini`,sv:`Att servern skickar den förväntade headern på just det svaret`,correct:!0},{text:`Tarayıcının bir betiği denediğini ve engellediğini`,sv:`Att webbläsaren har testat och blockerat ett skript`,correct:!1}],explain:`Bir HTTP testi sayfanın JavaScript’ini çalıştırmaz. Daha fazla ilgili yanıtı kontrol et ve labdaki politikanın inline betikleri gerçekten engellediğini tarayıcıda gözlemle.`,explainSv:`Ett HTTP-test kör inte sidans JavaScript. Kontrollera fler relevanta svar och använd webbläsaren för att observera att labbens policy faktiskt blockerar inline-skript.`},{id:`v9:q7`,title:`V9 · 01 · Kolla vad du kan`,prompt:`Bir yorum ham HTML olarak yazdırılıyor. HttpOnly açık ama CSP yok. Sayfadaki bir betik ne yapabilir?`,promptSv:`En kommentar skrivs ut som rå HTML. HttpOnly är på, men CSP saknas. Vad kan ett skript på sidan göra?`,options:[{text:`Oturum çerezini doğrudan okuyamaz ama kullanıcının oturumuyla uygulamaya çağrılar yapabilir`,sv:`Det kan inte läsa sessionscookien direkt men kan göra anrop till appen med användarens session`,correct:!0},{text:`Hiçbir şey, HttpOnly betiği durdurur`,sv:`Ingenting, HttpOnly stoppar skriptet`,correct:!1},{text:`Sadece statik resimleri okuyabilir`,sv:`Bara läsa statiska bilder`,correct:!1},{text:`Çerez tarayıcıda olduğu için onu okuyabilir`,sv:`Läsa cookien eftersom den finns i webbläsaren`,correct:!1}],explain:`HttpOnly, çerezin kendisinin JavaScript ile okunmasını engeller. Tarayıcı, betiğin aynı uygulamaya yaptığı çağrılarda çerezi yine de gönderebilir. SameSite, kendi sayfanda zaten çalışan bir betiği durdurmaz.`,explainSv:`HttpOnly hindrar läsning av själva cookien via JavaScript. Webbläsaren kan fortfarande skicka med den på anrop som skriptet gör till samma app. SameSite stoppar inte ett skript som redan körs på den egna sidan.`},{id:`v9:q8`,title:`V9 · 01 · Kolla vad du kan`,prompt:`Ham yorum HTML’i gösteriliyor ama default-src 'self' içeren CSP inline betikleri engelliyorsa hangi eksik kalır?`,promptSv:`Vilken brist finns kvar om rå kommentar-HTML visas men CSP med default-src 'self' blockerar inline-skript?`,options:[{text:`Hiçbiri, tüm HTML CSP tarafından engellenir`,sv:`Ingen, all HTML blockeras av CSP`,correct:!1},{text:`Oturum çerezi kaybolur`,sv:`Sessionskakan försvinner`,correct:!1},{text:`Tüm dış bağlantılar otomatik olarak devre dışı kalır`,sv:`Alla externa länkar blir automatiskt inaktiva`,correct:!1},{text:`Yorum yine de tıklanabilir sahte bir giriş bağlantısı içerebilir`,sv:`Kommentaren kan fortfarande innehålla en klickbar falsk inloggningslänk`,correct:!0}],explain:"Labdaki basit politika inline betikleri engeller ama ham HTML’i metne çevirmez ve normal bağlantı gezinmesini engellemez. Yazdırırken `<%=` ile kodlama yine gerekir.",explainSv:`Den enkla policyn från labben blockerar inline-skript men gör inte rå HTML till text och blockerar inte vanlig länknavigering. Kodning med <%= behövs fortfarande vid utskriften.`},{id:`v9:q9`,title:`V9 · 01 · Kolla vad du kan`,prompt:`Yetki kontrolü bir hata fırlatıyor. Hangi davranış fail securely (güvenli biçimde başarısız ol) ilkesine uyar?`,promptSv:`Behörighetskontrollen kastar ett fel. Vilket beteende följer fail securely?`,options:[{text:`Kullanıcı hatayı fark etmesin diye true döndürmek`,sv:`Returnera true för att användaren inte ska märka felet`,correct:!1},{text:`Erişimi durdurmak; reddetmek ya da hatanın veri sızdırmadan ilerlemesine izin vermek`,sv:`Stoppa åtkomsten; neka eller låt felet gå vidare utan att släppa igenom data`,correct:!0},{text:`Kullanıcıya geçici olarak admin vermek`,sv:`Ge användaren admin tillfälligt`,correct:!1},{text:`Düğmeyi gizleyip isteği yine de gerçekleştirmek`,sv:`Göm knappen men genomför begäran`,correct:!1}],explain:`Kontrol bir şeyin izinli olup olmadığına karar veremiyorsa erişim vermemelidir. Aynı ilke, uygulama gerekli bir oturum sırrı olmadan başlamayı reddettiğinde de kullanılır.`,explainSv:`Om kontrollen inte kan avgöra om något är tillåtet ska den inte ge åtkomst. Samma princip används när appen vägrar starta utan en nödvändig sessionshemlighet.`},{id:`v9:q10`,title:`V9 · 01 · Kolla vad du kan`,prompt:`Neden X-Powered-By’ı kaldırıp diğer güvenlik kontrollerini koruyoruz?`,promptSv:`Varför tar vi bort X-Powered-By men behåller andra säkerhetskontroller?`,options:[{text:`Header her zaman Express sürümünün tam numarasını içerir`,sv:`Headern innehåller alltid Express-versionens fullständiga nummer`,correct:!1},{text:`Header olmadan Express hiçbir şekilde tanınamaz`,sv:`Utan headern går det inte att identifiera Express på något sätt`,correct:!1},{text:`Gereksiz bilgiyi azaltır ama güncellemelerin, yetki kontrollerinin ya da diğer korumaların yerini tutmaz`,sv:`Det minskar onödig information, men ersätter inte uppdateringar, behörighetskontroller eller andra skydd`,correct:!0},{text:`Çerçeveyi gizlemek tüm açıkları zararsız yapar`,sv:`Att dölja ramverket gör alla sårbarheter ofarliga`,correct:!1}],explain:`X-Powered-By, teknolojiyi haritalamaya yardım edebilir. Kendi başına bir açık değil ve sürümü otomatik göstermez. Gereksiz bilgiyi kaldır ve uygulamayı güvenceye almaya devam et.`,explainSv:`X-Powered-By kan hjälpa till att kartlägga teknik. Den är inte en sårbarhet i sig och visar inte automatiskt versionen. Ta bort onödig information och fortsätt säkra appen.`},{id:`v9:r1`,title:`V9 · 03 · Kodgranskning: Vilket lager saknas?`,prompt:`Burada Secure seçiminde hangi boşluk var?`,promptSv:`Vilken lucka finns i valet av Secure här?`,options:[{text:`Yok, tüm işletim ortamlarının adı her zaman production`,sv:`Ingen, alla driftmiljöer heter alltid production`,correct:!1},{text:`Çerezde HttpOnly yok`,sv:`Cookien har inte HttpOnly`,correct:!1},{text:`Eksik veya yanlış yazılmış APP_ENV, Secure’un false olmasına yol açıyor`,sv:`Saknad eller felstavad APP_ENV gör att Secure blir false`,correct:!0},{text:`Secure çok fazla HTTPS sunucusu başlatıyor`,sv:`Secure startar för många HTTPS-servrar`,correct:!1}],explain:`Yalnızca tam olarak production, Secure’u açar. Bunun yerine bilinçli bir yerel istisnaya izin ver ve eksik ya da bilinmeyen değerleri güvenli biçimde ele al. Ortam değerinin varsayılanını nereden aldığını da kontrol et.`,explainSv:`Bara exakt production slår på Secure. Tillåt i stället ett medvetet lokalt undantag och hantera saknade eller okända värden säkert. Kontrollera även var miljövärdet får sitt standardvärde.`},{id:`v9:r2`,title:`V9 · 03 · Kodgranskning: Vilket lager saknas?`,prompt:`Kod statik dosyalardan sonra eklendi. Hangi sınırlamayı test etmen gerekir?`,promptSv:`Koden har lagts in efter de statiska filerna. Vilken begränsning behöver du testa?`,options:[{text:`Statik yanıtlar zaten gönderilmiş olabilir ve CSP’den yoksun kalabilir`,sv:`Statiska svar kan redan ha skickats och då sakna CSP`,correct:!0},{text:`next() sonraki tüm route’ları kapatır`,sv:`next() stänger av alla senare routes`,correct:!1},{text:`CSP aynı origin’den gelen CSS’i her zaman engeller`,sv:`CSP hindrar alltid CSS från samma origin`,correct:!1},{text:`Header önceki yanıtlara otomatik olarak uygulanır`,sv:`Headern gäller automatiskt tidigare svar`,correct:!1}],explain:`Express middleware’leri sırayla çalıştırır. Güvenlik header’larını onları alması gereken yanıtlardan önce koy ve bir statik kaynağı da test et.`,explainSv:`Express kör middleware i ordning. Lägg säkerhetsheaders före de svar som ska få dem och testa en statisk resurs också.`},{id:`v9:r3`,title:`V9 · 03 · Kodgranskning: Vilket lager saknas?`,prompt:`Bir geliştirici, veritabanı sorun çıkarsa bile sayfanın çalışmasını istiyor. Yanlış olan nedir?`,promptSv:`En utvecklare vill att sidan ska fungera även när databasen strular. Vad är fel?`,options:[{text:`try/catch asla kullanılmamalı`,sv:`try/catch får aldrig användas`,correct:!1},{text:`Hatalar tarayıcının localStorage’ına loglanmalı`,sv:`Fel ska loggas i webbläsarens localStorage`,correct:!1},{text:`Bunun yerine tüm kullanıcılar admin olmalı`,sv:`Alla användare borde få admin i stället`,correct:!1},{text:`Kontrol açık (open) başarısız oluyor: Bir hata erişim veriyor`,sv:`Kontrollen fallerar öppen: Ett fel ger åtkomst`,correct:!0}],explain:`Bir güvenlik kontrolü yetkiye karar veremediğinde erişim vermemelidir. Reddet ya da hatanın isteği durdurmasına izin ver. Erişilebilirliği iyileştirmek, kontrolün devre dışı bırakılması anlamına gelmemeli.`,explainSv:`En säkerhetskontroll ska inte ge åtkomst när den inte kan avgöra behörigheten. Neka eller låt felet stoppa begäran. Att förbättra tillgänglighet får inte innebära att kontrollen kopplas bort.`},{id:`v9:r4`,title:`V9 · 03 · Kodgranskning: Vilket lager saknas?`,prompt:`CSP açık ve HttpOnly true. Yorumun yazdırılmasını nasıl değerlendirirsin?`,promptSv:`CSP är på och HttpOnly är true. Hur bedömer du kommentarutskriften?`,options:[{text:`Güvenli, CSP tüm yorumları metne çevirir`,sv:`Säker, CSP gör alla kommentarer till text`,correct:!1},{text:`Güvensiz: Ham HTML yine de örneğin sahte bir bağlantıya dönüşebilir; yazdırırken doğru kodlamayı kullan`,sv:`Osäker: Rå HTML kan fortfarande bli exempelvis en falsk länk; använd rätt kodning vid utskriften`,correct:!0},{text:`Yorumda script sözcüğü yoksa güvenli`,sv:`Säker så länge kommentaren inte innehåller ordet script`,correct:!1},{text:`Güvensiz, çünkü CSP HttpOnly’yi etkisiz kılar`,sv:`Osäker eftersom CSP gör HttpOnly verkningslös`,correct:!1}],explain:"Labdaki default-src politikası inline betikleri engeller ama HTML kodlaması değildir. `<%=` yazdırırken metni kodlar. Her katmanın kalması ve yaptığı işe göre test edilmesi gerekir.",explainSv:`Labbens default-src-policy blockerar inline-skript men är ingen HTML-kodning. <%= kodar text vid utskriften. Varje lager behöver finnas kvar och testas utifrån vad det gör.`},{id:`v9:r5`,title:`V9 · 03 · Kodgranskning: Vilket lager saknas?`,prompt:`Alice, başkasının talebi için 403, var olmayan bir kimlik için 404 alıyor. Neyi iyileştirebilirsin?`,promptSv:`Alice får 403 för någon annans ärende och 404 för ett id som inte finns. Vad kan du förbättra?`,options:[{text:`Durum 403 olduğunda talebin tamamını göstermek`,sv:`Visa hela ärendet när statusen är 403`,correct:!1},{text:`requireAuth’u kaldırmak`,sv:`Ta bort requireAuth`,correct:!1},{text:`Yetkisiz okumada da 404 dönmek ve yetki kontrolünü korumak`,sv:`Svara 404 även för otillåten läsning och behåll behörighetskontrollen`,correct:!0},{text:`Durumu 200 ile 404 arasında rastgele seçmek`,sv:`Slumpa statusen mellan 200 och 404`,correct:!1}],explain:`Farklı durumlar, içerik korunsa bile bir talebin var olduğunu ele verebilir. İkisi için 404, bu bilgiyi sınırlar. Yetki kontrolü yine gerekli ve aynı durum kodları yanıttaki ya da zamanlamadaki diğer tüm farkların ortadan kalktığını kanıtlamaz.`,explainSv:`Olika statusar kan avslöja att ett ärende finns även om innehållet skyddas. 404 för båda begränsar den informationen. Behörighetskontrollen behövs fortfarande, och lika statuskoder bevisar inte att alla andra skillnader i svar eller timing är borta.`},{id:`v9:r6`,title:`V9 · 03 · Kodgranskning: Vilket lager saknas?`,prompt:`Kuralı incele. Dersteki basit ortam modeli için hangi değerlendirme doğru?`,promptSv:`Granska regeln. Vilken bedömning stämmer för lektionens enkla miljömodell?`,options:[{text:`Makul: Yalnızca açıkça development yerel geri dönüşü kullanabilir; diğer modlar bir sır gerektirir`,sv:`Rimlig: Bara uttryckligt development kan använda lokal fallback; andra lägen kräver en hemlighet`,correct:!0},{text:`Güvensiz, çünkü geri dönüşe prod’da da izin verilmeli`,sv:`Osäker eftersom fallbacken måste tillåtas i prod också`,correct:!1},{text:`Güvenlik tamamen hata mesajından gelir`,sv:`Säkerheten kommer helt från felmeddelandet`,correct:!1},{text:`Kabul edilen her sırrın kriptografik olarak güçlü olduğunu kanıtlar`,sv:`Den bevisar att varje godkänd hemlighet är kryptografiskt stark`,correct:!1}],explain:`Yerel istisna aktif olarak seçilmeli ve yanlış ayarlar durmaya yol açmalı. Kural bir değerin var olduğunu ve bilinen geri dönüş değeri olmadığını kontrol eder ama entropiyi ya da güvenli işlemeyi kanıtlamaz. Hem reddedilen hem izin verilen başlatmaları test et.`,explainSv:`Det lokala undantaget måste väljas aktivt och felaktiga inställningar leder till stopp. Regeln kontrollerar att ett värde finns och inte är den kända fallbacken, men bevisar inte entropi eller säker hantering. Testa både nekade och tillåtna starter.`}],10:[{id:`v10:q1`,title:`V10 · 01 · Kolla vad du kan`,prompt:`Alice, doğrudan bir URL ile Bob’un faturasını okuyabiliyorsa kök neden nedir?`,promptSv:`Vad är grundorsaken när Alice kan läsa Bobs faktura via en direkt URL?`,options:[{text:`Fatura listesinin sıralaması yanlış`,sv:`Fakturalistan har fel sortering`,correct:!1},{text:`Kimlik çok kısa`,sv:`Id:t är för kort`,correct:!1},{text:`Sunucu, nesneyi sahibini ve izinli rolü kontrol etmeden veriyor`,sv:`Servern lämnar ut objektet utan att kontrollera ägare och tillåten roll`,correct:!0},{text:`Faturaya giden bir buton var`,sv:`Det finns en knapp till fakturan`,correct:!1}],explain:`Belirti, Alice’in tam olarak Bob’un faturasını görmesi. Kök neden, nesneyi veren sunucu kodunda doğru yetki kontrolünün olmaması. Aynı desene sahip diğer route’ları da incele.`,explainSv:`Symptomet är att Alice ser just Bobs faktura. Grundorsaken är att den serverkod som lämnar ut objektet saknar rätt behörighetskontroll. Granska andra routes med samma mönster också.`},{id:`v10:q2`,title:`V10 · 01 · Kolla vad du kan`,prompt:`Bir profil güncellemesini incelerken hangi soru sana yardım eder?`,promptSv:`Vilken fråga hjälper dig att granska en profiluppdatering?`,options:[{text:`İstemci hangi alanları değiştirebilir ve bunu sunucu açıkça mı belirliyor?`,sv:`Vilka fält får klienten ändra, och bestämmer servern det uttryckligen?`,correct:!0},{text:`Formun arka planı yeşil mi?`,sv:`Är formulärets bakgrund grön?`,correct:!1},{text:`Form şu anda kaç alan gösteriyor?`,sv:`Hur många fält visar formuläret just nu?`,correct:!1},{text:`Butonun metninde "güvenli" sözcüğü var mı?`,sv:`Har knappen ordet säker i sin text?`,correct:!1}],explain:`Form, istemcinin hangi alanları gönderebileceğini sınırlamaz. Sunucu, hangi değerlerin yazılabileceğini seçmelidir; örneğin rolü güncellemek yerine updateDisplayName ile.`,explainSv:`Formuläret begränsar inte vilka fält klienten kan skicka. Servern måste välja vilka värden som får skrivas, exempelvis med updateDisplayName i stället för att uppdatera rollen.`},{id:`v10:q3`,title:`V10 · 01 · Kolla vad du kan`,prompt:`Bir düzeltme tüm fatura çağrılarını her zaman reddediyor. Hangi test sorunu ortaya çıkarır?`,promptSv:`En åtgärd nekar alltid alla fakturaanrop. Vilket test avslöjar problemet?`,options:[{text:`Yalnızca Alice’in Bob’un faturasından reddedilmesini şart koşan bir test`,sv:`Bara ett test som kräver att Alice nekas Bobs faktura`,correct:!1},{text:`Sahibinin kendi faturasını okuyabildiğini şart koşan bir test`,sv:`Ett test som kräver att ägaren kan läsa sin egen faktura`,correct:!0},{text:`Yalnızca "Forbidden" sözcüğünü arayan bir test`,sv:`Bara ett test som letar efter ordet Forbidden`,correct:!1},{text:`Yalnızca butonun görünürlüğünü inceleyen bir test`,sv:`Ett test som bara granskar knappens synlighet`,correct:!1}],explain:`Her şey reddedildiğinde negatif test yeşil olabilir. Amaçlanan işlevi korumak için pozitif test gerekir. İkisi birlikte gerçek yetki kuralını tarif eder.`,explainSv:`Det negativa testet kan vara grönt när allt nekas. Det positiva testet behövs för att skydda den avsedda funktionen. Tillsammans beskriver de den riktiga behörighetsregeln.`},{id:`v10:q4`,title:`V10 · 01 · Kolla vad du kan`,prompt:`Bob’un role=admin gönderdiği bir test neden yetmez?`,promptSv:`Varför räcker inte ett test där Bob skickar role=admin?`,options:[{text:`Başka bir HTTP metodunu test eder`,sv:`Det testar en annan HTTP-metod`,correct:!1},{text:`SecureHub’da admin bir rol değildir`,sv:`Admin är inte en roll i SecureHub`,correct:!1},{text:`Support asla Bob’dan fazla talep okuyamaz`,sv:`Support kan aldrig läsa fler ärenden än Bob`,correct:!1},{text:`Sadece admin için konan bir engel, Bob’un yine de support olmasına izin verebilir`,sv:`En spärr för just admin kan fortfarande låta Bob bli support`,correct:!0}],explain:`Yakın bir değeri test et. SecureHub’da support başkalarının taleplerini okuyabilir. Yalnızca "admin" sözcüğünü durduran bir çözüm, istemcinin hâlâ rolü yazabilmesini düzeltmez.`,explainSv:`Testa ett närliggande värde. I SecureHub kan support läsa andras ärenden. En lösning som bara stoppar ordet admin åtgärdar inte att klienten fortfarande får skriva rollen.`},{id:`v10:q5`,title:`V10 · 01 · Kolla vad du kan`,prompt:`Profil güncellemesinden sonra Bob’un ne yapabildiğini neden kontrol ediyorsun?`,promptSv:`Varför kontrollerar du vad Bob kan göra efter profiluppdateringen?`,options:[{text:`Rol zaten yazıldıktan sonra reddeden bir durum gönderilebilir; yanıt tek başına durumun değişmediğini kanıtlamaz`,sv:`En nekande status kan skickas efter att rollen redan skrivits; svaret ensamt bevisar inte att tillståndet är oförändrat`,correct:!0},{text:`Durum kodlarının hiçbir önemi yoktur`,sv:`Statuskoder spelar aldrig någon roll`,correct:!1},{text:`Menüye bakmak her zaman yeter`,sv:`Det räcker alltid att titta på menyn`,correct:!1},{text:`Bir oturum çerezi tüm rol kararlarını içerir`,sv:`En sessionskaka innehåller alla rollbeslut`,correct:!1}],explain:`Hem saklanan durumu hem sonraki erişimi kontrol et. Bir route 403 verip yine de izinsiz bir değişiklik yapmış olabilir. Aynı zamanda bir pozitif test, normal ad değişikliklerinin çalıştığını göstermeli.`,explainSv:`Kontrollera både lagrat tillstånd och efterföljande åtkomst. En route kan svara 403 men ändå ha gjort en otillåten ändring. Samtidigt behöver ett positivt test visa att vanliga namnändringar fungerar.`},{id:`v10:q6`,title:`V10 · 01 · Kolla vad du kan`,prompt:`Bir istisna "2001" metnini engelliyor ama route Number(invoiceId) ile arıyor. Neyi test edersin?`,promptSv:`Ett undantag spärrar strängen 2001, men routen slår upp Number(invoiceId). Vad testar du?`,options:[{text:`Yalnızca kimlikteki büyük harfleri`,sv:`Bara stora bokstäver i id:t`,correct:!1},{text:`2001’in listede olduğunu`,sv:`Att 2001 finns i listan`,correct:!1},{text:`Aynı nesneyi 2001, 02001 ve 002001 ile`,sv:`Samma objekt via 2001, 02001 och 002001`,correct:!0},{text:`Ana sayfada CSP olup olmadığını`,sv:`Om startsidan har en CSP`,correct:!1}],explain:`Üç metin, aramada aynı sayıya dönüşür. Tek bir metin için sabit kodlanmış istisnalar diğer gösterimleri kaçırır. Sahiplik kontrolü, getirilen nesneden ve giriş yapmış kullanıcıdan yola çıkmalı.`,explainSv:`De tre strängarna blir samma nummer vid uppslagningen. Hårdkodade undantag för en sträng missar andra representationer. Ägarkontrollen ska utgå från det hämtade objektet och den inloggade användaren.`},{id:`v10:q7`,title:`V10 · 01 · Kolla vad du kan`,prompt:`Parametreli SQL değerleri neye karşı korur?`,promptSv:`Vad skyddar parameteriserade SQL-värden mot?`,options:[{text:`Bir kullanıcının başkasının nesnesini istemesine karşı`,sv:`Att en användare ber om någon annans objekt`,correct:!1},{text:`Değer alanlarındaki girdinin SQL sorgusunun yapısını değiştirmesine karşı`,sv:`Att indata i värdefält ändrar SQL-frågans struktur`,correct:!0},{text:`Bir yetki kontrolündeki tüm hatalara karşı`,sv:`Alla fel i en behörighetskontroll`,correct:!1},{text:`Bir SQL tablosunda index eksikliğine karşı`,sv:`Att en SQL-tabell saknar index`,correct:!1}],explain:`Değerleri SQL metninden ayrı gönder. Yetki başka bir kontroldür. Dinamik sütun adları ve sıralama yönleri açık bir seçim (allowlist) gerektirir; bir değer için yer tutucu sorgunun tamamını güvenli yapmaz.`,explainSv:`Skicka värden separat från SQL-texten. Behörighet är en annan kontroll. Dynamiska kolumnnamn och sorteringsriktningar behöver ett uttryckligt urval; en platshållare för ett värde gör inte hela frågan säker.`},{id:`v10:q8`,title:`V10 · 01 · Kolla vad du kan`,prompt:`Tam olarak <script> ifadesini silen bir yasak listesi neden yorum HTML’i için sahte bir çözümdür?`,promptSv:`Varför är en spärrlista som tar bort exakt <script> en skenlösning för kommentar-HTML?`,options:[{text:`Tüm yorumları okunamaz yapar`,sv:`Det gör alla kommentarer omöjliga att läsa`,correct:!1},{text:`SQL injection’ı engeller ama girişi değil`,sv:`Det hindrar SQL injection men inte inloggning`,correct:!1},{text:`Kullanıcının rolünü her zaman değiştirir`,sv:`Det byter alltid användarens roll`,correct:!1},{text:`HTML’in ve betiğin diğer biçimlerini kaçırır; kök neden ham yazdırmadır`,sv:`Den missar andra former av HTML och skript; grundorsaken är rå utskrift`,correct:!0}],explain:`Büyük harfler ya da olay öznitelikleri basit bir yasak listesini atlayabilir. Metin olması gereken yorumlar için çözüm, yazdırırken doğru kodlamadır. CSP ek bir katmandır.`,explainSv:`Stora bokstäver eller händelseattribut kan gå förbi en enkel spärrlista. För kommentarer som ska vara text är åtgärden korrekt kodning vid utskriften. CSP är ett extra lager.`},{id:`v10:q9`,title:`V10 · 01 · Kolla vad du kan`,prompt:`Haftanın SecureHub örneğinde hangi rol kuralı geçerli?`,promptSv:`Vilken rollregel gäller i veckans SecureHub-exempel?`,options:[{text:`Talepleri sahip, support ve admin okuyabilir; faturaları sahip ve admin`,sv:`Ärenden får läsas av ägare, support och admin; fakturor av ägare och admin`,correct:!0},{text:`Giriş yapan herkes her şeyi okuyabilir`,sv:`Alla inloggade får läsa allt`,correct:!1},{text:`Support yalnızca kendi taleplerini okuyabilir`,sv:`Support får bara läsa sina egna ärenden`,correct:!1},{text:`Sıradan bir kullanıcı profilinde rolünü belirleyebilir`,sv:`En vanlig användare får ange sin roll i profilen`,correct:!1}],explain:`Kuralı her kaynak için oku. Support’un tüm taleplere hakkı olması, başkalarının faturalarına otomatik hak anlamına gelmez. Test matrisi, tam o route için amaçlanan kuralı tarif etmeli.`,explainSv:`Läs regeln för varje resurs. Supportens rätt till alla ärenden innebär inte automatisk rätt till andras fakturor. Testmatrisen ska beskriva den avsedda regeln för just den routen.`},{id:`v10:q10`,title:`V10 · 01 · Kolla vad du kan`,prompt:`Bir test, bir kusuru denemek için bir kullanıcının rolünü değiştiriyor. Sonraki testlerin etkilenmesini nasıl önlersin?`,promptSv:`Ett test ändrar en användares roll för att prova en brist. Hur hindrar du att senare tester påverkas?`,options:[{text:`Gerekirse bir sonraki testin rolü düzeltmesine izin ver`,sv:`Låt nästa test rätta till rollen om det behövs`,correct:!1},{text:`Testleri rastgele sırayla çalıştır`,sv:`Kör testerna i slumpmässig ordning`,correct:!1},{text:`Önceki durumu kaydet ve finally içinde geri yükle, test kırmızı olsa bile`,sv:`Spara tidigare tillstånd och återställ i finally, även när testet blir rött`,correct:!0},{text:`Tüm testlerin aynı yükseltilmiş kullanıcıyı kullanmasını şart koş`,sv:`Kräv att alla tester använder samma uppgraderade användare`,correct:!1}],explain:`Bir güvenlik testi, kullanıcıyı admin ya da support olarak bırakmadan başarısız olabilmelidir. Test verisini yalıt ve değiştirilen durumu geri yükle. Başka alıştırma verilerini silen bir veritabanı sıfırlaması, tek bir test durumu için uygun bir geri yükleme değildir.`,explainSv:`Ett säkerhetstest ska kunna misslyckas utan att lämna användaren som admin eller support. Isolera testdata och återställ ändrat tillstånd. En databasreset som raderar andra övningsdata är inte en lämplig återställning av ett enda testfall.`},{id:`v10:r1`,title:`V10 · 03 · Kodgranskning: Grundorsak eller symptom?`,prompt:`Bu, fatura eksikliğinin kök nedenini çözüyor mu?`,promptSv:`Löser det här fakturabristens grundorsak?`,options:[{text:`Evet, kullanıcı yalnızca kendi bağlantısını görüyor`,sv:`Ja, användaren ser bara sin egen länk`,correct:!1},{text:`Evet, listenin filtresi detay route’unu da korur`,sv:`Ja, listans filter skyddar även detaljrouten`,correct:!1},{text:`Hayır, belirli bir faturayı veren sunucu kodunun yine yetki kontrolüne ihtiyacı var`,sv:`Nej, den serverkod som lämnar ut en viss faktura behöver fortfarande behörighetskontroll`,correct:!0},{text:`Hayır, bir liste her zaman tüm faturaları göstermeli`,sv:`Nej, en lista måste alltid visa alla fakturor`,correct:!1}],explain:`Gizlenmiş bir bağlantı ya da filtrelenmiş bir liste /invoices/:id’ye doğrudan yapılan çağrıyı engellemez. Nesnenin verildiği yerde sahibi ve izinli rolü kontrol et.`,explainSv:`En dold länk eller filtrerad lista hindrar inte ett direkt anrop till /invoices/:id. Kontrollera ägare och tillåten roll där objektet lämnas ut.`},{id:`v10:r2`,title:`V10 · 03 · Kodgranskning: Grundorsak eller symptom?`,prompt:`Bu basitleştirilmiş route’ta hangi desenler incelenmeli?`,promptSv:`Vilka mönster behöver granskas i denna förenklade route?`,options:[{text:`Hem string ile kurulan SQL hem de nesneyi kimin silebileceğinin kontrol edilmemesi`,sv:`Både strängbyggd SQL och saknad kontroll av vem som får radera objektet`,correct:!0},{text:`Yalnızca id değişkeninin yanlış adı`,sv:`Bara fel namn på variabeln id`,correct:!1},{text:`Yalnızca HttpOnly eksikliği`,sv:`Bara saknad HttpOnly`,correct:!1},{text:`Risk yok, prepare değeri her zaman güvenli yapar`,sv:`Ingen risk, prepare gör alltid värdet säkert`,correct:!1}],explain:`prepare, içine yerleştirilmiş metni bağlı (bound) bir değere çevirmez. Kimlik için yer tutucu kullan ve yoruma erişim yetkisini kontrol et. Bir satır birden fazla desen içerebilir.`,explainSv:`prepare gör inte interpolerad text till ett bundet värde. Använd platshållare för id och kontrollera behörigheten till kommentaren. En rad kan innehålla mer än ett mönster.`},{id:`v10:r3`,title:`V10 · 03 · Kodgranskning: Grundorsak eller symptom?`,prompt:`Burada hangi kısım kök nedeni çözmüyor?`,promptSv:`Vilken del löser inte grundorsaken här?`,options:[{text:`Yorumun kaydedilmesi`,sv:`Att kommentaren sparas`,correct:!1},{text:`Bir string olması`,sv:`Att det finns en sträng`,correct:!1},{text:`Görünümün li kullanması`,sv:`Att vyn använder li`,correct:!1},{text:`Yasak listesi, ham HTML yazdırma riskini ortadan kaldırmıyor`,sv:`Spärrlistan tar inte bort risken med rå HTML-utskrift`,correct:!0}],explain:`Tam olarak <script> için bir engel; diğer etiketleri, büyük harfleri ve olay özniteliklerini kaçırır. Metin yorumlar, yazdırıldıkları yerde kodlanmalı; büyüyen bir yasaklı karakter listesiyle güvenli hale getirilmemeli.`,explainSv:`En spärr för exakt <script> missar bland annat andra taggar, versaler och händelseattribut. Textkommentarer ska kodas där de skrivs ut, inte göras säkra med en växande lista förbjudna tecken.`},{id:`v10:r4`,title:`V10 · 03 · Kodgranskning: Grundorsak eller symptom?`,prompt:`Hangi yakın çağrının test edilmesi gerekir?`,promptSv:`Vilket närliggande anrop behöver testas?`,options:[{text:`Aynı gövdeyle yine GET`,sv:`Bara GET igen med samma kropp`,correct:!1},{text:`Aynı route’a POST, çünkü kontrol yalnızca GET için geçerli`,sv:`POST till samma route, eftersom kontrollen bara gäller GET`,correct:!0},{text:`Başka bir ana sayfaya GET`,sv:`GET till en annan startsida`,correct:!1},{text:`Başka metot yok, router.all sadece GET demektir`,sv:`Ingen annan metod, router.all betyder bara GET`,correct:!1}],explain:`router.all birden fazla metodu kabul eder. Koruma, hassas işlemi yapabilen tüm ele alınan yollar için geçerli olmalı ya da izinsiz metotlar reddedilmeli. Örnek uydurmadır; SecureHub’da yeni bir POST route’u gerektirmez.`,explainSv:`router.all tar emot flera metoder. Skyddet måste gälla alla hanterade vägar som kan göra den känsliga handlingen, eller så ska otillåtna metoder avvisas. Exemplet är påhittat; det kräver inte en ny POST-route i SecureHub.`},{id:`v10:r5`,title:`V10 · 03 · Kodgranskning: Grundorsak eller symptom?`,prompt:`Bu SQL işlevini değerlendirmek için neyi kontrol etmen gerekir?`,promptSv:`Vad behöver du kontrollera för att bedöma denna SQL-funktion?`,options:[{text:`Tüm sayıların string olarak yazıldığını`,sv:`Att alla tal skrivs som strängar`,correct:!1},{text:`prepare’in eval ile değiştirildiğini`,sv:`Att prepare byts mot eval`,correct:!1},{text:`Arama değerini SQL’den ayırıyor, ama çağıran kişinin sonuçları kimin görebileceğini de sınırlaması gerekir`,sv:`Den separerar sökvärdet från SQL, men anroparen måste också avgränsa vem som får se resultaten`,correct:!0},{text:`query’nin asla boşluk içermediğini`,sv:`Att query aldrig innehåller mellanslag`,correct:!1}],explain:`Yer tutucular değer işlemeyi korur. İşlev tüm talepler üzerinde arama yapıyor; bu yüzden support ya da admin için makul olabilir ama sıradan bir kullanıcı için otomatik olarak değil. Kimlikten dönen veriye kadar tüm akışı incele.`,explainSv:`Platshållarna skyddar värdehanteringen. Funktionen söker över alla ärenden och kan därför vara rimlig för support eller admin, men inte automatiskt för en vanlig användare. Granska hela flödet från identitet till de data som returneras.`},{id:`v10:r6`,title:`V10 · 03 · Kodgranskning: Grundorsak eller symptom?`,prompt:`Bu basitleştirilmiş profil route’u için hangi değerlendirme doğru?`,promptSv:`Vilken bedömning stämmer för denna förenklade profilroute?`,options:[{text:`Makul alan sınırlaması: Yalnızca görünen ad yazılıyor; pozitif ve negatif testlerle tamamla`,sv:`Rimlig fältbegränsning: Bara visningsnamnet skrivs; komplettera med positiva och negativa tester`,correct:!0},{text:`Güvensiz, çünkü role formdan okunmalı`,sv:`Osäker eftersom role måste läsas från formuläret`,correct:!1},{text:`Yalnızca Kaydet butonu gizliyse güvenli`,sv:`Säker bara om knappen Spara döljs`,correct:!1},{text:`Güvensiz, çünkü tüm request.body alanları her zaman saklanmalı`,sv:`Osäker eftersom alla request.body-fält alltid måste lagras`,correct:!1}],explain:`Sunucu açık bir yazılabilir alan seçiyor ve giriş yapmış kullanıcının kimliğini kullanıyor. Adın değiştiğini ve fazladan role değerlerinin yetkiyi değiştirmediğini test et. Ad sonradan gösterildiğinde de kodlama gerekir.`,explainSv:`Servern väljer ett uttryckligt skrivbart fält och använder den inloggade användarens id. Testa att namnet ändras och att extra role-värden inte ändrar behörigheten. Kodning behövs också när namnet senare visas.`}],11:[{id:`v11:q1`,title:`V11 · 01 · Kolla vad du kan`,prompt:`Beklenmeyen bir iç hatada kullanıcı ne almalı?`,promptSv:`Vad ska användaren få vid ett oväntat internt fel?`,options:[{text:`Hata raporlanabilsin diye tüm stack trace’i`,sv:`Hela stack tracen, så att felet kan rapporteras`,correct:!1},{text:`Genel bir mesaj, işe yarar bir sonraki adım ve doğru hata durumu`,sv:`Ett generiskt meddelande, en användbar nästa handling och rätt felstatus`,correct:!0},{text:`"Error" metniyle 200 durumu`,sv:`Status 200 med texten Error`,correct:!1},{text:`Parolayı değil ama veritabanı yolunu`,sv:`Databassökvägen men inte lösenordet`,correct:!1}],explain:`Kullanıcının bir şeylerin ters gittiğini ve ne yapabileceğini bilmesi gerekir. İç hata için 500’ü koru; stack trace’i, SQL hatasını ya da sunucunun iç yapısını gösterme.`,explainSv:`Användaren behöver veta att något gick fel och vad hen kan göra. Behåll 500 för det interna felet utan att visa stack trace, SQL-fel eller serverns interna struktur.`},{id:`v11:q2`,title:`V11 · 01 · Kolla vad du kan`,prompt:`Tüm hataları 200 yanıtıyla gizlemenin sorunu nedir?`,promptSv:`Vad är problemet med att gömma alla fel genom att svara 200?`,options:[{text:`Sayfa güzel görünüyorsa bir sorun yok`,sv:`Ingenting om sidan ser trevlig ut`,correct:!1},{text:`HttpOnly’nin kaybolmasına yol açar`,sv:`Det gör att HttpOnly försvinner`,correct:!1},{text:`İstemciler, testler ve izleme, isteğin başarılı olduğuna dair yanlış bir sinyal alır`,sv:`Klienter, tester och övervakning får en falsk signal om att begäran lyckades`,correct:!0},{text:`İç ayrıntıları gizlemenin tek yoludur`,sv:`Det är enda sättet att dölja interna detaljer`,correct:!1}],explain:`Genel bir mesajın durum kodunu değiştirmesi gerekmez. İç hatayı, başarılı bir çağrıdan ve var olmayan bir sayfadan ayır.`,explainSv:`Ett generiskt meddelande behöver inte ändra statuskoden. Skilj ett internt fel från ett lyckat anrop och en sida som inte finns.`},{id:`v11:q3`,title:`V11 · 01 · Kolla vad du kan`,prompt:`Dersin iç test hatası için hangi log makul?`,promptSv:`Vilken logg är rimlig för lektionens interna testfel?`,options:[{text:`Hata türü veya mesajı, stack trace, metot ve yol; gözden geçirilmiş alanlarla`,sv:`Feltyp eller meddelande, stack trace, metod och sökväg, med granskade fält`,correct:!0},{text:`Body ve headers dahil tüm request nesnesi`,sv:`Hela request-objektet inklusive body och headers`,correct:!1},{text:`Kullanıcının oturum çerezinin bir kopyası`,sv:`En kopia av användarens sessionskaka`,correct:!1},{text:`Hiç olay yok`,sv:`Ingen händelse alls`,correct:!1}],explain:`Geliştiricinin hatayı bulabilmesi gerekir. Alanları açıkça seç ve hata metnini de incele; ayrıntılar sadece sunucu loguna gittiği için otomatik olarak zararsız değildir.`,explainSv:`Utvecklaren behöver kunna hitta felet. Välj fält uttryckligen och granska även feltexten; detaljer är inte automatiskt ofarliga bara för att de går till serverloggen.`},{id:`v11:q4`,title:`V11 · 01 · Kolla vad du kan`,prompt:`password alanı çıkarılsa bile bir e-posta alanını loglamak neden tehlikeli olabilir?`,promptSv:`Varför kan ett e-postfält vara farligt att logga även om password-fältet utelämnas?`,options:[{text:`E-posta HTTP’de gönderilemez`,sv:`E-post kan inte skickas i HTTP`,correct:!1},{text:`Kullanıcının rolünü otomatik değiştirir`,sv:`Det byter automatiskt användarens roll`,correct:!1},{text:`E-posta alanları her zaman şifrelidir`,sv:`E-postfält är alltid krypterade`,correct:!1},{text:`Kullanıcı parolasını yanlışlıkla oraya yazmış olabilir`,sv:`Användaren kan av misstag ha skrivit lösenordet där`,correct:!0}],explain:`Alan adı içeriği garanti etmez. Bilinen bir hesap için çoğu zaman sunucunun userId’si yeter. Bilinmeyen bir hesap için başarısız bir giriş, ham girdi saklanmadan loglanabilir.`,explainSv:`Fältnamnet garanterar inte innehållet. För ett känt konto räcker ofta serverns userId. För ett okänt konto kan en misslyckad inloggning loggas utan att råa indata sparas.`},{id:`v11:q5`,title:`V11 · 01 · Kolla vad du kan`,prompt:`Giriş olaylarının hâlâ var olduğunu şart koşan bir teste neden ihtiyaç var?`,promptSv:`Varför behövs ett test som kräver att inloggningshändelser fortfarande finns?`,options:[{text:`Aksi halde tüm loglamayı kaldıran bir düzeltme, parolanın yokluğu testini geçer`,sv:`För att en åtgärd som tar bort all loggning annars klarar testet om frånvaro av lösenord`,correct:!0},{text:`Çünkü parolaların bazen loglanması gerekir`,sv:`För att lösenord behöver loggas ibland`,correct:!1},{text:`Çünkü boş bir log saldırıları otomatik olarak fark eder`,sv:`För att en tom logg automatiskt upptäcker attacker`,correct:!1},{text:`Çünkü loglama parola doğrulamasının yerini tutmalı`,sv:`För att loggning ska ersätta verifiering av lösenord`,correct:!1}],explain:`Bir test sırların yokluğunu korur, bir diğeri hata ayıklama ve güvenlik sinyalini korur. Bu, işlevler için pozitif ve negatif testlerle aynı düşünce.`,explainSv:`Ett test skyddar frånvaron av hemligheter och ett annat bevarar felsöknings- och säkerhetssignalen. Det följer samma tanke som positiva och negativa tester för funktioner.`},{id:`v11:q6`,title:`V11 · 01 · Kolla vad du kan`,prompt:`Test neden yalnızca kendi çağrısından sonra logEntries.slice(start)’ı okuyor?`,promptSv:`Varför läser testet bara logEntries.slice(start) efter det egna anropet?`,options:[{text:`Sunucunun gerçek loglarını silmek için`,sv:`För att radera serverns riktiga loggar`,correct:!1},{text:`Eski olaylar, bozuk yeni bir çağrının doğru görünmesini sağlamasın diye`,sv:`För att äldre händelser inte ska få ett trasigt nytt anrop att se korrekt ut`,correct:!0},{text:`Çünkü slice bilgiyi şifreler`,sv:`För att slice krypterar informationen`,correct:!1},{text:`Çünkü eski loglar hata ayıklamada asla ilgili değildir`,sv:`För att äldre loggar aldrig är relevanta vid felsökning`,correct:!1}],explain:`Eski bir "Login succeeded" ya da hata olayı, fazla zayıf bir testi yeşil yapabilir. Çağrıdan önce listenin uzunluğunu kaydet ve tam o durumun oluşturduğu yeni olayları incele.`,explainSv:`En gammal Login succeeded eller felhändelse kan göra ett för svagt test grönt. Spara listans längd före anropet och granska de nya händelser som just det fallet skapade.`},{id:`v11:q7`,title:`V11 · 01 · Kolla vad du kan`,prompt:`Hangi alan seçimi, bir query token’ının hata loguna düşme riskini azaltır?`,promptSv:`Vilket fältval minskar risken att en query-token hamnar i felloggen?`,options:[{text:`request.originalUrl ve tüm request.query’yi loglamak`,sv:`Logga request.originalUrl och hela request.query`,correct:!1},{text:`Bunun yerine tüm header’ları loglamak`,sv:`Logga samtliga headers i stället`,correct:!1},{text:`request.path’i loglamak ve diğer alanları ihtiyaca göre açıkça seçmek`,sv:`Logga request.path och välj andra fält uttryckligen utifrån behov`,correct:!0},{text:`Tüm URL’yi loglamak ama değişken adını değiştirmek`,sv:`Logga hela URL:en men byt variabelnamn`,correct:!1}],explain:`Bu Express örneğinde path, sorgu metnini (querystring) dışarıda bırakır. Başka uygulamalarda yolun kendisi de hassas değer içerebilir; bu yüzden route içeriğini incele ve alan seçimini küçük tut.`,explainSv:`path utelämnar querysträngen i det här Express-exemplet. Även själva sökvägen kan i andra appar innehålla känsliga värden, så granska rutternas innehåll och håll fälturvalet litet.`},{id:`v11:q8`,title:`V11 · 01 · Kolla vad du kan`,prompt:`NODE_ENV production olmadığında Express’in varsayılan hata işleyicisi tipik olarak ne yapar?`,promptSv:`Vad gör Express standardfelhanterare typiskt när NODE_ENV inte är production?`,options:[{text:`Her şeye karar vermek için APP_ENV’i kullanır`,sv:`Den använder APP_ENV för att avgöra allt`,correct:!1},{text:`Yalnızca userId’yi saklar`,sv:`Den sparar bara userId`,correct:!1},{text:`Her modda aynı genel yanıtı garanti eder`,sv:`Den garanterar samma generiska svar i alla lägen`,correct:!1},{text:`Stack trace gösterebilir; ortamdan bağımsız olarak kendi güvenli hata yönetimin gerekir`,sv:`Den kan visa stack trace; egen säker felhantering behövs oberoende av miljö`,correct:!0}],explain:`SecureHub’ın APP_ENV’i uygulamanın kendi değişkeni. NODE_ENV ile aynı değil. İç ayrıntıların gizlenmesi için birinin her zaman doğru ortam değerini seçeceğine güvenme.`,explainSv:`SecureHubs APP_ENV är applikationens egen variabel. Den är inte samma som NODE_ENV. Förlita dig inte på att någon alltid väljer rätt miljövärde för att interna detaljer ska döljas.`},{id:`v11:q9`,title:`V11 · 01 · Kolla vad du kan`,prompt:`Loglardaki hassas içeriğin okunmasına karşı kimlerin korunmaya ihtiyacı olabilir?`,promptSv:`Vem kan behöva skydd mot att läsa känsligt innehåll i loggar?`,options:[{text:`Yalnızca web sayfasını açan kişi`,sv:`Bara personen som öppnar webbsidan`,correct:!1},{text:`İç loglar korumaya ihtiyaç duymaz`,sv:`Loggar behöver inget skydd om de är interna`,correct:!1},{text:`Geliştiriciler, operasyon, log servisleri ve yedekler kontrollü erişime ve düşünülmüş bir saklamaya ihtiyaç duyar`,sv:`Utvecklare, drift, loggtjänster och backuper behöver kontrollerad åtkomst och genomtänkt lagring`,correct:!0},{text:`Yalnızca veritabanı yöneticisi`,sv:`Bara databasadministratören`,correct:!1}],explain:`Loglar kopyalanır ve birçok yerde okunabilir. Bilgiyi asgariye indir, erişimi sınırla ve ne kadar süre gerektiğine karar ver. Tarayıcıda gösterilmemesi veriyi zararsız yapmaz.`,explainSv:`Loggar kopieras och kan läsas på flera platser. Minimera informationen, begränsa åtkomsten och bestäm hur länge den behövs. Att inte visa den i webbläsaren gör inte datan ofarlig.`},{id:`v11:q10`,title:`V11 · 01 · Kolla vad du kan`,prompt:`Support’un x') araması, önceki bir düzeltmeden sonra artık SQL hatası olmadan çalışıyor. Haftanın alıştırmasında ne yaparsın?`,promptSv:`Supportens sökning på x') fungerar nu utan SQL-fel efter en tidigare fix. Vad gör du i veckans övning?`,options:[{text:`SQL düzeltmesini korur ve hata yönetimi için yerel deterministik test hatasını kullanırsın`,sv:`Behåller SQL-fixen och använder det lokala deterministiska testfelet för felhanteringen`,correct:!0},{text:`Slayttaki aynı hata sayfasını almak için SQL injection’ı geri getirirsin`,sv:`Återinför SQL injection för att få samma felsida som på sliden`,correct:!1},{text:`Tüm arama testlerini silersin`,sv:`Tar bort alla söktester`,correct:!1},{text:`Bir hatayı tetikleyebilmek için kullanıcının parolasını loglarsın`,sv:`Loggar användarens lösenord för att kunna framkalla ett fel`,correct:!1}],explain:`Farklı sürümler zaten düzeltilmiş olabilir. Senin sürümünün ne yaptığını belgele ve korumaları koru. Amaçlanan yerel test hatasını denemek için başka bir eksikliği yeniden oluşturman gerekmez.`,explainSv:`Olika versioner kan redan vara åtgärdade. Dokumentera vad din version gör och behåll skydden. Du behöver inte återskapa en annan brist för att testa det avsiktliga lokala testfelet.`},{id:`v11:r1`,title:`V11 · 03 · Kodgranskning: Svar eller logg?`,prompt:`Bu hata yanıtında hangi eksiklik var?`,promptSv:`Vilken brist finns i detta felsvar?`,options:[{text:`Durum her zaman 200 olmalı`,sv:`Statusen borde alltid vara 200`,correct:!1},{text:`Aynı 500 durumu korunabilir ama iç ayrıntılar genel bir mesajla değiştirilmeli`,sv:`Samma status 500 kan behållas, men interna detaljer ska ersättas med ett generiskt meddelande`,correct:!0},{text:`Tüm hatalar 404 vermeli`,sv:`Alla fel måste ge 404`,correct:!1},{text:`Stack trace JSON içindeyken zararsız olur`,sv:`Stack trace blir ofarlig när den ligger i JSON`,correct:!1}],explain:`JSON, bilgiyi okunmaktan korumaz. Doğru hata durumunu koru ve kullanıcının ne göreceğini seç. İncelenmiş ayrıntılara korumalı sunucu logunda ihtiyaç duyulabilir.`,explainSv:`JSON skyddar inte informationen från att läsas. Behåll korrekt felstatus och välj vad användaren ska se. Granskade detaljer kan behövas i den skyddade serverloggen.`},{id:`v11:r2`,title:`V11 · 03 · Kodgranskning: Svar eller logg?`,prompt:`password’ün eksik olması, giriş loguyla ilgili tüm sorunları çözüyor mu?`,promptSv:`Löser ändringen att password saknas alla problem med login-loggen?`,options:[{text:`Evet, başka alan adları asla parola içeremez`,sv:`Ja, andra fältnamn kan aldrig innehålla lösenord`,correct:!1},{text:`Evet, log zaten sunucuda`,sv:`Ja, loggen ligger ju på servern`,correct:!1},{text:`Hayır, ham email yanlış yere yazılmış bir parola içerebilir ve her zaman gerekli değildir`,sv:`Nej, rå email kan innehålla ett felplacerat lösenord och behövs inte alltid`,correct:!0},{text:`Hayır, hata ayıklama için parola geri konmalı`,sv:`Nej, lösenordet ska läggas tillbaka för felsökning`,correct:!1}],explain:`Sadece alan adına değil içeriğe bak. email alanına gizli bir eğitim değeri yazarak test et ve logda yalnızca gerekli, sunucu tarafından belirlenmiş bilgileri kullan.`,explainSv:`Granska innehållet, inte bara fältnamnet. Testa ett hemligt träningsvärde i email-fältet och använd bara nödvändiga serverbestämda uppgifter i loggen.`},{id:`v11:r3`,title:`V11 · 03 · Kodgranskning: Svar eller logg?`,prompt:`Test neyi kaçırıyor?`,promptSv:`Vad missar testet?`,options:[{text:`Eski başarılı bir olay, yeni bozuk bir giriş akışını yeşil yapabilir; yalnızca yeni olayları incele`,sv:`En gammal lyckad händelse kan göra ett nytt trasigt login-flöde grönt; granska bara de nya händelserna`,correct:!0},{text:`Logları test etme imkânı yok`,sv:`Det finns ingen möjlighet att testa loggar`,correct:!1},{text:`Array metodu some bir giriş başlatır`,sv:`Array-metoden some startar en inloggning`,correct:!1},{text:`Tüm kullanıcıların parolalarını kontrol etmesi gerekir`,sv:`Det behöver kontrollera alla användares lösenord`,correct:!1}],explain:`Belirli çağrıdan önce listenin uzunluğunu kaydet ve yalnızca yeni aralığı incele. O sonuç için durumu ve alanları da kontrol et.`,explainSv:`Spara listans längd innan det specifika anropet och granska bara det nya intervallet. Kontrollera även status och fält för det utfallet.`},{id:`v11:r4`,title:`V11 · 03 · Kodgranskning: Svar eller logg?`,prompt:`Bu hata yönetiminin zayıf yanı nedir?`,promptSv:`Vad är svagt med denna felhantering?`,options:[{text:`Her zaman request.body’yi loglamalı`,sv:`Den måste alltid logga request.body`,correct:!1},{text:`SQL sorgusunu kullanıcıya göstermeli`,sv:`Den behöver visa SQL-frågan för användaren`,correct:!1},{text:`Tüm başarılı ve başarısız çağrılar için durum aynı olmalı`,sv:`Statusen borde vara samma för alla lyckade och misslyckade anrop`,correct:!1},{text:`Ayrıntıları gizliyor ama uygulamayı işleten kişiye hiçbir hata sinyali bırakmıyor`,sv:`Den döljer detaljer men lämnar ingen felsignal till den som driftar appen`,correct:!0}],explain:`Yalnızca ayrıntıların yokluğunu test eden bir test yeşil olabilir. Ayrı bir test, gizli alan olmadan işe yarar bir sunucu olayının hâlâ oluştuğunu göstermeli.`,explainSv:`Ett test av bara frånvaro av detaljer kan bli grönt. Ett separat test ska visa att en användbar serverhändelse fortfarande skapas utan hemliga fält.`},{id:`v11:r5`,title:`V11 · 03 · Kodgranskning: Svar eller logg?`,prompt:`Hangi alan seçimi özellikle incelenmeli?`,promptSv:`Vilket fältval behöver granskas särskilt?`,options:[{text:`method asla saklanamaz`,sv:`method kan aldrig sparas`,correct:!1},{text:`request.originalUrl, token ya da başka hassas değerler içeren sorgu metni taşıyabilir`,sv:`request.originalUrl kan innehålla querysträng med tokens eller andra känsliga värden`,correct:!0},{text:`status her zaman kaldırılmalı`,sv:`status behöver alltid tas bort`,correct:!1},{text:`Tüm URL’ler gösterilmeden önce şifrelenmeli`,sv:`Alla URL:er måste krypteras innan de visas`,correct:!1}],explain:`Amaçlanan bir yolu ve yalnızca gerekli alanları logla. Labdaki query testi path ile originalUrl arasındaki farkı gösterir. Uygulamanın route parametreleri hassas olabiliyorsa path de incelenmeli.`,explainSv:`Logga en avsedd sökväg och bara nödvändiga fält. Labbens query-test visar skillnaden mellan path och originalUrl. Även path behöver granskas om appens rutas parametrar kan vara känsliga.`},{id:`v11:r6`,title:`V11 · 03 · Kodgranskning: Svar eller logg?`,prompt:`Bu basitleştirilmiş giriş durumu için hangi değerlendirme doğru?`,promptSv:`Vilken bedömning stämmer för detta förenklade login-fall?`,options:[{text:`Güvensiz, çünkü email her zaman loglanmalı`,sv:`Osäkert eftersom email alltid måste loggas`,correct:!1},{text:`Tüm girişin güvenliğini kanıtlamaya yeter`,sv:`Det räcker för att bevisa hela inloggningens säkerhet`,correct:!1},{text:`Başarısız giriş için makul derecede küçük bir alan seçimi; sinyalin var olduğunu ve ham bilgilerin olmadığını test et`,sv:`Rimligt litet fälturval för misslyckad login; testa att signalen finns och råa uppgifter saknas`,correct:!0},{text:`Güvensiz, çünkü bilinmeyen hesaplara uydurma bir kimlik verilmeli`,sv:`Osäkert eftersom okända konton måste få ett påhittat id`,correct:!1}],explain:`Olay sonucu korur. Bilinen bir hesap kimliğiyle bağlanabilir; bilinmeyen hesapta kimlik serileştirme sırasında dışarıda bırakılır. Normal girişi de test et ve diğer dallarda sırları loglamaktan kaçın.`,explainSv:`Händelsen behåller utfallet. Ett känt konto kan kopplas till sitt id; för okänt konto utelämnas id vid serialisering. Testa även normal inloggning och undvik att logga hemligheter i andra grenar.`}],12:[{id:`v12:q1`,title:`V12 · 01 · Repetera det viktigaste`,prompt:`Kursun son haftasının amacı nedir?`,promptSv:`Vad är syftet med kursens sista vecka?`,options:[{text:`Tamamen yeni bir çerçeve öğrenmek`,sv:`Lära sig ett helt nytt ramverk`,correct:!1},{text:`Kursun bilgilerini kullanmak, kendi çalışmanı gözden geçirmek ve teslime hazırlanmak`,sv:`Använda kursens kunskaper, granska sitt arbete och förbereda leveransen`,correct:!0},{text:`Sınavın gerektirdiğinden daha fazla açık bulmak`,sv:`Hitta fler sårbarheter än examinationen kräver`,correct:!1},{text:`Testlerini uygulamadaki kontrol listesiyle değiştirmek`,sv:`Ersätta sina tester med checklistan i appen`,correct:!1}],explain:`Oturum 15 ve 16 yeni teknik alanlar getirmez. Bireysel sınav çalışmanı önceliklendir. Buradaki bireysel çalışma (självstudier), tekrar ve kendi kontrolün için isteğe bağlı destektir.`,explainSv:`Session 15 och 16 introducerar inga nya tekniska områden. Prioritera ditt individuella examinationsarbete. Självstudierna här är frivilligt stöd för repetition och egen kontroll.`},{id:`v12:q2`,title:`V12 · 01 · Repetera det viktigaste`,prompt:`Hangi ifade kök nedeni en net belirler?`,promptSv:`Vilken formulering identifierar en grundorsak tydligast?`,options:[{text:`Kod güvensiz hissettiriyor`,sv:`Koden känns osäker`,correct:!1},{text:`Bir yerde büyük bir hata var`,sv:`Det finns ett stort fel någonstans`,correct:!1},{text:`Profil route’u, kullanıcı yalnızca görünen adı değiştirebilecekken istemcinin role değerini kaydediyor`,sv:`Profilrouten sparar klientens role trots att användaren bara ska få ändra visningsnamnet`,correct:!0},{text:`Test kırmızı`,sv:`Testet är rött`,correct:!1}],explain:`Kodun yerini ve hangi varsayımın geçerli olmadığını göster. Bir açığın adı ya da bir test sonucu, hatanın neden ortaya çıktığını açıklamaya yetmez.`,explainSv:`Peka ut kodplatsen och vilket antagande som inte håller. Ett namn på en sårbarhet eller ett testutfall räcker inte som förklaring av varför felet uppstår.`},{id:`v12:q3`,title:`V12 · 01 · Repetera det viktigaste`,prompt:`Bir gösterimi (påvisning) tekrarlanabilir yapan nedir?`,promptSv:`Vad gör en påvisning reproducerbar?`,options:[{text:`Önkoşulu, somut çağrıyı veya girdiyi ve gözlenen etkiyi anlatması`,sv:`Den beskriver förutsättning, konkret anrop eller indata och observerad effekt`,correct:!0},{text:`Sadece başka birinin de aynı hatayı gördüğünü söylemesi`,sv:`Den säger bara att någon annan såg samma fel`,correct:!1},{text:`Koda gönderme yapmadan bir diyagram göstermesi`,sv:`Den visar ett diagram utan hänvisning till kod`,correct:!1},{text:`Gerçek üretim bilgilerini gerektirmesi`,sv:`Den kräver riktiga produktionsuppgifter`,correct:!1}],explain:`Başka biri yerel, zararsız denemeyi tekrar edebilmeli. Kimliği ya da rolü, ne gönderdiğini ve gerçekte ne olduğunu anlat.`,explainSv:`En annan person ska kunna upprepa det lokala, ofarliga försöket. Beskriv identitet eller roll, vad du skickade och vad som faktiskt hände.`},{id:`v12:q4`,title:`V12 · 01 · Repetera det viktigaste`,prompt:`Son incelemede neden hem pozitif hem negatif testler gerekir?`,promptSv:`Varför behövs både positiva och negativa tester i slutgranskningen?`,options:[{text:`Negatif testler her zaman pozitiflerden önce çalışmalı`,sv:`Negativa tester måste alltid köras före positiva`,correct:!1},{text:`Dosya sayısını artırır`,sv:`Det gör antalet filer större`,correct:!1},{text:`Pozitif bir test tüm saldırıları otomatik durdurur`,sv:`Ett positivt test stoppar automatiskt alla attacker`,correct:!1},{text:`Her şey kapalıyken yalnızca reddedilen çağrılar yeşil olabilir; pozitif testler amaçlanan işlevi korur`,sv:`Bara nekade anrop kan ge grönt när allt är avstängt; positiva tester bevarar den avsedda funktionen`,correct:!0}],explain:`İki tür birbirini tamamlar. Kuralı tarif etmek için gerektiğinde ilgili rolleri ve yakın varyantları da ekle.`,explainSv:`De två sorterna kompletterar varandra. Lägg dessutom till relevanta roller och närliggande varianter när de behövs för att beskriva regeln.`},{id:`v12:q5`,title:`V12 · 01 · Repetera det viktigaste`,prompt:`Oturum 15’e göre her alan hangi beş bölümle anlatılmalı?`,promptSv:`Vilka fem delar ska varje område beskrivas med enligt session 15?`,options:[{text:`Tanımla (Identifiera), Göster (Påvisa), Düzelt (Åtgärda), Doğrula (Verifiera), Sağlamlık / sınırlama (Robusthet / avgränsning)`,sv:`Identifiera, Påvisa, Åtgärda, Verifiera, Robusthet / avgränsning`,correct:!0},{text:`Kur, Başlat, Tıkla, Kaydet, Kapat`,sv:`Installera, Starta, Klicka, Spara, Stäng`,correct:!1},{text:`Planla, Tasarla, Yayınla, Sat, Ölç`,sv:`Planera, Designa, Lansera, Sälja, Mäta`,correct:!1},{text:`Kopyala, Gizle, Sil, Reddet, Unut`,sv:`Kopiera, Dölj, Radera, Neka, Glöm`,correct:!1}],explain:`Kodun varsayımını, yerel gösterimi, düzeltmeyi ve testleri birbirine bağla. Varsayımları ve sınırlamaları da anlat. Her zaman kendi sınav reponun tam şablonunu ve gereksinimlerini izle.`,explainSv:`Koppla ihop kodens antagande, lokal demonstration, åtgärd och tester. Beskriv också antaganden och begränsningar. Följ alltid den exakta mallen och kraven i ditt eget examinationsrepo.`},{id:`v12:q6`,title:`V12 · 01 · Repetera det viktigaste`,prompt:`Bir sağlamlık (robusthet) açıklamasını işe yarar yapan nedir?`,promptSv:`Vad gör en beskrivning av robusthet användbar?`,options:[{text:`Gelecekteki tüm saldırıların imkânsız olduğunu iddia etmesi`,sv:`Den påstår att alla framtida angrepp är omöjliga`,correct:!1},{text:`Kuralın neden geçerli olduğunu, hangi varyantların denendiğini ve hangi varsayım ya da sınırlamaların olduğunu açıklaması`,sv:`Den förklarar varför regeln håller, vilka varianter som prövats och vilka antaganden eller begränsningar som finns`,correct:!0},{text:`Sadece npm test’in yeşil olduğunu söylemesi`,sv:`Den säger bara att npm test är grönt`,correct:!1},{text:`Mümkün olduğunca çok güvenlik sözcüğü sıralaması`,sv:`Den räknar upp så många säkerhetsord som möjligt`,correct:!1}],explain:`Doğruladığın şeyi, varsaydığın şeyden ayır. Değişmiş bir kimlik biçimi ya da başka bir rol değeri ilgili sınır durumları olabilir ama hiçbir tek test akla gelebilecek her durumu kanıtlamaz.`,explainSv:`Skilj det du har verifierat från det du antar. Ett ändrat id-format eller ett annat rollvärde kan vara relevanta gränsfall, men inget enskilt test bevisar alla tänkbara situationer.`},{id:`v12:q7`,title:`V12 · 01 · Repetera det viktigaste`,prompt:`Oturum 15, VG hakkında neyi vurguluyor?`,promptSv:`Vad betonar session 15 om VG?`,options:[{text:`Beş alanın dışında yeni açıklar bulman gerektiğini`,sv:`Att du måste hitta nya sårbarheter utanför de fem områdena`,correct:!1},{text:`En çok kod satırının her zaman en iyi sonucu verdiğini`,sv:`Att flest rader kod alltid ger bäst resultat`,correct:!1},{text:`Düzeltmelerin kalitesini, ilgili katmanları, testleri ve anlatılan varsayım ve sınırlamaları`,sv:`Kvaliteten i åtgärder, relevanta lager, tester och beskrivna antaganden och begränsningar`,correct:!0},{text:`Dokümantasyonun çalışan bir düzeltmenin yerini tutabileceğini`,sv:`Att dokumentation kan ersätta en fungerande åtgärd`,correct:!1}],explain:`Slaytlar VG’yi, ekstra açık avı olarak değil, çalışmada derinleşmiş kalite olarak anlatıyor. Tam değerlendirme kriterleri EXAMINATION.md’de ve kurs planında.`,explainSv:`Slidesen beskriver VG som fördjupad kvalitet i arbetet, inte som jakt på extra sårbarheter. De fullständiga bedömningskriterierna finns i EXAMINATION.md och kursplanen.`},{id:`v12:q8`,title:`V12 · 01 · Repetera det viktigaste`,prompt:`Slaytlara göre teslimden önce neyi kontrol etmelisin?`,promptSv:`Vad behöver du kontrollera före inlämningen enligt slidesen?`,options:[{text:`Sadece uygulamanın bilgisayarında başladığını`,sv:`Bara att appen startar på din dator`,correct:!1},{text:`Sadece kodun yerel bir dalda (branch) olduğunu`,sv:`Bara att koden ligger på en lokal gren`,correct:!1},{text:`Bireysel çalışma uygulamasının yüzde 100 gösterdiğini`,sv:`Att självstudieappen visar 100 procent`,correct:!1},{text:`Amaçlanan kodun ve kendi testlerinin sınav reposunda main’e commit edildiğini ve son commit’in GitHub’da orada göründüğünü`,sv:`Att avsedd kod och egna tester är committade på main i examinationsrepot och att senaste committen syns där på GitHub`,correct:!0}],explain:`Temiz bir yerel çalışma klasörü, doğru commit’in GitHub’da olduğunu kanıtlamaz. Hem branch’i, hem yerel değişiklikleri, hem de gerçekten değerlendirilen uzak sürümü kontrol et.`,explainSv:`En ren lokal arbetskatalog bevisar inte att rätt commit finns på GitHub. Kontrollera både branch, lokala ändringar och den fjärrversion som faktiskt bedöms.`},{id:`v12:q9`,title:`V12 · 01 · Repetera det viktigaste`,prompt:`Oturumlara göre kendi sınav kodunla ilgili bir belirsizlik nasıl ele alınmalı?`,promptSv:`Hur ska en oklarhet om din egen examinationskod hanteras enligt sessionerna?`,options:[{text:`Soruyu özel olarak öğretmene gönder; gereksinimler hakkındaki genel sorular ortak sorulabilir`,sv:`Skicka frågan privat till läraren; generella frågor om kraven kan ställas gemensamt`,correct:!0},{text:`Tüm çözümü sınıf sohbetinde yayınla`,sv:`Publicera hela lösningen i klasschatten`,correct:!1},{text:`Üretim sırlarını buradaki notlara koy`,sv:`Lägg produktionshemligheter i anteckningarna här`,correct:!1},{text:`Başka birinin uygulamasının senin gerekçelendirmenin yerini almasına izin ver`,sv:`Låt någon annans implementation ersätta din motivering`,correct:!1}],explain:`Sınav bireyseldir. Çözümünü açık kanallarda paylaşma. Bu uygulama öğretmene soru göndermez ve teslim yapmaz.`,explainSv:`Examinationen är individuell. Dela inte din lösning i öppna kanaler. Den här appen skickar inga frågor till läraren och gör ingen inlämning.`},{id:`v12:q10`,title:`V12 · 01 · Repetera det viktigaste`,prompt:`Sonraki kurs olan Säkra utvecklingsprocesser’de odak neye kayıyor?`,promptSv:`Vad flyttas fokus till i nästa kurs, Säkra utvecklingsprocesser?`,options:[{text:`Hiç bahsedilmemiş yeni bir parola algoritmasına`,sv:`En ny lösenordsalgoritm som inte har nämnts`,correct:!1},{text:`Bir ekibin güvenli geliştirmeyi süreçler ve kontrollerle tekrarlayan bir alışkanlık haline nasıl getirdiğine`,sv:`Hur ett team gör säker utveckling till en återkommande vana med processer och kontroller`,correct:!0},{text:`Güvenlik testleri yazmayı bırakmaya`,sv:`Att sluta skriva säkerhetstester`,correct:!1},{text:`Yalnızca arayüzde düğmeleri gizlemeye`,sv:`Att enbart dölja knappar i gränssnittet`,correct:!1}],explain:`Oturum 16 kursları birbirine bağlar: Tehdidi anla, güvenli kod yaz, sonra güvenli olanı tekrarlayan hale getiren çalışma şekilleri kur. Yeni süreç konularının burada ek gereksinim olarak uygulanması gerekmez.`,explainSv:`Session 16 knyter ihop kurserna: Förstå hotet, skriv säker kod och bygg sedan arbetssätt som gör det säkra återkommande. De nya processämnena behöver inte implementeras som extra krav här.`},{id:`v12:r1`,title:`V12 · 03 · Granska påståendena`,prompt:`Bu tanımlamada (identifiering) ne eksik?`,promptSv:`Vad saknas i denna identifiering?`,options:[{text:`Daha fazla güvenlik sözcüğü`,sv:`Fler säkerhetsord`,correct:!1},{text:`Bir kod yeri ve davranışı güvensiz yapan varsayımın açıklaması`,sv:`En kodplats och en förklaring av vilket antagande som gör beteendet osäkert`,correct:!0},{text:`Ana sayfanın ekran görüntüsü`,sv:`En skärmbild av startsidan`,correct:!1},{text:`Aynı cümlenin tüm alanlara kopyalanması`,sv:`Att samma mening kopieras till alla områden`,correct:!1}],explain:`Tanımla (Identifiera), nedeni kodda açıklamak demek. Somut bir dosya ve güncel satır ya da işlev, ayrıca geçerli olmayan varsayımı kullan.`,explainSv:`Identifiera betyder att förklara orsaken i koden. Använd en konkret fil och aktuell rad eller funktion, samt det antagande som inte håller.`},{id:`v12:r2`,title:`V12 · 03 · Granska påståendena`,prompt:`Değişiklik, fatura eksikliğinin kök nedenini çözüyor mu?`,promptSv:`Löser ändringen fakturabristens grundorsak?`,options:[{text:`Evet, tüm gelecekteki kimlikleri durdurur`,sv:`Ja, den stoppar alla framtida id:n`,correct:!1},{text:`Evet, tüm girdi otomatik olarak güvenli olur`,sv:`Ja, all indata blir automatiskt säker`,correct:!1},{text:`Hayır, nesnenin sahibini ve izinli rolü kontrol etmek yerine belirli bir kimliği karşılaştırıyor`,sv:`Nej, den jämför ett särskilt id i stället för att kontrollera objektets ägare och tillåten roll`,correct:!0},{text:`Hayır, fatura listesi her zaman tüm kullanıcıların faturalarını göstermeli`,sv:`Nej, fakturalistan måste alltid visa alla användares fakturor`,correct:!1}],explain:`Ortak kurs lab durumu, nesneyi kimin okuyabileceğine dair bir kural gerektirir. 2001 için bir istisna hem diğer kimlikleri hem de 02001 gibi diğer gösterimleri kaçırır.`,explainSv:`Det gemensamma kurslabbsfallet kräver en regel för vem som får läsa objektet. Ett undantag för 2001 missar både andra id:n och andra representationer som 02001.`},{id:`v12:r3`,title:`V12 · 03 · Granska påståendena`,prompt:`Yalnızca bu testle hangi iddia desteklenemez?`,promptSv:`Vilket påstående kan inte styrkas med bara detta test?`,options:[{text:`Amaçlanan erişimin haklı kullanıcı için çalıştığı`,sv:`Att avsedd åtkomst fungerar för den rättmätiga användaren`,correct:!0},{text:`Çağrının tam o durumda reddedici bir durum aldığı`,sv:`Att anropet fick en nekande status i just det fallet`,correct:!1},{text:`Testin pozitif bir durumla karşılaştırılması gerektiği`,sv:`Att testet behöver jämföras med ett positivt fall`,correct:!1},{text:`Her şeyi reddeden bir uygulamanın da geçebileceği`,sv:`Att en implementation som nekar allt också kan passera`,correct:!1}],explain:`Negatif bir test pozitif işlevi korumaz. Gerçekte geçerli olan kurala göre haklı erişimi ve ilgili rolleri ekle.`,explainSv:`Ett negativt test skyddar inte den positiva funktionen. Lägg till rättmätig åtkomst och relevanta roller utifrån den regel som faktiskt gäller.`},{id:`v12:r4`,title:`V12 · 03 · Granska påståendena`,prompt:`Bu doğrulamada neyi değiştirmelisin?`,promptSv:`Vad bör du ändra i denna verifiering?`,options:[{text:`Testi kısaltmak için yalnızca durumu tut`,sv:`Behåll bara statusen för att göra testen kortare`,correct:!1},{text:`Sadece butonun kaybolduğunu kontrol et`,sv:`Kontrollera enbart att knappen försvinner`,correct:!1},{text:`Yanıtta "güvenli" sözcüğünü ara`,sv:`Sök efter ordet säkert i svaret`,correct:!1},{text:`Çağrının etkisi görünür olsun diye saklanan durumu ya da sonraki erişimi de kontrol et`,sv:`Kontrollera även lagrat tillstånd eller efterföljande åtkomst så att effekten av anropet blir synlig`,correct:!0}],explain:`Reddedici bir yanıt, izinsiz bir değişiklikten sonra gönderilebilir. Açık profil örneğinde test, kullanıcının admin ya da support yetkisi kazanmadığını da göstermeli.`,explainSv:`Ett nekande svar kan skickas efter en otillåten ändring. I det offentliga profilexemplet behöver testet också visa att användaren inte har fått admin- eller supporträttigheter.`},{id:`v12:r5`,title:`V12 · 03 · Granska påståendena`,prompt:`Hangi teslim kontrolü kalıyor?`,promptSv:`Vilken leveranskontroll återstår?`,options:[{text:`Hiçbiri, temiz yerel durum her şeyin GitHub’da olduğu anlamına gelir`,sv:`Ingen, ren lokal status betyder att allt finns på GitHub`,correct:!1},{text:`Amaçlanan commit’in ve dosyaların doğru GitHub reposunda main’de olduğunu kontrol et`,sv:`Kontrollera att den avsedda committen och filerna finns på main i rätt GitHub-repo`,correct:!0},{text:`Tüm testleri sil`,sv:`Ta bort samtliga tester`,correct:!1},{text:`Çalışma klasörünün adını değiştir`,sv:`Byt namn på arbetsmappen`,correct:!1}],explain:`Yerel durum, uzak repoya neyin gönderildiği hakkında güvenilir bir şey söylemez. Güncel branch’i ve commit’i oku, sonra GitHub’ı kontrol et. Yalnızca başka bir branch’te olan kod otomatik olarak main’de değildir.`,explainSv:`Lokal status säger inget säkert om vad som skickats till fjärrrepot. Läs aktuell branch och commit och kontrollera sedan GitHub. Koden som bara finns på en annan gren är inte automatiskt på main.`},{id:`v12:r6`,title:`V12 · 03 · Granska påståendena`,prompt:`Bu son not için hangi değerlendirme makul?`,promptSv:`Vilken bedömning är rimlig för denna slutanteckning?`,options:[{text:`Tüm gelecekteki değişikliklerin güvenli olduğunu kanıtlar`,sv:`Den bevisar att alla framtida ändringar är säkra`,correct:!1},{text:`Kodun ve testlerin yerini tutar`,sv:`Den ersätter kod och tester`,correct:!1},{text:`Kuralı doğrulamaya ve sınırlamaya bağlıyor ama gerçek uygulamayla uyuşması gerekir`,sv:`Den kopplar regel till verifiering och avgränsning, men måste stämma med den faktiska implementationen`,correct:!0},{text:`VG için her zaman yeni bir açıkla tamamlanması gerekir`,sv:`Den behöver alltid kompletteras med en ny sårbarhet för VG`,correct:!1}],explain:`Metin somut ve kanıtı gelecekteki işten ayırıyor. Gerçekten kodun ve testlerin yaptığı şey bu olup olmadığını kontrol et; dokümantasyon yerine geçen bir kanıt değildir.`,explainSv:`Texten är konkret och skiljer bevis från framtida arbete. Kontrollera att det verkligen är vad koden och testerna gör; dokumentation är inget ersättningsbevis.`}]};function q(e,t,n,r,i,a){return{kind:`q`,id:`boss-${e}:off-${t}`,title:`Sınav ${e}`,prompt:n,xp:30,options:[{id:`a`,text:r,correct:!0,explain:a},{id:`b`,text:i[0],correct:!1,explain:a},{id:`c`,text:i[1],correct:!1,explain:a}]}}var Ft={A:[q(`A`,1,`Yetkisiz bir export isteğinde yanıt ne olmalıdır?`,`403 ve { "error": "forbidden" }; hiçbir faturanın içeriği yok`,[`200 ve yalnızca yetkili faturalar (yasak olanlar atlanır)`,`404 ve { "error": "not_found" }`],`Resmi sözleşme: yetkisiz istek 403 ve { "error": "forbidden" } döner; hiçbir faturanın içeriği yoktur. 404, fatura yoksa kullanılır.`),q(`A`,2,`user ve support rolleri hangi faturaları dışa aktarabilir?`,`Yalnızca kendi faturalarını`,[`support tüm faturaları, user yalnızca kendi faturalarını`,`İkisi de tüm faturaları`],`Yetki matrisi: user ve support yalnızca kendi faturalarını; admin tüm faturaları aktarır.`),q(`A`,3,`İstekte, kullanıcının okuma yetkisi olmayan en az bir fatura varsa ne yapılmalıdır?`,`Fail securely: yetkisiz faturadan hiçbir bilgi verilmemelidir`,[`Yetkili olanlar 200 ile döner, yasak olan atlanır`,`Yalnızca listedeki ilk fatura kontrol edilir`],`Güvenlik kuralı: yetkisiz en az bir fatura varsa istek fail securely davranır; yetkisiz faturadan hiçbir bilgi verilmez.`),q(`A`,4,`Yetki kararı aşağıdakilerden hangisine bağlı olmamalıdır?`,`Arayüzdeki bağlantılar, istemcinin gönderdiği sahip kimlikleri, fatura sırası veya aynı istekteki diğer faturaların yetkili olması`,[`Sunucu tarafında, oturum açmış kullanıcıya karşı yapılan kontrol`,`Admin rolünün tüm faturalara erişmesi`],`Yetki; arayüzde hangi bağlantıların göründüğüne, istemcinin gönderdiği sahip kimliklerine, faturaların sırasına veya aynı istekteki diğer faturaların yetkili olmasına bağlı olmamalıdır. Her fatura sunucuda, oturum açmış kullanıcıya karşı kontrol edilir.`),q(`A`,5,`Başarılı bir export yanıtı nasıl olmalıdır?`,`200; faturalar id’ye göre artan sıralı ve tekrarsız`,[`200; faturalar istemcinin gönderdiği sırada`,`201 ve boş gövde`],`Sözleşme: başarılı yanıt 200 ve JSON’dur; liste id’ye göre artan sıralı ve tekrarsızdır. Biçim deterministiktir.`),q(`A`,6,`Geçersiz ID biçimi ile fatura bulunamaması nasıl ayrılır?`,`Geçersiz biçim: 400 invalid_request; fatura yoksa: 404 not_found`,[`İkisi de 403 forbidden`,`İkisi de 400 invalid_request`],`Sözleşme: geçersiz ID biçimi 400 ve { "error": "invalid_request" }; fatura yoksa 404 ve { "error": "not_found" }.`)],B:[q(`B`,1,`Arama isteğinde gönderilen parametreler neyi etkileyebilir?`,`Yalnızca aramanın değerlerini; SQL sorgusunun nasıl kurulduğunu asla`,[`Sütun adı ve sıralama yönü dahil SQL sorgusunun yapısını`,`Yalnızca yönetici için SQL yapısını`],`Güvenlik kuralı: istekte gönderilenler yalnızca aramanın değerlerini etkileyebilir, SQL sorgusunun nasıl kurulduğunu asla etkileyemez.`),q(`B`,2,`status, sort veya dir için izin verilmeyen bir değer gelirse ne olur?`,`400 ve { "error": "invalid_parameter" }; veritabanına bir şey gönderilmeden önce reddedilir`,[`Değer yok sayılır ve varsayılan kullanılır`,`403 ve { "error": "forbidden" }`],`Sözleşme: izin verilmeyen status, sort veya dir için 400 ve { "error": "invalid_parameter" }. Sorgunun yapısını etkileyen seçimlerde izin listesi dışındaki her şey, veritabanına bir şey gönderilmeden önce 400 ile reddedilir.`),q(`B`,3,`İzinli sort ve dir değerleri (ve varsayılanları) nelerdir?`,`sort: created_at, title, status (varsayılan created_at); dir: asc, desc (varsayılan desc)`,[`sort: id, owner_user_id, created_at (varsayılan id); dir yalnız desc`,`Herhangi bir sütun adı kabul edilir; varsayılan yoktur`],`Sözleşme bunu aynen listeler: sort = created_at, title, status (varsayılan created_at); dir = asc, desc (varsayılan desc).`),q(`B`,4,`Sıradan bir kullanıcı aramada neyi görür?`,`Hangi parametreler gönderilirse gönderilsin yalnızca kendi taleplerini`,[`Support ile aynı: tüm talepleri`,`Yalnızca açık (open) talepleri`],`Güvenlik kuralı: sıradan bir kullanıcı, hangi parametreler gönderilirse gönderilsin yalnızca kendi taleplerini görür. Support ve admin tüm talepleri görür.`),q(`B`,5,`Serbest arama metni (q) nasıl işlenmelidir?`,`Her zaman aranacak bir değer olarak; hiçbir zaman SQL sorgusunun bir parçası olarak değil`,[`Doğrudan SQL metnine eklenerek`,`Kesme işareti varsa istek reddedilerek`],`Arama metni her zaman aranacak bir değer olarak işlenir, hiçbir zaman SQL sorgusunun bir parçası olarak değil. İşlev de olağan serbest metin aramasının kesme işareti ve diğer yaygın özel karakterlerle çalışmasını ister.`)],C:[q(`C`,1,`Parolası değiştirilen hesabın kimliği nereden türetilir?`,`Sunucudan (oturum). İstemciden gelmez.`,[`İstek gövdesindeki user_id alanından`,`URL’deki hesap numarasından`],`Yalnızca oturum açmış kullanıcının kendi hesabı değiştirilebilir. Kimlik istemciden değil, sunucudan türetilir.`),q(`C`,2,`Mevcut parola yanlışsa ne olur?`,`400 ve { "error": "invalid_current_password" }; hiçbir şey değişmez`,[`200; parola yine de yeni değerle değişir`,`403 ve { "error": "forbidden" }`],`Sözleşme: yanlış mevcut parola 400 ve { "error": "invalid_current_password" } döner; hiçbir şey değişmez. Değişiklik yapılmadan önce mevcut parola doğrulanır.`),q(`C`,3,`Yeni parola 12 karakterden kısaysa ne olur?`,`400 ve { "error": "invalid_new_password" }; hiçbir şey değişmez`,[`Parola kabul edilir, yalnızca bir uyarı loglanır`,`400 ve { "error": "invalid_current_password" }`],`Sözleşme: yeni parola 12 karakterden kısaysa 400 ve { "error": "invalid_new_password" } döner; hiçbir şey değişmez.`),q(`C`,4,`Açık metin parolalar nerede durabilir?`,`Saklanmaz, yanıtta döndürülmez ve loga yazılmaz`,[`Yanıtta doğrulama için bir kez dönebilir`,`Sunucu logunda hata ayıklama için tutulabilir`],`Güvenlik kuralı: açık metin parolalar saklanmaz, yanıtta döndürülmez ve loga yazılmaz. Yeni parola, uygulamanın yerleşik güvenli parola hash’i ile saklanır.`),q(`C`,5,`Başarılı bir değişiklikten sonra giriş nasıl çalışır?`,`Yeni parola girişte çalışır, eski çalışmaz`,[`Eski ve yeni parola bir süre birlikte çalışır`,`Tüm oturumlar hemen düşmelidir`],`Başarılı bir değişiklikten sonra yeni parola girişte çalışır, eski çalışmaz. Geçerli oturum aynı kullanıcıyı temsil etmeye devam eder. Diğer etkin oturumları geçersiz kılmak gereksinimlere dahil değildir.`),q(`C`,6,`Diğer etkin oturumları geçersiz kılmak sınav gereksiniminde midir?`,`Hayır, gereksinimlere dahil değildir`,[`Evet, zorunludur`,`Yalnızca admin hesapları için zorunludur`],`Resmi işlev maddesi: “Diğer etkin oturumları geçersiz kılmak gereksinimlere dahil değildir.”`)],D:[q(`D`,1,`Diagnostik varsayılan olarak nasıldır ve nasıl açılır?`,`Varsayılan kapalıdır; yalnızca DIAGNOSTICS_ENABLED=true (tam olarak true dizgesi) ile açılır`,[`Production dışında her zaman açıktır`,`Herhangi bir dolu değer (1, yes, TRUE) yeterlidir`],`Diagnostik varsayılan olarak kapalıdır ve yalnızca açık yapılandırma anahtarıyla açılır. Etkinleştirme: DIAGNOSTICS_ENABLED=true — tam olarak true dizgesi; AppConfig’te alan adı diagnosticsEnabled.`),q(`D`,2,`İşlev etkin değilse ve yetkisiz bir rol denerse yanıtlar nedir?`,`Etkin değilse 404; yetkisiz rol 403`,[`İkisi de 403`,`İkisi de 404`],`Sözleşme: işlev etkin değilse 404; yetkisiz rol 403. Açıkken yalnızca admin kullanabilir.`),q(`D`,3,`Yanıtta hangi alanlara izin vardır?`,`environment, database (ok veya error) ve version (package.json’dan)`,[`Tüm AppConfig, session secret ve veritabanı dosya yolu`,`Yığın izi ve ham iç hata iletisi`],`İzinli alanlar: environment, database (ok veya error), version (package.json’dan). Session secret, entegrasyon anahtarları, veritabanı dosya yolu, başka sırlar, yığın izleri veya ham iç hata iletileri açığa çıkmaz.`),q(`D`,4,`Bir iç hata olursa istemci ve sunucu ne görür?`,`İstemci 500 ve { "error": "internal_error" }; sunucuda diagnostics_failed log olayı`,[`İstemci 500 ve yığın izi / ham hata iletisi alır`,`İstemci 200 ve boş bir diagnostik gövdesi alır`],`İç hata: 500 ve { "error": "internal_error" }, sunucu tarafında diagnostics_failed log olayı. Beklenmeyen hatada istemci genel bir hata alır; hata ayıklama için yeterli bilgi sunucu tarafında loglanır. Sunucu logu tüm yapılandırmayı veya başka sırları içermez.`),q(`D`,5,`Açıkken diagnostik işlevini kim kullanabilir?`,`Yalnızca admin`,[`admin ve support`,`Giriş yapmış her rol`],`Açıkken yalnızca admin kullanabilir. Yetkisiz rol 403 alır.`)],E:[q(`E`,1,`Yorum önizlemesi resmi olarak ne yapmalıdır?`,`Kullanıcının yazdığı metni aynen gösterir ama hiçbir şey kaydetmez`,[`Metni kaydeder ve ardından önizleme sayfasını açar`,`Metni HTML olarak yorumlayıp biçimlendirir`],`Senaryo ve işlev: önizleme, kullanıcının yazdığı metni aynen gösterir ama hiçbir şey kaydetmez. Hiçbir yorum kaydedilmez.`),q(`E`,2,`Kullanıcının yoruma yazdığı metin nasıl gösterilmelidir?`,`Düz metin olarak; hiçbir zaman HTML veya kod olarak yorumlanmamalıdır`,[`Güvenli bulunan etiketler HTML olarak işlenerek`,`Yalnızca <script> etiketleri silindikten sonra olduğu gibi basılarak`],`Kullanıcının yoruma yazdığı her şey düz metin olarak gösterilmeli, hiçbir zaman HTML veya kod olarak yorumlanmamalıdır. Metin, sayfanın HTML yapısını değiştirememeli veya betik olarak çalışamamalıdır.`),q(`E`,3,`Yalnızca bazı etiketleri, karakterleri veya bilinen yükleri engellemek yeterli midir?`,`Hayır — çıktı bağlamı için özelliği garanti etmiyorsa yetmez`,[`Evet, bilinen yükler engelleniyorsa yeterlidir`,`Evet, <script> silmek yeterlidir`],`Resmi güvenlik maddesi: yalnızca bazı etiketleri, karakterleri veya bilinen yükleri engelleyen bir önlem, çıktı bağlamı için özelliği garanti etmiyorsa yetmez. Metin HTML’e yazılırken bulunduğu bağlama uygun şekilde kodlanmalıdır (output encoding).`),q(`E`,4,`Önizleme yanıtı metni hangi üç yerde gösterir?`,`comment-preview öğe içeriği, kabın data-preview özniteliği ve gizli input[name=body] değerinde`,[`Yalnızca sayfa başlığında ve bir JSON gövdesinde`,`Yalnızca comment-preview öğe içeriğinde`],`Sözleşme: yanıt, metni üç yerde gösteren bir HTML sayfasıdır (comment-preview.ejs): <div class="comment-preview"> öğe içeriğinde, çevresindeki kabın data-preview özniteliğinde ve gizli <input name="body"> alanının value değerinde.`),q(`E`,5,`<, >, ', " ve & karakterleri kullanıcıya nasıl görünmelidir?`,`Metin olarak görünür`,[`HTML işaretlemesi olarak yorumlanır`,`İstekte 400 ile reddedilir`],`İşlev: bu karakterler kullanıcıya metin olarak görünür. Sıradan metin doğru gösterilir.`),q(`E`,6,`Talebe erişim yoksa ve talep yoksa hangi kodlar döner?`,`Erişim yoksa 403; talep yoksa 404`,[`İkisi de 404`,`İkisi de 403`],`Sözleşme: talebe erişim yoksa 403; talep yoksa 404. İşlev olağan giriş ve talep yetkisini izler.`)]},It=e=>`cyber-v${e+4}`,Lt=e=>{let t=/^cyber-v(\d+)$/.exec(e);if(!t)return;let n=Number(t[1]);if(!(n<5||n>12))return`lab-${n-4}`},Rt={"ai-1":`ai-m1`,"ai-2":`ai-m3`,"ai-3":`ai-m8`},zt=8;function Bt(e,t=140){let n=e.split(/\n+/).map(e=>e.replace(/\s+/g,` `).trim()).filter(Boolean),r=[],i=e=>{let n=e.split(` `),i=``;for(let e of n){let n=i?`${i} ${e}`:e;i&&n.length>t?(r.push(i),i=e):i=n}i&&r.push(i)};for(let e of n){let n=e.split(/(?<=[.!?:])\s+/),r=``;for(let e of n)r&&(r+` `+e).length>t?(i(r),r=e):r=r?`${r} ${e}`:e;r&&i(r)}return r}function Vt(e,t){let n=Bt(e),r=t?Bt(t):[];return n.map((e,i)=>({text:e,sv:r[i]??(i===0&&r.length!==n.length?t:void 0)}))}function Ht(e,t,n){let r=(t.tr??t.sv??``).trim();if(!r)return[];let i=t.baslik??`İçerik`;return Vt(r,t.sv).map((r,a)=>{let o=t.url&&a===0?`\n${t.url}`:``;return{kind:`card`,id:`${e}:${a}`,title:i,text:(r.text+o).trim(),sv:r.sv,eksik:n}})}function Ut(e){let t=[];return(e.icerik??[]).forEach((n,r)=>t.push(...Ht(`${e.id}:ic${r}`,n,!1))),t.length===0&&Bt(e.ozet||e.eksikNot||`Bu haftanın metni henüz yok.`).forEach((n,r)=>t.push({kind:`card`,id:`${e.id}:oz${r}`,title:e.baslik,text:n,eksik:e.eksik})),t.filter(e=>e.text.trim().length>0)}function Wt(e,t){let n=[];return t.forEach((t,r)=>{let i=`${e}:${r}`;if(t.type===`story`)Bt(t.body).forEach((e,r)=>n.push({kind:`card`,id:`${i}:c${r}`,title:t.title,text:e}));else{let e=t.type===`quiz`?t.question:t.prompt;n.push({kind:`q`,id:i,title:t.title,prompt:e,snippet:t.type===`code`?t.snippet:void 0,options:t.options,xp:t.xp})}}),n}function Gt(e){return(Pt[e]??[]).map(e=>({kind:`q`,id:`selfq-${e.id}`,title:e.title,prompt:e.prompt,sv:e.promptSv,snippet:e.snippet,options:e.options.map((t,n)=>({id:`selfq-${e.id}:o${n}`,text:t.text,sv:t.sv,correct:t.correct,explain:e.explain,explainSv:e.explainSv})),xp:10}))}function Kt(e,t=zt){let n=[];for(let r=0;r<e.length;r+=t)n.push(e.slice(r,r+t));return n}function qt(e,t,n,r,i=[],a=[],o){let s=e.labId??Lt(e.id),c=s?B.find(e=>e.id===s):void 0,l=Ut(e),u=[...c?Wt(c.id,c.steps):[],...i],d=Kt(l),f=l.length+u.length<=zt&&d.length<=1,p=f?[]:d,m=f?[...d[0]??[],...u]:u,h=p.length+(m.length?1:+(p.length===0)),g=e.sira>=1?r===`ai`?`M${e.sira}`:`V${e.sira}`:e.modul??``,_=c?` · Lab ${c.number}`:``,v=e.baslik.replace(/^Disco V\d+ — /,``).replace(/^Modül \d+ — /,``),y=e.id,b=`${g}${_} — ${v}`,x=[...s?[s]:[],...a],S=o??e.donem??e.ozet,C=!!e.eksik,w=[],T=i=>{w.push({id:i.id,worldId:r,title:i.title,subtitle:i.subtitle??S,emoji:i.emoji??(t===`lab`?`🛡️`:t===`modul`?`🤖`:`📖`),boss:!1,kind:t,section:n,dersId:e.id,group:y,groupTitle:b,eksik:C,eksikNot:e.eksikNot,needs:[],items:i.items,aliases:i.aliases,badge:i.badge??c?.badge,partIndex:i.partIndex,partCount:i.partCount})};if(p.forEach((t,n)=>{let r=n+1,i=t[0]?.title?t[0].title.split(`/`)[0].trim():`Okuma`;T({id:n===0?e.id:`${e.id}__p${r}`,title:h>1?`${g} · ${r}/${h} — ${i}`:`${g} — ${v}`,partIndex:r,partCount:h,items:t})}),m.length||w.length===0){let n=w.length+1,r=w.length===0;T({id:r?e.id:`${e.id}__lab`,title:r?`${g}${_} — ${v}`:`${g} · ${n}/${h} — Alıştırma`,aliases:x.length?x:void 0,badge:c?.badge,partIndex:r?1:n,partCount:r?1:h,items:m.length?m:[{kind:`card`,id:`${e.id}:empty`,title:v,text:e.ozet,eksik:!0}],emoji:u.length?t===`modul`?`🤖`:`🛡️`:void 0})}else x.length&&w[0]&&(w[0].aliases=x);let E=ft(e);return w.forEach((e,t)=>{e.needs=t===0?[]:[w[t-1].id],e.partIndex=t+1,e.partCount=w.length}),E.length&&w[0]&&(w[0].videos=E),w}function Jt(){let e=e=>W.find(t=>t.id===`cyber-v${e}`),t=[1,2,3,4].flatMap(t=>qt(e(t),`okuma`,`cyber-d1`,`cyber`));Yt(t);let n={id:`cyber-d1`,title:`Delkurs 1 — V1–V4`,lead:`Güvenlik kültürü. Sınav bu grubun labı değil; okuma düğümleri.`,nodes:t},r=[5,6,7,8,9,10,11,12].flatMap(t=>qt(e(t),`lab`,`cyber-d2`,`cyber`,Gt(t))),i=Xt(r);i.forEach((e,t)=>{if(t===0)return;let n=i[t-1][i[t-1].length-1];e[0].needs=[n.id]});let a={id:`cyber-d2`,title:`Delkurs 2 — V5–V12 = Lab 1–8`,lead:`Säker kodning. Uzun metinler 2–5 dk’lık turlara bölündü. Delkurs 1 bitmeden açılır.`,nodes:r},o=e=>{let t=r.filter(t=>t.dersId===e||t.group===e);return t[t.length-1]?.id??e},s={id:`cyber-boss`,title:`Sınav boss’ları A–E`,lead:`Her boss, ilgili lab haftaları bitince açılır. Sorular resmi sınav metninden.`,nodes:V.map(e=>({id:`boss-${e.id}`,worldId:`cyber`,title:`Boss ${e.id}: ${e.title}`,subtitle:e.route,emoji:`👹`,boss:!0,kind:`boss`,section:`cyber-boss`,needs:e.labs.map(e=>o(It(e))),items:Ft[e.id]??[]}))},c=[13,14,15,16].flatMap(t=>qt(e(t),`okuma`,`cyber-d3`,`cyber`,[],[],`Yayın ${y.slice(8)} Ara · ${e(t).donem??``}`));Yt(c);let l={id:`cyber-d3`,title:`Delkurs 3 — V13–V16`,lead:`Säkra utvecklingsprocesser. Resmi yayın 10 Aralık. Metin gelince kartlar dolar.`,nodes:c},u=e=>{let t=Object.entries(Rt).filter(([,t])=>t===e).map(([e])=>e);return{items:t.flatMap(e=>{let t=ge.find(t=>t.id===e);return t?Wt(t.id,t.steps):[]}),aliases:t}},d=Re.flatMap(e=>{let t=u(e.id);return qt(e,`modul`,`ai`,`ai`,t.items,t.aliases)});return Yt(d),[{id:`cyber`,title:`Cyber Dünyası (16 hafta)`,emoji:`🛡️`,sections:[n,a,s,l]},{id:`ai`,title:`AI Native Dünyası`,emoji:`🤖`,sections:[{id:`ai`,title:`12 modül`,lead:`Disco AI Native müfredatı. Eski 3 quiz (prompt, spec, takım+VG) ilgili modüllere eklendi.`,nodes:d}]}]}function Yt(e){let t=Xt(e);t.forEach((e,n)=>{n!==0&&(e[0].needs=[t[n-1][t[n-1].length-1].id])})}function Xt(e){let t=[];for(let n of e){let e=t[t.length-1];e&&e[0].group===n.group?e.push(n):t.push([n])}return t}var Zt=Jt(),J=Zt.flatMap(e=>e.sections.flatMap(e=>e.nodes)),Qt=Object.fromEntries(J.flatMap(e=>e.items).map(e=>[e.id,e]));function Y(e,t){return t.includes(e.id)?!0:(e.aliases??[]).some(e=>t.includes(e))}function X(e,t){return e.needs.length===0||e.needs.every(e=>{let n=J.find(t=>t.id===e);return n?Y(n,t):t.includes(e)})}var $t=[`cyber-d2`,`cyber-boss`,`cyber-d1`,`cyber-d3`,`ai`];function en(e){for(let t of $t){let n=J.find(n=>n.section===t&&!Y(n,e)&&X(n,e));if(n)return n}return J.find(t=>!Y(t,e)&&X(t,e))}function tn(e){return e.items.filter(e=>e.kind!==`card`).length}function nn(e){return J.find(t=>t.dersId===e||t.id===e)}var rn=`sinav-oyun-game-v1`,an=`sinav-oyun-progress-v1`,on=`sinav-oyun-focus-v1`,sn=[0,1,3,7,14],Z=(e=new Date)=>e.toLocaleDateString(`sv-SE`),cn=e=>Z(new Date(Date.now()+e*864e5)),ln=()=>({v:1,xp:0,streakDays:0,bestStreakDays:0,lastPlay:``,doneNodes:[],stars:{},review:{},daily:{date:Z(),rounds:0,claimed:!1},settings:{sound:!0,haptics:!0,calm:!1},focusSessions:0,focusMinutes:0,totalRounds:0,migrated:!1});function un(){let e=ln();try{let t=localStorage.getItem(rn);t&&(e={...e,...JSON.parse(t)})}catch{}if(!e.migrated){try{let t=JSON.parse(localStorage.getItem(an)??`null`);t&&(e.xp=Math.max(e.xp,t.xp??0),e.doneNodes=[...new Set([...e.doneNodes,...t.completedLabs??[],...t.completedAi??[]])])}catch{}e.migrated=!0}return e.daily.date!==Z()&&(e.daily={date:Z(),rounds:0,claimed:!1}),e}var dn=e=>Math.floor(Math.sqrt(e/60))+1,fn=e=>(e-1)*(e-1)*60;function pn(e){let t=dn(e),n=fn(t),r=fn(t+1);return{level:t,pct:Math.round((e-n)/(r-n)*100),toNext:r-e}}var mn=(0,f.createContext)(null);function hn({children:e}){let[t,n]=(0,f.useState)(un),r=(0,f.useRef)(t),[i,a]=(0,f.useState)(()=>{try{let e=JSON.parse(localStorage.getItem(on)??`null`);if(e)return e}catch{}return{mode:`idle`,endsAt:null,workMin:15,breakMin:3}});(0,f.useEffect)(()=>{r.current=t,localStorage.setItem(rn,JSON.stringify(t)),Mt(t.settings.sound,t.settings.haptics),document.documentElement.dataset.calm=t.settings.calm?`1`:`0`},[t]),(0,f.useEffect)(()=>{localStorage.setItem(on,JSON.stringify(i))},[i]),(0,f.useEffect)(()=>{if(i.mode===`idle`||!i.endsAt)return;let e=window.setInterval(()=>{Date.now()<(i.endsAt??0)||(K.bell(),i.mode===`work`?(n(e=>({...e,focusSessions:e.focusSessions+1,focusMinutes:e.focusMinutes+i.workMin})),a({...i,mode:`break`,endsAt:Date.now()+i.breakMin*6e4})):a({...i,mode:`idle`,endsAt:null}))},500);return()=>window.clearInterval(e)},[i]);let o=(0,f.useCallback)(e=>{let t=r.current,i=Z(),a={...t,review:{...t.review},stars:{...t.stars}},o=dn(t.xp),s=e.xp;t.lastPlay!==i&&(a.streakDays=t.lastPlay===cn(-1)?t.streakDays+1:1,a.bestStreakDays=Math.max(t.bestStreakDays,a.streakDays),a.lastPlay=i),e.missedIds.forEach(e=>a.review[e]={box:0,due:i}),e.correctIds.forEach(e=>{let t=a.review[e];!t||t.due>i||(t.box+1>=sn.length?delete a.review[e]:a.review[e]={box:t.box+1,due:cn(sn[t.box+1])})});let c=e.won?e.heartsLeft>=3?3:e.heartsLeft===2?2:1:0;e.nodeId&&e.won&&(a.doneNodes=t.doneNodes.includes(e.nodeId)?t.doneNodes:[...t.doneNodes,e.nodeId],a.stars[e.nodeId]=Math.max(t.stars[e.nodeId]??0,c)),a.daily=t.daily.date===i?{...t.daily}:{date:i,rounds:0,claimed:!1},a.daily.rounds+=1;let l=!1;return a.daily.rounds>=3&&!a.daily.claimed&&(a.daily.claimed=!0,s+=50,l=!0),a.xp=t.xp+s,a.totalRounds=t.totalRounds+1,r.current=a,n(a),{levelUp:dn(a.xp)>o,dailyBonus:l,level:dn(a.xp),stars:c}},[]),s=(0,f.useMemo)(()=>{let e=Z();return{state:t,dueReviewIds:Object.entries(t.review).filter(([t,n])=>n.due<=e&&Qt[t]).map(([e])=>e),finishRound:o,toggle:e=>n(t=>({...t,settings:{...t.settings,[e]:!t.settings[e]}})),resetAll:()=>n({...ln(),migrated:!0}),focus:i,startFocus:(e,t)=>a({mode:`work`,endsAt:Date.now()+e*6e4,workMin:e,breakMin:t}),stopFocus:()=>a(e=>({...e,mode:`idle`,endsAt:null})),startBreakNow:()=>a(e=>({...e,mode:`break`,endsAt:Date.now()+e.breakMin*6e4}))}},[t,i,o]);return(0,R.jsx)(mn.Provider,{value:s,children:e})}function Q(){let e=(0,f.useContext)(mn);if(!e)throw Error(`GameProvider yok`);return e}var gn=e=>[...e].sort(()=>Math.random()-.5),_n=3,vn=e=>Math.min(5,1+Math.floor(e/3));function yn({nodeId:e,title:t,boss:n,items:r,badge:i,eksik:a,eksikNot:o,videos:s,onExit:c,onNext:l,onRetry:u}){let{finishRound:d,state:p}=Q(),[m,h]=(0,f.useState)(r),[g,_]=(0,f.useState)(0),[v,y]=(0,f.useState)(_n),[b,x]=(0,f.useState)(0),[S,C]=(0,f.useState)(1),[w,T]=(0,f.useState)(0),[E,D]=(0,f.useState)(null),[O,ee]=(0,f.useState)([]),[k,A]=(0,f.useState)(!1),[j,te]=(0,f.useState)(!1),[ne,re]=(0,f.useState)([]),[ie,ae]=(0,f.useState)(!1),[M,oe]=(0,f.useState)(null),[N,se]=(0,f.useState)(0),[ce,le]=(0,f.useState)(!1),[P,F]=(0,f.useState)(null),ue=(0,f.useRef)(new Set),I=(0,f.useRef)(new Set),de=(0,f.useRef)(new Set),fe=(0,f.useRef)(!1),pe=(0,f.useRef)(void 0),[L,me]=(0,f.useState)(!0),he=(0,f.useMemo)(()=>r.filter(e=>e.kind!==`card`).length,[r]),z=m[g],B=z&&z.kind===`q`?z:null,V=(0,f.useMemo)(()=>B?gn(B.options):[],[B]);(0,f.useEffect)(()=>()=>window.clearTimeout(pe.current),[]);let ge=(t,n,r,i)=>{if(fe.current)return;fe.current=!0;let a={nodeId:e,xp:r,correct:I.current.size,total:he,heartsLeft:n,won:t,bestCombo:i,correctIds:[...I.current],missedIds:[...ue.current]};me(t),t?K.win():K.lose(),F(d(a))},H=(e=v,t=w,n=S)=>{D(null),ee([]),A(!1),te(!1),ae(!1),le(!1),g+1>=m.length?ge(!0,e,t,n):_(g+1)},_e=e=>{let t=!ue.current.has(e.id),n=b+1,r=vn(n),i=(t?e.xp:Math.ceil(e.xp/2))*r;return x(n),C(e=>Math.max(e,r)),T(e=>e+i),oe({n:i,k:Date.now()}),I.current.add(e.id),K.correct(r),{gain:i,m:r}},ve=(e,t=!1)=>{K.wrong(),se(Date.now()),x(0),ue.current.add(e),I.current.delete(e);let n=Math.max(0,v-1);if(y(n),t&&!de.current.has(e)){de.current.add(e);let t=r.find(t=>t.id===e);t&&h(e=>[...e,t])}return n},ye=e=>{!B||k||O.includes(e.id)||(D(e.id),e.correct?(_e(B),A(!0)):(ve(B.id),ee(t=>[...t,e.id])))},be=()=>{if(!B||k)return;let e=Math.ceil(B.xp/2);T(t=>t+e),oe({n:e,k:Date.now()}),ue.current.add(B.id),I.current.delete(B.id),te(!0),A(!0),K.tap()},xe=e=>{if(z&&z.kind===`flash`){if(e){let{gain:e,m:t}=_e({id:z.id,xp:15});H(v,w+e,Math.max(S,t))}else{let e=ve(z.id,!0);H(e)}}};if(P)return(0,R.jsxs)(`div`,{className:`g-screen g-end`,children:[L&&!p.settings.calm&&(0,R.jsx)(bn,{}),(0,R.jsx)(`div`,{className:`g-end-emoji`,children:L?n?`🏆`:`🎉`:`💔`}),(0,R.jsx)(`h2`,{children:L?n?`Boss yenildi!`:`Tur bitti!`:`Canların bitti`}),L&&(0,R.jsx)(`div`,{className:`g-stars`,"aria-label":`${P.stars} yıldız`,children:[1,2,3].map(e=>(0,R.jsx)(`span`,{className:e<=P.stars?`on`:``,style:{animationDelay:`${e*.2}s`},children:`★`},e))}),(0,R.jsxs)(`div`,{className:`g-end-xp`,children:[`+`,w+(P.dailyBonus?50:0),` XP`]}),(0,R.jsx)(`p`,{className:`g-small`,children:L?`En iyi kombo x${S}`:`Sorun değil, kaçırdıkların Tekrar listesine eklendi.`}),P.levelUp&&(0,R.jsxs)(`div`,{className:`g-banner`,children:[`⬆️ Seviye `,P.level,`!`]}),P.dailyBonus&&(0,R.jsx)(`div`,{className:`g-banner`,children:`🎯 Günlük görev tamam! +50 XP`}),L&&i&&(0,R.jsxs)(`div`,{className:`g-banner`,children:[`🏅 Rozet: `,i]}),(0,R.jsxs)(`div`,{className:`g-actions`,children:[(0,R.jsx)(`button`,{className:`g-btn g-big`,onClick:L?l:u,children:L?`▶ Sonraki tur`:`🔁 Tekrar dene`}),(0,R.jsx)(`button`,{className:`g-btn g-ghost g-big`,onClick:c,children:`🗺️ Haritaya dön`})]})]});if(!z)return null;let Se=Math.round(g/m.length*100),Ce=vn(b),we=B?Ye[B.id]:void 0,U=!!(B&&we&&!ne.includes(B.id)),Te=!k&&E&&O.includes(E)?B?.options.find(e=>e.id===E):void 0;return(0,R.jsxs)(`div`,{className:`g-screen ${n?`g-boss`:``}`,"data-shake":N?`1`:`0`,children:[(0,R.jsxs)(`div`,{className:`g-roundbar`,children:[(0,R.jsx)(`button`,{className:`g-x`,onClick:c,"aria-label":`Çık`,children:`✕`}),(0,R.jsx)(`div`,{className:`g-prog ${n?`boss`:``}`,children:(0,R.jsx)(`i`,{style:{width:`${Se}%`}})}),(0,R.jsx)(`div`,{className:`g-hearts`,"aria-label":`${v} can`,children:Array.from({length:_n},(e,t)=>(0,R.jsx)(`span`,{className:t<v?``:`lost`,children:`❤️`},t))})]}),(0,R.jsxs)(`div`,{className:`g-subbar`,children:[(0,R.jsx)(`span`,{children:n?`👹 ${t}`:t}),(0,R.jsxs)(`span`,{className:`g-combo c${Ce}`,children:[`🔥 x`,Ce]}),(0,R.jsxs)(`span`,{className:`g-xpnow`,children:[`⭐ `,w]})]}),M&&(0,R.jsxs)(`div`,{className:`g-pop`,children:[`+`,M.n]},M.k),s&&s.length>0?(0,R.jsx)(ht,{videos:s}):null,a&&(0,R.jsxs)(`div`,{className:`g-eksik`,children:[`⚠️ Disco metni eksik`,o?`: ${o}`:`. Kaynakta olanı oynuyorsun.`]}),z.kind===`card`&&(0,R.jsxs)(`div`,{className:`g-card g-in`,children:[(0,R.jsx)(`div`,{className:`g-card-tag`,children:z.title}),(0,R.jsx)(`p`,{className:`g-card-text`,children:ce&&z.sv?z.sv:z.text}),z.sv?(0,R.jsx)(`button`,{className:`g-sv`,type:`button`,onClick:()=>le(e=>!e),children:ce?`Türkçe göster`:`İsveççe göster`}):null,(0,R.jsx)(`button`,{className:`g-btn g-big`,onClick:()=>(K.tap(),H()),children:`Anladım ➜`})]}),B&&U&&we?(0,R.jsx)(`div`,{className:`g-card g-in`,children:(0,R.jsx)($e,{kart:we,baslik:B.title,game:!0,onNext:()=>{K.tap(),re(e=>[...e,B.id])}})},`ogren-`+B.id):null,B&&!U&&(0,R.jsxs)(`div`,{className:`g-card g-in`,children:[(0,R.jsx)(`div`,{className:`g-card-tag`,children:B.title}),(0,R.jsx)(`p`,{className:`g-q`,children:B.prompt}),B.sv&&(0,R.jsxs)(`p`,{style:{opacity:.75,fontStyle:`italic`,fontSize:`0.9em`,margin:`0 0 8px`},children:[`🇸🇪 `,B.sv]}),B.snippet&&(0,R.jsx)(`pre`,{className:`g-code`,children:B.snippet}),(0,R.jsx)(`div`,{className:`g-opts`,children:V.map(e=>{let t=O.includes(e.id),n=k?e.correct?`ok`:t?`bad`:`dim`:t?`bad`:``;return(0,R.jsxs)(`button`,{className:`g-opt ${n}`,onClick:()=>ye(e),disabled:k||t,children:[e.text,e.sv&&(0,R.jsxs)(`small`,{style:{display:`block`,opacity:.7,fontStyle:`italic`},children:[`🇸🇪 `,e.sv]})]},e.id)})}),Te&&(0,R.jsxs)(`div`,{className:`og-bad`,children:[(0,R.jsx)(`strong`,{children:`❌ Olmadı, sorun değil.`}),(0,R.jsx)(`p`,{children:Qe(B.id,Te)}),(0,R.jsx)(`p`,{children:`Başka bir şık dene ya da aşağıdan “Bilmiyorum, göster”e bas. Ceza yok, tamamlayınca XP alırsın.`})]}),k&&(0,R.jsx)(et,{qid:B.id,options:B.options,revealed:j}),(0,R.jsxs)(`div`,{className:`og-row-btns`,children:[!k&&(0,R.jsx)(`button`,{className:`g-btn g-ghost g-big`,onClick:be,children:`🤷 Bilmiyorum, göster`}),k&&(0,R.jsx)(`button`,{className:`g-btn g-big`,onClick:()=>H(),children:`Devam ➜`})]})]},B.id+g),z.kind===`flash`&&(0,R.jsxs)(`div`,{className:`g-card g-in`,children:[(0,R.jsx)(`div`,{className:`g-card-tag`,children:`Boss sorusu`}),(0,R.jsx)(`p`,{className:`g-q`,children:z.prompt}),ie?(0,R.jsxs)(R.Fragment,{children:[(0,R.jsx)(`div`,{className:`g-feedback ok`,children:z.answer}),(0,R.jsxs)(`div`,{className:`g-actions row`,children:[(0,R.jsx)(`button`,{className:`g-btn g-big ok`,onClick:()=>xe(!0),children:`😎 Biliyordum`}),(0,R.jsx)(`button`,{className:`g-btn g-big bad`,onClick:()=>xe(!1),children:`🤔 Bilmiyordum`})]})]}):(0,R.jsx)(`button`,{className:`g-btn g-big`,onClick:()=>ae(!0),children:`💡 Cevabı göster`})]},z.id+g)]},N)}function bn(){let e=(0,f.useMemo)(()=>Array.from({length:36},(e,t)=>({left:Math.random()*100,delay:Math.random()*.6,c:[`#3dd6c6`,`#f0b429`,`#ef6b6b`,`#8b7cf6`,`#5bd67a`][t%5],dur:1.6+Math.random()*1.4})),[]);return(0,R.jsx)(`div`,{className:`g-confetti`,"aria-hidden":!0,children:e.map((e,t)=>(0,R.jsx)(`i`,{style:{left:`${e.left}%`,background:e.c,animationDelay:`${e.delay}s`,animationDuration:`${e.dur}s`}},t))})}var xn=[{id:`cyber`,name:`Cyber öğretmeni`,emoji:`🛡️`,accent:`#3dd6c6`,tone:`sakin`,intro:`Ben Cyber Säker Kodning öğretmeninim. Hafta 1–16’yı ve sınav alanları A–E’yi sakin, net adımlarla ilerletiriz. Acele etme; her turda bir şeyi doğru anla.`},{id:`ai`,name:`AI Native öğretmeni`,emoji:`🤖`,accent:`#8b7cf6`,tone:`merakli`,intro:`Ben AI Native öğretmeninim. 12 modülü birlikte dolaşırız. Merak et, dene, sonra birlikte bakalım — takılınca sor, geçiştirme.`},{id:`pratik`,name:`Pratik koçu`,emoji:`🔥`,accent:`#f0b429`,tone:`koc`,intro:`Ben pratik koçunum. Kaçırdığın ve yanlış yaptığın soruları aralıklı tekrarla çalıştırırım. Kısa bir tur, hemen geri bildirim — hadi ısın!`},{id:`takvim`,name:`Takvim / hatırlatıcı`,emoji:`📅`,accent:`#ef6b6b`,tone:`kisa`,intro:`Ben takvimciniyim. Kısa ve net konuşurum. Cyber sınav: 13 Ara 22:00. Mina Kursresultat: 13 Ara 23:59. Sınav reposuna erişimin var mı, onu da kontrol et.`}],Sn=`sinav-oyun-ogretmen-v1`;function Cn(){try{let e=localStorage.getItem(Sn);if(e&&xn.some(t=>t.id===e))return e}catch{}return`cyber`}function wn(e){try{localStorage.setItem(Sn,e)}catch{}}function Tn(e){return M.map(t=>({id:`emma-${t.id}`,title:t.tr,href:te,done:!!e?.[t.id],open:!0,note:t.sv}))}function En(e,t){return{id:e.id,title:e.title,href:`/oyun/tur/${e.id}`,done:Y(e,t),open:X(e,t)}}function Dn(e,t,n,r=new Date,i){let a=xn.find(t=>t.id===e),o=Tn(i);if(e===`cyber`){let e=J.filter(e=>e.worldId===`cyber`).map(e=>En(e,t)),n=[...o,...e];return{def:a,items:n,next:n.find(e=>!e.done&&e.open)??n.find(e=>!e.done),done:n.filter(e=>e.done).length,total:n.length}}if(e===`ai`){let e=J.filter(e=>e.worldId===`ai`).map(e=>En(e,t));return{def:a,items:e,next:e.find(e=>!e.done&&e.open)??e.find(e=>!e.done),done:e.filter(e=>e.done).length,total:e.length}}if(e===`pratik`){let e=n.map((e,t)=>({id:e,title:`Tekrar sorusu ${t+1}`,href:`/oyun/tekrar`,done:!1,open:!0})),t=e[0]??{id:`pratik-bos`,title:`Bugün tekrar yok`,href:`/oyun`,done:!0,note:`Yanlış yaptığın sorular burada, zamanı gelince geri gelir.`};return{def:a,items:e,next:(e[0],t),done:+(e.length===0),total:Math.max(e.length,1)}}let s=D(r),c=M.filter(e=>e.kind===`is`).every(e=>i?.[e.id]),l=[...P.map(e=>({id:e.id,title:`${ee(e.tarih)} · ${e.tr}`,href:e.href,done:e.id===`emma-deadline`?r.getTime()>=p.getTime():c,open:!0,note:e.sv})),...o,...s.map(e=>({id:e.id,title:e.title,href:e.href??`/oyun/ogretmen/takvim`,done:e.status===`kontrol`||e.status===`bitti`,open:!0,note:`${e.due}${e.note?` · ${e.note}`:``}`}))],u=l.find(e=>!e.done),d={id:`deadlines`,title:`Cyber ${m} · AI: teslim edildi (10 Ara)`,href:`/oyun/ogretmen/takvim`,done:r.getTime()>=p.getTime(),open:!0,note:`İki teslim de Europe/Stockholm saatine göre.`};return{def:a,items:[d,...l],next:u??d,done:l.filter(e=>e.done).length,total:l.length+1}}function On(e,t,n=new Date,r){let i=D(n),a=i.find(e=>e.id.startsWith(`live-`));if(a)return{title:a.title,detail:a.note||`Bugün ${a.due}`,href:a.href??`/dersler`,source:`Takvim`};let o=se(r);if(o&&o.kind===`is`&&le(n))return{title:o.tr,detail:`${re}. ${o.sv}. Salıya kadar: ${j}.`,href:te,source:`Cyber öğretmeni`};let s=p.getTime()-n.getTime();if(h.getTime()-n.getTime(),s<=1728e5&&s>0)return{title:`Cyber sınavını bitir, main’e koy`,detail:`Güvenli teslim ${m} (Europe/Stockholm). Bazı sayfalar 23:59 der; 22:00’ı esas al.`,href:`/sinav`,source:`Takvim`};let c=en(e);if(c&&(c.section===`cyber-d2`||c.section===`cyber-boss`))return{title:c.title,detail:`Sınav yolundaki sıradaki kısa tur.`,href:`/oyun/tur/${c.id}`,source:`Cyber öğretmeni`};if(t.length>0)return{title:`Kaçırdığın soruları tekrarla`,detail:`${t.length} soru seni bekliyor.`,href:`/oyun/tekrar`,source:`Pratik koçu`};let l=i.find(e=>e.id===`cyber-repo-access`);return l?{title:l.title,detail:l.note,href:`/hub`,source:`Takvim`}:c?{title:c.title,detail:c.subtitle,href:`/oyun/tur/${c.id}`,source:c.worldId===`ai`?`AI Native öğretmeni`:`Cyber öğretmeni`}:{title:`Şu an zorunlu bir tur yok`,detail:`Haritadan bir tur açabilir veya tekrara bakabilirsin.`,href:`/oyun`,source:`DERS`}}var kn=e=>{let t=Math.max(0,Math.ceil(e/1e3));return`${String(Math.floor(t/60)).padStart(2,`0`)}:${String(t%60).padStart(2,`0`)}`};function An(e){let[t,n]=(0,f.useState)(()=>Date.now());return(0,f.useEffect)(()=>{if(!e)return;let t=window.setInterval(()=>n(Date.now()),500);return()=>window.clearInterval(t)},[e]),t}function jn({name:e}){return(0,R.jsxs)(`div`,{className:`g-clock`,children:[(0,R.jsx)(`span`,{children:e}),(0,R.jsx)(`strong`,{children:`✅ Teslim edildi`}),(0,R.jsx)(`em`,{children:`10 Aralık 2026 · Submission Received`})]})}function Mn({to:e,label:t,name:n,now:r}){let i=g(e,new Date(r)),a=(e,t)=>(0,R.jsxs)(`span`,{className:`g-tick`,children:[(0,R.jsx)(`b`,{children:String(e).padStart(2,`0`)}),(0,R.jsx)(`small`,{children:t})]});return(0,R.jsxs)(`div`,{className:`g-clock`,children:[(0,R.jsx)(`span`,{children:n}),(0,R.jsx)(`strong`,{children:t}),i.done?(0,R.jsx)(`em`,{children:`Süre doldu`}):(0,R.jsxs)(`div`,{className:`g-ticks`,"aria-label":g(e,new Date(r))&&`${i.days} gün ${i.hours} saat ${i.minutes} dakika ${i.seconds} saniye`,children:[a(i.days,`gün`),a(i.hours,`sa`),a(i.minutes,`dk`),a(i.seconds,`sn`)]})]})}function Nn(e){let t=[];for(let n of e){let e=n.group??n.id,r=t[t.length-1];r&&r.key===e?r.nodes.push(n):t.push({key:e,title:n.groupTitle,nodes:[n]})}return t}function Pn(){let{state:e,focus:t}=Q(),n=pn(e.xp),r=An(t.mode!==`idle`);return(0,R.jsxs)(`div`,{className:`g-root`,children:[(0,R.jsxs)(`div`,{className:`g-hud`,children:[(0,R.jsxs)(`div`,{className:`g-lv`,children:[`LV `,n.level]}),(0,R.jsxs)(`div`,{className:`g-xpbar`,title:`Sonraki seviyeye ${n.toNext} XP`,children:[(0,R.jsx)(`i`,{style:{width:`${n.pct}%`}}),(0,R.jsxs)(`span`,{children:[e.xp,` XP`]})]}),(0,R.jsxs)(`div`,{className:`g-chip`,title:`Günlük seri`,children:[`🔥 `,e.streakDays]}),(0,R.jsx)(i,{to:`/oyun/odak`,className:`g-chip ${t.mode}`,children:t.mode===`idle`?`⏱️ Odak`:`${t.mode===`work`?`🎯`:`☕`} ${kn((t.endsAt??r)-r)}`}),(0,R.jsx)(i,{to:`/oyun/ayar`,className:`g-chip`,"aria-label":`Ayarlar`,children:`⚙️`})]}),(0,R.jsx)(s,{})]})}function Fn(){let{state:e,dueReviewIds:t}=Q(),{progress:n}=z(),r=a(),i=An(!0),o=en(e.doneNodes),s=t.length,l=e.daily,u=Math.min(100,Math.round(l.rounds/3*100)),d=D(),h=d.find(e=>e.id===`notlar-delkurs1`),g=d.filter(e=>e.status===`acil`),[_,v]=(0,f.useState)(Cn),[y,b]=(0,f.useState)(!1),x=On(e.doneNodes,t,new Date(i),n.emmaChecks),S=!N(n.emmaChecks),C=e=>{wn(e),v(e)};return(0,R.jsxs)(`div`,{className:`g-screen`,children:[(0,R.jsxs)(`button`,{className:`g-btn g-hero`,onClick:()=>{K.tap(),r(s>=3?`/oyun/tekrar`:o?`/oyun/tur/${o.id}`:s?`/oyun/tekrar`:`/oyun/tur/${J[Math.floor(Math.random()*J.length)].id}`)},children:[(0,R.jsx)(`span`,{children:`▶ SADECE 1 TUR`}),(0,R.jsxs)(`small`,{children:[s>=3?`Tekrar turu • ${s} soru seni bekliyor`:o?o.title:`Hepsi bitti — tekrar oyna`,` • ~3 dk`]})]}),(0,R.jsxs)(`div`,{className:`g-calm`,children:[(0,R.jsxs)(`div`,{className:`g-deadlines`,children:[(0,R.jsx)(Mn,{now:i,to:p,label:m,name:`Cyber sınav`}),(0,R.jsx)(jn,{name:`Mina Kursresultat`})]}),h?(0,R.jsxs)(`div`,{className:`g-grades`,children:[`🎓 `,h.title]}):null,ce(new Date(i))?(0,R.jsx)(Mn,{now:i,to:A,label:j,name:`Emma ödevleri (salıya kadar)`}):null,S?(0,R.jsx)(Ge,{compact:!0}):null,g.length>0?(0,R.jsx)(`ul`,{className:`g-urgent`,children:g.map(e=>(0,R.jsxs)(`li`,{children:[e.href?(0,R.jsx)(c,{to:e.href,children:e.title}):(0,R.jsx)(`span`,{children:e.title}),(0,R.jsxs)(`small`,{children:[` · `,e.due]})]},e.id))}):null,(0,R.jsx)(`button`,{className:`g-btn g-ask-btn`,type:`button`,onClick:()=>b(e=>!e),children:`DERS’e sor: sıradaki ne?`}),y?(0,R.jsxs)(`div`,{className:`g-ask`,children:[(0,R.jsxs)(`small`,{children:[`Rektör DERS · `,x.source]}),(0,R.jsx)(`strong`,{children:x.title}),(0,R.jsx)(`p`,{className:`g-small`,children:x.detail}),(0,R.jsx)(c,{className:`g-btn`,to:x.href,children:`Bu adıma git`})]}):null]}),(0,R.jsxs)(`div`,{className:`g-teachers`,children:[(0,R.jsx)(`div`,{className:`g-ptitle`,children:`🎓 Alt öğretmenler`}),(0,R.jsx)(`p`,{className:`g-small`,children:`Rektör DERS; her öğretmenin kendi kuyruğu ve sesi var.`}),(0,R.jsx)(`div`,{className:`g-teacher-row`,children:xn.map(e=>(0,R.jsxs)(c,{to:`/oyun/ogretmen/${e.id}`,className:`g-teacher-card ${_===e.id?`on`:``}`,style:{"--acc":e.accent},onClick:()=>C(e.id),children:[(0,R.jsx)(`span`,{className:`g-teacher-e`,children:e.emoji}),(0,R.jsx)(`strong`,{children:e.name})]},e.id))})]}),(0,R.jsxs)(`div`,{className:`g-row`,children:[(0,R.jsxs)(`div`,{className:`g-panel`,children:[(0,R.jsx)(`div`,{className:`g-ptitle`,children:`🎯 Günlük görev`}),(0,R.jsx)(`div`,{className:`g-prog`,children:(0,R.jsx)(`i`,{style:{width:`${u}%`}})}),(0,R.jsx)(`div`,{className:`g-small`,children:l.claimed?`Tamam! +50 XP aldın ✅`:`${l.rounds}/3 tur → +50 XP`})]}),(0,R.jsxs)(c,{to:`/oyun/tekrar`,className:`g-panel g-link ${s?`hot`:``}`,children:[(0,R.jsx)(`div`,{className:`g-ptitle`,children:`🔁 Tekrar`}),(0,R.jsx)(`div`,{className:`g-bignum`,children:s}),(0,R.jsx)(`div`,{className:`g-small`,children:s?`soru bekliyor`:`bugün temiz`})]})]}),Zt.map(t=>(0,R.jsxs)(`section`,{className:`g-world`,children:[(0,R.jsxs)(`h2`,{children:[t.emoji,` `,t.title]}),t.sections.map(t=>(0,R.jsxs)(`div`,{className:`g-sec`,children:[(0,R.jsx)(`h3`,{children:t.title}),t.lead?(0,R.jsx)(`p`,{className:`g-small`,children:t.lead}):null,(0,R.jsx)(`div`,{className:`g-map`,children:Nn(t.nodes).map(t=>{let n=t.nodes.filter(t=>Y(t,e.doneNodes)).length,r=t.nodes.find(t=>!Y(t,e.doneNodes)&&X(t,e.doneNodes))??t.nodes.find(t=>X(t,e.doneNodes))??t.nodes[0],i=t.nodes.length>1,a=i?[r]:t.nodes;return(0,R.jsxs)(`div`,{className:`g-group`,children:[i&&t.title?(0,R.jsxs)(`div`,{className:`g-group-h`,children:[(0,R.jsx)(`strong`,{children:t.title}),(0,R.jsxs)(`small`,{children:[n,`/`,t.nodes.length,` tur`,t.nodes.some(e=>e.eksik)?` · eksik metin`:``]})]}):null,a.map(t=>{let n=Y(t,e.doneNodes),r=X(t,e.doneNodes),a=e.stars[t.id]??0,s=tn(t),l=t.eksik&&!i?`eksik metin`:s?`${s} soru`:`${t.items.length} kart`,u=`g-node ${t.boss?`boss`:``} ${t.kind} ${n?`done`:``} ${r?`open`:`locked`} ${t.eksik&&!n?`eksik`:``} ${o?.id===t.id?`now`:``}`,d=(0,R.jsxs)(R.Fragment,{children:[(0,R.jsx)(`div`,{className:`g-node-ico`,children:r?n?`✅`:t.emoji:`🔒`}),(0,R.jsxs)(`div`,{className:`g-node-txt`,children:[(0,R.jsx)(`strong`,{children:i?`Sıradaki: ${t.title}`:t.title}),(0,R.jsx)(`small`,{children:i?l:`${t.subtitle} • ${l}`}),n&&(0,R.jsxs)(`span`,{className:`g-mini-stars`,children:[`★`.repeat(a),`☆`.repeat(3-a)]})]})]});return r?(0,R.jsx)(c,{to:`/oyun/tur/${t.id}`,className:u,children:d},t.id):(0,R.jsx)(`div`,{className:u,children:d},t.id)}),i?(0,R.jsx)(`div`,{className:`g-dots`,"aria-label":`Turlar`,children:t.nodes.map((t,n)=>{let i=Y(t,e.doneNodes),a=X(t,e.doneNodes),o=`g-dot ${i?`done`:``} ${a?`open`:`locked`} ${r.id===t.id?`now`:``}`;return a?(0,R.jsx)(c,{to:`/oyun/tur/${t.id}`,className:o,title:t.title,children:n+1},t.id):(0,R.jsx)(`span`,{className:o,title:t.title,children:n+1},t.id)})}):null]},t.key)})})]},t.id))]},t.id))]})}function In(){let{nodeId:e}=d(),t=a(),{state:n}=Q(),[r,i]=(0,f.useState)(0),o=J.find(t=>t.id===e);return!o||o.items.length===0?(0,R.jsxs)(`div`,{className:`g-screen`,children:[(0,R.jsx)(`p`,{children:`Bu tur bulunamadı.`}),(0,R.jsx)(c,{className:`g-btn`,to:`/oyun`,children:`Haritaya dön`})]}):(0,R.jsx)(yn,{nodeId:o.id,title:o.title,boss:o.boss,items:o.items,badge:o.badge,eksik:o.eksik,eksikNot:o.eksikNot,videos:o.videos,onExit:()=>t(`/oyun`),onRetry:()=>i(e=>e+1),onNext:()=>{let e=en(n.doneNodes.includes(o.id)?n.doneNodes:[...n.doneNodes,o.id]);t(e?`/oyun/tur/${e.id}`:`/oyun`)}},o.id+r)}function Ln(){let e=a(),{dueReviewIds:t}=Q(),[n]=(0,f.useState)(()=>t.slice(0,6)),[r,i]=(0,f.useState)(0),o=n.map(e=>Qt[e]).filter(e=>!!e);return o.length===0?(0,R.jsxs)(`div`,{className:`g-screen g-end`,children:[(0,R.jsx)(`div`,{className:`g-end-emoji`,children:`🧘`}),(0,R.jsx)(`h2`,{children:`Tekrar listesi boş`}),(0,R.jsx)(`p`,{className:`g-small`,children:`Yanlış yaptığın sorular burada, doğru zamanda geri gelir.`}),(0,R.jsx)(c,{className:`g-btn g-big`,to:`/oyun`,children:`Haritaya dön`})]}):(0,R.jsx)(yn,{nodeId:null,title:`🔁 Tekrar turu`,boss:!1,items:o,onExit:()=>e(`/oyun`),onRetry:()=>i(e=>e+1),onNext:()=>e(`/oyun`)},r)}function Rn(){let{focus:e,startFocus:t,stopFocus:n,startBreakNow:r,state:i}=Q(),a=An(e.mode!==`idle`),o=(e.endsAt??a)-a,s=(e.mode===`work`?e.workMin:e.breakMin)*6e4,l=e.mode===`idle`?0:Math.round((1-o/s)*100);return(0,R.jsxs)(`div`,{className:`g-screen g-center`,children:[(0,R.jsx)(`h2`,{children:`⏱️ Odak zamanı`}),e.mode===`idle`?(0,R.jsxs)(R.Fragment,{children:[(0,R.jsx)(`p`,{className:`g-small`,children:`Kısa seç, kısa çalış, mola ver. Küçük başla.`}),(0,R.jsx)(`div`,{className:`g-actions`,children:[[10,2],[15,3],[25,5]].map(([e,n])=>(0,R.jsxs)(`button`,{className:`g-btn g-big`,onClick:()=>t(e,n),children:[e,` dk çalış • `,n,` dk mola`]},e))})]}):(0,R.jsxs)(R.Fragment,{children:[(0,R.jsx)(`div`,{className:`g-timer ${e.mode}`,style:{"--p":`${l}%`},children:(0,R.jsxs)(`div`,{children:[(0,R.jsx)(`div`,{className:`g-timer-t`,children:kn(o)}),(0,R.jsx)(`div`,{className:`g-small`,children:e.mode===`work`?`🎯 Odaktasın`:`☕ Mola: kalk, su iç, esne`})]})}),(0,R.jsxs)(`div`,{className:`g-actions`,children:[e.mode===`work`&&(0,R.jsxs)(R.Fragment,{children:[(0,R.jsx)(c,{className:`g-btn g-big`,to:`/oyun`,children:`▶ Oyuna dön`}),(0,R.jsx)(`button`,{className:`g-btn g-ghost g-big`,onClick:r,children:`☕ Mola ver`})]}),(0,R.jsx)(`button`,{className:`g-btn g-ghost g-big`,onClick:n,children:`⏹ Bitir`})]})]}),(0,R.jsxs)(`p`,{className:`g-small`,children:[`Bugüne kadar: `,i.focusSessions,` odak seansı • `,i.focusMinutes,` dk`]})]})}function zn(){let{state:e,toggle:t,resetAll:n}=Q(),r=e.settings;return(0,R.jsxs)(`div`,{className:`g-screen`,children:[(0,R.jsx)(`h2`,{children:`⚙️ Ayarlar`}),[[`sound`,`🔊 Ses efektleri`,`Doğru/yanlış sesleri`],[`haptics`,`📳 Titreşim`,`Destekleyen cihazlarda`],[`calm`,`🌿 Sakin mod`,`Animasyonları ve konfetiyi azalt`]].map(([e,n,i])=>(0,R.jsxs)(`button`,{className:`g-toggle ${r[e]?`on`:``}`,onClick:()=>t(e),children:[(0,R.jsxs)(`span`,{children:[(0,R.jsx)(`strong`,{children:n}),(0,R.jsx)(`small`,{children:i})]}),(0,R.jsx)(`b`,{children:r[e]?`AÇIK`:`KAPALI`})]},e)),(0,R.jsx)(`div`,{className:`g-panel`,children:(0,R.jsxs)(`div`,{className:`g-small`,children:[`En iyi seri: `,e.bestStreakDays,` gün • Toplam tur: `,e.totalRounds]})}),(0,R.jsx)(`button`,{className:`g-btn g-ghost`,onClick:()=>window.confirm(`Tüm oyun ilerlemesi silinsin mi?`)&&n(),children:`Oyun ilerlemesini sıfırla`})]})}function Bn(){let{id:e}=d(),{state:t,dueReviewIds:n}=Q(),{progress:r}=z(),i=An(!0),a=xn.find(t=>t.id===e),o=a?Dn(a.id,t.doneNodes,n,new Date(i),r.emmaChecks):null;if((0,f.useEffect)(()=>{a&&wn(a.id)},[a]),!a||!o)return(0,R.jsxs)(`div`,{className:`g-screen`,children:[(0,R.jsx)(`p`,{children:`Bu öğretmen yok.`}),(0,R.jsx)(c,{className:`g-btn`,to:`/oyun`,children:`Oyuna dön`})]});let s=o.total?Math.round(o.done/o.total*100):0,l=o.items.filter(e=>!e.done).slice(0,8);return(0,R.jsxs)(`div`,{className:`g-screen g-teacher`,style:{"--acc":a.accent},children:[(0,R.jsxs)(`p`,{className:`g-small`,children:[(0,R.jsx)(c,{to:`/oyun`,children:`← Oyun`}),` · Rektör DERS`]}),(0,R.jsxs)(`h2`,{children:[a.emoji,` `,a.name]}),(0,R.jsx)(`p`,{children:a.intro}),(0,R.jsx)(`div`,{className:`g-prog`,children:(0,R.jsx)(`i`,{style:{width:`${s}%`}})}),(0,R.jsxs)(`p`,{className:`g-small`,children:[o.done,`/`,o.total,` tamam`]}),a.id===`takvim`||a.id===`cyber`?(0,R.jsxs)(`div`,{className:`g-deadlines`,children:[a.id===`takvim`||ce(new Date(i))?(0,R.jsx)(Mn,{now:i,to:A,label:j,name:`Emma ödevleri (salıya kadar)`}):null,a.id===`takvim`?(0,R.jsxs)(R.Fragment,{children:[(0,R.jsx)(Mn,{now:i,to:p,label:m,name:`Cyber sınav`}),(0,R.jsx)(jn,{name:`Mina Kursresultat`})]}):null]}):null,a.id===`cyber`||a.id===`takvim`?(0,R.jsx)(Ge,{compact:!0}):null,o.next?(0,R.jsxs)(c,{className:`g-btn g-big`,to:o.next.href,children:[`Sıradaki: `,o.next.title]}):null,o.next?.note?(0,R.jsx)(`p`,{className:`g-small`,children:o.next.note}):null,l.length>0?(0,R.jsxs)(`ul`,{className:`g-queue`,children:[l.map(e=>(0,R.jsxs)(`li`,{children:[e.open?(0,R.jsx)(c,{to:e.href,children:e.title}):(0,R.jsx)(`span`,{children:e.title}),e.note?(0,R.jsxs)(`small`,{children:[` · `,e.note]}):null]},e.id)),o.items.filter(e=>!e.done).length>l.length?(0,R.jsxs)(`li`,{className:`g-small`,children:[`… ve `,o.items.filter(e=>!e.done).length-l.length,` madde daha`]}):null]}):null]})}var $=Le.find(e=>e.id===`cyber-kursplan`);function Vn(){let{progress:e,toggleDers:t}=z(),n=e.completedDersler.includes($.id);return(0,R.jsxs)(`div`,{children:[(0,R.jsxs)(`section`,{className:`hero`,children:[(0,R.jsx)(`h1`,{children:$.baslik}),(0,R.jsx)(`p`,{className:`muted-line`,children:$.baslikOrijinal}),(0,R.jsx)(`p`,{children:$.ozet}),(0,R.jsxs)(`div`,{className:`meta`,children:[(0,R.jsx)(c,{className:`btn ghost`,to:`/dersler`,children:`← Tüm dersler`}),(0,R.jsx)(c,{className:`btn`,to:`/cyber`,children:`Cyber Lab`}),(0,R.jsx)(c,{className:`btn`,to:`/sinav`,children:`Sınav A–E`}),(0,R.jsx)(c,{className:`btn ghost`,to:`/dersler/cyber-examination-d1`,children:`Examination delkurs 1`})]})]}),(0,R.jsxs)(`div`,{className:`card og-card`,style:{marginBottom:`1rem`,borderColor:`var(--accent2)`},children:[(0,R.jsx)(`div`,{className:`og-tag`,children:`📚 Bu sınavda neye göre not alırsın`}),(0,R.jsx)(`p`,{style:{whiteSpace:`pre-wrap`,fontSize:`1.05rem`,lineHeight:1.55,margin:0},children:Ee}),(0,R.jsxs)(`details`,{style:{marginTop:`0.75rem`},children:[(0,R.jsx)(`summary`,{children:`İsveççe aslı`}),(0,R.jsx)(`p`,{className:`muted-line`,style:{whiteSpace:`pre-wrap`},children:Te})]})]}),(0,R.jsx)(`h2`,{className:`section-title`,children:`Resmi kursplan (İsveççe + tam Türkçe çeviri)`}),(0,R.jsx)(vt,{bloklar:$.icerik?.slice(1)??[]}),(0,R.jsx)(_t,{kaynaklar:$.kaynaklar}),(0,R.jsxs)(`label`,{className:`check`,style:{marginTop:`1rem`},children:[(0,R.jsx)(`input`,{type:`checkbox`,checked:n,onChange:()=>t($.id)}),(0,R.jsx)(`span`,{children:`Bu belgeyi okudum`})]})]})}function Hn(){return(0,R.jsx)(`div`,{className:`grid`,style:{marginBottom:`1.5rem`},children:Le.map(e=>(0,R.jsxs)(`div`,{className:`card`,children:[(0,R.jsx)(`div`,{className:`meta`,children:(0,R.jsx)(`span`,{className:`chip accent`,children:`Resmi`})}),(0,R.jsx)(`h3`,{children:e.baslik}),(0,R.jsx)(`p`,{className:`muted-line`,children:e.baslikOrijinal}),(0,R.jsx)(`p`,{children:e.ozet}),(0,R.jsx)(c,{className:`btn`,to:e.id===`cyber-kursplan`?`/dersler/cyber-kursplan`:`/dersler/${e.id}`,children:`Aç`})]},e.id))})}var Un=W.filter(e=>e.sira<=4),Wn=W.filter(e=>e.sira>=5&&e.sira<=12),Gn=W.filter(e=>e.sira>=13);function Kn({ders:e,done:t}){return(0,R.jsxs)(`div`,{className:`card`,children:[(0,R.jsxs)(`div`,{className:`meta`,children:[(0,R.jsxs)(`span`,{className:`chip`,children:[`#`,e.sira]}),e.donem?(0,R.jsx)(`span`,{className:`chip`,children:e.donem.split(`·`)[0].trim()}):null,e.sinavBagi.map(e=>(0,R.jsxs)(`span`,{className:`chip accent`,children:[`Sınav `,e]},e)),e.yakinda?(0,R.jsx)(`span`,{className:`chip`,children:`Yakında`}):e.eksik?(0,R.jsx)(`span`,{className:`chip warn`,children:e.eksikChip??`TODO: kaynak yok`}):null,t?(0,R.jsx)(`span`,{className:`chip ok`,children:`Okundu`}):null]}),(0,R.jsx)(`h3`,{children:e.baslik}),(0,R.jsx)(`p`,{className:`muted-line`,children:e.baslikOrijinal}),(0,R.jsx)(`p`,{children:e.ozet}),(0,R.jsxs)(`div`,{className:`meta`,children:[(0,R.jsx)(c,{className:`btn`,to:`/dersler/${e.id}`,children:`Dersi aç`}),nn(e.id)?(0,R.jsx)(c,{className:`btn ghost`,to:`/oyun/tur/${e.id}`,children:`▶ Oyunda 1 tur`}):null]})]})}function qn({title:e,lead:t,dersler:n,doneIds:r}){let i=n.filter(e=>r.includes(e.id)).length;return(0,R.jsxs)(`section`,{style:{marginBottom:`1.5rem`},children:[(0,R.jsx)(`h2`,{className:`section-title`,children:e}),t?(0,R.jsx)(`p`,{className:`section-lead`,children:t}):null,(0,R.jsxs)(`p`,{className:`muted-line`,style:{marginBottom:`0.75rem`},children:[i,`/`,n.length,` okundu`,n.some(e=>e.eksik)?` · ${n.filter(e=>e.eksik).length} maddede Disco metni eksik`:``]}),(0,R.jsx)(`div`,{className:`grid`,children:n.map(e=>(0,R.jsx)(Kn,{ders:e,done:r.includes(e.id)},e.id))})]})}function Jn(){let{progress:e}=z(),t=e.completedDersler;return(0,R.jsxs)(`div`,{children:[(0,R.jsxs)(`section`,{className:`hero`,children:[(0,R.jsx)(`h1`,{children:`Technigo dersleri (İsveççe + Türkçe)`}),(0,R.jsx)(`p`,{children:`Disco müfredatının birebir yapısı: Cyber 16 hafta (V1–4 Delkurs 1, V5–12 Säker kodning, V13–16 Säkra utvecklingsprocesser) ve AI Native 12 modül. Her metnin yanında tam Türkçe çeviri vardır; özet değildir. Disco’dan henüz çekilmeyen ders gövdeleri “TODO: kaynak yok” ile işaretlidir.`})]}),(0,R.jsxs)(`section`,{style:{marginBottom:`1.5rem`},children:[(0,R.jsx)(`h2`,{className:`section-title`,children:`Resmi belgeler — önce buradan başla`}),(0,R.jsx)(`p`,{className:`section-lead`,children:`Kursplan ve not kriterleri, Delkurs 1 sınav sayfası ve ders kayıtları. İsveççe aslı + tam Türkçe çeviri.`}),(0,R.jsx)(Hn,{})]}),(0,R.jsx)(qn,{title:`Cyber — Delkurs 1 (Välkommen + V1–4)`,lead:`Grundläggande cybersäkerhet och säkerhetskultur. V4 grup ödevi 13 Ekim’de teslim edilmiş. Kursplan yukarıda.`,dersler:Un,doneIds:t}),(0,R.jsx)(qn,{title:`Cyber — Delkurs 2 Säker kodning (V5–12 = Lab 1–8)`,lead:`Disco haftası 5, laboratuvar dosyasındaki “Vecka 1” ile aynıdır. Resmi lab metinleri ve Slack labları dolduruldu; Disco video/deep-dive metinleri hâlâ eksik.`,dersler:Wn,doneIds:t}),(0,R.jsx)(qn,{title:`Cyber — Delkurs 3 Säkra utvecklingsprocesser (V13–16)`,lead:`V13–V16 Disco’da yayında (SV + TR). Tarihler: 15 ve 17 Aralık, Noel tatili 21 Aralık – 3 Ocak, 5 ve 7 Ocak, rapor 24 Ocak 23.59.`,dersler:Gn,doneIds:t}),(0,R.jsx)(qn,{title:`AI Native — 12 Disco modülü`,lead:`Delkurs 1: modül 1–8. Delkurs 2: modül 9–12 (9, 16 Kas 2026’da açıldı). Tam ders metinleri Disco’dan bekleniyor.`,dersler:Re,doneIds:t}),(0,R.jsx)(qn,{title:`AI Native — Delkurs 1 proje parçaları (Grupp 8)`,lead:`Kundserviceportalen belgeleri (SPECIFIKATION, iş bölümü, kabul kriterleri) birebir İsveççe + tam Türkçe çeviri. Resmi Disco ödev yönergesi ayrıca bekleniyor.`,dersler:be,doneIds:t})]})}function Yn(){let{dersId:e}=d(),t=e?Ve(e):void 0,{progress:n,toggleDers:r}=z();if(!t)return(0,R.jsxs)(`div`,{className:`card`,children:[(0,R.jsx)(`p`,{children:`Ders bulunamadı.`}),(0,R.jsx)(c,{to:`/dersler`,children:`← Derslere dön`})]});let i=n.completedDersler.includes(t.id),a=(t.slackLabIds??[]).map(e=>ye(e)).filter(e=>!!e);return(0,R.jsxs)(`div`,{children:[(0,R.jsxs)(`section`,{className:`hero`,children:[(0,R.jsx)(`h1`,{children:t.baslik}),(0,R.jsx)(`p`,{className:`muted-line`,children:t.baslikOrijinal}),t.donem?(0,R.jsx)(`p`,{className:`muted-line`,children:t.donem}):null,(0,R.jsx)(`p`,{children:t.ozet}),(0,R.jsxs)(`div`,{className:`meta`,children:[(0,R.jsx)(c,{className:`btn ghost`,to:`/dersler`,children:`← Tüm dersler`}),nn(t.id)?(0,R.jsx)(c,{className:`btn`,to:`/oyun/tur/${t.id}`,children:`▶ Oyunda aç`}):t.labId?(0,R.jsx)(c,{className:`btn`,to:`/cyber/${t.labId}`,children:`Lab oyununa git`}):null,t.kurs===`ai-native`?(0,R.jsx)(c,{className:`btn`,to:`/ai-native`,children:`AI Native oyun`}):t.sinavBagi.length>0?(0,R.jsx)(c,{className:`btn ghost`,to:`/sinav`,children:`Sınav A–E`}):null]})]}),t.tarihler?.length?(0,R.jsxs)(`div`,{className:`card`,style:{border:`2px solid #f59e0b`,marginBottom:`1rem`},children:[(0,R.jsx)(`h3`,{children:`📅 Önemli tarihler`}),(0,R.jsx)(`ul`,{className:`lesson-list`,children:t.tarihler.map(e=>(0,R.jsxs)(`li`,{children:[(0,R.jsx)(`strong`,{children:e.tarih}),` — `,e.ne]},e.tarih+e.ne))})]}):null,(0,R.jsx)(bt,{text:t.eksik?t.eksikNot:void 0}),(0,R.jsx)(ht,{videos:ft(t)}),(0,R.jsxs)(`div`,{className:`grid`,children:[(0,R.jsx)(_t,{kaynaklar:t.kaynaklar}),t.hedefler.length>0?(0,R.jsxs)(`div`,{className:`card`,children:[(0,R.jsx)(`h3`,{children:`Hedefler`}),(0,R.jsx)(`ul`,{className:`lesson-list`,children:t.hedefler.map(e=>(0,R.jsx)(`li`,{children:e},e))})]}):null,t.adimlar.length>0?(0,R.jsxs)(`div`,{className:`card`,children:[(0,R.jsx)(`h3`,{children:`Alıştırmalar`}),(0,R.jsx)(`ol`,{className:`lesson-list`,children:t.adimlar.map(e=>(0,R.jsx)(`li`,{children:e},e))})]}):null,t.sonuc.length>0||t.notlar?.length?(0,R.jsxs)(`div`,{className:`card`,children:[t.sonuc.length>0?(0,R.jsxs)(R.Fragment,{children:[(0,R.jsx)(`h3`,{children:`Beklenen sonuç`}),(0,R.jsx)(`ul`,{className:`lesson-list`,children:t.sonuc.map(e=>(0,R.jsx)(`li`,{children:e},e))})]}):null,t.sinavBagi.length>0?(0,R.jsx)(`div`,{className:`meta`,style:{marginTop:`0.75rem`},children:t.sinavBagi.map(e=>(0,R.jsxs)(c,{className:`chip accent`,to:`/sinav/${e}`,children:[`Sınav `,e]},e))}):null,t.notlar?.length?(0,R.jsxs)(R.Fragment,{children:[(0,R.jsx)(`h3`,{style:{marginTop:`1rem`},children:`Notlar`}),(0,R.jsx)(`ul`,{className:`lesson-list`,children:t.notlar.map(e=>(0,R.jsx)(`li`,{children:e},e))})]}):null]}):null,t.gorevler?.length?(0,R.jsxs)(`div`,{className:`card`,children:[(0,R.jsx)(`h3`,{children:`Görevler`}),(0,R.jsx)(`ul`,{className:`lesson-list`,children:t.gorevler.map(e=>(0,R.jsxs)(`li`,{children:[e.ad,e.tarih?` · ${e.tarih}`:``,` · teslim: ${e.teslim}`,e.durum?` — ${e.durum}`:``]},e.ad))})]}):null]}),t.icerik&&t.icerik.length>0?(0,R.jsxs)(R.Fragment,{children:[(0,R.jsx)(`h2`,{className:`section-title`,style:{marginTop:`1.25rem`},children:`Resmi içerik (İsveççe + tam Türkçe çeviri)`}),(0,R.jsx)(vt,{bloklar:t.icerik})]}):null,a.length>0?(0,R.jsxs)(R.Fragment,{children:[(0,R.jsx)(`h2`,{className:`section-title`,style:{marginTop:`1.25rem`},children:`Slack labı (birebir + tam Türkçe çeviri)`}),a.map(e=>(0,R.jsx)(yt,{lab:e},e.id))]}):null,(0,R.jsxs)(`label`,{className:`check`,style:{marginTop:`1rem`},children:[(0,R.jsx)(`input`,{type:`checkbox`,checked:i,onChange:()=>r(t.id)}),(0,R.jsx)(`span`,{children:`Bu dersi okudum / uyguladım`})]})]})}function Xn(){let{progress:n}=z();return(0,R.jsxs)(`div`,{className:`app-shell`,children:[(0,R.jsxs)(`header`,{className:`topbar`,children:[(0,R.jsxs)(`div`,{className:`brand`,children:[`Sinav`,(0,R.jsx)(`span`,{children:`Oyun`}),`Paneli`]}),(0,R.jsxs)(`nav`,{className:`nav`,children:[(0,R.jsx)(i,{to:`/oyun`,children:`🎮 Oyun`}),(0,R.jsx)(i,{to:`/hub`,end:!0,children:`Ana sayfa`}),(0,R.jsx)(i,{to:`/dersler`,children:`Dersler`}),(0,R.jsx)(i,{to:`/cyber`,children:`Cyber Lab`}),(0,R.jsx)(i,{to:`/sinav`,children:`Sınav A–E`}),(0,R.jsx)(i,{to:`/ai-native`,children:`AI Native`})]}),(0,R.jsxs)(`div`,{className:`stats`,children:[(0,R.jsxs)(`span`,{children:[`XP `,(0,R.jsx)(`strong`,{children:n.xp})]}),(0,R.jsxs)(`span`,{children:[`Rozet `,(0,R.jsx)(`strong`,{children:n.badges.length})]})]})]}),(0,R.jsxs)(t,{children:[(0,R.jsx)(l,{path:`/`,element:(0,R.jsx)(e,{to:`/oyun`,replace:!0})}),(0,R.jsx)(l,{path:`/hub`,element:(0,R.jsx)(Je,{})}),(0,R.jsxs)(l,{path:`/oyun`,element:(0,R.jsx)(Pn,{}),children:[(0,R.jsx)(l,{index:!0,element:(0,R.jsx)(Fn,{})}),(0,R.jsx)(l,{path:`tur/:nodeId`,element:(0,R.jsx)(In,{})}),(0,R.jsx)(l,{path:`tekrar`,element:(0,R.jsx)(Ln,{})}),(0,R.jsx)(l,{path:`odak`,element:(0,R.jsx)(Rn,{})}),(0,R.jsx)(l,{path:`ayar`,element:(0,R.jsx)(zn,{})}),(0,R.jsx)(l,{path:`ogretmen/:id`,element:(0,R.jsx)(Bn,{})}),(0,R.jsx)(l,{path:`gorev/emma-sali`,element:(0,R.jsx)(Ke,{})})]}),(0,R.jsx)(l,{path:`/dersler`,element:(0,R.jsx)(Jn,{})}),(0,R.jsx)(l,{path:`/dersler/cyber-kursplan`,element:(0,R.jsx)(Vn,{})}),(0,R.jsx)(l,{path:`/dersler/:dersId`,element:(0,R.jsx)(Yn,{})}),(0,R.jsx)(l,{path:`/cyber`,element:(0,R.jsx)(nt,{})}),(0,R.jsx)(l,{path:`/cyber/:labId`,element:(0,R.jsx)(rt,{})}),(0,R.jsx)(l,{path:`/sinav`,element:(0,R.jsx)(Tt,{})}),(0,R.jsx)(l,{path:`/sinav/:areaId`,element:(0,R.jsx)(Et,{})}),(0,R.jsx)(l,{path:`/ai-native`,element:(0,R.jsx)(Dt,{})}),(0,R.jsx)(l,{path:`/ai-native/:levelId`,element:(0,R.jsx)(Ot,{})})]})]})}function Zn(){return(0,R.jsx)(he,{children:(0,R.jsx)(hn,{children:(0,R.jsx)(Xn,{})})})}export{Zn as default};