# tr-utils

Türkçe projelerde sürekli yeniden yazılan küçük yardımcılar. Bağımlılık yok, tek dosya (`index.js`), testli.

```js
import { upper, lower, slugify, isTCKN, isIBAN, formatPhone } from './index.js';

upper('istanbul');                  // 'İSTANBUL'  (JS'in varsayılanı 'ISTANBUL' verir)
slugify('Çağrı Şükrü Öğüt');        // 'cagri-sukru-ogut'
isTCKN('10000000146');              // true  (kontrol basamakları doğrulanır)
isIBAN('TR33 0006 1005 1978 6457 8413 26'); // true (mod 97)
formatPhone('0532 123 45 67');      // '+90 532 123 45 67'
```

Test: `npm test` (Node 18+).

Not: Claude (Anthropic) yardımıyla geliştirildi; kod ve testler gözden geçirildi.
