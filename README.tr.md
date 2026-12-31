<p align="center"><img src="gorseller/kapak.png" alt="Yapay Zekaya Gönder" width="100%"></p>

# Yapay Zekaya Gönder

[English](README.md) | **Türkçe**

Yapay Zekaya Gönder bir Chrome eklentisidir, eski adı TTL - Text to LLM. Herhangi bir web sayfasında metni seç, sağ tıkla, ne istediğini seç. Eklenti metni isteğinle birlikte yapay zekâ sayfasına yazar ve gönderir. Kopyalamak, sekme değiştirmek ya da API anahtarı gerekmez.

![Seçili metnin üstünde açılan menü, Çevir seçili](gorseller/tr-1-menu.png)

**Kurulum:** [Chrome Web Mağazası](https://chromewebstore.google.com/detail/cfphfehgjibgbjaocpeddpncjihadcpj)

[Kullanım kılavuzu](https://sdertli.github.io/StAI/1.4/) | [Gizlilik politikası](https://sdertli.github.io/StAI/gizlilik/) | [Sorun bildir](https://github.com/sdertli/StAI/issues)

## Nasıl çalışır?

1. Herhangi bir sayfada metni seç.
2. Sağ tıkla, eylemi seç: Çevir, Özetle, Basitçe açıkla, Yazımı düzelt, Yanıt taslağı yaz ya da Doğruluğunu sorgula.
3. Yanıt, kendi hesabınla açılan yapay zekâ sayfasında gelir.

![Solda yazı, sağda gönderilen metin ve yanıtıyla yapay zekâ sohbeti](gorseller/tr-2-answer.png)

Chrome'un kendi menüsü için yeniden sağ tıkla.

## Aynı metni başka bir yapay zekâya gönder

Eylemler varsayılan yapay zekâna gider. İkinci bir görüş istersen yalnızca o metin için başkasını seç.

![Başka yapay zekâ ile alt menüsü, Claude ve Çevir seçili](gorseller/tr-4-other-ai.png)

ChatGPT, Claude, Gemini, Copilot, Grok, Perplexity, DeepSeek, Mistral ve Qwen ile çalışır. Listede olmayan bir sohbet sitesini adresini yazarak ekleyebilirsin.

## İsteğini o anda yaz

`Alt+Q` ile metni gör, 1-9 tuşlarıyla eylem seç ya da kendi isteğini yaz.

![Bir yazının üstünde açılan pencere, seçili metin, yazılan soru ve eylem listesi görünüyor](gorseller/tr-5-window.png)

## Eylemleri kendine göre düzenle

Her eylemin isteği, simgesi, kısayolu ve gideceği yapay zekâ ayrı ayarlanır. Sık kullandıklarını ana menüde, diğerlerini alt menüde tut. Ayarlar, kutuya tam olarak ne yazılacağını gösterir.

![Ayarlar sayfasında Yanıt taslağı yaz eyleminin isteği düzenleniyor](gorseller/tr-3-prompts.png)

İstekte kullanılabilen değişkenler:

| Değişken | Yerine yazılan |
| --- | --- |
| `{metin}` | Seçtiğin metin |
| `{dil}` | Hedef dil, başlangıçta Chrome'un kendi dili |
| `{dil2}` | Metin zaten hedef dildeyse kullanılacak dil |
| `{baslik}` | Sayfanın başlığı |
| `{adres}` | Sayfanın adresi |

## Tek sohbet ya da yenisi

Her eylemin Sohbet ayarı vardır: her seferinde yeni sohbet, öteki eylemlerle ortak sohbet ya da kapatsan da süren, yalnızca o eyleme ait bir sohbet. **Yeni sohbet** baştan başlatır. Yalnızca sohbetin adresi, tarayıcında saklanır.

## Kısayollar

| Tuşlar | Ne yapar |
| --- | --- |
| `Alt+Q` | Pencereyi açar |
| `Alt+W` | Seçili metni varsayılan eylemle hemen gönderir |
| Kendi tuşların | Ayarlar, Kısayollar bölümünden her eyleme ayrı tuş ata |

## Gizlilik

- Seçtiğin metin yalnızca bir eylem seçtiğinde ve yalnızca seçtiğin yapay zekâ sitesine gider.
- Eklentinin sunucusu yoktur. Metnin ve ayarların geliştiriciye gitmez.
- Eklenti ilk açılışta hangi bilgileri kullandığını gösterir ve kabul etmeden çalışmaz.
- Tüm sitelerde çalışma izni isteğe bağlıdır. Yalnızca ilk sağ tıkta açılan menü, seçim balonu ve eylem kısayolları için sorulur.

Tamamı [gizlilik politikasında](https://sdertli.github.io/StAI/gizlilik/).

## Dil

Arayüz İngilizce ve Türkçedir. Chrome Türkçeyse Türkçe, değilse İngilizce açılır. Ayarlardan değiştirebilirsin.

## Bu depo hakkında

Burada animasyonlu kullanım kılavuzu (her sürüm için bir klasör), gizlilik politikasının bir kopyası (`gizlilik/`) ve bu sayfadaki görseller durur. Eklentinin kaynak kodu burada değildir.

Yapay Zekaya Gönder bağımsız bir eklentidir. Adı geçen yapay zekâ hizmetleriyle bağlantısı yoktur, onlar tarafından onaylanmış ya da desteklenmiş değildir.
