<p align="center"><img src="gorseller/kapak.png" alt="TTL" width="100%"></p>

# TTL - Text to LLM

[English](README.md) | **Türkçe**

TTL bir Chrome eklentisidir. Herhangi bir web sayfasında metni seç, sağ tıkla, ne istediğini seç. TTL metni isteğinle birlikte yapay zekâ sayfasına yazar ve gönderir. Kopyalamak, sekme değiştirmek ya da API anahtarı gerekmez.

![Seçili metnin üstünde açılan TTL menüsü, Çevir seçili](gorseller/tr-1-menu.png)

**Kurulum:** TTL, Chrome Web Mağazası'nda incelemede. Yayınlanınca bağlantısı buraya eklenecek.

[Kullanım kılavuzu](https://sdertli.github.io/ttl/1.3/) | [Gizlilik politikası](https://zfdigital.com/ttl/gizlilik) | [Sorun bildir](https://github.com/sdertli/ttl/issues)

## Nasıl çalışır?

1. Herhangi bir sayfada metni seç.
2. Sağ tıkla, eylemi seç: Çevir, Özetle, Basitçe açıkla, Yazımı düzelt, Yanıt taslağı yaz ya da Doğruluğunu sorgula.
3. Yanıt, kendi hesabınla açılan yapay zekâ sayfasında gelir.

Chrome'un kendi menüsü için yeniden sağ tıkla.

## Aynı metni başka bir yapay zekâya gönder

Eylemler varsayılan yapay zekâna gider. İkinci bir görüş istersen yalnızca o metin için başkasını seç.

![Başka yapay zekâ ile alt menüsü, Claude ve Özetle seçili](gorseller/tr-2-other-ai.png)

ChatGPT, Claude, Gemini, Copilot, Grok, Perplexity, DeepSeek, Mistral ve Qwen ile çalışır. Listede olmayan bir sohbet sitesini adresini yazarak ekleyebilirsin.

## İsteğini o anda yaz

`Alt+Q` ile metni gör, 1-9 tuşlarıyla eylem seç ya da kendi isteğini yaz.

![Bir yazının yanında açılan TTL penceresi, seçili metin ve eylem listesi görünüyor](gorseller/tr-3-window.png)

## Eylemleri kendine göre düzenle

Her eylemin isteği, simgesi, kısayolu ve gideceği yapay zekâ ayrı ayarlanır. Sık kullandıklarını ana menüde, diğerlerini alt menüde tut. Ayarlar, kutuya tam olarak ne yazılacağını gösterir.

![Ayarlar sayfasında Yanıt taslağı yaz eyleminin isteği düzenleniyor](gorseller/tr-4-settings.png)

İstekte kullanılabilen değişkenler:

| Değişken | Yerine yazılan |
| --- | --- |
| `{metin}` | Seçtiğin metin |
| `{dil}` | Hedef dil, başlangıçta Chrome'un kendi dili |
| `{dil2}` | Metin zaten hedef dildeyse kullanılacak dil |
| `{baslik}` | Sayfanın başlığı |
| `{adres}` | Sayfanın adresi |

## Kısayollar

| Tuşlar | Ne yapar |
| --- | --- |
| `Alt+Q` | TTL penceresini açar |
| `Alt+W` | Seçili metni varsayılan eylemle hemen gönderir |
| Kendi tuşların | Ayarlar, Kısayollar bölümünden her eyleme ayrı tuş ata |

## Gizlilik

- Seçtiğin metin yalnızca bir eylem seçtiğinde ve yalnızca seçtiğin yapay zekâ sitesine gider.
- TTL'nin sunucusu yoktur. Metnin ve ayarların geliştiriciye gitmez.
- TTL ilk açılışta hangi bilgileri kullandığını gösterir ve kabul etmeden çalışmaz.
- Tüm sitelerde çalışma izni isteğe bağlıdır. Yalnızca ilk sağ tıkta açılan menü, seçim balonu ve eylem kısayolları için sorulur.

Tamamı [gizlilik politikasında](https://zfdigital.com/ttl/gizlilik).

## Dil

Arayüz İngilizce ve Türkçedir. Chrome Türkçeyse Türkçe, değilse İngilizce açılır. Ayarlardan değiştirebilirsin.

## Bu depo hakkında

Burada animasyonlu kullanım kılavuzu (`1.1/`, `1.3/`), gizlilik politikasının bir kopyası (`gizlilik/`) ve bu sayfadaki görseller durur. Eklentinin kaynak kodu burada değildir.

TTL bağımsız bir eklentidir. Adı geçen yapay zekâ hizmetleriyle bağlantısı yoktur, onlar tarafından onaylanmış ya da desteklenmiş değildir.
