/* AUREUM language engine — menus, buttons and messages in the person's own language.
   • English is the default and is never touched: with English selected nothing runs at all.
   • The chosen language is kept on this device (localStorage "aureum.lang") and is shared by the Back Office and the POS.
   • How it works: the screens are written in English. Every exact English phrase listed in the dictionary below is swapped for
     the chosen language — in text, placeholders, tooltips and aria-labels, including text the app adds later. A phrase that is
     NOT in the dictionary simply stays in English (never a wrong or machine-guessed word). To add a phrase: add one row to ROWS.
   • Each row is [English, es, fr, pt, de, it, pl, nl, sw, ar, tr, zh, ru] — the order of LANGS. Use {a} {b} {c} for numbers/words
     that change (templates). Add a "data-notranslate" attribute to any element whose text must never be translated. */
(function(root){
  'use strict';
  var LANGS = [
    ['en','English','English'], ['es','Español','Spanish'], ['fr','Français','French'], ['pt','Português','Portuguese'],
    ['de','Deutsch','German'], ['it','Italiano','Italian'], ['pl','Polski','Polish'], ['nl','Nederlands','Dutch'],
    ['sw','Kiswahili','Swahili'], ['ar','العربية','Arabic'], ['tr','Türkçe','Turkish'], ['zh','简体中文','Chinese (Simplified)'], ['ru','Русский','Russian']
  ];
  var LOCALE = { en:'en-US', es:'es', fr:'fr', pt:'pt', de:'de', it:'it', pl:'pl', nl:'nl', sw:'sw', ar:'ar', tr:'tr', zh:'zh-CN', ru:'ru' };
  var RTL = { ar:true };
  var KEY = 'aureum.lang';

  /* ---------------------------------------------------------------- dictionary: [en, es, fr, pt, de, it, pl, nl, sw, ar, tr, zh, ru] */
  var ROWS = [
    /* ---- sign in ---- */
    ['Sign In','Iniciar sesión','Se connecter','Entrar','Anmelden','Accedi','Zaloguj się','Inloggen','Ingia','تسجيل الدخول','Giriş yap','登录','Войти'],
    ['Create Business','Crear negocio','Créer l’entreprise','Criar negócio','Unternehmen erstellen','Crea attività','Utwórz firmę','Bedrijf aanmaken','Fungua biashara','إنشاء نشاط تجاري','İşletme oluştur','创建商户','Создать компанию'],
    ['Business name','Nombre del negocio','Nom de l’entreprise','Nome do negócio','Firmenname','Nome dell’attività','Nazwa firmy','Bedrijfsnaam','Jina la biashara','اسم النشاط التجاري','İşletme adı','商户名称','Название компании'],
    ['Your full name','Tu nombre completo','Votre nom complet','O seu nome completo','Ihr vollständiger Name','Il tuo nome completo','Twoje imię i nazwisko','Uw volledige naam','Jina lako kamili','اسمك الكامل','Adınız ve soyadınız','您的全名','Ваше полное имя'],
    ['Email','Correo electrónico','E-mail','E-mail','E-Mail','E-mail','Adres e-mail','E-mailadres','Barua pepe','البريد الإلكتروني','E-posta','电子邮箱','Электронная почта'],
    ['Password','Contraseña','Mot de passe','Palavra-passe','Passwort','Password','Hasło','Wachtwoord','Nenosiri','كلمة المرور','Parola','密码','Пароль'],
    ['Keep me signed in','Mantener la sesión iniciada','Rester connecté','Manter sessão iniciada','Angemeldet bleiben','Resta connesso','Zapamiętaj mnie','Ingelogd blijven','Nibaki nimeingia','تذكرني','Oturumum açık kalsın','保持登录状态','Запомнить меня'],
    ['Forgot password?','¿Olvidaste tu contraseña?','Mot de passe oublié ?','Esqueceu-se da palavra-passe?','Passwort vergessen?','Hai dimenticato la password?','Nie pamiętasz hasła?','Wachtwoord vergeten?','Umesahau nenosiri?','هل نسيت كلمة المرور؟','Parolanızı mı unuttunuz?','忘记密码？','Забыли пароль?'],
    ['← Back to sign in','← Volver a iniciar sesión','← Retour à la connexion','← Voltar ao início de sessão','← Zurück zur Anmeldung','← Torna all’accesso','← Wróć do logowania','← Terug naar inloggen','← Rudi kwenye kuingia','← العودة إلى تسجيل الدخول','← Girişe dön','← 返回登录','← Назад ко входу'],
    ['Sign in to manage your business.','Inicia sesión para gestionar tu negocio.','Connectez-vous pour gérer votre entreprise.','Inicie sessão para gerir o seu negócio.','Melden Sie sich an, um Ihr Unternehmen zu verwalten.','Accedi per gestire la tua attività.','Zaloguj się, aby zarządzać swoją firmą.','Log in om uw bedrijf te beheren.','Ingia ili kusimamia biashara yako.','سجّل الدخول لإدارة نشاطك التجاري.','İşletmenizi yönetmek için giriş yapın.','登录以管理您的业务。','Войдите, чтобы управлять своим бизнесом.'],
    ['Create your business account to start your 14-day free trial.','Crea tu cuenta de negocio para empezar tu prueba gratuita de 14 días.','Créez votre compte entreprise pour commencer votre essai gratuit de 14 jours.','Crie a sua conta de negócio para iniciar o seu teste gratuito de 14 dias.','Erstellen Sie Ihr Firmenkonto und starten Sie Ihre 14-tägige kostenlose Testphase.','Crea il tuo account aziendale per iniziare la prova gratuita di 14 giorni.','Utwórz konto firmowe, aby rozpocząć 14-dniowy bezpłatny okres próbny.','Maak uw bedrijfsaccount aan om uw gratis proefperiode van 14 dagen te starten.','Fungua akaunti ya biashara yako ili kuanza kipindi cha majaribio bila malipo cha siku 14.','أنشئ حساب نشاطك التجاري لبدء فترتك التجريبية المجانية لمدة 14 يومًا.','14 günlük ücretsiz denemenizi başlatmak için işletme hesabınızı oluşturun.','创建商户账户，开始 14 天免费试用。','Создайте аккаунт компании, чтобы начать 14-дневный бесплатный пробный период.'],
    ['Send reset link','Enviar enlace de restablecimiento','Envoyer le lien de réinitialisation','Enviar ligação de redefinição','Link zum Zurücksetzen senden','Invia il link di reimpostazione','Wyślij link do resetowania','Resetlink versturen','Tuma kiungo cha kuweka upya','إرسال رابط إعادة التعيين','Sıfırlama bağlantısı gönder','发送重置链接','Отправить ссылку для сброса'],
    ['Check your email','Revisa tu correo electrónico','Vérifiez votre e-mail','Verifique o seu e-mail','Prüfen Sie Ihre E-Mails','Controlla la tua e-mail','Sprawdź swoją skrzynkę e-mail','Controleer uw e-mail','Angalia barua pepe yako','تحقق من بريدك الإلكتروني','E-postanızı kontrol edin','请查收您的邮件','Проверьте свою почту'],
    ['Resend email','Reenviar correo','Renvoyer l’e-mail','Reenviar e-mail','E-Mail erneut senden','Invia di nuovo l’e-mail','Wyślij e-mail ponownie','E-mail opnieuw versturen','Tuma barua pepe tena','إعادة إرسال البريد','E-postayı yeniden gönder','重新发送邮件','Отправить письмо повторно'],
    ['Use a different email','Usar otro correo electrónico','Utiliser une autre adresse e-mail','Usar outro e-mail','Andere E-Mail verwenden','Usa un’altra e-mail','Użyj innego adresu e-mail','Een ander e-mailadres gebruiken','Tumia barua pepe nyingine','استخدام بريد إلكتروني آخر','Farklı bir e-posta kullan','使用其他邮箱','Использовать другой адрес'],
    ['Sign out','Cerrar sesión','Se déconnecter','Terminar sessão','Abmelden','Esci','Wyloguj się','Uitloggen','Toka','تسجيل الخروج','Çıkış yap','退出登录','Выйти'],
    ['Language','Idioma','Langue','Idioma','Sprache','Lingua','Język','Taal','Lugha','اللغة','Dil','语言','Язык'],
    ['Choose the language for menus, buttons and messages. It applies to this device, including the POS checkout opened here.','Elige el idioma de los menús, botones y mensajes. Se aplica a este dispositivo, incluida la caja (POS) abierta aquí.','Choisissez la langue des menus, des boutons et des messages. Elle s’applique à cet appareil, y compris à la caisse (POS) ouverte ici.','Escolha o idioma dos menus, botões e mensagens. Aplica-se a este dispositivo, incluindo a caixa (POS) aberta aqui.','Wählen Sie die Sprache für Menüs, Schaltflächen und Meldungen. Sie gilt für dieses Gerät, einschließlich der hier geöffneten Kasse (POS).','Scegli la lingua di menu, pulsanti e messaggi. Vale per questo dispositivo, compresa la cassa (POS) aperta qui.','Wybierz język menu, przycisków i komunikatów. Dotyczy to tego urządzenia, w tym kasy (POS) otwartej tutaj.','Kies de taal voor menu’s, knoppen en berichten. Dit geldt voor dit apparaat, inclusief de hier geopende kassa (POS).','Chagua lugha ya menyu, vitufe na ujumbe. Inatumika kwenye kifaa hiki, ikiwemo POS ya malipo iliyofunguliwa hapa.','اختر لغة القوائم والأزرار والرسائل. ينطبق ذلك على هذا الجهاز، بما في ذلك نقطة البيع (POS) المفتوحة هنا.','Menüler, düğmeler ve iletiler için dili seçin. Bu cihaz için geçerlidir; burada açılan POS kasası da buna dahildir.','选择菜单、按钮和提示信息的语言。适用于此设备，包括在此打开的收银台（POS）。','Выберите язык меню, кнопок и сообщений. Он применяется на этом устройстве, включая открытую здесь кассу (POS).'],
    /* ---- sidebar ---- */
    ['Viewing','Viendo','Affichage','A ver','Ansicht','Visualizzazione','Podgląd','Weergave','Unaangalia','العرض','Görüntülenen','当前查看','Просмотр'],
    ['All Shops','Todas las tiendas','Toutes les boutiques','Todas as lojas','Alle Geschäfte','Tutti i negozi','Wszystkie sklepy','Alle winkels','Maduka yote','جميع المتاجر','Tüm mağazalar','所有门店','Все магазины'],
    ['Overview','Resumen','Aperçu','Visão geral','Übersicht','Panoramica','Przegląd','Overzicht','Muhtasari','نظرة عامة','Genel bakış','概览','Обзор'],
    ['Dashboard','Panel','Tableau de bord','Painel','Dashboard','Dashboard','Pulpit','Dashboard','Dashibodi','لوحة التحكم','Gösterge paneli','仪表盘','Панель управления'],
    ['Sales by Product','Ventas por producto','Ventes par produit','Vendas por produto','Umsatz nach Produkt','Vendite per prodotto','Sprzedaż wg produktu','Verkoop per product','Mauzo kwa bidhaa','المبيعات حسب المنتج','Ürüne göre satışlar','按商品销售','Продажи по товарам'],
    ['Receipts','Recibos','Reçus','Recibos','Belege','Scontrini','Paragony','Bonnen','Risiti','الإيصالات','Fişler','收据','Чеки'],
    ['Inventory Management','Gestión de inventario','Gestion des stocks','Gestão de inventário','Bestandsverwaltung','Gestione magazzino','Zarządzanie magazynem','Voorraadbeheer','Usimamizi wa bidhaa za ghalani','إدارة المخزون','Stok yönetimi','库存管理','Управление запасами'],
    ['Products','Productos','Produits','Produtos','Produkte','Prodotti','Produkty','Producten','Bidhaa','المنتجات','Ürünler','商品','Товары'],
    ['Purchase Orders','Órdenes de compra','Bons de commande','Ordens de compra','Bestellungen','Ordini d’acquisto','Zamówienia zakupu','Inkooporders','Oda za ununuzi','أوامر الشراء','Satın alma siparişleri','采购订单','Заказы поставщикам'],
    ['Goods Received','Mercancía recibida','Marchandises reçues','Mercadoria recebida','Wareneingang','Merce ricevuta','Przyjęcia towaru','Goederenontvangst','Bidhaa zilizopokelewa','البضائع المستلمة','Teslim alınan mallar','收货','Поступление товара'],
    ['Stock Adjustments','Ajustes de inventario','Ajustements de stock','Ajustes de stock','Bestandskorrekturen','Rettifiche di magazzino','Korekty stanów','Voorraadcorrecties','Marekebisho ya hisa','تسويات المخزون','Stok düzeltmeleri','库存调整','Корректировки запасов'],
    ['Transfer of Goods','Transferencia de mercancía','Transfert de marchandises','Transferência de mercadoria','Warenumlagerung','Trasferimento merci','Przesunięcia towaru','Goederenoverdracht','Uhamisho wa bidhaa','نقل البضائع','Mal transferi','货物调拨','Перемещение товара'],
    ['People','Personas','Personnes','Pessoas','Personen','Persone','Osoby','Personen','Watu','الأشخاص','Kişiler','人员','Люди'],
    ['Employees','Empleados','Employés','Funcionários','Mitarbeiter','Dipendenti','Pracownicy','Medewerkers','Wafanyakazi','الموظفون','Çalışanlar','员工','Сотрудники'],
    ['Suppliers','Proveedores','Fournisseurs','Fornecedores','Lieferanten','Fornitori','Dostawcy','Leveranciers','Wasambazaji','الموردون','Tedarikçiler','供应商','Поставщики'],
    ['Customers','Clientes','Clients','Clientes','Kunden','Clienti','Klienci','Klanten','Wateja','العملاء','Müşteriler','客户','Клиенты'],
    ['Insights','Análisis','Analyses','Análises','Auswertungen','Analisi','Analizy','Inzichten','Uchambuzi','التحليلات','Analizler','数据分析','Аналитика'],
    ['Accounting','Contabilidad','Comptabilité','Contabilidade','Buchhaltung','Contabilità','Księgowość','Boekhouding','Uhasibu','المحاسبة','Muhasebe','会计','Бухгалтерия'],
    ['Reports','Informes','Rapports','Relatórios','Berichte','Report','Raporty','Rapporten','Ripoti','التقارير','Raporlar','报表','Отчёты'],
    ['Billing & Subscription','Facturación y suscripción','Facturation et abonnement','Faturação e subscrição','Abrechnung & Abonnement','Fatturazione e abbonamento','Rozliczenia i subskrypcja','Facturatie & abonnement','Malipo na usajili','الفوترة والاشتراك','Faturalandırma ve abonelik','账单与订阅','Оплата и подписка'],
    ['Settings','Ajustes','Paramètres','Definições','Einstellungen','Impostazioni','Ustawienia','Instellingen','Mipangilio','الإعدادات','Ayarlar','设置','Настройки'],
    ['Synced','Sincronizado','Synchronisé','Sincronizado','Synchronisiert','Sincronizzato','Zsynchronizowano','Gesynchroniseerd','Imesawazishwa','تمت المزامنة','Senkronize edildi','已同步','Синхронизировано'],
    ['Help & support','Ayuda y soporte','Aide et assistance','Ajuda e suporte','Hilfe & Support','Aiuto e assistenza','Pomoc i wsparcie','Hulp & ondersteuning','Msaada na usaidizi','المساعدة والدعم','Yardım ve destek','帮助与支持','Помощь и поддержка'],
    /* ---- dashboard ---- */
    ['Welcome back — here\'s how Aureum is performing.','Te damos la bienvenida de nuevo: así le va a Aureum.','Bon retour — voici les performances d’Aureum.','Bem-vindo de volta — veja como está o desempenho da Aureum.','Willkommen zurück – so läuft es bei Aureum.','Bentornato: ecco l’andamento di Aureum.','Witaj ponownie — oto wyniki Aureum.','Welkom terug — zo presteert Aureum.','Karibu tena — hivi ndivyo Aureum inavyofanya.','مرحبًا بعودتك — إليك أداء Aureum.','Tekrar hoş geldiniz — Aureum’un performansı şöyle.','欢迎回来——这是 Aureum 的经营情况。','С возвращением — вот как идут дела у Aureum.'],
    ['Today','Hoy','Aujourd’hui','Hoje','Heute','Oggi','Dzisiaj','Vandaag','Leo','اليوم','Bugün','今天','Сегодня'],
    ['Yesterday','Ayer','Hier','Ontem','Gestern','Ieri','Wczoraj','Gisteren','Jana','أمس','Dün','昨天','Вчера'],
    ['Last 7 days','Últimos 7 días','7 derniers jours','Últimos 7 dias','Letzte 7 Tage','Ultimi 7 giorni','Ostatnie 7 dni','Laatste 7 dagen','Siku 7 zilizopita','آخر 7 أيام','Son 7 gün','最近 7 天','Последние 7 дней'],
    ['Last 30 days','Últimos 30 días','30 derniers jours','Últimos 30 dias','Letzte 30 Tage','Ultimi 30 giorni','Ostatnie 30 dni','Laatste 30 dagen','Siku 30 zilizopita','آخر 30 يومًا','Son 30 gün','最近 30 天','Последние 30 дней'],
    ['This month','Este mes','Ce mois-ci','Este mês','Dieser Monat','Questo mese','Ten miesiąc','Deze maand','Mwezi huu','هذا الشهر','Bu ay','本月','Этот месяц'],
    ['Custom range','Rango personalizado','Période personnalisée','Intervalo personalizado','Benutzerdefinierter Zeitraum','Intervallo personalizzato','Zakres niestandardowy','Aangepast bereik','Kipindi maalum','نطاق مخصص','Özel aralık','自定义范围','Произвольный период'],
    ['Start date','Fecha de inicio','Date de début','Data de início','Startdatum','Data di inizio','Data początkowa','Startdatum','Tarehe ya kuanza','تاريخ البدء','Başlangıç tarihi','开始日期','Дата начала'],
    ['End date','Fecha de fin','Date de fin','Data de fim','Enddatum','Data di fine','Data końcowa','Einddatum','Tarehe ya kumalizia','تاريخ الانتهاء','Bitiş tarihi','结束日期','Дата окончания'],
    ['Apply','Aplicar','Appliquer','Aplicar','Anwenden','Applica','Zastosuj','Toepassen','Tekeleza','تطبيق','Uygula','应用','Применить'],
    ['Gross Sales','Ventas brutas','Ventes brutes','Vendas brutas','Bruttoumsatz','Vendite lorde','Sprzedaż brutto','Brutoomzet','Mauzo ya jumla','إجمالي المبيعات','Brüt satışlar','销售总额','Валовые продажи'],
    ['Net Sales','Ventas netas','Ventes nettes','Vendas líquidas','Nettoumsatz','Vendite nette','Sprzedaż netto','Nettoomzet','Mauzo halisi','صافي المبيعات','Net satışlar','销售净额','Чистые продажи'],
    ['Cost of Sales','Costo de ventas','Coût des ventes','Custo das vendas','Warenkosten','Costo del venduto','Koszt sprzedanych towarów','Kostprijs van de omzet','Gharama ya mauzo','تكلفة المبيعات','Satışların maliyeti','销售成本','Себестоимость продаж'],
    ['Gross Profit','Beneficio bruto','Marge brute','Lucro bruto','Bruttogewinn','Utile lordo','Zysk brutto','Brutowinst','Faida ya jumla','إجمالي الربح','Brüt kâr','毛利润','Валовая прибыль'],
    ['Alerts','Alertas','Alertes','Alertas','Hinweise','Avvisi','Alerty','Meldingen','Arifa','التنبيهات','Uyarılar','提醒','Оповещения'],
    ['Things that need attention right now','Cosas que requieren atención ahora mismo','Ce qui demande votre attention maintenant','O que precisa de atenção agora','Was jetzt Aufmerksamkeit braucht','Cosa richiede attenzione adesso','Sprawy wymagające teraz uwagi','Wat nu aandacht nodig heeft','Mambo yanayohitaji umakini sasa hivi','أمور تحتاج إلى اهتمامك الآن','Şu anda ilgilenmeniz gerekenler','当前需要关注的事项','Что требует внимания прямо сейчас'],
    ['Sales Summary','Resumen de ventas','Résumé des ventes','Resumo de vendas','Umsatzübersicht','Riepilogo vendite','Podsumowanie sprzedaży','Verkoopoverzicht','Muhtasari wa mauzo','ملخص المبيعات','Satış özeti','销售概览','Сводка продаж'],
    ['Net sales vs. gross profit, {a}','Ventas netas frente a beneficio bruto, {a}','Ventes nettes et marge brute, {a}','Vendas líquidas vs. lucro bruto, {a}','Nettoumsatz vs. Bruttogewinn, {a}','Vendite nette e utile lordo, {a}','Sprzedaż netto a zysk brutto, {a}','Nettoomzet versus brutowinst, {a}','Mauzo halisi dhidi ya faida ya jumla, {a}','صافي المبيعات مقابل إجمالي الربح، {a}','Net satışlar ve brüt kâr, {a}','净销售额与毛利润，{a}','Чистые продажи и валовая прибыль, {a}'],
    ['Net sales','Ventas netas','Ventes nettes','Vendas líquidas','Nettoumsatz','Vendite nette','Sprzedaż netto','Nettoomzet','Mauzo halisi','صافي المبيعات','Net satışlar','销售净额','Чистые продажи'],
    ['Gross profit','Beneficio bruto','Marge brute','Lucro bruto','Bruttogewinn','Utile lordo','Zysk brutto','Brutowinst','Faida ya jumla','إجمالي الربح','Brüt kâr','毛利润','Валовая прибыль'],
    ['No sales in this period','No hay ventas en este período','Aucune vente sur cette période','Sem vendas neste período','Keine Umsätze in diesem Zeitraum','Nessuna vendita in questo periodo','Brak sprzedaży w tym okresie','Geen verkopen in deze periode','Hakuna mauzo katika kipindi hiki','لا توجد مبيعات في هذه الفترة','Bu dönemde satış yok','此期间没有销售','За этот период продаж нет'],
    ['Sales by Payment Type','Ventas por tipo de pago','Ventes par mode de paiement','Vendas por tipo de pagamento','Umsatz nach Zahlungsart','Vendite per tipo di pagamento','Sprzedaż wg formy płatności','Verkoop per betaalmethode','Mauzo kwa aina ya malipo','المبيعات حسب نوع الدفع','Ödeme türüne göre satışlar','按支付方式销售','Продажи по способу оплаты'],
    ['Share of receipts','Proporción de recibos','Part des reçus','Proporção dos recibos','Anteil der Belege','Quota degli scontrini','Udział paragonów','Aandeel van de bonnen','Sehemu ya risiti','حصة الإيصالات','Fişlerin payı','收据占比','Доля чеков'],
    ['Total','Total','Total','Total','Gesamt','Totale','Razem','Totaal','Jumla','الإجمالي','Toplam','合计','Итого'],
    ['Other products','Otros productos','Autres produits','Outros produtos','Andere Produkte','Altri prodotti','Pozostałe produkty','Overige producten','Bidhaa nyingine','منتجات أخرى','Diğer ürünler','其他商品','Прочие товары'],
    /* ---- common buttons ---- */
    ['Cancel','Cancelar','Annuler','Cancelar','Abbrechen','Annulla','Anuluj','Annuleren','Ghairi','إلغاء','İptal','取消','Отмена'],
    ['Save','Guardar','Enregistrer','Guardar','Speichern','Salva','Zapisz','Opslaan','Hifadhi','حفظ','Kaydet','保存','Сохранить'],
    ['Close','Cerrar','Fermer','Fechar','Schließen','Chiudi','Zamknij','Sluiten','Funga','إغلاق','Kapat','关闭','Закрыть'],
    ['Done','Hecho','Terminé','Concluído','Fertig','Fatto','Gotowe','Klaar','Imekamilika','تم','Tamam','完成','Готово'],
    ['Back','Atrás','Retour','Voltar','Zurück','Indietro','Wstecz','Terug','Rudi nyuma','رجوع','Geri','返回','Назад'],
    ['Continue','Continuar','Continuer','Continuar','Weiter','Continua','Dalej','Doorgaan','Endelea','متابعة','Devam','继续','Продолжить'],
    ['Search','Buscar','Rechercher','Pesquisar','Suchen','Cerca','Szukaj','Zoeken','Tafuta','بحث','Ara','搜索','Поиск'],
    ['Search products by name…','Buscar productos por nombre…','Rechercher des produits par nom…','Pesquisar produtos por nome…','Produkte nach Namen suchen …','Cerca prodotti per nome…','Szukaj produktów po nazwie…','Zoek producten op naam…','Tafuta bidhaa kwa jina…','ابحث عن المنتجات بالاسم…','Ürünleri ada göre ara…','按名称搜索商品…','Поиск товаров по названию…'],
    ['Search products…','Buscar productos…','Rechercher des produits…','Pesquisar produtos…','Produkte suchen …','Cerca prodotti…','Szukaj produktów…','Zoek producten…','Tafuta bidhaa…','ابحث عن المنتجات…','Ürün ara…','搜索商品…','Поиск товаров…'],
    ['Clear search','Borrar búsqueda','Effacer la recherche','Limpar pesquisa','Suche löschen','Cancella ricerca','Wyczyść wyszukiwanie','Zoekopdracht wissen','Futa utafutaji','مسح البحث','Aramayı temizle','清除搜索','Очистить поиск'],
    ['Print','Imprimir','Imprimer','Imprimir','Drucken','Stampa','Drukuj','Afdrukken','Chapisha','طباعة','Yazdır','打印','Печать'],
    ['Rows per page','Filas por página','Lignes par page','Linhas por página','Zeilen pro Seite','Righe per pagina','Wiersze na stronę','Rijen per pagina','Safu kwa ukurasa','الصفوف في الصفحة','Sayfa başına satır','每页行数','Строк на странице'],
    ['Page {a} of {b}','Página {a} de {b}','Page {a} sur {b}','Página {a} de {b}','Seite {a} von {b}','Pagina {a} di {b}','Strona {a} z {b}','Pagina {a} van {b}','Ukurasa wa {a} kati ya {b}','الصفحة {a} من {b}','Sayfa {a} / {b}','第 {a} 页，共 {b} 页','Страница {a} из {b}'],
    ['Showing {a}–{b} of {c}','Mostrando {a}–{b} de {c}','Affichage de {a} à {b} sur {c}','A mostrar {a}–{b} de {c}','{a}–{b} von {c} angezeigt','Visualizzati {a}–{b} di {c}','Wyświetlono {a}–{b} z {c}','{a}–{b} van {c} weergegeven','Inaonyesha {a}–{b} kati ya {c}','عرض {a}–{b} من {c}','{c} kayıttan {a}–{b} gösteriliyor','显示第 {a}–{b} 条，共 {c} 条','Показано {a}–{b} из {c}'],
    ['Fix names','Corregir nombres','Corriger les noms','Corrigir nomes','Namen korrigieren','Correggi nomi','Popraw nazwy','Namen corrigeren','Rekebisha majina','تصحيح الأسماء','Adları düzelt','修正名称','Исправить названия'],
    ['Possible duplicates','Posibles duplicados','Doublons possibles','Possíveis duplicados','Mögliche Duplikate','Possibili duplicati','Możliwe duplikaty','Mogelijke dubbele items','Huenda zimejirudia','تكرارات محتملة','Olası kopyalar','可能的重复项','Возможные дубликаты'],
    /* ---- shift, receipts, refunds (POS and Back Office) ---- */
    ['Shift','Turno','Service','Turno','Schicht','Turno','Zmiana','Dienst','Zamu','الوردية','Vardiya','班次','Смена'],
    ['Print summary','Imprimir resumen','Imprimer le résumé','Imprimir resumo','Zusammenfassung drucken','Stampa riepilogo','Drukuj podsumowanie','Samenvatting afdrukken','Chapisha muhtasari','طباعة الملخص','Özeti yazdır','打印摘要','Печать сводки'],
    ['Close my shift…','Cerrar mi turno…','Clôturer mon service…','Fechar o meu turno…','Meine Schicht beenden …','Chiudi il mio turno…','Zamknij moją zmianę…','Mijn dienst afsluiten…','Funga zamu yangu…','إغلاق ورديتي…','Vardiyamı kapat…','结束我的班次…','Закрыть мою смену…'],
    ['Close Shift','Cerrar turno','Clôturer le service','Fechar turno','Schicht beenden','Chiudi turno','Zamknij zmianę','Dienst afsluiten','Funga zamu','إغلاق الوردية','Vardiyayı kapat','结束班次','Закрыть смену'],
    ['Close shift','Cerrar turno','Clôturer le service','Fechar turno','Schicht beenden','Chiudi turno','Zamknij zmianę','Dienst afsluiten','Funga zamu','إغلاق الوردية','Vardiyayı kapat','结束班次','Закрыть смену'],
    ['Shift closed','Turno cerrado','Service clôturé','Turno fechado','Schicht beendet','Turno chiuso','Zmiana zamknięta','Dienst afgesloten','Zamu imefungwa','تم إغلاق الوردية','Vardiya kapatıldı','班次已结束','Смена закрыта'],
    ['Closed shifts','Turnos cerrados','Services clôturés','Turnos fechados','Beendete Schichten','Turni chiusi','Zamknięte zmiany','Afgesloten diensten','Zamu zilizofungwa','الورديات المغلقة','Kapatılan vardiyalar','已结束的班次','Закрытые смены'],
    ['Print report','Imprimir informe','Imprimer le rapport','Imprimir relatório','Bericht drucken','Stampa report','Drukuj raport','Rapport afdrukken','Chapisha ripoti','طباعة التقرير','Raporu yazdır','打印报表','Печать отчёта'],
    ['Sign out — my shift stays open','Cerrar sesión: mi turno sigue abierto','Se déconnecter — mon service reste ouvert','Terminar sessão — o meu turno continua aberto','Abmelden – meine Schicht bleibt offen','Esci — il mio turno resta aperto','Wyloguj się — moja zmiana pozostaje otwarta','Uitloggen — mijn dienst blijft open','Toka — zamu yangu inabaki wazi','تسجيل الخروج — تبقى ورديتي مفتوحة','Çıkış yap — vardiyam açık kalır','退出登录——我的班次保持开启','Выйти — моя смена остаётся открытой'],
    ['Authorised by','Autorizado por','Autorisé par','Autorizado por','Autorisiert von','Autorizzato da','Autoryzował','Geautoriseerd door','Imeidhinishwa na','تم التفويض بواسطة','Yetkilendiren','授权人','Подтверждено'],
    ['Their PIN','Su PIN','Son code PIN','O PIN dele','Deren PIN','Il suo PIN','PIN tej osoby','Hun pincode','PIN yao','الرقم السري الخاص بهم','PIN’leri','对方的 PIN 码','Их PIN-код'],
    ['PIN','PIN','Code PIN','PIN','PIN','PIN','PIN','Pincode','PIN','الرقم السري','PIN','PIN 码','PIN-код'],
    ['Opening float','Fondo inicial','Fond de caisse initial','Fundo de caixa inicial','Anfangsbestand','Fondo cassa iniziale','Kwota początkowa w kasie','Beginsaldo kassa','Fedha ya kuanzia','رصيد الافتتاح','Açılış kasası','备用金','Начальный остаток в кассе'],
    ['Expected cash in drawer','Efectivo esperado en caja','Espèces attendues en caisse','Dinheiro esperado na caixa','Erwartetes Bargeld in der Kasse','Contanti attesi nel cassetto','Oczekiwana gotówka w kasie','Verwacht contant geld in de kassa','Fedha taslimu inayotarajiwa kwenye droo','النقد المتوقع في الدرج','Çekmecedeki beklenen nakit','钱箱应有现金','Ожидаемая наличность в кассе'],
    ['Cash drawer','Caja registradora','Tiroir-caisse','Gaveta de caixa','Kassenschublade','Cassetto','Szuflada kasowa','Kassalade','Droo ya fedha','درج النقد','Kasa çekmecesi','钱箱','Денежный ящик'],
    ['Actual cash counted','Efectivo contado real','Espèces réellement comptées','Dinheiro real contado','Gezähltes Bargeld','Contanti effettivamente contati','Faktycznie policzona gotówka','Werkelijk geteld contant geld','Fedha taslimu halisi iliyohesabiwa','النقد الفعلي المعدود','Sayılan gerçek nakit','实际清点现金','Фактически подсчитанная наличность'],
    ['Difference','Diferencia','Écart','Diferença','Differenz','Differenza','Różnica','Verschil','Tofauti','الفرق','Fark','差额','Разница'],
    ['Balanced ✓','Cuadrado ✓','Équilibré ✓','Equilibrado ✓','Ausgeglichen ✓','In pari ✓','Zgodne ✓','In balans ✓','Inalingana ✓','متوازن ✓','Dengede ✓','账实相符 ✓','Сходится ✓'],
    ['Sales summary','Resumen de ventas','Résumé des ventes','Resumo de vendas','Verkaufsübersicht','Riepilogo vendite','Podsumowanie sprzedaży','Verkoopoverzicht','Muhtasari wa mauzo','ملخص المبيعات','Satış özeti','销售汇总','Сводка продаж'],
    ['Gross sales','Ventas brutas','Ventes brutes','Vendas brutas','Bruttoumsatz','Vendite lorde','Sprzedaż brutto','Brutoomzet','Mauzo ya jumla','إجمالي المبيعات','Brüt satışlar','销售总额','Валовые продажи'],
    ['Refunds','Reembolsos','Remboursements','Reembolsos','Rückerstattungen','Rimborsi','Zwroty','Terugbetalingen','Marejesho ya pesa','المبالغ المستردة','İadeler','退款','Возвраты'],
    ['Discounts','Descuentos','Remises','Descontos','Rabatte','Sconti','Rabaty','Kortingen','Punguzo','الخصومات','İndirimler','折扣','Скидки'],
    ['Cash','Efectivo','Espèces','Dinheiro','Bargeld','Contanti','Gotówka','Contant','Pesa taslimu','نقدًا','Nakit','现金','Наличные'],
    ['Card','Tarjeta','Carte','Cartão','Karte','Carta','Karta','Kaart','Kadi','بطاقة','Kart','银行卡','Карта'],
    ['Mobile','Móvil','Mobile','Telemóvel','Mobil','Mobile','Mobilna','Mobiel','Simu','الهاتف المحمول','Mobil','移动支付','Мобильный платёж'],
    ['Other','Otro','Autre','Outro','Sonstige','Altro','Inne','Overig','Nyingine','أخرى','Diğer','其他','Прочее'],
    ['Number of sales','Número de ventas','Nombre de ventes','Número de vendas','Anzahl der Verkäufe','Numero di vendite','Liczba sprzedaży','Aantal verkopen','Idadi ya mauzo','عدد المبيعات','Satış sayısı','销售笔数','Количество продаж'],
    ['Note (optional)','Nota (opcional)','Note (facultatif)','Nota (opcional)','Notiz (optional)','Nota (facoltativa)','Notatka (opcjonalnie)','Notitie (optioneel)','Maelezo (si lazima)','ملاحظة (اختياري)','Not (isteğe bağlı)','备注（可选）','Примечание (необязательно)'],
    ['Reason (optional)','Motivo (opcional)','Motif (facultatif)','Motivo (opcional)','Grund (optional)','Motivo (facoltativo)','Powód (opcjonalnie)','Reden (optioneel)','Sababu (si lazima)','السبب (اختياري)','Neden (isteğe bağlı)','原因（可选）','Причина (необязательно)'],
    ['Receipt','Recibo','Reçu','Recibo','Beleg','Scontrino','Paragon','Bon','Risiti','إيصال','Fiş','收据','Чек'],
    ['Refund receipt','Recibo de reembolso','Reçu de remboursement','Recibo de reembolso','Rückerstattungsbeleg','Scontrino di rimborso','Paragon zwrotu','Terugbetalingsbon','Risiti ya marejesho','إيصال استرداد','İade fişi','退款收据','Чек возврата'],
    ['Print Receipt','Imprimir recibo','Imprimer le reçu','Imprimir recibo','Beleg drucken','Stampa scontrino','Drukuj paragon','Bon afdrukken','Chapisha risiti','طباعة الإيصال','Fişi yazdır','打印收据','Печать чека'],
    ['Sale Complete','Venta completada','Vente terminée','Venda concluída','Verkauf abgeschlossen','Vendita completata','Sprzedaż zakończona','Verkoop voltooid','Mauzo yamekamilika','اكتمل البيع','Satış tamamlandı','销售完成','Продажа завершена'],
    ['New Sale','Nueva venta','Nouvelle vente','Nova venda','Neuer Verkauf','Nuova vendita','Nowa sprzedaż','Nieuwe verkoop','Mauzo mapya','عملية بيع جديدة','Yeni satış','新销售','Новая продажа'],
    ['Today\'s Sales','Ventas de hoy','Ventes du jour','Vendas de hoje','Heutige Verkäufe','Vendite di oggi','Dzisiejsza sprzedaż','Verkopen van vandaag','Mauzo ya leo','مبيعات اليوم','Bugünkü satışlar','今日销售','Продажи за сегодня'],
    ['Not synced','No sincronizado','Non synchronisé','Não sincronizado','Nicht synchronisiert','Non sincronizzato','Niezsynchronizowano','Niet gesynchroniseerd','Haijasawazishwa','لم تتم المزامنة','Senkronize edilmedi','未同步','Не синхронизировано'],
    ['Sync now','Sincronizar ahora','Synchroniser maintenant','Sincronizar agora','Jetzt synchronisieren','Sincronizza ora','Synchronizuj teraz','Nu synchroniseren','Sawazisha sasa','المزامنة الآن','Şimdi senkronize et','立即同步','Синхронизировать'],
    ['Refund items…','Reembolsar artículos…','Rembourser des articles…','Reembolsar artigos…','Artikel erstatten …','Rimborsa articoli…','Zwróć pozycje…','Artikelen terugbetalen…','Rejesha pesa za bidhaa…','استرداد الأصناف…','Ürünleri iade et…','退款商品…','Вернуть товары…'],
    ['Select everything left','Seleccionar todo lo que queda','Sélectionner tout le reste','Selecionar tudo o que resta','Alles Verbleibende auswählen','Seleziona tutto il rimanente','Zaznacz wszystko, co pozostało','Alles wat over is selecteren','Chagua vilivyobaki vyote','تحديد كل المتبقي','Kalan her şeyi seç','选择全部剩余商品','Выбрать всё оставшееся'],
    ['Refunded','Reembolsado','Remboursé','Reembolsado','Erstattet','Rimborsato','Zwrócono','Terugbetaald','Imerejeshwa','تم الاسترداد','İade edildi','已退款','Возвращено'],
    ['Partly refunded','Reembolsado parcialmente','Partiellement remboursé','Parcialmente reembolsado','Teilweise erstattet','Rimborsato in parte','Częściowo zwrócono','Gedeeltelijk terugbetaald','Imerejeshwa kwa sehemu','تم الاسترداد جزئيًا','Kısmen iade edildi','部分退款','Возвращено частично'],
    ['All receipts','Todos los recibos','Tous les reçus','Todos os recibos','Alle Belege','Tutti gli scontrini','Wszystkie paragony','Alle bonnen','Risiti zote','جميع الإيصالات','Tüm fişler','全部收据','Все чеки'],
    ['Receipt number','Número de recibo','Numéro de reçu','Número do recibo','Belegnummer','Numero scontrino','Numer paragonu','Bonnummer','Namba ya risiti','رقم الإيصال','Fiş numarası','收据编号','Номер чека'],
    ['From','Desde','Du','De','Von','Da','Od','Van','Kuanzia','من','Başlangıç','从','С'],
    ['To','Hasta','Au','Até','Bis','A','Do','Tot','Hadi','إلى','Bitiş','至','По'],
    ['Nothing matches your search.','Nada coincide con tu búsqueda.','Aucun résultat ne correspond à votre recherche.','Nada corresponde à sua pesquisa.','Keine Treffer für Ihre Suche.','Nessun risultato corrisponde alla ricerca.','Brak wyników pasujących do wyszukiwania.','Niets komt overeen met uw zoekopdracht.','Hakuna kinacholingana na utafutaji wako.','لا شيء يطابق بحثك.','Aramanızla eşleşen sonuç yok.','没有符合搜索条件的结果。','По вашему запросу ничего не найдено.'],
    ['Tap to view the full receipt','Toca para ver el recibo completo','Touchez pour voir le reçu complet','Toque para ver o recibo completo','Tippen, um den vollständigen Beleg anzuzeigen','Tocca per vedere lo scontrino completo','Dotknij, aby zobaczyć cały paragon','Tik om de volledige bon te bekijken','Gusa kuona risiti kamili','اضغط لعرض الإيصال كاملًا','Fişin tamamını görmek için dokunun','点击查看完整收据','Нажмите, чтобы открыть чек полностью'],
    /* ---- settings tabs ---- */
    ['Business Profile','Perfil del negocio','Profil de l’entreprise','Perfil do negócio','Firmenprofil','Profilo aziendale','Profil firmy','Bedrijfsprofiel','Wasifu wa biashara','الملف التجاري','İşletme profili','商户资料','Профиль компании'],
    ['Stores','Tiendas','Boutiques','Lojas','Geschäfte','Negozi','Sklepy','Winkels','Maduka','المتاجر','Mağazalar','门店','Магазины'],
    ['POS Devices','Dispositivos POS','Appareils POS','Dispositivos POS','POS-Geräte','Dispositivi POS','Urządzenia POS','POS-apparaten','Vifaa vya POS','أجهزة نقاط البيع','POS cihazları','POS 设备','Устройства POS'],
    ['Taxes','Impuestos','Taxes','Impostos','Steuern','Imposte','Podatki','Belastingen','Kodi','الضرائب','Vergiler','税费','Налоги'],
    ['Payment Methods','Métodos de pago','Modes de paiement','Métodos de pagamento','Zahlungsarten','Metodi di pagamento','Metody płatności','Betaalmethoden','Njia za malipo','طرق الدفع','Ödeme yöntemleri','支付方式','Способы оплаты'],
    ['Notifications','Notificaciones','Notifications','Notificações','Benachrichtigungen','Notifiche','Powiadomienia','Meldingen','Arifa','الإشعارات','Bildirimler','通知','Уведомления'],
    ['Users & Permissions','Usuarios y permisos','Utilisateurs et autorisations','Utilizadores e permissões','Benutzer & Berechtigungen','Utenti e autorizzazioni','Użytkownicy i uprawnienia','Gebruikers & machtigingen','Watumiaji na ruhusa','المستخدمون والأذونات','Kullanıcılar ve izinler','用户与权限','Пользователи и права'],
    ['Fiscalisation','Fiscalización','Fiscalisation','Fiscalização','Fiskalisierung','Fiscalizzazione','Fiskalizacja','Fiscalisatie','Ufuataji wa kodi (fiscalisation)','الإقرار الضريبي المالي','Mali mühür (fiskalizasyon)','税务认证','Фискализация'],
    ['Help & FAQ','Ayuda y preguntas frecuentes','Aide et FAQ','Ajuda e perguntas frequentes','Hilfe & FAQ','Aiuto e FAQ','Pomoc i FAQ','Hulp & veelgestelde vragen','Msaada na maswali yanayoulizwa mara kwa mara','المساعدة والأسئلة الشائعة','Yardım ve SSS','帮助与常见问题','Помощь и FAQ']
  ];

  /* ---------------------------------------------------------------- engine */
  var MAP = {}, TEMPLATES = [], i, j;
  (function build(){
    for(i = 0; i < ROWS.length; i++){
      var row = ROWS[i];
      for(j = 1; j < LANGS.length; j++){
        var code = LANGS[j][0]; MAP[code] = MAP[code] || {};
        if(/\{[a-z]\}/.test(row[0])){
          var names = [], re = '^' + row[0].replace(/[.*+?^$()|[\]\\]/g, '\\$&').replace(/\{([a-z])\}/g, function(_, n){ names.push(n); return '(.+?)'; }) + '$';
          TEMPLATES.push({ code: code, re: new RegExp(re), names: names, to: row[j] });
        } else MAP[code][row[0]] = row[j];
      }
    }
  })();

  var current = 'en', observer = null, applying = false, listeners = [];
  var ORIG = (typeof WeakMap !== 'undefined') ? new WeakMap() : null;       // text node → its English text
  var ATTRS = ['placeholder', 'title', 'aria-label', 'alt'];

  function lookup(text, code){
    var m = MAP[code]; if(!m) return null;
    if(Object.prototype.hasOwnProperty.call(m, text)) return m[text];
    for(var k = 0; k < TEMPLATES.length; k++){
      var t = TEMPLATES[k]; if(t.code !== code) continue;
      var r = t.re.exec(text); if(!r) continue;
      var out = t.to;
      for(var n = 0; n < t.names.length; n++){ var part = r[n + 1], tr = lookup(part, code); out = out.split('{' + t.names[n] + '}').join(tr == null ? part : tr); }
      return out;
    }
    return null;
  }
  /* translate one English phrase (whitespace around it is kept); unknown phrases come back unchanged */
  function t(text, code){
    code = code || current; if(code === 'en' || text == null) return text;
    var s = String(text), lead = s.match(/^\s*/)[0], trail = s.match(/\s*$/)[0], core = s.trim();
    if(!core) return s;
    var r = lookup(core, code);
    return r == null ? s : lead + r + trail;
  }
  function skip(el){
    if(!el || el.nodeType !== 1) return false;
    var tag = el.tagName; if(tag === 'SCRIPT' || tag === 'STYLE' || tag === 'TEXTAREA' || tag === 'CODE' || tag === 'PRE' || tag === 'NOSCRIPT') return true;
    return !!(el.closest && el.closest('[data-notranslate]'));
  }
  function doText(node){
    var parent = node.parentNode; if(!parent || skip(parent)) return;
    var cur = node.nodeValue, orig = ORIG.get(node);
    if(orig && cur === orig.out) return;                 // this is our own translation: leave it
    var out = t(cur, current);                           // new text written by the app = English → translate
    if(out !== cur){ ORIG.set(node, { en: cur, out: out }); node.nodeValue = out; } else if(orig) ORIG.delete(node);
  }
  function doAttrs(el){
    if(skip(el)) return;
    for(var a = 0; a < ATTRS.length; a++){
      var name = ATTRS[a]; if(!el.hasAttribute(name)) continue;
      var key = 'data-i18n-en-' + name, val = el.getAttribute(name), en = el.getAttribute(key);
      if(en != null && el.getAttribute('data-i18n-out-' + name) === val) continue;       // already our translation
      var out = t(val, current);
      if(out !== val){ el.setAttribute(key, val); el.setAttribute('data-i18n-out-' + name, out); el.setAttribute(name, out); }
    }
  }
  function walk(root){
    if(!root) return;
    if(root.nodeType === 3){ doText(root); return; }
    if(root.nodeType !== 1 && root.nodeType !== 9 && root.nodeType !== 11) return;
    if(root.nodeType === 1){ if(skip(root)) return; doAttrs(root); }
    var kids = root.childNodes;
    for(var k = 0; k < kids.length; k++) walk(kids[k]);
  }
  function restore(root){
    if(!root) return;
    if(root.nodeType === 3){ var o = ORIG.get(root); if(o && root.nodeValue === o.out) root.nodeValue = o.en; ORIG.delete(root); return; }
    if(root.nodeType === 1){
      for(var a = 0; a < ATTRS.length; a++){
        var key = 'data-i18n-en-' + ATTRS[a];
        if(root.hasAttribute(key)){
          if(root.getAttribute(ATTRS[a]) === root.getAttribute('data-i18n-out-' + ATTRS[a])) root.setAttribute(ATTRS[a], root.getAttribute(key));
          root.removeAttribute(key); root.removeAttribute('data-i18n-out-' + ATTRS[a]);
        }
      }
    }
    var kids = root.childNodes; for(var k = 0; k < kids.length; k++) restore(kids[k]);
  }
  function run(fn){ applying = true; try{ fn(); } finally{ applying = false; } }
  function startObserver(){
    if(observer || typeof MutationObserver === 'undefined') return;
    var queue = [], scheduled = false;
    function flush(){ scheduled = false; var q = queue; queue = []; run(function(){ q.forEach(function(n){ if(n.isConnected !== false) walk(n); }); }); }
    observer = new MutationObserver(function(muts){
      if(applying) return;
      muts.forEach(function(m){
        if(m.type === 'childList') m.addedNodes.forEach(function(n){ queue.push(n); });
        else if(m.type === 'characterData') queue.push(m.target);
        else if(m.type === 'attributes') queue.push(m.target);
      });
      if(queue.length && !scheduled){ scheduled = true; (typeof requestAnimationFrame === 'function' ? requestAnimationFrame : setTimeout)(flush); }
    });
    observer.observe(document.documentElement, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTRS });
  }
  function stopObserver(){ if(observer){ observer.disconnect(); observer = null; } }

  function get(){ return current; }
  function locale(code){ return LOCALE[code || current] || 'en-US'; }
  function valid(code){ return LANGS.some(function(l){ return l[0] === code; }); }
  function stored(){ try{ var v = localStorage.getItem(KEY); return valid(v) ? v : 'en'; }catch(e){ return 'en'; } }
  function apply(code){
    var prev = current; current = code;
    var de = document.documentElement; de.setAttribute('lang', code); de.setAttribute('dir', RTL[code] ? 'rtl' : 'ltr');
    run(function(){ if(prev !== 'en') restore(document.documentElement); });                    // back to English first, then into the new language
    if(code === 'en'){ stopObserver(); }
    else { run(function(){ walk(document.documentElement); }); startObserver(); }
    document.querySelectorAll && Array.prototype.forEach.call(document.querySelectorAll('select[data-aureum-lang]'), function(s){ s.value = code; });
    listeners.forEach(function(fn){ try{ fn(code, prev); }catch(e){} });
  }
  function set(code){
    if(!valid(code)) return false;
    try{ localStorage.setItem(KEY, code); }catch(e){}
    apply(code); return true;
  }
  /* fills any <select data-aureum-lang> with the languages (native names) and wires it */
  function mountSelect(sel){
    if(!sel || sel.__aureumLang) return; sel.__aureumLang = true;
    sel.setAttribute('data-aureum-lang', '1'); sel.setAttribute('data-notranslate', '1');
    sel.innerHTML = LANGS.map(function(l){ return '<option value="' + l[0] + '">' + l[1] + '</option>'; }).join('');
    sel.value = current;
    sel.addEventListener('change', function(){ set(sel.value); });
  }
  function init(){
    Array.prototype.forEach.call(document.querySelectorAll('select[data-aureum-lang]'), mountSelect);
    var code = stored(); if(code !== 'en') apply(code); else { document.documentElement.setAttribute('lang', 'en'); }
  }
  var api = { LANGS: LANGS, ROWS: ROWS, t: t, get: get, set: set, locale: locale, mountSelect: mountSelect, init: init, onChange: function(fn){ listeners.push(fn); }, isRtl: function(){ return !!RTL[current]; } };
  if(typeof module !== 'undefined' && module.exports){ module.exports = api; return; }
  root.AureumI18n = api;
  if(typeof document !== 'undefined'){ if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init(); }
})(typeof window !== 'undefined' ? window : globalThis);
