// Archivio condiviso delle ricette di Mara.
// Aggiungere una ricetta = aggiungere una voce qui, il suo id in `order` (posizione
// cronologica nel 2004, usata da diario e calendario) e in fondo a `recentOrder`
// (ordine di pubblicazione reale, usato per "in evidenza" e "recenti" in home).
// `published: true` la rende visibile (in home come ultima, e apribile dal diario).
// `note.by` (o `notes[i].by`): "ale" per una nota di Alessandra, altrimenti si assume di Mara.
// `notes`: array di note distinte (in ordine), al posto del singolo campo `note`.
// `illustration: true` su una ricetta con `img`: niente cornice, sfondo trasparente (per immagini create, non foto).
// `pageImg`: array di foto usato solo nella pagina della ricetta (Ricetta.dc.html), al posto di `img`; la home continua a usare `img`.
// `catColors` / `catPalette`: i colori delle categorie, usati da tutte le pagine (vedi il commento sul posto).
// `veg: true`: ricetta senza carne ne' pesce, segnalata dal filtro "vegetariane" in home e nel diario.
//   Si decide a mano, ricetta per ricetta: un elenco di ingredienti non sa che un brodo puo' essere di carne
//   o che certi capperi sono conservati con l'acciuga.
// `anteprima`: una riga scritta a mano, che compare sotto al titolo quando si condivide il link della ricetta
//   su WhatsApp o simili (per esempio: "Un antipasto delle feste, pronto in venti minuti"). Se manca,
//   l'anteprima mostra solo foto e titolo: meglio niente che una frase scritta da una macchina.
window.MARA_RECIPES = {
  // Colore di ogni categoria. Vale per i pallini del diario, i cerchietti del
  // calendario, la puntina della pagina ricetta e le pastiglie dei filtri: sta
  // qui, accanto alle ricette, perche' aggiungere una categoria sia una riga sola
  // in un file solo. Le tinte sono scelte ben distanziate fra loro per restare
  // riconoscibili anche nel pallino da otto pixel.
  //
  // Una categoria nuova, non elencata qui, pesca da `catPalette` (per ordine di
  // prima comparsa in `order`): il sito non si rompe, e la tinta definitiva si
  // assegna con calma. Oltre le dieci o dodici categorie il colore smette di
  // distinguere: a quel punto conviene cambiare strategia, non cercare altre tinte.
  catColors: {
    "dolci": "#BE5A34",
    "primi piatti": "#A97718",
    "secondi piatti": "#4F5FA0",
    "contorni": "#5E8A4C",
    "antipasti": "#2E7D9A",
    "salse": "#A8435F",
    "preparazioni di base": "#7A539C"
  },
  catPalette: ["#2E7D6B", "#8A4A78", "#7C8C3E", "#6E5690", "#3E7D6E"],

  order: ["bacidimara", "polloallimone", "tortamele", "tortacioccolato", "orecchiettetonno", "gnocchiricottaspinaci", "caponatabastarda", "zuppacipolle", "pastella", "knodelbruna", "maionese", "risiebisi", "tortacarote", "tabuleh", "zucchine", "cotolettepollo", "tzatziki", "pestotrapanese", "pescheripiene", "insalatagreca", "insalatapantesca", "insalatarussa", "vellutatazucca", "zeltenpaolo", "capesantegratinate"],
  recentOrder: ["pastella", "zucchine", "tortacioccolato", "insalatapantesca", "maionese", "insalatarussa", "risiebisi", "cotolettepollo", "orecchiettetonno", "tzatziki", "caponatabastarda", "pestotrapanese", "pescheripiene", "tabuleh", "insalatagreca", "polloallimone", "bacidimara", "capesantegratinate", "gnocchiricottaspinaci", "knodelbruna", "zuppacipolle", "tortacarote", "vellutatazucca", "tortamele", "zeltenpaolo"],
  recipes: {
    zeltenpaolo: {
      published: true,
      veg: true,
      day: "18", mIt: "dicembre", mEn: "December",
      date: { it: "18 dicembre 2004", en: "18 December 2004" },
      cat: { it: "dolci", en: "desserts" },
      name: { it: "Zelten di Paolo", en: "Paolo's Zelten (Trentino Christmas fruit cake)" },
      meta: { it: "", en: "" },
      servings: { it: "Quattro torte da 24 cm", en: "Four 24 cm cakes" },
      time: { it: "Ammollo 12 h - Cottura 1 h per infornata", en: "Soaking 12 h - Baking 1 h per batch" },
      img: "photos/zeltenpaolo.jpg",
      pageImg: "photos/zeltenpaolo.jpg",
      photo: { it: "[ foto: lo zelten decorato con noci, mandorle e pinoli ]", en: "[ photo: the zelten topped with walnuts, almonds and pine nuts ]" },
      ing: {
        it: ["1 kg di fichi secchi", "200 g di uva sultanina", "400 ml di latte, per l'ammollo", "30 ml di rum", "400 g di gherigli di noce", "200 g di mandorle", "200 g di pinoli", "300 g di farina 00", "150 g di burro morbido", "150 g di zucchero", "3 uova", "1 bustina di lievito per dolci (16 g)", "100 ml di latte, per l'impasto", "1 pizzico di sale", "latte e zucchero, per lucidare"],
        en: ["1 kg dried figs", "200 g sultanas", "400 ml milk, for soaking", "30 ml rum", "400 g shelled walnuts", "200 g almonds", "200 g pine nuts", "300 g plain flour (type 00)", "150 g butter, softened", "150 g sugar", "3 eggs", "1 sachet of baking powder (16 g)", "100 ml milk, for the batter", "1 pinch of salt", "milk and sugar, to glaze"]
      },
      steps: {
        it: ["La sera prima, taglia i fichi secchi a fettine sottili eliminando il picciolo duro. Mettili in una ciotola capiente insieme all'uva sultanina e bagnali con i 400 ml di latte e il rum: durante la notte viene assorbito tutto.", "Il giorno dopo trita grossolanamente le noci, le mandorle e i pinoli, tenendo da parte quelli interi che serviranno per la decorazione. Uniscili alla frutta ammollata e mescola.", "Separa i tuorli dagli albumi. Monta gli albumi a neve ferma con un pizzico di sale e tienili da parte.", "Lavora il burro morbido con lo zucchero, con le fruste, fino ad avere una crema chiara e gonfia. Unisci i tuorli uno alla volta, aspettando che ciascuno sia assorbito prima di aggiungere il successivo.", "Setaccia la farina con il lievito e uniscila alla crema insieme ai 100 ml di latte: l'impasto deve restare morbido.", "Incorpora gli albumi montati poco alla volta, mescolando dal basso verso l'alto per non smontarli.", "Aggiungi la frutta, che ha ormai assorbito tutto il latte e il rum, e mescola finch\u00e9 non \u00e8 distribuita in modo uniforme. L'impasto rester\u00e0 molto carico: \u00e8 giusto cos\u00ec, la frutta pesa pi\u00f9 del doppio del resto.", "Imburra e infarina quattro teglie da 24 cm. Dividi l'impasto fra le teglie, livellandolo con il dorso di un cucchiaio, senza mai superare i tre centimetri di altezza: pi\u00f9 spesso di cos\u00ec il centro resta crudo.", "Decora la superficie con i gherigli di noce, le mandorle tagliate a met\u00e0 e i pinoli, premendoli appena perch\u00e9 restino in sede.", "Inforna una o due teglie alla volta a 180\u00b0 per circa un'ora. A met\u00e0 cottura spennella la superficie con un po' di latte e zucchero, che le dar\u00e0 la lucentezza.", "Lascia raffreddare completamente prima di avvolgere le torte nella carta argentata."],
        en: ["The evening before, cut the dried figs into thin slices, removing the hard stalk. Put them in a large bowl together with the sultanas and pour over the 400 ml of milk and the rum: overnight it is all absorbed.", "The next day chop the walnuts, the almonds and the pine nuts coarsely, setting aside some whole ones for the decoration. Add them to the soaked fruit and stir.", "Separate the yolks from the whites. Whisk the whites to firm peaks with a pinch of salt and set them aside.", "Beat the softened butter with the sugar, using a whisk, until pale and fluffy. Add the yolks one at a time, waiting for each to be absorbed before adding the next.", "Sift the flour with the baking powder and add it to the creamed mixture together with the 100 ml of milk: the batter should stay soft.", "Fold in the whisked egg whites a little at a time, lifting the mixture from the bottom so they do not collapse.", "Add the fruit, which by now has absorbed all the milk and rum, and stir until it is evenly distributed. The mixture will be very heavily loaded: that is how it should be, the fruit weighs more than twice as much as everything else.", "Butter and flour four 24 cm tins. Divide the mixture between them, levelling it with the back of a spoon, never going above three centimetres deep: any thicker and the centre stays raw.", "Decorate the surface with walnut halves, almonds cut in half and pine nuts, pressing them in lightly so they stay in place.", "Bake one or two tins at a time at 180\u00b0 for about an hour. Halfway through, brush the surface with a little milk and sugar, which will give it its shine.", "Let the cakes cool completely before wrapping them in foil."]
      },
      notes: [
        { it: "Quest'anno ho aggiunto anche un po' di nocciole, perch\u00e9 mi mancavano un po' di noci.", en: "This year I also added a few hazelnuts, because I was a little short of walnuts." },
        { it: "\u00c8 un dolce natalizio che puoi conservare per un paio di settimane, avvolto nella carta argentata, e regalare. Non ha senso farne una sola, per questo ti do le dosi per quattro.", en: "It is a Christmas cake you can keep for a couple of weeks, wrapped in foil, and give away. There is no point making just one, which is why I am giving you the quantities for four." },
        { it: "La ricetta \u00e8 di Paolo Bolner, amico caro dai tempi dell'Universit\u00e0. Subito dopo Natale arrivava sempre da Trento con lo zelten. Da allora l'ho sempre fatto anch'io per Natale.\nQuest'anno, mentre tagliavo a fette i fichi, avevo il groppo alla gola e le lacrime che mi appannavano gli occhi.\nLo zelten del 2026 \u00e8 anche per te, Paolo, ovunque tu sia.", en: "The recipe is Paolo Bolner's, a dear friend from university days. Just after Christmas he would always arrive from Trento with the zelten. I have made it every Christmas ever since.\nThis year, while I was slicing the figs, I had a lump in my throat and tears blurring my eyes.\nThe 2026 zelten is for you too, Paolo, wherever you are." }
      ]
    },
    zuppacipolle: {
      published: true,
      day: "24", mIt: "febbraio", mEn: "February",
      date: { it: "24 febbraio 2004", en: "24 February 2004" },
      cat: { it: "primi piatti", en: "first course" },
      name: { it: "Zuppa di cipolle", en: "Onion soup" },
      meta: { it: "", en: "" },
      servings: { it: "Per 4 persone", en: "Serves 4" },
      time: { it: "Cottura complessiva circa 1 h", en: "Cooking, in all, about 1 h" },
      img: "photos/zuppacipolle.jpg",
      photo: { it: "[ foto: la zuppa di cipolle gratinata nel coccio ]", en: "[ photo: the onion soup gratinated in its earthenware bowl ]" },
      ing: {
        it: ["800 g di cipolle bionde", "20 g di olio extravergine di oliva", "30 ml di cognac (facoltativo)", "30 g di burro", "10 g di maizena", "100 ml di acqua", "1 l di brodo di cappone, di manzo o di entrambi", "200 g di Emmental", "8 fette di baguette", "sale e pepe"],
        en: ["800 g yellow onions", "20 g extra-virgin olive oil", "30 ml cognac (optional)", "30 g butter", "10 g cornflour", "100 ml water", "1 l capon or beef stock, or a mixture of the two", "200 g Emmental", "8 slices of baguette", "salt and pepper"]
      },
      steps: {
        it: ["Sbuccia le cipolle e affettale sottilmente. Scalda l'olio in una casseruola, aggiungi le cipolle, il sale e il pepe e cuoci a fuoco lento per 30-40 minuti, mescolando spesso e aggiungendo poco brodo quando serve. Devono diventare molto morbide senza bruciarsi.", "Se lo usi, aggiungi il cognac verso la fine della cottura delle cipolle e lascialo evaporare un paio di minuti senza coperchio.", "In un pentolino sciogli il burro e aggiungi la maizena stemperata nell'acqua fredda. Cuoci per circa 2 minuti mescolando senza fermarti. Unisci il composto alle cipolle e mescola energicamente, in modo da disfarle in parte: deve risultare cremoso, né troppo liquido né troppo asciutto.", "Taglia la baguette a fette di 1,5-2 cm. Disponile su una teglia e tostale in forno statico preriscaldato a 150 °C per circa 15 minuti, girandole a metà cottura. Devono restare ben asciutte e croccanti, appena dorate.", "Grattugia grossolanamente l'Emmental e scalda il brodo.", "Prepara quattro ciotole di coccio o pirofile adatte al grill e riempile in quest'ordine, dividendo ogni cosa in parti uguali: le fettine di baguette sul fondo, poi le cipolle, poi metà dell'Emmental. Versa il brodo caldo fino a coprire il pane e finisci con l'Emmental rimasto.", "Passa le pirofile nella parte medio-alta del forno preriscaldato col grill a 220-230 °C e lascia gratinare 5-8 minuti, controllando spesso, finché il formaggio è fuso e la superficie ben dorata. Servi ben calda."],
        en: ["Peel the onions and slice them thinly. Heat the oil in a pan, add the onions, salt and pepper and cook over low heat for 30-40 minutes, stirring often and adding a little stock when needed. They should become very soft without browning.", "If you are using it, add the cognac towards the end of the onions' cooking and let it evaporate for a couple of minutes, uncovered.", "Melt the butter in a small pan and add the cornflour slaked in the cold water. Cook for about 2 minutes, stirring constantly. Stir the mixture into the onions, beating well so that they partly break down: it should be creamy, neither too runny nor too dry.", "Cut the baguette into slices 1.5-2 cm thick. Lay them on a baking tray and toast them in a static oven preheated to 150 °C for about 15 minutes, turning them halfway. They should be thoroughly dry and crisp, only just golden.", "Coarsely grate the Emmental and heat the stock.", "Set out four earthenware bowls or dishes suitable for the grill and fill them in this order, dividing everything equally: the baguette slices on the bottom, then the onions, then half the Emmental. Pour over the hot stock until the bread is covered and finish with the remaining Emmental.", "Put the dishes in the upper-middle part of the oven, preheated with the grill at 220-230 °C, and let them gratinate for 5-8 minutes, checking often, until the cheese has melted and the surface is well browned. Serve piping hot."]
      },
      notes: [
        { it: "Con l'Emmental la zuppa resta dolce e filante. Chi la preferisce più saporita può usare il Gruyère, il formaggio della versione francese, che però non si trova ovunque: attenzione che quello venduto come groviera di solito è un formaggio tipo Emmental, non Gruyère.", en: "With Emmental the soup stays sweet and stringy. If you prefer it more savoury, use Gruyère, the cheese of the French version, though it isn't available everywhere: beware that what is sold in Italy as groviera is usually an Emmental-style cheese, not Gruyère." },
        { it: "Con la baguette precotta del supermercato non mi sono trovata: anche dopo la tostatura, una volta nel brodo il pane resta troppo tenace. Prendila in panetteria, magari del giorno prima.", en: "Part-baked supermarket baguette didn't work for me: even after toasting, once it is in the stock the bread stays too tough. Buy it from a bakery, ideally a day old.", by: "ale" }
      ]
    },
    pastella: {
      published: true,
      veg: true,
      day: "26", mIt: "febbraio", mEn: "February",
      date: { it: "26 febbraio 2004", en: "26 February 2004" },
      cat: { it: "preparazioni di base", en: "basics" },
      name: { it: "Pastella per friggere", en: "Frying batter" },
      meta: { it: "", en: "" },
      time: { it: "Riposo 15 min", en: "Rest 15 min" },
      img: "photos/pastella.png",
      illustration: true,
      photo: { it: "[ foto: verdure in pastella appena fritte ]", en: "[ photo: freshly fried battered vegetables ]" },
      ing: {
        it: ["150 g di farina 00", "200 ml di acqua frizzante ben fredda", "1 cucchiaio di grappa", "1 pizzico di sale"],
        en: ["150 g plain flour (type 00)", "200 ml well-chilled sparkling water", "1 tbsp grappa", "1 pinch of salt"]
      },
      steps: {
        it: ["Versa la farina in una ciotola e aggiungi il sale.", "Unisci la grappa e l'acqua frizzante ben fredda, mescolando con una frusta fino a ottenere una pastella liscia e priva di grumi.", "Copri la ciotola e lascia riposare la pastella in frigorifero per 15 minuti."],
        en: ["Pour the flour into a bowl and add the salt.", "Add the grappa and the well-chilled sparkling water, whisking until you get a smooth, lump-free batter.", "Cover the bowl and let the batter rest in the fridge for 15 minutes."]
      },
      note: { it: "Questa pastella è adatta a verdure (carciofi a quarti, radicchio di Treviso, zucchine a listarelle, anelli di cipolla, melanzane a fette, listarelle di peperoni) o frutta (mele, banane, ananas): tuffale nella pastella e friggi.", en: "This batter is suitable for vegetables (quartered artichokes, Treviso radicchio, courgette strips, onion rings, aubergine slices, pepper strips) or fruit (apples, bananas, pineapple): dip them in the batter and fry." }
    },
    zucchine: {
      published: true,
      veg: true,
      day: "27", mIt: "giugno", mEn: "June",
      date: { it: "27 giugno 2004", en: "27 June 2004" },
      cat: { it: "primi piatti", en: "first course" },
      name: { it: "Crema fredda di zucchine", en: "Chilled courgette cream" },
      meta: { it: "", en: "" },
      servings: { it: "Per 4 persone", en: "Serves 4" },
      time: { it: "Riposo 1 h", en: "Rest 1 h" },
      img: "photos/zucchine.jpg",
      photo: { it: "[ foto: la crema fredda di zucchine con robiola e granella di pistacchio ]", en: "[ photo: the chilled courgette cream with robiola and pistachio crumble ]" },
      ing: {
        it: ["1 kg di zucchine", "1 piccolo spicchio d'aglio", "6-8 foglie di menta fresca", "5 cubetti di ghiaccio", "3 cucchiai di olio extravergine d'oliva", "sale q.b.", "qualche goccia di succo di limone (facoltativo)", "§ Per completare", "120 g di robiola, caprino fresco oppure yogurt greco", "2 cucchiai di granella di pistacchio", "pepe nero o rosa macinato al momento", "scorza grattugiata di 1 limone non trattato", "qualche fogliolina di menta fresca", "olio extravergine d'oliva"],
        en: ["1 kg courgettes", "1 small garlic clove", "6-8 fresh mint leaves", "5 ice cubes", "3 tbsp extra-virgin olive oil", "salt to taste", "a few drops of lemon juice (optional)", "§ To finish", "120 g robiola, fresh goat cheese or Greek yogurt", "2 tbsp chopped pistachios", "freshly ground black or pink pepper", "grated zest of 1 unwaxed lemon", "a few fresh mint leaves", "extra-virgin olive oil"]
      },
      steps: {
        it: ["Lava le zucchine e tagliale a rondelle. Cuocile brevemente fino a renderle appena tenere: al vapore per circa 8-10 minuti, oppure al microonde in un contenitore coperto con 1-2 cucchiai d'acqua per circa 6-8 minuti alla massima potenza. Lascia intiepidire per qualche minuto.", "Trasferisci le zucchine nel bicchiere del frullatore insieme all'aglio, alla menta, al ghiaccio, all'olio e a un pizzico di sale. Frulla fino a ottenere una crema liscia e vellutata. Controlla la densità voluta e, se necessario, aggiungi un po' d'acqua fredda. Se desideri una nota più fresca, aggiungi qualche goccia di succo di limone.", "Assaggia, regola di sale e conserva in frigorifero per almeno un'ora.", "Distribuisci la crema nelle fondine o nelle ciotole individuali. Completa ogni porzione con una quenelle di robiola, caprino fresco oppure yogurt greco.", "Aggiungi una spolverata di granella di pistacchio, una macinata di pepe nero o rosa, un po' di scorza grattugiata di limone non trattato, qualche fogliolina di menta fresca e termina con un filo di olio extravergine d'oliva."],
        en: ["Wash the courgettes and slice them into rounds. Cook briefly until just tender: steam for about 8-10 minutes, or microwave in a covered container with 1-2 tbsp of water for about 6-8 minutes at full power. Let them cool slightly for a few minutes.", "Transfer the courgettes to a blender with the garlic, mint, ice, oil and a pinch of salt. Blend until smooth and velvety. Check the consistency and, if needed, add a little cold water. For a fresher note, add a few drops of lemon juice.", "Taste, adjust the salt and chill in the fridge for at least an hour.", "Divide the cream among shallow bowls or individual dishes. Top each portion with a quenelle of robiola, fresh goat cheese or Greek yogurt.", "Add a scattering of chopped pistachios, a grind of black or pink pepper, a little grated unwaxed lemon zest, a few fresh mint leaves and finish with a drizzle of extra-virgin olive oil."]
      },
      note: { it: "Si può servire anche come antipasto, in porzioni più piccole, in bicchierini o ciotoline.", en: "It also works well as a starter, in smaller portions served in little glasses or bowls.", by: "ale" }
    },
    tortacioccolato: {
      published: true,
      veg: true,
      day: "01", mIt: "febbraio", mEn: "February",
      date: { it: "1 febbraio 2004", en: "1 February 2004" },
      cat: { it: "dolci", en: "desserts" },
      name: { it: "Torta fondente al cioccolato", en: "Melting chocolate cake" },
      meta: { it: "", en: "" },
      servings: { it: "Per uno stampo a cerniera da 24 cm", en: "For a 24 cm springform tin" },
      time: { it: "Cottura circa 30 min", en: "Baking about 30 min" },
      img: ["photos/tortacioccolato-fetta.jpg", "photos/tortacioccolato-intera.jpg"],
      pageImg: ["photos/tortacioccolato-sformata.jpg", "photos/tortacioccolato-intera.jpg", "photos/tortacioccolato-fetta.jpg"],
      photo: { it: "[ foto: la torta fondente al cioccolato spolverata di zucchero a velo ]", en: "[ photo: the melting chocolate cake dusted with icing sugar ]" },
      ing: {
        it: ["250 g di cioccolato fondente (50-60%)", "135 g di burro morbido", "135 g di zucchero", "4 uova", "65 g di farina", "65 g di latte", "zucchero a velo per decorare"],
        en: ["250 g dark chocolate (50-60%)", "135 g soft butter", "135 g sugar", "4 eggs", "65 g flour", "65 g milk", "icing sugar to decorate"]
      },
      steps: {
        it: ["Imburra e infarina uno stampo a cerniera da 24 cm di diametro. Preriscalda il forno a 170°C in modalità statica.", "Fai fondere il cioccolato con il latte a bagnomaria, mescolando fino a ottenere una crema liscia e omogenea. Lascia intiepidire.", "Separa i tuorli dagli albumi.", "Lavora il burro con metà dello zucchero fino a ottenere un composto morbido e uniforme.", "Aggiungi i tuorli, uno alla volta, mescolando bene dopo ogni aggiunta.", "Unisci la farina e incorpora il cioccolato fuso con il latte.", "Monta gli albumi a neve ben ferma, aggiungendo gradualmente il restante zucchero.", "Incorpora gli albumi all'impasto in più riprese, mescolando delicatamente dal basso verso l'alto per non smontarli.", "Versa il composto nello stampo e livella la superficie.", "Cuoci nel forno già caldo per circa 30 minuti. Non prolungare troppo la cottura: in superficie dovrà formarsi una sottile crosticina asciutta e leggermente screpolata, mentre l'interno dovrà rimanere morbido e umido.", "Lascia raffreddare la torta nello stampo per alcuni minuti, quindi apri la cerniera. Il passaggio sul piatto da portata richiede un po' di attenzione: staccala delicatamente dal fondo dello stampo aiutandoti con una spatola o con un coltello lungo. È normale che la crosticina superficiale si rompa leggermente durante questa operazione.", "Lascia raffreddare completamente, quindi spolvera con zucchero a velo prima di servire."],
        en: ["Butter and flour a 24 cm springform tin. Preheat the oven to 170°C conventional setting.", "Melt the chocolate with the milk in a bain-marie, stirring until you get a smooth, even cream. Let it cool slightly.", "Separate the egg yolks from the whites.", "Beat the butter with half the sugar until soft and even.", "Add the yolks, one at a time, mixing well after each addition.", "Add the flour and fold in the melted chocolate and milk mixture.", "Whisk the egg whites to stiff peaks, gradually adding the remaining sugar.", "Fold the egg whites into the batter in several additions, mixing gently from the bottom up so as not to deflate them.", "Pour the batter into the tin and level the surface.", "Bake in the preheated oven for about 30 minutes. Don't overbake: a thin, dry, slightly cracked crust should form on the surface, while the inside should remain soft and moist.", "Let the cake cool in the tin for a few minutes, then release the springform. Moving it onto the serving plate takes a little care: gently loosen it from the base of the tin using a spatula or a long knife. It's normal for the surface crust to crack slightly during this step.", "Let it cool completely, then dust with icing sugar before serving."]
      },
      notes: [
        { it: "Puoi accompagnare la torta con panna montata o crema inglese.", en: "You can serve the cake with whipped cream or custard." },
        { it: "In alternativa al bagnomaria, il cioccolato può essere sciolto nel forno a microonde insieme al latte: spezzetta il cioccolato in una ciotola adatta al microonde, aggiungi il latte e scalda a potenza media per 30 secondi alla volta, mescolando bene dopo ogni intervallo, finché non si ottiene una crema liscia e omogenea.", en: "As an alternative to the bain-marie, the chocolate can be melted in the microwave together with the milk: break the chocolate into a microwave-safe bowl, add the milk and heat at medium power for 30 seconds at a time, stirring well after each interval, until you get a smooth, even cream.", by: "ale" }
      ]
    },
    gnocchiricottaspinaci: {
      published: true,
      veg: true,
      day: "16", mIt: "febbraio", mEn: "February",
      date: { it: "16 febbraio 2004", en: "16 February 2004" },
      cat: { it: "primi piatti", en: "first course" },
      name: { it: "Gnocchi di ricotta e spinaci", en: "Ricotta and spinach gnocchi" },
      meta: { it: "", en: "" },
      servings: { it: "Per 4 persone", en: "Serves 4" },
      time: { it: "Scolatura degli spinaci 1 ora, riposo 30 min", en: "Draining the spinach 1 hour, resting 30 min" },
      img: "photos/gnocchiricottaspinaci.jpg",
      photo: { it: "[ foto: gli gnocchi di ricotta e spinaci con burro e salvia ]", en: "[ photo: the ricotta and spinach gnocchi with butter and sage ]" },
      ing: {
        it: ["\u00a7 Per gli gnocchi", "500 g di spinaci freschi, crudi e puliti", "400 g di ricotta vaccina fresca", "40 g di farina 00", "30 g di pangrattato fine", "30 g di Parmigiano Reggiano grattugiato", "2 tuorli", "noce moscata (facoltativa)", "sale", "circa 50 g di farina per infarinare", "\u00a7 Per il condimento", "70 g di burro", "6-8 foglie di salvia", "40 g di Parmigiano Reggiano grattugiato"],
        en: ["\u00a7 For the gnocchi", "500 g fresh spinach, raw and cleaned", "400 g fresh cow's milk ricotta", "40 g plain flour (type 00)", "30 g fine breadcrumbs", "30 g grated Parmigiano Reggiano", "2 egg yolks", "nutmeg (optional)", "salt", "about 50 g flour for dusting", "\u00a7 For the dressing", "70 g butter", "6-8 sage leaves", "40 g grated Parmigiano Reggiano"]
      },
      steps: {
        it: ["Cuoci gli spinaci per circa 5 minuti, preferibilmente nel microonde oppure in acqua bollente. Trasferiscili in un colino e lasciali raffreddare per circa un'ora, strizzandoli bene a pi\u00f9 riprese.", "Se la ricotta \u00e8 umida, scolala bene.", "Trita brevemente gli spinaci con il mixer. Mescolali alla ricotta, ai tuorli, al Parmigiano, alla noce moscata e al sale. Incorpora infine la farina e il pangrattato, senza lavorare troppo il composto.", "Copri e lascia riposare in frigorifero per circa 30 minuti: l'impasto deve rimanere morbido e leggermente appiccicoso.", "Preleva l'impasto e forma palline grandi come una grossa noce, circa 30 g, aiutandoti con le mani leggermente bagnate. Passale delicatamente nella farina e disponile su un vassoio.", "Fai sciogliere a fuoco dolce il burro con la salvia, senza farlo scurire troppo.", "Porta a leggero bollore abbondante acqua salata in una pentola capiente. Immergi gli gnocchi e, quando vengono a galla, attendi circa 30 secondi e scolali delicatamente con una schiumarola.", "Distribuisci gli gnocchi nel piatto da portata, versa il burro alla salvia e completa con il Parmigiano."],
        en: ["Cook the spinach for about 5 minutes, preferably in the microwave or else in boiling water. Transfer it to a colander and let it cool for about an hour, squeezing it well several times.", "If the ricotta is wet, drain it well.", "Chop the spinach briefly in a food processor. Mix it with the ricotta, the egg yolks, the Parmigiano, the nutmeg and the salt. Finally fold in the flour and the breadcrumbs, without overworking the mixture.", "Cover and leave to rest in the fridge for about 30 minutes: the mixture should stay soft and slightly sticky.", "Take the mixture and shape it into balls the size of a large walnut, about 30 g, with slightly wet hands. Roll them gently in flour and lay them on a tray.", "Melt the butter with the sage over low heat, without letting it darken too much.", "Bring a large pan of salted water to a gentle boil. Lower in the gnocchi and, once they rise to the surface, wait about 30 seconds and lift them out gently with a slotted spoon.", "Arrange the gnocchi on a serving dish, pour over the sage butter and finish with the Parmigiano."]
      },
      notes: [
        { it: "Lascia gli spinaci cucinati in un colino per circa un'ora. Strizzali accuratamente con le mani, a pi\u00f9 riprese, durante il raffreddamento, applicando una certa forza, per eliminare bene l'acqua in eccesso. Dedica a questa operazione tutto il tempo necessario: \u00e8 fondamentale per la buona riuscita degli gnocchi.", en: "Leave the cooked spinach in a colander for about an hour. Squeeze it thoroughly with your hands, several times, as it cools, using a fair amount of force, to get rid of the excess water. Give this step all the time it needs: it is essential if the gnocchi are to turn out well." },
        { it: "In alternativa puoi usare 400 g di spinaci surgelati: scaldali nel microonde fino a scongelarli completamente, poi strizzali con la stessa cura.", en: "You can use 400 g of frozen spinach instead: warm it in the microwave until it is completely thawed, then squeeze it with the same care." },
        { it: "La cottura degli spinaci nel microonde \u00e8 preferibile perch\u00e9 evita che assorbano altra acqua. Mettili in un contenitore con coperchio adatto al microonde. Cuoci a 800 W per circa 5 minuti, mescolando a met\u00e0 cottura. A fine cottura verifica che siano appassiti. Se il forno \u00e8 piccolo, procedi in due volte con 250 g alla volta, pressandoli leggermente nel contenitore.", en: "Cooking the spinach in the microwave is preferable because it keeps it from taking on more water. Put it in a microwave-safe container with a lid. Cook at 800 W for about 5 minutes, stirring halfway through. At the end, check that it has wilted. If your microwave is small, do it in two batches of 250 g, pressing the spinach down lightly in the container.", by: "ale" }
      ]
    },
    orecchiettetonno: {
      published: true,
      day: "06", mIt: "febbraio", mEn: "February",
      date: { it: "6 febbraio 2004", en: "6 February 2004" },
      cat: { it: "primi piatti", en: "first course" },
      name: { it: "Orecchiette al tonno, zucchine e scorza di limone", en: "Orecchiette with tuna, courgettes and lemon zest" },
      meta: { it: "", en: "" },
      servings: { it: "Per 4 persone", en: "Serves 4" },
      img: "photos/orecchiettetonno.jpg",
      photo: { it: "[ foto: le orecchiette al tonno e zucchine nella padella ]", en: "[ photo: the orecchiette with tuna and courgettes in the pan ]" },
      ing: {
        it: ["350 g di orecchiette", "300 g di filetto di tonno fresco", "600 g di zucchine", "scorza di 1 limone non trattato", "2 foglie di alloro", "1 spicchio d'aglio", "1 dl di vino bianco", "olio extravergine d'oliva", "sale", "pepe", "prezzemolo abbondante"],
        en: ["350 g orecchiette", "300 g fresh tuna fillet", "600 g courgettes", "zest of 1 unwaxed lemon", "2 bay leaves", "1 garlic clove", "1 dl white wine", "extra-virgin olive oil", "salt", "pepper", "plenty of parsley"]
      },
      steps: {
        it: ["Metti sul fuoco l'acqua per la pasta e salala.", "Taglia a cubetti il tonno e le zucchine.", "Scalda un cucchiaio d'olio in una padella e fai saltare il tonno a fuoco vivo con l'alloro, giusto un paio di minuti: deve colorirsi fuori e restare rosato dentro.", "Insaporisci con sale e pepe, bagna con il vino, lascia sfumare e spegni subito. Elimina le foglie di alloro.", "In un'altra padella, abbastanza grande da contenere anche la pasta, scalda due cucchiai d'olio con l'aglio. Quando è imbiondito gettalo via e unisci le zucchine.", "Cuocile 10 minuti a fuoco vivace mescolando ogni tanto, poi sala: salandole solo alla fine restano sode invece di rilasciare acqua.", "Lessa le orecchiette, preleva un mestolo di acqua di cottura e scolale un minuto prima del tempo.", "Falle saltare un minuto nella padella con le zucchine, aggiungendo l'acqua di cottura se serve a legare.", "Togli dal fuoco, unisci il tonno con il suo fondo, la scorza di limone grattugiata e il prezzemolo tritato. Mescola, completa con un filo d'olio extravergine a crudo e servi subito."],
        en: ["Put the pasta water on to boil and salt it.", "Cut the tuna and courgettes into cubes.", "Heat a tablespoon of oil in a pan and sear the tuna over high heat with the bay leaves, just a couple of minutes: it should brown outside and stay pink inside.", "Season with salt and pepper, splash in the wine, let it evaporate and turn off the heat straight away. Remove the bay leaves.", "In another pan, large enough to hold the pasta too, heat two tablespoons of oil with the garlic. Once golden, discard it and add the courgettes.", "Cook them for 10 minutes over high heat, stirring occasionally, then salt them: salting only at the end keeps them firm instead of releasing water.", "Boil the orecchiette, scoop out a ladle of cooking water and drain them a minute before they're done.", "Toss them for a minute in the pan with the courgettes, adding the cooking water if needed to help bind everything together.", "Remove from the heat, add the tuna with its juices, the grated lemon zest and the chopped parsley. Toss, finish with a drizzle of raw extra-virgin olive oil and serve immediately."]
      },
      note: { it: "Attenzione a non cuocere troppo il tonno, che diventerebbe secco: deve essere appena scottato.", en: "Be careful not to overcook the tuna, or it will turn dry: it should be just seared.", by: "ale" }
    },
    tzatziki: {
      published: true,
      veg: true,
      day: "06", mIt: "luglio", mEn: "July",
      date: { it: "6 luglio 2004", en: "6 July 2004" },
      cat: { it: "salse", en: "sauces" },
      name: { it: "Tzatziki", en: "Tzatziki" },
      meta: { it: "", en: "" },
      time: { it: "Riposo 1 h", en: "Rest 1 h" },
      img: "photos/tzatziki.jpg",
      photo: { it: "[ foto: lo tzatziki nella ciotola con le foglie di menta ]", en: "[ photo: the tzatziki in a bowl with mint leaves ]" },
      ing: {
        it: ["300 g di yogurt greco", "200 g di cetriolo", "1 spicchio d'aglio", "menta fresca", "aneto fresco o, in alternativa, finocchietto selvatico fresco", "olio extravergine d'oliva", "sale"],
        en: ["300 g Greek yogurt", "200 g cucumber", "1 garlic clove", "fresh mint", "fresh dill or, alternatively, fresh wild fennel", "extra-virgin olive oil", "salt"]
      },
      steps: {
        it: ["Grattugia il cetriolo con la buccia, usando i fori grossi della grattugia. Salalo e lascialo riposare 15 minuti in un colino.", "Strizzalo bene con le mani: deve perdere tutta l'acqua, altrimenti la salsa viene liquida.", "Schiaccia l'aglio e mescolalo allo yogurt.", "Unisci il cetriolo strizzato e le erbe tritate.", "Mescola, assaggia e regola di sale.", "Copri e lascia riposare in frigorifero almeno un'ora, perché i sapori si leghino.", "Al momento di servire completa con un filo d'olio extravergine a crudo."],
        en: ["Grate the unpeeled cucumber on the coarse side of a grater. Salt it and let it drain in a colander for 15 minutes.", "Squeeze it well with your hands: it has to lose all its water, otherwise the sauce turns runny.", "Crush the garlic and stir it into the yogurt.", "Add the squeezed cucumber and the chopped herbs.", "Mix, taste and adjust the salt.", "Cover and chill for at least an hour, so the flavours come together.", "Just before serving, finish with a drizzle of raw extra-virgin olive oil."]
      },
      notes: [
        { it: "Io aggiungo anche un cucchiaio di aceto di vino bianco insieme alle erbe: dà una punta di acidità che a me piace molto.", en: "I also add a tablespoon of white wine vinegar along with the herbs: it gives a touch of acidity that I really like.", by: "ale" },
        { it: "Questa salsa greca è per noi indissolubilmente legata all'isola di Skyros, dove nel 1987, quando ero ancora una ragazzina, facemmo una vacanza meravigliosa e l'assaggiammo per la prima volta. A Skyros non siamo più tornate, ma da allora lo tzatziki è spesso sulla nostra tavola.", en: "For us this Greek sauce is inseparable from the island of Skyros, where in 1987, when I was still a girl, we had a wonderful holiday and tasted it for the first time. We never went back to Skyros, but since then tzatziki has often been on our table.", by: "ale" }
      ]
    },
    knodelbruna: {
      published: true,
      day: "27", mIt: "febbraio", mEn: "February",
      date: { it: "27 febbraio 2004", en: "27 February 2004" },
      cat: { it: "primi piatti", en: "first course" },
      name: { it: "Kn\u00f6del di Bruna", en: "Bruna's Kn\u00f6del (stuffed bread dumplings)" },
      meta: { it: "", en: "" },
      servings: { it: "12 kn\u00f6del, per 4-6 persone", en: "12 kn\u00f6del, serves 4-6" },
      time: { it: "", en: "" },
      img: "photos/knodelbruna-1.jpg",
      pageImg: ["photos/knodelbruna-1.jpg", "photos/knodelbruna-2.jpg"],
      photo: { it: "[ foto: i kn\u00f6del con il sugo d'arrosto e il Parmigiano ]", en: "[ photo: the kn\u00f6del with roast gravy and Parmigiano ]" },
      ing: {
        it: ["\u00a7 Per l'involucro di pane", "400 g di pane da tramezzini, privato della crosta", "150 ml di latte", "3 tuorli", "farina, per infarinare", "\u00a7 Per il ripieno", "150 g di arrosto di anatra, faraona o vitello", "100 g di prosciutto crudo", "1 tuorlo", "10 g di Parmigiano Reggiano grattugiato", "\u00a7 Per condire", "sugo d'arrosto", "Parmigiano Reggiano grattugiato"],
        en: ["\u00a7 For the bread casing", "400 g sandwich bread, crusts removed", "150 ml milk", "3 egg yolks", "flour, for dusting", "\u00a7 For the filling", "150 g roast duck, guinea fowl or veal", "100 g prosciutto crudo", "1 egg yolk", "10 g grated Parmigiano Reggiano", "\u00a7 To dress", "roast gravy", "grated Parmigiano Reggiano"]
      },
      steps: {
        it: ["Taglia il pane a quadrotti e mettilo nel mixer con il latte e i tuorli. Frulla fino a ottenere un impasto sodo e modellabile, anche se un po' appiccicoso: la quantit\u00e0 di latte pu\u00f2 variare leggermente secondo il tipo di pane, quindi regolati sulla consistenza.", "Sempre nel mixer, trita a parte la carne con il prosciutto crudo, il tuorlo e il Parmigiano.", "Con il ripieno forma dodici polpettine da circa 25 g.", "Preleva circa 50 g di impasto di pane con le mani leggermente bagnate, appiattiscilo sul palmo, appoggia al centro una polpettina e richiudi l'impasto intorno, sigillandolo bene. Forma una palla e passala nella farina.", "Porta a bollore abbondante acqua salata e cuoci i kn\u00f6del. Quando vengono a galla, lasciali ancora un paio di minuti, poi scolali con una schiumarola.", "Condiscili con il sugo d'arrosto caldo, due o tre cucchiai a porzione, e completa con il Parmigiano grattugiato."],
        en: ["Cut the bread into small squares and put it in the food processor with the milk and the egg yolks. Blend to a firm, mouldable dough, even if slightly sticky: the amount of milk can vary a little depending on the bread, so go by the texture.", "In the same processor, separately chop the meat with the prosciutto, the egg yolk and the Parmigiano.", "Shape the filling into twelve little balls of about 25 g each.", "With slightly wet hands, take about 50 g of the bread dough, flatten it on your palm, place a ball of filling in the middle and close the dough around it, sealing it well. Roll it into a ball and dust it with flour.", "Bring a large pan of salted water to the boil and cook the kn\u00f6del. Once they rise to the surface, give them a couple more minutes, then lift them out with a slotted spoon.", "Dress them with the hot roast gravy, two or three spoonfuls per serving, and finish with grated Parmigiano."]
      },
      notes: [
        { it: "Questo \u00e8 un piatto che ho sempre e solo mangiato a casa, cucinato da mia madre. Non l'ho mai trovato altrove, e non ne ho mai trovato la ricetta scritta.\nLei la sera prima metteva a bagno nel latte il pane raffermo tagliato a dadini. Poi cuoceva un arrosto di vitello: a cottura ultimata ne tagliava qualche fetta e la macinava insieme al prosciutto crudo, per farne le polpettine da chiudere dentro il pane. Io, che cerco sempre la via pi\u00f9 veloce, uso un procedimento e qualche ingrediente diversi.", en: "This is a dish I have only ever eaten at home, cooked by my mother. I have never come across it anywhere else, and I have never found the recipe written down.\nThe evening before, she would soak diced stale bread in milk. Then she would roast a joint of veal: once it was done, she would cut a few slices and mince them together with the prosciutto, to make the little balls to be enclosed in the bread. I always look for the quicker way, so I use a different method and one or two different ingredients." },
        { it: "Bruna era mia nonna. Non era una cuoca particolarmente raffinata, anche perch\u00e9 cucinare per mio nonno non dava nessuna soddisfazione: voleva sempre le stesse tre cose, e non erano certo piatti da buongustaio. Nei pranzi di famiglia per\u00f2 mia nonna dava il suo meglio, e alcune cose le faceva benissimo. Questi kn\u00f6del erano fra quelle: li rifaceva a ogni festa comandata, con grande entusiasmo di tutta la famiglia.", en: "Bruna was my grandmother. She was not a particularly refined cook, partly because cooking for my grandfather brought no satisfaction at all: he always wanted the same three things, and they were hardly a gourmet's dishes. At family lunches, though, my grandmother gave her best, and some things she made beautifully. These kn\u00f6del were among them: she made them again at every feast day, to the great delight of the whole family.", by: "ale" }
      ]
    },
    caponatabastarda: {
      published: true,
      veg: true,
      day: "22", mIt: "febbraio", mEn: "February",
      date: { it: "22 febbraio 2004", en: "22 February 2004" },
      cat: { it: "contorni", en: "side dishes" },
      name: { it: "Caponata bastarda", en: "Caponata bastarda (cheat's caponata)" },
      meta: { it: "", en: "" },
      servings: { it: "Per una teglia rettangolare da 40 x 25 cm", en: "For a 40 x 25 cm rectangular tin" },
      time: { it: "Cottura circa 1 h", en: "Baking about 1 h" },
      img: "photos/caponatabastarda.jpg",
      photo: { it: "[ foto: la caponata bastarda nel piatto da portata ]", en: "[ photo: the caponata bastarda on the serving dish ]" },
      ing: {
        it: ["800 g di melanzane lunghe, se di stagione, o in alternativa tonde", "200 g di sedano", "150 g di cipolla", "300 g di pomodori piccadilly (o datterini o ciliegini)", "50 g di uvetta, meglio se cilena", "30 g di pinoli", "30 g di capperi sott'aceto", "50 g di olive denocciolate (facoltative)", "2 cucchiai di zucchero", "2 cucchiai di aceto", "qualche foglia di basilico", "60 g di olio extravergine d'oliva", "sale"],
        en: ["800 g long aubergines, if in season, or round ones as an alternative", "200 g celery", "150 g onion", "300 g piccadilly tomatoes (or datterini or cherry tomatoes)", "50 g raisins, preferably Chilean", "30 g pine nuts", "30 g capers in vinegar", "50 g pitted olives (optional)", "2 tbsp sugar", "2 tbsp vinegar", "a few basil leaves", "60 g extra-virgin olive oil", "salt"]
      },
      steps: {
        it: ["Taglia le melanzane a tocchetti, trita grossolanamente la cipolla, taglia il sedano a pezzettini e i pomodori a metà.", "Mettili in una pirofila unta d'olio insieme all'uvetta, ai pinoli, ai capperi, alle olive se ti piacciono, al sale, allo zucchero, all'aceto e al basilico.", "Aggiungi l'olio rimasto e mescola bene.", "Metti in forno a circa 180°C e mescola ogni tanto: dopo circa un'ora la caponata dovrebbe essere pronta."],
        en: ["Cut the aubergines into chunks, roughly chop the onion, cut the celery into small pieces and halve the tomatoes.", "Put them in an oiled baking dish together with the raisins, the pine nuts, the capers, the olives if you like them, the salt, the sugar, the vinegar and the basil.", "Add the remaining oil and mix well.", "Bake at about 180°C, stirring now and then: after about an hour the caponata should be ready."]
      },
      notes: [
        { it: "\"Bastarda\" perché è una versione semplificata e un po' blasfema della ricetta tradizionale. Velocissima da fare: si inforna tutto insieme, basta mescolare ogni tanto e, soprattutto, non si frigge.", en: "\"Bastarda\" because it's a simplified and slightly blasphemous version of the traditional recipe. Very quick to make: everything goes into the oven together, you just stir now and then and, above all, nothing is fried." },
        { it: "D'estate uso le melanzane lunghe e tengo la buccia, che è sottile e tenera e aiuta i tocchetti a non sfaldarsi durante l'ora di forno; d'inverno uso quelle tonde, che hanno la buccia più spessa e coriacea, e le sbuccio. Le olive invece io non le metto, perché, a mio gusto personale, si sentono troppo.", en: "In summer I use the long aubergines and keep the skin on: it is thin and tender and helps the pieces hold together through the hour in the oven; in winter I use the round ones, whose skin is thicker and tougher, and I peel them. The olives I leave out, because to my own taste they come through too strongly." }
      ]
    },
    tortacarote: {
      published: true,
      veg: true,
      day: "03", mIt: "maggio", mEn: "May",
      date: { it: "3 maggio 2004", en: "3 May 2004" },
      cat: { it: "dolci", en: "desserts" },
      name: { it: "Torta di carote e mandorle", en: "Carrot and almond cake" },
      meta: { it: "", en: "" },
      servings: { it: "Per uno stampo a cerniera da 24 cm", en: "For a 24 cm springform tin" },
      time: { it: "Cottura circa 30 min", en: "Baking about 30 min" },
      img: "photos/tortacarote-1.jpg",
      pageImg: ["photos/tortacarote-1.jpg", "photos/tortacarote-2.jpg"],
      photo: { it: "[ foto: la torta di carote e mandorle spolverata di zucchero a velo ]", en: "[ photo: the carrot and almond cake dusted with icing sugar ]" },
      ing: {
        it: ["200 g di carote pelate", "200 g di farina di mandorle", "150 g di zucchero", "80 g di fecola di patate", "4 uova", "scorza grattugiata di un limone o di un'arancia non trattati", "1 pizzico di sale", "zucchero a velo, per decorare"],
        en: ["200 g peeled carrots", "200 g ground almonds", "150 g sugar", "80 g potato starch", "4 eggs", "grated zest of an unwaxed lemon or orange", "1 pinch of salt", "icing sugar, to decorate"]
      },
      steps: {
        it: ["Pela le carote, pesale e grattugiale con una grattugia a fori piccoli. In alternativa tagliale a rondelle e tritale nel mixer a brevi impulsi, raccogliendo ogni tanto con una spatola quelle rimaste sulle pareti, fino a ottenere un trito fine e uniforme senza ridurle in purea.", "Trasferiscile in un colino sufficientemente capiente e schiacciale con il dorso di un cucchiaio, senza premere troppo: serve togliere il liquido in eccesso, non asciugarle.", "Separa i tuorli dagli albumi e lavora i tuorli con lo zucchero fino a ottenere un composto chiaro e spumoso.", "Mescola la farina di mandorle con la fecola setacciata e il pizzico di sale. Unisci ai tuorli montati le carote, la miscela di ingredienti secchi e la scorza grattugiata, e amalgama bene.", "Monta gli albumi a neve ferma e incorporali delicatamente al composto, mescolando dal basso verso l'alto.", "Versa l'impasto nello stampo imburrato e infarinato. Cuoci in forno statico preriscaldato a 170 \u00b0C, sul ripiano medio-basso, per circa 30 minuti, controllando con uno stecchino dopo i primi 25.", "Lascia raffreddare completamente, sforma la torta e spolverizzala di zucchero a velo."],
        en: ["Peel the carrots, weigh them and grate them on the small holes of a grater. Alternatively slice them and chop them in a food processor in short pulses, scraping down the sides now and then, until you have a fine, even mince without reducing them to a purée.", "Tip them into a roomy sieve and press them with the back of a spoon, without pressing too hard: the point is to lose the excess liquid, not to dry them out.", "Separate the yolks from the whites and beat the yolks with the sugar until pale and foamy.", "Mix the ground almonds with the sifted potato starch and the pinch of salt. Add the carrots, the dry mixture and the grated zest to the beaten yolks and combine well.", "Whisk the whites to stiff peaks and fold them in gently, lifting the mixture from the bottom upwards.", "Pour the batter into the buttered and floured tin. Bake in a static oven preheated to 170 \u00b0C, on a low-middle shelf, for about 30 minutes, testing with a skewer after the first 25.", "Let it cool completely, turn it out and dust it with icing sugar."]
      },
      notes: [
        { it: "Nella ricetta originale le mandorle si tritavano fini con la buccia. Con la farina di mandorle \u00e8 pi\u00f9 comodo e la torta resta pi\u00f9 chiara; con la buccia viene pi\u00f9 scura e il sapore di mandorla si sente di pi\u00f9. Per tritarle usa il mixer a brevi impulsi, insieme a un paio di cucchiai dello zucchero della ricetta: assorbe l'olio e impedisce che si impastino. Fermati appena sono ridotte in farina, prima che comincino a diventare crema.", en: "In the original recipe the almonds were finely ground with their skins on. Ground almonds are easier and keep the cake paler; with the skins it comes out darker and the almond flavour is stronger. To grind them, use a food processor in short pulses together with a couple of spoonfuls of the sugar from the recipe: it absorbs the oil and stops them clumping. Stop as soon as they are reduced to a flour, before they begin to turn into a paste.", by: "ale" }
      ]
    },
    tabuleh: {
      published: true,
      veg: true,
      day: "11", mIt: "giugno", mEn: "June",
      date: { it: "11 giugno 2004", en: "11 June 2004" },
      cat: { it: "primi piatti", en: "first course" },
      name: { it: "Tabuleh", en: "Tabbouleh" },
      meta: { it: "", en: "" },
      servings: { it: "Per 6 persone", en: "Serves 6" },
      time: { it: "Riposo 1 h", en: "Rest 1 h" },
      img: "photos/tabuleh.jpg",
      photo: { it: "[ foto: il tabuleh nella ciotola di terracotta ]", en: "[ photo: the tabbouleh in the earthenware bowl ]" },
      ing: {
        it: ["300 g di bulgur fine oppure cous cous precotto", "400 g di pomodori datterini", "200 g di cipolle", "150 g di peperone verde", "abbondante prezzemolo fresco", "1 manciata di foglie di menta fresca", "3 limoni", "acqua, quanto basta per arrivare a 300 g insieme al succo dei limoni", "½ cucchiaino di cumino in polvere (facoltativo)", "50 g di olio extravergine d'oliva", "sale"],
        en: ["300 g fine bulgur or precooked couscous", "400 g datterini tomatoes", "200 g onions", "150 g green pepper", "plenty of fresh parsley", "1 handful of fresh mint leaves", "3 lemons", "water, enough to reach 300 g together with the lemon juice", "½ tsp ground cumin (optional)", "50 g extra-virgin olive oil", "salt"]
      },
      steps: {
        it: ["Spremi i 3 limoni e pesa il succo. Aggiungi acqua fino a ottenere 300 g complessivi di liquido.", "Versa il bulgur fine o il cous cous precotto in una terrina, bagnalo con il liquido preparato e lascialo gonfiare, coperto, per circa un'ora.", "Nel frattempo lava e asciuga i datterini e tagliali a metà. Monda le cipolle e affettale molto sottilmente. Pulisci il peperone e taglialo a piccoli dadini.", "Quando il bulgur o il cous cous sarà ben gonfio, sgranalo con una forchetta, quindi aggiungi i datterini, la cipolla e il peperone.", "Unisci abbondante prezzemolo e le foglie di menta tritati. Aggiungi anche il cumino in polvere, se lo usi.", "Condisci con l'olio extravergine d'oliva e il sale e mescola bene.", "Lascia riposare il tabuleh in frigorifero prima di servirlo."],
        en: ["Squeeze the 3 lemons and weigh the juice. Add water until you have 300 g of liquid in total.", "Put the fine bulgur or the precooked couscous in a bowl, moisten it with the liquid you prepared and let it swell, covered, for about an hour.", "Meanwhile wash and dry the datterini tomatoes and cut them in half. Peel the onions and slice them very thinly. Clean the pepper and cut it into small dice.", "When the bulgur or couscous has swelled nicely, loosen it with a fork, then add the tomatoes, the onion and the pepper.", "Add plenty of chopped parsley and mint leaves. Add the ground cumin too, if you are using it.", "Dress with the extra-virgin olive oil and the salt and mix well.", "Let the tabbouleh rest in the fridge before serving."]
      },
      notes: [
        { it: "Il prezzemolo deve essere molto abbondante! La menta invece, se preferisci, puoi sostituirla con il basilico. E se ti piace, aggiungi anche un po' di zaatar.", en: "The parsley should be really plentiful! The mint, on the other hand, you can swap for basil if you prefer. And if you like it, add a little za'atar too." },
        { it: "Bulgur e cous cous possono richiedere quantità d'acqua, modalità e tempi di preparazione diversi a seconda del prodotto. Se sulla confezione sono riportate indicazioni differenti, segui quelle, utilizzando comunque il succo di 3 limoni e regolando di conseguenza la quantità d'acqua. Meglio rimanere leggermente indietro con i liquidi: il bulgur o il cous cous deve risultare ben sgranato e non troppo umido, considerando che anche i pomodori rilasceranno parte della loro acqua.", en: "Bulgur and couscous can need different amounts of water, methods and timings depending on the product. If the packet says otherwise, follow that, still using the juice of 3 lemons and adjusting the water accordingly. Better to stay slightly short on liquid: the bulgur or couscous should end up well separated and not too wet, bearing in mind that the tomatoes will release some of their water too.", by: "ale" }
      ]
    },
    vellutatazucca: {
      published: true,
      veg: true,
      day: "09", mIt: "novembre", mEn: "November",
      date: { it: "9 novembre 2004", en: "9 November 2004" },
      cat: { it: "primi piatti", en: "first course" },
      name: { it: "Vellutata di zucca", en: "Pumpkin velout\u00e9" },
      meta: { it: "", en: "" },
      servings: { it: "Per 4 persone", en: "Serves 4" },
      time: { it: "Cottura 15-20 min in pentola a pressione", en: "Cooking 15-20 min in a pressure cooker" },
      img: "photos/vellutatazucca.jpg",
      photo: { it: "[ foto: la vellutata di zucca con broccoli e gamberi ]", en: "[ photo: the pumpkin velout\u00e9 with broccoli and prawns ]" },
      ing: {
        it: ["800 g di polpa di zucca, preferibilmente Delica o Butternut", "1 cipolla", "500 ml di brodo vegetale", "30 g di olio extravergine di oliva", "100 ml di latte", "sale", "guarnizioni a piacere"],
        en: ["800 g pumpkin flesh, preferably Delica or Butternut", "1 onion", "500 ml vegetable stock", "30 g extra-virgin olive oil", "100 ml milk", "salt", "garnishes to taste"]
      },
      steps: {
        it: ["Affetta sottilmente la cipolla e falla appassire nella pentola a pressione con l'olio, a fuoco dolce, senza lasciarla colorire.", "Aggiungi la zucca tagliata a cubetti e lasciala insaporire un paio di minuti, mescolando.", "Versa 350 ml di brodo vegetale e tieni da parte il resto: ogni zucca contiene una quantit\u00e0 d'acqua diversa, quindi \u00e8 pi\u00f9 facile correggere la consistenza dopo la cottura che indovinarla prima. Chiudi la pentola e cuoci per 10 minuti dall'inizio del fischio.", "Lascia sfiatare completamente la pentola prima di aprirla.", "Frulla con il frullatore a immersione fino a ottenere una crema liscia e omogenea. Aggiungi il latte, mescola e regola di sale. Allunga con il brodo tenuto da parte fino alla consistenza che preferisci."],
        en: ["Slice the onion thinly and soften it in the pressure cooker with the oil, over gentle heat, without letting it colour.", "Add the pumpkin cut into cubes and let it take on flavour for a couple of minutes, stirring.", "Pour in 350 ml of the stock and keep the rest aside: every pumpkin holds a different amount of water, so it is easier to adjust the consistency after cooking than to guess it beforehand. Close the cooker and cook for 10 minutes from when it starts to whistle.", "Let the cooker release all its steam before opening it.", "Blend with a stick blender to a smooth, even cream. Add the milk, stir and season with salt. Loosen it with the stock you kept aside, until it is as thick as you like."]
      },
      extra: {
        it: {
          titolo: "Le guarnizioni",
          intro: "Ecco qualche suggerimento per guarnizioni, vegetariane e non, da comporre su ogni piatto.",
          voci: [
            "Due o tre cimette di broccoli cotte al vapore e ripassate in olio aromatizzato con aglio, accompagnate da una quenelle ottenuta mescolando gorgonzola e formaggio spalmabile.",
            "Una cucchiaiata di cime di rapa cotte al vapore e ripassate in olio con aglio e peperoncino, accompagnate da qualche gambero sgusciato, saltato in olio e insaporito con pepe.",
            "Pi\u00f9 semplicemente, prezzemolo o erba cipollina, mandorle a lamelle tostate oppure semi di zucca. Mezza cucchiaiata di panna fresca montata, non zuccherata, completa magnificamente il tutto."
          ],
          chiusura: "Completa il piatto, in ogni caso, con qualche goccia di olio extravergine di oliva a crudo."
        },
        en: {
          titolo: "The garnishes",
          intro: "A few ideas for garnishes, with and without fish, to put together on each plate.",
          voci: [
            "Two or three broccoli florets, steamed and tossed in garlic-scented oil, with a quenelle made by mixing gorgonzola and cream cheese.",
            "A spoonful of turnip tops, steamed and tossed in oil with garlic and chilli, with a few peeled prawns fried in oil and seasoned with pepper.",
            "More simply, parsley or chives, toasted flaked almonds or pumpkin seeds. Half a spoonful of unsweetened whipped cream finishes it beautifully."
          ],
          chiusura: "Whichever you choose, finish the plate with a few drops of extra-virgin olive oil."
        }
      },
      notes: [
        { it: "Con le guarnizioni ci si pu\u00f2 sbizzarrire: oltre a quelle suggerite, inventane altre adattandole al resto del men\u00f9.", en: "You can have fun with the garnishes: beyond the ones suggested here, invent your own, matching them to the rest of the menu." },
        { it: "Puoi prepararla anche in una pentola normale: serve un po' pi\u00f9 di brodo e una cottura pi\u00f9 lunga, circa 30 minuti a fuoco dolce con il coperchio.", en: "You can also make it in an ordinary pan: it needs a little more stock and longer cooking, about 30 minutes over gentle heat with the lid on.", by: "ale" }
      ]
    },
    capesantegratinate: {
      published: true,
      day: "30", mIt: "dicembre", mEn: "December",
      date: { it: "30 dicembre 2004", en: "30 December 2004" },
      cat: { it: "antipasti", en: "starters" },
      name: { it: "Capesante gratinate", en: "Gratinated scallops" },
      meta: { it: "", en: "" },
      servings: { it: "Per 4 persone, come antipasto", en: "Serves 4, as a starter" },
      time: { it: "Cottura 20 min", en: "Cooking 20 min" },
      img: "photos/capesantegratinate.jpg",
      photo: { it: "[ foto: le capesante gratinate nei loro gusci, sul piatto da portata ]", en: "[ photo: the gratinated scallops in their shells, on the serving dish ]" },
      ing: {
        it: ["8 capesante con il guscio", "50 g di burro", "100 ml di panna fresca", "20 ml di brandy", "15 g di Parmigiano Reggiano grattugiato", "15 g di pangrattato", "poco prezzemolo fresco tritato", "sale"],
        en: ["8 scallops in their shells", "50 g butter", "100 ml fresh cream", "20 ml brandy", "15 g grated Parmigiano Reggiano", "15 g breadcrumbs", "a little chopped fresh parsley", "salt"]
      },
      steps: {
        it: ["Fai pulire le capesante dal pescivendolo, conservando gli otto gusci concavi, che serviranno per la preparazione.", "In una padella fai sciogliere 40 g di burro, aggiungi le capesante e falle cuocere a fuoco moderato per circa 5 minuti, girandole delicatamente. Sala leggermente.", "Versa il brandy e lascialo evaporare brevemente, quindi aggiungi la panna e poco prezzemolo tritato. Mescola delicatamente per amalgamare il condimento.", "Disponi una capasanta in ciascun guscio, distribuendo anche il fondo di cottura.", "Mescola il Parmigiano con il pangrattato e distribuisci il composto sulle capesante. Completa con un fiocchetto del burro rimasto.", "Disponi i gusci su una teglia e falli gratinare sotto il grill del forno già caldo per pochi minuti, finché la superficie sarà ben dorata.", "Servi subito, direttamente nei gusci."],
        en: ["Have the fishmonger clean the scallops, keeping the eight curved shells, which you will need for the dish.", "Melt 40 g of butter in a pan, add the scallops and cook them over moderate heat for about 5 minutes, turning them gently. Season lightly with salt.", "Pour in the brandy and let it evaporate briefly, then add the cream and a little chopped parsley. Stir gently to bring the sauce together.", "Place one scallop in each shell, spooning over the pan juices as well.", "Mix the Parmigiano with the breadcrumbs and scatter it over the scallops. Finish each one with a knob of the remaining butter.", "Arrange the shells on a baking tray and brown them under a preheated grill for a few minutes, until the surface is golden.", "Serve at once, straight in the shells."]
      },
      note: { it: "La gratinatura deve essere rapida, perché le capesante sono già state cotte in padella. Il condimento deve rimanere cremoso, mentre la superficie deve risultare leggermente croccante.", en: "The browning must be quick, because the scallops have already been cooked in the pan. The sauce should stay creamy, while the surface should turn lightly crisp." }
    },
    bacidimara: {
      published: true,
      veg: true,
      day: "01", mIt: "gennaio", mEn: "January",
      date: { it: "1 gennaio 2004", en: "1 January 2004" },
      cat: { it: "dolci", en: "desserts" },
      name: { it: "Baci di Mara (ovvero Baci di dama)", en: "Mara's kisses (lady's kisses)" },
      meta: { it: "", en: "" },
      servings: { it: "Per circa 25 baci", en: "Makes about 25 biscuits" },
      time: { it: "Riposo 1 h  —  Cottura circa 20 min", en: "Rest 1 h  —  Baking about 20 min" },
      img: "photos/bacidimara.jpg",
      photo: { it: "[ foto: i baci di dama sull'alzatina, alle mandorle e alle nocciole ]", en: "[ photo: the biscuits on a cake stand, almond and hazelnut ]" },
      ing: {
        it: ["100 g di farina 00", "100 g di mandorle pelate", "100 g di zucchero semolato, preferibilmente extrafine", "100 g di burro", "circa 40 g di cioccolato fondente, per farcire", "§ Le varianti", "> Le mandorle si possono sostituire con altra frutta secca: siccome ognuna contiene una quantità diversa di grasso, cambia anche la quantità di burro da inserire.", "Alle nocciole: 100 g di nocciole, 90 g di burro e 3 g di cacao amaro (facoltativo)", "Ai pinoli: 100 g di pinoli e 85 g di burro", "Ai pistacchi: 100 g di pistacchi non salati e 100 g di burro", "Alle noci: 100 g di gherigli di noce e 80 g di burro"],
        en: ["100 g plain flour (type 00)", "100 g blanched almonds", "100 g caster sugar, preferably extra fine", "100 g butter", "about 40 g dark chocolate, for filling", "§ The variations", "> The almonds can be swapped for other nuts: since each one contains a different amount of fat, the amount of butter changes too.", "With hazelnuts: 100 g hazelnuts, 90 g butter and 3 g bitter cocoa (optional)", "With pine nuts: 100 g pine nuts and 85 g butter", "With pistachios: 100 g unsalted pistachios and 100 g butter", "With walnuts: 100 g walnut kernels and 80 g butter"]
      },
      steps: {
        it: ["Metti la frutta secca e lo zucchero in un mixer con lama. Trita a brevi impulsi fino a ottenere un composto fine, senza prolungare troppo la lavorazione: la frutta secca potrebbe rilasciare il proprio olio e diventare pastosa.", "Aggiungi la farina e, se fai la variante alle nocciole, il cacao. Aziona brevemente per mescolare. Unisci il burro freddo a pezzetti e lavora soltanto quanto basta per amalgamare l'impasto.", "Togli l'impasto dal mixer e compattalo rapidamente con le mani. Avvolgilo nella pellicola e lascialo riposare in frigorifero per circa un'ora.", "Forma palline da circa 8 g e disponile, senza schiacciarle, su una teglia rivestita di carta da forno, lasciando spazio tra una e l'altra perché si allargano durante la cottura. Se fa molto caldo o l'impasto si ammorbidisce, rimettile in frigorifero prima di cuocerle.", "Cuoci in forno statico preriscaldato a 150 °C per circa 20 minuti, finché la base sarà appena dorata. Appena sfornati i biscotti sono così morbidi da sembrare ancora crudi: non toccarli e lasciali raffreddare sulla teglia, dove si rassoderanno.", "Sciogli il cioccolato a bagnomaria e lascialo intiepidire finché sarà cremoso e abbastanza denso da non colare. Distribuiscine una piccola quantità sulla base di un biscotto completamente freddo e unisci l'altra metà.", "Sistema i baci su una griglia, incastrando la cupola inferiore perché restino stabili, con la farcitura orizzontale. Lascia solidificare il cioccolato senza spostarli, così il biscotto superiore non scivola e le due metà restano allineate."],
        en: ["Put the nuts and the sugar in a food processor. Pulse in short bursts until finely ground, without working it too long: the nuts could release their oil and turn pasty.", "Add the flour and, if you are making the hazelnut version, the cocoa. Pulse briefly to combine. Add the cold butter in small pieces and work only just enough to bring the dough together.", "Take the dough out of the processor and work it with your hands only as much as needed to compact it. Wrap it in cling film and let it rest in the fridge for about an hour.", "Shape balls of about 8 g and arrange them, without flattening them, on a baking tray lined with baking paper, leaving space between them because they spread while baking. If it is very warm or the dough softens, put them back in the fridge before baking.", "Bake in a static oven preheated to 150 °C for about 20 minutes, until the base is just golden. Straight out of the oven the biscuits are so soft they seem raw: don't touch them, let them cool on the tray, where they will firm up.", "Melt the chocolate in a bain-marie and let it cool until it is creamy and thick enough not to run. Spread a little on the base of a completely cold biscuit and press the other half onto it.", "Rest the biscuits on a wire rack, settling the lower dome so they stay put, with the filling horizontal. Let the chocolate set without moving them, so the top biscuit doesn't slide and the two halves stay aligned."]
      },
      notes: [
        { it: "Al posto della frutta secca intera puoi usare la stessa quantità di farina già pronta (di mandorle, nocciole, pinoli, pistacchi o noci), purché sia pura, non sgrassata e senza zucchero aggiunto. In questo caso mescolala brevemente con lo zucchero nel mixer, poi prosegui con la farina 00 e il burro.", en: "Instead of whole nuts you can use the same quantity of ready-made nut flour (almond, hazelnut, pine nut, pistachio or walnut), as long as it is pure, not defatted and with no added sugar. In that case mix it briefly with the sugar in the processor, then carry on with the plain flour and the butter." },
        { it: "Per farcire i baci puoi usare anche cioccolato al latte o cioccolato bianco al posto del fondente.", en: "To fill the biscuits you can also use milk or white chocolate instead of dark." },
        { it: "Questa è la prima ricetta che la mamma mi ha mandato, il 1 gennaio 2004, ed è anche una di quelle che facevo con lei durante la mia infanzia: conservo ancora un vecchissimo quaderno dove l'avevo annotata con la mia calligrafia da bimba. La mamma continua a prepararne ogni anno quantità colossali per la cena di Natale, e figli, sorelle, cognati e soprattutto nipoti non le perdonerebbero di saltare la tradizione.", en: "This is the first recipe my mother sent me, on 1 January 2004, and also one of those I used to make with her when I was a child: I still have a very old exercise book where I had copied it out in my childish handwriting. She goes on making colossal quantities of them every year for Christmas dinner, and children, sisters, brothers-in-law and above all nephews and nieces would never forgive her for skipping the tradition.", by: "ale" },
        { it: "Non sono difficili da realizzare, ma è importante rispettare le quantità, i tempi di riposo e la temperatura del forno, per evitare che si appiattiscano troppo durante la cottura.", en: "They aren't difficult to make, but it matters to stick to the quantities, the resting times and the oven temperature, so they don't spread too much while baking.", by: "ale" },
{ it: "La frutta secca si può usare tostata o no: tostandola il sapore è più intenso e il biscotto più scuro, non tostandola il risultato è più delicato e più chiaro. Per le nocciole la tostatura serve anche a togliere la pellicina, che a me personalmente però non dà fastidio.\nPer tostare la frutta secca, stendila su una teglia in un solo strato e infornala in forno ventilato già caldo a 150 °C: bastano circa cinque minuti per noci, pinoli e pistacchi, una quindicina per mandorle e nocciole, scuotendo la teglia a metà cottura. È pronta quando profuma. Versala subito su un piatto freddo e lasciala raffreddare completamente prima di tritarla. Nocciole, mandorle e pistacchi si trovano anche già tostati; per le altre è meno facile.", en: "The nuts can be used toasted or not: toasting makes the flavour stronger and the biscuit darker, while leaving them raw gives a more delicate, paler result. With hazelnuts, toasting also helps to rub off the skins — which personally I don't mind at all.\nTo toast the nuts, spread them on a tray in a single layer and put them in a preheated fan oven at 150 °C: about five minutes are enough for walnuts, pine nuts and pistachios, about fifteen for almonds and hazelnuts, giving the tray a shake halfway through. They are ready when they smell fragrant. Tip them straight onto a cold plate and let them cool completely before grinding them. Hazelnuts, almonds and pistachios can also be found ready toasted; for the others it is harder.", by: "ale" }
      ]
    },
    tortamele: {
      published: true,
      veg: true,
      day: "05", mIt: "gennaio", mEn: "January",
      date: { it: "5 gennaio 2004", en: "5 January 2004" },
      cat: { it: "dolci", en: "desserts" },
      name: { it: "Torta di mele e semi di papavero", en: "Apple and poppy seed cake" },
      meta: { it: "", en: "" },
      servings: { it: "Per uno stampo a cerniera da 24 cm", en: "For a 24 cm springform tin" },
      time: { it: "Cottura 40-45 min", en: "Baking 40-45 min" },
      img: "photos/tortamele-1.jpg",
      pageImg: ["photos/tortamele-3.jpg", "photos/tortamele-1.jpg", "photos/tortamele-2.jpg"],
      photo: { it: "[ foto: la torta di mele e semi di papavero spolverata di zucchero a velo ]", en: "[ photo: the apple and poppy seed cake dusted with icing sugar ]" },
      ing: {
        it: ["120 g di farina 00", "60 g di fecola di patate", "150 g di burro", "150 g di zucchero", "3 uova", "16 g di lievito per dolci (1 bustina)", "500 g circa di mele Golden sbucciate e senza torsolo (3 o 4, secondo la dimensione)", "15 g di semi di papavero", "scorza grattugiata di 1 limone non trattato", "30 ml di rum o brandy (facoltativi)", "1 pizzico di sale", "burro fuso, per la carta forno", "zucchero a velo, per decorare"],
        en: ["120 g plain flour (type 00)", "60 g potato starch", "150 g butter", "150 g sugar", "3 eggs", "16 g baking powder (1 sachet)", "about 500 g Golden Delicious apples, peeled and cored (3 or 4, depending on size)", "15 g poppy seeds", "grated zest of 1 unwaxed lemon", "30 ml rum or brandy (optional)", "1 pinch of salt", "melted butter, for the baking paper", "icing sugar, to decorate"]
      },
      steps: {
        it: ["Lascia il burro e le uova a temperatura ambiente per circa un'ora. Rivesti il fondo e le pareti di uno stampo a cerniera da 24 cm con carta forno, poi spennella la carta con un po' di burro fuso. Preriscalda il forno statico a 180 \u00b0C.", "Lavora con la frusta il burro morbido e lo zucchero, fino a ottenere un composto chiaro, soffice e cremoso.", "Aggiungi le uova una alla volta, mescolando bene dopo ogni aggiunta.", "Setaccia insieme farina, fecola e lievito e incorporali al composto, mescolando a bassa velocit\u00e0 solo il necessario. Unisci il sale, la scorza di limone, i semi di papavero e, se vuoi, il rum o il brandy.", "Sbuccia le mele, elimina il torsolo e tagliale a fettine sottili di circa 3-4 mm. Incorpora delicatamente met\u00e0 delle fettine nell'impasto. Versa nello stampo e livella, poi disponi le fettine rimaste sulla superficie, distribuendole uniformemente anche vicino ai bordi e premendole appena.", "Inforna sul ripiano medio-basso a 180 \u00b0C statico per 40-45 minuti, da adattare al forno. Nei primi 30 minuti non aprire il forno; dopo, se la superficie comincia a scurirsi troppo, coprila con un foglio di alluminio. Verifica la cottura con particolare attenzione al centro, dove l'umidit\u00e0 delle mele pu\u00f2 rallentarla.", "Lascia raffreddare la torta nello stampo, poi sformala con delicatezza. Spolverizza con zucchero a velo solo quando \u00e8 fredda."],
        en: ["Leave the butter and the eggs at room temperature for about an hour. Line the base and the sides of a 24 cm springform tin with baking paper, then brush the paper with a little melted butter. Preheat a static oven to 180 \u00b0C.", "With a whisk, beat the softened butter and the sugar until pale, light and creamy.", "Add the eggs one at a time, mixing well after each addition.", "Sift the flour, the potato starch and the baking powder together and fold them in, mixing at low speed only as much as needed. Add the salt, the lemon zest, the poppy seeds and, if you like, the rum or brandy.", "Peel the apples, remove the cores and cut them into thin slices about 3-4 mm thick. Fold half the slices gently into the batter. Pour it into the tin and level it, then lay the remaining slices over the surface, spreading them evenly right up to the edges and pressing them in lightly.", "Bake on a low-middle shelf at 180 \u00b0C, static, for 40-45 minutes, adjusting for your oven. Do not open the oven for the first 30 minutes; after that, if the surface starts to darken too much, cover it with a sheet of foil. Test for doneness paying particular attention to the centre, where the moisture of the apples can slow it down.", "Let the cake cool in the tin, then unmould it gently. Dust it with icing sugar only once it is cold."]
      },
      notes: [
        { it: "A seconda delle stagioni, puoi sostituire le mele con pere, pesche o albicocche, scegliendole mature ma sode: la frutta molto acquosa rallenta la cottura.", en: "Depending on the season, you can replace the apples with pears, peaches or apricots, choosing them ripe but firm: very watery fruit slows the baking down." },
        { it: "Questa torta tende ad attaccarsi sia al fondo sia ai bordi dello stampo. Per questo uso una doppia accortezza: rivesto lo stampo con la carta forno e ungo anche la carta con un po' di burro fuso.", en: "This cake tends to stick both to the base and to the sides of the tin. That is why I take a double precaution: I line the tin with baking paper and butter the paper as well.", by: "ale" },
        { it: "Si pu\u00f2 accompagnare con panna montata o con una pallina di gelato alla vaniglia.", en: "It can be served with whipped cream or a scoop of vanilla ice cream.", by: "ale" }
      ]
    },
    polloallimone: {
      published: true,
      day: "04", mIt: "gennaio", mEn: "January",
      date: { it: "4 gennaio 2004", en: "4 January 2004" },
      cat: { it: "secondi piatti", en: "main course" },
      name: { it: "Pollo al limone", en: "Lemon roast chicken" },
      meta: { it: "", en: "" },
      servings: { it: "Da 4 a 6 porzioni, a seconda delle dimensioni del pollo", en: "4 to 6 servings, depending on the size of the chicken" },
      time: { it: "Cottura 1 h - 1 h 20 min", en: "Cooking 1 h - 1 h 20 min" },
      img: "photos/polloallimone.jpg",
      pageImg: ["photos/polloallimone.jpg", "photos/polloallimone-alto.jpg"],
      photo: { it: "[ foto: il pollo al limone appena sfornato nella teglia ]", en: "[ photo: the lemon roast chicken fresh from the oven in its tin ]" },
      ing: {
        it: ["1 pollo intero", "1 limone non trattato", "sale", "pepe nero macinato al momento"],
        en: ["1 whole chicken", "1 unwaxed lemon", "salt", "freshly ground black pepper"]
      },
      steps: {
        it: ["Se necessario, fiammeggia rapidamente il pollo per eliminare eventuali residui di piume e rimuovi quelli rimasti con una pinzetta. Tamponalo accuratamente con carta da cucina, in modo che la pelle sia ben asciutta.", "Sala e pepa leggermente il pollo sia all'interno sia sulla superficie.", "Lava e asciuga il limone, tagliane le due estremità e inseriscilo intero nella cavità del pollo.", "Sistema il pollo, con il petto rivolto verso l'alto, in una teglia di metallo poco più grande del pollo, senza aggiungere olio o altri grassi.", "Cuoci in forno statico preriscaldato a 220 °C per 20 minuti. Abbassa quindi la temperatura a 180 °C e prosegui la cottura per altri 40-60 minuti circa, a seconda delle dimensioni del pollo, finché sarà ben cotto e dorato.", "Dopo circa 30 minuti dall'inizio della cottura, nella cavità del pollo inizierà a raccogliersi del sughetto. Inclina delicatamente il pollo per farlo scivolare nella teglia e usalo per bagnare la superficie. Ripeti l'operazione una o due volte durante il resto della cottura.", "Sforna il pollo e lascialo riposare per 10 minuti prima di tagliarlo.", "Togli il limone dalla cavità, taglia il pollo a pezzi e servilo con il fondo di cottura."],
        en: ["If needed, quickly singe the chicken to remove any remaining feathers and pull out the stubs with tweezers. Pat it thoroughly dry with kitchen paper, so the skin is really dry.", "Season the chicken lightly with salt and pepper, both inside and all over the surface.", "Wash and dry the lemon, cut off both ends and put it whole into the cavity of the chicken.", "Place the chicken breast side up in a metal tin only slightly larger than the bird, without adding oil or any other fat.", "Roast in a static oven preheated to 220 °C for 20 minutes. Then lower the temperature to 180 °C and carry on for another 40-60 minutes or so, depending on the size of the chicken, until it is cooked through and golden.", "After about 30 minutes of cooking, juices will start to collect in the cavity. Tilt the chicken gently so they run into the tin and use them to baste the surface. Repeat once or twice during the rest of the cooking.", "Take the chicken out of the oven and let it rest for 10 minutes before carving.", "Remove the lemon from the cavity, cut the chicken into pieces and serve it with the pan juices."]
      },
      notes: [
        { it: "Il pollo cuoce nel proprio grasso e nei propri succhi, quindi non aggiungere olio.", en: "The chicken cooks in its own fat and juices, so don't add any oil." },
        { it: "In alternativa al limone, puoi usare una piccola arancia.", en: "Instead of the lemon, you can use a small orange." },
        { it: "Se ti piace, puoi aggiungere nella cavità, insieme al limone, un piccolo rametto di rosmarino.", en: "If you like, you can add a small sprig of rosemary to the cavity along with the lemon.", by: "ale" }
      ]
    },
    insalatagreca: {
      published: true,
      veg: true,
      day: "01", mIt: "agosto", mEn: "August",
      date: { it: "1 agosto 2004", en: "1 August 2004" },
      cat: { it: "contorni", en: "side dishes" },
      name: { it: "Insalata greca", en: "Greek salad" },
      meta: { it: "", en: "" },
      servings: { it: "Per 4 persone", en: "Serves 4" },
      img: "photos/insalatagreca.jpg",
      photo: { it: "[ foto: l'insalata greca nel piatto, con feta e olive ]", en: "[ photo: the Greek salad on the plate, with feta and olives ]" },
      ing: {
        it: ["500 g di pomodori ramati", "250 g di cetrioli", "100 g di peperone", "100 g di cipolla rossa", "80 g di olive nere Kalamata", "200 g di feta", "50 g di olio extravergine d'oliva", "origano secco", "qualche foglia di lattuga (facoltativa)", "qualche foglia di menta o di basilico fresco (facoltative)", "sale", "pepe"],
        en: ["500 g vine tomatoes", "250 g cucumbers", "100 g pepper", "100 g red onion", "80 g Kalamata black olives", "200 g feta", "50 g extra-virgin olive oil", "dried oregano", "a few lettuce leaves (optional)", "a few fresh mint or basil leaves (optional)", "salt", "pepper"]
      },
      steps: {
        it: ["Lava i pomodori e tagliali a spicchi.", "Pela i cetrioli e tagliali a rondelle non troppo sottili. Pela la cipolla e affettala sottilmente.", "Lava il peperone, dividilo a metà ed elimina il picciolo, i semi e i filamenti interni; taglialo quindi a striscioline sottili.", "Se la utilizzi, lava e asciuga bene la lattuga e spezzettala grossolanamente.", "Riunisci tutte le verdure in una terrina. Aggiungi le olive e la feta tagliata a cubetti.", "Cospargi con abbondante origano e, se ti piacciono, aggiungi qualche foglia di menta o di basilico.", "Condisci con sale, pepe e olio extravergine d'oliva. Mescola delicatamente e servi."],
        en: ["Wash the tomatoes and cut them into wedges.", "Peel the cucumbers and slice them into rounds, not too thin. Peel the onion and slice it finely.", "Wash the pepper, halve it and remove the stalk, the seeds and the white ribs inside; then cut it into thin strips.", "If you are using it, wash and dry the lettuce well and tear it roughly.", "Put all the vegetables together in a bowl. Add the olives and the feta cut into cubes.", "Scatter over plenty of oregano and, if you like them, add a few mint or basil leaves.", "Dress with salt, pepper and extra-virgin olive oil. Toss gently and serve."]
      }
    },
    pescheripiene: {
      published: true,
      veg: true,
      day: "27", mIt: "luglio", mEn: "July",
      date: { it: "27 luglio 2004", en: "27 July 2004" },
      cat: { it: "dolci", en: "desserts" },
      name: { it: "Pesche ripiene", en: "Stuffed peaches" },
      meta: { it: "", en: "" },
      time: { it: "Cottura 20-25 min", en: "Cooking 20-25 min" },
      img: "photos/pescheripiene.jpg",
      photo: { it: "[ foto: le pesche ripiene con il loro sughetto e la panna montata ]", en: "[ photo: the stuffed peaches with their syrup and whipped cream ]" },
      ing: {
        it: ["4 pesche gialle spaccarelle morbide", "50 g di amaretti", "40 g di mandorle", "50 g di zucchero", "50 g di burro", "un po' d'acqua", "panna montata, per servire"],
        en: ["4 soft yellow freestone peaches", "50 g amaretti biscuits", "40 g almonds", "50 g sugar", "50 g butter", "a little water", "whipped cream, to serve"]
      },
      steps: {
        it: ["Lava bene le pesche senza sbucciarle, tagliale a metà e rimuovi il nocciolo.", "Con un cucchiaino scava leggermente ogni metà, senza assottigliare troppo le pesche. Lavora sopra un colino appoggiato a una ciotola, per raccogliere il succo.", "Schiaccia bene la polpa con una forchetta. Sbriciola gli amaretti e uniscili alla polpa insieme a 1 cucchiaio di zucchero prelevato dal totale. Mescola fino a ottenere un composto morbido e riempi con questo le mezze pesche.", "Fai sciogliere in una padella ampia 30 g di burro, quindi sistema le pesche una accanto all'altra, con la parte farcita rivolta verso l'alto.", "Trita grossolanamente le mandorle e mescolale con lo zucchero rimasto. Distribuisci il composto sulle pesche e completa ciascuna con un fiocchetto del burro rimasto.", "Cuoci a fuoco vivace per pochi minuti, poi abbassa la fiamma e copri con il coperchio. Bagna con il succo messo da parte e prosegui bagnando ogni tanto con il fondo di cottura; se si asciuga troppo, aggiungi uno o due cucchiai d'acqua.", "Prosegui la cottura per circa 20-25 minuti, o finché le pesche saranno morbide ma ancora integre e sul fondo si sarà formato un sughetto denso e leggermente caramellato. Negli ultimi minuti togli il coperchio, se necessario, per farlo restringere.", "Servi le pesche, tiepide o fredde, con il loro sughetto e un cucchiaio di panna montata."],
        en: ["Wash the peaches well without peeling them, cut them in half and remove the stone.", "With a teaspoon hollow out each half a little, without making the peaches too thin. Work over a sieve set on a bowl, so you collect the juice.", "Mash the pulp well with a fork. Crumble the amaretti and add them to the pulp along with 1 tablespoon of sugar taken from the total. Mix to a soft filling and use it to fill the peach halves.", "Melt 30 g of butter in a wide pan, then arrange the peaches side by side, filling upwards.", "Roughly chop the almonds and mix them with the remaining sugar. Scatter this over the peaches and top each one with a knob of the remaining butter.", "Cook over high heat for a few minutes, then lower the flame and cover with a lid. Moisten with the juice you set aside and carry on basting now and then with the cooking liquid; if it dries out too much, add a tablespoon or two of water.", "Continue cooking for about 20-25 minutes, or until the peaches are soft but still whole and a thick, lightly caramelised syrup has formed in the pan. In the last few minutes take off the lid, if needed, to let it reduce.", "Serve the peaches, warm or cold, with their syrup and a spoonful of whipped cream."]
      },
      note: { it: "È una mia fisima e non è necessario, ma ultimamente io tolgo la buccia: se vuoi provare, tuffa le pesche intere per venti secondi in acqua bollente e poi pelale.", en: "It's a quirk of mine and it isn't necessary, but lately I do peel them: if you want to try, dip the whole peaches in boiling water for twenty seconds and then peel them." }
    },
    pestotrapanese: {
      published: true,
      veg: true,
      day: "18", mIt: "luglio", mEn: "July",
      date: { it: "18 luglio 2004", en: "18 July 2004" },
      cat: { it: "primi piatti", en: "first course" },
      name: { it: "Pasta al pesto trapanese", en: "Pasta with Trapani pesto" },
      meta: { it: "", en: "" },
      servings: { it: "Per 4 persone", en: "Serves 4" },
      img: "photos/pestotrapanese.jpg",
      photo: { it: "[ foto: la pasta al pesto trapanese nel piatto ]", en: "[ photo: the pasta with Trapani pesto on the plate ]" },
      ing: {
        it: ["320 g di busiate o caserecce", "1 spicchio d'aglio", "60 g di mandorle spellate", "50 g di pecorino romano", "300 g di pomodori piccadilly o perini maturi", "20 g di basilico", "60 g di olio extravergine d'oliva"],
        en: ["320 g busiate or caserecce", "1 garlic clove", "60 g blanched almonds", "50 g pecorino romano", "300 g piccadilly or ripe plum tomatoes", "20 g basil", "60 g extra-virgin olive oil"]
      },
      steps: {
        it: ["Taglia i pomodori a metà ed elimina i semi.", "Grattugia il pecorino.", "Metti nel mixer l'aglio, le mandorle, il pecorino, i pomodori, il basilico e l'olio e aziona a scatti brevi, per evitare di scaldare la salsa: non frullare troppo a lungo, non deve venire liscia ma restare granulosa. Tradizionalmente si prepara nel mortaio.", "Cuoci la pasta in abbondante acqua salata.", "Recupera un po' di acqua di cottura e scola la pasta.", "Condiscila con il pesto, aggiungendo solo l'acqua che basta ad amalgamare il condimento."],
        en: ["Halve the tomatoes and remove the seeds.", "Grate the pecorino.", "Put the garlic, the almonds, the pecorino, the tomatoes, the basil and the oil in a food processor and pulse in short bursts, so the sauce doesn't warm up: don't blend too long, it shouldn't turn smooth but stay grainy. Traditionally it is made in a mortar.", "Cook the pasta in plenty of salted water.", "Save a little of the cooking water and drain the pasta.", "Dress it with the pesto, adding only as much water as you need to bring the sauce together."]
      },
      note: { it: "Tradizionalmente il pesto trapanese si serve con le busiate, che però quassù nel profondo nord non sono facilissime da trovare: sostituiscile pure con la pasta che preferisci.", en: "Traditionally pesto trapanese is served with busiate, which up here in the far north of Italy are not easy to find: feel free to use whatever pasta you like.", by: "ale" }
    },
    clafoutis: {
      published: false,
      day: "10", mIt: "luglio", mEn: "July",
      date: { it: "10 luglio 2004", en: "10 July 2004" },
      cat: { it: "dolci", en: "desserts" },
      name: { it: "Clafoutis alle ciliegie", en: "Cherry clafoutis" },
      meta: { it: "", en: "" },
      servings: { it: "Per una pirofila da 24 cm", en: "For a 24 cm baking dish" },
      time: { it: "Cottura 35-40 min", en: "Baking 35-40 min" },
      photo: { it: "[ foto: il clafoutis alle ciliegie appena sfornato ]", en: "[ photo: the cherry clafoutis fresh out of the oven ]" },
      ing: {
        it: ["400 g di ciliegie", "3 uova", "80 g di zucchero", "30 g di farina 00", "60 g di fecola di patate", "100 ml di latte", "100 ml di panna fresca", "1 cucchiaio di brandy", "scorza grattugiata di 1 limone non trattato", "1 pizzico di sale", "burro per la pirofila", "zucchero a velo (facoltativo)"],
        en: ["400 g cherries", "3 eggs", "80 g sugar", "30 g plain flour (type 00)", "60 g potato starch", "100 ml milk", "100 ml fresh cream", "1 tbsp brandy", "grated zest of 1 unwaxed lemon", "1 pinch of salt", "butter for the baking dish", "icing sugar (optional)"]
      },
      steps: {
        it: ["Preriscalda il forno a 180 °C in modalità statica.", "Imburra una pirofila in vetro o ceramica da 24 cm e distribuisci sul fondo le ciliegie denocciolate.", "In una ciotola sbatti le uova con lo zucchero senza montarle. Aggiungi la farina, la fecola, il pizzico di sale e la scorza grattugiata del limone. Versa quindi il latte, la panna e il brandy, mescolando fino a ottenere una pastella liscia e senza grumi.", "Versa delicatamente il composto sulle ciliegie e cuoci in forno per 35-40 minuti, finché la superficie sarà ben dorata e leggermente gonfia.", "Lascia intiepidire prima di servire. Il clafoutis è ottimo sia tiepido sia completamente freddo, con una leggera spolverata di zucchero a velo."],
        en: ["Preheat the oven to 180 °C conventional setting.", "Butter a 24 cm glass or ceramic baking dish and spread the pitted cherries over the bottom.", "In a bowl, beat the eggs with the sugar without whipping them. Add the flour, the potato starch, the pinch of salt and the grated lemon zest. Then pour in the milk, the cream and the brandy, mixing until you get a smooth, lump-free batter.", "Gently pour the batter over the cherries and bake for 35-40 minutes, until the top is nicely golden and slightly puffed.", "Let it cool slightly before serving. The clafoutis is delicious both warm and completely cold, with a light dusting of icing sugar."]
      },
      notes: [
        { it: "Questa ricetta si presta anche ad altre varietà di frutta. Utilizza mirtilli, fragole, albicocche e pesche, tagliate a pezzi se necessario, adattando la quantità di zucchero in base alla loro dolcezza.", en: "This recipe also works well with other kinds of fruit. Use blueberries, strawberries, apricots or peaches, cut into pieces if needed, adjusting the amount of sugar to their sweetness." },
        { it: "Nella ricetta tradizionale francese le ciliegie vengono lasciate con il nocciolo, che durante la cottura rilascia un delicato aroma di mandorla. Noi ti consigliamo di denocciolarle perché non vogliamo che i tuoi denti corrano rischi inutili.", en: "In the traditional French recipe the cherries are left with their pits, which release a delicate almond aroma during baking. We recommend pitting them, because we don't want your teeth taking any unnecessary risks.", by: "ale" }
      ]
    },
    insalatapantesca: {
      published: true,
      veg: true,
      day: "24", mIt: "agosto", mEn: "August",
      date: { it: "24 agosto 2004", en: "24 August 2004" },
      cat: { it: "contorni", en: "side dishes" },
      name: { it: "Insalata pantesca", en: "Pantesca salad" },
      meta: { it: "", en: "" },
      servings: { it: "Per 4 persone", en: "Serves 4" },
      time: { it: "Riposo 15-20 min", en: "Rest 15-20 min" },
      img: "photos/pantesca.jpg",
      photo: { it: "[ foto: l'insalata pantesca appena condita ]", en: "[ photo: the pantesca salad freshly dressed ]" },
      ing: {
        it: ["600 g di patate", "500 g di pomodori maturi", "1 cipolla", "1 cucchiaio di capperi", "abbondante basilico fresco (oppure origano, a piacere)", "3-4 cucchiai di olio extravergine di oliva", "1-2 cucchiai di aceto di vino bianco, a piacere", "sale", "pepe"],
        en: ["600 g potatoes", "500 g ripe tomatoes", "1 onion", "1 tbsp capers", "plenty of fresh basil (or oregano, to taste)", "3-4 tbsp extra-virgin olive oil", "1-2 tbsp white wine vinegar, to taste", "salt", "pepper"]
      },
      steps: {
        it: ["Cuoci le patate. Puoi lessarle intere con la buccia oppure, per velocizzare la preparazione, sbucciarle, tagliarle a cubetti e cuocerle nel forno a microonde fino a quando saranno tenere.", "Lava i pomodori e tagliali a cubetti.", "Affetta finemente la cipolla.", "Riunisci in una terrina le patate, i pomodori, la cipolla, i capperi e abbondante basilico spezzettato a mano. Se preferisci, puoi sostituire il basilico con l'origano.", "Condisci con olio extravergine di oliva, aceto, sale e pepe, quindi mescola delicatamente.", "L'insalata pantesca è ottima servita leggermente fresca e preparata con un po' di anticipo, così che le patate assorbano il condimento e tutti i sapori si amalgamino."],
        en: ["Cook the potatoes. You can boil them whole with the skin on, or, to save time, peel them, cut them into cubes and microwave them until tender.", "Wash the tomatoes and cut them into cubes.", "Thinly slice the onion.", "Combine the potatoes, tomatoes, onion, capers and plenty of hand-torn basil in a bowl. If you prefer, you can replace the basil with oregano.", "Dress with extra-virgin olive oil, vinegar, salt and pepper, then mix gently.", "Pantesca salad is best served slightly chilled and made a little ahead of time, so the potatoes can soak up the dressing and all the flavours blend together."]
      },
      notes: [
        { it: "Se utilizzi capperi sotto sale, lasciali in ammollo per qualche minuto, quindi sciacquali sotto l'acqua corrente e scolali bene prima di aggiungerli all'insalata.", en: "If using salt-packed capers, soak them for a few minutes, then rinse them under running water and drain well before adding them to the salad.", by: "ale" },
        { it: "Se lo desideri, puoi aggiungere una manciata di olive denocciolate, presenti in molte versioni tradizionali dell'insalata pantesca.", en: "If you like, you can add a handful of pitted olives, which appear in many traditional versions of pantesca salad.", by: "ale" }
      ]
    },
    maionese: {
      published: true,
      veg: true,
      day: "05", mIt: "aprile", mEn: "April",
      date: { it: "5 aprile 2004", en: "5 April 2004" },
      cat: { it: "salse", en: "sauces" },
      name: { it: "Maionese", en: "Mayonnaise" },
      meta: { it: "", en: "" },
      time: { it: "Pronta in 2 minuti", en: "Ready in 2 minutes" },
      img: "photos/maionese.jpg",
      photo: { it: "[ foto: la maionese appena fatta in una ciotola ]", en: "[ photo: the freshly made mayonnaise in a bowl ]" },
      ing: {
        it: ["1 uovo intero", "210 g di olio di semi", "1 punta di senape", "qualche goccia di succo di limone", "1 pizzico di sale"],
        en: ["1 whole egg", "210 g vegetable oil", "1 dab of mustard", "a few drops of lemon juice", "1 pinch of salt"]
      },
      steps: {
        it: ["Tira fuori l'uovo dal frigorifero qualche ora prima, così che sia a temperatura ambiente.", "Metti nel bicchiere del frullatore a immersione l'uovo, l'olio, la senape, il succo di limone e il sale.", "Appoggia il frullatore sul fondo del contenitore e azionalo senza muoverlo per circa 40 secondi. Quando la maionese inizia ad addensarsi, solleva lentamente il frullatore fino a incorporare tutto l'olio.", "In circa un minuto e mezzo la maionese sarà pronta."],
        en: ["Take the egg out of the fridge a few hours ahead, so it's at room temperature.", "Put the egg, oil, mustard, lemon juice and salt into the immersion blender's jug.", "Rest the blender on the bottom of the container and run it without moving it for about 40 seconds. When the mayonnaise starts to thicken, slowly lift the blender until all the oil is incorporated.", "The mayonnaise will be ready in about a minute and a half."]
      },
      note: { it: "La punta di senape è facoltativa, ma aiuta a stabilizzare l'emulsione e dona un gusto più deciso.", en: "The dab of mustard is optional, but it helps stabilise the emulsion and gives a stronger flavour." }
    },
    insalatarussa: {
      published: true,
      veg: true,
      day: "09", mIt: "settembre", mEn: "September",
      date: { it: "9 settembre 2004", en: "9 September 2004" },
      cat: { it: "contorni", en: "side dishes" },
      name: { it: "Insalata russa", en: "Russian salad" },
      meta: { it: "", en: "" },
      img: "photos/insalatarussa.jpg",
      photo: { it: "[ foto: l'insalata russa in una ciotola ]", en: "[ photo: the Russian salad in a bowl ]" },
      ing: {
        it: ["200 g di carote", "250 g di patate", "100 g di pisellini surgelati", "5-10 cetriolini sottaceto", "150-200 g di maionese", "sale"],
        en: ["200 g carrots", "250 g potatoes", "100 g frozen peas", "5-10 pickled gherkins", "150-200 g mayonnaise", "salt"]
      },
      steps: {
        it: ["Pela le patate e le carote e tagliale a cubetti di circa 1 cm, cercando di ottenere pezzi della stessa dimensione.", "Cuoci separatamente patate e carote in acqua leggermente salata fino a quando saranno tenere ma ancora compatte. Scolale con delicatezza.", "Cuoci i pisellini in poca acqua bollente per 3-4 minuti, quindi scolali.", "Distribuisci le verdure su un vassoio o in una ciotola ampia e lasciale raffreddare completamente.", "Taglia i cetriolini a cubetti molto piccoli e uniscili alle verdure.", "Aggiungi un pizzico di sale, incorpora la maionese poco alla volta e mescola delicatamente, in modo da non rompere le patate."],
        en: ["Peel the potatoes and carrots and cut them into roughly 1 cm cubes, trying to keep the pieces the same size.", "Cook the potatoes and carrots separately in lightly salted water until tender but still firm. Drain them gently.", "Cook the peas in a little boiling water for 3-4 minutes, then drain.", "Spread the vegetables on a tray or in a wide bowl and let them cool completely.", "Cut the gherkins into very small cubes and add them to the vegetables.", "Add a pinch of salt, fold in the mayonnaise a little at a time and mix gently, so as not to break up the potatoes."]
      },
      note: { it: "Le quantità che trovi qui sono solo indicative: assaggia, fidati del tuo gusto e regolale pure come più ti piace. L'insalata russa, in fondo, è una ricetta libera e di recupero: puoi arricchirla con altre verdure lesse che hai in casa, come fagiolini o zucchine, adattandola ai gusti di chi la mangia e a quello che trovi in dispensa.", en: "The quantities here are just a guide: taste as you go, trust your own palate and feel free to adjust them however you like. Russian salad is, after all, a free-spirited, use-it-up kind of dish: feel free to enrich it with other boiled vegetables you have on hand, like green beans or courgettes, adapting it to whoever's eating and to whatever's in your pantry." }
    },
    cotolettepollo: {
      published: true,
      day: "28", mIt: "giugno", mEn: "June",
      date: { it: "28 giugno 2004", en: "28 June 2004" },
      cat: { it: "secondi piatti", en: "main course" },
      name: { it: "Cotolette di pollo estive", en: "Summer chicken cutlets" },
      meta: { it: "", en: "" },
      servings: { it: "Per 4 persone", en: "Serves 4" },
      img: "photos/cotolettepollo.jpg",
      photo: { it: "[ foto: le cotolette di pollo con rucola e pomodori ]", en: "[ photo: the chicken cutlets with rocket and tomatoes ]" },
      ing: {
        it: ["4 cotolette di pollo (circa 600 g)", "1 uovo", "circa 100 g di pangrattato", "olio di semi per friggere", "sale", "§ Per il condimento", "80 g di rucola (oppure valeriana)", "250 g di pomodori maturi", "qualche foglia di basilico", "1 piccolo spicchio d'aglio", "olio extravergine d'oliva"],
        en: ["4 chicken cutlets (about 600 g)", "1 egg", "about 100 g breadcrumbs", "vegetable oil, for frying", "salt", "§ For the dressing", "80 g rocket (or lamb's lettuce)", "250 g ripe tomatoes", "a few basil leaves", "1 small garlic clove", "extra-virgin olive oil"]
      },
      steps: {
        it: ["Se necessario, batti leggermente le cotolette fino a ottenere uno spessore uniforme, senza renderle troppo sottili.", "Taglia i pomodori a piccoli cubetti e raccoglili in una ciotola con il basilico spezzettato e lo spicchio d'aglio intero. Aggiungi un pizzico di sale e lascia insaporire per una decina di minuti, quindi elimina l'aglio.", "Sbatti l'uovo con una forchetta e aggiungi un pizzico di sale.", "Passa ogni cotoletta prima nell'uovo e poi nel pangrattato, facendolo aderire bene su entrambi i lati.", "Friggi le cotolette in un'ampia padella con abbondante olio di semi, senza sovrapporle, finché saranno ben dorate e completamente cotte.", "Scolale su carta assorbente e salale ancora calde.", "Condisci la rucola con poco sale e un filo di olio extravergine d'oliva e disponila sul fondo del piatto da portata. Adagia sopra le cotolette e completa distribuendo i pomodori con il loro condimento."],
        en: ["If needed, gently pound the cutlets to an even thickness, without making them too thin.", "Cut the tomatoes into small cubes and place them in a bowl with the torn basil and the whole garlic clove. Add a pinch of salt and let them sit for about ten minutes, then remove the garlic.", "Beat the egg with a fork and add a pinch of salt.", "Coat each cutlet first in the egg and then in the breadcrumbs, pressing gently so it sticks well on both sides.", "Fry the cutlets in a large pan with plenty of vegetable oil, without overlapping them, until golden and fully cooked.", "Drain them on kitchen paper and salt them while still hot.", "Dress the rocket with a little salt and a drizzle of extra-virgin olive oil and arrange it on the bottom of the serving plate. Lay the cutlets on top and finish by scattering the tomatoes with their dressing over everything."]
      }
    },
    risiebisi: {
      published: true,
      veg: true,
      day: "06", mIt: "aprile", mEn: "April",
      date: { it: "6 aprile 2004", en: "6 April 2004" },
      cat: { it: "primi piatti", en: "first course" },
      name: { it: "Risi e bisi", en: "Risi e bisi (rice and peas)" },
      meta: { it: "", en: "" },
      servings: { it: "Per 4 persone", en: "Serves 4" },
      time: { it: "Cottura 25-30 minuti", en: "Cooking 25-30 minutes" },
      img: "photos/risiebisi.jpg",
      photo: { it: "[ foto: i risi e bisi appena mantecati ]", en: "[ photo: the freshly creamed risi e bisi ]" },
      ing: {
        it: ["700 g di piselli freschi", "350 g di riso Carnaroli", "2 cipollotti freschi oppure 1 cipolla", "2 cucchiai di olio extravergine di oliva", "40 g di burro", "circa 1,2 l di brodo vegetale", "50 g di Parmigiano Reggiano grattugiato", "abbondante prezzemolo tritato", "sale"],
        en: ["700 g fresh peas", "350 g Carnaroli rice", "2 fresh spring onions or 1 onion", "2 tbsp extra-virgin olive oil", "40 g butter", "about 1.2 l vegetable stock", "50 g grated Parmigiano Reggiano", "plenty of chopped parsley", "salt"]
      },
      steps: {
        it: ["Scalda il brodo e mantienilo caldo.", "In una casseruola fai appassire dolcemente nell'olio i cipollotti affettati, senza lasciarli colorire. Aggiungi i piselli, sala leggermente e cuocili per 10-15 minuti, bagnandoli con un po' di brodo caldo.", "Preleva qualche cucchiaio di piselli e frullali subito con uno o due cubetti di ghiaccio: il ghiaccio aiuta a preservarne il colore brillante, mentre la crema renderà il piatto ancora più vellutato. Tieni da parte la crema ottenuta.", "Nel frattempo aggiungi il riso ai piselli e lascialo tostare per circa un minuto, mescolando bene.", "Prosegui la cottura aggiungendo il brodo poco alla volta, man mano che viene assorbito.", "Un minuto prima di terminare la cottura incorpora la crema di piselli e mescola bene. Se necessario aggiungi ancora un po' di brodo caldo: i risi e bisi devono rimanere morbidi e ben all'onda.", "Spegni il fuoco, aggiungi il burro, il Parmigiano e abbondante prezzemolo tritato. Manteca energicamente, lascia riposare un minuto e servi subito."],
        en: ["Heat the stock and keep it hot.", "In a saucepan, gently sweat the sliced spring onions in the oil, without letting them colour. Add the peas, season lightly with salt and cook for 10-15 minutes, moistening with a little hot stock.", "Set aside a few spoonfuls of peas and blend them right away with one or two ice cubes: the ice helps keep their bright colour, while the purée will make the dish even creamier. Set the purée aside.", "Meanwhile, add the rice to the peas and toast it for about a minute, stirring well.", "Continue cooking, adding the stock a little at a time as it is absorbed.", "A minute before the rice is done, stir in the pea purée and mix well. If needed, add a little more hot stock: risi e bisi should stay soft and loose, almost soupy.", "Turn off the heat, add the butter, the Parmigiano and plenty of chopped parsley. Beat vigorously to cream it, let it rest for a minute and serve immediately."]
      },
      notes: [
        { it: "Fuori stagione, puoi utilizzare pisellini surgelati di buona qualità. In questo caso è sufficiente cuocerli per circa 5 minuti prima di aggiungere il riso. Sconsiglio invece l'utilizzo dei piselli in scatola, che altererebbero consistenza e sapore del piatto.", en: "Out of season, you can use good-quality frozen peas. In that case, about 5 minutes of cooking before adding the rice is enough. I wouldn't recommend canned peas, though, as they would alter the texture and flavour of the dish." },
        { it: "Risi e bisi è uno dei piatti più rappresentativi della tradizione veneta. A metà strada tra un risotto e una minestra, veniva preparato in primavera con i primi piselli freschi ed è ancora oggi uno dei grandi classici della cucina regionale. Questa versione ne è una nostra rilettura moderna, con la crema di piselli frullati a dare più corpo e colore al piatto.", en: "Risi e bisi is one of the most iconic dishes of Venetian tradition. Halfway between a risotto and a soup, it used to be made in spring with the season's first fresh peas, and it's still one of the great classics of the region's cuisine. This version is our modern take on it, with a blended pea purée adding extra body and colour to the dish.", by: "ale" },
        { it: "Mio nonno paterno aggiungeva al brodo anche i baccelli dei piselli: rilasciano il loro aroma nel brodo, che a sua volta esalta il sapore di pisello in tutto il risotto. Se vuoi fare lo stesso, utilizza esclusivamente baccelli di piselli biologici, ben lavati.", en: "My paternal grandfather used to add the pea pods to the stock too: they release their aroma into the stock, which in turn brings out the pea flavour throughout the whole risotto. If you'd like to do the same, use only well-washed organic pea pods.", by: "ale" }
      ]
    }
  }
};

